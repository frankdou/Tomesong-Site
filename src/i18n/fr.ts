import { SITE } from '../site';
import { dataCredits, pdfCredits, siteCredits, voiceCredits } from './credits';
import type { Copy } from './types';

const app = SITE.name;

export const fr: Copy = {
  meta: {
    home: {
      title: `${app} : écoutez vos PDF hors connexion`,
      description: 'Écoutez vos PDF hors connexion, sans consommer vos données. La phrase lue s’éclaire. Voix du téléphone, voix IA, recherche. Gratuit sur iPhone et Android.',
    },
    support: { title: `Aide et contact | ${app}`, description: `Importer un PDF, changer de voix, restaurer un achat et régler les problèmes courants dans ${app}, et comment nous écrire.` },
    privacy: { title: `Politique de confidentialité | ${app}`, description: `Ce que ${app} garde sur votre téléphone, quand l’app se connecte à Internet et ce que chaque société reçoit alors.` },
    terms: { title: `Conditions d’utilisation | ${app}`, description: `Les conditions d’utilisation de ${app} : vos PDF, l’achat unique, les remboursements et les voix.` },
    licenses: { title: `Licences et marques | ${app}`, description: `Polices, voix, données et logiciels utilisés par ${app} et par ce site, avec leurs auteurs, leurs licences et les marques.` },
  },
  nav: { support: 'Aide', privacy: 'Confidentialité', terms: 'Conditions', licenses: 'Licences', language: 'Langue', skip: 'Aller au contenu' },
  store: { soon: 'Bientôt disponible', appStore: 'App Store', googlePlay: 'Google Play', note: 'Téléchargement gratuit, avec de la place pour deux livres.' },
  hero: {
    title: 'Écoutez vos PDF hors connexion',
    sentences: [
      `${app} lit vos PDF à voix haute sur votre téléphone, sans consommer de données mobiles.`,
      'La phrase que vous entendez s’éclaire.',
      'Touchez une phrase pour commencer à cet endroit.',
      'Verrouillez l’écran, rangez le téléphone : la lecture continue.',
    ],
  },
  offline: {
    title: 'Pas de réseau ? La lecture continue',
    figure: '0 Mo',
    label: 'de données pour lire un livre entier',
    body: 'Le texte devient une voix dans votre téléphone, sans passer par Internet.',
    items: [
      'Dans le métro ou sous un tunnel, pas de coupure.',
      'En mode avion, rien ne change.',
      'À l’étranger, pas de frais d’itinérance à surveiller.',
    ],
    note: 'Pour la voix IA, un seul téléchargement en Wi-Fi suffit. Ensuite, l’écoute se fait sans connexion. Seule exception : les voix Android signalées « Nécessite Internet ».',
  },
  reading: {
    title: 'Suivez chaque phrase',
    body: 'Lisez en même temps que la phrase s’éclaire, ou posez le téléphone et écoutez.',
    points: [
      { title: 'Touchez une phrase, elle est lue', body: 'Pas de curseur à déplacer ni de minute à retrouver.' },
      { title: 'Regardez ailleurs, puis revenez', body: 'Un geste vous ramène à la phrase en cours.' },
      { title: 'Réglez tout à votre goût', body: 'Trois thèmes, six tailles de texte et une vitesse de 0,5× à 2×.' },
    ],
    light: 'Clair',
    paper: 'Papier',
    dark: 'Sombre',
    alt: 'Page de lecture avec le thème {theme}',
  },
  search: {
    title: 'Un mot suffit pour retrouver un passage',
    body: [
      'Cherchez dans tout le livre : les résultats sont rangés par chapitre. Touchez-en un pour écouter à partir de là.',
      'Le passage est trouvé même si les espaces ou la ponctuation diffèrent.',
    ],
    alt: 'Recherche d’un mot dans tout le livre, résultats classés par chapitre',
  },
  listen: {
    title: 'Les longs livres, à votre rythme',
    items: [
      { shot: 'shelf', alt: `Bibliothèque de ${app} avec une carte pour reprendre le dernier livre`, title: 'Reprenez où vous étiez', body: 'Chaque livre retient la dernière phrase entendue.' },
      { shot: 'contents', alt: 'Sommaire avec le chapitre en cours marqué', title: 'Allez droit au chapitre', body: 'Par chapitre ou par page. Celui que vous écoutez est marqué.' },
      { shot: 'sleep', alt: 'Minuterie de veille : 15, 30, 45, 60 minutes ou fin du chapitre', title: 'Endormez-vous en écoutant', body: 'À la fin du temps, la phrase se termine, la lecture s’arrête et votre place est gardée.' },
    ],
  },
  voices: {
    title: 'Les voix de votre téléphone et une voix IA',
    builtIn: { title: 'Les voix déjà présentes', body: 'Prêtes tout de suite, sans rien télécharger.' },
    ai: { title: 'La voix IA', body: 'Elle paraît plus naturelle. Téléchargez-la une fois dans l’app, puis utilisez-la hors connexion. Si le livre cite une autre langue, elle en adopte la prononciation.' },
    languages: 'Des livres lus dans huit langues',
    names: { fr: 'Français', en: 'Anglais', es: 'Espagnol', pt: 'Portugais', de: 'Allemand', zh: 'Chinois', ja: 'Japonais', ko: 'Coréen' },
    ui: 'L’app elle-même existe en neuf langues.',
  },
  care: {
    title: 'Laissez le téléphone dans votre poche',
    items: [
      { title: 'Un appel arrive, la lecture s’arrête', body: 'Après l’appel, elle reprend au même endroit.' },
      { title: 'Écouteurs débranchés, silence', body: 'Rien ne se met à jouer tout haut.' },
      { title: 'Commandes sur l’écran verrouillé', body: 'Pause, phrase précédente ou suivante, aussi depuis vos écouteurs.' },
    ],
  },
  price: {
    title: 'Essayez gratuitement, payez une fois si elle vous plaît',
    free: { title: 'Gratuit', items: ['Jusqu’à deux livres dans la bibliothèque', 'Toutes les fonctions et toutes les voix', 'Supprimez un livre pour faire de la place à un autre'] },
    once: { title: 'Achat unique', items: ['Autant de livres que vous voulez', 'Un seul paiement, sans abonnement', 'Le prix s’affiche dans l’app avant l’achat'] },
  },
  privacy: {
    title: 'Vos livres restent sur votre téléphone',
    body: `Lire le PDF, créer la voix, retenir votre place : tout se passe sur votre téléphone. Il n’y a ni compte ni publicité, et nous ne suivons pas votre usage de l’app. ${app} se connecte à Internet pour trois choses : un lien vers un PDF que vous collez, une voix que vous téléchargez et la vérification d’un achat.`,
    link: 'Lire la politique de confidentialité',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      { q: 'L’écoute ne consomme vraiment aucune donnée ?', a: 'La lecture se fait sur votre téléphone et n’en consomme pas. L’app ne se connecte que pour importer un PDF depuis un lien, télécharger une voix IA ou vérifier un achat. Certaines voix des téléphones Android ont besoin d’une connexion. L’app les signale, et vous pouvez en choisir une autre.' },
      { q: 'Quels PDF sont acceptés ?', a: 'Ceux qui contiennent du texte, jusqu’à 100 Mo. Les pages numérisées, qui ne sont que des images, et le texte vertical ne sont pas encore pris en charge.' },
      { q: 'Est-ce un abonnement ?', a: 'Non. La version gratuite contient deux livres. Un achat unique supprime cette limite pour de bon.' },
      { q: 'Sur quels téléphones fonctionne-t-elle ?', a: 'Sur iPhone et iPad avec iOS 15 ou plus récent, et sur les téléphones Android avec Android 7 ou plus récent.' },
      { q: 'La lecture continue-t-elle écran verrouillé ?', a: 'Oui. Depuis l’écran verrouillé ou vos écouteurs, vous pouvez mettre en pause ou changer de phrase.' },
      { q: 'Mes PDF sont-ils envoyés quelque part ?', a: 'Non. Nous n’avons pas de serveur pour les recevoir. Vos PDF sont traités sur votre téléphone.' },
    ],
    more: 'Plus d’aide',
  },
  end: { title: 'Écoutez votre prochain PDF' },
  readerAlt: `${app} lit « Les Étoiles » d’Alphonse Daudet, la phrase en cours est surlignée`,
  contact: {
    link: 'Contact',
    write: 'Écrire un e-mail',
    copy: 'Copier l’adresse',
    copied: 'Copiée. Collez-la dans le champ du destinataire',
    note: '« Écrire un e-mail » ouvre l’app de messagerie de votre appareil. Si rien ne se passe, copiez l’adresse et écrivez-nous depuis votre messagerie habituelle.',
    noScript: 'Activez JavaScript pour voir le bouton de contact.',
  },
  legal: { updated: 'Dernière mise à jour' },
  notFound: { title: 'Cette page n’existe pas', body: 'Le lien est peut-être ancien ou mal saisi.', home: 'Aller à la page d’accueil' },

  support: {
    title: 'Aide et contact',
    intro: `Des réponses courtes aux questions les plus fréquentes sur ${app}. Si vous ne trouvez pas la vôtre, [écrivez-nous](contact).`,
    sections: [
      {
        title: 'Importer un PDF',
        body: [
          'Dans la bibliothèque, touchez + et choisissez un PDF sur votre téléphone, ou choisissez « Importer par URL » et collez un lien qui mène directement à un PDF.',
          [
            'Le PDF doit contenir du texte. Si vous pouvez sélectionner des mots dans un autre lecteur, cela marche en général.',
            'Les livres numérisés, qui ne sont que des images de pages, et le texte vertical ne sont pas encore pris en charge.',
            'Un fichier peut peser jusqu’à 100 Mo.',
            'Le PDF d’origine n’est pas modifié et n’est pas conservé dans l’app. Gardez donc votre copie.',
          ],
        ],
      },
      {
        title: 'Le texte est abîmé ou dans le désordre',
        body: [
          'Certains PDF enregistrent leur texte d’une façon qui ne permet pas de le relire correctement. La bibliothèque les signale par « Erreurs possibles ». Si vous avez une autre copie du livre, essayez de l’importer.',
          'Si un livre s’affiche bien ailleurs et mal ici, dites-nous à quelle page. Cela nous aide à corriger.',
        ],
      },
      {
        title: 'Obtenir une meilleure voix',
        body: [
          'Ouvrez un livre et touchez le nom de la voix en haut de la page. Vous pouvez écouter chaque voix avant de choisir.',
          [
            'Les voix IA, celles dont le nom contient NeuTTS, lisent les huit langues. Elles pèsent environ 163 Mo sur iPhone et 96 Mo sur Android, plus environ 107 Mo pour le japonais. Il faut un iPhone avec iOS 16 ou plus récent, ou un téléphone Android 64 bits (la plupart de ceux sortis depuis 2019 conviennent). Si votre téléphone ne peut pas les utiliser, elles n’apparaissent pas dans la liste des voix.',
            'L’iPhone propose aussi de meilleures voix du système : Réglages → Accessibilité → Lire et énoncer (auparavant « Contenu énoncé ») → Voix, puis choisissez une langue et téléchargez.',
            'Sur Android, les voix du système viennent du moteur vocal choisi dans les réglages du téléphone.',
          ],
          'Le téléchargement s’interrompt si vous verrouillez l’écran ou quittez l’app, et reprend à votre retour.',
        ],
      },
      {
        title: 'Aucun son',
        body: ['Vérifiez le bouton silencieux et le volume. S’il n’y a toujours rien, fermez complètement l’app, rouvrez le livre et essayez une autre voix.'],
      },
      {
        title: 'Acheter et restaurer l’achat',
        body: [
          'La version gratuite contient deux livres. Pour supprimer la limite, ouvrez Réglages → Bibliothèque dans l’app. Vous payez une seule fois, par l’App Store ou Google Play.',
          [
            'Nouveau téléphone ou app réinstallée : connectez-vous à la boutique avec le compte utilisé pour l’achat, puis touchez « Restaurer l’achat » au même endroit.',
            'Un achat fait sur iPhone ne passe pas sur Android, et inversement.',
            'Les remboursements sont traités par la boutique où vous avez acheté : [Apple](https://reportaproblem.apple.com/) ou [Google Play](https://support.google.com/googleplay/answer/2479637).',
          ],
        ],
      },
      {
        title: 'Changer de téléphone',
        body: ['Les livres ne sont pas synchronisés entre appareils. Ils suivent la sauvegarde de votre téléphone, comme iCloud. Les voix téléchargées n’y figurent pas : téléchargez-les à nouveau.'],
      },
      {
        title: 'Contact',
        body: ['Indiquez le modèle de votre téléphone, la version du système et ce qui s’est passé. Inutile d’envoyer le livre.'],
      },
    ],
  },
  privacyPolicy: {
    title: 'Politique de confidentialité',
    intro: `${app} fonctionne sur votre téléphone. Il n’y a pas de compte, nous n’avons pas de serveur pour l’app et vos livres ne nous parviennent jamais. Cette page explique ce qui est gardé sur votre téléphone et quand l’app se connecte à Internet. Elle concerne l’app ${app} et ce site.`,
    sections: [
      {
        title: 'Ce qui est gardé sur votre téléphone',
        body: [
          [
            'Le texte, les images, la couverture et le sommaire des PDF que vous importez. Le fichier PDF lui-même n’est pas conservé.',
            'Votre place dans chaque livre, vos recherches récentes et vos réglages.',
            'Les fichiers audio créés pendant la lecture et les voix que vous téléchargez.',
          ],
          'Supprimer un livre efface son texte et votre place. Supprimer l’app efface tout. Si vous sauvegardez votre téléphone avec iCloud ou Google, la sauvegarde peut contenir vos livres et votre progression, selon les conditions d’Apple ou de Google. Les voix téléchargées n’en font pas partie.',
        ],
      },
      {
        title: 'Quand l’app se connecte à Internet',
        body: [
          [
            'Quand vous importez depuis un lien. L’app télécharge le PDF directement depuis ce site, qui voit votre adresse IP et le fait que la demande vient de l’app.',
            'Quand vous téléchargez une voix. Les fichiers viennent de GitHub, qui voit votre adresse IP. Voir la [déclaration de confidentialité de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
            'Pour vérifier votre achat. Cela se produit à l’ouverture de l’app, lors d’un achat et lors d’une restauration, et passe par RevenueCat, décrit plus bas.',
          ],
          'Dans aucun cas vos livres, votre place ou vos recherches ne sont envoyés.',
        ],
      },
      {
        title: 'Achats et RevenueCat',
        body: [
          'Le paiement est géré par Apple ou Google. Nous ne voyons jamais votre carte ni votre compte.',
          'Nous utilisons RevenueCat pour vérifier si l’achat a été fait. RevenueCat reçoit un identifiant aléatoire créé pour l’app, l’achat enregistré par la boutique, des informations techniques comme l’appareil et la version du système, et votre adresse IP, dont il déduit le pays. Il ne reçoit ni votre nom, ni votre adresse e-mail, ni vos livres. Nous pouvons voir les achats liés à cet identifiant aléatoire, mais rien ne nous dit qui vous êtes. Voir la [politique de confidentialité de RevenueCat](https://www.revenuecat.com/privacy).',
        ],
      },
      {
        title: 'Les voix de votre téléphone',
        body: [
          'Les voix du système viennent de votre téléphone, pas de nous. Certaines voix Android ont besoin d’Internet ; l’app les signale par « Nécessite Internet ». Si vous en choisissez une, le service vocal du téléphone, souvent celui de Google, reçoit les phrases qu’il lit. Avec toute autre voix, le texte reste sur votre téléphone.',
        ],
      },
      {
        title: 'Ce que nous ne faisons pas',
        body: [
          'L’app ne contient ni publicité ni outil d’analyse et ne lit pas l’identifiant publicitaire. Nous ne vendons pas de données et ne vous suivons pas dans d’autres apps ou sites.',
          'Si vous avez accepté, dans les réglages du téléphone, de partager des données d’utilisation avec les développeurs, Apple ou Google peuvent nous montrer des rapports de plantage et des totaux qui ne vous identifient pas.',
        ],
      },
      {
        title: 'Ce site',
        body: [
          'Ce site n’utilise ni cookies ni outil d’analyse et ne contient aucun formulaire. Il est hébergé par Cloudflare, qui reçoit votre adresse IP et des informations sur votre navigateur pour afficher les pages et les protéger. Voir la [politique de confidentialité de Cloudflare](https://www.cloudflare.com/privacypolicy/).',
        ],
      },
      {
        title: 'Quand vous nous écrivez',
        body: ['Nous recevons votre adresse e-mail et ce que vous envoyez. Nous ne nous en servons que pour vous répondre et régler le problème. Sur demande, nous supprimons ces messages.'],
      },
      {
        title: 'Vos droits',
        body: [
          'Selon l’endroit où vous vivez, vous pouvez avoir le droit de consulter, corriger ou faire supprimer vos données, de vous opposer à leur utilisation ou de saisir l’autorité de protection des données. Presque tout se trouve sur votre propre téléphone, où vous pouvez l’effacer vous-même. Pour faire supprimer un achat enregistré chez RevenueCat, écrivez-nous avec le numéro de commande du reçu de la boutique, afin que nous puissions le retrouver.',
          'Là où le droit européen s’applique, nous traitons les données d’achat pour vous fournir ce que vous avez acheté. RevenueCat, GitHub et Cloudflare sont établis aux États-Unis ; les données qu’ils reçoivent peuvent donc y être traitées.',
        ],
      },
      { title: 'Enfants', body: ['L’app ne s’adresse pas aux enfants de moins de 13 ans, et nous ne recueillons pas sciemment de données personnelles les concernant.'] },
      {
        title: 'Modifications et contact',
        body: [`Si cette politique change, nous mettrons à jour cette page et la date en haut. ${app} est développée par une seule personne, de façon indépendante. Pour toute question sur la confidentialité, [écrivez-nous](contact).`],
      },
    ],
  },
  terms: {
    title: 'Conditions d’utilisation',
    intro: `Ces conditions s’appliquent quand vous utilisez ${app}. En utilisant l’app, vous les acceptez.`,
    sections: [
      {
        title: 'Vos PDF',
        body: ['N’importez que des fichiers que vous avez le droit d’utiliser. Ils restent à vous, ils restent sur votre téléphone, et vous êtes responsable de l’usage que vous en faites.'],
      },
      {
        title: 'Version gratuite et achat unique',
        body: [
          'La version gratuite contient jusqu’à deux livres. Un achat unique supprime cette limite. Ce n’est pas un abonnement et rien ne se renouvelle.',
          [
            'Le prix s’affiche dans l’app avant l’achat. Le paiement passe par l’App Store ou Google Play.',
            'L’achat est lié au compte utilisé dans la boutique. Vous pouvez le restaurer sur d’autres appareils qui utilisent le même compte et la même boutique.',
            'Les livres déjà dans votre bibliothèque y restent et peuvent toujours être écoutés, avec ou sans achat.',
          ],
        ],
      },
      {
        title: 'Remboursements',
        body: ['Apple ou Google gèrent les remboursements selon leurs propres règles. Rien ici ne réduit les droits au remboursement que la loi vous donne.'],
      },
      {
        title: 'Voix',
        body: [
          'Les voix sont générées par ordinateur. Elles peuvent mal prononcer ou sauter des mots : ne comptez pas dessus lorsqu’une erreur pourrait causer un dommage.',
          'Les voix à télécharger sont faites par d’autres développeurs et ont leurs propres licences, que vous pouvez lire dans l’app, dans Réglages → Licences open source.',
        ],
      },
      {
        title: 'L’app elle-même',
        body: [
          'Vous pouvez utiliser l’app pour vous. Merci de ne pas la copier, la revendre, la modifier ni contourner la limite de livres, sauf là où la loi le permet.',
          'Sur iPhone et iPad, le [contrat de licence standard d’Apple](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) s’applique aussi.',
        ],
      },
      {
        title: 'Absence de garantie',
        body: [
          'Nous faisons tout pour que l’app soit fiable, mais nous ne pouvons pas promettre qu’elle lise correctement tous les PDF ni qu’elle soit toujours disponible. Gardez vos propres copies des fichiers importants.',
          'Dans la mesure permise par la loi, l’app est fournie telle quelle et notre responsabilité totale se limite à ce que vous avez payé pour elle. Cela ne limite pas les droits auxquels un consommateur ne peut pas renoncer selon la loi.',
        ],
      },
      {
        title: 'Modifications et contact',
        body: ['Si ces conditions changent, nous mettrons à jour cette page et la date en haut. Pour toute question, [écrivez-nous](contact).'],
      },
    ],
  },
  licenses: {
    title: 'Licences et marques',
    intro: `${app} et ce site s’appuient sur le travail d’autres personnes. Cette page dit de qui il s’agit et sous quelle licence nous l’utilisons. Les noms, les mentions de copyright et les licences sont donnés dans leur version d’origine.`,
    sections: [
      {
        title: 'Ce site',
        body: [
          'La police et une partie des styles viennent de projets open source.',
          siteCredits,
        ],
      },
      {
        title: 'Les voix IA de l’app',
        body: [
          'Les voix IA sont générées par ordinateur. Elles utilisent des modèles et des dictionnaires d’autres développeurs, sans modification. Le texte complet des licences se trouve dans l’app, dans Réglages → Licences open source.',
          voiceCredits,
          'Chaque voix NeuTTS prend pour modèle un enregistrement de quelques secondes tiré d’une collection publique, VCTK ou FLEURS. Le bruit de certains a d’abord été réduit. Les transcriptions de FLEURS viennent de FLoRes. La partie qui choisit la lecture des caractères chinois a aussi été entraînée avec des textes de Wikipédia en chinois.',
          dataCredits,
        ],
      },
      {
        title: 'L’ouverture des PDF',
        body: [
          'L’app ouvre les PDF avec PDFium.',
          pdfCredits,
        ],
      },
      {
        title: 'Les livres des captures d’écran',
        body: [
          'Le livre lu sur les captures d’écran est Lettres de mon moulin, de Alphonse Daudet. Il n’est plus protégé par le droit d’auteur, pas plus que les autres œuvres littéraires de l’étagère. Nous avons dessiné les couvertures nous-mêmes. Les titres comme le rapport annuel ou le manuel de l’appareil photo sont inventés.',
        ],
      },
      {
        title: 'Marques',
        body: [
          [
            'Apple, App Store, iCloud, iPad et iPhone sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.',
            'Android, Google et Google Play sont des marques de Google LLC.',
            'IOS est une marque ou une marque déposée de Cisco aux États-Unis et dans d’autres pays.',
          ],
          `Les autres noms appartiennent à leurs propriétaires. ${app} est une app indépendante : aucune de ces entreprises ni aucun de ces projets ne la crée, ne la parraine ni ne la recommande.`,
        ],
      },
    ],
  },
};
