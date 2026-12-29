import type { GuideLocaleContent } from "../../lib/guides";

/** Brazilian Portuguese help center. The extension itself shows English here, so its labels stay in English. */
const content: GuideLocaleContent = {
  ui: {
    navLabel: "Central de ajuda",
    navTitle: "Central de ajuda do Lumno",
    groups: {
      about: "Conheça o Lumno",
      quickstart: "Primeiros passos",
      trust: "Compatibilidade e confiança",
    },
    sections: {
      setup: "Instalar e configurar",
      "command-bar": "Barra de comandos",
      "new-tab": "Nova guia",
      more: "Mais recursos",
      scenarios: "Casos de uso",
    },
    navToggle: "Sumário",
    updatedLabel: "Atualizado em {date}",
    tocLabel: "Nesta página",
    faqTitle: "Perguntas frequentes",
    previousLabel: "Anterior",
    nextLabel: "Próximo",
    homeCardLabel: "Site oficial",
    homeCardTitle: "Voltar à página inicial do Lumno",
    zoomLabel: "Ver em tamanho real",
    closeLabel: "Fechar",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    privacyLabel: "Política de Privacidade",
    searchPlaceholder: "Pesquisar na ajuda",
    searchLabel: "Pesquisar na central de ajuda",
    searchEmpty: "Nenhum resultado. Fale com o desenvolvedor quando quiser.",
    searchRecommended: "Leitura sugerida",
    searchFeedbackGroup: "Entrar no grupo do WeChat",
    searchFeedbackIssue: "Criar issue",
    searchFeedbackAuthor: "Falar com o autor",
    stuckText: "Ainda precisa de ajuda? Pergunte no GitHub ou entre em contato pelo X.",
    stuckPrimary: "Perguntar no GitHub",
    stuckSecondary: "Contato pelo X",
  },
  pages: {
    "what-is-lumno": {
      pageTitle: "O que é o Lumno? Barra de comandos e nova guia de código aberto | Ajuda do Lumno",
      pageDescription:
        "O Lumno é uma extensão gratuita e de código aberto. Use ⌘⇧K para pesquisar guias, favoritos e histórico ou perguntar à IA, com uma nova guia personalizável.",
      keywords: ["Lumno", "barra de comandos do navegador", "extensão paleta de comandos Chrome", "pesquisar guias", "extensão nova guia", "barra de comandos do Arc"],
      title: "O que é o Lumno?",
      navTitle: "O que é o Lumno?",
      faq: [
        { question: "O Lumno é gratuito?", answer: "Sim. O Lumno é de código aberto sob a licença GPL-3.0, todos os recursos são gratuitos e você não precisa criar conta." },
        {
          question: "Em quais navegadores ele funciona?",
          answer: "Chrome, Edge, Dia, Brave, Arc, Vivaldi e outros navegadores Chromium, além do Firefox e de navegadores baseados no Firefox, como o Zen. O Safari não é compatível. Veja Compatibilidade com navegadores.",
        },
      ],
    },
    limitations: {
      pageTitle: "O que o Lumno não faz: limites e lacunas conhecidas | Ajuda do Lumno",
      pageDescription:
        "O Lumno é uma extensão: a barra de comandos não abre em páginas chrome://, sem Safari e sem nova guia no Dia. O que ele ainda não faz e o que usar no lugar.",
      keywords: ["limites do Lumno", "extensão Chrome páginas restritas", "alternativa à barra lateral do Arc", "nova guia no Dia"],
      title: "O que o Lumno não faz",
      navTitle: "O que o Lumno não faz",
    },
    "use-cases": {
      pageTitle: "Para quem é o Lumno: guias demais, saída do Arc, programação | Ajuda do Lumno",
      pageDescription:
        "Onde o Lumno mais ajuda: dezenas de guias abertas, a mudança do Arc, documentação e GitHub, pesquisa e escrita, perguntas à IA e uma nova guia tranquila.",
      keywords: ["casos de uso do Lumno", "guias demais", "alternativa ao Arc", "extensão de navegador para desenvolvedores", "atalho para perguntar à IA"],
      title: "Casos de uso",
      navTitle: "Casos de uso",
    },
    faq: {
      pageTitle: "Perguntas frequentes sobre o Lumno: atalhos, nova guia e mais | Ajuda do Lumno",
      pageDescription:
        "Perguntas frequentes sobre o Lumno: mudar o atalho, o que fazer se não funcionar, outras extensões de nova guia, navegadores compatíveis, sincronização e dados.",
      keywords: ["perguntas frequentes Lumno", "Lumno FAQ", "atalho de extensão do Chrome não funciona", "conflito extensão nova guia", "Lumno gratuito"],
      title: "Perguntas frequentes",
      navTitle: "Perguntas frequentes",
    },
    install: {
      pageTitle: "Instale o Lumno no Chrome, Edge ou Firefox | Ajuda do Lumno",
      pageDescription:
        "Instale o Lumno pela Chrome Web Store no Chrome, Dia, Brave ou Arc, pelos Complementos do Edge no Edge, ou pelos Complementos do Firefox no Firefox e no Zen.",
      keywords: ["instalar Lumno", "Lumno Chrome Web Store", "Lumno Complementos do Edge", "Lumno Complementos do Firefox", "instalar extensão do Chrome"],
      title: "Instalar o Lumno",
      navTitle: "Instalar o Lumno",
      faq: [
        { question: "Preciso de uma conta?", answer: "Não. O Lumno não tem sistema de contas e pode ser usado assim que é instalado." },
        {
          question: "Como desinstalo?",
          answer: "Abra chrome://extensions (edge://extensions no Edge), encontre o Lumno e clique em Remover. No Firefox, remova-o em about:addons. Isso também apaga as configurações e imagens que o Lumno guardou no seu dispositivo.",
        },
      ],
    },
    "keyboard-shortcuts": {
      pageTitle: "Atalhos de teclado do Lumno: lista completa e como mudar | Ajuda do Lumno",
      pageDescription:
        "O Lumno abre com ⌘⇧K (Ctrl+Shift+K no Windows) e o alternador de guias com ⌥Q (Alt+Q). Como mudar os atalhos e todas as teclas da barra e da nova guia.",
      keywords: ["atalhos do Lumno", "mudar atalho de extensão do Chrome", "chrome://extensions/shortcuts", "Cmd T barra de comandos", "abrir em segundo plano"],
      title: "Atalhos de teclado",
      navTitle: "Atalhos de teclado",
      faq: [
        {
          question: "O que fazer se o atalho não funcionar?",
          answer:
            "Primeiro, verifique se você não está em uma página restrita, como as configurações chrome:// ou a Chrome Web Store. Depois, verifique em chrome://extensions/shortcuts se outra extensão usa o mesmo atalho. No Dia, altere o escopo para Global.",
        },
      ],
    },
    sync: {
      pageTitle: "Sincronize o Lumno entre computadores: navegador e WebDAV | Ajuda do Lumno",
      pageDescription:
        "As configurações do Lumno acompanham a sincronização do navegador. Com WebDAV, leve também ícones, papéis de parede e citações, usando Nextcloud ou um NAS.",
      keywords: ["sincronização do Lumno", "sincronização WebDAV", "Nextcloud WebDAV", "sincronizar configurações de extensão do Chrome", "sincronizar nova guia"],
      title: "Sincronização",
      navTitle: "Sincronização",
      faq: [
        {
          question: "Preciso de uma conta do Lumno para sincronizar?",
          answer: "Não. O Lumno não tem contas nem servidores. As configurações vão pela sincronização do navegador; ícones e papéis de parede podem ir pelo seu próprio WebDAV.",
        },
        {
          question: "O Chrome e o Firefox conseguem sincronizar entre si?",
          answer: "Sim, pelo WebDAV. Aponte os dois navegadores para o mesmo servidor e a mesma pasta, até no mesmo computador.",
        },
      ],
    },
    "search-tabs-bookmarks-history": {
      pageTitle: "Pesquise guias, favoritos e histórico em uma única caixa | Ajuda do Lumno",
      pageDescription:
        "Pressione ⌘⇧K (Ctrl+Shift+K no Windows) em qualquer página para pesquisar suas guias abertas, favoritos, histórico e sites mais visitados em uma única caixa.",
      keywords: ["pesquisar guias no Chrome", "extensão para pesquisar favoritos", "pesquisar histórico", "pesquisar guias abertas", "paleta de comandos do Chrome"],
      title: "Pesquisar guias, favoritos e histórico",
      navTitle: "Guias, favoritos e histórico",
      faq: [
        {
          question: "O Lumno envia meu histórico ou meus favoritos?",
          answer:
            "Não. Guias, favoritos e histórico são pesquisados no seu dispositivo, e o Lumno não os coleta. O que você digita vai para o serviço de sugestões do seu mecanismo de pesquisa, igual à barra de endereços.",
        },
        {
          question: "Os resultados podem ser abertos em uma nova guia?",
          answer: "Sim. Nas configurações do Lumno, escolha abrir na guia atual, à esquerda ou à direita dela, ou no fim da barra de guias.",
        },
      ],
    },
    "site-search": {
      pageTitle: "Pesquisa em sites: atalho, Tab e busca no GitHub | Ajuda do Lumno",
      pageDescription:
        "O Lumno inclui 53 atalhos de pesquisa. Digite gh, yt ou sf e aperte Tab para pesquisar no GitHub, YouTube ou Stack Overflow, ou pergunte ao ChatGPT ou Gemini.",
      keywords: ["pesquisa em sites no Chrome", "Tab para pesquisar", "atalhos de pesquisa no navegador", "pesquisar no GitHub rápido", "atalho para o ChatGPT", "mecanismo de pesquisa personalizado"],
      title: "Pesquisa em sites e perguntas à IA",
      navTitle: "Pesquisa em sites e IA",
      faq: [
        {
          question: "Quais sites vêm incluídos?",
          answer:
            "53 ao todo: 12 mecanismos de pesquisa, 16 chats e buscadores com IA (como ChatGPT, Gemini, Perplexity e DeepSeek) e 24 sites, entre eles GitHub, YouTube, Stack Overflow e Reddit, além da central de ajuda do Lumno. Você pode adicionar os seus.",
        },
        { question: "A pesquisa em sites passa pelos servidores do Lumno?", answer: "Não. O Lumno não tem servidores; ao apertar Enter, a página de pesquisa do próprio site abre direto." },
      ],
    },
    "tab-switcher": {
      pageTitle: "Alternador de guias recentes com ⌥Q | Ajuda do Lumno",
      pageDescription:
        "Pressione ⌥Q (Alt+Q no Windows) para abrir o alternador de guias recentes do Lumno, com prévias. Mantenha ⌥, pressione Q várias vezes e solte para alternar.",
      keywords: ["alternador de guias do Chrome", "guias recentes", "Alt Tab para o navegador", "Arc Ctrl Tab"],
      title: "Alternar entre guias recentes",
      navTitle: "Guias recentes",
    },
    "newtab-wallpaper": {
      pageTitle: "Papéis de parede da nova guia: pinturas, Bing e fotos | Ajuda do Lumno",
      pageDescription:
        "Mude o papel de parede da nova guia do Lumno: pinturas, a foto do dia do Bing, fotos selecionadas ou suas imagens, com véu, filtros e acabamento de vidro.",
      keywords: ["papel de parede da nova guia", "fundo da nova guia do Chrome", "papel de parede diário do Bing", "extensão nova guia"],
      title: "Mudar o papel de parede",
      navTitle: "Mudar o papel de parede",
    },
    "newtab-bookmarks-shortcuts": {
      pageTitle: "Atalhos e favoritos na nova guia: grupos e layouts | Ajuda do Lumno",
      pageDescription:
        "Adicione sites como atalhos na nova guia do Lumno, escolha os ícones, separe-os em grupos ou pastas e veja seus favoritos como pastas, lista ou barra no topo.",
      keywords: ["atalhos da nova guia", "grupos de atalhos", "favoritos na nova guia", "barra de favoritos do Chrome", "pastas de favoritos", "ocultar favoritos na nova guia"],
      title: "Atalhos e favoritos",
      navTitle: "Atalhos e favoritos",
    },
    "newtab-frequent-sites": {
      pageTitle: "Sites frequentes e cartões de progresso na nova guia | Ajuda do Lumno",
      pageDescription:
        "A nova guia do Lumno mostra seus sites mais visitados ou recentes. Fixe até três; com uma série ou romance, o cartão segue para o próximo episódio ou capítulo.",
      keywords: ["sites mais visitados na nova guia", "acompanhar séries", "progresso de web novel", "fixar sites", "ocultar cartões na nova guia"],
      title: "Sites frequentes e cartões de progresso",
      navTitle: "Sites frequentes e progresso",
    },
    "newtab-clock-zen": {
      pageTitle: "Relógio, citação diária e modo Zen na nova guia | Ajuda do Lumno",
      pageDescription: "Relógio e citações do seu arquivo na nova guia do Lumno. Digite /zen para deixar só a pesquisa ou /present para ocultar favoritos ao compartilhar a tela.",
      keywords: ["relógio na nova guia", "citação diária na nova guia", "nova guia minimalista", "modo Zen", "nova guia para foco", "modo apresentação"],
      title: "Relógio, citações e modo Zen",
      navTitle: "Relógio, citações e Zen",
    },
    "newtab-other-extensions": {
      pageTitle: "Usar outra extensão de nova guia com a barra de comandos do Lumno | Ajuda do Lumno",
      pageDescription:
        "Mantenha o Momentum, o Tabliss ou outra extensão de nova guia e use só a barra de comandos do Lumno: ative a outra depois do Lumno e mantenha a alteração.",
      keywords: ["conflito extensão nova guia", "nova guia do Chrome alterada por extensão", "apenas barra de comandos do Lumno", "Momentum", "Tabliss"],
      title: "Usar outra extensão de nova guia",
      navTitle: "Outra extensão de nova guia",
    },
    "read-later": {
      pageTitle: "Read later: salve páginas no painel lateral para ler depois | Ajuda do Lumno",
      pageDescription:
        "Salve páginas no Read later pelo menu de contexto, pelo pop-up ou com /later, e leia ou remova no painel lateral do navegador. Sincroniza por WebDAV.",
      keywords: ["ler mais tarde", "extensão ler mais tarde", "lista de leitura painel lateral", "lista de leitura Chrome", "salvar página para depois"],
      title: "Read later",
      navTitle: "Read later",
      faq: [
        {
          question: "Uma página sai da lista quando eu a abro?",
          answer: "Não. Uma página aberta só é marcada como lida e continua na lista até você clicar em \"Done, remove\". Se removê-la sem querer, pressione ⌘Z (Ctrl+Z no Windows) para recuperá-la.",
        },
        {
          question: "A lista do Read later sincroniza com meus outros computadores?",
          answer: "Ela fica salva no seu computador e não vai pela sincronização do navegador. Com a sincronização WebDAV ativada, as listas dos seus dispositivos são combinadas, e as configurações exportadas também a incluem.",
        },
      ],
    },
    "selection-actions": {
      pageTitle: "Explique, traduza ou resuma o texto selecionado com IA | Ajuda do Lumno",
      pageDescription:
        "Selecione um texto e o Lumno sugere ações de IA como Translate ou Summarize. Ele verifica primeiro no seu dispositivo, por isso não aparece a cada seleção.",
      keywords: ["selecionar texto IA", "traduzir seleção", "explicar texto selecionado", "extensão Chrome seleção IA", "resumir seleção"],
      title: "Ações rápidas na seleção",
      navTitle: "Ações rápidas na seleção",
    },
    "auto-pip": {
      pageTitle: "Picture-in-picture automático ao trocar de guia | Ajuda do Lumno",
      pageDescription:
        "Ao trocar de guia durante um vídeo, ele passa para picture-in-picture e volta para a página quando você retorna. Quando é ativado, onde não é e como desativar.",
      keywords: ["picture-in-picture automático", "extensão Chrome picture-in-picture", "vídeo janela flutuante", "Arc PiP automático", "trocar de guia vídeo"],
      title: "Picture-in-picture automático",
      navTitle: "Picture-in-picture automático",
    },
    "link-preview": {
      pageTitle: "Prévia de links em uma janela pequena com Shift+clique | Ajuda do Lumno",
      pageDescription:
        "Clique em um link segurando Shift para abri-lo em uma janela pequena sobre a página. Feche a janela ou mova o link para uma nova guia ou uma tela dividida.",
      keywords: ["prévia de links", "ver link sem abrir guia", "Shift clique link", "extensão Chrome prévia de link", "alternativa ao Arc Peek"],
      title: "Prévia de links",
      navTitle: "Prévia de links",
    },
    "web-clip": {
      pageTitle: "Recorte da web: parte da página em uma janela flutuante | Ajuda do Lumno",
      pageDescription:
        "O recorte da web coloca uma tabela, código ou gráfico em uma janela flutuante que fica visível ao trocar de guia. Como ativar, usar a janela e as limitações.",
      keywords: ["recorte da web", "Document Picture-in-Picture", "janela flutuante extensão Chrome", "fixar parte de uma página", "picture-in-picture elemento"],
      title: "Recorte da web",
      navTitle: "Recorte da web",
    },
    "arc-command-bar": {
      pageTitle: "O Arc foi encerrado: como mudar para o Dia, Chrome ou Edge | Ajuda do Lumno",
      pageDescription:
        "O Arc foi encerrado em 22 de dezembro de 2026. Como exportar seus dados ou importá-los para o Dia e manter uma barra no estilo do Arc com o Lumno.",
      keywords: ["encerramento do Arc", "fim do navegador Arc", "alternativa ao navegador Arc", "exportar dados do Arc", "mudar do Arc para o Chrome", "alternativa à barra de comandos do Arc", "atalhos do Arc"],
      title: "Vindo do Arc",
      navTitle: "Vindo do Arc",
      faq: [
        {
          question: "Ainda dá para usar o Arc?",
          answer: "Não. O Arc para Mac e Windows parou de funcionar em 22 de dezembro de 2026, e não é mais possível fazer login. Se o Arc ainda estiver instalado no seu computador, você ainda pode importar seus dados para o Dia ou abrir o Arc e exportar uma lista de links.",
        },
        {
          question: "Eu usava o Lumno no Arc. Posso manter minhas configurações?",
          answer: "Se você já tinha exportado suas configurações, importe-as depois de instalar o Lumno no novo navegador. Se a sincronização WebDAV estava ativada, conecte-se ao mesmo servidor para recuperá-las. Não é mais possível exportar as configurações do Lumno a partir do Arc.",
        },
        {
          question: "O Lumno tem relação com o Arc?",
          answer: "Não. O Lumno é um projeto independente de código aberto, inspirado na barra de comandos do Arc, sem vínculo com o Arc nem com a The Browser Company.",
        },
      ],
    },
    "browser-compatibility": {
      pageTitle: "Navegadores compatíveis: Chrome, Edge, Dia, Firefox | Ajuda do Lumno",
      pageDescription:
        "O Lumno funciona por completo no Chrome, Edge, Brave, Arc, Vivaldi e outros Chromium. Sem nova guia no Dia, com lacunas no Firefox e sem Safari nem celular.",
      keywords: ["compatibilidade do Lumno", "extensão para o Dia", "extensão para o Edge", "versão para Firefox", "extensão Chromium"],
      title: "Compatibilidade com navegadores",
      navTitle: "Compatibilidade com navegadores",
    },
    "security-open-source": {
      pageTitle: "Segurança e código aberto: GPL-3.0 e permissões | Ajuda do Lumno",
      pageDescription:
        "O Lumno é de código aberto sob GPL-3.0 no GitHub, feito com Manifest V3 e sem código remoto. Ele solicita apenas as permissões de navegador necessárias.",
      keywords: ["Lumno código aberto", "segurança do Lumno", "permissões de extensão do Chrome", "Manifest V3"],
      title: "Segurança e código aberto",
      navTitle: "Segurança e código aberto",
    },
    "ratings-reviews": {
      pageTitle: "Avaliações e imprensa: Chrome Web Store e artigos | Ajuda do Lumno",
      pageDescription: "A nota e as avaliações do Lumno na Chrome Web Store, a página de avaliações nos Complementos do Firefox e os artigos escritos sobre ele.",
      keywords: ["avaliações do Lumno", "nota do Lumno", "análise de extensão de barra de comandos do Chrome"],
      title: "Avaliações e imprensa",
      navTitle: "Avaliações e imprensa",
    },
  },
};

export default content;
