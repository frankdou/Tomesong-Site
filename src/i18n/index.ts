import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { ja } from './ja';
import { ko } from './ko';
import type { Locale } from './locales';
import { pt } from './pt';
import type { Copy } from './types';
import { zhHans } from './zh-hans';
import { zhTw } from './zh-tw';

export * from './locales';
export type * from './types';

const copy: Record<Locale, Copy> = { en, 'zh-hans': zhHans, 'zh-tw': zhTw, ja, ko, es, pt, de, fr };
export const getCopy = (locale: Locale): Copy => copy[locale];
