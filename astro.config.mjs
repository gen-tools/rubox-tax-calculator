import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://robuxtaxcalculator.online',
  output: 'static',
  build: { inlineStylesheets: 'always' }
});
