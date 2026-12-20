---
title: Théorie des automates & langages
summary: "En binôme, une bibliothèque C d'automates finis avec un shell interactif : constructions de Thompson et de Glushkov, opérations sur les automates, déterminisation, intersection."
year: "2024"
order: 2024.2
kind: academic
team: Projet de L2 en binôme
stack: [C, Automates, Structures de données]
themes: [algorithms]
featured: false
motif: automaton
members:
  - name: Aloyse Arnaud
    href: https://github.com/aloyse33
gallery:
  - src: ../../../assets/projects/automates-1.png
    alt: "Automate de Glushkov à 4 états reconnaissant (a+b)*a"
    caption: "L'automate de Glushkov de l'expression (a+b)*a, produit par notre bibliothèque et dessiné avec Graphviz."
---

## Le projet

À partir d'un squelette fourni par l'enseignant (le shell interactif, le parseur d'expressions régulières et les prototypes documentés), nous devions **implémenter le cœur** d'une bibliothèque d'automates finis en C. Le sujet était volontairement **trop long** pour le temps imparti, de mi-novembre à mi-décembre 2024.

Nous avons implémenté :

- les automates à partir d'expressions régulières, par les constructions de **Thompson** et de **Glushkov** ;
- les opérations : **union**, **concaténation**, **étoile**, **miroir**, émondage ;
- les tests : acceptation d'un mot, déterminisme, complétude, vide ;
- la **déterminisation** par sous-ensembles, le complément et l'**intersection** par produit ;
- l'élimination d'états, pour repasser d'un automate à une expression régulière.

La minimisation n'a pas pu être faite dans les délais.

## Mon rôle

J'ai écrit les **structures de données** de base, c'est-à-dire le graphe des transitions et les tableaux de booléens, ainsi qu'une partie des opérations : concaténation, union, miroir. J'ai aussi traqué les **fuites mémoire**. Mon binôme a pris en charge la déterminisation, l'intersection et l'essentiel des expressions régulières.

## Ce que j'en retiens

Manipuler des structures dynamiques en C sans perdre un octet, voir la théorie des langages devenir du code, et apprendre à **prioriser** quand on ne pourra pas tout faire.
