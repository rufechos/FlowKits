// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: the public URL of the store (custom domain once there is one).
const site = process.env.SITE_URL || 'https://flowkits-six.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
      filter: (page) => !/\/(thank-you|gracias|privacy|privacidad|legal|aviso-legal)\/$/.test(page) && new URL(page).pathname !== '/',
    }),
  ],
});
