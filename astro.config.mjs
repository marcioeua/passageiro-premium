// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Endereço oficial do blog (sitemap, robots.txt, links canônicos e botões de compartilhar).
// SITE_URL permite sobrescrever, por exemplo para testes; em desenvolvimento local usa localhost.
const SITE = 'https://www.passageiropremium.com';
const site = process.env.SITE_URL ?? (process.env.VERCEL ? SITE : 'http://localhost:4321');

export default defineConfig({
  site,
  integrations: [mdx(), sitemap()],
  // CSS embutido no HTML: a página nunca aparece sem estilo se um arquivo .css separado falhar ao carregar
  build: { inlineStylesheets: 'always' },
});
