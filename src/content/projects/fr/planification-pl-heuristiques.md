---
title: "Tournées de soins à domicile : PLNE & heuristiques"
summary: "Planifier une semaine de visites à domicile (qui visite quel patient, quel jour, dans quel ordre) avec un programme linéaire en nombres entiers résolu par Gurobi, puis le comparer à des heuristiques gloutonnes codées en Java."
year: "2025"
order: 2025.9
kind: academic
team: Projet de L3 en binôme · chef de projet
stack: [Java, Gurobi, PLNE, GitHub Actions]
themes: [optimisation, algorithms]
featured: true
motif: calendar
members:
  - name: Micky Mari
    href: https://github.com/PGII33
---

## Le problème

Des **patients** répartis dans différents secteurs doivent être visités à domicile par des **soignants** pendant une semaine de cinq jours. Chaque cas ajoute ses contraintes :

- un patient demande un certain nombre de visites, dont certaines exigent un soignant **expérimenté** (niveau 2) ;
- pour la **continuité des soins**, un patient ne peut pas voir plus de *k* soignants différents ;
- au plus une visite par patient et par jour, et chaque visite dure 30 minutes ;
- chaque soignant a une **charge horaire maximale** par jour, trajets entre secteurs compris ;
- tous partent du même point le matin et y reviennent le soir.

**Objectif :** soigner le plus de patients possible. Si tout le monde est soigné, on cherche ensuite à **finir la semaine plus tôt** ou à **équilibrer la charge** entre soignants.

C'est un problème de planification et de **tournées de véhicules** à la fois, difficile dès quelques dizaines de patients. Notre corpus comptait 54 instances, jusqu'à **120 patients, 15 soignants et 12 secteurs**.

## Le modèle

Nous avons conçu le modèle à deux, et c'est **Micky** qui en a réalisé l'essentiel de l'implémentation avec l'API Java de **Gurobi** :

- **variables binaires** : patient traité ou non, visite (soignant, patient, jour), trajet d'un secteur à un autre ;
- **contraintes** : visites requises, compétence, continuité des soins, durée de travail ≤ horaire, circuits partant et revenant au dépôt, avec élimination des sous-tours ;
- **trois objectifs**, chacun traité dans un modèle séparé : maximiser le nombre de patients traités, minimiser la date de fin moyenne, minimiser le déséquilibre de charge.

## Les heuristiques

Trois heuristiques **gloutonnes** construisent le planning visite par visite, chacune selon sa propre règle de choix : le patient qui demande le moins de visites, celui qui en demande le plus, ou le plus proche géographiquement. Une **recherche locale** par permutation de consultations améliore ensuite l'équilibre. Le programme garde la meilleure solution trouvée et un **garde-fou de temps** borne chaque exécution.

Autour, nous avons développé tout l'outillage d'un vrai challenge : lecture des instances, écriture des solutions, un **vérificateur** indépendant, un **évaluateur** et des workflows GitHub Actions qui reconstruisent et testent les six programmes.

## Résultats

Chaque méthode disposait de 300 secondes par instance.

| Instance (secteurs-patients-soignants) | Meilleure heuristique | Gurobi |
|---|---|---|
| A-5-40-4 | fin en 3,25 jours | **fin en 1,75 jour** |
| B-5-80-6 | fin en 4,83 jours | **fin en 2,17 jours** |
| A-10-128-11 | 128/128 patients, fin en 3,91 jours | dépasse le temps limite |
| G-12-120-15 | **120/120 patients**, fin en 3,53 jours | — |

- Quand **Gurobi** termine, il est nettement meilleur et il a traité tous les patients sur toutes les instances qu'il a résolues. En revanche, il dépasse le temps limite dès que les instances grossissent, et presque toujours sur les objectifs secondaires.
- Les **heuristiques** fournissent toujours une solution dans le temps imparti, même sur les plus grandes instances.

## Mon rôle

J'étais **chef de projet** et le principal développeur Java du binôme. La modélisation et la réflexion sur les heuristiques se sont faites à deux. J'ai ensuite **implémenté les heuristiques**, la lecture et l'écriture des instances, le **vérificateur** de solutions, les structures de données et l'intégration continue. L'historique git me compte environ 230 commits sur 280, mais il ne dit pas tout : les correctifs du modèle Gurobi, réfléchis à deux, ont été implémentés sur ma machine. L'essentiel du mérite de l'implémentation du modèle revient à Micky.

## Ce que j'en retiens

Une méthode exacte donne la meilleure réponse, **si elle a le temps**. Sur un vrai problème, il faut souvent combiner les deux approches : des heuristiques rapides pour toujours avoir une solution, et un solveur pour mesurer à quelle distance de l'optimum on se trouve.
