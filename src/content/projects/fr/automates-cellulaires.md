---
title: "Automates cellulaires : jeu de la vie & pierre-feuille-ciseaux à N couleurs"
summary: Deux simulateurs JavaFX écrits pour le plaisir. Le jeu de la vie de Conway avec des règles éditables, et un automate où N couleurs se dominent en cycle, comme un pierre-feuille-ciseaux généralisé.
year: "2026"
order: 2026.05
kind: personal
team: Projet personnel
stack: [Java 21, JavaFX, Gradle]
themes: [simulation]
featured: false
motif: cells
gallery:
  - src: ../../../assets/projects/pfc-2.png
    alt: "Automate à 5 couleurs, fronts d'onde en zigzag convergeant vers des cases immuables"
    caption: "PFC avec 5 couleurs et 3 % de cases immuables. Les fronts d'onde se replient autour des obstacles."
  - src: ../../../assets/projects/pfc-1.png
    alt: "Automate à 3 couleurs, bandes diagonales cyan, magenta et jaune"
    caption: "PFC avec 3 couleurs (le vrai pierre-feuille-ciseaux) : des vagues diagonales s'auto-organisent."
  - src: ../../../assets/projects/jdlv-1.png
    alt: "Jeu de la vie, soupe aléatoire après une dizaine de générations"
    caption: "Le jeu de la vie, une dizaine de générations après une soupe aléatoire. Planeurs, blocs et oscillateurs apparaissent."
links:
  - label: PFC sur GitHub
    href: https://github.com/Vincentcestmoi/PFC
  - label: Jeu de la vie sur GitHub
    href: https://github.com/Vincentcestmoi/JDLV
---

## Pourquoi

Quand je stagnais sur le code de Héros, j'ai voulu me détendre avec un projet simple. Quelques jours plus tôt, j'avais lu l'idée d'un pierre-feuille-ciseaux étendu : PFC est né comme ça. Le jeu de la vie, je voulais le coder depuis longtemps. Je lui ai consacré un après-midi libre, en repartant de la base de PFC.

## Pierre-feuille-ciseaux… à N couleurs

Chaque case d'une grille torique prend l'une de **N couleurs**. La couleur *a* bat la couleur *b* si *b* fait partie des ⌊N/2⌋ couleurs qui la suivent dans le cycle. Pour N = 3, on retrouve exactement pierre-feuille-ciseaux. À chaque tour, une case prend la couleur d'un voisin qui la bat, et des **spirales** colorées émergent toutes seules.

Plusieurs paramètres permettent d'expérimenter : le nombre de couleurs, une probabilité de **mutation**, des **cases immuables** qui bloquent la propagation, la vitesse, la taille de la grille (jusqu'à 750 × 750) et sept palettes.

En jouant sur ces paramètres, on voit les structures changer de **stabilité** : certains motifs se figent, d'autres ne cessent de se réorganiser.

## Le jeu de la vie, avec des règles éditables

J'ai écrit ensuite le **jeu de la vie de Conway** sur une grille torique. Pour chaque nombre de voisins vivants (0 à 8), on choisit si une cellule vivante survit et si une cellule morte naît. La règle classique (survie à 2 ou 3, naissance à 3) n'est donc qu'un cas parmi d'autres. On peut partir d'une grille vide, pleine ou aléatoire, avancer pas à pas et cliquer pour modifier des cellules.

## Technique

Java 21 et JavaFX, avec un build Gradle et des paquets natifs Linux et Windows (`jpackage`). La mise à jour est **synchrone, avec double tampon**, sur un voisinage de Moore (8 voisins) ou de von Neumann (4 voisins), avec des bords qui se rejoignent.

## Ce que j'en retiens

Des règles locales très simples suffisent à produire des comportements globaux complexes. C'est une bonne intuition à garder en tête quand on modélise des systèmes.
