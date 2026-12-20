// Contenu du portfolio (hors projets, qui sont dans src/content/projects/).
// Le site est en français uniquement (décision round 1).

export const profile = {
  name: 'Vincent Bruneau',
  headline: 'Étudiant en M1 Optimisation · Recherche opérationnelle',
  location: 'Bordeaux, France',
  availability: {
    show: true,
    date: '18 mai 2027',
    detail: 'Stage de 2 à 3 mois · Bordeaux et alentours',
  },
  pitch:
    'Major de promotion pendant trois ans en double licence Mathématiques–Informatique (CMI Optimisation) à l’Université de Bordeaux, je suis aujourd’hui en M1. J’aime transformer un problème réel et désordonné (un emploi du temps, des zones marines à protéger…) en modèle mathématique propre, puis chercher la meilleure façon de le résoudre, que ce soit avec un solveur exact comme Gurobi ou HiGHS ou avec une heuristique bien choisie.',
  keyFacts: [
    { value: '3×', label: 'major de promotion (L1, L2, L3)' },
    { value: 'C1', label: 'anglais certifié (Linguaskill)' },
    { value: 'Växjö', label: 'semestre Erasmus+ en Suède' },
  ],
  contact: {
    email: 'vincent.wl.bruneau@gmail.com',

    // Affiché (confirmé au round 2).
    showEmail: true,
    linkedin: 'https://www.linkedin.com/in/vincent-wl-bruneau',
    github: 'https://github.com/Vincentcestmoi',
  },
  // Pas de CV en ligne (round 1).
  cvPdf: null as string | null,
  internship: {
    duration: '2 à 3 mois',
    from: '18 mai 2027',
    where: 'Bordeaux et alentours',
    topics: ['Recherche opérationnelle', 'Optimisation combinatoire', 'Planification', 'Programmation linéaire', 'Utilisation de l’IA'],
  },
};

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description?: string;
  highlight?: string;
  bullets?: string[];
  tag?: string;
};

export const education: TimelineItem[] = [
  {
    period: '2026 — aujourd’hui',
    title: 'M1 Master MAS · CMI OSIA, mention Optimisation',
    place: 'Université de Bordeaux',
    description:
      'OSIA : Optimisation, Statistiques et Intelligence Artificielle. Formation adossée au master ROAD (Recherche Opérationnelle et Aide à la Décision), centrée sur la recherche opérationnelle et des projets avancés.',
  },
  {
    period: 'Janv. — juin 2026',
    title: 'Semestre d’échange Erasmus+',
    place: 'Linnaeus University · Växjö, Suède',
    tag: 'International',
    description:
      'Un semestre entièrement en anglais, qui m’a apporté du travail d’équipe, du Java, du machine learning et de la cybersécurité.',
    bullets: [
      'Programmation orientée objet et structures de données : initiation à Java',
      'Introduction au machine learning : classification et bases de l’IA',
      'Projet en informatique : borne de commande de fast-food, en équipe de six',
      'Sécurité informatique : un cours mené en grande partie en autonomie',
      'Suédois débutant : un cours très intensif',
    ],
  },
  {
    period: '2023 — 2026',
    title: 'Licence Mathématiques & Informatique, mention CMI Optimisation',
    place: 'Université de Bordeaux',
    description: 'Double licence renforcée par des enseignements et projets spécialisés en optimisation.',
    highlight: 'Major de promotion sur les trois années',
  },
  {
    period: '2020 — 2023',
    title: 'Baccalauréat général, mention Très bien',
    place: 'Lycée François Mauriac, Bordeaux',
  },
];

export const cmiExplainer =
  'Le CMI (Cursus Master en Ingénierie) est un parcours sélectif en cinq ans du réseau FIGURE : une licence puis un master, renforcés par environ 20 % d’enseignements et de projets supplémentaires orientés ingénierie.';

export const experiences: TimelineItem[] = [
  {
    period: 'Août 2025',
    title: 'Auxiliaire à la blanchisserie (CDD)',
    place: 'Hôpital Haut-Lévêque, Groupe Hospitalier Sud · Pessac',
    description: 'Tri et déplacement des draps, surveillance des machines, préparation des commandes de linge pour les services.',
  },
  {
    period: 'Août 2024',
    title: 'Agent des services hospitaliers qualifié (CDD)',
    place: 'Hôpital Haut-Lévêque, Groupe Hospitalier Sud · Pessac',
    description: 'Nettoyage et bionettoyage, gestion des produits d’hygiène et d’entretien.',
  },
];

export const engagement: TimelineItem[] = [
  {
    period: '2026',
    title: 'Testeur et force de proposition, RetryRPG',
    place: 'Jeu web développé par un ami',
    description:
      'L’un des principaux joueurs-testeurs du jeu : des retours systématiques sur l’équilibrage, l’intérêt des classes et des équipements, et des discussions régulières sur les idées d’amélioration.',
  },
  {
    period: 'Mai 2023 — sept. 2024',
    title: 'Bénévole, accueil et programmation',
    place: 'Cinémax’Linder · Créon',
    description:
      'Accueil du public, sécurité, application des consignes d’hygiène post-Covid, participation à la programmation des projections et membre du comité jeune.',
  },
  {
    period: 'Oct. 2023 — avr. 2024',
    title: 'Mentor bénévole',
    place: 'AFEV · Bordeaux',
    description: 'Accompagnement scolaire et mentorat d’un enfant pendant sept mois : aide aux devoirs, activités, écoute.',
  },
  {
    period: '2017 — 2023',
    title: 'Bénévole ponctuel',
    place: 'Loisir Jeune en Créonnais · Créon',
    description: 'Préparation et encadrement d’événements, dont la création d’escape games.',
  },
];

export const skills: { title: string; items: string[]; icon: string }[] = [
  {
    icon: 'polytope',
    title: 'Optimisation & recherche opérationnelle',
    items: ['Modélisation mathématique', 'Programmation linéaire (en nombres entiers)', 'Heuristiques', 'Gurobi', 'HiGHS'],
  },
  {
    icon: 'graph',
    title: 'Algorithmique & graphes',
    items: ['Théorie des graphes', 'Parcours (BFS, DFS)', 'Analyse de complexité', 'Automates & langages', 'Structures de données'],
  },
  {
    icon: 'code',
    title: 'Langages & outils',
    items: ['Python (NumPy, scikit-learn)', 'Java', 'C', 'C++', 'Git & GitHub Actions', 'LaTeX', 'JetBrains'],
  },
  {
    icon: 'sigma',
    title: 'Mathématiques appliquées & IA',
    items: ['Probabilités & statistiques', 'Fondements mathématiques de l’IA', 'Machine learning (classification)', 'Gestion et exploitation de données'],
  },
  {
    icon: 'pen',
    title: 'Méthode',
    items: ['Démarche scientifique', 'Rédaction technique (LaTeX)', 'Soutenances orales', 'Gestion de projet en équipe', 'Revue de code', 'Vulgarisation'],
  },
];

export const languages: { name: string; level: string; pct: number }[] = [
  { name: 'Français', level: 'Langue maternelle', pct: 100 },
  { name: 'Anglais', level: 'C1 · certifié Linguaskill 180+ (nov. 2025)', pct: 85 },
];

export const events: { year: string; title: string; detail?: string }[] = [
  {
    year: '2025',
    title: 'Global Game Jam · BUBLO',
    detail:
      'Un jeu de plateforme où l’on guide une bulle hors d’un labyrinthe à l’aide d’un ventilateur. Équipe de 10, j’ai conçu les cartes.',
  },
  {
    year: '2024',
    title: 'Nuit de l’Info · Divequest',
    detail:
      'Un jeu web où l’on gère la respiration et le rythme cardiaque d’un plongeur, avec des cartes qui comparent les organes à l’océan. Équipe de 5, je me suis occupé de la recherche d’informations et du backend.',
  },
  {
    year: '2023',
    title: 'Nuit de l’Info · Green Growth',
    detail:
      'Un site de sensibilisation au réchauffement climatique, avec un questionnaire et une page d’information. Équipe de 5, j’ai mené toute la recherche d’informations.',
  },
  {
    year: '2022',
    title: 'Concours Général de Mathématiques',
    detail: 'Un concours national de lycée, sur recommandation : une expérience très enrichissante.',
  },
];

export const interests: { title: string; detail: string; icon: string }[] = [
  {
    icon: '♞',
    title: 'Jeux de stratégie & échecs',
    detail: 'Chercher le meilleur coup sous contraintes, au fond c’est déjà de l’optimisation. J’ai même inventé mon propre jeu de rôle, Héros.',
  },
  { icon: '📜', title: 'Fantasy médiévale', detail: 'De grandes sagas et des mondes construits avec soin.' },
  { icon: '🎭', title: 'Théâtre d’improvisation', detail: 'Réagir vite, écouter les autres, construire ensemble.' },
  { icon: '⌨', title: 'Veille informatique', detail: 'Suivre les outils, les langages et les nouveautés du développement.' },
];
