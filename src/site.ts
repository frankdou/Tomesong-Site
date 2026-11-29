// 站点级配置。上架 / 换域名 / 换邮箱只改这里。
export const SITE = {
  // Cloudflare Pages 默认域；买自定义域名后改 astro.config.ts 的 site（或 SITE_URL 环境变量）
  url: 'https://spokenpage-site.pages.dev',
  name: 'SpokenPage',
  // 占位：域名确定后替换成真实邮箱
  contactEmail: 'support@spokenpage.app',
  // App Store 上架后填真实链接（形如 https://apps.apple.com/app/idXXXXXXXXXX），
  // 填上前全站 CTA 显示“即将上线”占位
  appStoreUrl: null as string | null,
  androidUrl: null as string | null,
};
