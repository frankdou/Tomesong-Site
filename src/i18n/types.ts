// 一种语言的全部文案。少写一项，`npm run check` 会报错。
export interface PageMeta {
  title: string;
  description: string;
}

/** 帮助、隐私政策、使用条款、许可与商标：一串小节，每节若干段或一个列表。 */
export interface Doc {
  title: string;
  intro: string;
  sections: {
    title: string;
    /** 字符串是一段话，数组是一个列表。 */
    body: (string | string[])[];
  }[];
}

/** App 能念的八种语言。 */
export type SpokenLanguage = 'zh' | 'en' | 'ja' | 'ko' | 'es' | 'pt' | 'de' | 'fr';

export interface Copy {
  meta: { home: PageMeta; support: PageMeta; privacy: PageMeta; terms: PageMeta; licenses: PageMeta };
  nav: { support: string; privacy: string; terms: string; licenses: string; language: string; skip: string };
  store: { soon: string; appStore: string; googlePlay: string; note: string };
  hero: {
    title: string;
    /** 首屏逐句亮起的那几句，刚好四句：动画按四句排的。 */
    sentences: [string, string, string, string];
  };
  /** 离线、不费流量：大字的 0 MB、几个没网的场合，和 AI 语音要先下载一次的说明。 */
  offline: { title: string; figure: string; label: string; body: string; items: string[]; note: string };
  reading: {
    title: string;
    body: string;
    points: { title: string; body: string }[];
    light: string;
    paper: string;
    dark: string;
    alt: string;
  };
  search: { title: string; body: string[]; alt: string };
  voices: {
    title: string;
    builtIn: { title: string; body: string };
    ai: { title: string; body: string };
    languages: string;
    /** 能念的语言叫什么，按页面上的顺序写，本国语言放最前。 */
    names: Record<SpokenLanguage, string>;
    ui: string;
  };
  listen: { title: string; items: { shot: 'shelf' | 'contents' | 'sleep'; alt: string; title: string; body: string }[] };
  care: { title: string; items: { title: string; body: string }[] };
  price: { title: string; free: { title: string; items: string[] }; once: { title: string; items: string[] } };
  privacy: { title: string; body: string; link: string };
  faq: { title: string; items: { q: string; a: string }[]; more: string };
  end: { title: string };
  readerAlt: string;
  /** 帮助页最后一节的写信按钮，和页脚里通到那里的链接。 */
  contact: { link: string; write: string; copy: string; copied: string; note: string; noScript: string };
  legal: { updated: string };
  notFound: { title: string; body: string; home: string };
  support: Doc;
  privacyPolicy: Doc;
  terms: Doc;
  licenses: Doc;
}
