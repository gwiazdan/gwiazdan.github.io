export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const SITE = {
  name: 'Norbert Gwiazda',
  monogram: 'NG',
  role: 'Software Engineer',
  domain: 'gwiazdan.github.io',
  url: 'https://gwiazdan.github.io',
  location: 'Warsaw, Poland',
  bioShort:
    'Generalist software engineer building reliable systems, developer utilities, and mathematical tooling. Focused on clear abstractions, correctness, and pragmatic minimalism.',
  stack: ['Python', 'TypeScript', 'Typst', 'Astro', 'PyTorch'],
  githubUsername: 'gwiazdan',
  mathRepo: 'math-workspace',
  featuredRepos: [
    'respiratory-sound-analysis',
    'math-workspace',
    'pdf-asset-extractor',
    'polish-election-calculator',
  ] as readonly string[],
  mbti: {
    type: 'INTP-T',
    label: 'INTP-T (16Personalities)',
    url: 'https://www.16personalities.com/profiles/intp-t/m/3k2hbmhmr',
  },
  links: {
    github: 'https://github.com/gwiazdan',
    linkedin: 'https://www.linkedin.com/in/gwiazdan/',
    goodreads: 'https://www.goodreads.com/user/show/204394375-norbert-gwiazda',
    letterboxd: 'https://letterboxd.com/gwiazdan/',
    letterboxdRss: 'https://letterboxd.com/gwiazdan/rss/',
    mathRepo: 'https://github.com/gwiazdan/math-workspace',
    sourceRepo: 'https://github.com/gwiazdan/gwiazdan.github.io',
  },
  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Math', href: '/math' },
    { label: 'Now', href: '/now' },
    { label: 'Logs', href: '/logs' },
    { label: 'About', href: '/about' },
  ] as readonly NavItem[],
} as const;
