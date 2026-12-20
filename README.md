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

| Quoi | Où |
|---|---|
| Identité, accroche, contact, formation, expériences, compétences, langues, centres d'intérêt | `src/data/profile.ts` |
| Projets (un fichier Markdown par projet ; captures via `gallery`) | `src/content/projects/fr/*.md` |
| Captures d'écran des projets | `src/assets/projects/` |
| Textes d'interface (menus, boutons) | `src/i18n.ts` |
| Photos | `src/assets/` |
| CV PDF | le placer dans `public/` puis renseigner `cvPdf` dans `src/data/profile.ts` |
| Couleurs et typographie | `src/styles/global.css` (variables en haut du fichier) |

Les champs d'un projet (`title`, `summary`, `featured`, `motif`…) sont validés par `src/content.config.ts`.

## Mettre en ligne sur GitHub Pages

1. Créer le dépôt : `Vincentcestmoi.github.io` pour une URL racine, ou n'importe quel autre nom pour une URL en `/<nom>/`.
2. Pousser ce dossier sur la branche `main`.
3. Sur GitHub, aller dans **Settings → Pages → Build and deployment → Source** et choisir **GitHub Actions**.
4. Le workflow `.github/workflows/deploy.yml` construit le site avec Node 26 et le publie. `SITE_URL` et `BASE_PATH` sont déduits du nom du dépôt.

## Questionnaires
`questionnaire/round-N.html` est un formulaire autonome à ouvrir dans un navigateur ; il exporte les réponses en Markdown. Le suivi est dans `docs/QUESTIONNAIRE-LOG.md`.
