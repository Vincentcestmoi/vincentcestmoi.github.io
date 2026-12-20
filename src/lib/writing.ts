import { getCollection, type CollectionEntry } from 'astro:content';

export type Chapter = CollectionEntry<'chapters'> & { story: string; slug: string };

/** Chapitres d'une histoire, dans l'ordre de lecture. */
export async function getChapters(story: string): Promise<Chapter[]> {
  const all = await getCollection('chapters', (c) => c.id.startsWith(`${story}/`));
  return all
    .map((c) => ({ ...c, story, slug: c.id.slice(story.length + 1) }))
    .sort((a, b) => a.data.number - b.data.number);
}

/** Temps de lecture arrondi, à 230 mots par minute. */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 230));
}
