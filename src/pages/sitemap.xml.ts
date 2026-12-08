import { posts } from '../data/posts.js';
import rates from '../data/rates.json';
import { SITE, HOME_ALTERNATES, LANGUAGES } from '../data/site.js';

export const prerender = true;

export const GET = () => {
  const langPaths = new Set(LANGUAGES.map((l) => l.path));
  const otherPaths = [
    '/robux-after-tax',
    '/robux-before-tax',
    '/gamepass-tax-calculator',
    '/developer-product-calculator',
    '/rates',
    '/robux-tax-chart',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/blog',
    ...posts.map((x) => `/blog/${x.slug}`),
    '/guides/what-is-robux-tax',
    ...Object.keys(rates.currencies).map((c) => `/robux-to-${c.toLowerCase()}-calculator`)
  ];

  const langEntries = [...langPaths].map((u) => {
    const links = HOME_ALTERNATES.map(
      (a) => `<xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}"/>`
    ).join('');
    return `<url><loc>${SITE}${u}</loc><lastmod>${rates.verifiedAt}</lastmod>${links}</url>`;
  });

  const otherEntries = otherPaths.map(
    (u) => `<url><loc>${SITE}${u}</loc><lastmod>${rates.verifiedAt}</lastmod></url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${langEntries.join('')}${otherEntries.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
