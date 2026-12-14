export function decodeEntities(input: string): string {
  return input
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#039;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&apos;', "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isNaN(code) ? '' : String.fromCodePoint(code);
    })
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isNaN(code) ? '' : String.fromCodePoint(code);
    });
}

export function stripCdata(input: string): string {
  const trimmed = input.trim();
  const cdataMatch = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(trimmed);
  return cdataMatch?.[1] ?? trimmed;
}

export function extractTag(xml: string, tagName: string): string | undefined {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = pattern.exec(xml);
  if (!match?.[1]) {
    return undefined;
  }
  return decodeEntities(stripCdata(match[1])).trim();
}

export function extractItems(xml: string): string[] {
  const items: string[] = [];
  const pattern = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  let match = pattern.exec(xml);
  while (match !== null) {
    if (match[1]) {
      items.push(match[1]);
    }
    match = pattern.exec(xml);
  }
  return items;
}

export function extractFirstImageSrc(html: string | undefined): string | undefined {
  if (!html) {
    return undefined;
  }
  const match = /<img[^>]+src=["']([^"']+)["']/i.exec(html);
  return match?.[1];
}
