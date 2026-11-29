# ADR 0002:五语言目录式路由,根路径 = 默认英文

日期:2026-11-29 · 状态:已接受

## 背景

站点需支持与 APP 一致的五语言:英语、日语、韩语、简体中文、繁体中文。SEO 要求:每种语言有独立可索引 URL、互指 hreflang、canonical 绝对地址、根路径返回 200。

## 决策

- 目录式路由:`/`(英文)、`/ja/`、`/ko/`、`/zh-hans/`、`/zh-tw/`。
- **根路径 = 默认语言(英文)的完整内容**(Astro `prefixDefaultLocals: false`),不做 Accept-Language 自动跳转。
- hreflang 五语言互指 + `x-default` 指向英文。
- 繁体中文的 URL 语言码用 `/zh-tw/`(搜索用户与站长工具的常见习惯),页面内 `lang`/`hreflang` 值仍用规范形式 `zh-Hant`/`zh-Hans`。
- 语言切换仅靠导航里的手动切换器(静态链接),无 JS。

## 理由

- 根路径必须对爬虫返回完整内容;Accept-Language 302 会把爬虫也重定向走,是常见 SEO 反模式。
- 目录式子路径(而非子域/参数)对 hreflang 与分析最友好,Cloudflare Pages 无需额外配置。
- 简繁分立两条路由(`/zh-hans/`、`/zh-tw/`)与 APP 的语言记忆一致,也能各自被对应地区搜索引擎索引。

## 后果

- 默认语言改变(如改为中文)时:改 `defaultLocale` + 页面路由位置(根 ↔ `/en/`),一次提交完成。
- 未做浏览器语言协商,用户需手动切语言——静态站的最稳做法,后续可用 Cloudflare Functions 加协商但会引入复杂度,暂不需要。
