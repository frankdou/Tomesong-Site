import { SITE } from '../site';
import { dataCredits, pdfCredits, siteCredits, voiceCredits } from './credits';
import type { Copy } from './types';

const app = SITE.name;

export const de: Copy = {
  meta: {
    home: {
      title: `${app}: PDFs offline anhören, ohne Datenvolumen`,
      description: 'Hör PDFs offline, ohne Datenvolumen. Der vorgelesene Satz leuchtet auf. Mit Handy-Stimmen, KI-Stimme und Suche im ganzen Buch. Kostenlos für iPhone und Android.',
    },
    support: { title: `Hilfe und Kontakt | ${app}`, description: `PDFs importieren, Stimme wechseln, Kauf wiederherstellen und häufige Probleme in ${app} lösen, und wie du uns erreichst.` },
    privacy: { title: `Datenschutzerklärung | ${app}`, description: `Was ${app} auf deinem Handy speichert, wann die App ins Internet geht und wer dabei was erhält.` },
    terms: { title: `Nutzungsbedingungen | ${app}`, description: `Die Bedingungen für ${app}: deine PDFs, der einmalige Kauf, Erstattungen und Stimmen.` },
    licenses: { title: `Lizenzen und Marken | ${app}`, description: `Schriften, Stimmen, Daten und Software hinter ${app} und dieser Website, mit Urhebern, Lizenzen und Marken.` },
  },
  nav: { support: 'Hilfe', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', licenses: 'Lizenzen', language: 'Sprache', skip: 'Zum Inhalt' },
  store: { soon: 'Demnächst', appStore: 'App Store', googlePlay: 'Google Play', note: 'Kostenlos laden, mit Platz für zwei Bücher.' },
  hero: {
    title: 'Hör deine PDFs offline',
    sentences: [
      `${app} liest dir PDFs direkt auf dem Handy vor und verbraucht dabei kein Datenvolumen.`,
      'Der Satz, den du gerade hörst, leuchtet auf.',
      'Tippe auf einen Satz, um dort anzufangen.',
      'Sperr das Handy, steck es ein, und die App liest weiter.',
    ],
  },
  offline: {
    title: 'Kein Netz? Hör einfach weiter',
    figure: '0 MB',
    label: 'Datenvolumen für ein ganzes Buch',
    body: 'Der Text wird auf deinem Handy zu Sprache, nicht im Internet.',
    items: [
      'Im Zug durchs Funkloch: Es geht ohne Aussetzer weiter.',
      'Im Flugmodus funktioniert alles genauso.',
      'Im Ausland musst du nicht ans Roaming denken.',
    ],
    note: 'Wenn du die KI-Stimme möchtest, lade sie einmal über WLAN. Danach brauchst du zum Hören keine Verbindung mehr. Ausgenommen sind Android-Stimmen mit dem Hinweis „Braucht Internet“.',
  },
  reading: {
    title: 'Satz für Satz dabei',
    body: 'Lies mit, während der Satz aufleuchtet, oder leg das Handy weg und hör nur zu.',
    points: [
      { title: 'Satz antippen, dort weiterhören', body: 'Kein Regler, kein Suchen nach der richtigen Minute.' },
      { title: 'Woanders nachsehen und zurück', body: 'Ein Tippen bringt dich wieder zum vorgelesenen Satz.' },
      { title: 'So, wie es dir passt', body: 'Drei Farbschemas, sechs Schriftgrößen, Tempo von 0,5× bis 2×.' },
    ],
    light: 'Hell',
    paper: 'Papier',
    dark: 'Dunkel',
    alt: 'Leseseite im Farbschema „{theme}“',
  },
  search: {
    title: 'Ein Wort reicht, um die Stelle zu finden',
    body: [
      'Durchsuche das ganze Buch. Die Treffer stehen unter ihrem Kapitel, und ein Tippen startet dort die Wiedergabe.',
      'Auch wenn Leerzeichen oder Satzzeichen nicht genau passen, wird die Stelle gefunden.',
    ],
    alt: 'Suche nach einem Wort im ganzen Buch, Treffer nach Kapiteln geordnet',
  },
  listen: {
    title: 'Lange Bücher in deinem Tempo',
    items: [
      { shot: 'shelf', alt: `Bibliothek von ${app} mit einer Karte zum Weiterhören des letzten Buchs`, title: 'Weiterhören, wo du warst', body: 'Jedes Buch merkt sich den Satz, den du zuletzt gehört hast.' },
      { shot: 'contents', alt: 'Inhaltsverzeichnis, das aktuelle Kapitel ist markiert', title: 'Direkt zum Kapitel', body: 'Spring nach Kapitel oder Seite. Das aktuelle Kapitel ist markiert.' },
      { shot: 'sleep', alt: 'Sleeptimer mit 15, 30, 45 und 60 Minuten oder bis zum Ende des Kapitels', title: 'Dabei einschlafen', body: 'Ist die Zeit um, liest die App den Satz zu Ende, stoppt und merkt sich die Stelle.' },
    ],
  },
  voices: {
    title: 'Die Stimmen deines Handys und eine KI-Stimme',
    builtIn: { title: 'Stimmen, die schon da sind', body: 'Sofort bereit, ganz ohne Download.' },
    ai: { title: 'KI-Stimme', body: 'Sie klingt natürlicher. Einmal in der App laden, danach offline nutzen. Kommt im Buch eine andere Sprache vor, passt sie die Aussprache an.' },
    languages: 'Liest Bücher in acht Sprachen',
    names: { de: 'Deutsch', en: 'Englisch', fr: 'Französisch', es: 'Spanisch', pt: 'Portugiesisch', zh: 'Chinesisch', ja: 'Japanisch', ko: 'Koreanisch' },
    ui: 'Die App selbst gibt es in neun Sprachen.',
  },
  care: {
    title: 'Das Handy kann in der Tasche bleiben',
    items: [
      { title: 'Bei einem Anruf hält die App an', body: 'Nach dem Auflegen geht es an derselben Stelle weiter.' },
      { title: 'Kopfhörer raus, Ton aus', body: 'Nichts läuft plötzlich laut weiter.' },
      { title: 'Steuerung bei gesperrtem Bildschirm', body: 'Anhalten, einen Satz zurück oder vor: auf dem Sperrbildschirm oder am Kopfhörer.' },
    ],
  },
  price: {
    title: 'Kostenlos testen, bei Gefallen einmal zahlen',
    free: { title: 'Kostenlos', items: ['Bis zu zwei Bücher in der Bibliothek', 'Alle Funktionen und alle Stimmen', 'Ein Buch löschen, und ein neues passt hinein'] },
    once: { title: 'Einmaliger Kauf', items: ['So viele Bücher, wie du willst', 'Einmal zahlen, kein Abo', 'Den Preis siehst du vor dem Kauf in der App'] },
  },
  privacy: {
    title: 'Deine Bücher bleiben auf deinem Handy',
    body: `Das PDF lesen, die Sprache erzeugen, die Stelle merken: All das passiert auf deinem Handy. Es gibt keine Konten und keine Werbung, und wir verfolgen nicht, wie du die App nutzt. ${app} geht nur für drei Dinge ins Internet: für einen PDF-Link, den du einfügst, für eine Stimme, die du lädst, und um einen Kauf zu prüfen.`,
    link: 'Datenschutzerklärung lesen',
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      { q: 'Verbraucht das Hören wirklich kein Datenvolumen?', a: 'Vorgelesen wird auf deinem Handy, ganz ohne Datenverbrauch. Online geht die App nur, um ein PDF über einen Link zu importieren, eine KI-Stimme zu laden oder einen Kauf zu prüfen. Manche Stimmen auf Android-Handys brauchen eine Verbindung. Die App kennzeichnet sie, und du kannst eine andere wählen.' },
      { q: 'Welche PDFs gehen?', a: 'PDFs mit echtem Text, bis 100 MB. Gescannte Seiten, die nur aus Bildern bestehen, und senkrechter Text werden noch nicht unterstützt.' },
      { q: 'Ist das ein Abo?', a: 'Nein. In die kostenlose Version passen zwei Bücher. Ein einmaliger Kauf hebt die Grenze dauerhaft auf.' },
      { q: 'Auf welchen Geräten läuft sie?', a: 'Auf iPhone und iPad ab iOS 15 und auf Android-Handys ab Android 7.' },
      { q: 'Liest sie bei gesperrtem Bildschirm weiter?', a: 'Ja. Auf dem Sperrbildschirm oder mit dem Kopfhörer kannst du anhalten und einen Satz vor- oder zurückspringen.' },
      { q: 'Werden meine PDFs hochgeladen?', a: 'Nein. Wir haben keinen Server, der sie annimmt. Deine PDFs werden auf deinem Handy verarbeitet.' },
    ],
    more: 'Mehr Hilfe',
  },
  end: { title: 'Hör dir dein nächstes PDF an' },
  readerAlt: `${app} liest den Froschkönig vor, der aktuelle Satz ist hervorgehoben`,
  contact: {
    link: 'Kontakt',
    write: 'E-Mail schreiben',
    copy: 'Adresse kopieren',
    copied: 'Kopiert. Füg sie jetzt als Empfänger ein',
    note: '„E-Mail schreiben“ öffnet die Mail-App auf deinem Gerät. Passiert nichts, kopier die Adresse und schreib uns über deinen gewohnten Maildienst.',
    noScript: 'Aktiviere JavaScript, um die Schaltfläche zum Schreiben zu sehen.',
  },
  legal: { updated: 'Zuletzt geändert' },
  notFound: { title: 'Diese Seite gibt es nicht', body: 'Der Link ist vielleicht veraltet oder falsch geschrieben.', home: 'Zur Startseite' },

  support: {
    title: 'Hilfe und Kontakt',
    intro: `Kurze Antworten auf häufige Fragen zu ${app}. Ist deine nicht dabei, [schreib uns](contact).`,
    sections: [
      {
        title: 'Ein PDF importieren',
        body: [
          'Tippe in der Bibliothek auf + und wähle ein PDF von deinem Handy. Oder wähle „Von URL importieren“ und füge einen Link ein, der direkt zu einem PDF führt.',
          [
            'Das PDF muss Text enthalten. Wenn du in einem anderen Programm Wörter markieren kannst, klappt es meistens.',
            'Gescannte Bücher, die nur aus Bildern der Seiten bestehen, und senkrechter Text werden noch nicht unterstützt.',
            'Eine Datei darf bis zu 100 MB groß sein.',
            'Das ursprüngliche PDF wird nicht verändert und nicht in der App aufbewahrt. Behalte also deine eigene Kopie.',
          ],
        ],
      },
      {
        title: 'Der Text ist fehlerhaft oder durcheinander',
        body: [
          'Manche PDFs speichern ihren Text so, dass er sich nicht sauber auslesen lässt. In der Bibliothek steht dann „Evtl. fehlerhaft“. Wenn du eine andere Fassung des Buchs hast, probier es mit dieser.',
          'Sieht ein Buch woanders richtig aus und hier nicht, sag uns bitte, auf welcher Seite. Das hilft uns beim Beheben.',
        ],
      },
      {
        title: 'Eine bessere Stimme laden',
        body: [
          'Öffne ein Buch und tippe oben auf den Namen der Stimme. Du kannst jede Stimme anhören, bevor du dich entscheidest.',
          [
            'Die KI-Stimmen, erkennbar an NeuTTS im Namen, lesen alle acht Sprachen. Sie sind auf dem iPhone rund 163 MB und auf Android rund 96 MB groß, für Japanisch kommen rund 107 MB dazu. Du brauchst ein iPhone mit iOS 16 oder neuer oder ein Android-Handy mit 64 Bit (die meisten seit 2019 eignen sich). Kann dein Handy sie nicht nutzen, stehen sie nicht in der Stimmenliste.',
            'Auf dem iPhone gibt es auch bessere Systemstimmen: Einstellungen → Bedienungshilfen → Lesen & Sprechen (früher „Gesprochene Inhalte“) → Stimmen. Wähle dort eine Sprache und lade die Stimme.',
            'Auf Android kommen die Systemstimmen von der Sprachausgabe, die in den Einstellungen des Handys ausgewählt ist.',
          ],
          'Der Download hält an, wenn du den Bildschirm sperrst oder die App verlässt, und läuft weiter, wenn du zurückkommst.',
        ],
      },
      {
        title: 'Es ist nichts zu hören',
        body: ['Prüfe Stummschalter und Lautstärke. Bleibt es still, beende die App ganz, öffne das Buch erneut und probier eine andere Stimme.'],
      },
      {
        title: 'Kaufen und Kauf wiederherstellen',
        body: [
          'In die kostenlose Version passen zwei Bücher. Um die Grenze aufzuheben, öffne in der App Einstellungen → Bibliothek. Du zahlst einmal, über den App Store oder Google Play.',
          [
            'Neues Handy oder App neu installiert: Melde dich im Store mit dem Konto an, mit dem du gekauft hast, und tippe an derselben Stelle auf „Kauf wiederherstellen“.',
            'Ein Kauf auf dem iPhone gilt nicht für Android und umgekehrt.',
            'Um Erstattungen kümmert sich der Store, in dem du gekauft hast: [Apple](https://reportaproblem.apple.com/) oder [Google Play](https://support.google.com/googleplay/answer/2479637).',
          ],
        ],
      },
      {
        title: 'Auf ein neues Handy umziehen',
        body: ['Bücher werden nicht zwischen Geräten abgeglichen. Sie ziehen mit dem Backup deines Handys um, zum Beispiel über iCloud. Geladene Stimmen sind nicht im Backup, lade sie also neu.'],
      },
      {
        title: 'Kontakt',
        body: ['Nenn bitte dein Handymodell, die Systemversion und was passiert ist. Das Buch selbst musst du nicht schicken.'],
      },
    ],
  },
  privacyPolicy: {
    title: 'Datenschutzerklärung',
    intro: `${app} arbeitet auf deinem Handy. Es gibt keine Konten, wir betreiben keinen Server für die App, und deine Bücher kommen nie bei uns an. Diese Seite erklärt, was auf deinem Handy gespeichert wird und wann die App ins Internet geht. Sie gilt für die App ${app} und diese Website.`,
    sections: [
      {
        title: 'Was auf deinem Handy gespeichert wird',
        body: [
          [
            'Text, Bilder, Titelbild und Inhaltsverzeichnis der PDFs, die du importierst. Die PDF-Datei selbst wird nicht aufbewahrt.',
            'Die Stelle, an der du in jedem Buch aufgehört hast, deine letzten Suchen und deine Einstellungen.',
            'Tondateien, die beim Vorlesen entstehen, und die Stimmen, die du lädst.',
          ],
          'Löschst du ein Buch, verschwinden sein Text und die gemerkte Stelle. Löschst du die App, ist alles weg. Wenn du dein Handy mit iCloud oder Google sicherst, können deine Bücher und dein Fortschritt im Backup liegen; dafür gelten die Bedingungen von Apple oder Google. Geladene Stimmen sind vom Backup ausgenommen.',
        ],
      },
      {
        title: 'Wann die App ins Internet geht',
        body: [
          [
            'Wenn du über einen Link importierst. Die App lädt das PDF direkt von dieser Website. Die Website sieht deine IP-Adresse und dass die Anfrage von der App kommt.',
            'Wenn du eine Stimme lädst. Die Dateien kommen von GitHub, und GitHub sieht deine IP-Adresse. Siehe die [Datenschutzerklärung von GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
            'Um deinen Kauf zu prüfen. Das geschieht beim Öffnen der App, beim Kaufen und beim Wiederherstellen und läuft über RevenueCat, siehe unten.',
          ],
          'In keinem Fall werden deine Bücher, deine Stelle im Buch oder deine Suchbegriffe gesendet.',
        ],
      },
      {
        title: 'Käufe und RevenueCat',
        body: [
          'Die Zahlung wickelt Apple oder Google ab. Deine Karte und dein Store-Konto sehen wir nie.',
          'Ob gekauft wurde, prüfen wir mit RevenueCat. RevenueCat erhält eine zufällige Kennung, die für die App erzeugt wird, den Kaufbeleg des Stores, technische Angaben wie Gerät und Systemversion und deine IP-Adresse, aus der das Land abgeleitet wird. Deinen Namen, deine E-Mail-Adresse und deine Bücher erhält RevenueCat nicht. Wir können die Käufe zu dieser zufälligen Kennung sehen, aber nicht, wer du bist. Siehe die [Datenschutzerklärung von RevenueCat](https://www.revenuecat.com/privacy).',
        ],
      },
      {
        title: 'Die Stimmen deines Handys',
        body: [
          'Systemstimmen gehören zu deinem Handy, nicht zu uns. Einige Android-Stimmen brauchen das Internet, und die App kennzeichnet sie mit „Braucht Internet“. Wählst du eine davon, erhält der Sprachdienst deines Handys, oft der von Google, die Sätze, die er vorliest. Mit jeder anderen Stimme bleibt der Text auf deinem Handy.',
        ],
      },
      {
        title: 'Was wir nicht tun',
        body: [
          'Die App enthält keine Werbung und keine Analysewerkzeuge und liest keine Werbe-ID. Wir verkaufen keine Daten und verfolgen dich nicht über andere Apps und Websites hinweg.',
          'Hast du in den Einstellungen deines Handys zugestimmt, Nutzungsdaten mit App-Entwicklern zu teilen, können Apple oder Google uns Absturzberichte und Gesamtzahlen zeigen, aus denen du nicht erkennbar bist.',
        ],
      },
      {
        title: 'Diese Website',
        body: [
          'Diese Website setzt keine Cookies und hat keine Analysewerkzeuge und keine Formulare. Sie liegt bei Cloudflare. Cloudflare erhält deine IP-Adresse und Angaben zum Browser, um die Seiten auszuliefern und zu schützen. Siehe die [Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/).',
        ],
      },
      {
        title: 'Wenn du uns schreibst',
        body: ['Wir erhalten deine E-Mail-Adresse und das, was du schickst. Wir nutzen es nur, um dir zu antworten und das Problem zu lösen. Auf Wunsch löschen wir die Nachrichten.'],
      },
      {
        title: 'Deine Rechte',
        body: [
          'Je nachdem, wo du lebst, kannst du das Recht haben, Daten über dich einzusehen, zu berichtigen oder löschen zu lassen, ihrer Nutzung zu widersprechen oder dich bei der Datenschutzbehörde zu beschweren. Fast alles liegt auf deinem eigenen Handy, wo du es selbst löschen kannst. Um einen Kauf bei RevenueCat löschen zu lassen, schreib uns die Bestellnummer vom Beleg des Stores, damit wir ihn finden.',
          'Wo europäisches Recht gilt, verarbeiten wir Kaufdaten, um dir das Gekaufte bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO). RevenueCat, GitHub und Cloudflare sitzen in den USA, daher können die Daten, die sie erhalten, dort verarbeitet werden.',
        ],
      },
      { title: 'Kinder', body: ['Die App richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine personenbezogenen Daten von ihnen.'] },
      {
        title: 'Änderungen und Kontakt',
        body: [`Ändert sich diese Erklärung, aktualisieren wir diese Seite und das Datum oben. ${app} wird von einer einzelnen Person unabhängig entwickelt. Bei Fragen zum Datenschutz [schreib uns](contact).`],
      },
    ],
  },
  terms: {
    title: 'Nutzungsbedingungen',
    intro: `Diese Bedingungen gelten, wenn du ${app} nutzt. Mit der Nutzung der App stimmst du ihnen zu.`,
    sections: [
      {
        title: 'Deine PDFs',
        body: ['Importiere nur Dateien, die du nutzen darfst. Sie gehören weiterhin dir und bleiben auf deinem Handy. Für die Nutzung bist du selbst verantwortlich.'],
      },
      {
        title: 'Kostenlose Version und einmaliger Kauf',
        body: [
          'In die kostenlose Version passen bis zu zwei Bücher. Ein einmaliger Kauf hebt diese Grenze auf. Es ist kein Abo, und nichts verlängert sich.',
          [
            'Den Preis zeigt die App vor dem Kauf. Bezahlt wird über den App Store oder Google Play.',
            'Der Kauf gehört zu dem Store-Konto, mit dem du gekauft hast. Auf anderen Geräten mit demselben Konto und demselben Store kannst du ihn wiederherstellen.',
            'Bücher, die schon in deiner Bibliothek sind, bleiben dort und lassen sich weiter anhören, ob mit oder ohne Kauf.',
          ],
        ],
      },
      {
        title: 'Erstattungen',
        body: ['Erstattungen regeln Apple oder Google nach ihren eigenen Regeln. Deine gesetzlichen Rechte bleiben davon unberührt.'],
      },
      {
        title: 'Stimmen',
        body: [
          'Die Stimmen werden vom Computer erzeugt. Sie können Wörter falsch aussprechen oder auslassen. Verlass dich nicht auf sie, wenn ein Fehler Schaden anrichten könnte.',
          'Die Stimmen zum Laden stammen von anderen Entwicklern und haben eigene Lizenzen. Du findest sie in der App unter Einstellungen → Open-Source-Lizenzen.',
        ],
      },
      {
        title: 'Die App selbst',
        body: [
          'Du darfst die App für dich nutzen. Bitte kopiere, verkaufe oder verändere sie nicht und umgehe die Büchergrenze nicht, außer wo das Gesetz es erlaubt.',
          'Auf iPhone und iPad gilt außerdem der [Standardlizenzvertrag von Apple](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).',
        ],
      },
      {
        title: 'Keine Garantie',
        body: [
          'Wir arbeiten daran, dass die App zuverlässig läuft. Wir können aber nicht versprechen, dass sie jedes PDF richtig liest oder immer verfügbar ist. Bewahre von wichtigen Dateien eigene Kopien auf.',
          'Soweit das Gesetz es erlaubt, wird die App so bereitgestellt, wie sie ist, und unsere gesamte Haftung ist auf den Betrag begrenzt, den du dafür bezahlt hast. Rechte, auf die Verbraucher gesetzlich nicht verzichten können, bleiben unberührt.',
        ],
      },
      {
        title: 'Änderungen und Kontakt',
        body: ['Ändern sich diese Bedingungen, aktualisieren wir diese Seite und das Datum oben. Bei Fragen [schreib uns](contact).'],
      },
    ],
  },
  licenses: {
    title: 'Lizenzen und Marken',
    intro: `${app} und diese Website bauen auf der Arbeit anderer auf. Hier steht, von wem sie stammt und unter welcher Lizenz wir sie nutzen. Namen, Copyright-Vermerke und Lizenzen stehen im Original.`,
    sections: [
      {
        title: 'Diese Website',
        body: [
          'Die Schrift und ein Teil der Gestaltung stammen aus Open-Source-Projekten.',
          siteCredits,
        ],
      },
      {
        title: 'KI-Stimmen in der App',
        body: [
          'Die KI-Stimmen werden vom Computer erzeugt. Sie nutzen Modelle und Wörterbücher anderer Entwickler, die wir unverändert verwenden. Die vollständigen Lizenztexte findest du in der App unter Einstellungen → Open-Source-Lizenzen.',
          voiceCredits,
          'Jede NeuTTS-Stimme orientiert sich an einer Aufnahme von wenigen Sekunden aus einer öffentlichen Sprachsammlung, VCTK oder FLEURS. Bei einigen wurde vorher das Rauschen entfernt. Die Abschriften zu FLEURS stammen aus FLoRes. Der Teil, der die Lesung chinesischer Schriftzeichen bestimmt, wurde auch mit Texten der chinesischen Wikipedia trainiert.',
          dataCredits,
        ],
      },
      {
        title: 'PDFs öffnen',
        body: [
          'Die App öffnet PDFs mit PDFium.',
          pdfCredits,
        ],
      },
      {
        title: 'Bücher auf den Bildern',
        body: [
          'Auf den Bildern der App wird aus „Kinder- und Hausmärchen“ (Brüder Grimm) vorgelesen. Das Werk ist nicht mehr urheberrechtlich geschützt, ebenso wenig wie die anderen literarischen Werke im Regal. Die Umschläge haben wir selbst gezeichnet. Titel wie der Jahresbericht oder das Kamera-Handbuch sind erfunden.',
        ],
      },
      {
        title: 'Marken',
        body: [
          [
            'Apple, App Store, iCloud, iPad und iPhone sind Marken der Apple Inc., eingetragen in den USA und weiteren Ländern.',
            'Android, Google und Google Play sind Marken von Google LLC.',
            'IOS ist eine Marke oder eingetragene Marke von Cisco in den USA und weiteren Ländern.',
          ],
          `Andere Namen gehören ihren jeweiligen Inhabern. ${app} ist eine unabhängige App und wird von keinem dieser Unternehmen oder Projekte hergestellt, gesponsert oder empfohlen.`,
        ],
      },
    ],
  },
};
