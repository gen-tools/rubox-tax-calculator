import { defineConfig } from 'astro/config';

const productionSite = 'https://robuxtaxcalculator.online';
const developmentSite = 'https://robux-tax-calculator.vercel.app';
const site = process.env.SITE_URL || (process.env.NODE_ENV === 'production' ? productionSite : developmentSite);

export default defineConfig({
  site,
  output: 'static',
  build: { inlineStylesheets: 'always' }
});
