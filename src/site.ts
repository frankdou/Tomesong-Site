// 站点级配置。换名 / 上架 / 换域名 / 换邮箱只改这里。
// SITE.name 会注入全站五语文案（src/i18n/ui.ts）、页眉页脚与 SEO 元数据——产品改名只动这一个字段。
export const SITE = {
  // Cloudflare Pages 默认域；换域名：设 SITE_URL 环境变量（与 astro.config.ts 同源）并改 public/robots.txt。
  // import.meta.env 加 ?.：astro.config.ts 会经 src/i18n/ui.ts 间接加载本文件，
  // 纯 Node 下没有 import.meta.env，可选链兜底到默认域。
  url: import.meta.env?.SITE_URL ?? 'https://spokenpage-site.pages.dev',
  name: 'FolioChime',
  // 支持邮箱：全站页脚联系入口，隐私政策指向此处
  contactEmail: 'douyongqing@gmail.com',
  // App Store 上架后填真实链接（形如 https://apps.apple.com/app/idXXXXXXXXXX），
  // 填上前全站 CTA 显示“即将上线”占位
  appStoreUrl: null as string | null,
  androidUrl: null as string | null,
};
