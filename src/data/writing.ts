// Histoires publiées dans la section Écriture.
export interface Story {
  slug: string;
  title: string;
  /** « Partie 1 » pour un récit en plusieurs parties ; « Extra » pour un texte à part. */
  part: string;
  kind: 'serial' | 'extra';
  genre: string;
  pitch: string;
  /** Mention affichée à la fin du dernier texte. */
  finalEnd: string;
}

export const stories: Story[] = [
  {
    slug: 'luc-et-melissa',
    title: 'Luc et Mélissa',
    part: 'Partie 1',
    kind: 'serial',
    genre: 'Fantasy',
    pitch:
      'Luc et Mélissa ont grandi ensemble. Amis depuis l’enfance, ils sont aujourd’hui soldats dans une armée qui résiste depuis près de vingt ans à l’invasion des démons. Dans leur monde, la magie existe, mais elle a un prix : chaque sort se paie en contrecoup, dans le corps de celui qui le lance.',
    finalEnd: 'Fin de la partie 1',
  },
  {
    slug: 'tedries-nol',
    title: 'Tedr̈ies Nòl',
    part: 'Extra',
    kind: 'extra',
    genre: 'Fantasy',
    pitch:
      'Un texte à part, sans lien avec Luc et Mélissa. Sur un sentier de montagne, un père raconte à son fils l’histoire d’une cité que rien ne pouvait abattre.',
    finalEnd: 'Fin',
  },
];
