import { z } from 'astro/zod';
import readingData from '@/data/reading.json';
import { extractItems, extractTag } from '@/lib/feeds/rss';
import { SITE } from '@/lib/site';

const bookSchema = z.object({
  title: z.string(),
  author: z.string(),
  rating: z.number().min(0).max(5).nullable(),
  shelf: z.enum(['currently-reading', 'read', 'to-read']),
  url: z.string(),
  coverUrl: z.string().nullable(),
  accentColor: z.string().optional(),
});

export type BookEntry = z.infer<typeof bookSchema>;

export interface GoodreadsData {
  readonly books: readonly BookEntry[];
  readonly source: 'live' | 'local';
}

let cachedPromise: Promise<GoodreadsData> | undefined;

export function getGoodreadsData(): Promise<GoodreadsData> {
  if (!cachedPromise) {
    cachedPromise = loadGoodreadsData();
  }
  return cachedPromise;
}

function normalizeShelf(rawShelves: string | undefined): BookEntry['shelf'] {
  const lower = rawShelves?.toLowerCase() ?? '';
  if (lower.includes('currently-reading')) {
    return 'currently-reading';
  }
  if (lower.includes('to-read')) {
    return 'to-read';
  }
  return 'read';
}

async function loadGoodreadsData(): Promise<GoodreadsData> {
  const localBooks = z.array(bookSchema).parse(readingData);
  const rssUrl = process.env['GOODREADS_RSS_URL'];

  if (!rssUrl) {
    return { books: localBooks, source: 'local' };
  }

  try {
    const response = await fetch(rssUrl, {
      headers: { 'User-Agent': 'gwiazdan-portfolio-build' },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return { books: localBooks, source: 'local' };
    }

    const xml = await response.text();
    const rawItems = extractItems(xml);
    const parsedBooks: BookEntry[] = [];

    for (const item of rawItems) {
      const title = extractTag(item, 'title');
      const author = extractTag(item, 'author_name');
      if (!title || !author) {
        continue;
      }

      const rawRating = extractTag(item, 'user_rating');
      const numericRating = rawRating ? Number.parseFloat(rawRating) : Number.NaN;
      const rating =
        Number.isFinite(numericRating) && numericRating > 0 && numericRating <= 5
          ? numericRating
          : null;
      const shelf = normalizeShelf(extractTag(item, 'user_shelves'));
      const url = extractTag(item, 'link') ?? SITE.links.goodreads;
      const coverUrl =
        extractTag(item, 'book_medium_image_url') ?? extractTag(item, 'book_image_url') ?? null;

      parsedBooks.push({
        title,
        author,
        rating,
        shelf,
        url,
        coverUrl,
      });
    }

    if (parsedBooks.length > 0) {
      return { books: parsedBooks, source: 'live' };
    }
  } catch {
    // Fall back to committed reading.json
  }

  return { books: localBooks, source: 'local' };
}
