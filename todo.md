# 官网待办(用户侧)

- [ ] **Cloudflare Pages 连接仓库并部署**
  - Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git → 选 `frankdou/SpokenPage-Site`;项目名填 `foliochime-site`
  - 构建配置:Framework preset = **Astro**;Build command `npm run build`;Output directory `dist`
  - 首次部署得到 `https://foliochime-site.pages.dev`(与 `astro.config.ts` 的 `site` 一致,零配置改动);之后 push 到 master 自动部署

- [ ] **审校 ja / ko / zh-tw 初译文案**
  - 文件:`src/i18n/ui.ts`(按语言分节,直接改对应键值)
  - 当前为机器初译,上架前建议母语者过一遍;zh-Hans/en 已按 App Store listing 校准,可作参照

- [ ] **App 上架日:填入真实下载链接**
  - `src/site.ts` → `appStoreUrl: 'https://apps.apple.com/app/idXXXXXXXXXX'`(替换 `null`)
  - push 后全站 CTA 自动从"Coming soon"占位变为真实 App Store 按钮
  - App Store Connect 的 **Support URL** 必填项:填站点首页 URL(页脚有联系邮箱);原 `/support/` 页已删除,勿再填旧路径
  - 顺带考虑:App 设置页加一个"隐私政策"外链入口(指向本站 `/privacy/`,非强制但审核观感好)
  - 若购买自定义域名:改 `astro.config.ts` 的 `SITE_URL`(或设 `SITE_URL` 环境变量)+ `public/robots.txt` 的 sitemap 地址

- [ ] **上架前:核实名称与补齐法律声明**
  - **商标核实**:原名 SpokenPage 与 App Store 在架的 "Audio Books - Spokenpages"(开发者 ICarta Ltd,2023 年上线)仅差一个 s 且同为图书/有声书类目;2026-11-29 已更名为 FolioChime(网络重名核查零命中,候选含 FolioChime/QuireTone/LeafMurmur 等)。上架前仍需做正式商标检索(USPTO / 中国商标网,第 9、42 类),必要时咨询律师。
  - **版权主体**:页脚现为 `© 2026 FolioChime`(产品名,改 `src/site.ts` 的 `name` 即全站生效)。确认版权权利人署名(公司全称或个人名),确认后更新页脚 © 行。
  - **使用条款**:站点目前只有隐私政策。若 App 后续引入内购,苹果通常要求提供 EULA(可用苹果标准 EULA);届时新增 Terms 页并接入导航/页脚。
