import { statSync } from 'node:fs';
import { resolve } from 'node:path';
import { posts } from '../data/posts.js';
import rates from '../data/rates.json';
import { SITE, HOME_ALTERNATES, LANGUAGES } from '../data/site.js';

export const prerender = true;

const pageSources = {
  '/': ['src/pages/index.astro', 'src/data/faqs.js'],
  '/robux-after-tax': ['src/pages/robux-after-tax.astro', 'src/data/tool-pages-a.js'],
  '/robux-before-tax': ['src/pages/robux-before-tax.astro', 'src/data/tool-pages-a.js'],
  '/gamepass-tax-calculator': ['src/pages/gamepass-tax-calculator.astro', 'src/data/tool-pages-b.js'],
  '/developer-product-calculator': ['src/pages/developer-product-calculator.astro', 'src/data/tool-pages-b.js'],
  '/rates': ['src/pages/rates.astro', 'src/data/rates.json'],
  '/robux-tax-chart': ['src/pages/robux-tax-chart.astro', 'src/data/rates.json'],
  '/about': ['src/pages/about.astro'],
  '/contact': ['src/pages/contact.astro'],
  '/privacy-policy': ['src/pages/privacy-policy.astro'],
  '/terms-and-conditions': ['src/pages/terms-and-conditions.astro'],
  '/blog': ['src/pages/blog/index.astro', 'src/data/posts.js', 'src/data/posts-2026.js'],
  '/guides/what-is-robux-tax': ['src/pages/guides/what-is-robux-tax.astro']
};

const modified = (sources) => sources
  .map((source) => statSync(resolve(process.cwd(), source)).mtime)
  .reduce((latest, date) => date > latest ? date : latest)
  .toISOString()
  .slice(0, 10);

const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const entries = new Map();
const add = (path, sources, alternates = []) => {
  entries.set(path, { path, lastmod: modified(sources), alternates });
};

for (const language of LANGUAGES) {
  add(language.path, ['src/pages/[lang].astro', 'src/data/i18n.js', 'src/data/i18n-more.js'], HOME_ALTERNATES);
}
for (const [path, sources] of Object.entries(pageSources)) add(path, sources, path === '/' ? HOME_ALTERNATES : []);
for (const post of posts) {
  add(`/blog/${post.slug}`, ['src/pages/blog/[slug].astro', 'src/data/posts.js', 'src/data/posts-2026.js']);
}
for (const currency of Object.keys(rates.currencies)) {
  add(`/robux-to-${currency.toLowerCase()}-calculator`, ['src/pages/robux-to-[cur]-calculator.astro', 'src/data/rates.json', 'src/data/copy.js']);
}

const urls = [...entries.values()].map(({ path, lastmod, alternates }) => {
  const links = alternates.map(({ lang, href }) =>
    `<xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}"/>`
  ).join('');
  return `  <url>\n    <loc>${escapeXml(SITE + path)}</loc>\n    <lastmod>${lastmod}</lastmod>${links ? `\n    ${links}` : ''}\n  </url>`;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;

export const GET = () => new Response(xml, {
  headers: { 'Content-Type': 'application/xml; charset=utf-8' }
});
