import { SITE, IS_PRODUCTION_SITE } from '../data/site.js';

export const prerender = true;

export const GET = () =>
  new Response(IS_PRODUCTION_SITE
    ? `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${SITE}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
