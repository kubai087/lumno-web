import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type AnimationEvent as ReactAnimationEvent,
  type CSSProperties,
} from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion, type Variants } from "motion/react";

import type { SupportedLocale } from "@/lib/locales";
import { HERO_DEMO_WORDS } from "./hero-demo-words";
import {
  LUMNO_SITE_SEARCH_ICON_ROOT,
  type LumnoBuiltinSiteSearchProvider,
} from "@/lib/lumno-search-providers";

import {
  BookmarkFocusDemo,
  type BookmarkFocusModel,
  type BookmarkFocusResult,
  type BookmarkFocusResultTheme,
} from "./onboarding-source/bookmark-focus-demo";
import {
  SiteSearchDemoSurface,
  type SiteSearchDemoModel,
  type SiteSearchScopeMenuModel,
} from "./onboarding-source/site-search-demo";
import { SettingsTabs } from "../extension-settings/SettingsKit";
import { DitherShader } from "./DitherShader";

import "./onboarding-source/search-input.css";
import "./onboarding-source/suggestions-view.css";
import "./hero-safari-demo.css";

const PANEL_ID = "_x_extension_onboarding_overlay_demo_2026_unique_";
const HOME_INTRO_RESULTS_EVENT = "lumno:hero-results-visible";
const HOME_INTRO_MOVE_MS = 960;
const HOME_INTRO_COMPLETION_FALLBACK_MS = HOME_INTRO_MOVE_MS + 240;
const HOME_INTRO_FALLBACK_MS = 3_600;
const HOME_INTRO_STABLE_FRAME_COUNT = 8;
// A visitor who asked to skip is waiting: a shorter layout check, and no holding on for a slow font.
const HOME_INTRO_SKIP_STABLE_FRAME_COUNT = 2;
const HOME_INTRO_SKIP_FONT_WAIT_MS = 200;
const HOME_INTRO_STABLE_FRAME_LIMIT = 120;
const HOME_INTRO_RECT_EPSILON = 0.5;
const HOME_INTRO_DESKTOP_SCALE_MAX = 1.32;
const HOME_INTRO_MOBILE_SCALE_MIN = 0.94;
const HOME_INTRO_MOBILE_SCALE_MAX = 1.02;
const CURSOR_PATH = "M8.5 6.5 L43.5 28.7 L29.3 33 L20.8 50 Z";
const HERO_INTRO_SEQUENCE = [
  { id: "browser-search", durationMs: 5_680 },
  { id: "site-search", durationMs: 7_200 },
  { id: "commands", durationMs: 10_280 },
] as const;
const COMMAND_BROWSER_PAGE_START_MS = 4_680;
const COMMAND_BROWSER_PAGE_HOLD_MS = 1_800;
/*
 * Search All's cursor: it appears as the query starts typing, follows it along
 * the field, then moves onto the first result, which highlights once it lands.
 * `syncMs` re-measures the targets after each layout change (the results
 * expanding, the cursor landing). The brisk clock is the intro's first
 * playthrough and must track the typing and results timings that
 * hero-safari-demo.css gives [data-intro-pace].
 */
type SearchResultCursorTiming = { delayMs: number; durationMs: number; syncMs: readonly number[] };
const SEARCH_RESULT_CURSOR_TIMING = {
  default: { delayMs: 1_120, durationMs: 2_600, syncMs: [600, 2_480, 3_780] },
  brisk: { delayMs: 560, durationMs: 1_560, syncMs: [300, 1_560, 2_240] },
} as const satisfies Record<string, SearchResultCursorTiming>;
const SEARCH_RESULT_HIGHLIGHT_LAG_MS = 120;
const CURSOR_TIP_OFFSET_X = 5;
const CURSOR_TIP_OFFSET_Y = 5;
const CHROME_STORE_FAVICON =
  "https://t2.gstatic.cn/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE%2CSIZE%2CURL&url=https%3A%2F%2Fchromewebstore.google.com%2F&size=32";
const GITHUB_FAVICON = "https://github.githubassets.com/favicons/favicon.svg";
const LUMNO_FAVICON = "/favicon.png";

type SceneDirection = "backward" | "forward";
type CursorMode = "search-result" | "site-search";

interface HomeIntroRect {
  bottom: number;
  height: number;
  left: number;
  right: number;
  top: number;
  width: number;
}

const toHomeIntroRect = (rect: DOMRect): HomeIntroRect => ({
  bottom: rect.bottom,
  height: rect.height,
  left: rect.left,
  right: rect.right,
  top: rect.top,
  width: rect.width,
});

const getHomeIntroRectDelta = (
  first: HomeIntroRect,
  second: HomeIntroRect,
) => Math.max(
  Math.abs(first.left - second.left),
  Math.abs(first.top - second.top),
  Math.abs(first.width - second.width),
  Math.abs(first.height - second.height),
);

const toDocumentHomeIntroRect = (
  rect: HomeIntroRect,
  scrollX: number,
  scrollY: number,
): HomeIntroRect => ({
  ...rect,
  bottom: rect.bottom + scrollY,
  left: rect.left + scrollX,
  right: rect.right + scrollX,
  top: rect.top + scrollY,
});

const HERO_SCENE_VARIANTS: Variants = {
  enter: (direction: SceneDirection) => ({
    opacity: 0,
    x: direction === "forward" ? 42 : -42,
    scale: 0.997,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction: SceneDirection) => ({
    opacity: 0,
    x: direction === "forward" ? -32 : 32,
    scale: 0.997,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

const COMMAND_PHASE_VARIANTS: Variants = {
  enter: {
    opacity: 0,
  },
  center: {
    opacity: 1,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

// Generated by the extension favicon theme builder after its light-mode accent
// normalization. Dark GitHub [36, 41, 46] becomes [156, 159, 161].
const GITHUB_THEME: BookmarkFocusResultTheme = {
  tint: "grey",
  activeMarkBg: "rgb(200, 201, 203)",
  activeMarkText: "#111827",
  buttonBg: "rgb(249, 249, 249)",
  buttonBorder: "rgb(211, 212, 213)",
  buttonText: "rgb(111, 115, 122)",
  highlightBg: "rgb(236, 236, 237)",
  keyBg: "rgb(245, 245, 246)",
  keyBorder: "rgb(208, 209, 211)",
  keyText: "#111827",
  tagBg: "rgb(229, 230, 231)",
  tagBorder: "rgb(194, 196, 197)",
  tagText: "#111827",
};

// Generated from the Lumno favicon's 16px sampled accent [90, 188, 254].
const LUMNO_THEME: BookmarkFocusResultTheme = {
  tint: "sky",
  activeMarkBg: "rgb(162, 206, 237)",
  activeMarkText: "#111827",
  buttonBg: "rgb(247, 251, 253)",
  buttonBorder: "rgb(184, 218, 241)",
  buttonText: "rgb(60, 121, 166)",
  highlightBg: "rgb(223, 238, 249)",
  keyBg: "rgb(241, 248, 252)",
  keyBorder: "rgb(178, 215, 240)",
  keyText: "#111827",
  tagBg: "rgb(219, 236, 248)",
  tagBorder: "rgb(158, 205, 236)",
  tagText: "#111827",
};

// chromewebstore.google.com inherits the extension's google.com brand accent
// [66, 133, 244].
const CHROME_THEME: BookmarkFocusResultTheme = {
  tint: "blue",
  activeMarkBg: "rgb(179, 202, 241)",
  activeMarkText: "#111827",
  buttonBg: "rgb(245, 248, 253)",
  buttonBorder: "rgb(194, 212, 243)",
  buttonText: "rgb(57, 112, 205)",
  highlightBg: "rgb(228, 237, 250)",
  keyBg: "rgb(238, 243, 252)",
  keyBorder: "rgb(188, 208, 242)",
  keyText: "#111827",
  tagBg: "rgb(211, 225, 247)",
  tagBorder: "rgb(163, 192, 238)",
  tagText: "#111827",
};

const DEFAULT_THEME: BookmarkFocusResultTheme = {
  tint: "blue",
  activeMarkBg: "rgb(178, 203, 240)",
  activeMarkText: "#111827",
  buttonBg: "rgb(245, 248, 253)",
  buttonBorder: "rgb(194, 212, 243)",
  buttonText: "rgb(52, 111, 210)",
  highlightBg: "rgb(228, 237, 250)",
  keyBg: "rgb(238, 243, 252)",
  keyBorder: "rgb(188, 208, 242)",
  keyText: "#111827",
  tagBg: "rgb(210, 224, 246)",
  tagBorder: "rgb(163, 191, 237)",
  tagText: "#111827",
};

interface DemoScene {
  followups?: Array<{
    id: string;
    query: string;
    results: BookmarkFocusResult[];
  }>;
  id: string;
  label: string;
  query: string;
  results: BookmarkFocusResult[];
}

interface LocaleDemoCopy {
  closeOtherTabsLabel: string;
  openLabel: string;
  removeHistoryLabel: string;
  scenes: DemoScene[];
  siteSearchDemo: SiteSearchDemoModel;
  scopeMenuCopy: ScopeMenuCopy;
  settingsLabel: string;
}

const GITHUB_SITE_SEARCH_THEME = {
  accentRgb: [156, 159, 161],
  buttonBg: [249, 249, 249],
  buttonBorder: [225, 226, 227],
  buttonText: [156, 159, 161],
  highlightBg: [241, 242, 242],
  highlightBorder: [217, 219, 219],
  keyBg: [245, 245, 246],
  keyBorder: [174, 176, 178],
  keyText: "#111827",
  markBg: [233, 234, 234],
  markText: "#111827",
};

interface ScopeMenuCopy {
  aiGroup: string;
  ariaLabel: string;
  bookmark: string;
  browserGroup: string;
  filterLabel: string;
  history: string;
  navigationLabel: string;
  openTabs: string;
  searchGroup: string;
  selectLabel: string;
  siteGroup: string;
  topSites: string;
}

function createScopeMenu(
  copy: ScopeMenuCopy,
  providers: LumnoBuiltinSiteSearchProvider[],
): SiteSearchScopeMenuModel {
  const providerItems = providers.map((provider) => ({
    active: provider.key === "gh",
    favicon: `${LUMNO_SITE_SEARCH_ICON_ROOT}/tile-${provider.key}.png`,
    iconClass:
      provider.category === "aiSearch" ||
      provider.action === "openAndSubmit" ||
      !provider.template.includes("{query}")
        ? "ri-search-ai-line"
        : "ri-global-line",
    id: `provider:${provider.key}`,
    label: provider.name,
    provider,
  }));
  const isAiProvider = (item: (typeof providerItems)[number]) =>
    item.provider.category === "aiSearch" ||
    item.provider.action === "openAndSubmit" ||
    !item.provider.template.includes("{query}");
  const isSearchEngine = (item: (typeof providerItems)[number]) =>
    item.provider.category === "searchEngine";

  return {
    ariaLabel: copy.ariaLabel,
    filterLabel: copy.filterLabel,
    groups: [
      {
        label: copy.searchGroup,
        items: providerItems.filter(isSearchEngine),
      },
      {
        label: copy.siteGroup,
        items: providerItems.filter(
          (item) => !isSearchEngine(item) && !isAiProvider(item),
        ),
      },
      {
        label: copy.aiGroup,
        items: providerItems.filter(isAiProvider),
      },
      {
        label: copy.browserGroup,
        items: [
          { iconClass: "ri-window-line", id: "openTabs", label: copy.openTabs },
          { iconClass: "ri-star-line", id: "local:topSite", label: copy.topSites },
          { iconClass: "ri-bookmark-3-line", id: "local:bookmark", label: copy.bookmark },
          { iconClass: "ri-history-line", id: "local:history", label: copy.history },
        ],
      },
    ],
    navigationLabel: copy.navigationLabel,
    selectLabel: copy.selectLabel,
  };
}

/** Languages with a demo of their own; the rest are translated from the English one (HERO_DEMO_WORDS). */
type WrittenLocale = Exclude<SupportedLocale, keyof typeof HERO_DEMO_WORDS>;

const SCENES_BY_LOCALE: Record<WrittenLocale, DemoScene[]> = {
  "zh-CN": [
    {
      id: "browser-search",
      label: "搜全部",
      query: "lumno",
      results: [
        {
          type: "topSite",
          title: "lumno-extension - 浏览器聚焦搜索",
          detail: "https://github.com/kubai087/lumno-extension",
          sourceTag: "已打开",
          sourceTagKind: "open-tab",
          favicon: GITHUB_FAVICON,
          actionTagLabel: "切换",
         
          visitButtonLabel: "切换",
          theme: GITHUB_THEME,
        },
        {
          type: "bookmark",
          title: "Lumno 功能与快捷键",
          detail: "书签 / 效率工具 / 浏览器",
          sourceTag: "书签",
          sourceTagKind: "bookmark",
          favicon: LUMNO_FAVICON,
          visitButtonLabel: "新开",
          theme: LUMNO_THEME,
        },
        {
          type: "history",
          title: "Lumno 近期更新",
          detail: "https://lumno.kubai.design/release/",
          sourceTag: "历史",
          favicon: LUMNO_FAVICON,
          visitButtonLabel: "新开",
          historyDeletable: true,
          theme: LUMNO_THEME,
        },
        {
          type: "topSite",
          title: "Lumno - Chrome 应用商店",
          detail: "https://chromewebstore.google.com/detail/lumno",
          sourceTag: "常用",
          favicon: CHROME_STORE_FAVICON,
          visitButtonLabel: "新开",
          theme: CHROME_THEME,
        },
        { type: "newtab", title: '搜索 "lumno"', visitButtonLabel: "搜索" },
      ],
    },
    {
      id: "site-search",
      label: "搜站内",
      query: "gh lumno extension",
      results: [
        {
          type: "inlineSiteSearch",
          title: "在 GitHub 中搜索",
          favicon: GITHUB_FAVICON,
          actionTagLabel: "在 GitHub 中搜索",
         
          visitButtonLabel: "搜索",
          theme: GITHUB_THEME,
        },
        {
          type: "newtab",
          title: '搜索 "gh lumno extension"',
          visitButtonLabel: "搜索",
        },
        {
          type: "googleSuggest",
          title: "lumno extension github",
          visitButtonLabel: "搜索",
        },
        {
          type: "googleSuggest",
          title: "lumno browser command bar",
          visitButtonLabel: "搜索",
        },
      ],
    },
    {
      id: "commands",
      label: "打指令",
      query: "/",
      followups: [
        {
          id: "browser-page-extensions",
          query: "扩展",
          results: [
            {
             
              actionTagLabel: "新开",
              browserPageIconClass: "ri-puzzle-fill",
              type: "browserPage",
              title: "打开 Google Chrome：chrome://extensions/",
              url: "chrome://extensions/",
              visitButtonLabel: "新开",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-history",
          query: "历史记录",
          results: [
            {
             
              actionTagLabel: "新开",
              browserPageIconClass: "ri-history-fill",
              type: "browserPage",
              title: "打开 Google Chrome：chrome://history",
              url: "chrome://history",
              visitButtonLabel: "新开",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-downloads",
          query: "下载记录",
          results: [
            {
             
              actionTagLabel: "新开",
              browserPageIconClass: "ri-download-fill",
              type: "browserPage",
              title: "打开 Google Chrome：chrome://downloads",
              url: "chrome://downloads",
              visitButtonLabel: "新开",
              theme: DEFAULT_THEME,
            },
          ],
        },
      ],
      results: [
        { type: "commandNewTab", commandText: "/new", title: "新建标签页", visitButtonHidden: true, theme: DEFAULT_THEME },
        { type: "commandSettings", commandText: "/settings", title: "打开设置", visitButtonHidden: true },
        { type: "commandOpenTabs", commandText: "/tabs", title: "仅搜索已打开的标签页", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandCopyUrl", commandText: "/copy", title: "复制当前页面链接", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandDocumentPip", commandText: "/clip", title: "开启网页剪裁", visitButtonHidden: true },
      ],
    },
  ],
  "zh-TW": [
    {
      id: "browser-search",
      label: "搜全部",
      query: "lumno",
      results: [
        { type: "topSite", title: "lumno-extension - 瀏覽器聚焦搜尋", detail: "https://github.com/kubai087/lumno-extension", sourceTag: "已開啟", sourceTagKind: "open-tab", favicon: GITHUB_FAVICON, actionTagLabel: "切換", visitButtonLabel: "切換", theme: GITHUB_THEME },
        { type: "bookmark", title: "Lumno 功能與快速鍵", detail: "書籤 / 效率工具 / 瀏覽器", sourceTag: "書籤", sourceTagKind: "bookmark", favicon: LUMNO_FAVICON, visitButtonLabel: "開啟", theme: LUMNO_THEME },
        { type: "history", title: "Lumno 近期更新", detail: "https://lumno.kubai.design/release/", sourceTag: "歷史", favicon: LUMNO_FAVICON, visitButtonLabel: "開啟", historyDeletable: true, theme: LUMNO_THEME },
        { type: "topSite", title: "Lumno - Chrome 線上應用程式商店", detail: "https://chromewebstore.google.com/detail/lumno", sourceTag: "常用", favicon: CHROME_STORE_FAVICON, visitButtonLabel: "開啟", theme: CHROME_THEME },
        { type: "newtab", title: '搜尋 "lumno"', visitButtonLabel: "搜尋" },
      ],
    },
    {
      id: "site-search",
      label: "搜站內",
      query: "gh lumno extension",
      results: [
        { type: "inlineSiteSearch", title: "在 GitHub 中搜尋", favicon: GITHUB_FAVICON, actionTagLabel: "在 GitHub 中搜尋", visitButtonLabel: "搜尋", theme: GITHUB_THEME },
        { type: "newtab", title: '搜尋 "gh lumno extension"', visitButtonLabel: "搜尋" },
        { type: "googleSuggest", title: "lumno extension github", visitButtonLabel: "搜尋" },
        { type: "googleSuggest", title: "lumno browser command bar", visitButtonLabel: "搜尋" },
      ],
    },
    {
      id: "commands",
      label: "下指令",
      query: "/",
      followups: [
        {
          id: "browser-page-extensions",
          query: "擴充功能",
          results: [
            {
             
              actionTagLabel: "新開",
              browserPageIconClass: "ri-puzzle-fill",
              type: "browserPage",
              title: "開啟 Google Chrome：chrome://extensions/",
              url: "chrome://extensions/",
              visitButtonLabel: "新開",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-history",
          query: "歷史紀錄",
          results: [
            {
             
              actionTagLabel: "新開",
              browserPageIconClass: "ri-history-fill",
              type: "browserPage",
              title: "開啟 Google Chrome：chrome://history",
              url: "chrome://history",
              visitButtonLabel: "新開",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-downloads",
          query: "下載紀錄",
          results: [
            {
             
              actionTagLabel: "新開",
              browserPageIconClass: "ri-download-fill",
              type: "browserPage",
              title: "開啟 Google Chrome：chrome://downloads",
              url: "chrome://downloads",
              visitButtonLabel: "新開",
              theme: DEFAULT_THEME,
            },
          ],
        },
      ],
      results: [
        { type: "commandNewTab", commandText: "/new", title: "新增分頁", visitButtonHidden: true, theme: DEFAULT_THEME },
        { type: "commandSettings", commandText: "/settings", title: "開啟設定", visitButtonHidden: true },
        { type: "commandOpenTabs", commandText: "/tabs", title: "僅搜尋已開啟的分頁", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandCopyUrl", commandText: "/copy", title: "複製目前頁面連結", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandDocumentPip", commandText: "/clip", title: "開啟網頁剪裁", visitButtonHidden: true },
      ],
    },
  ],
  en: [
    {
      id: "browser-search",
      label: "Search All",
      query: "lumno",
      results: [
        { type: "topSite", title: "lumno-extension - Browser focus search", detail: "https://github.com/kubai087/lumno-extension", sourceTag: "Opened", sourceTagKind: "open-tab", favicon: GITHUB_FAVICON, actionTagLabel: "Switch", visitButtonLabel: "Switch", theme: GITHUB_THEME },
        { type: "bookmark", title: "Lumno features and shortcuts", detail: "Bookmarks / Productivity / Browser", sourceTag: "Bookmark", sourceTagKind: "bookmark", favicon: LUMNO_FAVICON, visitButtonLabel: "New Tab", theme: LUMNO_THEME },
        { type: "history", title: "Lumno release notes", detail: "https://lumno.kubai.design/release/", sourceTag: "History", favicon: LUMNO_FAVICON, visitButtonLabel: "New Tab", historyDeletable: true, theme: LUMNO_THEME },
        { type: "topSite", title: "Lumno - Chrome Web Store", detail: "https://chromewebstore.google.com/detail/lumno", sourceTag: "Frequent", favicon: CHROME_STORE_FAVICON, visitButtonLabel: "New Tab", theme: CHROME_THEME },
        { type: "newtab", title: 'Search "lumno"', visitButtonLabel: "Search" },
      ],
    },
    {
      id: "site-search",
      label: "Search Sites",
      query: "gh lumno extension",
      results: [
        { type: "inlineSiteSearch", title: "Search in GitHub", favicon: GITHUB_FAVICON, actionTagLabel: "Search in GitHub", visitButtonLabel: "Search", theme: GITHUB_THEME },
        { type: "newtab", title: 'Search "gh lumno extension"', visitButtonLabel: "Search" },
        { type: "googleSuggest", title: "lumno extension github", visitButtonLabel: "Search" },
        { type: "googleSuggest", title: "lumno browser command bar", visitButtonLabel: "Search" },
      ],
    },
    {
      id: "commands",
      label: "Run Commands",
      query: "/",
      followups: [
        {
          id: "browser-page-extensions",
          query: "extensions",
          results: [
            {
             
              actionTagLabel: "New Tab",
              browserPageIconClass: "ri-puzzle-fill",
              type: "browserPage",
              title: "Open Google Chrome: chrome://extensions/",
              url: "chrome://extensions/",
              visitButtonLabel: "New Tab",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-history",
          query: "history",
          results: [
            {
             
              actionTagLabel: "New Tab",
              browserPageIconClass: "ri-history-fill",
              type: "browserPage",
              title: "Open Google Chrome: chrome://history",
              url: "chrome://history",
              visitButtonLabel: "New Tab",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-downloads",
          query: "downloads",
          results: [
            {
             
              actionTagLabel: "New Tab",
              browserPageIconClass: "ri-download-fill",
              type: "browserPage",
              title: "Open Google Chrome: chrome://downloads",
              url: "chrome://downloads",
              visitButtonLabel: "New Tab",
              theme: DEFAULT_THEME,
            },
          ],
        },
      ],
      results: [
        { type: "commandNewTab", commandText: "/new", title: "New Tab", visitButtonHidden: true, theme: DEFAULT_THEME },
        { type: "commandSettings", commandText: "/settings", title: "Open settings", visitButtonHidden: true },
        { type: "commandOpenTabs", commandText: "/tabs", title: "Search open tabs only", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandCopyUrl", commandText: "/copy", title: "Copy current page link", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandDocumentPip", commandText: "/clip", title: "Start Web Clip", visitButtonHidden: true },
      ],
    },
  ],
  ja: [
    {
      id: "browser-search",
      label: "まとめて検索",
      query: "lumno",
      results: [
        { type: "topSite", title: "lumno-extension - ブラウザのコマンドバー", detail: "https://github.com/kubai087/lumno-extension", sourceTag: "開いている", sourceTagKind: "open-tab", favicon: GITHUB_FAVICON, actionTagLabel: "切り替え", visitButtonLabel: "切り替え", theme: GITHUB_THEME },
        { type: "bookmark", title: "Lumno の機能とショートカット", detail: "ブックマーク / 効率化 / ブラウザ", sourceTag: "ブックマーク", sourceTagKind: "bookmark", favicon: LUMNO_FAVICON, visitButtonLabel: "新規", theme: LUMNO_THEME },
        { type: "history", title: "Lumno 更新履歴", detail: "https://lumno.kubai.design/ja/release/", sourceTag: "履歴", favicon: LUMNO_FAVICON, visitButtonLabel: "新規", historyDeletable: true, theme: LUMNO_THEME },
        { type: "topSite", title: "Lumno - Chrome ウェブストア", detail: "https://chromewebstore.google.com/detail/lumno", sourceTag: "よく使う", favicon: CHROME_STORE_FAVICON, visitButtonLabel: "新規", theme: CHROME_THEME },
        { type: "newtab", title: "「lumno」を検索", visitButtonLabel: "検索" },
      ],
    },
    {
      id: "site-search",
      label: "サイト内検索",
      query: "gh lumno extension",
      results: [
        { type: "inlineSiteSearch", title: "GitHub で検索", favicon: GITHUB_FAVICON, actionTagLabel: "GitHub で検索", visitButtonLabel: "検索", theme: GITHUB_THEME },
        { type: "newtab", title: "「gh lumno extension」を検索", visitButtonLabel: "検索" },
        { type: "googleSuggest", title: "lumno extension github", visitButtonLabel: "検索" },
        { type: "googleSuggest", title: "lumno browser command bar", visitButtonLabel: "検索" },
      ],
    },
    {
      id: "commands",
      label: "コマンド",
      query: "/",
      followups: [
        {
          id: "browser-page-extensions",
          query: "拡張機能",
          results: [
            {
             
              actionTagLabel: "新規",
              browserPageIconClass: "ri-puzzle-fill",
              type: "browserPage",
              title: "Google Chrome：chrome://extensions/ を開く",
              url: "chrome://extensions/",
              visitButtonLabel: "新規",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-history",
          query: "履歴",
          results: [
            {
             
              actionTagLabel: "新規",
              browserPageIconClass: "ri-history-fill",
              type: "browserPage",
              title: "Google Chrome：chrome://history を開く",
              url: "chrome://history",
              visitButtonLabel: "新規",
              theme: DEFAULT_THEME,
            },
          ],
        },
        {
          id: "browser-page-downloads",
          query: "ダウンロード",
          results: [
            {
             
              actionTagLabel: "新規",
              browserPageIconClass: "ri-download-fill",
              type: "browserPage",
              title: "Google Chrome：chrome://downloads を開く",
              url: "chrome://downloads",
              visitButtonLabel: "新規",
              theme: DEFAULT_THEME,
            },
          ],
        },
      ],
      results: [
        { type: "commandNewTab", commandText: "/new", title: "新しいタブを開く", visitButtonHidden: true, theme: DEFAULT_THEME },
        { type: "commandSettings", commandText: "/settings", title: "設定を開く", visitButtonHidden: true },
        { type: "commandOpenTabs", commandText: "/tabs", title: "開いているタブのみを検索", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandCopyUrl", commandText: "/copy", title: "現在のページのリンクをコピー", iconClass: "ri-search-line", visitButtonHidden: true },
        { type: "commandDocumentPip", commandText: "/clip", title: "Webクリップを開始", visitButtonHidden: true },
      ],
    },
  ],
};

const WRITTEN_COPY: Record<WrittenLocale, LocaleDemoCopy> = {
  "zh-CN": {
    closeOtherTabsLabel: "关闭其他标签页",
    openLabel: "新开",
    removeHistoryLabel: "移除该历史",
    scenes: SCENES_BY_LOCALE["zh-CN"],
    siteSearchDemo: {
      cases: [{
        actionLabel: "在 GitHub 中搜索",
        brandAccentRgb: [36, 41, 46],
        favicon: GITHUB_FAVICON,
        iconClass: "ri-github-fill",
        kind: "site",
        label: "站内搜索",
        modeLabel: "GitHub",
        prefixLabel: "GitHub",
        promptQuery: "lumno extension",
        promptWidth: "15ch",
        resultTitle: '在 GitHub 中搜索 "lumno extension"',
        theme: GITHUB_SITE_SEARCH_THEME,
        triggerQuery: "github",
      }],
      openLabel: "新开",
      settingsLabel: "设置",
      tabHintTemplate: "使用 {provider} 搜索",
    },
    scopeMenuCopy: {
      aiGroup: "AI 搜索",
      ariaLabel: "搜索范围",
      bookmark: "书签",
      browserGroup: "浏览器内容",
      filterLabel: "输入以筛选搜索范围",
      history: "历史记录",
      navigationLabel: "导航",
      openTabs: "搜索已打开标签页",
      searchGroup: "搜索引擎",
      selectLabel: "选择",
      siteGroup: "站内搜索",
      topSites: "常用网站",
    },
    settingsLabel: "设置",
  },
  "zh-TW": {
    closeOtherTabsLabel: "關閉其他分頁",
    openLabel: "開啟",
    removeHistoryLabel: "移除此歷史紀錄",
    scenes: SCENES_BY_LOCALE["zh-TW"],
    siteSearchDemo: {
      cases: [{
        actionLabel: "在 GitHub 中搜尋",
        brandAccentRgb: [36, 41, 46],
        favicon: GITHUB_FAVICON,
        iconClass: "ri-github-fill",
        kind: "site",
        label: "站內搜尋",
        modeLabel: "GitHub",
        prefixLabel: "GitHub",
        promptQuery: "lumno extension",
        promptWidth: "15ch",
        resultTitle: "在 GitHub 中搜尋「lumno extension」",
        theme: GITHUB_SITE_SEARCH_THEME,
        triggerQuery: "github",
      }],
      openLabel: "開啟",
      settingsLabel: "設定",
      tabHintTemplate: "使用 {provider} 搜尋",
    },
    scopeMenuCopy: {
      aiGroup: "AI 搜尋",
      ariaLabel: "搜尋範圍",
      bookmark: "書籤",
      browserGroup: "瀏覽器內容",
      filterLabel: "輸入以篩選搜尋範圍",
      history: "瀏覽紀錄",
      navigationLabel: "導覽",
      openTabs: "搜尋已開啟分頁",
      searchGroup: "搜尋引擎",
      selectLabel: "選擇",
      siteGroup: "站內搜尋",
      topSites: "常用網站",
    },
    settingsLabel: "設定",
  },
  en: {
    closeOtherTabsLabel: "Close other tabs",
    openLabel: "Open",
    removeHistoryLabel: "Remove from history",
    scenes: SCENES_BY_LOCALE.en,
    siteSearchDemo: {
      cases: [{
        actionLabel: "Search in GitHub",
        brandAccentRgb: [36, 41, 46],
        favicon: GITHUB_FAVICON,
        iconClass: "ri-github-fill",
        kind: "site",
        label: "Site search",
        modeLabel: "GitHub",
        prefixLabel: "GitHub",
        promptQuery: "lumno extension",
        promptWidth: "15ch",
        resultTitle: 'Search in GitHub "lumno extension"',
        theme: GITHUB_SITE_SEARCH_THEME,
        triggerQuery: "github",
      }],
      openLabel: "Open",
      settingsLabel: "Settings",
      tabHintTemplate: "Search with {provider}",
    },
    scopeMenuCopy: {
      aiGroup: "AI search",
      ariaLabel: "Search scope",
      bookmark: "Bookmarks",
      browserGroup: "Browser content",
      filterLabel: "Type to filter search scopes",
      history: "History",
      navigationLabel: "Navigate",
      openTabs: "Search open tabs",
      searchGroup: "Search engines",
      selectLabel: "Select",
      siteGroup: "Site search",
      topSites: "Top sites",
    },
    settingsLabel: "Settings",
  },
  ja: {
    closeOtherTabsLabel: "他のタブを閉じる",
    openLabel: "開く",
    removeHistoryLabel: "履歴から削除",
    scenes: SCENES_BY_LOCALE.ja,
    siteSearchDemo: {
      cases: [{
        actionLabel: "GitHub で検索",
        brandAccentRgb: [36, 41, 46],
        favicon: GITHUB_FAVICON,
        iconClass: "ri-github-fill",
        kind: "site",
        label: "サイト内検索",
        modeLabel: "GitHub",
        prefixLabel: "GitHub",
        promptQuery: "lumno extension",
        promptWidth: "15ch",
        resultTitle: "GitHub で「lumno extension」を検索",
        theme: GITHUB_SITE_SEARCH_THEME,
        triggerQuery: "github",
      }],
      openLabel: "開く",
      settingsLabel: "設定",
      tabHintTemplate: "{provider} で検索",
    },
    scopeMenuCopy: {
      aiGroup: "AI検索",
      ariaLabel: "検索範囲",
      bookmark: "ブックマーク",
      browserGroup: "ブラウザ内検索",
      filterLabel: "入力して検索範囲を絞り込み",
      history: "履歴",
      navigationLabel: "移動",
      openTabs: "開いているタブを検索",
      searchGroup: "検索エンジン",
      selectLabel: "切替",
      siteGroup: "サイト内検索",
      topSites: "よくアクセスするサイト",
    },
    settingsLabel: "設定",
  },
};

/** A copy of `value` with every string found in `words` translated. */
function translateDemo<T>(value: T, words: Record<string, string>): T {
  if (typeof value === "string") return (words[value] ?? value) as T;
  if (Array.isArray(value)) return value.map((item) => translateDemo(item, words)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateDemo(item, words)])) as T;
  }
  return value;
}

const getDemoCopy = (locale: SupportedLocale): LocaleDemoCopy =>
  locale in HERO_DEMO_WORDS
    ? translateDemo(WRITTEN_COPY.en, HERO_DEMO_WORDS[locale as keyof typeof HERO_DEMO_WORDS])
    : WRITTEN_COPY[locale as WrittenLocale];

/** The page's own controls around the drawing (scene tabs, skip hint) follow the page language. */
type SceneId = (typeof HERO_INTRO_SEQUENCE)[number]["id"];
const SITE_COPY: Record<SupportedLocale, { scenePickerLabel: string; skipIntroLabel: string; scenes: Record<SceneId, string> }> = {
  "zh-CN": { scenePickerLabel: "搜索演示场景", skipIntroLabel: "点击任意处跳过", scenes: { "browser-search": "搜全部", "site-search": "搜站内", commands: "打指令" } },
  "zh-TW": { scenePickerLabel: "搜尋示範場景", skipIntroLabel: "點按任意處略過", scenes: { "browser-search": "搜全部", "site-search": "搜站內", commands: "下指令" } },
  en: { scenePickerLabel: "Search demo scenes", skipIntroLabel: "Click anywhere to skip", scenes: { "browser-search": "Search All", "site-search": "Search Sites", commands: "Run Commands" } },
  ja: { scenePickerLabel: "検索デモの場面", skipIntroLabel: "クリックでスキップ", scenes: { "browser-search": "まとめて検索", "site-search": "サイト内検索", commands: "コマンド" } },
  ko: { scenePickerLabel: "검색 데모 장면", skipIntroLabel: "클릭해서 건너뛰기", scenes: { "browser-search": "전체 검색", "site-search": "사이트 검색", commands: "명령어" } },
  de: { scenePickerLabel: "Such-Demos", skipIntroLabel: "Zum Überspringen klicken", scenes: { "browser-search": "Alles suchen", "site-search": "Seitensuche", commands: "Befehle" } },
  fr: { scenePickerLabel: "Scènes de la démo", skipIntroLabel: "Cliquez pour passer", scenes: { "browser-search": "Tout chercher", "site-search": "Sur un site", commands: "Commandes" } },
  es: { scenePickerLabel: "Escenas de la demo", skipIntroLabel: "Haz clic para saltar", scenes: { "browser-search": "Buscar todo", "site-search": "En sitios", commands: "Comandos" } },
  "pt-BR": { scenePickerLabel: "Cenas da demonstração", skipIntroLabel: "Clique para pular", scenes: { "browser-search": "Buscar tudo", "site-search": "Em sites", commands: "Comandos" } },
  ru: { scenePickerLabel: "Сцены демонстрации", skipIntroLabel: "Нажмите, чтобы пропустить", scenes: { "browser-search": "Везде", "site-search": "По сайтам", commands: "Команды" } },
};

interface HeroSafariDemoProps {
  ariaLabel: string;
  builtinSiteSearchProviders: LumnoBuiltinSiteSearchProvider[];
  locale: SupportedLocale;
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);

    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

function DemoCursor() {
  return (
    <span aria-hidden="true" className="demo-cursor">
      <svg
        aria-hidden="true"
        className="figma-cursor"
        focusable="false"
        viewBox="0 0 48 58"
      >
        <path
          className="figma-cursor__outline"
          d={CURSOR_PATH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="figma-cursor__fill"
          d={CURSOR_PATH}
          fill="#303030"
          stroke="#303030"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </span>
  );
}

function DemoCursorLayer({ mode, timing }: { mode: CursorMode; timing: SearchResultCursorTiming }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const stage = layer?.parentElement;
    if (!layer || !stage) {
      return undefined;
    }

    let animationFrame = 0;
    const setCursorPoint = (
      name: string,
      target: Element | null,
      horizontalRatio: number,
      verticalRatio: number,
    ) => {
      if (!target) {
        return;
      }

      const stageRect = stage.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const stageScaleX = stageRect.width / Math.max(stage.offsetWidth, 1);
      const stageScaleY = stageRect.height / Math.max(stage.offsetHeight, 1);
      const renderedLeft = targetRect.left - stageRect.left
        + targetRect.width * horizontalRatio;
      const renderedTop = targetRect.top - stageRect.top
        + targetRect.height * verticalRatio;
      const left = renderedLeft / Math.max(stageScaleX, Number.EPSILON)
        - CURSOR_TIP_OFFSET_X;
      const top = renderedTop / Math.max(stageScaleY, Number.EPSILON)
        - CURSOR_TIP_OFFSET_Y;

      stage.style.setProperty(`--${name}-cursor-left`, `${left.toFixed(2)}px`);
      stage.style.setProperty(`--${name}-cursor-top`, `${top.toFixed(2)}px`);
    };
    const syncCursorTargets = () => {
      if (mode === "search-result") {
        // Starts at the query's bottom-left corner, follows the typing to
        // its bottom-right corner, then moves to the first result. Measured,
        // so it tracks the panel's placement at any card size.
        const queryText = stage.querySelector(".lumno-overlay-query-text");
        setCursorPoint("search-result-input", queryText, 0, 1);
        // The characters reveal by widening from zero, so the typed width is
        // the sum of their natural (scroll) widths. Those are in the panel's
        // own pixels; the panel is scaled inside the stage, so convert them to
        // the cursor layer's (unscaled stage) pixels.
        if (queryText instanceof HTMLElement && queryText.offsetHeight > 0) {
          const typedWidth = [...queryText.querySelectorAll<HTMLElement>(".onboarding-typing-char")]
            .reduce((width, char) => width + char.scrollWidth, 0);
          const stageScale = stage.getBoundingClientRect().width / Math.max(stage.offsetWidth, 1);
          const textScale = queryText.getBoundingClientRect().height / queryText.offsetHeight;
          const travel = typedWidth * textScale / Math.max(stageScale, Number.EPSILON);
          if (travel > 0) layer.style.setProperty("--search-result-input-cursor-travel", `${travel.toFixed(2)}px`);
        }
        setCursorPoint(
          "search-result",
          stage.querySelector('.lumno-overlay-result[data-demo-index="0"]'),
          0.7,
          0.5,
        );
        return;
      }

      setCursorPoint(
        "site-search-tag",
        stage.querySelector('[data-demo-cursor-target="site-search-tag"]'),
        0.5,
        0.5,
      );
      setCursorPoint(
        "site-search-menu",
        stage.querySelector('[data-demo-cursor-target="site-search-menu"]'),
        0.3,
        0.3,
      );
    };
    const scheduleCursorSync = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(syncCursorTargets);
    };

    scheduleCursorSync();
    const syncDelays = mode === "search-result"
      ? timing.syncMs
      : [2_800, 4_800, 6_350];
    const timeoutIds = syncDelays.map((delay) => window.setTimeout(
      scheduleCursorSync,
      delay,
    ));
    document.addEventListener("lumno:home-intro-complete", scheduleCursorSync);
    window.addEventListener("resize", scheduleCursorSync, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
      document.removeEventListener("lumno:home-intro-complete", scheduleCursorSync);
      window.removeEventListener("resize", scheduleCursorSync);
    };
  }, [mode, timing]);

  return (
    <div
      className="cursor-layer"
      data-cursor-mode={mode}
      ref={layerRef}
      style={{
        "--search-result-cursor-delay": `${timing.delayMs}ms`,
        "--search-result-cursor-duration": `${timing.durationMs}ms`,
      } as CSSProperties}
    >
      <DemoCursor />
    </div>
  );
}

function CommandSceneDemo({
  followups,
  model,
}: {
  followups: NonNullable<DemoScene["followups"]>;
  model: BookmarkFocusModel;
}) {
  const [phaseIndex, setPhaseIndex] = useState(model.reducedMotion ? 1 : 0);

  useEffect(() => {
    if (model.reducedMotion) {
      setPhaseIndex(1);
      return undefined;
    }

    setPhaseIndex(0);
    const timeoutIds = followups.map((_, index) => window.setTimeout(() => {
      setPhaseIndex(index + 1);
    }, COMMAND_BROWSER_PAGE_START_MS + index * COMMAND_BROWSER_PAGE_HOLD_MS));

    return () => timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
  }, [followups.length, model.reducedMotion, model.sceneId]);

  const followup = phaseIndex > 0 ? followups[phaseIndex - 1] : undefined;
  const activeModel: BookmarkFocusModel = followup
    ? {
        ...model,
        presentation: "complete",
        query: followup.query,
        results: followup.results,
        sceneId: `${model.sceneId}-${followup.id}`,
      }
    : model;
  const phaseId = followup?.id || "slash-commands";

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        animate="center"
        className="bookmark-focus-demo-phase"
        data-command-demo-phase={phaseId}
        exit={model.reducedMotion ? undefined : "exit"}
        initial={model.reducedMotion ? false : "enter"}
        key={phaseId}
        variants={model.reducedMotion ? undefined : COMMAND_PHASE_VARIANTS}
      >
        <BookmarkFocusDemo model={activeModel} />
      </motion.div>
    </AnimatePresence>
  );
}

export function HeroSafariDemo({
  ariaLabel,
  builtinSiteSearchProviders,
  locale,
}: HeroSafariDemoProps) {
  const reducedMotion = usePrefersReducedMotion();
  const copy = useMemo(() => getDemoCopy(locale), [locale]);
  const siteCopy = SITE_COPY[locale];
  const [introState, setIntroState] = useState<"pending" | "revealing" | "complete">(
    "pending",
  );
  const initialSceneIndex = Math.max(
    0,
    copy.scenes.findIndex((item) => item.id === "browser-search"),
  );
  const [sceneIndex, setSceneIndex] = useState(initialSceneIndex);
  const [sceneDirection, setSceneDirection] = useState<SceneDirection>("forward");
  const [replayKey, setReplayKey] = useState(0);
  // The intro's first Search All playthrough runs on a brisker clock (data-intro-pace).
  const [introPaced, setIntroPaced] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayTimerRef = useRef<number | null>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const introMaskAnimationRef = useRef<Animation | null>(null);
  const introContentAnimationRef = useRef<Animation | null>(null);
  const introRadiusAnimationRef = useRef<Animation | null>(null);
  const introCompletionTimerRef = useRef<number | null>(null);
  const introFallbackTimerRef = useRef<number | null>(null);
  const introLayoutFrameRef = useRef<number | null>(null);
  const introResizeObserverRef = useRef<ResizeObserver | null>(null);
  const introTargetRectRef = useRef<HomeIntroRect | null>(null);
  const introRevealRequestedRef = useRef(false);
  const introSkipRequestedRef = useRef(false);
  const introScrollSkipRequestedRef = useRef(false);
  const introResultsSignaledRef = useRef(false);
  const sceneIndexRef = useRef(initialSceneIndex);
  const userHasSelectedSceneRef = useRef(false);
  const scene = copy.scenes[sceneIndex] || copy.scenes[0];

  const showScene = useCallback(
    (
      nextSceneIndex: number,
      direction?: SceneDirection,
    ) => {
      const resolvedDirection =
        direction ||
        (nextSceneIndex < sceneIndexRef.current ? "backward" : "forward");

      sceneIndexRef.current = nextSceneIndex;
      setSceneDirection(resolvedDirection);
      setSceneIndex(nextSceneIndex);
      setReplayKey((currentKey) => currentKey + 1);
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;

    if (autoPlayTimerRef.current !== null) {
      window.clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }

    if (userHasSelectedSceneRef.current) {
      setIsAutoPlaying(false);
      return () => {
        cancelled = true;
      };
    }

    const finalSceneIndex = Math.max(
      0,
      copy.scenes.findIndex((item) => item.id === "browser-search"),
    );

    if (reducedMotion) {
      setIsAutoPlaying(false);
      showScene(finalSceneIndex, "forward");
      return () => {
        cancelled = true;
      };
    }

    setIsAutoPlaying(true);

    const playStep = (sequenceIndex: number) => {
      if (cancelled) {
        return;
      }

      const step = HERO_INTRO_SEQUENCE[sequenceIndex];
      if (!step) {
        setIsAutoPlaying(false);
        autoPlayTimerRef.current = null;
        return;
      }

      const nextSceneIndex = copy.scenes.findIndex(
        (item) => item.id === step.id,
      );
      if (nextSceneIndex < 0) {
        playStep(sequenceIndex + 1);
        return;
      }

      showScene(nextSceneIndex, "forward");
      autoPlayTimerRef.current = window.setTimeout(() => {
        playStep(sequenceIndex + 1);
      }, step.durationMs);
    };

    playStep(0);

    return () => {
      cancelled = true;
      if (autoPlayTimerRef.current !== null) {
        window.clearTimeout(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
    };
  }, [copy.scenes, locale, reducedMotion, showScene]);

  const handleSceneSelect = (nextSceneIndex: number) => {
    userHasSelectedSceneRef.current = true;
    setIntroPaced(false);
    if (autoPlayTimerRef.current !== null) {
      window.clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
    setIsAutoPlaying(false);
    showScene(nextSceneIndex);
  };

  useEffect(() => {
    if (introState !== "complete") {
      return undefined;
    }

    const demo = demoRef.current;
    const visual = visualRef.current;
    if (!demo || !visual) {
      return undefined;
    }

    // The settled frame keeps the geometry the intro measured. When the layout
    // changes afterwards (a resized window, a rotated phone, devtools' device
    // toolbar) the screen would keep its old size inside the new frame and
    // push the panels out of view, so refit the crop to the frame itself.
    const observer = new ResizeObserver(() => {
      if (!visual.style.getPropertyValue("--hero-intro-target-width")) {
        return; // Never measured: the CSS already falls back to the frame.
      }
      const { width, height } = demo.getBoundingClientRect();
      const target = introTargetRectRef.current;
      if (!width || !height || (target && Math.abs(target.width - width) < 1 && Math.abs(target.height - height) < 1)) {
        return;
      }
      introTargetRectRef.current = { bottom: height, height, left: 0, right: width, top: 0, width };
      const size = (value: number) => `${value.toFixed(2)}px`;
      visual.style.setProperty("--hero-intro-target-top", "0px");
      visual.style.setProperty("--hero-intro-target-left", "0px");
      visual.style.setProperty("--hero-intro-target-right", "0px");
      visual.style.setProperty("--hero-intro-target-bottom", "0px");
      visual.style.setProperty("--hero-intro-target-width", size(width));
      visual.style.setProperty("--hero-intro-target-height", size(height));
      visual.style.setProperty("--hero-intro-source-width", size(width));
      visual.style.setProperty("--hero-intro-source-height", size(height));
      visual.style.setProperty("--hero-intro-art-width", size(width));
      visual.style.removeProperty("--hero-intro-art-height");
      visual.style.removeProperty("--hero-intro-art-top");
    });
    observer.observe(demo);

    return () => observer.disconnect();
  }, [introState]);

  useLayoutEffect(() => {
    const previousIntroState = document.body.dataset.homeIntro;
    document.body.dataset.homeIntro = introState;
    if (introState === "complete" && previousIntroState !== "complete") {
      document.dispatchEvent(new CustomEvent("lumno:home-intro-complete"));
    }
  }, [introState]);

  const clearHomeIntroLayoutWatch = useCallback(() => {
    if (introLayoutFrameRef.current !== null) {
      window.cancelAnimationFrame(introLayoutFrameRef.current);
      introLayoutFrameRef.current = null;
    }
    introResizeObserverRef.current?.disconnect();
    introResizeObserverRef.current = null;
  }, []);

  const completeHomeIntro = useCallback(() => {
    clearHomeIntroLayoutWatch();
    if (introCompletionTimerRef.current !== null) {
      window.clearTimeout(introCompletionTimerRef.current);
      introCompletionTimerRef.current = null;
    }
    if (introFallbackTimerRef.current !== null) {
      window.clearTimeout(introFallbackTimerRef.current);
      introFallbackTimerRef.current = null;
    }
    setIntroState("complete");
  }, [clearHomeIntroLayoutWatch]);

  const syncHomeIntroTargetGeometry = useCallback(
    ({ preserveDocumentPosition = false }: { preserveDocumentPosition?: boolean } = {}) => {
      // These custom properties become the static background crop once the intro
      // is complete. Never replace that snapshot with an offscreen scroll
      // position, or the dither layer is translated out of its clipping frame.
      if (document.body.dataset.homeIntro === "complete") {
        return null;
      }

      const demo = demoRef.current;
      const visual = visualRef.current;
      const slot = demo?.closest(".hero-demo-slot");
      if (!demo || !visual || !slot) {
        return null;
      }

      const sourceWidth = window.innerWidth;
      const sourceHeight = window.innerHeight;
      const sourceRect: HomeIntroRect = {
        bottom: sourceHeight,
        height: sourceHeight,
        left: 0,
        right: sourceWidth,
        top: 0,
        width: sourceWidth,
      };
      const viewportTargetRect = toHomeIntroRect(slot.getBoundingClientRect());
      const targetRect = preserveDocumentPosition
        ? toDocumentHomeIntroRect(viewportTargetRect, window.scrollX, window.scrollY)
        : viewportTargetRect;
      if (
        !sourceRect.width
        || !sourceRect.height
        || !targetRect.width
        || !targetRect.height
      ) {
        return null;
      }

      const previousTargetRect = introTargetRectRef.current;
      const targetChanged = previousTargetRect
        ? getHomeIntroRectDelta(previousTargetRect, targetRect) > HOME_INTRO_RECT_EPSILON
        : false;
      introTargetRectRef.current = targetRect;

      visual.style.setProperty("--hero-intro-target-top", `${targetRect.top.toFixed(2)}px`);
      visual.style.setProperty(
        "--hero-intro-target-right",
        `${Math.max(0, sourceRect.right - targetRect.right).toFixed(2)}px`,
      );
      visual.style.setProperty(
        "--hero-intro-target-bottom",
        `${Math.max(0, sourceRect.bottom - targetRect.bottom).toFixed(2)}px`,
      );
      visual.style.setProperty("--hero-intro-target-left", `${targetRect.left.toFixed(2)}px`);
      visual.style.setProperty("--hero-intro-target-width", `${targetRect.width.toFixed(2)}px`);
      visual.style.setProperty("--hero-intro-target-height", `${targetRect.height.toFixed(2)}px`);
      visual.style.setProperty("--hero-intro-source-width", `${sourceRect.width.toFixed(2)}px`);
      visual.style.setProperty("--hero-intro-source-height", `${sourceRect.height.toFixed(2)}px`);
      // The settled card shows this crop of the viewport-sized artwork. A card
      // that reaches below the fold (a taller hero headline, a short window)
      // would run past a viewport-sized image and leave a bare strip, so the
      // artwork always extends to the card's far edges. The extra part stays
      // clipped during the intro, and the size never changes at the handoff.
      visual.style.setProperty(
        "--hero-intro-art-width",
        `${Math.max(sourceRect.width, targetRect.right).toFixed(2)}px`,
      );
      visual.style.setProperty("--hero-intro-art-top", "0px");
      visual.style.setProperty(
        "--hero-intro-art-height",
        `${Math.max(sourceRect.height, targetRect.bottom).toFixed(2)}px`,
      );
      visual.style.setProperty(
        "--hero-intro-mask-scale-x",
        (sourceRect.width / targetRect.width).toFixed(6),
      );
      visual.style.setProperty(
        "--hero-intro-mask-scale-y",
        (sourceRect.height / targetRect.height).toFixed(6),
      );
      visual.style.setProperty(
        "--hero-intro-content-scale-x",
        (targetRect.width / sourceRect.width).toFixed(6),
      );
      visual.style.setProperty(
        "--hero-intro-content-scale-y",
        (targetRect.height / sourceRect.height).toFixed(6),
      );

      return { demo, sourceRect, targetChanged, targetRect, visual };
    },
    [],
  );

  const completeHomeIntroForScroll = useCallback(() => {
    if (introScrollSkipRequestedRef.current) {
      return;
    }

    introScrollSkipRequestedRef.current = true;
    // The intro mask is positioned with viewport-relative geometry while it is
    // active. Once it returns to the document flow, preserve the Hero's
    // document position instead of freezing an offscreen viewport rect.
    syncHomeIntroTargetGeometry({ preserveDocumentPosition: true });
    completeHomeIntro();
  }, [completeHomeIntro, syncHomeIntroTargetGeometry]);

  const reconcileHomeIntroEnd = useCallback(() => {
    if (document.body.dataset.homeIntro !== "revealing") {
      return;
    }

    const geometry = syncHomeIntroTargetGeometry();
    if (!geometry) {
      completeHomeIntro();
      return;
    }

    if (geometry.targetChanged) {
      if (introCompletionTimerRef.current !== null) {
        window.clearTimeout(introCompletionTimerRef.current);
      }
      introCompletionTimerRef.current = window.setTimeout(
        reconcileHomeIntroEnd,
        HOME_INTRO_COMPLETION_FALLBACK_MS,
      );
      return;
    }

    completeHomeIntro();
  }, [completeHomeIntro, syncHomeIntroTargetGeometry]);

  const revealHomeIntro = useCallback(() => {
    if (
      document.body.dataset.homeIntro !== "pending"
      || introRevealRequestedRef.current
    ) {
      return;
    }
    introRevealRequestedRef.current = true;
    if (introFallbackTimerRef.current !== null) {
      window.clearTimeout(introFallbackTimerRef.current);
      introFallbackTimerRef.current = null;
    }

    const beginWhenLayoutIsStable = async () => {
      // Only fonts can move the card: nothing above it loads images. Waiting
      // for the window load event instead held the finished demo on screen
      // for seconds on slow connections, behind images further down the page
      // and third-party scripts. The stable-frame sampling below still guards
      // the target rect.
      const skipped = introSkipRequestedRef.current;
      await (skipped
        ? Promise.race([
            document.fonts?.ready,
            new Promise((resolve) => window.setTimeout(resolve, HOME_INTRO_SKIP_FONT_WAIT_MS)),
          ])
        : document.fonts?.ready);
      const requiredStableFrames = skipped
        ? HOME_INTRO_SKIP_STABLE_FRAME_COUNT
        : HOME_INTRO_STABLE_FRAME_COUNT;
      if (document.body.dataset.homeIntro !== "pending") {
        return;
      }

      const slot = demoRef.current?.closest(".hero-demo-slot");
      if (!slot) {
        completeHomeIntro();
        return;
      }

      let frameCount = 0;
      let stableFrameCount = 0;
      let previousRect: HomeIntroRect | null = null;
      introResizeObserverRef.current = new ResizeObserver(() => {
        stableFrameCount = 0;
      });
      introResizeObserverRef.current.observe(slot);

      const sampleTargetRect = () => {
        if (document.body.dataset.homeIntro !== "pending") {
          clearHomeIntroLayoutWatch();
          return;
        }

        const currentRect = toHomeIntroRect(slot.getBoundingClientRect());
        if (!currentRect.width || !currentRect.height) {
          stableFrameCount = 0;
        } else if (
          previousRect
          && getHomeIntroRectDelta(previousRect, currentRect) <= HOME_INTRO_RECT_EPSILON
        ) {
          stableFrameCount += 1;
        } else {
          stableFrameCount = 0;
        }
        previousRect = currentRect;
        frameCount += 1;

        if (
          stableFrameCount < requiredStableFrames
          && frameCount < HOME_INTRO_STABLE_FRAME_LIMIT
        ) {
          introLayoutFrameRef.current = window.requestAnimationFrame(sampleTargetRect);
          return;
        }

        clearHomeIntroLayoutWatch();
        if (!syncHomeIntroTargetGeometry()) {
          completeHomeIntro();
          return;
        }
        setIntroState("revealing");
        introCompletionTimerRef.current = window.setTimeout(
          reconcileHomeIntroEnd,
          HOME_INTRO_COMPLETION_FALLBACK_MS,
        );
      };

      introLayoutFrameRef.current = window.requestAnimationFrame(sampleTargetRect);
    };

    void beginWhenLayoutIsStable();
  }, [
    clearHomeIntroLayoutWatch,
    completeHomeIntro,
    reconcileHomeIntroEnd,
    syncHomeIntroTargetGeometry,
  ]);

  useLayoutEffect(() => {
    if (introState !== "revealing") {
      return undefined;
    }

    const geometry = syncHomeIntroTargetGeometry();
    const content = visualRef.current?.querySelector(".hero-safari-mask-content");
    if (!geometry || !(content instanceof HTMLElement)) {
      completeHomeIntro();
      return undefined;
    }

    const { sourceRect, targetRect, visual } = geometry;
    const startScaleX = sourceRect.width / targetRect.width;
    const startScaleY = sourceRect.height / targetRect.height;
    const frameCount = 60;
    const maskKeyframes: Keyframe[] = [];
    const contentKeyframes: Keyframe[] = [];

    for (let frame = 0; frame <= frameCount; frame += 1) {
      const progress = frame / frameCount;
      const scaleX = startScaleX + (1 - startScaleX) * progress;
      const scaleY = startScaleY + (1 - startScaleY) * progress;
      const maskTranslateX = -targetRect.left * (1 - progress);
      const maskTranslateY = -targetRect.top * (1 - progress);
      const contentTranslateX = -(targetRect.left * progress) / scaleX;
      const contentTranslateY = -(targetRect.top * progress) / scaleY;

      maskKeyframes.push({
        offset: progress,
        transform: `translate3d(${maskTranslateX.toFixed(3)}px, ${maskTranslateY.toFixed(3)}px, 0) scale(${scaleX.toFixed(6)}, ${scaleY.toFixed(6)})`,
      });
      contentKeyframes.push({
        offset: progress,
        transform: `translate3d(${contentTranslateX.toFixed(3)}px, ${contentTranslateY.toFixed(3)}px, 0) scale(${(1 / scaleX).toFixed(6)}, ${(1 / scaleY).toFixed(6)})`,
      });
    }

    const timing: KeyframeAnimationOptions = {
      duration: HOME_INTRO_MOVE_MS,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both",
    };
    const maskAnimation = visual.animate(maskKeyframes, timing);
    const contentAnimation = content.animate(contentKeyframes, timing);
    // Settles on the homepage panel radius (--home-radius-xl), like every card below it.
    const settledRadius =
      getComputedStyle(visual).getPropertyValue("--home-radius-xl").trim() || "28px";
    const radiusAnimation = visual.animate(
      [{ borderRadius: "0px" }, { borderRadius: settledRadius }],
      timing,
    );
    introMaskAnimationRef.current = maskAnimation;
    introContentAnimationRef.current = contentAnimation;
    introRadiusAnimationRef.current = radiusAnimation;
    maskAnimation.onfinish = () => reconcileHomeIntroEnd();

    return () => {
      maskAnimation.onfinish = null;
      maskAnimation.cancel();
      contentAnimation.cancel();
      radiusAnimation.cancel();
      if (introMaskAnimationRef.current === maskAnimation) {
        introMaskAnimationRef.current = null;
      }
      if (introContentAnimationRef.current === contentAnimation) {
        introContentAnimationRef.current = null;
      }
      if (introRadiusAnimationRef.current === radiusAnimation) {
        introRadiusAnimationRef.current = null;
      }
    };
  }, [
    completeHomeIntro,
    introState,
    reconcileHomeIntroEnd,
    syncHomeIntroTargetGeometry,
  ]);

  useLayoutEffect(() => {
    if (document.body.dataset.homeIntro !== "pending") {
      return undefined;
    }

    if (
      reducedMotion
      || Boolean(window.location.hash)
      || document.documentElement.hasAttribute("data-home-intro-skip")
    ) {
      completeHomeIntro();
      return undefined;
    }

    if (window.scrollY > 1) {
      completeHomeIntroForScroll();
      return undefined;
    }

    const geometry = syncHomeIntroTargetGeometry();
    if (!geometry) {
      completeHomeIntro();
      return undefined;
    }

    const { demo, sourceRect, visual } = geometry;
    const demoWidth = sourceRect.width;
    const demoHeight = sourceRect.height;

    const screen = demo.querySelector(".hero-safari-screen");
    const focus = demo.querySelector(".lumno-overlay-panel");
    if (
      !(screen instanceof HTMLElement)
      || !(focus instanceof HTMLElement)
    ) {
      completeHomeIntro();
      return undefined;
    }

    const screenRect = screen.getBoundingClientRect();
    const focusRect = focus.getBoundingClientRect();
    if (!screenRect.width || !screenRect.height || !focusRect.width) {
      completeHomeIntro();
      return undefined;
    }

    const mobile = demoWidth <= 760;
    const desiredFocusWidth = Math.min(
      demoWidth - (mobile ? 32 : 96),
      Math.max(
        focusRect.width * (mobile ? HOME_INTRO_MOBILE_SCALE_MIN : 1),
        demoWidth * (mobile ? 0.64 : 0.5),
      ),
    );
    const stageScale = Math.min(
      mobile ? HOME_INTRO_MOBILE_SCALE_MAX : HOME_INTRO_DESKTOP_SCALE_MAX,
      Math.max(
        mobile ? HOME_INTRO_MOBILE_SCALE_MIN : 1,
        desiredFocusWidth / focusRect.width,
      ),
    );
    const desiredFocusLeft = sourceRect.left
      + (demoWidth - focusRect.width * stageScale) / 2;
    const desiredFocusTop = sourceRect.top
      + Math.max(
        mobile ? 104 : 128,
        Math.min(mobile ? 216 : 260, demoHeight * (mobile ? 0.24 : 0.26)),
      );
    const stageTranslateX = desiredFocusLeft
      - screenRect.left
      - (focusRect.left - screenRect.left) * stageScale;
    const stageTranslateY = desiredFocusTop
      - screenRect.top
      - (focusRect.top - screenRect.top) * stageScale;

    visual.style.setProperty(
      "--hero-intro-stage-transform",
      `translate3d(${stageTranslateX.toFixed(2)}px, ${stageTranslateY.toFixed(2)}px, 0) scale(${stageScale.toFixed(4)})`,
    );

    // Brisk Search All timings for this first playthrough; re-renders before paint.
    setIntroPaced(true);
    demo.dataset.introReady = "true";
    introFallbackTimerRef.current = window.setTimeout(
      () => revealHomeIntro(),
      HOME_INTRO_FALLBACK_MS,
    );

    return () => {
      if (introFallbackTimerRef.current !== null) {
        window.clearTimeout(introFallbackTimerRef.current);
        introFallbackTimerRef.current = null;
      }
      if (introCompletionTimerRef.current !== null) {
        window.clearTimeout(introCompletionTimerRef.current);
        introCompletionTimerRef.current = null;
      }
      clearHomeIntroLayoutWatch();
    };
  }, [
    clearHomeIntroLayoutWatch,
    completeHomeIntro,
    completeHomeIntroForScroll,
    reducedMotion,
    revealHomeIntro,
    syncHomeIntroTargetGeometry,
  ]);

  useEffect(() => {
    if (introState === "complete") {
      return undefined;
    }

    const handleHomeIntroScroll = () => {
      if (window.scrollY > 1) {
        completeHomeIntroForScroll();
      }
    };

    window.addEventListener("scroll", handleHomeIntroScroll, { passive: true });
    handleHomeIntroScroll();

    return () => {
      window.removeEventListener("scroll", handleHomeIntroScroll);
    };
  }, [completeHomeIntroForScroll, introState]);

  const isBrowserSearch = scene.id === "browser-search";
  const isSiteSearch = scene.id === "site-search";
  const handleDemoAnimationEnd = useCallback(
    (event: ReactAnimationEvent<HTMLDivElement>) => {
      const target = event.target;
      if (
        document.body.dataset.homeIntro !== "pending"
        || !isBrowserSearch
        || !isAutoPlaying
        || introResultsSignaledRef.current
        || !(target instanceof HTMLElement)
        || !target.classList.contains("lumno-overlay-results")
        || event.animationName !== "onboarding-overlay-results-reveal"
      ) {
        return;
      }

      introResultsSignaledRef.current = true;
      syncHomeIntroTargetGeometry();
      document.dispatchEvent(new CustomEvent(HOME_INTRO_RESULTS_EVENT));
      revealHomeIntro();
    },
    [isAutoPlaying, isBrowserSearch, revealHomeIntro, syncHomeIntroTargetGeometry],
  );
  const handleHomeIntroSkip = useCallback(() => {
    if (document.body.dataset.homeIntro !== "pending") {
      return;
    }

    introSkipRequestedRef.current = true;
    revealHomeIntro();
  }, [revealHomeIntro]);

  useEffect(() => {
    if (introState === "complete") {
      return undefined;
    }

    // The body is scroll-locked until the intro completes. A scroll gesture
    // ends it on the spot instead of waiting out the reveal: the page unlocks
    // within the same event, so the gesture itself scrolls it. Enter, Escape
    // and Tab only skip, with the usual reveal.
    const scrollKeys = new Set(["ArrowDown", "End", "PageDown", " "]);
    const skipKeys = new Set(["Enter", "Escape", "Tab"]);
    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      // Commit now, so the lock is gone before the browser acts on this event.
      flushSync(completeHomeIntroForScroll);
    };
    const handleWheel = (event: WheelEvent) => {
      // Upward has nowhere to go at the top; ctrl+wheel is a pinch zoom.
      if (unlocked || event.deltaY <= 0 || event.ctrlKey) {
        return;
      }
      // The locked page dropped this event's scroll, so replay it; the rest of
      // the gesture scrolls natively.
      event.preventDefault();
      unlock();
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 40
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? window.innerHeight
          : 1;
      window.scrollBy({ top: event.deltaY * unit });
    };
    const handleTouchMove = () => {
      unlock();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (scrollKeys.has(event.key)) {
        // The key's own scroll runs after this handler, on the unlocked page.
        unlock();
      } else if (skipKeys.has(event.key) && introState === "pending") {
        handleHomeIntroSkip();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [completeHomeIntroForScroll, handleHomeIntroSkip, introState]);
  const animationKey = `${locale}-${scene.id}-${replayKey}`;
  const pacedSceneIdRef = useRef(scene.id);
  useEffect(() => {
    // The brisk intro clock only covers the first Search All playthrough; later scenes keep their own pace.
    if (scene.id !== pacedSceneIdRef.current) setIntroPaced(false);
  }, [scene.id]);
  const siteSearchDemoModel = useMemo(
    () => ({
      ...copy.siteSearchDemo,
      scopeMenu: createScopeMenu(
        copy.scopeMenuCopy,
        builtinSiteSearchProviders,
      ),
    }),
    [builtinSiteSearchProviders, copy],
  );

  const cursorTiming = SEARCH_RESULT_CURSOR_TIMING[introPaced ? "brisk" : "default"];
  const model: BookmarkFocusModel = {
    closeOtherTabsLabel: copy.closeOtherTabsLabel,
    hoverLeadMs: 0,
    hoverStartMs: cursorTiming.delayMs + cursorTiming.durationMs + SEARCH_RESULT_HIGHLIGHT_LAG_MS,
    hoverStepMs: 0,
    hoverWrapStepMs: 0,
    openLabel: copy.openLabel,
    overlayAriaLabel: "Lumno overlay demo",
    panelId: PANEL_ID,
    query: scene.query,
    reducedMotion,
    removeHistoryLabel: copy.removeHistoryLabel,
    results: scene.results,
    searchAriaLabel: "Search Lumno demo",
    sceneId: animationKey,
    settingsLabel: copy.settingsLabel,
  };

  return (
    <div
      className="hero-safari-demo"
      data-active-demo-scene={scene.id}
      data-home-intro={introState}
      data-intro-pace={introPaced ? "brisk" : undefined}
      onAnimationEndCapture={handleDemoAnimationEnd}
      ref={demoRef}
    >
      <div
        className="hero-safari-visual home-media"
        onClick={handleHomeIntroSkip}
        ref={visualRef}
      >
        <div className="hero-safari-mask-content">
          <DitherShader
            className="hero-safari-dither--continuous"
            src="/assets/settings-bg-light-monet-newtab.webp"
            nightSrc="/assets/settings-bg-dark-monet-newtab.webp"
          />
          <div aria-hidden="true" className="hero-safari-screen" inert>
            <AnimatePresence custom={sceneDirection} mode="wait">
              <motion.div
                animate="center"
                className="hero-safari-stage"
                custom={sceneDirection}
                data-scene-direction={sceneDirection}
                data-scene-id={scene.id}
                exit={reducedMotion ? undefined : "exit"}
                initial={reducedMotion ? false : "enter"}
                key={animationKey}
                variants={reducedMotion ? undefined : HERO_SCENE_VARIANTS}
              >
                <div className={isSiteSearch ? "site-search-demo-ui" : "bookmark-focus-ui"}>
                  {isSiteSearch ? (
                    <div className="site-search-demo-surface" key={animationKey}>
                      <SiteSearchDemoSurface model={siteSearchDemoModel} />
                    </div>
                  ) : scene.followups ? (
                    <CommandSceneDemo
                      followups={scene.followups}
                      key={animationKey}
                      model={model}
                    />
                  ) : (
                    <BookmarkFocusDemo key={animationKey} model={model} />
                  )}
                </div>
                {scene.id !== "commands" ? (
                  <DemoCursorLayer
                    key={`cursor-${animationKey}`}
                    mode={isBrowserSearch ? "search-result" : "site-search"}
                    timing={cursorTiming}
                  />
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
          {introState !== "complete" ? (
            <button
              className="hero-intro-skip-hint"
              tabIndex={introState === "pending" ? 0 : -1}
              onClick={handleHomeIntroSkip}
              type="button"
            >
              {siteCopy.skipIntroLabel}
            </button>
          ) : null}
        </div>
      </div>
      {/* Outside the clipped visual: on phones it sits below the card (hero-safari-demo.css). */}
      <SettingsTabs
        ariaLabel={`${siteCopy.scenePickerLabel}: ${ariaLabel}`}
        className="lumno-settings-kit home-switch home-switch--on-art hero-demo-page-switcher"
        data-auto-playing={isAutoPlaying ? "true" : "false"}
        itemClassName="hero-demo-page-button"
        items={copy.scenes.map((item) => ({ value: item.id, label: siteCopy.scenes[item.id as SceneId] || item.label }))}
        onValueChange={(id) => handleSceneSelect(copy.scenes.findIndex((item) => item.id === id))}
        value={copy.scenes[sceneIndex].id}
      />
    </div>
  );
}
