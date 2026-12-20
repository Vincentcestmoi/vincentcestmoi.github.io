---
title: "Net : un jeu de puzzle en C, avec solveur"
summary: "À trois, une bibliothèque C du jeu de puzzle Net (faire pivoter des câbles pour relier toute la grille), avec interface SDL2, générateur, solveur par backtracking et version web en WebAssembly."
year: "2024 – 2025"
order: 2024.9
kind: academic
team: Projet de L2 à trois · chef de projet
stack: [C, SDL2, CMake, WebAssembly]
themes: [algorithms, software, games]
featured: false
motif: game
gallery:
  - src: ../../../assets/projects/techno-1.png
    alt: "Grille de Net en cours de partie, câbles mal connectés en rouge"
    caption: "Une partie en cours : les connexions mal appariées sont en rouge."
  - src: ../../../assets/projects/techno-2.png
    alt: "La même grille résolue, tout le réseau en vert"
    caption: "La même grille après résolution automatique par le solveur : le réseau est entièrement connecté."
---

## Le jeu

Dans **Net**, chaque case d'une grille contient un morceau de câble : une extrémité, un segment, un coin, un T ou une croix. On fait **pivoter** les pièces d'un quart de tour jusqu'à ce que toutes les connexions s'emboîtent et forment **un seul réseau connexe**. Notre sujet ajoutait deux variantes : des cases vides et des bords qui se rejoignent.

## Le projet

L'UE *Projet technologique* (septembre 2024 à juillet 2025) était organisée comme une **commande** dont les enseignants jouaient le client : un cahier des charges, des versions successives à livrer (v0, v1, v2) et des retours à intégrer. Nous avons livré :

- une **bibliothèque C99** à l'API opaque, avec annulation et rétablissement, et sauvegarde et chargement de parties ;
- **33 tests automatisés** (CTest, Valgrind) ;
- un mode texte, puis une **interface graphique SDL2** : rotation à la souris, connexions colorées, mélange, résolution automatique, menus ;
- un **générateur** de grilles aléatoires ;
- une **version web** compilée en WebAssembly.

## Le solveur

C'est la partie qui me plaît le plus. Le solveur fait un **backtracking** case par case et n'essaie que les orientations distinctes de chaque pièce (une croix n'en a qu'une, un segment deux). Il **élague** dès qu'une orientation est incompatible avec les voisins déjà placés. La même mécanique sert à **compter les solutions** d'une grille.

## Mon rôle

J'étais **chef de projet** et le principal développeur, avec environ 58 % des 670 commits. J'ai notamment écrit les structures de données, le solveur, le générateur et la majeure partie de l'interface SDL2.

## Ce que j'en retiens

Un backtracking bien élagué résout très vite les grilles de jeu. Pour aller plus loin, il faudrait de la **propagation de contraintes** et un meilleur ordre d'exploration. C'est exactement ce que font les solveurs de programmation par contraintes, et j'y suis arrivé par un jeu.
