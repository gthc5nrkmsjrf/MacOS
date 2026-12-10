export const SITES = [
  {
    key: 'apple',
    short: 'Apple',
    domain: 'apple.com',
    title: 'Safari — Apple',
    tint: 'from-neutral-700 to-neutral-500',
    glyph: 'A',
  },
  {
    key: 'wiki',
    short: 'Wikipedia',
    domain: 'en.wikipedia.org',
    title: 'macOS Sequoia — Wikipedia',
    tint: 'from-neutral-300 to-neutral-500',
    glyph: 'W',
  },
  {
    key: 'ceramics',
    short: 'Era Ceramics',
    domain: 'eraceramics.com',
    title: 'Era Ceramics',
    tint: 'from-amber-200 to-orange-500',
    glyph: 'E',
  },
  {
    key: 'surface',
    short: 'Surface',
    domain: 'surfacemag.com',
    title: 'Hanjo — Surface Magazine',
    tint: 'from-rose-300 to-fuchsia-500',
    glyph: 'S',
  },
  {
    key: 'youtube',
    short: 'YouTube',
    domain: 'youtube.com',
    title: 'YouTube',
    tint: 'from-red-500 to-red-600',
    glyph: '▶',
  },
  {
    key: 'recipe',
    short: 'Kitchen Notes',
    domain: 'kitchennotes.co',
    title: 'Tortilla de patatas — Kitchen Notes',
    tint: 'from-yellow-200 to-amber-500',
    glyph: 'K',
  },
];

export const SITE_MAP = SITES.reduce((acc, site) => ({ ...acc, [site.key]: site }), {});

const ALIASES = {
  'apple.com': 'apple',
  'en.wikipedia.org': 'wiki',
  'wikipedia.org': 'wiki',
  'eraceramics.com': 'ceramics',
  'surfacemag.com': 'surface',
  'kitchennotes.co': 'recipe',
  'youtube.com': 'youtube',
  'm.youtube.com': 'youtube',
  'youtu.be': 'youtube',
};

/** YouTube videos can't be framed as pages, but their player can. */
const YT_VIDEO = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i;

export function embedSource(raw) {
  const text = String(raw || '');
  const match = text.match(YT_VIDEO);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0` : text;
}

export function resolveInput(raw) {
  const text = String(raw || '').trim();
  if (!text) return { type: 'start' };

  const clean = text
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');

  if (ALIASES[clean]) return { type: 'site', key: ALIASES[clean] };

  const host = clean.split('/')[0];
  if (ALIASES[host]) return { type: 'site', key: ALIASES[host] };

  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) {
    return { type: 'url', url: text.startsWith('http') ? text : `https://${clean}` };
  }

  return { type: 'search', q: text };
}

export function entryToDisplay(entry) {
  if (!entry || entry.type === 'start') return '';
  if (entry.type === 'site') return `https://${SITE_MAP[entry.key]?.domain || ''}`;
  return entry.url || '';
}

export function titleForEntry(entry) {
  if (!entry || entry.type === 'start') return 'Start Page';
  if (entry.type === 'site') return SITE_MAP[entry.key]?.title || 'Safari';
  return String(entry.url || '')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '');
}
