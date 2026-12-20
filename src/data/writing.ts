// Histoires publiées dans la section Écriture.
export interface Story {
  slug: string;
  title: string;
  part: string;
  genre: string;
  pitch: string;
  /** Parties suivantes, mentionnées mais pas encore publiées. */
  upcoming?: string;
}

export const stories: Story[] = [
  {
    slug: 'luc-et-melissa',
    title: 'Luc et Mélissa',
    part: 'Partie 1',
    genre: 'Fantasy',
    pitch:
      'Depuis près de vingt ans, des démons à la peau invulnérable ravagent le monde. Luc et Mélissa, deux orphelins qui ont grandi ensemble, sont devenus le mage et la capitaine du régiment des Lucioles. Une mission de sauvetage qui tourne mal les met sur la piste du seul moyen de vaincre l’envahisseur, caché au cœur d’un château assiégé. Dans ce monde, la magie a un prix : chaque sort se paie en contrecoup, dans le corps de celui qui le lance.',
    upcoming: 'Partie 2 · D’un monde à l’autre (en cours d’écriture)',
  },
];
