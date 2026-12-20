import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un Projet = un fichier Markdown par langue : src/content/projects/<lang>/<slug>.md
// Le même <slug> relie les deux traductions.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    order: z.number(), // tri antéchronologique : plus grand = plus récent
    kind: z.enum(['academic', 'personal', 'competition']),
    team: z.string(),
    stack: z.array(z.string()),
    themes: z.array(z.enum(['optimisation', 'algorithms', 'software', 'games', 'data', 'simulation'])),
    featured: z.boolean().default(false),
    motif: z.enum(['polytope', 'maze', 'automaton', 'video', 'sea', 'calendar', 'game', 'dice', 'cells', 'kiosk']),
    // Image de couverture (sinon le motif dessiné est utilisé) et galerie de captures.
    cover: image().optional(),
    gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
    // href : profil GitHub ; linkedin : profil LinkedIn, s'il est public.
    members: z.array(z.object({ name: z.string(), href: z.string().optional(), linkedin: z.string().optional() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

// Écriture : un fichier par chapitre, src/content/ecriture/<histoire>/<chapitre>.md
// (texte de l'auteur reproduit tel quel, converti depuis ses fichiers .txt).
const chapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ecriture' }),
  schema: z.object({
    title: z.string(),
    number: z.number(), // ordre de lecture
    words: z.number(),
  }),
});

export const collections = { projects, chapters };
