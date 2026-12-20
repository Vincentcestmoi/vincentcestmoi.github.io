import { getCollection, type CollectionEntry } from 'astro:content';
import { ordered } from './content';

export type Chapter = CollectionEntry<'chapters'> & { story: string; slug: string };
export type Story = CollectionEntry<'histoires'> & { slug: string };

/** Histoires publiées, dans l'ordre de leur champ « order ». */
export async function getStories(): Promise<Story[]> {
  return (await ordered('histoires')).map((s) => ({ ...s, slug: s.id.replace(/\/index$/, '') }));
}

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
