---
name: Vincent Bruneau, portfolio
description: Un plan de réseau de transport. Le parcours est une ligne, le prochain arrêt est votre stage.
colors:
  signal-white: "#ffffff"
  platform-grey: "#f3f3ef"
  ink: "#16181d"
  ink-soft: "#3d414a"
  ink-muted: "#5c6069"
  rule: "#dcdcd5"
  line-education: "#ffcd00"
  line-projects: "#00814f"
  line-jobs: "#003ca6"
  line-volunteering: "#be418d"
  line-writing: "#f28e42"
  line-software: "#2f9fd0"
  line-simulation: "#8d653d"
  link: "#003ca6"
  rust-text: "#b8561a"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 6.6vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans Variable, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans Variable, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 650
    lineHeight: 1.3
rounded:
  sm: "8px"
  md: "14px"
  pill: "999px"
spacing:
  stroke: "8px"
  station: "22px"
  gutter: "44px"
  section: "clamp(72px, 10vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  chip:
    backgroundColor: "{colors.platform-grey}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  card:
    backgroundColor: "{colors.signal-white}"
    rounded: "{rounded.md}"
  station:
    backgroundColor: "{colors.signal-white}"
    size: "22px"
---

# Design System: Vincent Bruneau, portfolio

## Overview

**Le plan de réseau.** Le site se lit comme la signalétique d'un réseau de transport : un fond blanc, de l'encre, et des lignes de couleur dont le sens ne change jamais. La formation est la ligne jaune, les projets la verte, les emplois la bleue, l'engagement la magenta, l'écriture l'orange. Le parcours mène à un terminus : le stage, avec sa date et un bouton pour écrire.

Le lecteur principal est un recruteur généraliste. Il doit trouver en trois secondes qui est Vincent, ce qu'il cherche et quand, puis pouvoir le contacter. Tout le reste (projets, parcours, compétences, écriture) se parcourt station par station.

Caractéristiques clés :
- des lignes épaisses (8 px) et des stations rondes cerclées d'encre ;
- une couleur par type de contenu, la même partout ;
- une typographie de signalétique : Bricolage Grotesque pour les titres, Public Sans pour le texte ;
- aucun dégradé, aucune ombre, aucun effet de lueur.

## Colors

### Primary
- **Ink** (`ink`) : texte, boutons principaux, contours des stations.
- **Signal white** (`signal-white`) : le fond, comme un panneau de signalétique.

### Secondary
Les lignes du réseau. Chacune ne sert qu'à son type de contenu :
- `line-education` : formation, carte du réseau, bloc contact ;
- `line-projects` : projets, thème optimisation ;
- `line-jobs` : emplois, thème algorithmique ;
- `line-volunteering` : engagement associatif, thème données ;
- `line-writing` : écriture, thème jeu vidéo ;
- `line-software` et `line-simulation` : thèmes de projets uniquement.

### Neutral
`platform-grey` pour les bandes de section alternées et les cadres d'illustration ; `rule` pour les filets ; `ink-soft` et `ink-muted` pour le texte secondaire (contraste ≥ 6:1 sur blanc).

### Named Rules
**The One Meaning Rule.** Une couleur de ligne désigne toujours le même type de contenu. On ne l'emploie jamais comme simple décoration.

**The Yellow Is Not Text Rule.** Le jaune n'est jamais une couleur de texte. Il sert de trait, de pastille ou d'aplat sous du texte encre.

## Typography

### Hierarchy
- **Display** : le nom dans l'en-tête, les titres de page.
- **Headline** : les titres de section, toujours précédés d'une pastille de la couleur de leur ligne.
- **Title** : titres de projets, de postes, de stations.
- **Body** : Public Sans 18 px, aussi pour la lecture des chapitres.
- **Label** : dates, cadres, métadonnées ; chiffres tabulaires.

**The No Eyebrow Rule.** Pas de surtitre, pas de numérotation 01/02, pas de libellé en capitales monospace. Le titre suffit.

## Layout

Un conteneur de 1240 px maximum, avec des marges de 24 px. Les sections alternent blanc et `platform-grey`. Les listes chronologiques sont des itinéraires verticaux : une gouttière de 44 px avec la ligne et ses stations, le contenu à droite. Sous 1080 px, la carte du réseau de l'accueil devient un itinéraire vertical.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (`platform-grey`, bloc jaune du contact) et des filets de 1,5 px.

## Shapes

Des stations rondes (22 px, contour encre de 4 px), un terminus en disque d'encre à cœur de couleur. Boutons et filtres en pilule. Cartes et cadres à 14 px de rayon.

## Components

- **Route** (`.route`) : liste ordonnée verticale, ligne de couleur `--line`, une station par élément ; `li.terminus` pour le dernier arrêt.
- **Network map** : la carte de l'accueil, ligne jaune de la formation, embranchement vert des projets phares, terminus « stage ».
- **Roundel** (`.roundel`) : pastille de la couleur de ligne, devant un titre, un filtre ou une étiquette.
- **Project card** : bandeau des couleurs de ses thèmes, illustration, puis texte ; toute la carte est cliquable via le titre.
- **Filter** : pilule avec pastille et compteur ; l'état actif passe en encre.
- **Prev/next** (`.pn`) : deux stations sur un tronçon de ligne, vertical sur téléphone.
- **Chapter stops** : la position du chapitre dans le livre, en stations sur la ligne orange.

## Do's and Don'ts

- Do : donner à chaque nouveau type de contenu sa propre ligne et la garder partout.
- Do : garder le contact (date de stage et bouton) visible dès le premier écran.
- Do : vérifier chaque page à 390 px et à 1440 px.
- Don't : ajouter des ombres, des dégradés ou des lueurs.
- Don't : utiliser une couleur de ligne pour décorer.
- Don't : écrire du texte en jaune.
- Don't : faire des trios de cartes identiques, des badges ou des surtitres.
