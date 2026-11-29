// 站点级配置。上架 / 换域名 / 换邮箱只改这里。
export const SITE = {
  // Cloudflare Pages 默认域；换域名：设 SITE_URL 环境变量（与 astro.config.ts 同源）并改 public/robots.txt
  url: import.meta.env.SITE_URL ?? 'https://spokenpage-site.pages.dev',
  name: 'SpokenPage',
  // 支持邮箱：全站页脚联系入口，隐私政策指向此处
  contactEmail: 'douyongqing@gmail.com',
  // App Store 上架后填真实链接（形如 https://apps.apple.com/app/idXXXXXXXXXX），
  // 填上前全站 CTA 显示“即将上线”占位
  appStoreUrl: null as string | null,
  androidUrl: null as string | null,
};
