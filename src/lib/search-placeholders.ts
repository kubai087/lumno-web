import type { SupportedLocale } from "./locales";

/**
 * What the extension's empty search fields say (lumno-extension _locales):
 * the command bar (overlay_search_placeholder), with a scope picked
 * (search_scope_active_placeholder), and while the scope panel is open
 * (search_scope_panel_placeholder). The new tab page's own is the homepage
 * content's searchPlaceholder.
 */
export const SEARCH_PLACEHOLDERS: Record<SupportedLocale, { bar: string; scoped: string; panel: string }> = {
  "zh-CN": {
    bar: "搜索或输入网址，按 Tab 搜索已打开标签页",
    scoped: "搜索特定内容，复按 Tab 打开范围面板…",
    panel: "搜索特定站点内容…",
  },
  "zh-TW": {
    bar: "搜尋或輸入網址，按 Tab 搜尋已開啟分頁",
    scoped: "搜尋特定內容，再按 Tab 開啟範圍面板…",
    panel: "搜尋特定網站內容…",
  },
  en: {
    bar: "Search or type a URL, press Tab to search open tabs",
    scoped: "Search within this scope; press Tab again to open the scope panel…",
    panel: "Search specific site content…",
  },
  ja: {
    bar: "検索またはURLを入力、Tabで開いているタブを検索",
    scoped: "対象を絞って検索、もう一度 Tab で検索範囲パネルを開く…",
    panel: "特定のサイト内を検索…",
  },
  ko: {
    bar: "검색하거나 URL 입력, Tab을 눌러 열린 탭 검색",
    scoped: "이 범위에서 검색하거나 Tab을 다시 눌러 범위 패널 열기…",
    panel: "특정 사이트 콘텐츠 검색…",
  },
  de: {
    bar: "Suchen oder URL eingeben, Tab durchsucht offene Tabs",
    scoped: "In diesem Bereich suchen; erneut Tab öffnet die Bereichsauswahl…",
    panel: "Inhalte bestimmter Websites durchsuchen…",
  },
  fr: {
    bar: "Rechercher ou saisir une URL, Tab pour chercher dans les onglets ouverts",
    scoped: "Recherchez dans cette portée\u00A0; appuyez à nouveau sur Tab pour ouvrir le panneau des portées…",
    panel: "Rechercher dans un site précis…",
  },
  es: {
    bar: "Busca o escribe una URL; pulsa Tab para buscar en las pestañas abiertas",
    scoped: "Busca dentro de este ámbito; pulsa Tab otra vez para abrir el panel de ámbitos…",
    panel: "Busca contenido de un sitio concreto…",
  },
  "pt-BR": {
    bar: "Pesquise ou digite um URL; pressione Tab para pesquisar nas guias abertas",
    scoped: "Pesquise neste escopo; pressione Tab de novo para abrir o painel de escopos…",
    panel: "Pesquisar conteúdo de um site específico…",
  },
  ru: {
    bar: "Введите запрос или URL; Tab — поиск по открытым вкладкам",
    scoped: "Поиск в этой области; нажмите Tab еще раз, чтобы открыть панель областей…",
    panel: "Искать на определенном сайте…",
  },
};
