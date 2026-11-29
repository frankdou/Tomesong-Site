import { defineConfig } from 'astro/config';
import { locales, defaultLocale } from './src/i18n/ui';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE 基域：先用 Cloudflare Pages 默认域，买自定义域名后只改这里（或用环境变量 CF_PAGES_URL 覆盖）。
const SITE_URL =
  process.env.SITE_URL ?? 'https://spokenpage-site.pages.dev';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale,
    locales: [...locales],
    // 默认语言不带前缀（/ = 英文完整内容），其余语言 /ja/ /ko/ /zh-hans/ /zh-tw/
    routing: { prefixDefaultLocale: false },
  },
});
