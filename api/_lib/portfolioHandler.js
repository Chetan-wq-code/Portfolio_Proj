import { requireAdminSession } from './adminAuth.js';
import { getPortfolioCollection, isMongoConfigured } from './mongo.js';

const DOC_ID = 'main';
const ALLOWED_KEYS = [
  'profile',
  'about',
  'skills',
  'projects',
  'resume',
  'contact',
  'footer',
];

const readBody = (req) => {
  if (!req.body) return null;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return typeof req.body === 'object' ? req.body : null;
};

const pickPortfolioFields = (raw) => {
  const sanitized = {};
  ALLOWED_KEYS.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(raw, key)) {
      sanitized[key] = raw[key];
    }
  });
  return sanitized;
};

export const handlePortfolio = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    if (!isMongoConfigured()) {
      return res.status(200).json({ configured: false, data: null });
    }

    try {
      const collection = await getPortfolioCollection();
      const doc = await collection.findOne({ _id: DOC_ID });
      return res.status(200).json({
        configured: true,
        data: doc?.data || null,
        updatedAt: doc?.updatedAt || null,
      });
    } catch (error) {
      console.error('MongoDB GET /api/portfolio error:', error);
      return res.status(500).json({
        configured: true,
        error: 'Unable to load portfolio data from MongoDB.',
      });
    }
  }

  if (req.method === 'PUT') {
    const auth = requireAdminSession(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }

    if (!isMongoConfigured()) {
      return res.status(503).json({
        error:
          'MongoDB is not configured. Set MONGODB_URI in your environment variables.',
      });
    }

    const body = readBody(req);
    const payload = body?.data && typeof body.data === 'object' ? body.data : body;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return res.status(400).json({ error: 'Invalid portfolio payload.' });
    }

    const sanitized = pickPortfolioFields(payload);
    if (Object.keys(sanitized).length === 0) {
      return res.status(400).json({ error: 'No valid portfolio sections provided.' });
    }

    try {
      const collection = await getPortfolioCollection();
      const updatedAt = new Date();
      await collection.updateOne(
        { _id: DOC_ID },
        {
          $set: {
            data: sanitized,
            updatedAt,
            updatedBy: auth.username,
          },
        },
        { upsert: true },
      );

      return res.status(200).json({
        ok: true,
        target: 'mongodb',
        updatedAt,
      });
    } catch (error) {
      console.error('MongoDB PUT /api/portfolio error:', error);
      return res.status(500).json({
        error: 'Failed to save portfolio data to MongoDB.',
      });
    }
  }

  if (req.method === 'DELETE') {
    const auth = requireAdminSession(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ error: auth.error });
    }

    if (!isMongoConfigured()) {
      return res.status(503).json({
        error: 'MongoDB is not configured.',
      });
    }

    try {
      const collection = await getPortfolioCollection();
      await collection.deleteOne({ _id: DOC_ID });
      return res.status(200).json({ ok: true, target: 'mongodb' });
    } catch (error) {
      console.error('MongoDB DELETE /api/portfolio error:', error);
      return res.status(500).json({
        error: 'Failed to reset portfolio data in MongoDB.',
      });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
