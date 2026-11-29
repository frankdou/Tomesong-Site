# 官网待办(用户侧)

- [ ] **Cloudflare Pages 连接仓库并部署**
  - Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git → 选 `frankdou/SpokenPage-Site`
  - 构建配置:Framework preset = **Astro**;Build command `npm run build`;Output directory `dist`
  - 首次部署得到 `https://spokenpage-site.pages.dev`(与 `astro.config.ts` 的 `site` 一致,零配置改动);之后 push 到 master 自动部署

- [ ] **审校 ja / ko / zh-tw 初译文案**
  - 文件:`src/i18n/ui.ts`(按语言分节,直接改对应键值)
  - 当前为机器初译,上架前建议母语者过一遍;zh-Hans/en 已按 App Store listing 校准,可作参照

- [ ] **App 上架日:填入真实下载链接**
  - `src/site.ts` → `appStoreUrl: 'https://apps.apple.com/app/idXXXXXXXXXX'`(替换 `null`)
  - push 后全站 CTA 自动从"Coming soon"占位变为真实 App Store 按钮
  - 顺带考虑:App 设置页加一个"隐私政策"外链入口(指向本站 `/privacy/`,非强制但审核观感好)
  - 若购买自定义域名:改 `astro.config.ts` 的 `SITE_URL`(或设 `SITE_URL` 环境变量)+ `public/robots.txt` 的 sitemap 地址
