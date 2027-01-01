import { SITE } from '../site';

export type Piece = { text: string; href?: string };

/** 把文案里的 [文字](网址) 和 {email} 拆成文字和链接，由模板画出来。 */
export function pieces(text: string): Piece[] {
  const parts: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)|\{email\}/g)) {
    if (m.index > at) parts.push({ text: text.slice(at, m.index) });
    parts.push(m[1] ? { text: m[1], href: m[2] } : { text: SITE.email, href: `mailto:${SITE.email}` });
    at = m.index + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
