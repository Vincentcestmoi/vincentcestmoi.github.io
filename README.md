# Portfolio de Vincent Bruneau

Site statique **Astro 7** (Node 26), en français, déployé sur **GitHub Pages**.

## Développer

```bash
nvm use            # Node 26 (voir .nvmrc)
npm install
npm run dev        # http://localhost:4321
npm run build      # génère dist/
npm run preview    # sert dist/
```

## Où modifier le contenu

Tout le contenu est en **Markdown** (`.md`, ou `.mdx` pour y insérer des composants) dans `src/content/`. Le texte va dans le corps du fichier ; les données courtes (titre, dates, liens…) dans l'en-tête entre `---`. Pas besoin de toucher au code.

| Quoi | Où |
|---|---|
| Identité, accroche (corps du fichier), disponibilité, chiffres clés, contact, langues | `src/content/profil/index.md` |
| Titre et introduction de chaque section de l'accueil ; thèmes de stage (`contact.md`) | `src/content/accueil/*.md` |
| Formation, emplois, engagement (`group`, tri par `order` décroissant ; `station` = nom court sur le plan de l'accueil) | `src/content/parcours/*.md` |
| Compétences | `src/content/competences/*.md` |
| Centres d'intérêt (`icon` : `pawn`, `book`, `chat`, `terminal`) | `src/content/interets/*.md` |
| Concours & événements | `src/content/evenements/*.md` |
| Collègues & amis | `src/content/personnes/*.md` |
| Projets (un fichier par projet ; captures via `gallery`) | `src/content/projects/fr/*.md` |
| Histoires : présentation dans `index.md`, un fichier par chapitre | `src/content/ecriture/<histoire>/` |
| Captures d'écran et photos | `src/assets/` |
| Textes d'interface (menus, boutons) | `src/i18n.ts` |
| CV PDF | le placer dans `public/` puis renseigner `cvPdf` dans `src/content/profil/index.md` |
| Couleurs et typographie | `src/styles/global.css` (variables en haut du fichier) |
| Couleur de chaque thème de projet | `themeColors` dans `src/lib/projects.ts` |

Les champs de chaque dossier sont validés par `src/content.config.ts` : une faute de frappe dans un en-tête fait échouer `npm run build` avec un message clair. Les espaces avant `:` `;` `!` `?` sont rendues insécables automatiquement (`src/lib/typo.mjs`).

## Design

Le site suit un **plan de réseau de transport** : chaque type de contenu est une ligne de couleur (formation jaune, projets vert, emplois bleu, engagement magenta, écriture orange), et le parcours mène au terminus « stage ». Les règles sont dans [`DESIGN.md`](DESIGN.md), le contexte produit dans [`PRODUCT.md`](PRODUCT.md). Titres en Bricolage Grotesque, texte en Public Sans.

## Mettre en ligne sur GitHub Pages

1. Créer le dépôt : `Vincentcestmoi.github.io` pour une URL racine, ou n'importe quel autre nom pour une URL en `/<nom>/`.
2. Pousser ce dossier sur la branche `main`.
3. Sur GitHub, aller dans **Settings → Pages → Build and deployment → Source** et choisir **GitHub Actions**.
4. Le workflow `.github/workflows/deploy.yml` construit le site avec Node 26 et le publie. `SITE_URL` et `BASE_PATH` sont déduits du nom du dépôt.

## Questionnaires
`questionnaire/round-N.html` est un formulaire autonome à ouvrir dans un navigateur ; il exporte les réponses en Markdown. Le suivi est dans `docs/QUESTIONNAIRE-LOG.md`.
