const parseHttpUrl = (value) => {
  if (!value || typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed === '#') return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

const getGitHubOgUrl = (githubUrl) => {
  const parsed = parseHttpUrl(githubUrl);
  if (!parsed) return null;
  const host = parsed.hostname.toLowerCase();
  if (host !== 'github.com' && host !== 'www.github.com') return null;

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length < 2) return null;

  const owner = segments[0];
  const repo = segments[1].replace(/\.git$/i, '');
  if (!owner || !repo || owner.toLowerCase() === 'yourusername') return null;

  return `https://opengraph.githubassets.com/1/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
};

export const getThumbnailCandidates = (project) => {
  if (!project) return [];
  const candidates = [];

  // 1. Custom thumbnail override (http/https URL or image data URL)
  if (typeof project.thumbnail === 'string') {
    const custom = project.thumbnail.trim();
    if (
      custom &&
      (custom.startsWith('data:image/') ||
        custom.startsWith('/') ||
        parseHttpUrl(custom))
    ) {
      candidates.push({ url: custom, source: 'Custom' });
    }
  }

  // 2. Live website screenshot (Microlink -> WordPress mShots fallback)
  const liveParsed = parseHttpUrl(project.live);
  if (liveParsed) {
    const encodedLive = encodeURIComponent(liveParsed.href);
    candidates.push({
      url: `https://api.microlink.io/?url=${encodedLive}&screenshot=true&meta=false&embed=screenshot.url`,
      source: 'Live Preview',
    });
    candidates.push({
      url: `https://s0.wp.com/mshots/v1/${encodedLive}?w=800&h=450`,
      source: 'Live Preview',
    });
  }

  // 3. GitHub repository OpenGraph preview
  const githubOg = getGitHubOgUrl(project.github);
  if (githubOg) {
    candidates.push({ url: githubOg, source: 'GitHub' });
  }

  return candidates;
};
