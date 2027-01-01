import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/locales';

// 截图按语言放在 src/assets/shots/<语言>/，由 tools/screenshots/run.sh 生成
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*/*.webp', { eager: true });

export type Shot = 'reader' | 'reader-paper' | 'reader-dark' | 'shelf' | 'contents' | 'sleep' | 'search';

export function shot(locale: Locale, name: Shot): ImageMetadata {
  const file = files[`../assets/shots/${locale}/${name}.webp`];
  if (!file) throw new Error(`缺截图：${locale}/${name}`);
  return file.default;
}
