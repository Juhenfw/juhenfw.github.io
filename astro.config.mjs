import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://juhenfw.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});