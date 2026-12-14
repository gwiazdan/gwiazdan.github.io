import { z } from 'astro/zod';
import readingData from '@/data/reading.json';
import { decodeEntities } from '@/lib/feeds/rss';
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

export interface GoodreadsShelfCounts {
  readonly currentlyReading: number;
  readonly read: number;
  readonly toRead: number;
}

export interface GoodreadsData {
  readonly books: readonly BookEntry[];
  readonly shelfCounts: GoodreadsShelfCounts | null;
  readonly source: 'live' | 'local';
}

interface ParsedProfile {
  readonly currentlyReading: readonly BookEntry[];
  readonly shelfCounts: GoodreadsShelfCounts | null;
}

let cachedPromise: Promise<GoodreadsData> | undefined;

export function getGoodreadsData(): Promise<GoodreadsData> {
  if (!cachedPromise) {
    cachedPromise = loadGoodreadsData();
  }
  return cachedPromise;
}

function cleanBookTitle(raw: string): string {
  return decodeEntities(raw).replace(/\s+/g, ' ').trim();
}

function extractBookKey(book: Pick<BookEntry, 'url' | 'title'>): string {
  const idMatch = /\/book\/show\/(\d+)/.exec(book.url);
  if (idMatch?.[1]) {
    return `id:${idMatch[1]}`;
  }
  return `title:${book.title.toLowerCase().replace(/[^a-z0-9]+/g, '')}`;
}

function parseShelfCount(html: string, shelf: string): number | null {
  const escaped = shelf.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`shelf=${escaped}"[^>]*>[^<]*\\((\\d+)\\)`, 'i');
  const match = pattern.exec(html);
  if (!match?.[1]) {
    return null;
  }
  const value = Number.parseInt(match[1], 10);
  return Number.isFinite(value) ? value : null;
}

export function parsePublicProfile(html: string): ParsedProfile {
  const currentlyReading: BookEntry[] = [];
  const sectionStart = html.indexOf('id="currentlyReadingReviews"');

  if (sectionStart !== -1) {
    const nextSection = html.indexOf('<div class="bigBox"', sectionStart);
    const slice =
      nextSection !== -1
        ? html.slice(sectionStart, nextSection)
        : html.slice(sectionStart, sectionStart + 18000);

    const blockPattern = /<div class="Updates\b[^"]*">([\s\S]*?)(?=<div class="Updates\b|$)/g;
    let blockMatch = blockPattern.exec(slice);

    while (blockMatch !== null) {
      const block = blockMatch[1] ?? '';
      const titleMatch = /<a[^>]+class="bookTitle"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(
        block,
      );
      const authorMatch = /<a[^>]+class="authorName"[^>]*>([\s\S]*?)<\/a>/i.exec(block);
      const coverMatch = /<img[^>]+src="([^"]+)"/i.exec(block);

      if (titleMatch?.[1] && titleMatch[2]) {
        const href = titleMatch[1].startsWith('http')
          ? titleMatch[1]
          : `https://www.goodreads.com${titleMatch[1]}`;
        const title = cleanBookTitle(titleMatch[2]);
        const author = authorMatch?.[1] ? cleanBookTitle(authorMatch[1]) : 'Unknown author';
        const coverUrl = coverMatch?.[1]?.startsWith('http') ? coverMatch[1] : null;

        currentlyReading.push({
          title,
          author,
          rating: null,
          shelf: 'currently-reading',
          url: href,
          coverUrl,
        });
      }

      blockMatch = blockPattern.exec(slice);
    }
  }

  const crCount = parseShelfCount(html, 'currently-reading');
  const readCount = parseShelfCount(html, 'read');
  const toReadCount = parseShelfCount(html, 'to-read');

  const shelfCounts: GoodreadsShelfCounts | null =
    crCount !== null || readCount !== null || toReadCount !== null
      ? {
          currentlyReading: crCount ?? currentlyReading.length,
          read: readCount ?? 0,
          toRead: toReadCount ?? 0,
        }
      : null;

  return { currentlyReading, shelfCounts };
}

function mergeBooks(
  liveBooks: readonly BookEntry[],
  localBooks: readonly BookEntry[],
): readonly BookEntry[] {
  const merged: BookEntry[] = [];
  const seen = new Set<string>();

  for (const book of liveBooks) {
    const key = extractBookKey(book);
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(book);
    }
  }

  for (const book of localBooks) {
    const key = extractBookKey(book);
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(book);
    }
  }

  return merged;
}

async function loadGoodreadsData(): Promise<GoodreadsData> {
  const localBooks = z.array(bookSchema).parse(readingData);

  try {
    const response = await fetch(SITE.links.goodreads, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return { books: localBooks, shelfCounts: null, source: 'local' };
    }

    const html = await response.text();
    if (html.includes('<title>Sign in</title>') || html.includes('This profile is private')) {
      return { books: localBooks, shelfCounts: null, source: 'local' };
    }

    const parsed = parsePublicProfile(html);
    if (parsed.currentlyReading.length > 0 || parsed.shelfCounts !== null) {
      return {
        books: mergeBooks(parsed.currentlyReading, localBooks),
        shelfCounts: parsed.shelfCounts,
        source: 'live',
      };
    }
  } catch {
    // Graceful static fallback when offline or if Goodreads markup changes
  }

  return { books: localBooks, shelfCounts: null, source: 'local' };
}
