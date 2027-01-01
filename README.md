# Tomesong 官网

Tomesong（PDF 听书 App，iPhone 和安卓）的官网。纯静态，九种语言，每种语言五页，部署在 Cloudflare Pages。

| 页面 | 路径 |
|---|---|
| 首页 | `/`、`/zh-hans/`、`/zh-tw/`、`/ja/`、`/ko/`、`/es/`、`/pt/`、`/de/`、`/fr/` |
| 帮助与联系（商店里填的支持网址） | 上面的路径加 `support/` |
| 隐私政策（商店里填的隐私政策网址） | 加 `privacy/` |
| 使用条款 | 加 `terms/` |
| 许可与商标 | 加 `licenses/` |

根路径是英文。名词的意思见 `GLOSSARY.md`，为什么这样做见 `docs/adr/`。

## 命令

```bash
npm install
npm run dev       # 本地开发
npm run check     # 类型检查：哪种语言少写了一项文案，会在这里报错
npm run build     # 产物在 dist/
npm run preview   # 看产物
```

`package.json` 里把 `@astrojs/language-server` 固定在 2.16.3：更新的版本在 `npm run check` 时会出错。

## 要改的时候

- **网站地址、上架链接、联系邮箱、条款日期**：都在 `src/site.ts`，只改这一处。填上商店网址后，“即将上线”会自动变成可以点的按钮。
- **文案**：`src/i18n/<语言>.ts`。改了隐私政策或使用条款，把 `src/site.ts` 的 `legalUpdated` 一起改掉。
- **许可与商标**：作品、作者和许可在 `src/i18n/credits.ts`，九种语言共用；网站自己带着的许可全文在 `public/licenses/`。换了字体、样式工具，或者 App 换了声音，要一起改。
- **截图和分享图**：`tools/screenshots/run.sh App仓库`，用 App 的代码画出来，九种语言各一套，大约一分钟。要准备什么写在脚本开头。App 的界面改了，就重跑一遍。
- **截图里的书**：`tools/screenshots/books.json`。只用各国都没有版权的老书原文（作者 1943 年或更早去世，1931 年或更早出版），封面由 `covers.py` 画，不用现成的书封。

## 部署（Cloudflare Pages）

1. Cloudflare 控制台 → Workers & Pages → Create application → 拉到页面最下面，点去 Pages 的链接（Get started 或 Continue to Pages）→ Import an existing Git repository，选 `frankdou/Tomesong-Site` → Begin setup。页面上面默认的选项会建成 Worker，地址是 `项目名.账号名.workers.dev`，不是这里要的。
2. 项目名填 `tomesong`（网址由它决定，建好后不能改，只能删掉重建），生产分支选 `master`，Framework preset 选 Astro，构建命令 `npm run build`，输出文件夹 `dist`。
3. 分到的地址如果不是 `https://tomesong.pages.dev`，改 `src/site.ts` 的 `url` 再推送一次；否则 canonical、站点地图和分享图都会指向错的地址。
4. 以后推送到 master 就会自动部署。

这个仓库的 Release `voices` 放着 App 要下载的声音，不要删，也不要改仓库名或设成私有。
