# ADR 0003:下载 CTA 配置化占位(上架前 Coming soon)

日期:2026-11-29 · 状态:已接受

## 背景

App Store 上架尚未完成(计划一个月内,先有 TestFlight 渠道),但官网要先行发布。下载按钮不能指向死链。

## 决策

- `src/site.ts` 集中管理:`appStoreUrl` / `androidUrl` / `contactEmail` / 站点基域。
- `appStoreUrl` 为 `null` 时,全站下载按钮渲染为"Coming soon"占位(不可点击的徽标);填入链接后重新构建即变为真实 App Store 按钮。
- 隐私政策同批先行发布——它是 App Store 提交的硬性材料,不依赖 App 上架;联系邮箱放在全站页脚。

## 理由

- 上架是唯一阻塞项,官网内容不应被它阻塞;占位按钮让站点可以今天上线。
- 集中配置让"上架日"变成一次单行改动 + push(Cloudflare 自动部署),不需要翻找页面。
- Android 同理:`androidUrl` 上线前占位文案"敬请期待"。

## 后果

- 占位期间 CTA 无转化,属预期。
- 上架时必须记得填 `appStoreUrl` 并验证按钮(列入上架检查单)。
