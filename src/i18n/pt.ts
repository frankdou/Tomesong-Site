import { SITE } from '../site';
import { dataCredits, pdfCredits, siteCredits, voiceCredits } from './credits';
import type { Copy } from './types';

const app = SITE.name;

export const pt: Copy = {
  meta: {
    home: {
      title: `${app}: ouça seus PDFs offline, sem gastar dados`,
      description: 'Ouça seus PDFs offline, sem gastar dados. Cada frase se ilumina na leitura. Vozes do celular, voz com IA e busca no livro. Grátis para iPhone e Android.',
    },
    support: { title: `Ajuda e contato | ${app}`, description: `Como importar PDFs, trocar a voz, restaurar uma compra e resolver problemas comuns no ${app}, e como falar com a gente.` },
    privacy: { title: `Política de privacidade | ${app}`, description: `O que o ${app} guarda no seu celular, quando ele se conecta à internet e o que cada empresa recebe nessa hora.` },
    terms: { title: `Termos de uso | ${app}`, description: `Termos de uso do ${app}: seus PDFs, a compra única, reembolsos e vozes.` },
    licenses: { title: `Licenças e marcas | ${app}`, description: `As fontes, vozes, dados e programas usados no ${app} e neste site, com autores, licenças e marcas.` },
  },
  nav: { support: 'Ajuda', privacy: 'Privacidade', terms: 'Termos', licenses: 'Licenças', language: 'Idioma', skip: 'Ir para o conteúdo' },
  store: { soon: 'Em breve', appStore: 'App Store', googlePlay: 'Google Play', note: 'Download grátis, com espaço para dois livros.' },
  hero: {
    title: 'Ouça seus PDFs sem gastar dados',
    sentences: [
      `O ${app} lê seus PDFs em voz alta no próprio celular, sem internet.`,
      'A frase que está tocando fica iluminada.',
      'Toque em qualquer frase para começar dali.',
      'Bloqueie a tela, guarde o celular, e ele continua lendo.',
    ],
  },
  offline: {
    title: 'Sem sinal, a leitura continua',
    figure: '0 MB',
    label: 'de dados para ler um livro inteiro',
    body: 'O texto vira voz dentro do seu celular, sem passar pela internet.',
    items: [
      'No metrô ou no túnel, não corta.',
      'No modo avião, funciona do mesmo jeito.',
      'Em viagem, nada de se preocupar com roaming.',
    ],
    note: 'Para usar a voz com IA, baixe uma vez no Wi-Fi. Depois disso, ouvir não precisa mais de conexão. A exceção são as vozes do Android marcadas com “Requer internet”.',
  },
  reading: {
    title: 'Acompanhe cada frase',
    body: 'Leia junto com a frase iluminada ou largue o celular e só escute.',
    points: [
      { title: 'Toque na frase e comece dali', body: 'Sem arrastar barra nem procurar o minuto certo.' },
      { title: 'Olhe outra página e volte', body: 'Um toque leva você de volta à frase que está tocando.' },
      { title: 'Deixe do seu jeito', body: 'Três fundos, seis tamanhos de letra e velocidade de 0,5× a 2×.' },
    ],
    light: 'Claro',
    paper: 'Papel',
    dark: 'Escuro',
    alt: 'Página de leitura com o tema {theme}',
  },
  search: {
    title: 'Com uma palavra, você acha o trecho',
    body: [
      'Busque no livro inteiro e veja os resultados separados por capítulo. Toque em um deles para ouvir dali.',
      'Ele encontra mesmo que os espaços ou a pontuação não batam.',
    ],
    alt: 'Busca de uma palavra no livro inteiro, com os resultados por capítulo',
  },
  listen: {
    title: 'Livros longos, no seu ritmo',
    items: [
      { shot: 'shelf', alt: `Biblioteca do ${app} com um cartão para continuar o último livro`, title: 'Continue de onde parou', body: 'Cada livro lembra a última frase que você ouviu.' },
      { shot: 'contents', alt: 'Sumário com o capítulo atual marcado', title: 'Vá direto ao capítulo', body: 'Pule por capítulo ou página. O que você está ouvindo fica marcado.' },
      { shot: 'sleep', alt: 'Timer para dormir de 15, 30, 45 e 60 minutos ou até o fim do capítulo', title: 'Pegue no sono ouvindo', body: 'Quando o tempo acaba, ele termina a frase, para e guarda o ponto.' },
    ],
  },
  voices: {
    title: 'As vozes do celular e uma voz com IA',
    builtIn: { title: 'Vozes que já estão no celular', body: 'Prontas para usar, sem baixar nada.' },
    ai: { title: 'Voz com IA', body: 'Soa mais natural. Você baixa uma vez no app e depois usa offline. Se o livro traz um trecho em outro idioma, ela lê com a pronúncia dele.' },
    languages: 'Lê livros em oito idiomas',
    names: { pt: 'Português', en: 'Inglês', es: 'Espanhol', fr: 'Francês', de: 'Alemão', zh: 'Chinês', ja: 'Japonês', ko: 'Coreano' },
    ui: 'O app está disponível em nove idiomas.',
  },
  care: {
    title: 'Ouça sem ficar de olho no celular',
    items: [
      { title: 'Chegou uma ligação, ele pausa', body: 'Quando você desliga, a leitura volta do mesmo ponto.' },
      { title: 'Tirou o fone, ele para', body: 'Nada toca de repente no alto-falante.' },
      { title: 'Controle com a tela bloqueada', body: 'Pause, volte ou avance uma frase por ali ou pelo fone.' },
    ],
  },
  price: {
    title: 'Use de graça e, se gostar, pague uma vez só',
    free: { title: 'Grátis', items: ['Até dois livros na biblioteca', 'Todos os recursos e todas as vozes', 'Exclua um livro para abrir espaço para outro'] },
    once: { title: 'Compra única', items: ['Quantos livros você quiser', 'Um pagamento só, sem assinatura', 'O preço aparece no app antes da compra'] },
  },
  privacy: {
    title: 'Seus livros não saem do celular',
    body: `Ler o PDF, criar a voz e guardar o ponto: tudo acontece no seu celular. Não há contas nem anúncios, e não acompanhamos como você usa o app. O ${app} se conecta à internet para três coisas: um link de PDF que você cola, uma voz que você baixa e a verificação de uma compra.`,
    link: 'Ler a política de privacidade',
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      { q: 'Não gasta dados mesmo?', a: 'A leitura acontece no seu celular e não gasta nada. O app só se conecta para importar um PDF por link, baixar uma voz com IA ou verificar uma compra. Algumas vozes dos celulares Android precisam de internet. O app avisa quais são, e você pode escolher outra.' },
      { q: 'Quais PDFs funcionam?', a: 'PDFs que contêm texto, de até 100 MB. Páginas digitalizadas, que são só imagens, e texto vertical ainda não são aceitos.' },
      { q: 'É uma assinatura?', a: 'Não. Na versão grátis cabem dois livros. Uma compra única acaba com o limite.' },
      { q: 'Em quais aparelhos funciona?', a: 'iPhone e iPad com iOS 15 ou mais recente, e celulares Android com Android 7 ou mais recente.' },
      { q: 'Continua lendo com a tela bloqueada?', a: 'Sim. Você pode pausar ou mudar de frase na tela bloqueada ou pelo fone.' },
      { q: 'Vocês enviam meus PDFs para algum lugar?', a: 'Não. Não temos servidor para recebê-los. Os PDFs são processados no seu celular.' },
    ],
    more: 'Mais ajuda',
  },
  end: { title: 'Ouça o seu próximo PDF' },
  readerAlt: `${app} lendo Dom Casmurro com a frase atual destacada`,
  contact: {
    link: 'Contato',
    write: 'Escrever um e-mail',
    copy: 'Copiar o endereço',
    copied: 'Copiado. Cole no campo do destinatário',
    note: '“Escrever um e-mail” abre o app de e-mail do seu aparelho. Se nada acontecer, copie o endereço e escreva pelo e-mail que você costuma usar.',
    noScript: 'Ative o JavaScript para ver o botão de contato.',
  },
  legal: { updated: 'Última atualização' },
  notFound: { title: 'Esta página não existe', body: 'O link pode ser antigo ou ter sido digitado errado.', home: 'Ir para a página inicial' },

  support: {
    title: 'Ajuda e contato',
    intro: `Respostas curtas para o que mais perguntam sobre o ${app}. Se a sua não estiver aqui, [fale com a gente](contact).`,
    sections: [
      {
        title: 'Importar um PDF',
        body: [
          'Na biblioteca, toque em + e escolha um PDF do celular, ou escolha “Importar por URL” e cole um link que leve direto a um PDF.',
          [
            'O PDF precisa conter texto. Se você consegue selecionar palavras em outro leitor, em geral funciona.',
            'Livros digitalizados, que são só imagens das páginas, e texto vertical ainda não são aceitos.',
            'Cada arquivo pode ter até 100 MB.',
            'O PDF original não é alterado nem fica guardado no app, então mantenha a sua cópia.',
          ],
        ],
      },
      {
        title: 'O texto sai errado ou fora de ordem',
        body: [
          'Alguns PDFs guardam o texto de um jeito que não dá para recuperar direito. Na biblioteca, eles aparecem com o aviso “Pode ter erros”. Se você tiver outra cópia do livro, tente importar essa.',
          'Se um livro aparece bem em outros leitores e mal aqui, diga em qual página. Isso nos ajuda a corrigir.',
        ],
      },
      {
        title: 'Conseguir uma voz melhor',
        body: [
          'Abra um livro e toque no nome da voz, no alto da página. Dá para testar todas as vozes antes de escolher.',
          [
            'As vozes com IA, que têm NeuTTS no nome, leem os oito idiomas. Ocupam cerca de 163 MB no iPhone e cerca de 96 MB no Android, e mais uns 107 MB se você quiser japonês. É preciso ter um iPhone com iOS 16 ou mais recente, ou um celular Android de 64 bits (a maioria dos lançados desde 2019 serve). Se o seu celular não for compatível, elas não aparecem na lista de vozes.',
            'O iPhone também tem vozes do sistema com mais qualidade: Ajustes → Acessibilidade → Leitura e Fala (antes “Conteúdo Falado”) → Vozes; escolha um idioma e baixe.',
            'No Android, as vozes do sistema vêm do mecanismo de voz escolhido nas configurações do celular.',
          ],
          'O download pausa se você bloquear a tela ou sair do app, e continua quando você volta.',
        ],
      },
      {
        title: 'Não sai som',
        body: ['Verifique a chave de silencioso e o volume. Se continuar mudo, feche o app por completo, abra o livro de novo e teste outra voz.'],
      },
      {
        title: 'Comprar e restaurar a compra',
        body: [
          'Na versão grátis cabem dois livros. Para tirar o limite, abra Ajustes → Biblioteca no app. Você paga uma única vez, pela App Store ou pelo Google Play.',
          [
            'Trocou de celular ou reinstalou o app? Entre na loja com a conta que usou na compra e toque em “Restaurar compra” no mesmo lugar.',
            'Uma compra feita no iPhone não passa para o Android, nem o contrário.',
            'Os reembolsos são tratados pela loja em que você comprou: [Apple](https://reportaproblem.apple.com/) ou [Google Play](https://support.google.com/googleplay/answer/2479637).',
          ],
        ],
      },
      {
        title: 'Mudar de celular',
        body: ['Os livros não são sincronizados entre aparelhos. Eles vão junto com o backup do próprio celular, como o iCloud. As vozes baixadas não entram no backup, então baixe de novo no aparelho novo.'],
      },
      {
        title: 'Contato',
        body: ['Informe o modelo do celular, a versão do sistema e o que aconteceu. Não é preciso enviar o livro.'],
      },
    ],
  },
  privacyPolicy: {
    title: 'Política de privacidade',
    intro: `O ${app} funciona no seu celular. Não há contas, não mantemos servidor para o app e seus livros nunca chegam até nós. Esta página explica o que fica guardado no celular e quando o app se conecta à internet. Ela vale para o app ${app} e para este site.`,
    sections: [
      {
        title: 'O que fica guardado no seu celular',
        body: [
          [
            'O texto, as imagens, a capa e o sumário dos PDFs que você importa. O arquivo PDF em si não é mantido.',
            'O ponto em que você parou em cada livro, suas buscas recentes e seus ajustes.',
            'Os arquivos de som criados durante a leitura e as vozes que você baixa.',
          ],
          'Ao excluir um livro, o texto e o ponto são apagados. Ao excluir o app, tudo é apagado. Se você faz backup do celular com o iCloud ou o Google, ele pode incluir seus livros e seu progresso, e valem os termos da Apple ou do Google. As vozes baixadas ficam fora do backup.',
        ],
      },
      {
        title: 'Quando o app se conecta à internet',
        body: [
          [
            'Ao importar de um link. O app baixa o PDF direto daquele site, que vê o seu endereço IP e que o pedido veio do app.',
            'Ao baixar uma voz. Os arquivos vêm do GitHub, que vê o seu endereço IP. Veja a [declaração de privacidade do GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
            'Ao verificar a sua compra. Isso acontece quando o app abre, quando você compra e quando restaura, e passa pelo RevenueCat, explicado abaixo.',
          ],
          'Em nenhum desses casos são enviados seus livros, o ponto em que parou ou o que você busca.',
        ],
      },
      {
        title: 'Compras e RevenueCat',
        body: [
          'O pagamento é feito pela Apple ou pelo Google. Nunca vemos o seu cartão nem a sua conta da loja.',
          'Usamos o RevenueCat para verificar se a compra foi feita. Ele recebe um código aleatório criado para o app, o registro de compra da loja, dados técnicos como o aparelho e a versão do sistema, e o seu endereço IP, a partir do qual identifica o país. Ele não recebe seu nome, seu e-mail nem seus livros. Podemos ver os registros de compra desse código aleatório, mas nada neles nos diz quem você é. Veja a [política de privacidade do RevenueCat](https://www.revenuecat.com/privacy).',
        ],
      },
      {
        title: 'As vozes do seu celular',
        body: [
          'As vozes do sistema são do seu celular, não nossas. Algumas vozes do Android precisam de internet, e o app as marca com “Requer internet”. Se você escolher uma delas, o serviço de voz do celular, muitas vezes o do Google, recebe as frases que lê. Com qualquer outra voz, o texto não sai do celular.',
        ],
      },
      {
        title: 'O que não fazemos',
        body: [
          'O app não tem anúncios nem ferramentas de análise e não lê o identificador de publicidade. Não vendemos dados nem rastreamos você em outros apps e sites.',
          'Se você aceitou, nos ajustes do celular, compartilhar dados de uso com desenvolvedores, a Apple ou o Google podem nos mostrar relatórios de falhas e totais que não identificam você.',
        ],
      },
      {
        title: 'Este site',
        body: [
          'Este site não usa cookies nem ferramentas de análise e não tem formulários. Ele fica hospedado na Cloudflare, que recebe seu endereço IP e dados do navegador para entregar as páginas e mantê-las seguras. Veja a [política de privacidade da Cloudflare](https://www.cloudflare.com/privacypolicy/).',
        ],
      },
      {
        title: 'Quando você nos escreve',
        body: ['Recebemos seu endereço de e-mail e o que você enviar. Usamos só para responder e resolver o problema. Se pedir, apagamos as mensagens.'],
      },
      {
        title: 'Seus direitos',
        body: [
          'Dependendo de onde você mora, pode ter o direito de ver, corrigir ou apagar seus dados, de se opor ao uso deles ou de reclamar à autoridade de proteção de dados. Quase tudo está no seu próprio celular, onde você mesmo pode apagar. Para apagar um registro de compra do RevenueCat, escreva para nós com o número do pedido que aparece no recibo da loja, para conseguirmos encontrá-lo.',
          'Onde vale a lei europeia, tratamos os dados de compra para entregar o que você comprou. RevenueCat, GitHub e Cloudflare ficam nos Estados Unidos, então os dados que recebem podem ser tratados lá.',
        ],
      },
      { title: 'Crianças', body: ['O app não é voltado para menores de 13 anos, e não coletamos conscientemente dados pessoais deles.'] },
      {
        title: 'Mudanças e contato',
        body: [`Se esta política mudar, vamos atualizar esta página e a data no topo. O ${app} é feito por uma pessoa que desenvolve por conta própria. Para qualquer dúvida sobre privacidade, [fale com a gente](contact).`],
      },
    ],
  },
  terms: {
    title: 'Termos de uso',
    intro: `Estes termos valem quando você usa o ${app}. Ao usar o app, você concorda com eles.`,
    sections: [
      {
        title: 'Seus PDFs',
        body: ['Importe só arquivos que você tem o direito de usar. Eles continuam sendo seus, ficam no seu celular, e você é responsável pelo uso que faz deles.'],
      },
      {
        title: 'Versão grátis e compra única',
        body: [
          'Na versão grátis cabem até dois livros. Uma compra única tira esse limite. Não é assinatura, e nada se renova.',
          [
            'O preço aparece no app antes da compra. O pagamento é feito pela App Store ou pelo Google Play.',
            'A compra pertence à conta da loja usada para fazê-la. Você pode restaurá-la em outros aparelhos que usem a mesma conta e a mesma loja.',
            'Os livros que já estão na biblioteca continuam lá e podem ser ouvidos, com ou sem a compra.',
          ],
        ],
      },
      {
        title: 'Reembolsos',
        body: ['A Apple ou o Google tratam dos reembolsos pelas próprias regras. Nada aqui reduz os direitos de reembolso que a lei lhe dá.'],
      },
      {
        title: 'Vozes',
        body: [
          'As vozes são geradas por computador. Podem pronunciar errado ou pular palavras, então não dependa delas quando um erro puder causar danos.',
          'As vozes para baixar são feitas por outros desenvolvedores e têm licenças próprias, que você pode ler no app em Ajustes → Licenças de código aberto.',
        ],
      },
      {
        title: 'O app',
        body: [
          'Você pode usar o app para si. Não copie, revenda nem modifique o app, nem tente contornar o limite de livros, a não ser onde a lei permitir.',
          'No iPhone e no iPad, vale também o [contrato de licença padrão da Apple](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).',
        ],
      },
      {
        title: 'Sem garantia',
        body: [
          'Trabalhamos para que o app seja confiável, mas não podemos prometer que ele leia todos os PDFs corretamente ou esteja sempre disponível. Guarde suas próprias cópias dos arquivos importantes.',
          'Até onde a lei permite, o app é oferecido como está, e nossa responsabilidade total se limita ao que você pagou por ele. Isso não limita direitos de que o consumidor não pode abrir mão por lei.',
        ],
      },
      {
        title: 'Mudanças e contato',
        body: ['Se estes termos mudarem, vamos atualizar esta página e a data no topo. Dúvidas? [Fale com a gente](contact).'],
      },
    ],
  },
  licenses: {
    title: 'Licenças e marcas',
    intro: `O ${app} e este site se apoiam no trabalho de outras pessoas. Aqui dizemos de quem é e com qual licença usamos. Nomes, avisos de copyright e licenças aparecem no texto original.`,
    sections: [
      {
        title: 'Este site',
        body: [
          'A fonte e parte dos estilos vêm de projetos de código aberto.',
          siteCredits,
        ],
      },
      {
        title: 'As vozes com IA do app',
        body: [
          'As vozes com IA são geradas por computador. Elas usam modelos e dicionários de outros desenvolvedores, sem alterações. O texto completo das licenças está no app, em Ajustes → Licenças de código aberto.',
          voiceCredits,
          'Cada voz do NeuTTS toma como modelo uma gravação de alguns segundos de um acervo público, VCTK ou FLEURS. Algumas passaram antes por uma redução de ruído. As transcrições do FLEURS vêm do FLoRes. A parte que escolhe a leitura dos caracteres chineses foi treinada também com textos da Wikipédia em chinês.',
          dataCredits,
        ],
      },
      {
        title: 'Como os PDFs são abertos',
        body: [
          'O app abre PDFs com o PDFium.',
          pdfCredits,
        ],
      },
      {
        title: 'Os livros das imagens',
        body: [
          'O livro lido nas imagens do app é Dom Casmurro, de Machado de Assis. Ele já está livre de direitos autorais, assim como as outras obras literárias da estante. As capas foram desenhadas por nós. Títulos como o relatório anual e o manual da câmera são inventados.',
        ],
      },
      {
        title: 'Marcas',
        body: [
          [
            'Apple, App Store, iCloud, iPad e iPhone são marcas da Apple Inc., registradas nos EUA e em outros países.',
            'Android, Google e Google Play são marcas da Google LLC.',
            'IOS é uma marca ou marca registrada da Cisco nos EUA e em outros países.',
          ],
          `Os outros nomes pertencem aos seus donos. O ${app} é um app independente: nenhuma dessas empresas ou projetos o cria, patrocina ou endossa.`,
        ],
      },
    ],
  },
};
