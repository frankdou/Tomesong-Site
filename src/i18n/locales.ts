// 九种语言，和 App 的界面语言一一对应。英文在根路径，其余各有一个前缀。
export const locales = ['en', 'zh-hans', 'zh-tw', 'ja', 'ko', 'es', 'pt', 'de', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** 语言菜单里的名字，用各自的文字写。 */
export const languageName: Record<Locale, string> = {
  en: 'English',
  'zh-hans': '简体中文',
  'zh-tw': '繁體中文',
  ja: '日本語',
  ko: '한국어',
  es: 'Español',
  pt: 'Português',
  de: 'Deutsch',
  fr: 'Français',
};

/** <html lang>：决定浏览器用哪种字形、读屏软件用哪种发音。 */
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  'zh-hans': 'zh-Hans',
  'zh-tw': 'zh-Hant',
  ja: 'ja',
  ko: 'ko',
  es: 'es',
  pt: 'pt-BR',
  de: 'de',
  fr: 'fr',
};

/** hreflang：告诉搜索引擎这一页给谁看。葡萄牙语不分地区，葡萄牙的用户也看这一版。 */
export const hreflang: Record<Locale, string> = { ...htmlLang, pt: 'pt' };

export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  'zh-hans': 'zh_CN',
  'zh-tw': 'zh_TW',
  ja: 'ja_JP',
  ko: 'ko_KR',
  es: 'es_ES',
  pt: 'pt_BR',
  de: 'de_DE',
  fr: 'fr_FR',
};

export const pages = ['home', 'support', 'privacy', 'terms', 'licenses'] as const;
export type Page = (typeof pages)[number];

/** 站内地址，以斜杠开头和结尾。 */
export function pathFor(locale: Locale, page: Page): string {
  const prefix = locale === defaultLocale ? '/' : `/${locale}/`;
  return page === 'home' ? prefix : `${prefix}${page}/`;
}

/** 给 [...lang] 路由用：英文没有前缀。 */
export const localePaths = () =>
  locales.map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
