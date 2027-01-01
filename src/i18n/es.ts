import { SITE } from '../site';
import { dataCredits, pdfCredits, siteCredits, voiceCredits } from './credits';
import type { Copy } from './types';

const app = SITE.name;

export const es: Copy = {
  meta: {
    home: {
      title: `${app}: escucha tus PDF sin conexión y sin gastar datos`,
      description: 'Escucha tus PDF sin conexión y sin gastar datos. Cada frase se ilumina al leerse. Voces del teléfono, voz con IA y búsqueda. Gratis en iPhone y Android.',
    },
    support: { title: `Ayuda y contacto | ${app}`, description: `Cómo importar un PDF, cambiar la voz, restaurar una compra y resolver problemas habituales en ${app}, y cómo escribirnos.` },
    privacy: { title: `Política de privacidad | ${app}`, description: `Qué guarda ${app} en tu teléfono, cuándo se conecta a internet y qué recibe cada empresa cuando lo hace.` },
    terms: { title: `Condiciones de uso | ${app}`, description: `Condiciones de uso de ${app}: tus PDF, la compra única, los reembolsos y las voces.` },
    licenses: { title: `Licencias y marcas | ${app}`, description: `Las fuentes, voces, datos y programas que usan ${app} y este sitio, con sus autores, licencias y marcas.` },
  },
  nav: { support: 'Ayuda', privacy: 'Privacidad', terms: 'Condiciones', licenses: 'Licencias', language: 'Idioma', skip: 'Ir al contenido' },
  store: { soon: 'Próximamente', appStore: 'App Store', googlePlay: 'Google Play', note: 'Descarga gratuita, con sitio para dos libros.' },
  hero: {
    title: 'Escucha tus PDF sin gastar datos',
    sentences: [
      `${app} te lee los PDF en voz alta en tu teléfono, sin conexión.`,
      'La frase que suena se ilumina.',
      'Toca cualquier frase para empezar desde ahí.',
      'Bloquea la pantalla, guarda el teléfono y sigue leyendo.',
    ],
  },
  offline: {
    title: 'Sin señal, sigue sonando',
    figure: '0 MB',
    label: 'de datos para leerte un libro entero',
    body: 'El texto se convierte en voz dentro de tu teléfono, sin pasar por internet.',
    items: [
      'En el metro o en un túnel, no se corta.',
      'En modo avión, funciona igual.',
      'De viaje, no tienes que pensar en el roaming.',
    ],
    note: 'Si quieres usar la voz con IA, descárgala una vez con wifi. Después ya no hace falta conexión para escuchar. La excepción son las voces de Android marcadas como «Requiere internet».',
  },
  reading: {
    title: 'Sigue cada frase',
    body: 'Lee a la par de la frase iluminada, o deja el teléfono y solo escucha.',
    points: [
      { title: 'Toca una frase y empieza ahí', body: 'Sin arrastrar barras ni buscar el minuto exacto.' },
      { title: 'Mira otra página y vuelve', body: 'Con un toque regresas a la frase que está sonando.' },
      { title: 'Ajústalo a tu gusto', body: 'Tres fondos, seis tamaños de letra y velocidad de 0,5× a 2×.' },
    ],
    light: 'Claro',
    paper: 'Papel',
    dark: 'Oscuro',
    alt: 'Página de lectura con el fondo {theme}',
  },
  search: {
    title: 'Con una palabra encuentras el pasaje',
    body: [
      'Busca en todo el libro y verás los resultados ordenados por capítulo. Toca uno para escuchar desde ahí.',
      'Encuentra las palabras aunque no coincidan los espacios o la puntuación.',
    ],
    alt: 'Búsqueda de una palabra en todo el libro, con los resultados por capítulo',
  },
  listen: {
    title: 'Los libros largos, a tu ritmo',
    items: [
      { shot: 'shelf', alt: `Biblioteca de ${app} con una tarjeta para seguir escuchando el último libro`, title: 'Sigue donde lo dejaste', body: 'Cada libro recuerda la última frase que escuchaste.' },
      { shot: 'contents', alt: 'Índice con el capítulo actual marcado', title: 'Ve directo a un capítulo', body: 'Salta por capítulo o por página. El que escuchas está marcado.' },
      { shot: 'sleep', alt: 'Temporizador de 15, 30, 45 y 60 minutos o hasta el final del capítulo', title: 'Duérmete escuchando', body: 'Cuando se acaba el tiempo, termina la frase, se detiene y guarda el punto.' },
    ],
  },
  voices: {
    title: 'Las voces de tu teléfono y una voz con IA',
    builtIn: { title: 'Voces que ya tienes', body: 'Están listas desde el primer momento, sin descargar nada.' },
    ai: { title: 'Voz con IA', body: 'Suena más natural. La descargas una vez en la app y después la usas sin conexión. Si el libro cita otro idioma, lo lee con su pronunciación.' },
    languages: 'Lee libros en ocho idiomas',
    names: { es: 'Español', en: 'Inglés', pt: 'Portugués', fr: 'Francés', de: 'Alemán', zh: 'Chino', ja: 'Japonés', ko: 'Coreano' },
    ui: 'La app está disponible en nueve idiomas.',
  },
  care: {
    title: 'Escucha sin estar pendiente del teléfono',
    items: [
      { title: 'Si te llaman, se detiene', body: 'Al colgar, continúa desde el mismo punto.' },
      { title: 'Si quitas los auriculares, se calla', body: 'Nada suena de golpe por el altavoz.' },
      { title: 'Contrólalo con la pantalla bloqueada', body: 'Pausa, retrocede o avanza una frase desde ahí o con los auriculares.' },
    ],
  },
  price: {
    title: 'Pruébala gratis y, si te gusta, paga una sola vez',
    free: { title: 'Gratis', items: ['Hasta dos libros en tu biblioteca', 'Todas las funciones y todas las voces', 'Borra un libro para hacer sitio a otro'] },
    once: { title: 'Compra única', items: ['Todos los libros que quieras', 'Se paga una vez, sin suscripción', 'El precio aparece en la app antes de comprar'] },
  },
  privacy: {
    title: 'Tus libros no salen de tu teléfono',
    body: `Leer el PDF, crear la voz y guardar el punto: todo ocurre en tu teléfono. No hay cuentas ni anuncios, y no seguimos cómo usas la app. ${app} se conecta a internet para tres cosas: un enlace a un PDF que pegues, una voz que descargues y la comprobación de una compra.`,
    link: 'Leer la política de privacidad',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿De verdad no gasta datos?', a: 'La lectura se hace en tu teléfono y no gasta nada. La app solo se conecta para importar un PDF desde un enlace, descargar una voz con IA o comprobar una compra. Algunas voces de los teléfonos Android necesitan conexión. La app las señala para que puedas elegir otra.' },
      { q: '¿Qué PDF admite?', a: 'Los que contienen texto, de hasta 100 MB. Las páginas escaneadas, que son imágenes, y el texto vertical todavía no se admiten.' },
      { q: '¿Es una suscripción?', a: 'No. En la versión gratuita caben dos libros. Con una única compra desaparece el límite.' },
      { q: '¿En qué teléfonos funciona?', a: 'En iPhone y iPad con iOS 15 o posterior, y en teléfonos Android con Android 7 o posterior.' },
      { q: '¿Sigue leyendo con la pantalla bloqueada?', a: 'Sí. Puedes pausar o cambiar de frase desde la pantalla de bloqueo o con los auriculares.' },
      { q: '¿Suben mis PDF a algún sitio?', a: 'No. No tenemos ningún servidor que los reciba. Los PDF se procesan en tu teléfono.' },
    ],
    more: 'Más ayuda',
  },
  end: { title: 'Escucha tu próximo PDF' },
  readerAlt: `${app} leyendo Don Quijote de la Mancha con la frase actual resaltada`,
  contact: {
    link: 'Contacto',
    write: 'Escribir un correo',
    copy: 'Copiar la dirección',
    copied: 'Copiada. Pégala como destinatario',
    note: '«Escribir un correo» abre la app de correo de tu dispositivo. Si no pasa nada, copia la dirección y escríbenos desde tu correo habitual.',
    noScript: 'Activa JavaScript para ver el botón de contacto.',
  },
  legal: { updated: 'Última actualización' },
  notFound: { title: 'Esta página no existe', body: 'Puede que el enlace sea antiguo o esté mal escrito.', home: 'Ir a la página principal' },

  support: {
    title: 'Ayuda y contacto',
    intro: `Respuestas breves a lo que más se pregunta sobre ${app}. Si no encuentras la tuya, [escríbenos](contact).`,
    sections: [
      {
        title: 'Importar un PDF',
        body: [
          'En la biblioteca, toca + y elige un PDF de tu teléfono, o bien «Importar por URL» y pega un enlace que lleve directamente a un PDF.',
          [
            'El PDF tiene que contener texto. Si puedes seleccionar palabras en otro lector, lo normal es que funcione.',
            'Los libros escaneados, que son solo imágenes de las páginas, y el texto vertical todavía no se admiten.',
            'Cada archivo puede ocupar hasta 100 MB.',
            'El PDF original no se modifica ni se guarda en la app, así que conserva tu copia.',
          ],
        ],
      },
      {
        title: 'El texto sale mal o desordenado',
        body: [
          'Algunos PDF guardan el texto de una forma que no se puede recuperar bien. En la biblioteca aparecen con la marca «Puede tener errores». Si tienes otra copia del libro, prueba a importarla.',
          'Si un libro se ve bien en otros lectores y aquí no, dinos en qué página. Nos ayuda a arreglarlo.',
        ],
      },
      {
        title: 'Conseguir una voz mejor',
        body: [
          'Abre un libro y toca el nombre de la voz en la parte superior. Puedes probar todas las voces antes de elegir.',
          [
            'Las voces con IA, las que llevan NeuTTS en el nombre, leen los ocho idiomas. Ocupan unos 163 MB en iPhone y unos 96 MB en Android, y unos 107 MB más si quieres japonés. Necesitas un iPhone con iOS 16 o posterior, o un teléfono Android de 64 bits (sirven casi todos los fabricados desde 2019). Si tu teléfono no las admite, no aparecen en la lista de voces.',
            'El iPhone también ofrece voces del sistema de más calidad: Ajustes → Accesibilidad → Lectura y voz (antes «Contenido leído») → Voces; elige un idioma y descárgala.',
            'En Android, las voces del sistema dependen del motor de voz elegido en los ajustes del teléfono.',
          ],
          'La descarga se detiene si bloqueas la pantalla o sales de la app, y continúa cuando vuelves.',
        ],
      },
      {
        title: 'No se oye nada',
        body: ['Revisa el interruptor de silencio y el volumen. Si sigue sin sonar, cierra la app por completo, vuelve a abrir el libro y prueba otra voz.'],
      },
      {
        title: 'Comprar y restaurar la compra',
        body: [
          'En la versión gratuita caben dos libros. Para quitar el límite, abre Ajustes → Biblioteca en la app. Se paga una sola vez, a través de App Store o Google Play.',
          [
            'Si cambias de teléfono o reinstalas la app, inicia sesión en la tienda con la cuenta con la que compraste y toca «Restaurar compra» en el mismo lugar.',
            'Una compra hecha en iPhone no pasa a Android, ni al revés.',
            'Los reembolsos los gestiona la tienda donde compraste: [Apple](https://reportaproblem.apple.com/) o [Google Play](https://support.google.com/googleplay/answer/2479637).',
          ],
        ],
      },
      {
        title: 'Cambiar de teléfono',
        body: ['Los libros no se sincronizan entre dispositivos. Pasan con la copia de seguridad del propio teléfono, como iCloud. Las voces descargadas no se incluyen, así que tendrás que descargarlas de nuevo.'],
      },
      {
        title: 'Contacto',
        body: ['Indica el modelo de teléfono, la versión del sistema y qué ha pasado. No hace falta que envíes el libro.'],
      },
    ],
  },
  privacyPolicy: {
    title: 'Política de privacidad',
    intro: `${app} funciona en tu teléfono. No hay cuentas, no tenemos un servidor para la app y tus libros nunca nos llegan. Esta página explica qué se guarda en tu teléfono y cuándo se conecta la app a internet. Se aplica a la app ${app} y a este sitio web.`,
    sections: [
      {
        title: 'Qué se guarda en tu teléfono',
        body: [
          [
            'El texto, las imágenes, la portada y el índice de los PDF que importas. El archivo PDF no se conserva.',
            'El punto en que te quedaste en cada libro, tus búsquedas recientes y tus ajustes.',
            'Los archivos de sonido creados al leer y las voces que descargas.',
          ],
          'Al borrar un libro se borran su texto y el punto guardado. Al borrar la app se borra todo. Si haces copias de seguridad del teléfono con iCloud o Google, pueden incluir tus libros y tu progreso, y se rigen por las condiciones de Apple o Google. Las voces descargadas quedan fuera de las copias.',
        ],
      },
      {
        title: 'Cuándo se conecta la app a internet',
        body: [
          [
            'Al importar desde un enlace. La app descarga el PDF directamente de ese sitio web, que ve tu dirección IP y que la petición viene de la app.',
            'Al descargar una voz. Los archivos vienen de GitHub, que ve tu dirección IP. Consulta la [declaración de privacidad de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
            'Al comprobar tu compra. Ocurre al abrir la app, al comprar y al restaurar, y pasa por RevenueCat, como se explica más abajo.',
          ],
          'En ningún caso se envían tus libros, el punto en que te quedaste ni lo que buscas.',
        ],
      },
      {
        title: 'Compras y RevenueCat',
        body: [
          'Del pago se encarga Apple o Google. Nosotros no vemos tu tarjeta ni tu cuenta de la tienda.',
          'Usamos RevenueCat para comprobar si se ha hecho la compra. Recibe un identificador aleatorio creado para la app, el registro de compra de la tienda, datos técnicos como el dispositivo y la versión del sistema, y tu dirección IP, de la que deduce el país. No recibe tu nombre, tu correo ni tus libros. Podemos ver los registros de compra de ese identificador aleatorio, pero nada en ellos nos dice quién eres. Consulta la [política de privacidad de RevenueCat](https://www.revenuecat.com/privacy).',
        ],
      },
      {
        title: 'Las voces de tu teléfono',
        body: [
          'Las voces del sistema son de tu teléfono, no nuestras. Algunas voces de Android necesitan internet, y la app las marca con «Requiere internet». Si eliges una de ellas, el servicio de voz del teléfono, a menudo el de Google, recibe las frases que lee. Con cualquier otra voz, el texto no sale del teléfono.',
        ],
      },
      {
        title: 'Lo que no hacemos',
        body: [
          'La app no tiene anuncios ni herramientas de análisis, y no lee el identificador de publicidad. No vendemos datos ni te seguimos por otras apps o sitios web.',
          'Si en los ajustes del teléfono aceptaste compartir datos de uso con los desarrolladores, Apple o Google pueden mostrarnos informes de fallos y totales que no te identifican.',
        ],
      },
      {
        title: 'Este sitio web',
        body: [
          'Este sitio no usa cookies ni herramientas de análisis y no tiene formularios. Está alojado en Cloudflare, que recibe tu dirección IP y datos del navegador para entregar las páginas y mantenerlas seguras. Consulta la [política de privacidad de Cloudflare](https://www.cloudflare.com/privacypolicy/).',
        ],
      },
      {
        title: 'Cuando nos escribes',
        body: ['Recibimos tu dirección de correo y lo que envíes. Solo lo usamos para responderte y resolver el problema. Si nos pides que borremos los mensajes, lo haremos.'],
      },
      {
        title: 'Tus derechos',
        body: [
          'Según donde vivas, puedes tener derecho a consultar, corregir o borrar tus datos, a oponerte a su uso o a reclamar ante la autoridad de protección de datos. Casi todo está en tu propio teléfono, donde puedes borrarlo tú. Para borrar un registro de compra de RevenueCat, escríbenos con el número de pedido del recibo de la tienda, para que podamos encontrarlo.',
          'Donde se aplica la legislación europea, tratamos los datos de compra para darte lo que has comprado. RevenueCat, GitHub y Cloudflare tienen su sede en Estados Unidos, así que los datos que reciben pueden tratarse allí.',
        ],
      },
      { title: 'Menores', body: ['La app no está dirigida a menores de 13 años y no recogemos a sabiendas datos personales suyos.'] },
      {
        title: 'Cambios y contacto',
        body: [`Si esta política cambia, actualizaremos esta página y la fecha del principio. ${app} es obra de una sola persona que desarrolla por su cuenta. Para cualquier duda sobre privacidad, [escríbenos](contact).`],
      },
    ],
  },
  terms: {
    title: 'Condiciones de uso',
    intro: `Estas condiciones se aplican cuando usas ${app}. Al usar la app, las aceptas.`,
    sections: [
      {
        title: 'Tus PDF',
        body: ['Importa solo archivos que tengas derecho a usar. Siguen siendo tuyos, se quedan en tu teléfono y eres responsable del uso que les des.'],
      },
      {
        title: 'Versión gratuita y compra única',
        body: [
          'En la versión gratuita caben hasta dos libros. Una única compra quita ese límite. No es una suscripción y nada se renueva.',
          [
            'El precio aparece en la app antes de comprar. El pago se hace a través de App Store o Google Play.',
            'La compra pertenece a la cuenta de la tienda con la que la hiciste. Puedes restaurarla en otros dispositivos que usen la misma cuenta y la misma tienda.',
            'Los libros que ya están en tu biblioteca se quedan ahí y puedes seguir escuchándolos, con o sin la compra.',
          ],
        ],
      },
      {
        title: 'Reembolsos',
        body: ['Apple o Google gestionan los reembolsos según sus propias normas. Nada de lo que dice aquí reduce los derechos de reembolso que te da la ley.'],
      },
      {
        title: 'Voces',
        body: [
          'Las voces están generadas por ordenador. Pueden pronunciar mal o saltarse palabras, así que no dependas de ellas cuando un error pueda causar daño.',
          'Las voces descargables son obra de otros desarrolladores y tienen sus propias licencias, que puedes leer en la app, en Ajustes → Licencias de código abierto.',
        ],
      },
      {
        title: 'La app',
        body: [
          'Puedes usar la app para ti. No la copies, revendas ni modifiques, ni intentes saltarte el límite de libros, salvo donde la ley lo permita.',
          'En iPhone y iPad se aplica también el [contrato de licencia estándar de Apple](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).',
        ],
      },
      {
        title: 'Sin garantías',
        body: [
          'Trabajamos para que la app sea fiable, pero no podemos prometer que lea bien todos los PDF ni que esté siempre disponible. Guarda tus propias copias de los archivos importantes.',
          'En la medida en que lo permita la ley, la app se ofrece tal cual y nuestra responsabilidad total se limita a lo que hayas pagado por ella. Esto no limita los derechos a los que un consumidor no puede renunciar por ley.',
        ],
      },
      {
        title: 'Cambios y contacto',
        body: ['Si estas condiciones cambian, actualizaremos esta página y la fecha del principio. Si tienes dudas, [escríbenos](contact).'],
      },
    ],
  },
  licenses: {
    title: 'Licencias y marcas',
    intro: `${app} y este sitio se apoyan en el trabajo de otras personas. Aquí decimos de quién es y con qué licencia lo usamos. Los nombres, los avisos de copyright y las licencias aparecen en su versión original.`,
    sections: [
      {
        title: 'Este sitio',
        body: [
          'La tipografía y parte de los estilos vienen de proyectos de código abierto.',
          siteCredits,
        ],
      },
      {
        title: 'Las voces con IA de la app',
        body: [
          'Las voces con IA están generadas por ordenador. Usan modelos y diccionarios de otros desarrolladores, sin cambios. El texto completo de las licencias está en la app, en Ajustes → Licencias de código abierto.',
          voiceCredits,
          'Cada voz de NeuTTS toma como modelo una grabación de unos segundos de una colección pública, VCTK o FLEURS. A algunas se les quitó antes el ruido. Las transcripciones de FLEURS vienen de FLoRes. Para entrenar la parte que elige la lectura de los caracteres chinos se usaron textos de la Wikipedia en chino.',
          dataCredits,
        ],
      },
      {
        title: 'Cómo se abren los PDF',
        body: [
          'La app abre los PDF con PDFium.',
          pdfCredits,
        ],
      },
      {
        title: 'Los libros de las capturas',
        body: [
          'El libro que se lee en las capturas es Don Quijote de la Mancha, de Miguel de Cervantes. Ya no tiene derechos de autor, igual que las demás obras literarias de la estantería. Las portadas las hemos dibujado nosotros. Los títulos como el informe anual o el manual de la cámara son inventados.',
        ],
      },
      {
        title: 'Marcas',
        body: [
          [
            'Apple, App Store, iCloud, iPad y iPhone son marcas de Apple Inc., registradas en EE. UU. y en otros países.',
            'Android, Google y Google Play son marcas de Google LLC.',
            'IOS es una marca o marca registrada de Cisco en EE. UU. y en otros países.',
          ],
          `Los demás nombres pertenecen a sus dueños. ${app} es una app independiente: ninguna de estas empresas o proyectos la crea, patrocina ni respalda.`,
        ],
      },
    ],
  },
};
