import { pathFor, type Locale } from '../i18n/locales';

export type Piece = { text: string; href?: string };

/** 帮助页最后一节。点这个链接会直接打开写邮件（见 mail.ts）；没有脚本或邮件 App 时，才真的去到那里。 */
export const contactPath = (locale: Locale) => `${pathFor(locale, 'support')}#contact`;

/** 把文案里的 [文字](网址)、[文字](/站内文件) 和 [文字](contact) 拆成文字和链接，由模板画出来。 */
export function pieces(text: string, locale: Locale): Piece[] {
  const parts: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+|\/[^)]+|contact)\)/g)) {
    if (m.index > at) parts.push({ text: text.slice(at, m.index) });
    parts.push({ text: m[1], href: m[2] === 'contact' ? contactPath(locale) : m[2] });
    at = m.index + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
