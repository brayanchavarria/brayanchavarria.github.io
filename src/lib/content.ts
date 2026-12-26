import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';

export type Lang = 'es' | 'en';

/** En local se ven los borradores; en el sitio construido, nunca. */
const isVisible = (entry: { data: { draft: boolean } }) => import.meta.env.DEV || !entry.data.draft;

export async function getEntries<C extends CollectionKey>(collection: C, lang: Lang): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection);
  return entries.filter((entry) => entry.data.lang === lang && isVisible(entry));
}

/** Elementos de «Formación», en el orden que indica cada archivo. */
export async function getEducation(section: 'main' | 'program', lang: Lang) {
  const entries = await getEntries('education', lang);
  return entries.filter((entry) => entry.data.section === section).sort((a, b) => a.data.order - b.data.order);
}

/** "es/susi-2026" -> "susi-2026" */
export const slugOf = (entry: { id: string }) => entry.id.split('/').pop()!;

/** Evita que un rango como 2020-2025 se parta entre dos líneas. */
export const keepRanges = (text: string) => text.replace(/(\d)-(?=\d)/g, '$1\u2060-\u2060');

/** Fecha legible a partir de AAAA, AAAA-MM o AAAA-MM-DD. */
export function formatDate(value: string, lang: Lang): string {
  const [year, month, day] = value.split('-').map(Number);
  if (!month) return String(year);
  return new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'long',
    day: day ? 'numeric' : undefined,
    timeZone: 'UTC',
  }).format(Date.UTC(year!, month - 1, day ?? 1));
}

export function formatPeriod(period: { start: string; end?: string }, lang: Lang, note?: string): string {
  const start = formatDate(period.start, lang);
  const dates = period.end ? `${start} - ${formatDate(period.end, lang)}` : start;
  return note ? `${dates} (${note})` : dates;
}
