// 浏览器里用：点的时候才还原邮箱地址。网页源码里没有明文。
import { SITE } from '../site';

export const address = () => [...atob(SITE.mail)].reverse().join('');
export const write = () => location.assign(`mailto:${address()}?subject=${SITE.name}`);

/**
 * 页脚和正文里的“联系我们”：点一下直接打开写邮件。
 * 没有邮件 App 的设备点了没反应，所以过一会儿页面还在前台，就照原来的链接去帮助页，那里可以复制地址。
 */
export function openMail(event: MouseEvent) {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href$="#contact"]');
  if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const left = new AbortController();
  const timer = setTimeout(() => {
    left.abort();
    location.assign(link.href);
  }, 1500);
  const stay = () => {
    clearTimeout(timer);
    left.abort();
  };
  for (const [target, name] of [[window, 'blur'], [window, 'pagehide'], [document, 'visibilitychange']] as const)
    target.addEventListener(name, stay, { signal: left.signal });
  write();
}
