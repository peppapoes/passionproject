import { getCollection } from 'astro:content';

/** Newest first. Drafts only show up while running `npm run dev`. */
export async function getEntries() {
  const all = await getCollection('log', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const fmt = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(d);
