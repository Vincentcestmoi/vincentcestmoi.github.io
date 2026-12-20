import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Project = CollectionEntry<'projects'> & { slug: string; lang: Lang };

/** Projets d'une langue, du plus récent au plus ancien. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`) && !p.data.draft);
  return all
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1), lang }))
    .sort((a, b) => b.data.order - a.data.order);
}

// Chaque thème est une ligne du réseau, avec sa couleur.
export const themeColors: Record<Project['data']['themes'][number], string> = {
  optimisation: 'var(--l-proj)',
  algorithms: 'var(--l-job)',
  software: '#2f9fd0',
  games: 'var(--l-write)',
  data: 'var(--l-vol)',
  simulation: '#8d653d',
};

export const themeLabels: Record<Project['data']['themes'][number], { fr: string; en: string }> = {
  optimisation: { fr: 'Optimisation', en: 'Optimisation' },
  algorithms: { fr: 'Algorithmique', en: 'Algorithms' },
  software: { fr: 'Génie logiciel', en: 'Software' },
  games: { fr: 'Jeu vidéo', en: 'Games' },
  data: { fr: 'Données', en: 'Data' },
  simulation: { fr: 'Simulation', en: 'Simulation' },
};
