export type Lang = 'fr' | 'en';
export const langs: Lang[] = ['fr', 'en'];

/** Texte bilingue. */
export type T = { fr: string; en: string };
export const tr = (v: T | string, lang: Lang): string => (typeof v === 'string' ? v : v[lang]);

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Routes localisées : une clé logique → un chemin par langue. */
const routes = {
  home: { fr: '/', en: '/en/' },
  projects: { fr: '/projets/', en: '/en/projects/' },
  writing: { fr: '/ecriture/', en: '/en/writing/' },
} as const;
export type RouteKey = keyof typeof routes;

export function url(key: RouteKey, lang: Lang, hash = ''): string {
  return `${base}${routes[key][lang]}${hash ? '#' + hash : ''}`;
}
export function projectUrl(slug: string, lang: Lang): string {
  return `${base}${routes.projects[lang]}${slug}/`;
}
export function chapterUrl(story: string, slug: string, lang: Lang): string {
  return `${base}${routes.writing[lang]}${story}/${slug}/`;
}
export function asset(path: string): string {
  return `${base}/${path.replace(/^\//, '')}`;
}

export const ui = {
  nav: {
    projects: { fr: 'Projets', en: 'Projects' },
    path: { fr: 'Parcours', en: 'Education' },
    experience: { fr: 'Expériences', en: 'Experience' },
    skills: { fr: 'Compétences', en: 'Skills' },
    about: { fr: 'À propos', en: 'About' },
    writing: { fr: 'Écriture', en: 'Writing' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  skip: { fr: 'Aller au contenu', en: 'Skip to content' },
  switchLang: { fr: 'English version', en: 'Version française' },
  theme: { fr: 'Changer de thème', en: 'Toggle theme' },
  menu: { fr: 'Menu', en: 'Menu' },
  available: { fr: 'Disponible pour un stage', en: 'Available for an internship' },
  from: { fr: 'dès le', en: 'from' },
  seeProjects: { fr: 'Voir mes projets', en: 'See my projects' },
  contactMe: { fr: 'Me contacter', en: 'Get in touch' },
  downloadCv: { fr: 'Télécharger le CV', en: 'Download CV' },
  askCv: { fr: 'Demander mon CV', en: 'Request my CV' },
  featured: { fr: 'Projets phares', en: 'Featured projects' },
  allProjects: { fr: 'Tous les projets', en: 'All projects' },
  allProjectsLead: {
    fr: 'Projets académiques et personnels, de la modélisation mathématique au code.',
    en: 'Academic and personal projects, from mathematical modelling to code.',
  },
  readMore: { fr: 'Lire le projet', en: 'Read more' },
  filterAll: { fr: 'Tout', en: 'All' },
  backToProjects: { fr: 'Tous les projets', en: 'All projects' },
  team: { fr: 'Équipe', en: 'Team' },
  context: { fr: 'Cadre', en: 'Context' },
  stack: { fr: 'Outils', en: 'Tools' },
  year: { fr: 'Année', en: 'Year' },
  links: { fr: 'Liens', en: 'Links' },
  prev: { fr: 'Projet précédent', en: 'Previous project' },
  next: { fr: 'Projet suivant', en: 'Next project' },
  languages: { fr: 'Langues', en: 'Languages' },
  events: { fr: 'Concours & événements', en: 'Competitions & events' },
  interests: { fr: 'Centres d’intérêt', en: 'Interests' },
  copyEmail: { fr: 'Copier l’adresse', en: 'Copy address' },
  copied: { fr: 'Adresse copiée', en: 'Address copied' },
  copyFailed: { fr: 'Copie impossible : adresse sélectionnée', en: 'Copy blocked: address selected' },
  madeWith: { fr: 'Site statique fait avec Astro, hébergé sur GitHub Pages.', en: 'Static site built with Astro, hosted on GitHub Pages.' },
  notFound: { fr: 'Cette page n’existe pas (ou plus).', en: 'This page does not exist (anymore).' },
  backHome: { fr: 'Retour à l’accueil', en: 'Back to home' },
} satisfies Record<string, T | Record<string, T>>;
