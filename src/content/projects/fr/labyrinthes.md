---
title: Étude et résolution de labyrinthes
summary: À trois, concevoir en C un programme qui génère, stocke, affiche et résout des labyrinthes, puis comparer nos générateurs maison et plusieurs stratégies de résolution.
year: "2024 – 2025"
order: 2025.1
kind: academic
team: Projet académique à trois · chef de projet
stack: [C, SDL2, CMake, Graphes]
themes: [algorithms]
featured: true
motif: maze
members:
  - name: Micky Mari
    href: https://github.com/PGII33
  - name: Anna Mielcarek
    href: https://github.com/AnMi79
links:
  - label: Dépôt du projet (Université de Bordeaux)
    href: https://github.com/Universite-de-Bordeaux/labyrinth
gallery:
  - src: ../../../assets/projects/labyrinth-3.png
    alt: "Labyrinthe 40 × 25 en cours de résolution par parcours en largeur, la zone explorée en bleu et le chemin en vert"
    caption: "Résolution par parcours en largeur, avec le front d'exploration en bleu et le plus court chemin vers la sortie en vert."
  - src: ../../../assets/projects/labyrinth-2.png
    alt: "Résolution en profondeur d'un labyrinthe, cases explorées en bleu, impasses en gris, chemin en vert"
    caption: "Le même problème en profondeur, sur un labyrinthe produit par un autre générateur. Les impasses abandonnées apparaissent en gris."
  - src: ../../../assets/projects/labyrinth-1.png
    alt: "Labyrinthe parfait de 40 × 25 cases généré par l'algorithme hunt-and-kill"
    caption: "Un labyrinthe parfait généré par hunt-and-kill (maze -g hkm 40 25 -sh)."
---

## Le projet

De septembre 2024 à mars 2025, avec Micky et Anna, nous avons construit un programme en C, piloté en **ligne de commande**, qui fait tout le cycle de vie d'un labyrinthe :

- **générer** des labyrinthes parfaits avec des algorithmes que nous avons conçus nous-mêmes ;
- **enregistrer et relire** des labyrinthes et des chemins dans un format texte simple ;
- **vérifier** des propriétés : existence d'une sortie, connexité, perfection ;
- **résoudre** et **animer** la résolution avec SDL ;
- **s'échapper** sans connaître la carte : main droite, marche aléatoire…
- et même **jouer**, dans un mini-jeu avec plusieurs niveaux de brouillard.

Un second exécutable évalue automatiquement les générateurs : il vérifie que les labyrinthes produits sont parfaits, connexes et solubles, et note leur rapidité.

## Mon rôle

J'étais **chef de projet**. Concrètement :

- j'ai écrit **toute la gestion des commandes** du programme (`cmd.c`), c'est-à-dire l'interface entre l'utilisateur et le reste du code ;
- j'ai mis en place des **macros utilitaires** pour simplifier le code des générateurs, et co-écrit le README ;
- j'ai **relu et validé** le code de mes coéquipiers et fusionné les branches ;
- j'ai aussi écrit l'essentiel du code : **les solveurs**, **le mini-jeu**, les **structures de données** et la **majorité des générateurs**, soit environ **83 % des 630 commits** du projet.

## Ce que nous avons comparé

**Les générateurs**, tous faits maison : hunt-and-kill, « peigne », « par chemins », « en croix », « pieuvre », spirale, serpent, division récursive, et quelques formes plus décoratives (saule pleureur, nautile…).

**Les stratégies de résolution** : parcours en **largeur**, en **profondeur**, et une stratégie par **tirage**, qui choisit une case au hasard dans la liste des cases à explorer. Ses performances se situent à mi-chemin entre la largeur et la profondeur.

## Ce que j'en retiens

- **Plus un générateur est biaisé, plus il est léger.** Les générateurs universels, qui produisent n'importe quel labyrinthe parfait avec la même probabilité, sont nettement plus lents.
- **Il n'y a pas de meilleur solveur dans l'absolu.** Certains sont particulièrement bons ou mauvais selon le générateur qui a produit le labyrinthe : la structure de l'instance compte autant que l'algorithme.

C'est exactement l'intuition qu'on retrouve en recherche opérationnelle : on choisit une méthode de résolution en fonction des instances réelles.
