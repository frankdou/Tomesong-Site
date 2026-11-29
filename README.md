# FolioChime 官网

FolioChime(iOS 听书 App)的宣传官网:SEO 优先的静态站,五语言,Cloudflare Pages 部署。

## 技术栈

Astro 5 + Tailwind 4 + @astrojs/sitemap。默认**零客户端 JS**,产物纯静态。

## 页面与语言

| 页面 | 路径 |
|---|---|
| 落地页(hero/功能/截图/FAQ/下载) | `/` `/ja/` `/ko/` `/zh-hans/` `/zh-tw/` |
| 隐私政策 | `/privacy/` + 各语言 |

联系邮箱放在全站页脚(`src/site.ts` 的 `contactEmail`)。

- 根路径 `/` = **英文**完整内容;hreflang 五语互指 + x-default;见 `docs/adr/0002`。
- 文案源:`src/i18n/ui.ts`(en 为类型基准;zh-Hans 复用 App Store listing,j/k 初译待母语者审)。

## 命令

```bash
npm install
npm run dev       # 本地开发
npm run build     # 产物 dist/
npm run preview   # 本地验证产物
```

## 换名 / 上架日 / 换域名 / 换邮箱

全部在 **`src/site.ts`**:

```ts
name: 'FolioChime',                                      // 产品名,注入全站五语文案/页眉页脚/SEO
appStoreUrl: 'https://apps.apple.com/app/idXXXXXXXXXX', // null→真实链接,全站 CTA 变按钮
contactEmail: '...',                                     // 支持邮箱(用户联系入口)
```

换自定义域名:改 `astro.config.ts` 的 `SITE_URL`(或设 `SITE_URL` 环境变量)+ `public/robots.txt` 里的 sitemap 地址,push 即全站 canonical/hreflang/sitemap 生效。

## 部署(Cloudflare Pages)

1. Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git → 选 `frankdou/SpokenPage-Site`;项目名填 `foliochime-site`(决定默认域 `foliochime-site.pages.dev`)。
2. 构建配置:Framework preset = **Astro**;Build command `npm run build`;Output `dist`;Node 20+(默认即可)。
3. 首次部署得到 `https://foliochime-site.pages.dev`——与 `astro.config.ts` 当前 `site` 一致,无需改配置。
4. 若分配的域名不同:用上面"换域名"流程改一处即可。
5. 之后每次 push 到 master 自动部署。

## SEO 清单(已内置)

- sitemap(`sitemap-index.xml`,自动) + `robots.txt`
- 每页 canonical 绝对 URL + hreflang 五语互指 + x-default
- JSON-LD:WebSite(全站)、SoftwareApplication+FAQPage(首页)
- og:image(1200×630,`public/og.jpg`)+ twitter card
- 安全响应头(`public/_headers`)
- 语义化 HTML、图片自动 webp+懒加载

## 结构

```
src/
├── i18n/ui.ts        # 五语言文案(唯一文案源)
├── site.ts           # 站点配置(上架链接/邮箱/域名)
├── layouts/Base.astro# SEO 头(canonical/hreflang/JSON-LD/og)+导航+页脚
├── components/       # Home / Privacy 内容组件
└── pages/            # 根=en,[lang]/=其余四语言
GLOSSARY.md           # 领域词汇
docs/adr/             # 架构决策(选型/路由/CTA 占位)
```
