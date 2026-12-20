---
title: VideoTracker
summary: "Une application Python pour pointer un objet image par image dans une vidéo, en tirer sa trajectoire et sa vitesse, et exporter les mesures. J'étais responsable des tests unitaires."
year: "2024"
order: 2024.3
kind: academic
team: Projet de L1 à trois · responsable des tests
stack: [Python, Tkinter, OpenCV, Matplotlib, unittest]
themes: [software]
featured: false
motif: video
gallery:
  - src: ../../../assets/projects/videotracker-1.png
    alt: "Fenêtre de VideoTracker : vidéo de chute d'une bille dans du glycérol, mode pointage actif"
    caption: "Le mode pointage sur une vidéo de chute d'une bille dans du glycérol, avec le panneau d'échelle et les commandes de lecture."
---

## Le besoin

Pour étudier un mouvement filmé (une chute, un pendule, une trajectoire…), il faut avancer la vidéo **image par image** et relever la position d'un objet à chaque instant.

## Ce que fait l'application

- lecture de vidéo avec navigation **image par image** et raccourcis clavier ;
- **pointage** de l'objet, avec passage automatique à l'image suivante ;
- **calibration de l'échelle** (deux points et une longueur connue), choix de l'origine et de l'orientation des axes ;
- **graphiques** x(t), y(t), y(x) et v(t) intégrés, et **export CSV**.

Le code sépare modèles, vues et contrôleur (Tkinter pour l'interface, OpenCV pour la vidéo, Matplotlib pour les graphiques).

## Mon rôle : les tests

J'étais **responsable des tests unitaires**. La suite `unittest` compte **28 tests**, tous au vert. Ils couvrent les conversions de coordonnées (absolues, relatives, mise à l'échelle), l'export des données (fixes, aléatoires et vides) et la navigation vidéo. Des **classes factices** isolent les tests de Tkinter et de la vidéo réelle. Une chaîne d'**intégration continue GitLab** lance les tests et la mesure de couverture à chaque envoi.

## Ce que j'en retiens

Tester du code lié à une interface graphique oblige à bien le découper. Les doublures de test et l'intégration continue m'ont montré que les tests orientent aussi la conception du code.
