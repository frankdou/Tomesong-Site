# ADR 0001:宣传官网选 Astro + Tailwind 做 SSG

日期:2026-11-29 · 状态:已接受

## 背景

为 SpokenPage(APP)建宣传官网,要求 SEO 友好、五语言、最终以 Cloudflare Pages 部署纯静态资源。

## 备选

1. **Astro + Tailwind**(选定)
2. Next.js(SSG/ISR,React)
3. Hugo(Go 模板)
4. 手写静态 HTML

## 决策

Astro 5 + Tailwind 4(`@tailwindcss/vite`)+ `@astrojs/sitemap`。

## 理由

- **默认零客户端 JS**:宣传站无交互需求,Astro 输出纯 HTML,爬虫与首屏最优;Next 即使 SSG 也会携带 React 运行时。
- **i18n 路由内置**:五语言目录式路由是框架原生能力,不需要自造。
- **SEO 配件现成**:sitemap 集成、astro:assets 图片优化(截图 585KB→33KB webp)、组件化 head 管理。
- **Cloudflare Pages 官方适配**:preset 即 Astro,零额外配置。
- 手写 HTML 在"3 页型 × 5 语言"的组合下维护成本立刻失控(文案改动要人肉同步 15 份)。

## 后果

- 团队若更熟悉 React/Next 需要适应 `.astro` 单文件组件模型(模板语法接近 JSX,学习成本低)。
- Node 构建流程引入(开发依赖),产物仍是纯静态。
