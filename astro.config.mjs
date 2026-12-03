// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';

// Gera o índice de busca do Pagefind ao fim de todo `astro build` (inclusive na Vercel)
const pagefind = () => ({
  name: 'pagefind',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const { createIndex, close } = await import('pagefind');
      const { index } = await createIndex();
      const { page_count } = await index.addDirectory({ path: fileURLToPath(dir) });
      await index.writeFiles({ outputPath: fileURLToPath(new URL('pagefind/', dir)) });
      await close();
      logger.info(`Índice de busca gerado com ${page_count} páginas`);
    },
  },
});

// Endereço oficial do blog (sitemap, robots.txt, links canônicos e botões de compartilhar).
// SITE_URL permite sobrescrever, por exemplo para testes; em desenvolvimento local usa localhost.
const SITE = 'https://www.passageiropremium.com';
const site = process.env.SITE_URL ?? (process.env.VERCEL ? SITE : 'http://localhost:4321');

export default defineConfig({
  site,
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/busca') }), pagefind()],
  // CSS embutido no HTML: a página nunca aparece sem estilo se um arquivo .css separado falhar ao carregar
  build: { inlineStylesheets: 'always' },
});
