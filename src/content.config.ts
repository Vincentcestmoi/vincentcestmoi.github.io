import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo.mjs';

// Tout le contenu du site est ici, en Markdown (.md) ou MDX (.mdx) :
// le texte va dans le corps du fichier, les données courtes dans l'en-tête (frontmatter).
// Les champs de chaque dossier sont validés ci-dessous.

/** Texte affiché : reçoit la typographie française (espaces fines avant « : »…). */
const text = () => z.string().transform(typo);
const md = (base: string, pattern = '**/*.{md,mdx}') => glob({ pattern, base: `./src/content/${base}` });

// Profil : src/content/profil/index.md (le corps est l'accroche de l'accueil).
const profil = defineCollection({
  loader: md('profil'),
  schema: z.object({
    name: z.string(),
    headline: text(),
    location: z.string(),
    availability: z.object({ show: z.boolean(), date: z.string(), detail: text() }),
    keyFacts: z.array(z.object({ value: z.string(), label: text() })),
    contact: z.object({ email: z.string(), showEmail: z.boolean(), linkedin: z.string(), github: z.string() }),
    cvPdf: z.string().nullable().default(null),
    languages: z.array(z.object({ name: z.string(), level: text() })),
  }),
});

// Sections de l'accueil : src/content/accueil/<id>.md (titre + introduction).
const accueil = defineCollection({
  loader: md('accueil'),
  schema: z.object({ title: text(), order: z.number(), topics: z.array(text()).default([]) }),
});

// Formation, emplois et engagement : src/content/parcours/*.md.
// « order » : plus grand = affiché en premier dans son groupe.
const parcours = defineCollection({
  loader: md('parcours'),
  schema: z.object({
    group: z.enum(['formation', 'emploi', 'engagement']),
    order: z.number(),
    period: z.string(),
    title: text(),
    place: text(),
    tag: z.string().optional(),
    highlight: text().optional(),
    /** Libellé court sur le plan de l'accueil (formations seulement). */
    station: z.object({ name: text(), detail: text() }).optional(),
  }),
});

const competences = defineCollection({
  loader: md('competences'),
  schema: z.object({ title: text(), order: z.number(), items: z.array(text()) }),
});

const interets = defineCollection({
  loader: md('interets'),
  schema: z.object({ title: text(), order: z.number(), icon: z.enum(['pawn', 'book', 'chat', 'terminal']) }),
});

// Concours & événements ; « order » : plus grand = en premier.
const evenements = defineCollection({
  loader: md('evenements'),
  schema: z.object({ year: z.string(), title: text(), order: z.number() }),
});

// Collègues & amis. Les pages projet reprennent ces liens pour les membres de même nom.
const personnes = defineCollection({
  loader: md('personnes'),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    github: z.string().url(),
    linkedin: z.string().url(),
    portfolio: z.string().url().optional(),
  }),
});

// Un Projet = un fichier par langue : src/content/projects/<lang>/<slug>.md ou .mdx
const projects = defineCollection({
  loader: md('projects'),
  schema: ({ image }) => z.object({
    title: text(),
    summary: text(),
    year: z.string(),
    order: z.number(), // tri antéchronologique : plus grand = plus récent
    kind: z.enum(['academic', 'personal', 'competition']),
    team: text(),
    stack: z.array(z.string()),
    themes: z.array(z.enum(['optimisation', 'algorithms', 'software', 'games', 'data', 'simulation'])),
    featured: z.boolean().default(false),
    motif: z.enum(['polytope', 'maze', 'automaton', 'video', 'sea', 'calendar', 'game', 'dice', 'cells', 'kiosk']),
    // Image de couverture (sinon le motif dessiné est utilisé) et galerie de captures.
    cover: image().optional(),
    gallery: z.array(z.object({ src: image(), alt: z.string(), caption: text().optional() })).default([]),
    // href : profil GitHub ; linkedin : profil LinkedIn, s'il est public.
    members: z.array(z.object({ name: z.string(), href: z.string().optional(), linkedin: z.string().optional() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

// Écriture : src/content/ecriture/<histoire>/index.md présente l'histoire (le corps est le résumé),
// chaque autre fichier du dossier est un chapitre (texte de l'auteur reproduit tel quel).
const histoires = defineCollection({
  loader: md('ecriture', '*/index.{md,mdx}'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    /** « Partie 1 » pour un récit en plusieurs parties ; « Extra » pour un texte à part. */
    part: z.string(),
    kind: z.enum(['serial', 'extra']),
    genre: z.string(),
    /** Mention affichée à la fin du dernier texte. */
    finalEnd: z.string(),
  }),
});

const chapters = defineCollection({
  loader: md('ecriture', '*/!(index).{md,mdx}'),
  schema: z.object({
    title: z.string(),
    number: z.number(), // ordre de lecture
    words: z.number(),
  }),
});

export const collections = { profil, accueil, parcours, competences, interets, evenements, personnes, projects, histoires, chapters };
