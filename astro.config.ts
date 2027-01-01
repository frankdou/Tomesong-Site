import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { defaultLocale, hreflang, locales } from './src/i18n/locales';
import { SITE } from './src/site';

export default defineConfig({
  site: SITE.url,
  // 网址一律以斜杠结尾，和 Cloudflare Pages 实际给出的地址一致，不会多跳转一次
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale, locales: hreflang },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: { prefixDefaultLocale: false },
  },
});
