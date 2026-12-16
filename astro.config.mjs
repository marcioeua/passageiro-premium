// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync } from 'node:fs';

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


// Datas dos posts, lidas do frontmatter (updatedDate, se houver, senão pubDate).
// Usadas no <lastmod> do sitemap e para saber quais posts são novos no aviso ao IndexNow.
const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const posts = readdirSync(BLOG_DIR)
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) => {
    const fm = readFileSync(new URL(f, BLOG_DIR), 'utf8').split('---')[1] ?? '';
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1]?.trim();
    if (get('draft') === 'true') return null;
    const date = get('updatedDate') ?? get('pubDate');
    return date ? { slug: f.replace(/\.mdx?$/, ''), category: get('category') ?? 'dicas', date: new Date(date) } : null;
  })
  .filter(Boolean);
const newest = (list) => (list.length ? new Date(Math.max(...list.map((p) => +p.date))) : undefined);
const lastmodFor = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/blog') return newest(posts);
  const post = path.match(/^\/blog\/([^/]+)$/);
  if (post) return posts.find((p) => p.slug === post[1])?.date;
  const cat = path.match(/^\/categoria\/([^/]+)$/);
  if (cat) return newest(posts.filter((p) => p.category === cat[1]));
};

// IndexNow: avisa o Bing (e outros buscadores que usam o protocolo) sobre posts novos ou atualizados.
// Só roda no build de produção da Vercel; envia a página inicial, o /blog e os posts dos últimos 3 dias.
// A chave fica em public/<chave>.txt. Falhas só geram aviso no log, nunca quebram o build.
const INDEXNOW_KEY = 'ee6a4aa33434f1630b5f8d3451c13e53';
const indexnow = () => ({
  name: 'indexnow',
  hooks: {
    'astro:build:done': async ({ logger }) => {
      if (process.env.VERCEL_ENV !== 'production') return;
      const since = Date.now() - 3 * 864e5;
      const urlList = [`${SITE}/`, `${SITE}/blog/`, ...posts.filter((p) => +p.date >= since).map((p) => `${SITE}/blog/${p.slug}/`)];
      try {
        const res = await fetch('https://api.indexnow.org/indexnow', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ host: new URL(SITE).host, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList }),
          signal: AbortSignal.timeout(10000),
        });
        logger.info(`IndexNow: ${urlList.length} URLs enviadas (HTTP ${res.status})`);
      } catch (e) {
        logger.warn(`IndexNow falhou: ${e}`);
      }
    },
  },
});

// Tabelas dos posts: cada célula recebe o título da coluna em data-label,
// para o CSS empilhar as linhas como cartões no celular (nada fica cortado à direita).
const rehypeTableLabels = () => (tree) => {
  const text = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(text).join('')).trim();
  const find = (n, tag, out = []) => {
    if (n.tagName === tag) out.push(n);
    (n.children ?? []).forEach((c) => find(c, tag, out));
    return out;
  };
  for (const table of find(tree, 'table')) {
    const heads = find(table, 'th').map(text);
    for (const tr of find(table, 'tr')) {
      find(tr, 'td').forEach((td, i) => {
        if (heads[i]) td.properties = { ...td.properties, dataLabel: heads[i] };
      });
    }
  }
};

export default defineConfig({
  site,
  markdown: { rehypePlugins: [rehypeTableLabels] },
  integrations: [mdx(), sitemap({
      filter: (page) => !page.includes('/busca'),
      serialize: (item) => {
        const lastmod = lastmodFor(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod: lastmod.toISOString() } : item;
      },
    }),
    pagefind(),
    indexnow(),
  ],
  // CSS embutido no HTML: a página nunca aparece sem estilo se um arquivo .css separado falhar ao carregar
  build: { inlineStylesheets: 'always' },
});
