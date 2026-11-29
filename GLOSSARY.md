# GLOSSARY

本站(宣传官网)的领域词汇。只收词义,不收实现细节。

## 词表

- **FolioChime** — 被宣传的 iOS 应用:上传 PDF → 解析成排版整齐的书 → 朗读/阅读。2026-11-29 由 SpokenPage 更名(原名与 App Store 在架 "Spokenpages" 撞名);开发仓库仍为 `frankdou/SpokenPage`。
- **Listing copy(上架文案)** — 为 App Store Connect 准备的名称/副标题/宣传文本/关键词(见开发仓库 `docs/appstore-listing*.md`)。本站文案以它为骨架复用。
- **Default locale(默认语言)** — 根路径 `/` 呈现的语言,当前为**英文**。其余四种语言使用目录前缀。
- **Locale route(语言路由)** — 五语言的目录式 URL:`/`(英文)、`/ja/`、`/ko/`、`/zh-hans/`、`/zh-tw/`。每种语言下同一组页面(home / privacy)。
- **x-default** — hreflang 里指向默认语言(英文)的规范条目,供语言不匹配的搜索用户兜底。
- **CTA placeholder(下载占位)** — App Store 上架前,下载按钮以"Coming soon"占位;上架后在配置填入真实链接,全站生效。
- **On-device processing(本地处理)** — App 的核心卖点:PDF 解析、文本转语音、存储全部发生在用户设备上,无服务器无上传。隐私政策的立论基础。
- **Site base URL(站点基域)** — 生成 canonical/hreflang/sitemap 绝对 URL 的根地址。当前为 Cloudflare Pages 默认域 `https://foliochime-site.pages.dev`;换自定义域名时只改配置。
