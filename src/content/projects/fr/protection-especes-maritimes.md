---
title: Protection des espèces maritimes
summary: "Choisir le moins de cases possible d'une carte marine pour protéger un quota de chaque espèce de poisson, puis avec des zones rectangulaires. 343 instances, sept heuristiques et des bornes inférieures pour mesurer l'écart à l'optimum."
year: "2024"
order: 2024.4
kind: academic
team: Projet de L1 à trois · chef de projet
stack: [Python, Heuristiques, Bornes inférieures]
themes: [optimisation, algorithms]
featured: true
motif: sea
members:
  - name: Aloyse Arnaud
    href: https://github.com/aloyse33
  - name: Lucien Glasson
    href: https://github.com/lulu-froid
    linkedin: https://fr.linkedin.com/in/lucien-glasson-816262288
gallery:
  - src: ../../../assets/projects/poissons-1.png
    alt: "Carte 30 × 30 : terre en marron, densité de poissons en bleu, 9 cases sécurisées en jaune"
    caption: "Problème 1, heuristique par complétion sur une carte 30 × 30 à 5 espèces : 9 cases sécurisées, ce qui égale la borne inférieure, donc la solution est optimale. Rendu réalisé pour ce portfolio à partir de nos solveurs."
  - src: ../../../assets/projects/poissons-2.png
    alt: "Même carte avec 12 zones rectangulaires entourées de rouge"
    caption: "Problème 2, heuristique par extension : 12 zones rectangulaires non adjacentes, 16 cases au total."
---

## Le problème

Une carte marine est une grille de cases d'eau ou de terre, et chaque case abrite des poissons de plusieurs espèces. Pour chaque espèce, il faut protéger un **quota** de poissons.

- **Problème 1 :** sécuriser **le moins de cases possible** en atteignant tous les quotas.
- **Problème 2 :** même objectif, mais les cases sécurisées doivent former des **zones rectangulaires** pleines, sans terre, sans contact entre elles, et en nombre limité.

C'est une variante de **couverture d'ensembles**, un problème NP-difficile. Le corpus comptait **343 instances**, de 10 × 10 à **500 × 500** cases.

## Le modèle

On cherche un ensemble *S* de cases qui minimise |*S*| tel que, pour chaque espèce *e*, Σ<sub>c∈S</sub> poissons(*c*, *e*) ≥ quota(*e*). Pour le problème 2, *S* doit être l'union d'au plus *N* rectangles disjoints et non adjacents.

Pour juger nos solutions sans solveur exact, nous avons calculé deux **bornes inférieures** (minorants) : l'une espèce par espèce, l'autre sur le total des poissons. Quand une heuristique atteint la borne, sa solution est **prouvée optimale**.

## Nos algorithmes

- **Problème 1 :** un algorithme naïf, un glouton, une méthode espèce par espèce, et surtout une heuristique **par complétion**, qui choisit à chaque étape la case qui fait le plus progresser les quotas restants.
- **Problème 2 :** un glouton adapté aux zones, une heuristique par **extension** qui crée et agrandit des rectangles selon le meilleur rapport poissons/case, et une méthode qui minimise le nombre de zones.
- Autour : un lecteur d'instances, un **vérificateur** indépendant de solutions et des scripts de mesure.

## Résultats

**Problème 1** (343 instances) :

| Algorithme | Cases sécurisées (moyenne) | Solutions prouvées optimales | Temps moyen |
|---|---|---|---|
| **Complétion** | **16,8** | **176** | 0,33 s |
| Glouton | 23,3 | 55 | 0,10 s |
| Naïf | 4 068 | 0 | 0,007 s |

Sur les 28 instances de 500 × 500, la complétion est optimale **22 fois sur 28**.

**Problème 2 :** à elles trois, les heuristiques résolvent **334 instances sur 343**. Les 9 restantes sont **infaisables** : pour 3 d'entre elles, le quota dépasse le nombre total de poissons, et pour les 6 autres, c'est la contrainte de forme des zones qui rend le quota inaccessible.

## Mon rôle

J'étais **chef de projet**. J'ai conçu l'architecture et écrit le code, conçu l'une des deux bornes inférieures et la meilleure heuristique (la complétion), et démontré l'infaisabilité des instances que nos solveurs ne résolvaient pas.

## Ce que j'en retiens

Mon premier vrai projet d'optimisation. Sans solveur exact, une **borne inférieure** est ce qui permet de savoir si une solution est bonne, et parfois de prouver qu'elle est optimale. Une instance non résolue n'est pas forcément un échec : elle peut aussi être infaisable, et cela se démontre.
