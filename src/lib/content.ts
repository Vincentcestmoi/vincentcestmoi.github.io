import { getCollection, getEntry, type CollectionEntry, type CollectionKey } from 'astro:content';

type Ordered = 'accueil' | 'parcours' | 'competences' | 'interets' | 'evenements' | 'personnes' | 'histoires';

/** Entrées d'une collection triées par leur champ « order ». */
export async function ordered<C extends Ordered>(c: C, desc = false): Promise<CollectionEntry<C>[]> {
  const all = (await getCollection(c)) as CollectionEntry<C>[];
  return all.sort((a, b) => ((a.data as { order: number }).order - (b.data as { order: number }).order) * (desc ? -1 : 1));
}

/** Le profil (src/content/profil/index.md). */
export async function getProfile() {
  const entry = await getEntry('profil', 'index');
  if (!entry) throw new Error('src/content/profil/index.md est introuvable');
  return entry;
}

/** Sections de l'accueil, indexées par nom de fichier (projets, contact…). */
export async function getSections() {
  const all = await ordered('accueil');
  return Object.fromEntries(all.map((s) => [s.id, s])) as Record<string, CollectionEntry<'accueil'>>;
}

/** Corps Markdown brut, aplati en une ligne de texte (pour les balises meta). */
export function plain(entry: { body?: string }): string {
  return (entry.body ?? '').replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim();
}

export type { CollectionKey };
