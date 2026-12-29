import type { GuideLocaleContent } from "../../lib/guides";

/** French help center. The extension itself shows English here, so its labels stay in English. */
const content: GuideLocaleContent = {
  ui: {
    navLabel: "Centre d'aide",
    navTitle: "Centre d'aide Lumno",
    groups: {
      about: "Découvrir Lumno",
      quickstart: "Prise en main",
      trust: "Compatibilité et confiance",
    },
    sections: {
      setup: "Installer et configurer",
      "command-bar": "Barre de commande",
      "new-tab": "Nouvel onglet",
      more: "Autres fonctions",
      scenarios: "Cas d'usage",
    },
    navToggle: "Sommaire",
    updatedLabel: "Mis à jour le {date}",
    tocLabel: "Sur cette page",
    faqTitle: "Questions fréquentes",
    previousLabel: "Précédent",
    nextLabel: "Suivant",
    homeCardLabel: "Site officiel",
    homeCardTitle: "Retour à l'accueil de Lumno",
    zoomLabel: "Voir en grand",
    closeLabel: "Fermer",
    copyLabel: "Copier",
    copiedLabel: "Copié",
    privacyLabel: "Politique de confidentialité",
    searchPlaceholder: "Rechercher dans l'aide",
    searchLabel: "Rechercher dans le centre d'aide",
    searchEmpty: "Aucun résultat. N'hésitez pas à contacter le développeur.",
    searchRecommended: "Articles suggérés",
    searchFeedbackGroup: "Rejoindre le groupe WeChat",
    searchFeedbackIssue: "Créer une issue",
    searchFeedbackAuthor: "Contacter l'auteur",
    stuckText: "Vous avez encore une question ? Posez-la sur GitHub ou contactez-nous sur X.",
    stuckPrimary: "Poser la question sur GitHub",
    stuckSecondary: "Nous contacter sur X",
  },
  pages: {
    "what-is-lumno": {
      pageTitle: "Lumno, barre de commande et nouvel onglet open source | Aide Lumno",
      pageDescription:
        "Lumno, extension gratuite et open source : ⌘⇧K pour chercher dans vos onglets, favoris et historique ou interroger une IA, et un nouvel onglet personnalisable.",
      keywords: ["Lumno", "barre de commande navigateur", "extension palette de commandes Chrome", "recherche d'onglets", "extension nouvel onglet", "barre de commande Arc"],
      title: "Qu'est-ce que Lumno ?",
      navTitle: "Qu'est-ce que Lumno ?",
      faq: [
        { question: "Lumno est-il gratuit ?", answer: "Oui. Lumno est open source sous licence GPL-3.0, toutes ses fonctions sont gratuites et aucun compte n'est nécessaire." },
        {
          question: "Dans quels navigateurs fonctionne-t-il ?",
          answer: "Chrome, Edge, Dia, Brave, Arc, Vivaldi et les autres navigateurs Chromium, ainsi que Firefox et les navigateurs basés sur Firefox comme Zen. Safari n'est pas pris en charge. Voir Compatibilité des navigateurs.",
        },
      ],
    },
    limitations: {
      pageTitle: "Ce que Lumno ne fait pas : limites et manques connus | Aide Lumno",
      pageDescription:
        "Lumno est une extension : pas de barre sur les pages chrome://, pas de Safari, pas de nouvel onglet dans Dia. Ce qu'il ne fait pas encore, et les alternatives.",
      keywords: ["limites de Lumno", "extension Chrome pages restreintes", "alternative barre latérale Arc", "nouvel onglet Dia"],
      title: "Ce que Lumno ne fait pas",
      navTitle: "Ce que Lumno ne fait pas",
    },
    "use-cases": {
      pageTitle: "Pour qui est Lumno : trop d'onglets, départ d'Arc, développement | Aide Lumno",
      pageDescription:
        "Usages courants de Lumno : des dizaines d'onglets, le passage depuis Arc, documentation et GitHub, recherche, questions à l'IA et nouvel onglet épuré.",
      keywords: ["cas d'usage Lumno", "trop d'onglets", "alternative à Arc", "extension navigateur développeur", "raccourci pour interroger l'IA"],
      title: "Cas d'usage",
      navTitle: "Cas d'usage",
    },
    faq: {
      pageTitle: "Questions fréquentes sur Lumno : raccourcis, nouvel onglet | Aide Lumno",
      pageDescription:
        "Questions fréquentes sur Lumno : changer le raccourci, s'il ne fonctionne pas, autres extensions de nouvel onglet, navigateurs, synchronisation et données.",
      keywords: ["Lumno FAQ", "questions fréquentes Lumno", "raccourci extension Chrome ne fonctionne pas", "conflit extension nouvel onglet", "Lumno gratuit"],
      title: "Questions fréquentes",
      navTitle: "Questions fréquentes",
    },
    install: {
      pageTitle: "Installer Lumno sur Chrome, Edge ou Firefox | Aide Lumno",
      pageDescription:
        "Installez Lumno depuis le Chrome Web Store dans Chrome, Dia, Brave ou Arc, depuis les modules Edge dans Edge, ou les modules Firefox dans Firefox et Zen.",
      keywords: ["installer Lumno", "Lumno Chrome Web Store", "Lumno modules Edge", "Lumno modules complémentaires Firefox", "installer une extension Chrome"],
      title: "Installer Lumno",
      navTitle: "Installer Lumno",
      faq: [
        { question: "Faut-il un compte ?", answer: "Non. Lumno n'a pas de système de compte et peut être utilisé dès l'installation." },
        {
          question: "Comment le désinstaller ?",
          answer: "Ouvrez chrome://extensions (edge://extensions dans Edge), trouvez Lumno et cliquez sur Supprimer. Dans Firefox, supprimez-le depuis about:addons. Les réglages et images que Lumno avait enregistrés sur votre appareil sont aussi effacés.",
        },
      ],
    },
    "keyboard-shortcuts": {
      pageTitle: "Raccourcis clavier de Lumno : liste complète et modification | Aide Lumno",
      pageDescription:
        "Lumno s'ouvre avec ⌘⇧K (Ctrl+Maj+K sous Windows), le sélecteur d'onglets avec ⌥Q (Alt+Q). Comment les modifier, et toutes les touches de l'extension.",
      keywords: ["raccourcis Lumno", "modifier raccourci extension Chrome", "chrome://extensions/shortcuts", "Cmd T barre de commande", "ouvrir en arrière-plan"],
      title: "Raccourcis clavier",
      navTitle: "Raccourcis clavier",
      faq: [
        {
          question: "Que faire si le raccourci ne fonctionne pas ?",
          answer:
            "Vérifiez d'abord que vous ne vous trouvez pas sur une page restreinte, comme les paramètres chrome:// ou le Chrome Web Store, puis vérifiez dans chrome://extensions/shortcuts qu'aucune autre extension n'utilise le même raccourci. Dans Dia, réglez la portée sur « Global ».",
        },
      ],
    },
    sync: {
      pageTitle: "Synchroniser Lumno entre ordinateurs : navigateur et WebDAV | Aide Lumno",
      pageDescription:
        "Les réglages de Lumno suivent la synchro du navigateur. Avec WebDAV, emportez aussi icônes, fonds d'écran et citations, via Nextcloud ou un NAS.",
      keywords: ["synchronisation Lumno", "synchro WebDAV", "Nextcloud WebDAV", "synchroniser les réglages d'une extension Chrome", "synchroniser le nouvel onglet"],
      title: "Synchronisation",
      navTitle: "Synchronisation",
      faq: [
        {
          question: "Faut-il un compte Lumno pour synchroniser ?",
          answer: "Non. Lumno n'a ni comptes ni serveurs. Les réglages passent par la synchro de votre navigateur ; les icônes et fonds d'écran peuvent passer par votre propre WebDAV.",
        },
        {
          question: "Chrome et Firefox peuvent-ils se synchroniser entre eux ?",
          answer: "Oui, grâce à WebDAV. Indiquez le même serveur et le même dossier dans les deux navigateurs ; cela fonctionne aussi sur un même ordinateur.",
        },
      ],
    },
    "search-tabs-bookmarks-history": {
      pageTitle: "Chercher onglets, favoris et historique au même endroit | Aide Lumno",
      pageDescription:
        "Appuyez sur ⌘⇧K (Ctrl+Maj+K sous Windows) sur n'importe quelle page pour chercher dans vos onglets ouverts, favoris, historique et sites les plus visités.",
      keywords: ["recherche d'onglets Chrome", "extension recherche favoris", "recherche dans l'historique", "chercher un onglet ouvert", "palette de commandes Chrome"],
      title: "Chercher dans les onglets, les favoris et l'historique",
      navTitle: "Onglets, favoris et historique",
      faq: [
        {
          question: "Lumno envoie-t-il mon historique ou mes favoris ?",
          answer:
            "Non. Les onglets, favoris et l'historique sont cherchés sur votre appareil, et Lumno ne les collecte pas. Ce que vous tapez est envoyé au service de suggestions de votre moteur de recherche, comme dans la barre d'adresse.",
        },
        {
          question: "Les résultats peuvent-ils s'ouvrir dans un nouvel onglet ?",
          answer: "Oui. Dans les réglages de Lumno, choisissez de les ouvrir dans l'onglet actuel, à sa gauche ou à sa droite, ou en fin de barre d'onglets.",
        },
      ],
    },
    "site-search": {
      pageTitle: "Recherche sur site : raccourci, Tab, puis GitHub | Aide Lumno",
      pageDescription:
        "Lumno intègre 53 raccourcis de recherche. Saisissez gh, yt ou sf puis Tab pour chercher sur GitHub, YouTube ou Stack Overflow, ou interrogez ChatGPT ou Gemini.",
      keywords: ["recherche sur site Chrome", "Tab pour rechercher", "raccourcis de recherche navigateur", "chercher vite sur GitHub", "raccourci ChatGPT", "moteur de recherche personnalisé"],
      title: "Recherche sur site et questions à l'IA",
      navTitle: "Recherche sur site et IA",
      faq: [
        {
          question: "Quels sites sont intégrés ?",
          answer:
            "53 au total : 12 moteurs de recherche, 16 chats et moteurs de recherche IA (comme ChatGPT, Gemini, Perplexity et DeepSeek) et 24 sites dont GitHub, YouTube, Stack Overflow et Reddit, plus le centre d'aide Lumno. Vous pouvez ajouter les vôtres.",
        },
        { question: "La recherche sur site passe-t-elle par les serveurs de Lumno ?", answer: "Non. Lumno n'a pas de serveur ; lorsque vous appuyez sur Entrée, la page de recherche du site s'ouvre directement." },
      ],
    },
    "tab-switcher": {
      pageTitle: "Sélecteur d'onglets récents avec ⌥Q | Aide Lumno",
      pageDescription:
        "Appuyez sur ⌥Q (Alt+Q sous Windows) pour ouvrir le sélecteur d'onglets récents de Lumno, avec aperçus. Maintenez ⌥, appuyez sur Q, puis relâchez pour basculer.",
      keywords: ["sélecteur d'onglets Chrome", "onglets récents", "Alt Tab pour navigateur", "Arc Ctrl Tab"],
      title: "Passer d'un onglet récent à l'autre",
      navTitle: "Onglets récents",
    },
    "newtab-wallpaper": {
      pageTitle: "Fonds d'écran du nouvel onglet : tableaux, Bing, photos | Aide Lumno",
      pageDescription:
        "Changez le fond du nouvel onglet Lumno : tableaux intégrés, photo du jour de Bing, photos sélectionnées ou vos images, avec voile, filtres et aspect de verre.",
      keywords: ["fond d'écran nouvel onglet", "arrière-plan nouvel onglet Chrome", "fond d'écran Bing du jour", "extension nouvel onglet"],
      title: "Changer le fond d'écran",
      navTitle: "Changer le fond d'écran",
    },
    "newtab-bookmarks-shortcuts": {
      pageTitle: "Raccourcis et favoris du nouvel onglet | Aide Lumno",
      pageDescription:
        "Ajoutez vos sites en raccourcis sur le nouvel onglet Lumno, choisissez les icônes, rangez-les en groupes ou dossiers et affichez vos favoris en liste ou barre.",
      keywords: ["raccourcis nouvel onglet", "groupes de raccourcis", "favoris nouvel onglet", "barre de favoris Chrome", "dossiers de favoris", "masquer les favoris du nouvel onglet"],
      title: "Raccourcis et favoris",
      navTitle: "Raccourcis et favoris",
    },
    "newtab-frequent-sites": {
      pageTitle: "Sites fréquents et cartes de progression | Aide Lumno",
      pageDescription:
        "Le nouvel onglet Lumno affiche vos sites fréquents ou récents. Épinglez-en jusqu'à trois ; pour une série ou un feuilleton, la carte passe à l'épisode suivant.",
      keywords: ["sites les plus visités nouvel onglet", "suivre une série", "progression web novel", "épingler des sites", "masquer les cartes du nouvel onglet"],
      title: "Sites fréquents et cartes de progression",
      navTitle: "Sites fréquents et progression",
    },
    "newtab-clock-zen": {
      pageTitle: "Horloge, citation du jour et mode Zen du nouvel onglet | Aide Lumno",
      pageDescription: "Une horloge et des citations de votre fichier dans le nouvel onglet Lumno. Saisissez /zen pour ne garder que la recherche, ou /present pour cacher vos favoris.",
      keywords: ["horloge nouvel onglet", "citation du jour nouvel onglet", "nouvel onglet minimaliste", "mode Zen", "nouvel onglet concentration", "mode présentation"],
      title: "Horloge, citations et mode Zen",
      navTitle: "Horloge, citations et Zen",
    },
    "newtab-other-extensions": {
      pageTitle: "Utiliser Lumno avec une autre extension de nouvel onglet | Aide Lumno",
      pageDescription:
        "Gardez Momentum, Tabliss ou une autre extension de nouvel onglet et la seule barre de commande de Lumno : activez l'autre après Lumno et conservez le choix.",
      keywords: ["conflit extension nouvel onglet", "nouvel onglet Chrome modifié par une extension", "barre de commande Lumno seule", "Momentum", "Tabliss"],
      title: "Utiliser une autre extension de nouvel onglet",
      navTitle: "Autre extension de nouvel onglet",
    },
    "read-later": {
      pageTitle: "Read later : enregistrer des pages dans le panneau latéral | Aide Lumno",
      pageDescription:
        "Enregistrez des pages dans Read later depuis le menu contextuel, la fenêtre de Lumno ou /later, puis lisez-les dans le panneau latéral. Synchro par WebDAV.",
      keywords: ["lire plus tard", "extension lire plus tard", "liste de lecture panneau latéral", "liste de lecture Chrome", "enregistrer une page pour plus tard"],
      title: "Read later",
      navTitle: "Read later",
      faq: [
        {
          question: "Une page quitte-t-elle la liste quand je l'ouvre ?",
          answer: "Non. Une page ouverte est seulement marquée comme lue et reste dans la liste jusqu'à ce que vous cliquiez sur « Done, remove ». Si vous la retirez par erreur, appuyez sur ⌘Z (Ctrl+Z sous Windows) pour la rétablir.",
        },
        {
          question: "La liste Read later se synchronise-t-elle avec mes autres ordinateurs ?",
          answer: "Elle est enregistrée sur votre ordinateur et ne passe pas par la synchronisation du navigateur. Avec la synchronisation WebDAV activée, les listes de vos appareils sont fusionnées, et les réglages exportés la contiennent aussi.",
        },
      ],
    },
    "selection-actions": {
      pageTitle: "Expliquer, traduire ou résumer un texte avec l'IA | Aide Lumno",
      pageDescription:
        "Sélectionnez du texte : Lumno propose des actions d'IA (Translate, Explain, Summarize). Il vérifie d'abord sur l'appareil, le bouton n'apparaît pas toujours.",
      keywords: ["sélection de texte IA", "traduire la sélection", "expliquer un texte sélectionné", "extension Chrome sélection IA", "résumer la sélection"],
      title: "Actions rapides sur la sélection",
      navTitle: "Actions rapides sur la sélection",
    },
    "auto-pip": {
      pageTitle: "Image dans l'image automatique au changement d'onglet | Aide Lumno",
      pageDescription:
        "Changez d'onglet pendant une vidéo : elle passe en image dans l'image, puis revient à votre retour. Déclenchement, exceptions et désactivation.",
      keywords: ["image dans l'image automatique", "extension Chrome image dans l'image", "vidéo fenêtre flottante", "Arc image dans l'image", "changer d'onglet vidéo"],
      title: "Image dans l'image automatique",
      navTitle: "Image dans l'image automatique",
    },
    "link-preview": {
      pageTitle: "Aperçu des liens dans une petite fenêtre avec Maj+clic | Aide Lumno",
      pageDescription:
        "Maj+clic sur un lien l'ouvre dans une petite fenêtre au-dessus de la page. Fermez-la, ou déplacez-la dans un nouvel onglet ou en écran partagé.",
      keywords: ["aperçu des liens", "voir un lien sans ouvrir d'onglet", "Maj clic lien", "extension Chrome aperçu de lien", "alternative à Arc Peek"],
      title: "Aperçu des liens",
      navTitle: "Aperçu des liens",
    },
    "web-clip": {
      pageTitle: "Capture web : une partie de page en fenêtre flottante | Aide Lumno",
      pageDescription:
        "La capture web place un tableau, du code ou un graphique dans une fenêtre flottante visible quand vous changez d'onglet. Activation, utilisation et limites.",
      keywords: ["capture web", "Document Picture-in-Picture", "fenêtre flottante extension Chrome", "épingler une partie de page", "image dans l'image élément"],
      title: "Capture web",
      navTitle: "Capture web",
    },
    "arc-command-bar": {
      pageTitle: "Arc s'est arrêté : comment passer à Dia, Chrome ou Edge | Aide Lumno",
      pageDescription:
        "Arc s'est arrêté le 22 décembre 2026. Comment exporter vos données ou les importer dans Dia, et garder une barre de commande à la Arc avec Lumno.",
      keywords: ["arrêt d'Arc", "fin du navigateur Arc", "alternative au navigateur Arc", "exporter les données d'Arc", "passer d'Arc à Chrome", "alternative barre de commande Arc", "raccourcis Arc"],
      title: "Venir d'Arc",
      navTitle: "Venir d'Arc",
      faq: [
        {
          question: "Puis-je encore utiliser Arc ?",
          answer: "Non. Arc pour Mac et Windows s'est arrêté le 22 décembre 2026 et il n'est plus possible de se connecter. Si Arc est encore installé sur votre ordinateur, vous pouvez toujours importer vos données dans Dia, ou ouvrir Arc et exporter une liste de liens.",
        },
        {
          question: "J'utilisais Lumno dans Arc. Puis-je garder mes réglages ?",
          answer: "Si vous aviez exporté vos réglages, importez-les après avoir installé Lumno dans votre nouveau navigateur. Si la synchronisation WebDAV était activée, connectez-vous au même serveur pour les récupérer. Il n'est plus possible d'exporter les réglages de Lumno depuis Arc.",
        },
        {
          question: "Lumno est-il lié à Arc ?",
          answer: "Non. Lumno est un projet open source indépendant, inspiré de la barre de commande d'Arc, sans lien avec Arc ni The Browser Company.",
        },
      ],
    },
    "browser-compatibility": {
      pageTitle: "Navigateurs compatibles : Chrome, Edge, Dia, Firefox | Aide Lumno",
      pageDescription:
        "Lumno fonctionne entièrement dans Chrome, Edge, Brave, Arc, Vivaldi et autres Chromium. Pas de nouvel onglet dans Dia, des manques dans Firefox, pas de Safari.",
      keywords: ["compatibilité Lumno", "extension Dia", "extension Edge", "version Firefox", "extension Chromium"],
      title: "Compatibilité des navigateurs",
      navTitle: "Compatibilité des navigateurs",
    },
    "security-open-source": {
      pageTitle: "Sécurité et open source : GPL-3.0 et autorisations | Aide Lumno",
      pageDescription:
        "Lumno est open source sous GPL-3.0 sur GitHub, construit sur Manifest V3 sans code distant. Il ne demande que les autorisations nécessaires.",
      keywords: ["Lumno open source", "sécurité Lumno", "autorisations extension Chrome", "Manifest V3"],
      title: "Sécurité et open source",
      navTitle: "Sécurité et open source",
    },
    "ratings-reviews": {
      pageTitle: "Avis et presse : avis du Chrome Web Store et articles | Aide Lumno",
      pageDescription: "La note et les avis de Lumno sur le Chrome Web Store, sa page d'avis sur les modules complémentaires Firefox, ainsi que les articles qui lui sont consacrés.",
      keywords: ["avis Lumno", "note Lumno", "test extension barre de commande Chrome"],
      title: "Avis et presse",
      navTitle: "Avis et presse",
    },
  },
};

export default content;
