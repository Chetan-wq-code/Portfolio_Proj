const SKILL_ICON_RULES = [
  { match: ['react'], id: 'react' },
  { match: ['next.js', 'nextjs', 'next js'], id: 'nextjs' },
  { match: ['vue'], id: 'vue' },
  { match: ['angular'], id: 'angular' },
  { match: ['svelte'], id: 'svelte' },
  { match: ['nuxt'], id: 'nuxtjs' },
  { match: ['tailwind'], id: 'tailwind' },
  { match: ['bootstrap'], id: 'bootstrap' },
  { match: ['sass', 'scss'], id: 'sass' },
  { match: ['redux'], id: 'redux' },
  { match: ['vite'], id: 'vite' },
  { match: ['webpack'], id: 'webpack' },
  { match: ['typescript', 'ts'], id: 'ts', exact: ['ts'] },
  { match: ['javascript', 'es6', 'js'], id: 'js', exact: ['js'] },
  { match: ['html'], id: 'html' },
  { match: ['css'], id: 'css' },
  { match: ['node'], id: 'nodejs' },
  { match: ['express'], id: 'express' },
  { match: ['nestjs', 'nest.js'], id: 'nestjs' },
  { match: ['django'], id: 'django' },
  { match: ['flask'], id: 'flask' },
  { match: ['fastapi'], id: 'fastapi' },
  { match: ['spring'], id: 'spring' },
  { match: ['graphql'], id: 'graphql' },
  { match: ['prisma'], id: 'prisma' },
  { match: ['mongodb', 'mongo'], id: 'mongodb' },
  { match: ['postgres', 'postgresql'], id: 'postgres' },
  { match: ['mysql'], id: 'mysql' },
  { match: ['sqlite'], id: 'sqlite' },
  { match: ['redis'], id: 'redis' },
  { match: ['firebase'], id: 'firebase' },
  { match: ['supabase'], id: 'supabase' },
  { match: ['python', 'dsa'], id: 'py' },
  { match: ['java'], id: 'java', exclude: ['javascript'] },
  { match: ['c++', 'cpp'], id: 'cpp' },
  { match: ['c#', 'csharp'], id: 'cs' },
  { match: ['golang', 'go'], id: 'go', exact: ['go'] },
  { match: ['rust'], id: 'rust' },
  { match: ['php'], id: 'php' },
  { match: ['ruby'], id: 'ruby' },
  { match: ['kotlin'], id: 'kotlin' },
  { match: ['swift'], id: 'swift' },
  { match: ['flutter'], id: 'flutter' },
  { match: ['dart'], id: 'dart' },
  { match: ['aws', 'amazon web services'], id: 'aws' },
  { match: ['gcp', 'google cloud'], id: 'gcp' },
  { match: ['azure'], id: 'azure' },
  { match: ['docker'], id: 'docker' },
  { match: ['kubernetes', 'k8s'], id: 'kubernetes' },
  { match: ['terraform'], id: 'terraform' },
  { match: ['jenkins'], id: 'jenkins' },
  { match: ['vercel'], id: 'vercel' },
  { match: ['netlify'], id: 'netlify' },
  { match: ['linux'], id: 'linux' },
  { match: ['github actions'], id: 'githubactions' },
  { match: ['github'], id: 'github' },
  { match: ['git'], id: 'git' },
  { match: ['postman'], id: 'postman' },
  { match: ['vscode', 'vs code'], id: 'vscode' },
  { match: ['figma', 'ui/ux', 'ui / ux'], id: 'figma' },
  { match: ['xd', 'adobe xd'], id: 'xd' },
  { match: ['photoshop'], id: 'ps' },
  { match: ['illustrator'], id: 'ai' },
  { match: ['three.js', 'threejs'], id: 'threejs' },
  { match: ['framer'], id: 'react' },
];

export const getSkillIconId = (name = '') => {
  const normalized = name.trim().toLowerCase();
  if (!normalized) return null;

  for (const rule of SKILL_ICON_RULES) {
    if (rule.exclude?.some((word) => normalized.includes(word))) {
      continue;
    }
    if (rule.exact?.includes(normalized)) {
      return rule.id;
    }
    if (
      rule.match.some((term) => {
        if (rule.exact && rule.exact.includes(term)) return false;
        return normalized.includes(term);
      })
    ) {
      return rule.id;
    }
  }

  // Exact match for single-letter "C"
  if (normalized === 'c') return 'c';

  return null;
};

export const getSkillIconUrl = (name = '', theme = 'dark') => {
  const id = getSkillIconId(name);
  if (!id) return null;
  return `https://skillicons.dev/icons?i=${encodeURIComponent(id)}&theme=${theme}`;
};
