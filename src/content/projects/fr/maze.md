---
title: "Labyrinthes en C : générer, jouer, résoudre"
summary: En binôme, implémenter en C les générateurs de labyrinthes (Aldous-Broder, Wilson, Prim, Hunt & Kill…), un jeu avec minotaures et la résolution automatique, à partir d'un squelette documenté.
year: "2024"
order: 2024.95
kind: academic
team: Projet de L2 en binôme
stack: [C, Graphes, Structures de données, Git]
themes: [algorithms, games]
featured: false
motif: maze
members:
  - name: Micky Mari
    href: https://github.com/PGII33
links:
  - label: Code source sur GitHub
    href: https://github.com/Vincentcestmoi/maze
gallery:
  - src: ../../../assets/projects/maze-l2-1.png
    alt: "Interface du jeu, labyrinthe de 40 par 40 avec joueur, minotaures, trésors et panneau de contrôle"
    caption: "Une partie sur un labyrinthe de 40 × 40, avec les minotaures, les trésors et les bombes. Le panneau de droite affiche les statistiques et les stratégies."
  - src: ../../../assets/projects/maze-l2-2.png
    alt: "Résolution par parcours en largeur, zone explorée en jaune"
    caption: "Le solveur en action, un parcours en largeur vers le trésor le plus proche (zone explorée en jaune)."
---

## Le cadre

Le projet du cours *Algorithmique des structures de données* (L2 Maths-Info / CMI, Université de Bordeaux, automne 2024). L'enseignant fournissait un squelette en C : en-têtes déclarés, documentation Doxygen et interface graphique. Il fallait **tout implémenter**, en trois parties : générer des labyrinthes, y jouer, puis les résoudre automatiquement. Le code devait compiler sans le moindre avertissement.

## Ce que j'ai construit

Avec Micky, j'ai écrit environ **78 % des commits** du binôme, notamment :

- **Les structures de données** : tas binaire, ainsi que la manipulation des cellules et des murs du labyrinthe.
- **Les générateurs**, qui reviennent à construire des arbres couvrants aléatoires d'une grille : **Aldous-Broder**, **Wilson**, **Prim**, **division récursive** et un générateur « serpent ». Ils fonctionnent aussi avec des **masques** de forme (labyrinthes en forme de chat, du logo de l'université…).
- **Le tressage** : supprimer des impasses pour créer des cycles.
- **Le jeu** : déplacements, trésors, bombes pour casser des murs, et un **historique avec annulation**.
- **Huit stratégies pour les minotaures** : aléatoire, poursuite, plus court chemin par BFS, garde de la sortie…
- **La résolution** par **parcours en largeur et en profondeur**.

## Ce que j'en retiens

Un labyrinthe parfait n'est rien d'autre qu'un **arbre couvrant**. Ce projet m'a fait passer de la théorie des graphes à du C rigoureux : gestion de la mémoire, invariants, zéro avertissement à la compilation.

*L'interface graphique et les sprites étaient fournis par l'équipe enseignante.*
