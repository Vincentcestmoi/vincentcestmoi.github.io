---
title: Borne de commande pour fast-food
summary: "À Linnaeus University, en Suède : une borne de commande en JavaFX développée à six en dix semaines. J'étais responsable Git et j'ai écrit une grande partie de l'interface et de l'accès aux données."
year: "2026"
order: 2026.2
kind: academic
team: Projet de groupe à six · Linnaeus University (Erasmus+)
stack: [Java, JavaFX, MariaDB, Git]
themes: [software, data]
featured: false
motif: kiosk
gallery:
  - src: ../../../assets/projects/kiosk-1.png
    alt: "Écran d'accueil de la borne : choix Eat in ou Take away et boutons de langue"
    caption: "L'écran d'accueil : sur place ou à emporter, choix de la langue, accès administrateur."
  - src: ../../../assets/projects/kiosk-2.png
    alt: "Écran de menu : catégories à gauche, burgers proposés, total de la commande"
    caption: "La carte par catégories, avec le total de la commande en cours. Capture réalisée avec les données de démonstration intégrées, sans base."
---

## Le cadre

Le cours *Project Course in Computer Science* de mon semestre Erasmus+ (avril à juin 2026) : un projet de groupe **en autonomie**, entièrement **en anglais**, avec cinq étudiants que je ne connaissais pas pour la plupart.

L'organisation était serrée. L'équipe se réunissait le lundi, le mardi et le jeudi midi pour faire le point, partager les idées et répartir les tâches. Le mercredi, nous présentions un compte rendu détaillé au « client », un assistant d'enseignement.

## Le projet

Une **borne de commande autonome** de fast-food, en Java et JavaFX :

- l'écran d'accueil propose de manger sur place ou d'emporter, en **trois langues** (anglais, suédois, français), avec un mode de **synthèse vocale** ;
- la **carte** se parcourt par catégories, avec des **menus composés** et des **ingrédients personnalisables** ;
- le client passe par le panier, le paiement et le ticket. La borne revient à l'accueil après un temps d'inactivité ;
- un **mode administrateur** sécurisé (mot de passe haché) permet de gérer les produits, les catégories, les images et les menus ;
- une base **MariaDB** de 20 tables gère notamment les allergènes et les traductions.

## Mon rôle

J'étais **responsable Git** : relecture du code, validation des merge requests (j'ai fusionné environ deux tiers des branches), résolution des conflits et aide aux coéquipiers bloqués. J'ai aussi écrit une grande partie du code, notamment l'interface JavaFX, l'intégration de la base de données et la logique de commande : environ 60 % des 300 commits.

## Ce que j'en retiens

Le résultat est **fonctionnel, mais l'interface est restée austère**. Les nombreux conflits de branches ont coûté beaucoup de temps en fin de projet. Ce que j'en tire, c'est qu'il faut **fixer un flux de travail Git simple dès le premier jour** et y former l'équipe, plutôt que de réparer après coup. Il vaut mieux aussi séparer tôt la logique de l'affichage, et ne pas laisser le design pour la fin.
