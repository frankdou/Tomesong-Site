import { SITE } from '../site';

// 由代码生成，网站地址才只用在 src/site.ts 改一处
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`);
