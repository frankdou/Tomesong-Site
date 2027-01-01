// “许可与商标”页里九种语言共用的几个列表。作品名、版权声明和许可名按权利人的原文写，不翻译。
// 依据是各自的许可原文：网站用到的在 public/licenses/，App 用到的在 App 仓库的 assets/licenses/。

/** 网页里直接带着的东西。两份许可都要求把全文一起给出，所以全文也放在网站上。 */
export const siteCredits = [
  '[Figtree](https://github.com/erikdkennedy/figtree): Copyright 2022 The Figtree Project Authors. [SIL Open Font License 1.1](/licenses/figtree.txt)',
  '[Tailwind CSS](https://tailwindcss.com): Copyright (c) Tailwind Labs, Inc. [MIT License](/licenses/tailwindcss.txt)',
];

/** App 里的 AI 语音。 */
export const voiceCredits = [
  '[NeuTTS Mini 1](https://github.com/neuphonic/neutts): Copyright 2025-2026 Neuphonic Limited. NeuTTS Open License v1.1',
  '[mili-tts](https://github.com/kevinzhow/mili-tts): Copyright 2026 Kevin Zhou and contributors. Apache License 2.0',
  '[Open JTalk](https://open-jtalk.sourceforge.net/): Copyright (c) 2008-2016 Nagoya Institute of Technology. BSD License',
  'NAIST Japanese Dictionary: Copyright (c) 2009 Nara Institute of Science and Technology, Japan. BSD License',
  'UniDic: Copyright (c) 2011-2017 The UniDic Consortium. BSD License',
];

/** 做声音时用到的公开数据。CC 的许可要求写明作者和许可。 */
export const dataCredits = [
  '[VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645): Yamagishi, Veaux and MacDonald, University of Edinburgh. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)',
  '[FLEURS](https://huggingface.co/datasets/google/fleurs): Conneau et al., Google. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)',
  '[FLoRes](https://github.com/facebookresearch/flores): Meta. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)',
  '[Wikipedia (Chinese)](https://zh.wikipedia.org/): Wikipedia contributors. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)',
];

/** App 用来打开 PDF 的软件。 */
export const pdfCredits = [
  '[PDFium](https://pdfium.googlesource.com/pdfium/): Copyright 2014 The PDFium Authors. [BSD License, Apache License 2.0](https://pdfium.googlesource.com/pdfium/+/refs/heads/main/LICENSE)',
];
