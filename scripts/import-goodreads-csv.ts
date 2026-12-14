import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface ReadingBook {
  title: string;
  author: string;
  rating: number | null;
  shelf: 'currently-reading' | 'read' | 'to-read';
  url: string;
  coverUrl: string | null;
  accentColor?: string;
}

const ACCENT_PALETTE = ['#1E3A5F', '#2D4A3E', '#4A3B5C', '#8C2D19', '#334155'] as const;

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') {
        i += 1;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function cleanIsbn(raw: string | undefined): string | null {
  if (!raw) {
    return null;
  }
  const digits = raw.replace(/[^0-9X]/gi, '');
  return digits.length === 10 || digits.length === 13 ? digits : null;
}

function parseDateValue(raw: string | undefined): number {
  if (!raw) {
    return 0;
  }
  const normalized = raw.trim().replaceAll('/', '-');
  const ms = Date.parse(normalized);
  return Number.isNaN(ms) ? 0 : ms;
}

async function resolveOpenLibraryCover(isbn: string | null): Promise<string | null> {
  if (!isbn) {
    return null;
  }
  const url = `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`;
  try {
    const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(4000) });
    return res.ok ? url : null;
  } catch {
    return null;
  }
}

function extractBookId(url: string): string | null {
  const match = /\/book\/show\/(\d+)/.exec(url);
  return match?.[1] ?? null;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let csvPath: string | undefined;
  let outPath = 'src/data/reading.json';
  let lookupCovers = true;
  let includeToRead = false;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--out' && args[i + 1]) {
      outPath = args[i + 1] ?? outPath;
      i += 1;
    } else if (arg === '--no-covers') {
      lookupCovers = false;
    } else if (arg === '--include-to-read') {
      includeToRead = true;
    } else if (arg && !arg.startsWith('--') && !csvPath) {
      csvPath = arg;
    }
  }

  if (!csvPath) {
    console.error(
      'Usage: bun run import:goodreads <goodreads_library_export.csv> [--out src/data/reading.json] [--no-covers] [--include-to-read]',
    );
    process.exit(1);
  }

  const resolvedCsv = resolve(csvPath);
  const resolvedOut = resolve(outPath);

  const existingCovers = new Map<string, string | null>();
  if (existsSync(resolvedOut)) {
    try {
      const parsed: unknown = JSON.parse(readFileSync(resolvedOut, 'utf8'));
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && typeof item === 'object' && 'url' in item && 'coverUrl' in item) {
            const urlVal = String(item.url);
            const coverVal = typeof item.coverUrl === 'string' ? item.coverUrl : null;
            const id = extractBookId(urlVal);
            if (id && coverVal) {
              existingCovers.set(id, coverVal);
            }
          }
        }
      }
    } catch {
      // Ignore malformed existing JSON
    }
  }

  const csvText = readFileSync(resolvedCsv, 'utf8').replace(/^\uFEFF/, '');
  const rows = parseCsv(csvText).filter((r) => r.some((cell) => cell.trim().length > 0));
  const header = rows[0];
  if (!header) {
    console.error('CSV file is empty.');
    process.exit(1);
  }

  const colIndex = new Map<string, number>();
  header.forEach((name, idx) => {
    colIndex.set(name.trim().toLowerCase(), idx);
  });

  const getCol = (row: readonly string[], name: string): string => {
    const idx = colIndex.get(name.toLowerCase());
    return idx === undefined ? '' : (row[idx] ?? '').trim();
  };

  interface Candidate {
    book: ReadingBook;
    sortDate: number;
    isbn: string | null;
    bookId: string;
  }

  const candidates: Candidate[] = [];

  for (const row of rows.slice(1)) {
    const bookId = getCol(row, 'Book Id');
    const title = getCol(row, 'Title');
    const author = getCol(row, 'Author');
    const rawShelf = getCol(row, 'Exclusive Shelf').toLowerCase();

    if (!title || !author) {
      continue;
    }

    let shelf: ReadingBook['shelf'];
    if (rawShelf === 'currently-reading') {
      shelf = 'currently-reading';
    } else if (rawShelf === 'read') {
      shelf = 'read';
    } else if (rawShelf === 'to-read' && includeToRead) {
      shelf = 'to-read';
    } else {
      continue;
    }

    const rawRating = Number.parseFloat(getCol(row, 'My Rating'));
    const rating = Number.isFinite(rawRating) && rawRating > 0 && rawRating <= 5 ? rawRating : null;
    const url = bookId
      ? `https://www.goodreads.com/book/show/${bookId}`
      : 'https://www.goodreads.com/user/show/204394375-norbert-gwiazda';
    const isbn = cleanIsbn(getCol(row, 'ISBN13')) ?? cleanIsbn(getCol(row, 'ISBN'));
    const sortDate = Math.max(
      parseDateValue(getCol(row, 'Date Read')),
      parseDateValue(getCol(row, 'Date Added')),
    );
    const accentColor = ACCENT_PALETTE[candidates.length % ACCENT_PALETTE.length] ?? '#1E3A5F';

    candidates.push({
      book: {
        title,
        author,
        rating,
        shelf,
        url,
        coverUrl: existingCovers.get(bookId) ?? null,
        accentColor,
      },
      sortDate,
      isbn,
      bookId,
    });
  }

  const shelfOrder: Record<ReadingBook['shelf'], number> = {
    'currently-reading': 0,
    read: 1,
    'to-read': 2,
  };

  candidates.sort((a, b) => {
    const orderDiff = shelfOrder[a.book.shelf] - shelfOrder[b.book.shelf];
    if (orderDiff !== 0) {
      return orderDiff;
    }
    return b.sortDate - a.sortDate;
  });

  if (lookupCovers) {
    for (const candidate of candidates) {
      if (!candidate.book.coverUrl && candidate.isbn) {
        candidate.book.coverUrl = await resolveOpenLibraryCover(candidate.isbn);
      }
    }
  }

  const output = candidates.map((c) => c.book);
  writeFileSync(resolvedOut, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(`Imported ${output.length} book(s) into ${resolvedOut}`);
}

await main();
