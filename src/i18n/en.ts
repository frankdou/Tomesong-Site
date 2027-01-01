import { SITE } from '../site';
import { dataCredits, pdfCredits, siteCredits, voiceCredits } from './credits';
import type { Copy } from './types';

const app = SITE.name;

export const en: Copy = {
  meta: {
    home: {
      title: `${app}: listen to PDFs offline on iPhone and Android`,
      description: 'Listen to PDFs offline, without using your data. Each sentence lights up as it’s read. Built-in and AI voices, whole-book search. Free for iPhone and Android.',
    },
    support: { title: `Help and contact | ${app}`, description: `How to import PDFs, change voices, restore a purchase and fix common problems in ${app}, plus how to reach us.` },
    privacy: { title: `Privacy policy | ${app}`, description: `What ${app} keeps on your phone, when it goes online, and what other companies receive when it does.` },
    terms: { title: `Terms of use | ${app}`, description: `The terms for using ${app}: your PDFs, the one-time unlock, refunds and voices.` },
    licenses: { title: `Licenses and trademarks | ${app}`, description: `The fonts, voices, data and software behind ${app} and this website, with their authors, licenses and trademarks.` },
  },
  nav: { support: 'Help', privacy: 'Privacy', terms: 'Terms', licenses: 'Licenses', language: 'Language', skip: 'Skip to content' },
  store: {
    soon: 'Coming soon',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    note: 'Free to download, with room for two books. The only exception is an Android system voice marked “Needs internet”.',
  },
  hero: {
    title: 'Listen to your PDFs offline',
    sentences: [
      `${app} reads your PDFs aloud on your phone, without using any data.`,
      'The sentence you’re hearing lights up.',
      'Tap any sentence to start from there.',
      'Lock the screen, put your phone away, and it keeps reading.',
    ],
  },
  offline: {
    title: 'No signal? Keep listening',
    figure: '0 MB',
    label: 'of data to read you a whole book',
    body: 'The words are turned into speech on your phone, not over the internet.',
    items: [
      'Underground or in a tunnel, it doesn’t cut out.',
      'In airplane mode, it works the same.',
      'Abroad, there’s no roaming to think about.',
    ],
    note: 'If you’d like the AI voice, download it once over Wi-Fi. After that, listening doesn’t need a connection.',
  },
  reading: {
    title: 'Follow every sentence',
    body: 'Read along with the sentence that’s lit, or put the phone down and just listen.',
    points: [
      { title: 'Tap a sentence to hear it', body: 'No slider to drag, no timestamps to guess.' },
      { title: 'Look around, then come back', body: 'One tap returns you to the sentence being read.' },
      { title: 'Set it up your way', body: 'Three themes, six text sizes, and speeds from 0.5× to 2×.' },
    ],
    light: 'Light',
    paper: 'Paper',
    dark: 'Dark',
    alt: 'Reading page in the {theme} theme',
  },
  search: {
    title: 'Remember one word? Find the passage',
    body: [
      'Search the whole book and see every match under its chapter. Tap one to start listening there.',
      'It still finds the words if the spaces or punctuation don’t quite match.',
    ],
    alt: 'Searching the whole book for a word, with matches listed by chapter',
  },
  listen: {
    title: 'Take your time with long books',
    items: [
      { shot: 'shelf', alt: `${app} bookshelf with a card to continue the last book`, title: 'Pick up where you stopped', body: 'Every book remembers the sentence you last heard.' },
      { shot: 'contents', alt: 'Table of contents with the current chapter marked', title: 'Go straight to a chapter', body: 'Jump by chapter or page. The one you’re in is marked.' },
      { shot: 'sleep', alt: 'Sleep timer with 15, 30, 45 and 60 minutes and end of chapter', title: 'Fall asleep to it', body: 'When the timer ends, it finishes the sentence, stops and keeps your place.' },
    ],
  },
  voices: {
    title: 'Built-in voices, plus an AI voice',
    builtIn: { title: 'Voices already on your phone', body: 'They’re ready right away, with nothing to download.' },
    ai: { title: 'AI voice', body: 'It sounds more natural. Download it once in the app and use it offline from then on. When a book quotes another language, it switches pronunciation to match.' },
    languages: 'Reads books in eight languages',
    names: { en: 'English', es: 'Spanish', fr: 'French', de: 'German', pt: 'Portuguese', zh: 'Chinese', ja: 'Japanese', ko: 'Korean' },
    ui: 'The app itself comes in nine languages, including Simplified and Traditional Chinese.',
  },
  care: {
    title: 'Keep your phone in your pocket',
    items: [
      { title: 'A call comes in, it pauses', body: 'When you hang up, it carries on from the same place.' },
      { title: 'Headphones out, it stops', body: 'Nothing suddenly plays out loud.' },
      { title: 'Control it from the lock screen', body: 'Pause, go back a sentence or skip ahead, there or from your headphones.' },
    ],
  },
  price: {
    title: 'Try it free, pay once if you like it',
    free: { title: 'Free', items: ['Up to two books on your shelf', 'Every feature and every voice', 'Delete a book to make room for another'] },
    once: { title: 'One-time unlock', items: ['As many books as you like', 'Pay once, no subscription', 'The price is shown in the app before you buy'] },
  },
  privacy: {
    title: 'Your books stay on your phone',
    body: `Reading the PDF, creating the speech and saving your place all happen on your phone. There are no accounts and no ads, and we don’t track how you use the app. ${app} goes online for three things: a PDF link you paste, a voice you download, and checking a purchase.`,
    link: 'Read the privacy policy',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'Does listening really use no data?', a: 'Reading aloud happens on your phone and uses none. The app goes online only to import a PDF from a link, download an AI voice, or check a purchase. Some voices that come with Android phones need a connection. The app labels them, so you can pick another.' },
      { q: 'Which PDFs work?', a: 'PDFs with real text in them, up to 100 MB. Scanned pages, which are only pictures of text, and vertical text aren’t supported yet.' },
      { q: 'Is it a subscription?', a: 'No. The free version holds two books. A one-time purchase removes the limit for good.' },
      { q: 'Which phones does it run on?', a: 'iPhone and iPad with iOS 15 or later, and Android phones with Android 7 or later.' },
      { q: 'Does it keep reading with the screen locked?', a: 'Yes. You can pause or skip a sentence from the lock screen or your headphones.' },
      { q: 'Do you upload my PDFs?', a: 'No. We have no server to upload them to. Your PDFs are processed on your phone.' },
    ],
    more: 'More help',
  },
  end: { title: 'Listen to your next PDF' },
  readerAlt: `${app} reading Alice’s Adventures in Wonderland with the current sentence highlighted`,
  contact: {
    link: 'Contact',
    write: 'Write an email',
    copy: 'Copy the address',
    copied: 'Copied. Paste it into the “To” field',
    note: '“Write an email” opens the mail app on your device. If nothing happens, copy the address and write from the mail service you normally use.',
    noScript: 'Turn on JavaScript to see the button for writing to us.',
  },
  legal: { updated: 'Last updated' },
  notFound: { title: 'This page isn’t here', body: 'The link may be old or mistyped.', home: 'Go to the home page' },

  support: {
    title: 'Help and contact',
    intro: `Short answers to the things people ask about ${app}. If yours isn’t here, [contact us](contact).`,
    sections: [
      {
        title: 'Importing a PDF',
        body: [
          'On the bookshelf, tap + and choose a PDF on your phone, or choose “Import from URL” and paste a link that goes straight to a PDF.',
          [
            'The PDF needs real text in it. If you can select words in another PDF reader, it will usually work.',
            'Scanned books, which are only pictures of pages, and vertical text aren’t supported yet.',
            'A file can be up to 100 MB.',
            'The original PDF isn’t changed or kept in the app, so keep your own copy.',
          ],
        ],
      },
      {
        title: 'Words are garbled or in the wrong order',
        body: [
          'Some PDFs store their text in a way that can’t be read back cleanly. The bookshelf marks these as “May have errors”. If you have another copy of the book, try importing that one.',
          'If a book that looks fine in other readers comes out wrong, please tell us which page. It helps us fix it.',
        ],
      },
      {
        title: 'Getting a better voice',
        body: [
          'Open a book and tap the voice name at the top of the page. You can preview every voice before you choose.',
          [
            'The AI voices, the ones with NeuTTS in their name, read all eight languages. They take about 163 MB on iPhone and about 96 MB on Android, plus about 107 MB if you want Japanese. You need an iPhone with iOS 16 or later, or a 64-bit Android phone (most made since 2019 will do). If your phone can’t run them, they won’t appear in the voice list.',
            'iPhone also has better system voices: Settings → Accessibility → Read & Speak (Spoken Content on older iOS) → Voices, then choose a language and download.',
            'On Android, the system voices come from the speech engine chosen in your phone’s settings.',
          ],
          'Downloads pause when you lock the screen or leave the app, and continue when you come back.',
        ],
      },
      {
        title: 'There’s no sound',
        body: ['Check the mute switch and the volume. If it stays silent, close the app completely, open the book again and try another voice.'],
      },
      {
        title: 'Buying and restoring the unlock',
        body: [
          'The free version holds two books. To remove the limit, open Settings → Shelf. You pay once, through the App Store or Google Play.',
          [
            'New phone or reinstalled: sign in to the store with the account you bought it with, then tap “Restore purchase” in the same place.',
            'A purchase made on iPhone doesn’t carry over to Android, or the other way round.',
            'Refunds are handled by the store you bought from: [Apple](https://reportaproblem.apple.com/) or [Google Play](https://support.google.com/googleplay/answer/2479637).',
          ],
        ],
      },
      {
        title: 'Moving to a new phone',
        body: ['Books aren’t synced between devices. They move with your phone’s own backup, such as iCloud. Downloaded voices aren’t in the backup, so download them again.'],
      },
      {
        title: 'Contact',
        body: ['Please include your phone model, its system version and what happened. There’s no need to send the book itself.'],
      },
    ],
  },
  privacyPolicy: {
    title: 'Privacy policy',
    intro: `${app} works on your phone. There are no accounts, we don’t run a server for the app, and your books are never sent to us. This page explains what is stored on your phone and when the app goes online. It covers the ${app} app and this website.`,
    sections: [
      {
        title: 'What is stored on your phone',
        body: [
          [
            'The text, pictures, cover and table of contents of the PDFs you import. The PDF file itself isn’t kept.',
            'Where you stopped in each book, your recent searches and your settings.',
            'Sound files made while reading, and the voices you download.',
          ],
          'Deleting a book removes its text and your place in it. Deleting the app removes everything. If you back up your phone with iCloud or Google, the backup can include your books and progress, and Apple’s or Google’s terms apply to it. Downloaded voices are left out of backups.',
        ],
      },
      {
        title: 'When the app goes online',
        body: [
          [
            'When you import from a link. The app downloads the PDF directly from that website, which sees your IP address and that the request came from the app.',
            'When you download a voice. The files come from GitHub, which sees your IP address. See [GitHub’s privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
            'To check your purchase. This happens when the app opens, and when you buy or restore. It goes through RevenueCat, described below.',
          ],
          'None of these sends your books, your place in them or what you search for.',
        ],
      },
      {
        title: 'Purchases and RevenueCat',
        body: [
          'Apple or Google handles the payment. We never see your card or your store account.',
          'We use RevenueCat to check whether the unlock was bought. It receives a random ID created for the app, the purchase record from the store, technical details such as your device and system version, and your IP address, from which it works out the country. It doesn’t receive your name, your email address or your books. We can see purchase records under that random ID, and nothing in them tells us who you are. See [RevenueCat’s privacy policy](https://www.revenuecat.com/privacy).',
        ],
      },
      {
        title: 'Your phone’s own voices',
        body: [
          'System voices are run by your phone, not by us. Some Android voices need the internet, and the app marks them “Needs internet”. If you choose one of these, your phone’s speech service, often Google’s, receives the sentences it reads. With any other voice, the text stays on your phone.',
        ],
      },
      {
        title: 'What we don’t do',
        body: [
          'The app has no ads, no analytics and no advertising ID. We don’t sell data or track you across other apps and websites.',
          'If you chose to share usage data with app developers in your phone’s settings, Apple or Google may show us crash reports and totals that don’t identify you.',
        ],
      },
      {
        title: 'This website',
        body: [
          'This site sets no cookies and has no analytics or forms. Cloudflare hosts it and receives your IP address and browser details in order to deliver the pages and keep them safe. See [Cloudflare’s privacy policy](https://www.cloudflare.com/privacypolicy/).',
        ],
      },
      {
        title: 'When you write to us',
        body: ['We receive your email address and whatever you send. We use them only to answer you and fix the problem. Ask us to delete the emails and we will.'],
      },
      {
        title: 'Your rights',
        body: [
          'Depending on where you live, you may have the right to see, correct or delete data about you, to object to its use, or to complain to your data protection authority. Almost everything is on your own phone, where you can delete it yourself. To have a purchase record deleted from RevenueCat, write to us with the order number on your store receipt so that we can find it.',
          'Where European law applies, we process purchase data to provide what you bought. RevenueCat, GitHub and Cloudflare are based in the United States, so data they receive may be processed there.',
        ],
      },
      { title: 'Children', body: ['The app isn’t aimed at children under 13, and we don’t knowingly collect personal information from them.'] },
      {
        title: 'Changes and contact',
        body: [`If this policy changes, we’ll update this page and the date at the top. ${app} is made by an independent developer. For any question about privacy, [contact us](contact).`],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: `These terms apply when you use ${app}. By using the app, you agree to them.`,
    sections: [
      {
        title: 'Your PDFs',
        body: ['Import only files that you have the right to use. They stay yours, they stay on your phone, and you are responsible for how you use them.'],
      },
      {
        title: 'Free version and one-time unlock',
        body: [
          'The free version keeps up to two books on your shelf. A one-time purchase removes that limit. It is not a subscription, and nothing renews.',
          [
            'The price is shown in the app before you buy. The App Store or Google Play takes the payment.',
            'The unlock belongs to the store account you bought it with. You can restore it on other devices that use the same account and the same store.',
            'Books already on your shelf stay there and stay playable, with or without the unlock.',
          ],
        ],
      },
      {
        title: 'Refunds',
        body: ['Apple or Google handles refunds under its own rules. Nothing here takes away the refund rights the law gives you.'],
      },
      {
        title: 'Voices',
        body: [
          'The voices are computer-generated. They can mispronounce or skip words, so don’t rely on them where a mistake could cause harm.',
          'Downloadable voices are made by other developers and come with their own licenses, which you can read in the app under Settings → Open-source licenses.',
        ],
      },
      {
        title: 'The app itself',
        body: [
          'You may use the app for yourself. Please don’t copy, resell or modify it, or try to get around the book limit, except where the law allows it.',
          'On iPhone and iPad, Apple’s [standard license agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) also applies.',
        ],
      },
      {
        title: 'No guarantee',
        body: [
          'We work to keep the app reliable, but we can’t promise that it will read every PDF correctly or always be available. Keep your own copies of files that matter.',
          'As far as the law allows, the app is provided as it is, and our total liability is limited to what you paid for it. This doesn’t limit rights that consumers can’t give up by law.',
        ],
      },
      {
        title: 'Changes and contact',
        body: ['If these terms change, we’ll update this page and the date at the top. If you have a question, [contact us](contact).'],
      },
    ],
  },
  licenses: {
    title: 'Licenses and trademarks',
    intro: `${app} and this website build on other people’s work. This page says whose, and under which licenses. Names, copyright lines and licenses are given in their original wording.`,
    sections: [
      {
        title: 'This website',
        body: [
          'The font and part of the styling come from open-source projects.',
          siteCredits,
        ],
      },
      {
        title: 'AI voices in the app',
        body: [
          'The AI voices are computer-generated. They run on models and dictionaries from other developers, which we use unchanged. The full license texts are in the app, under Settings → Open-source licenses.',
          voiceCredits,
          'Each NeuTTS voice is modeled on a clip of a few seconds from a public speech collection, VCTK or FLEURS. Some clips were cleaned up first. The FLEURS transcripts come from FLoRes. Text from Chinese Wikipedia helped train the part that picks readings for Chinese characters.',
          dataCredits,
        ],
      },
      {
        title: 'Opening PDFs',
        body: [
          'The app opens PDFs with PDFium.',
          pdfCredits,
        ],
      },
      {
        title: 'Books in the screenshots',
        body: [
          'The book being read in the screenshots is Alice’s Adventures in Wonderland by Lewis Carroll. It is old enough to be free of copyright, and so are the other literary works on the shelf. We drew the covers. Titles such as the annual report and the camera guide are made up.',
        ],
      },
      {
        title: 'Trademarks',
        body: [
          [
            'Apple, App Store, iCloud, iPad and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries.',
            'Android, Google and Google Play are trademarks of Google LLC.',
            'IOS is a trademark or registered trademark of Cisco in the U.S. and other countries.',
          ],
          `Other names belong to their owners. ${app} is an independent app. None of these companies or projects makes, sponsors or endorses it.`,
        ],
      },
    ],
  },
};
