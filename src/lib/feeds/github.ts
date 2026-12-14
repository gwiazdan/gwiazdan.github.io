import { z } from 'astro/zod';
import fallbackGithub from '@/data/fallback/github.json';
import { SITE } from '@/lib/site';

const githubRepoSchema = z.object({
  name: z.string(),
  html_url: z.string(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  fork: z.boolean(),
  pushed_at: z.string(),
  topics: z.array(z.string()).optional(),
});

const githubReleaseAssetSchema = z.object({
  name: z.string(),
  size: z.number(),
  browser_download_url: z.string(),
});

const githubReleaseSchema = z.object({
  tag_name: z.string(),
  name: z.string().nullable(),
  html_url: z.string(),
  published_at: z.string(),
  body: z.string().nullable().optional(),
  assets: z.array(githubReleaseAssetSchema),
});

export interface RepoItem {
  readonly name: string;
  readonly url: string;
  readonly description: string;
  readonly language: string;
  readonly stars: number;
  readonly pushedAt: string;
  readonly featured: boolean;
}

export interface MathRelease {
  readonly tag: string;
  readonly title: string;
  readonly releaseUrl: string;
  readonly publishedAt: string;
  readonly pdfName: string;
  readonly pdfUrl: string;
  readonly pdfSizeBytes: number;
  readonly pdfSizeLabel: string;
}

export interface GithubData {
  readonly repos: readonly RepoItem[];
  readonly featuredRepos: readonly RepoItem[];
  readonly mathRelease: MathRelease;
  readonly source: 'live' | 'fallback';
}

const LANGUAGE_COLORS: Readonly<Record<string, string>> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#D4B106',
  Typst: '#239DAD',
  Astro: '#FF5D01',
  'Jupyter Notebook': '#DA5B0B',
  MATLAB: '#E16737',
  Rust: '#DEA584',
  Go: '#00ADD8',
  Lua: '#000080',
};

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? '#6B7280';
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) {
    return 'PDF';
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(2)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gwiazdan-portfolio-build',
  };
  const token = process.env['GITHUB_TOKEN'];
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function normalizeRepos(
  rawRepos: readonly z.infer<typeof githubRepoSchema>[],
): readonly RepoItem[] {
  const featuredSet = new Set(SITE.featuredRepos);
  const filtered = rawRepos
    .filter((repo) => !repo.fork && repo.name !== SITE.githubUsername && repo.name !== SITE.domain)
    .map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      description: repo.description?.trim() || 'Repository on GitHub.',
      language: repo.language ?? 'Code',
      stars: repo.stargazers_count,
      pushedAt: repo.pushed_at,
      featured: featuredSet.has(repo.name),
    }));

  return filtered.sort((a, b) => {
    const aIdx = SITE.featuredRepos.indexOf(a.name);
    const bIdx = SITE.featuredRepos.indexOf(b.name);
    if (aIdx !== -1 && bIdx !== -1) {
      return aIdx - bIdx;
    }
    if (aIdx !== -1) {
      return -1;
    }
    if (bIdx !== -1) {
      return 1;
    }
    return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
  });
}

function normalizeRelease(rawRelease: z.infer<typeof githubReleaseSchema>): MathRelease {
  const pdfAsset =
    rawRelease.assets.find((asset) => asset.name.toLowerCase().endsWith('.pdf')) ??
    rawRelease.assets[0];

  const pdfName = pdfAsset?.name ?? 'book-of-proof-solutions.pdf';
  const pdfUrl = pdfAsset?.browser_download_url ?? rawRelease.html_url;
  const pdfSizeBytes = pdfAsset?.size ?? 0;

  return {
    tag: rawRelease.tag_name,
    title: rawRelease.name?.trim() || 'Worked Mathematical Solutions',
    releaseUrl: rawRelease.html_url,
    publishedAt: rawRelease.published_at,
    pdfName,
    pdfUrl,
    pdfSizeBytes,
    pdfSizeLabel: formatBytes(pdfSizeBytes),
  };
}

let cachedGithubPromise: Promise<GithubData> | undefined;

export function getGithubData(): Promise<GithubData> {
  if (!cachedGithubPromise) {
    cachedGithubPromise = loadGithubData();
  }
  return cachedGithubPromise;
}

async function loadGithubData(): Promise<GithubData> {
  const fallbackParsedRepos = z.array(githubRepoSchema).parse(fallbackGithub.repos);
  const fallbackParsedRelease = githubReleaseSchema.parse(fallbackGithub.mathRelease);

  let repos = normalizeRepos(fallbackParsedRepos);
  let mathRelease = normalizeRelease(fallbackParsedRelease);
  let liveSucceeded = false;

  try {
    const headers = getHeaders();
    const [reposRes, releaseRes] = await Promise.all([
      fetch(`https://api.github.com/users/${SITE.githubUsername}/repos?sort=updated&per_page=30`, {
        headers,
        signal: AbortSignal.timeout(8000),
      }),
      fetch(
        `https://api.github.com/repos/${SITE.githubUsername}/${SITE.mathRepo}/releases/latest`,
        {
          headers,
          signal: AbortSignal.timeout(8000),
        },
      ),
    ]);

    if (reposRes.ok) {
      const json: unknown = await reposRes.json();
      const parsed = z.array(githubRepoSchema).safeParse(json);
      if (parsed.success && parsed.data.length > 0) {
        repos = normalizeRepos(parsed.data);
        liveSucceeded = true;
      }
    }

    if (releaseRes.ok) {
      const json: unknown = await releaseRes.json();
      const parsed = githubReleaseSchema.safeParse(json);
      if (parsed.success) {
        mathRelease = normalizeRelease(parsed.data);
        liveSucceeded = true;
      }
    }
  } catch {
    // Graceful static fallback for offline or rate-limited environments
  }

  const featuredRepos = repos.filter((repo) => repo.featured).slice(0, 4);
  const finalFeatured = featuredRepos.length > 0 ? featuredRepos : repos.slice(0, 4);

  return {
    repos,
    featuredRepos: finalFeatured,
    mathRelease,
    source: liveSucceeded ? 'live' : 'fallback',
  };
}
