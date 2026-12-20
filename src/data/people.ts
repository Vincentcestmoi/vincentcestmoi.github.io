// Collègues et amis : section « Collègues & amis » de l'accueil.
// Les pages projet reprennent ces liens pour les membres de même nom.
export interface Person {
  name: string;
  github: string;
  linkedin: string;
  portfolio?: string;
  /** Ce qu'on a fait ensemble, quand ce n'est pas un projet du site. */
  note?: string;
}

export const people: Person[] = [
  { name: 'Ethan Facca', github: 'https://github.com/untypequicode', linkedin: 'https://www.linkedin.com/in/ethan-facca', portfolio: 'https://ethanfacca.fr/', note: 'Mon chef d’équipe sur toutes mes game jams et Nuits de l’Info.' },
  { name: 'Micky Mari', github: 'https://github.com/PGII33', linkedin: 'https://www.linkedin.com/in/micky-mari/', portfolio: 'https://pgii33.github.io/' },
  { name: 'Lucien Glasson', github: 'https://github.com/lulu-froid', linkedin: 'https://fr.linkedin.com/in/lucien-glasson-816262288' },
  { name: 'Aloyse Arnaud', github: 'https://github.com/aloyse33', linkedin: 'https://www.linkedin.com/in/aloyse-arnaud/', portfolio: 'https://aloyse33.github.io/portfolio/' },
  { name: 'Anna Mielcarek', github: 'https://github.com/AnMi79', linkedin: 'https://www.linkedin.com/in/anna-mielcarek/' },
];
