---
title: Heros, mon jeu de rôle et son moteur en Java
summary: Un jeu de rôle que j'ai inventé en 2019 sur papier, puis un programme Java de 34 000 lignes qui assiste le maître du jeu et automatise presque toute la partie.
year: "2019 · 2025 – 2026"
order: 2026.0
kind: personal
team: Projet personnel (avec quelques contributeurs)
stack: [Java, JSON, GitHub Actions, Python/Tkinter]
themes: [software, games, simulation]
featured: false
motif: dice
links:
  - label: Code source sur GitHub
    href: https://github.com/Vincentcestmoi/Heros_assist
---

## Le jeu

J'ai inventé **Héros** en 2019 : un jeu de rôle sur papier, avec de petites cartes de monstres, de personnages et d'équipements. On y lance des dés de 4 à 20 faces, on choisit parmi onze classes de personnages, on vénère des dieux et on explore des lieux (Olympe, Enfers, Mer, Monts…). J'y joue avec mes amis, en parties de cinq joueurs.

## Le programme

En septembre 2025, j'ai voulu **apprendre Java**. J'ai choisi de le faire en écrivant un assistant pour le maître du jeu : lancer les dés, suivre les points de vie. Version après version, Heros_assist a fini par prendre en charge **presque toutes les interactions qui ne se passent pas entre joueurs**. Aujourd'hui, une seule personne suffit pour mener une partie à cinq. Les joueurs restent libres d'ignorer les suggestions du programme.

C'est mon plus gros projet : environ **34 000 lignes de Java** et **plus de 900 commits** en un an, dont j'ai écrit l'immense majorité.

```text
Kael c'est votre tour, vous êtes aux enfers.
Que voulez-vous faire : (E)xplorer/(m)onter/(c)ustom/(s)tatistique/…
E
---------------------Expédition-------------------------
D4 : 2
Vous apercevez un ??? solitaire.
Voulez vous l'attaquer ? O/n O
Quel joueur veut passer en première ligne ?
1
Kael est en première ligne.
Aria entrez votre action : (A)ttaquer/(f)uir/(e)ncaisser/(t)irer/…
t
entrez votre puissance de tir actuelle : 12
le ??? est mort.
Vous fouillez le corps du ???.
Vous récupérez un équipement rang 0 :
gros caillou (deux main)
+3 attaque(s)
--------------------Fin du combat-----------------------
Aria a gagné un niveau !
Nouvelle compétence débloquée : Coup critique !
```

*Extrait d'une vraie session : deux joueurs explorent les Enfers.*

## Ce que j'ai construit

- **Une architecture orientée objet** pensée pour grandir : une hiérarchie `Entite → Jouable → Joueur` déclinée en onze classes de personnages (Alchimiste, Archimage, Ranger, Shaman…), des monstres et des boss spécialisés, et 25 énumérations qui portent les règles du jeu.
- **Un moteur de combat au tour par tour** : lignes de front, états (assommé, berserk…), mana, aura, PvP.
- **Une génération de monstres à difficulté progressive** : les patrouilles de chaque zone sont tirées depuis des fichiers JSON, avec une difficulté qui augmente selon le temps écoulé, les rencontres passées et la difficulté choisie.
- **Équipement, artisanat, alchimie, quêtes et familiers**, avec des tirages pondérés.
- **La persistance** : sauvegarde automatique et chargement des données en JSON.
- **L'outillage** : scripts de build, intégration continue GitHub Actions qui compile et rejoue des scénarios de test, suivi par issues et versions numérotées (V1.15).
- **Un outil annexe** en Python/Tkinter pour suivre les points de vie d'un groupe.

Quelques amis ont contribué ponctuellement (sons, textes, internationalisation des messages). J'ai aussi utilisé Copilot comme assistant.

## Équilibrer le jeu

L'équilibrage s'est fait surtout **de façon empirique**, à force de parties, complété par des **calculs de moyennes** et des comparaisons avec le contenu équivalent du jeu : un nouveau monstre ou un nouvel objet doit rester cohérent avec ceux du même rang.

## Ce que j'en retiens

Apprendre un langage sur un vrai projet, c'est apprendre aussi à faire vivre un code qui grossit : réorganiser une poignée de classes en une architecture structurée, rester maintenable grâce à la CI et aux issues, et équilibrer un système plein d'aléatoire grâce aux retours de vrais joueurs.
