export const SITE = (import.meta.env.SITE || 'https://robux-tax-calculator.vercel.app').replace(/\/+$/, '');
export const PRODUCTION_SITE = 'https://robuxtaxcalculator.online';
export const IS_PRODUCTION_SITE = SITE === PRODUCTION_SITE;
export const SITE_NAME = 'Robux Tax Calculator';

export const LANGUAGES = [
  { code: 'en', og: 'en_US', name: 'English', native: 'English', path: '/' },
  { code: 'hi', og: 'hi_IN', name: 'Hindi', native: 'हिन्दी', path: '/hi' },
  { code: 'de', og: 'de_DE', name: 'German', native: 'Deutsch', path: '/de' },
  { code: 'es', og: 'es_ES', name: 'Spanish', native: 'Español', path: '/es' },
  { code: 'fr', og: 'fr_FR', name: 'French', native: 'Français', path: '/fr' },
  { code: 'pt', og: 'pt_BR', name: 'Portuguese', native: 'Português', path: '/pt' },
  { code: 'ja', og: 'ja_JP', name: 'Japanese', native: '日本語', path: '/ja' },
  { code: 'id', og: 'id_ID', name: 'Indonesian', native: 'Bahasa Indonesia', path: '/id' },
  { code: 'ko', og: 'ko_KR', name: 'Korean', native: '한국어', path: '/ko' }
];

export const HOME_ALTERNATES = [
  ...LANGUAGES.map((l) => ({ lang: l.code, href: SITE + l.path })),
  { lang: 'x-default', href: SITE + '/' }
];

