// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { typoPlugin } from './src/lib/typo.mjs';

// Pour GitHub Pages : SITE_URL et BASE_PATH sont fournis par le workflow de déploiement.
//  - dépôt <compte>.github.io → BASE_PATH = '/'
//  - autre dépôt (ex. portfolio) → BASE_PATH = '/portfolio'
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://vincentcestmoi.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: { processor: satteri({ hastPlugins: [typoPlugin] }) },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
