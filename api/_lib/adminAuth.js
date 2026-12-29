import crypto from 'node:crypto';

const COOKIE_NAME = 'portfolio_admin_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const sha256 = (value) =>
  crypto.createHash('sha256').update(String(value ?? ''), 'utf8').digest();

const safeEqual = (a, b) =>
  crypto.timingSafeEqual(sha256(a), sha256(b));

const getConfig = () => {
  const username = (process.env.ADMIN_USERNAME || 'admin').trim();
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  return {
    username,
    password,
    secret,
    configured: Boolean(password && secret),
  };
};

const parseCookies = (cookieHeader = '') => {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;

  cookieHeader.split(';').forEach((part) => {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) return;
    const key = part.slice(0, eqIndex).trim();
    const val = part.slice(eqIndex + 1).trim();
    if (!key) return;
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  });

  return cookies;
};

const signToken = (payload, secret) => {
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  );
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
};

const verifyToken = (token, secret, expectedUsername) => {
  if (!token || !secret || typeof token !== 'string') return null;

  const dotIndex = token.indexOf('.');
  if (dotIndex === -1) return null;

  const encodedPayload = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest();

  let providedSigBuf;
  try {
    providedSigBuf = Buffer.from(providedSig, 'base64url');
  } catch {
    return null;
  }

  if (
    providedSigBuf.length !== expectedSig.length ||
    !crypto.timingSafeEqual(providedSigBuf, expectedSig)
  ) {
    return null;
  }

  let payload;
  try {
    payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    );
  } catch {
    return null;
  }

  if (
    !payload ||
    typeof payload.exp !== 'number' ||
    payload.exp <= Date.now() ||
    typeof payload.u !== 'string' ||
    !safeEqual(payload.u, expectedUsername)
  ) {
    return null;
  }

  return payload;
};

const isSecureRequest = (req) =>
  req.headers?.['x-forwarded-proto'] === 'https' || req.secure === true;

const setSessionCookie = (req, res, token) => {
  const attributes = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isSecureRequest(req)) {
    attributes.push('Secure');
  }
  res.setHeader('Set-Cookie', attributes.join('; '));
};

const clearSessionCookie = (req, res) => {
  const attributes = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=0',
  ];
  if (isSecureRequest(req)) {
    attributes.push('Secure');
  }
  res.setHeader('Set-Cookie', attributes.join('; '));
};

const readBody = (req) => {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return typeof req.body === 'object' ? req.body : {};
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const handleAdminLogin = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const config = getConfig();
  if (!config.configured) {
    return res.status(503).json({
      error:
        'Admin authentication is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET environment variables.',
    });
  }

  const { username, password } = readBody(req);
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res
      .status(400)
      .json({ error: 'Username and password are required.' });
  }

  const trimmedUsername = username.trim();
  if (!trimmedUsername || !password) {
    return res
      .status(400)
      .json({ error: 'Username and password are required.' });
  }

  const usernameMatches = safeEqual(trimmedUsername, config.username);
  const passwordMatches = safeEqual(password, config.password);

  if (!usernameMatches || !passwordMatches) {
    await sleep(300);
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const now = Date.now();
  const token = signToken(
    { u: config.username, iat: now, exp: now + SESSION_TTL_MS },
    config.secret,
  );
  setSessionCookie(req, res, token);

  return res.status(200).json({
    authenticated: true,
    username: config.username,
  });
};

export const handleAdminLogout = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  clearSessionCookie(req, res);
  return res.status(200).json({ authenticated: false });
};

export const requireAdminSession = (req) => {
  const config = getConfig();
  if (!config.configured) {
    return {
      ok: false,
      status: 503,
      error:
        'Admin authentication is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET.',
    };
  }

  const cookies = parseCookies(req.headers?.cookie);
  const payload = verifyToken(
    cookies[COOKIE_NAME],
    config.secret,
    config.username,
  );

  if (!payload) {
    return {
      ok: false,
      status: 401,
      error: 'Authentication required. Please sign in to the Admin panel.',
    };
  }

  return { ok: true, username: payload.u };
};

export const handleAdminSession = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const config = getConfig();
  if (!config.configured) {
    return res.status(200).json({
      authenticated: false,
      configured: false,
    });
  }

  const cookies = parseCookies(req.headers?.cookie);
  const payload = verifyToken(
    cookies[COOKIE_NAME],
    config.secret,
    config.username,
  );

  if (!payload) {
    return res.status(200).json({
      authenticated: false,
      configured: true,
    });
  }

  return res.status(200).json({
    authenticated: true,
    configured: true,
    username: payload.u,
  });
};
