// Small helpers the page templates share.
import { getCollection, type CollectionEntry } from 'astro:content';

// Newest robot first. Robots without a year (like Nona Drive) go last.
export async function robotsNewestFirst() {
  const robots = await getCollection('robots');
  return robots.sort((a, b) => (b.data.year ?? 0) - (a.data.year ?? 0) || a.data.name.localeCompare(b.data.name));
}

export async function seasonsNewestFirst() {
  return (await getCollection('seasons')).sort((a, b) => b.data.year - a.data.year);
}

const LEVELS = ['Platinum', 'Gold', 'Silver', 'Bronze'];
export async function sponsorsInOrder() {
  const rank = (s: CollectionEntry<'sponsors'>) => (s.data.level ? LEVELS.indexOf(s.data.level) : LEVELS.length);
  return (await getCollection('sponsors')).sort((a, b) => rank(a) - rank(b) || a.data.name.localeCompare(b.data.name));
}

// Where a Markdown file lives in the repo, for "Edit this page on GitHub".
export const sourceOf = (entry: { filePath?: string }) => entry.filePath?.replace(/\\/g, '/');
