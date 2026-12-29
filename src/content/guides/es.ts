import type { GuideLocaleContent } from "../../lib/guides";

/** Spanish help center. The extension itself shows English here, so its labels stay in English. */
const content: GuideLocaleContent = {
  ui: {
    navLabel: "Centro de ayuda",
    navTitle: "Centro de ayuda de Lumno",
    groups: {
      about: "Conoce Lumno",
      quickstart: "Primeros pasos",
      trust: "Compatibilidad y confianza",
    },
    sections: {
      setup: "Instalar y configurar",
      "command-bar": "Barra de comandos",
      "new-tab": "Nueva pestaña",
      more: "Más funciones",
      scenarios: "Casos de uso",
    },
    navToggle: "Índice",
    updatedLabel: "Actualizado el {date}",
    tocLabel: "En esta página",
    faqTitle: "Preguntas frecuentes",
    previousLabel: "Anterior",
    nextLabel: "Siguiente",
    homeCardLabel: "Sitio web",
    homeCardTitle: "Volver a la página de Lumno",
    zoomLabel: "Ver a tamaño completo",
    closeLabel: "Cerrar",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    privacyLabel: "Política de privacidad",
    searchPlaceholder: "Buscar en la ayuda",
    searchLabel: "Buscar en el centro de ayuda",
    searchEmpty: "No hay resultados. Puedes escribir al desarrollador.",
    searchRecommended: "Artículos sugeridos",
    searchFeedbackGroup: "Unirse al grupo de WeChat",
    searchFeedbackIssue: "Crear un issue",
    searchFeedbackAuthor: "Contactar al autor",
    stuckText: "¿Todavía tienes dudas? Pregunta en GitHub o contáctanos en X.",
    stuckPrimary: "Preguntar en GitHub",
    stuckSecondary: "Contactar en X",
  },
  pages: {
    "what-is-lumno": {
      pageTitle: "¿Qué es Lumno? Barra de comandos y nueva pestaña open source | Ayuda de Lumno",
      pageDescription:
        "Lumno, extensión gratuita y de código abierto: pulsa ⌘⇧K para buscar pestañas, marcadores e historial o preguntar a la IA, con nueva pestaña personalizable.",
      keywords: ["Lumno", "barra de comandos del navegador", "extensión paleta de comandos Chrome", "buscar pestañas", "extensión nueva pestaña", "barra de comandos de Arc"],
      title: "¿Qué es Lumno?",
      navTitle: "¿Qué es Lumno?",
      faq: [
        { question: "¿Lumno es gratis?", answer: "Sí. Lumno es de código abierto con licencia GPL-3.0, todas sus funciones son gratuitas y no hace falta crear ninguna cuenta." },
        {
          question: "¿En qué navegadores funciona?",
          answer: "En Chrome, Edge, Dia, Brave, Arc, Vivaldi y otros navegadores Chromium, y en Firefox y navegadores basados en Firefox como Zen. Safari no es compatible. Consulta Compatibilidad con navegadores.",
        },
      ],
    },
    limitations: {
      pageTitle: "Lo que Lumno no hace: límites y carencias conocidas | Ayuda de Lumno",
      pageDescription:
        "Lumno es una extensión: sin barra de comandos en páginas chrome://, sin Safari y sin nueva pestaña en Dia. Lo que todavía no hace y qué usar en su lugar.",
      keywords: ["límites de Lumno", "extensión Chrome páginas restringidas", "alternativa barra lateral Arc", "nueva pestaña Dia"],
      title: "Lo que Lumno no hace",
      navTitle: "Lo que Lumno no hace",
    },
    "use-cases": {
      pageTitle: "Casos de uso de Lumno: muchas pestañas, Arc y desarrollo | Ayuda de Lumno",
      pageDescription:
        "Usos habituales de Lumno: decenas de pestañas, el cambio desde Arc, documentación y GitHub, investigación, preguntas a la IA y una nueva pestaña tranquila.",
      keywords: ["casos de uso de Lumno", "demasiadas pestañas", "alternativa a Arc", "extensión de navegador para desarrolladores", "atajo para preguntar a la IA"],
      title: "Casos de uso",
      navTitle: "Casos de uso",
    },
    faq: {
      pageTitle: "Preguntas frecuentes sobre Lumno: atajos, nueva pestaña y más | Ayuda de Lumno",
      pageDescription:
        "Preguntas frecuentes sobre Lumno: cambiar el atajo, qué hacer si no funciona, otras extensiones de nueva pestaña, navegadores, sincronización y datos.",
      keywords: ["preguntas frecuentes Lumno", "Lumno FAQ", "atajo de extensión de Chrome no funciona", "conflicto extensión nueva pestaña", "Lumno gratis"],
      title: "Preguntas frecuentes",
      navTitle: "Preguntas frecuentes",
    },
    install: {
      pageTitle: "Instalar Lumno en Chrome, Edge y Firefox | Ayuda de Lumno",
      pageDescription:
        "Instala Lumno desde Chrome Web Store en Chrome, Dia, Brave o Arc, desde los complementos de Edge en Edge, o desde Complementos de Firefox en Firefox y Zen.",
      keywords: ["instalar Lumno", "Lumno Chrome Web Store", "Lumno complementos de Edge", "Lumno complementos de Firefox", "instalar extensión de Chrome"],
      title: "Instalar Lumno",
      navTitle: "Instalar Lumno",
      faq: [
        { question: "¿Necesito una cuenta?", answer: "No. Lumno no tiene sistema de cuentas y se puede usar en cuanto lo instalas." },
        {
          question: "¿Cómo lo desinstalo?",
          answer: "Abre chrome://extensions (edge://extensions en Edge), busca Lumno y haz clic en Quitar. En Firefox, quítalo desde about:addons. Así se borran también los ajustes e imágenes que Lumno guardó en tu dispositivo.",
        },
      ],
    },
    "keyboard-shortcuts": {
      pageTitle: "Atajos de teclado de Lumno: lista completa y cómo cambiarlos | Ayuda de Lumno",
      pageDescription:
        "Lumno se abre con ⌘⇧K (Ctrl+Mayús+K en Windows) y su selector de pestañas con ⌥Q (Alt+Q). Cómo cambiarlos y todas las teclas de la barra y la nueva pestaña.",
      keywords: ["atajos de Lumno", "cambiar atajo de extensión Chrome", "chrome://extensions/shortcuts", "Cmd T barra de comandos", "abrir en segundo plano"],
      title: "Atajos de teclado",
      navTitle: "Atajos de teclado",
      faq: [
        {
          question: "¿Qué hago si el atajo no funciona?",
          answer:
            "Primero, comprueba que no estás en una página restringida, como la configuración chrome:// o Chrome Web Store. Después, comprueba en chrome://extensions/shortcuts que ninguna otra extensión usa el mismo atajo. En Dia, cambia el ámbito a \"Global\".",
        },
      ],
    },
    sync: {
      pageTitle: "Sincroniza Lumno entre ordenadores: navegador y WebDAV | Ayuda de Lumno",
      pageDescription:
        "Los ajustes de Lumno viajan con la sincronización del navegador. Con WebDAV también iconos, fondos y citas, mediante Nextcloud, un NAS u otro servidor.",
      keywords: ["sincronización Lumno", "sincronización WebDAV", "Nextcloud WebDAV", "sincronizar ajustes de extensión Chrome", "sincronizar nueva pestaña"],
      title: "Sincronización",
      navTitle: "Sincronización",
      faq: [
        {
          question: "¿Necesito una cuenta de Lumno para sincronizar?",
          answer: "No. Lumno no tiene cuentas ni servidores. Los ajustes van por la sincronización de tu navegador; los iconos y fondos pueden ir por tu propio WebDAV.",
        },
        {
          question: "¿Chrome y Firefox pueden sincronizarse entre sí?",
          answer: "Sí, con WebDAV. Indica el mismo servidor y la misma carpeta en los dos navegadores, incluso en el mismo ordenador.",
        },
      ],
    },
    "search-tabs-bookmarks-history": {
      pageTitle: "Busca pestañas, marcadores e historial en un solo cuadro | Ayuda de Lumno",
      pageDescription:
        "Pulsa ⌘⇧K (Ctrl+Mayús+K en Windows) en cualquier página para buscar en tus pestañas abiertas, marcadores, historial y sitios más visitados en un solo cuadro.",
      keywords: ["buscar pestañas Chrome", "extensión buscar marcadores", "buscar en el historial", "buscar pestañas abiertas", "paleta de comandos Chrome"],
      title: "Buscar en pestañas, marcadores e historial",
      navTitle: "Pestañas, marcadores e historial",
      faq: [
        {
          question: "¿Lumno sube mi historial o mis marcadores?",
          answer:
            "No. Las pestañas, los marcadores y el historial se buscan en tu dispositivo, y Lumno no los recopila. Lo que escribes se envía al servicio de sugerencias de tu buscador para mostrarte sugerencias, igual que en la barra de direcciones.",
        },
        {
          question: "¿Los resultados pueden abrirse en una pestaña nueva?",
          answer: "Sí. En los ajustes de Lumno puedes elegir abrirlos en la pestaña actual, a su izquierda o derecha, o al final de la barra de pestañas.",
        },
      ],
    },
    "site-search": {
      pageTitle: "Búsqueda en sitios: atajo, Tab y buscas en GitHub | Ayuda de Lumno",
      pageDescription:
        "Lumno trae 53 atajos de búsqueda. Escribe gh, yt o sf y pulsa Tab para buscar en GitHub, YouTube o Stack Overflow, o pregunta a ChatGPT, Gemini o Perplexity.",
      keywords: ["búsqueda en sitios Chrome", "Tab para buscar", "atajos de búsqueda navegador", "buscar en GitHub rápido", "atajo para ChatGPT", "buscador personalizado"],
      title: "Búsqueda en sitios y preguntas a la IA",
      navTitle: "Búsqueda en sitios e IA",
      faq: [
        {
          question: "¿Qué sitios vienen incluidos?",
          answer:
            "53 en total: 12 buscadores, 16 chats y buscadores con IA (como ChatGPT, Gemini, Perplexity y DeepSeek) y 24 sitios, entre ellos GitHub, YouTube, Stack Overflow y Reddit, además del centro de ayuda de Lumno. Puedes añadir los tuyos.",
        },
        { question: "¿La búsqueda en sitios pasa por servidores de Lumno?", answer: "No. Lumno no tiene servidores; al pulsar Intro se abre directamente la página de búsqueda del sitio." },
      ],
    },
    "tab-switcher": {
      pageTitle: "Selector de pestañas recientes con ⌥Q | Ayuda de Lumno",
      pageDescription:
        "Pulsa ⌥Q (Alt+Q en Windows) para abrir el selector de pestañas recientes de Lumno, con vista previa. Mantén ⌥, pulsa Q varias veces y suelta para cambiar.",
      keywords: ["selector de pestañas Chrome", "pestañas recientes", "Alt Tab para el navegador", "Arc Ctrl Tab"],
      title: "Saltar entre pestañas recientes",
      navTitle: "Pestañas recientes",
    },
    "newtab-wallpaper": {
      pageTitle: "Fondos de la nueva pestaña: cuadros, Bing y tus fotos | Ayuda de Lumno",
      pageDescription:
        "Cambia el fondo de la nueva pestaña de Lumno: cuadros, la foto del día de Bing, fotos seleccionadas o tus imágenes, con velo, filtros y acabado de cristal.",
      keywords: ["fondo de nueva pestaña", "fondo nueva pestaña Chrome", "fondo diario de Bing", "extensión nueva pestaña"],
      title: "Cambiar el fondo",
      navTitle: "Cambiar el fondo",
    },
    "newtab-bookmarks-shortcuts": {
      pageTitle: "Accesos directos y marcadores en la nueva pestaña | Ayuda de Lumno",
      pageDescription:
        "Añade sitios como accesos directos en la nueva pestaña de Lumno, elige iconos, ordénalos en grupos o carpetas y explora marcadores como carpetas, lista o barra.",
      keywords: ["accesos directos nueva pestaña", "grupos de accesos directos", "marcadores nueva pestaña", "barra de marcadores Chrome", "carpetas de marcadores", "ocultar marcadores nueva pestaña"],
      title: "Accesos directos y marcadores",
      navTitle: "Accesos directos y marcadores",
    },
    "newtab-frequent-sites": {
      pageTitle: "Sitios frecuentes y tarjetas de progreso | Ayuda de Lumno",
      pageDescription:
        "La nueva pestaña de Lumno muestra sitios frecuentes o recientes. Fija hasta tres; con una serie o novela, la tarjeta avanza al siguiente episodio o capítulo.",
      keywords: ["sitios más visitados nueva pestaña", "seguir progreso de series", "progreso de web novel", "fijar sitios", "ocultar tarjetas nueva pestaña"],
      title: "Sitios frecuentes y tarjetas de progreso",
      navTitle: "Sitios frecuentes y progreso",
    },
    "newtab-clock-zen": {
      pageTitle: "Reloj, cita diaria y modo Zen en la nueva pestaña | Ayuda de Lumno",
      pageDescription: "Reloj y citas de tu archivo en la nueva pestaña de Lumno. Escribe /zen para dejar solo la búsqueda o /present para ocultar marcadores al compartir pantalla.",
      keywords: ["reloj nueva pestaña", "cita diaria nueva pestaña", "nueva pestaña minimalista", "modo Zen", "nueva pestaña para concentrarse", "modo presentación"],
      title: "Reloj, citas y modo Zen",
      navTitle: "Reloj, citas y modo Zen",
    },
    "newtab-other-extensions": {
      pageTitle: "Usar Lumno con otra extensión de nueva pestaña | Ayuda de Lumno",
      pageDescription:
        "Conserva Momentum, Tabliss u otra extensión de nueva pestaña y usa solo la barra de comandos de Lumno: activa la otra después de Lumno y conserva el cambio.",
      keywords: ["conflicto extensión nueva pestaña", "nueva pestaña de Chrome cambiada por una extensión", "solo barra de comandos de Lumno", "Momentum", "Tabliss"],
      title: "Usar otra extensión de nueva pestaña",
      navTitle: "Otra extensión de nueva pestaña",
    },
    "read-later": {
      pageTitle: "Read later: guarda páginas en el panel lateral para leer después | Ayuda de Lumno",
      pageDescription:
        "Guarda páginas en Read later desde el menú contextual, la ventana emergente o /later, y léelas o quítalas en el panel lateral. Se sincroniza por WebDAV.",
      keywords: ["leer más tarde", "extensión leer más tarde", "lista de lectura panel lateral", "lista de lectura Chrome", "guardar página para después"],
      title: "Read later",
      navTitle: "Read later",
      faq: [
        {
          question: "¿Una página sale de la lista cuando la abro?",
          answer: "No. Una página abierta solo se marca como leída y se queda en la lista hasta que hagas clic en \"Done, remove\". Si la quitas por error, pulsa ⌘Z (Ctrl+Z en Windows) para recuperarla.",
        },
        {
          question: "¿La lista de Read later se sincroniza con mis otros ordenadores?",
          answer: "Se guarda en tu ordenador y no viaja con la sincronización del navegador. Con la sincronización WebDAV activada, las listas de tus dispositivos se combinan, y los ajustes exportados también la incluyen.",
        },
      ],
    },
    "selection-actions": {
      pageTitle: "Explica, traduce o resume el texto seleccionado con IA | Ayuda de Lumno",
      pageDescription:
        "Selecciona texto y Lumno sugiere acciones de IA como Translate, Explain o Summarize. Comprueba antes en tu dispositivo si hace falta y no aparece siempre.",
      keywords: ["seleccionar texto IA", "traducir selección", "explicar texto seleccionado", "extensión Chrome selección IA", "resumir selección"],
      title: "Acciones rápidas sobre la selección",
      navTitle: "Acciones rápidas sobre la selección",
    },
    "auto-pip": {
      pageTitle: "Imagen en imagen automática al cambiar de pestaña | Ayuda de Lumno",
      pageDescription:
        "Si cambias de pestaña mientras se reproduce un vídeo, pasa a imagen en imagen y vuelve al regresar. Cuándo se activa, dónde no y cómo desactivarla.",
      keywords: ["imagen en imagen automática", "extensión Chrome imagen en imagen", "vídeo ventana flotante", "Arc imagen en imagen", "cambiar de pestaña vídeo"],
      title: "Imagen en imagen automática",
      navTitle: "Imagen en imagen automática",
    },
    "link-preview": {
      pageTitle: "Vista previa de enlaces con Mayús+clic | Ayuda de Lumno",
      pageDescription:
        "Haz clic en un enlace con Mayús pulsada para abrirlo en una ventana pequeña sobre la página. Ciérrala o pásala a una pestaña nueva o a una vista dividida.",
      keywords: ["vista previa de enlaces", "ver un enlace sin abrir pestaña", "Mayús clic enlace", "extensión Chrome vista previa de enlaces", "alternativa a Arc Peek"],
      title: "Vista previa de enlaces",
      navTitle: "Vista previa de enlaces",
    },
    "web-clip": {
      pageTitle: "Recorte web: parte de una página en una ventana flotante | Ayuda de Lumno",
      pageDescription:
        "El recorte web coloca una tabla, código o un gráfico en una ventana flotante que sigue visible al cambiar de pestaña. Cómo activarlo, usarlo y sus limitaciones.",
      keywords: ["recorte web", "Document Picture-in-Picture", "ventana flotante extensión Chrome", "fijar parte de una página", "imagen en imagen elemento"],
      title: "Recorte web",
      navTitle: "Recorte web",
    },
    "arc-command-bar": {
      pageTitle: "Arc ha cerrado: cómo pasarte a Dia, Chrome o Edge | Ayuda de Lumno",
      pageDescription:
        "Arc cerró el 22 de diciembre de 2026. Cómo exportar tus datos o importarlos en Dia, y seguir con una barra de comandos al estilo de Arc con Lumno.",
      keywords: ["cierre de Arc", "Arc deja de funcionar", "alternativa al navegador Arc", "exportar datos de Arc", "pasar de Arc a Chrome", "alternativa barra de comandos Arc", "atajos de Arc"],
      title: "Si vienes de Arc",
      navTitle: "Si vienes de Arc",
      faq: [
        {
          question: "¿Todavía puedo usar Arc?",
          answer: "No. Arc para Mac y Windows dejó de funcionar el 22 de diciembre de 2026 y ya no se puede iniciar sesión. Si Arc sigue instalado en tu ordenador, todavía puedes importar tus datos en Dia, o abrir Arc y exportar una lista de enlaces.",
        },
        {
          question: "Usaba Lumno en Arc. ¿Puedo conservar mis ajustes?",
          answer: "Si exportaste tus ajustes antes, impórtalos después de instalar Lumno en el nuevo navegador. Si tenías activada la sincronización WebDAV, conéctate al mismo servidor para recuperarlos. Los ajustes de Lumno ya no se pueden exportar desde Arc.",
        },
        {
          question: "¿Lumno tiene relación con Arc?",
          answer: "No. Lumno es un proyecto de código abierto independiente, inspirado en la barra de comandos de Arc, sin relación con Arc ni con The Browser Company.",
        },
      ],
    },
    "browser-compatibility": {
      pageTitle: "Navegadores compatibles: Chrome, Edge, Dia, Firefox | Ayuda de Lumno",
      pageDescription:
        "Lumno funciona por completo en Chrome, Edge, Brave, Arc, Vivaldi y otros Chromium. Sin nueva pestaña en Dia, con límites en Firefox y sin Safari ni móviles.",
      keywords: ["compatibilidad Lumno", "extensión Dia", "extensión Edge", "versión de Firefox", "extensión Chromium"],
      title: "Compatibilidad con navegadores",
      navTitle: "Compatibilidad con navegadores",
    },
    "security-open-source": {
      pageTitle: "Seguridad y código abierto: GPL-3.0 y permisos | Ayuda de Lumno",
      pageDescription:
        "Lumno es de código abierto con licencia GPL-3.0 en GitHub, con Manifest V3 y sin código remoto. Solo solicita los permisos del navegador que necesita.",
      keywords: ["Lumno código abierto", "seguridad Lumno", "permisos extensión Chrome", "Manifest V3"],
      title: "Seguridad y código abierto",
      navTitle: "Seguridad y código abierto",
    },
    "ratings-reviews": {
      pageTitle: "Valoraciones y prensa: Chrome Web Store y artículos | Ayuda de Lumno",
      pageDescription: "La valoración y las reseñas de Lumno en Chrome Web Store, su página de reseñas en Complementos de Firefox y los artículos que se han escrito sobre él.",
      keywords: ["reseñas Lumno", "valoración Lumno", "análisis extensión barra de comandos Chrome"],
      title: "Valoraciones y prensa",
      navTitle: "Valoraciones y prensa",
    },
  },
};

export default content;
