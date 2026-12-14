import { z } from 'astro/zod';
import fallbackLetterboxd from '@/data/fallback/letterboxd.json';
import { extractFirstImageSrc, extractItems, extractTag } from '@/lib/feeds/rss';
import { SITE } from '@/lib/site';

const filmSchema = z.object({
  title: z.string(),
  year: z.string(),
  rating: z.number().min(0).max(5).nullable(),
  watchedDate: z.string(),
  url: z.string(),
  posterUrl: z.string().nullable(),
  liked: z.boolean(),
});

export type FilmEntry = z.infer<typeof filmSchema>;

export interface LetterboxdData {
  readonly films: readonly FilmEntry[];
  readonly source: 'live' | 'fallback';
}

let cachedPromise: Promise<LetterboxdData> | undefined;

export function getLetterboxdData(): Promise<LetterboxdData> {
  if (!cachedPromise) {
    cachedPromise = loadLetterboxdData();
  }
  return cachedPromise;
}

async function loadLetterboxdData(): Promise<LetterboxdData> {
  const fallbackFilms = z.array(filmSchema).parse(fallbackLetterboxd);

  try {
    const response = await fetch(SITE.links.letterboxdRss, {
      headers: { 'User-Agent': 'gwiazdan-portfolio-build' },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return { films: fallbackFilms, source: 'fallback' };
    }

    const xml = await response.text();
    const rawItems = extractItems(xml);
    const parsedFilms: FilmEntry[] = [];

    for (const item of rawItems) {
      const filmTitle = extractTag(item, 'letterboxd:filmTitle');
      const link = extractTag(item, 'link');
      if (!filmTitle || !link) {
        continue;
      }

      const year = extractTag(item, 'letterboxd:filmYear') ?? '';
      const rawRating = extractTag(item, 'letterboxd:memberRating');
      const parsedRating = rawRating ? Number.parseFloat(rawRating) : Number.NaN;
      const rating =
        Number.isFinite(parsedRating) && parsedRating >= 0 && parsedRating <= 5
          ? parsedRating
          : null;
      const watchedDate =
        extractTag(item, 'letterboxd:watchedDate') ?? extractTag(item, 'pubDate') ?? '';
      const description = extractTag(item, 'description');
      const posterUrl = extractFirstImageSrc(description) ?? null;
      const liked = extractTag(item, 'letterboxd:memberLike')?.toLowerCase() === 'yes';

      parsedFilms.push({
        title: filmTitle,
        year,
        rating,
        watchedDate,
        url: link,
        posterUrl,
        liked,
      });
    }

    if (parsedFilms.length > 0) {
      return { films: parsedFilms, source: 'live' };
    }
  } catch {
    // Graceful static fallback for offline builds
  }

  return { films: fallbackFilms, source: 'fallback' };
}
