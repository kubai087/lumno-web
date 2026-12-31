import type { SupportedLocale } from "./locales";
import type { InstallStore } from "./site-links";
import type { GuideNavKey } from "./guides";
import { keepCopyTogether } from "./line-breaks.ts";

export type HomeCard = { title: string; description: string };
export type HomeBentoCard = HomeCard & { label: string };
export type HomeFaqItem = {
  question: string;
  answer: string;
  /** Replaces `answer` once Firefox Add-ons lists Lumno. */
  firefoxAnswer?: string;
  /** Shown only once Firefox Add-ons lists Lumno. */
  firefoxOnly?: boolean;
  /** A help center page linked after the answer. */
  guide?: { slug: GuideNavKey; label: string };
};
/** `icon` is a provider key from lumno-extension/assets/data/site-search.json. */
export type HomeOverlayRow = {
  icon: string;
  title: string;
  detail: string;
  source: string;
  kind: "tab" | "bookmark" | "history" | "top";
};

/** Filter ids match the extension's wallpaper effect types (src/newtab/wallpaper-effects.js). */
export type HomeNewTabFilterId = "none" | "blur" | "grain" | "blocks" | "halftone" | "dither" | "ascii" | "crt";
export type HomeNewTabBookmarkView = "folder" | "list" | "top";
export type HomeNewTabFeature = HomeBentoCard & { alt: string };
/** Strings drawn inside the animated new tab illustrations; they follow lumno-extension/_locales. */
export type HomeNewTabScene = {
  searchPlaceholder: string;
  bookmarksHeading: string;
  sourceLabel: string;
  /** Built-in, local, Bing, curated: the order of the extension's source tabs. */
  sources: [string, string, string, string];
  lightLabel: string;
  darkLabel: string;
  systemLabel: string;
  /** Top-level folders; the first one is the folder every bookmark card opens. */
  folders: string[];
  /** A folder inside the expanded one, so the menu shows a second level. */
  subfolder: string;
  zenOff: string;
  /** The suggestion row /zen brings up (mode-commands.js zen_enable_title). */
  zenEnter: string;
  /** Chinese UIs only: the extension's quote line comes from Hitokoto, which serves Chinese text. */
  quotes?: string[];
};

/** Ids keep icons and visuals in markup while copy stays per-locale. */
export type HomeUtilityId =
  | "clip"
  | "autoPip"
  | "linkPreview"
  | "tabSwitcher"
  | "progress"
  | "pinned"
  | "openTabs"
  | "splitView";
/** Where a search can go, in the order the demo walks through them. */
export type HomeArcRowId = "commandBar" | "tabSwitcher" | "splitView" | "copyUrl" | "pinned" | "autoPip" | "sidebar";
export type HomeScopeId = "site" | "ai" | "aggregate";
export type HomeTrustId = "local" | "source" | "optional";

/**
 * Where people talk to Lumno (lib/community-panel.ts). Chinese readers are led
 * to the WeChat group, with the author's Xiaohongshu and X as follow-ups and
 * GitHub for those who prefer it; everyone else gets GitHub and X.
 */
type HomeCommunityCopy = {
  /** The entry's name in the top bar, the phone menu and the footer. */
  label: string;
  /** The top bar's own entry for the author's profiles (Xiaohongshu and X in Chinese, X elsewhere). */
  contactLabel: string;
  contactMenuAria: string;
  /** The community panel every entry opens. */
  title: string;
  closeLabel: string;
} & (
  | {
      kind: "group";
      /** The hero's button. */
      cta: string;
      ctaAria: string;
      /** The FAQ's button. */
      askLabel: string;
      askAria: string;
      qrAlt: string;
      /** Under the QR on phones: WeChat's in-app browser can read it in place; elsewhere it goes through Photos. */
      qrWechatHint: string;
      qrPhoneHint: string;
      xiaohongshuLabel: string;
      xLabel: string;
      /** The quiet way out for GitHub people. */
      issueNote: string;
    }
  | {
      kind: "open";
      github: { label: string; description: string };
      x: { label: string; description: string };
      /** The hero's button: the source on GitHub. */
      heroLabel: string;
      heroAria: string;
    }
);

type HomeContent = {
  navigationAria: string;
  navFeatures: string;
  navRelease: string;
  navMoreMenuAria: string;
  community: HomeCommunityCopy;
  installLabel: string;
  // A shorter header label for phones, where the full one would crowd the bar.
  installLabelShort?: string;
  installAria: string;
  installChromeStoreLabel: string;
  installEdgeStoreLabel: string;
  installFirefoxStoreLabel: string;
  installChromeRecommendation: string;
  installChromeRecommendationNote: string;

  heroTitle: string;
  // Optional editorial two-line slogan: a roman lead line and an italic accent line.
  heroTitleSerif?: { lead: string; accent: string };
  /** The pill above the hero title: the license, linking to the source. */
  heroOpenSource: {
    label: string;
    aria: string;
    /** Used instead of aria when the build read the star count; {count} is the full number. */
    ariaWithStars: string;
  };
  heroDescription: string;
  heroInstallLabel: string;
  /** One per store; the install button speaks the store it links to. */
  heroInstallAria: Record<InstallStore, string>;
  /** Replaces the Chromium-only browser wording once Firefox Add-ons lists Lumno. */
  firefoxCopy: { browsersLabel: string };
  heroDemoAria: string;

  commandBar: {
    /** What the feature is called, as the Arc card's drawing labels it; the eyebrow may say something else. */
    name: string;
    eyebrow: string;
    title: string;
    /** Heading over the row about open tabs. */
    tabsPart: { title: string; lead: string };
    /** Its shortcut stands over the title in place of a label. */
    search: HomeCard & {
      query: string;
      /** The part of each title the query matches (pinyin can match Chinese). */
      mark: string;
      switchLabel: string;
      openLabel: string;
      results: HomeOverlayRow[];
      /** The last row: a web search for what was typed. */
      webTitle: string;
      webAction: string;
    };
    /** The panel that switches where a search goes. */
    scopes: HomeCard & {
      /** Titles are the extension's own names for the groups in the panel. */
      items: Record<HomeScopeId, HomeCard>;
      query: string;
      /** Two aggregate searches someone might make; the first is the one the demo runs. */
      aggregates: [string, string];
      navigateLabel: string;
      selectLabel: string;
      providers: Array<{ key: string; name: string }>;
      /** Index of the AI the demo picks. */
      pick: number;
    };
    /** The extension's words in the drawings about tabs. */
    tabWords: { openTabs: string; splitView: string };
  };
  aiIntent: { title: string; description: string };
  newTab: {
    eyebrow: string;
    title: string;
    description: string;
    screenshotAlt: string;
    /** Phones: a tap on a parallax screenshot opens it full size. */
    screenshotOpenLabel: string;
    screenshotCloseLabel: string;
    /** The filter lab sits under the wallpaper part heading, so it has no title of its own. */
    filters: {
      alt: string;
      tablistLabel: string;
      /** Accessible name of the before/after divider. */
      compareLabel: string;
      /** The extension's own search placeholder (lumno-extension _locales search_placeholder). */
      searchPlaceholder: string;
      items: Record<HomeNewTabFilterId, { name: string; note: string }>;
    };
    wallpapers: HomeNewTabFeature;
    dark: HomeNewTabFeature;
    /** One card that steps through all three layouts; `views` names them on its tabs. */
    bookmarks: HomeNewTabFeature & { views: Record<HomeNewTabBookmarkView, string> };
    dock: HomeNewTabFeature;
    clock: HomeNewTabFeature;
    zen: HomeNewTabFeature;
    scene: HomeNewTabScene;
    /** Heading over the wallpaper cards (filters, daily wallpaper, dark mode). */
    wallpaperPart: { title: string };
    /** Heading over the carousel of everyday tools. */
    toolsPart: { title: string; lead: string; previous: string; next: string };
  };
  /** The section for what Lumno does on the page being read or watched. */
  pageTools: { eyebrow: string; title: string };
  /** Small feature cards; each one sits in the section it belongs to. */
  utilities: Record<HomeUtilityId, HomeCard>;
  reviews: {
    /** Store name in the eyebrow; the live rating renders beside it. */
    eyebrow: string;
    title: string;
    ariaLabel: string;
    /** Alt text for a reviewer's photo; {name} is the reviewer. */
    avatarLabel: string;
    storeLinkLabel: string;
    /** A write-up about Lumno, shown beside the store eyebrow; only where readers know the outlet. */
    press?: { label: string; href: string; icon: string };
    /** Opening and closing quotation marks around each review, per the language's convention. */
    quotes: readonly [string, string];
  };
  openSource: {
    title: string;
    /* Card titles only: each card's illustration carries the detail. */
    points: Record<HomeTrustId, string>;
    /* Labels inside the card illustrations. */
    art: {
      /* A data checklist with every item crossed out. */
      privacy: {
        title: string;
        status: string;
        items: Record<"history" | "bookmarks" | "searches" | "usage" | "location", string>;
      };
      /* A settings file and the three places it can go: tab label + where it ends up. */
      sync: Record<"browser" | "webdav" | "file", string>;
    };
    browsersLabel: string;
    browserNames: string[];
    githubLabel: string;
  };
  faqTitle: string;
  faqAskLabel: string;
  /** What people ask before installing, first; fixes belong in the help center's FAQ. */
  faqItems: HomeFaqItem[];
  /** Closes the list and points to the help center's FAQ; `lead` carries its own trailing space where the script needs one. */
  /** `expand` shows the rest of the list. */
  /** After the open source section: what carries over from Arc. */
  arc: {
    /** Arc's logo stands in for its name. */
    title: string;
    guideLabel: string;
    /** Over the table's first column. */
    compareLabel: string;
    rows: Record<HomeArcRowId, string>;
    /** What a check and a dash in the table say to screen readers. */
    states: { yes: string; no: string };
  };
  faqMore: { lead: string; link: string; expand: string };
  /** Under the hero title where the closing CTA repeats it. */
  finalDescription: string;

  footerTagline: string;
  footerProduct: string;
  footerSupport: string;
  footerRelease: string;
  footerReportIssue: string;
  footerPrivacy: string;
  /** Above the bottom row: the author's other sites, then friends' sites. */
  footerMoreProjects: string;
  footerFriends: string;
  footerSocialAria: string;
  footerGithub: string;
  footerCopyright: string;
  /** The extension's license, in the footer's bottom row. */
  footerExtensionLicense: string;
  /** The website's own repository and its license, after the extension's. */
  footerWebsiteSource: string;
  languageSelectAria: string;
};

const BROWSER_NAMES = ["Chrome", "Edge", "Dia", "Brave", "Vivaldi", "Comet", "Atlas", "Helium", "ego lite", "Aside"];

/** Shown when the pointer rests on a link to a help page. */
export const GUIDE_HINT: Record<SupportedLocale, string> = {
  "zh-CN": "了解详情",
  "zh-TW": "了解詳情",
  en: "Learn more",
  ja: "詳しく見る",
  ko: "자세히 보기",
  de: "Mehr erfahren",
  fr: "En savoir plus",
  es: "Más información",
  "pt-BR": "Saiba mais",
  ru: "Подробнее",
};

export const HOME_CONTENT: Record<SupportedLocale, HomeContent> = {
  "zh-CN": {
    navigationAria: "主导航",
    navFeatures: "功能",
    navRelease: "近期更新",
    navMoreMenuAria: "打开更多导航",
    community: {
      kind: "group",
      label: "反馈与功能许愿",
      contactLabel: "联系作者",
      contactMenuAria: "打开作者主页",
      title: "加入 Lumno 用户群",
      closeLabel: "关闭",
      cta: "反馈与功能许愿",
      ctaAria: "打开 Lumno 用户群二维码",
      askLabel: "直接问作者",
      askAria: "打开用户群二维码，直接向作者提问",
      qrAlt: "Lumno 微信群二维码",
      qrWechatHint: "长按二维码，选择「识别图中的二维码」即可加入",
      qrPhoneHint: "长按图片存到相册，再用微信「扫一扫」从相册选取",
      xiaohongshuLabel: "小红书",
      xLabel: "X",
      issueNote: "习惯用 GitHub？提交 Issue",
    },
    installLabel: "安装 Lumno",
    installAria: "打开 Lumno 安装选项",
    installChromeStoreLabel: "Chrome 应用商店",
    installEdgeStoreLabel: "Microsoft Edge 加载项",
    installFirefoxStoreLabel: "Firefox 附加组件",
    installChromeRecommendation: "推荐",
    installChromeRecommendationNote: "更新更快",

    heroTitle: "让浏览器的一切，一搜即达",
    heroOpenSource: {
      label: "GPL 3.0 开源",
      aria: "在 GitHub 查看 Lumno 的源代码",
      ariaWithStars: "在 GitHub 查看 Lumno 的源代码（{count} 个星标）",
    },
    heroDescription:
      "Lumno\u00A0是开源极简的网页命令栏\u200B与新标签页提效插件\n按下快捷键，直接搜标签页、书签和历史记录",
    heroInstallLabel: "免费安装 Lumno",
    heroInstallAria: {
      chrome: "通过 Chrome 应用商店免费安装 Lumno",
      edge: "通过 Microsoft Edge 加载项免费安装 Lumno",
      firefox: "通过 Firefox 附加组件免费安装 Lumno",
    },
    firefoxCopy: {
      browsersLabel: "适用于 Chrome、Edge 等 Chromium 浏览器及 Firefox",
    },
    heroDemoAria: "Lumno 命令栏演示：搜索浏览器内容、站内搜索与指令",

    commandBar: {
      name: "命令栏",
      eyebrow: "全局搜索",
      title: "任意网页，一键唤出强大命令栏",
      tabsPart: { title: "标签页再多，也管得过来", lead: "你最熟悉的标签管理功能，在任意浏览器上均可使用" },
      search: {
        title: "标签页、书签、历史记录\n什么都能搜",
        description: "支持拼音首字母和模糊音搜索",
        query: "sheji",
        mark: "设计",
        switchLabel: "切换",
        openLabel: "新开",
        results: [
          { icon: "gh", title: "lumno-web - 官网设计稿", detail: "github.com/kubai087/lumno-web", source: "已打开", kind: "tab" },
          { icon: "zh", title: "如何做好产品设计？", detail: "知乎 / 设计 / 收藏", source: "书签", kind: "bookmark" },
          { icon: "bb", title: "交互设计入门 30 讲", detail: "bilibili.com/video", source: "历史", kind: "history" },
          { icon: "xhs", title: "小红书 - 设计灵感", detail: "xiaohongshu.com", source: "常用", kind: "top" },
        ],
        webTitle: "搜索 \"sheji\"",
        webAction: "搜索",
      },
      scopes: {
        title: "搜网站&问 AI，一键即达",
        description: "丝滑\u00A0TAB\u00A0面板，双手无需离开键盘",
        items: {
          site: { title: "站内搜索", description: "内置小红书、知乎、GitHub\u00A0等\u00A053\u00A0个网站，还可自定义" },
          ai: { title: "AI 搜索", description: "输入\u00A0Prompt，回车后一键发送" },
          aggregate: { title: "聚合搜索", description: "一次召回多个站点的搜索结果" },
        },
        query: "降噪耳机",
        aggregates: ["购物", "学习"],
        navigateLabel: "移动",
        selectLabel: "切换",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "dbai", name: "豆包" },
          { key: "qw", name: "千问" },
        ],
        pick: 2,
      },
      tabWords: { openTabs: "搜索已打开标签页", splitView: "分屏打开" },
    },
    aiIntent: {
      title: "选中文字，随手问 AI",
      description: "点一下，AI\u00A0在后台标签页回答",
    },
    newTab: {
      eyebrow: "新标签页",
      title: "书签和常用网站，打开就有",
      description: "内置海量壁纸，每天都有好心情",
      screenshotAlt: "Lumno 新标签页截图：壁纸、搜索框与常用网站卡片",
      screenshotOpenLabel: "查看大图",
      screenshotCloseLabel: "关闭大图",
      filters: {
        alt: "Lumno 新标签页在同一张雪中村庄油画壁纸上应用不同滤镜的效果",
        tablistLabel: "切换壁纸滤镜预览",
        compareLabel: "拖动对比原图与滤镜效果",
        searchPlaceholder: "搜索或输入网址…",
        items: {
          none: { name: "原图", note: "不加滤镜，保留原图" },
          blur: { name: "毛玻璃", note: "柔化背景，前景更清楚" },
          grain: { name: "颗粒", note: "像胶片一样的细腻颗粒" },
          blocks: { name: "积木", note: "把画面拼成一块块像素" },
          halftone: { name: "网点", note: "复古印刷般的圆点网纹" },
          dither: { name: "抖色", note: "复古低色阶的像素点阵" },
          ascii: { name: "ASCII", note: "用字符拼出画面的明暗" },
          crt: { name: "CRT", note: "老显示器的扫描线、光晕与曲屏" },
        },
      },
      wallpapers: {
        label: "壁纸",
        title: "壁纸每日更换",
        description: "精选壁纸源与内置壁纸，可自定义",
        alt: "Lumno 外观设置面板：在内置壁纸之间切换",
      },
      dark: {
        label: "深色模式",
        title: "深色模式",
        description: "跟随浏览器自动切换",
        alt: "深色模式下的 Lumno 新标签页",
      },
      bookmarks: {
        label: "书签",
        title: "3\u00A0种书签布局",
        description: "支持多级列表、多层文件夹，并可固定在页面顶部",
        alt: "Lumno 新标签页的三种书签布局：多层文件夹、多级列表与顶部书签栏",
        views: { folder: "多层文件夹", list: "多级列表", top: "顶部书签栏" },
      },
      dock: {
        label: "快捷方式",
        title: "网站快捷方式",
        description: "展示常用网站，也可添加文件夹",
        alt: "悬停时放大的快捷方式图标",
      },
      clock: {
        label: "时间与名句",
        title: "时钟与每日诗词",
        description: "可更换字体与展示形式",
        alt: "搜索框上方的时钟与下方的每日名句",
      },
      zen: {
        label: "Zen 模式",
        title: "Zen\u00A0模式",
        description: "呈现最极简的新标签页样式",
        alt: "Zen 模式下只剩搜索框的新标签页",
      },
      scene: {
        searchPlaceholder: "搜索或输入网址…",
        bookmarksHeading: "书签",
        sourceLabel: "来源",
        sources: ["内置", "本地", "Bing", "精选"],
        lightLabel: "浅色",
        darkLabel: "深色",
        systemLabel: "跟随系统",
        folders: ["参考", "设计规范", "灵感", "竞品", "AI 调研", "设计系统"],
        subfolder: "图标",
        zenOff: "Zen：已关闭",
        zenEnter: "Lumno：进入 Zen 模式",
        quotes: ["无边落木萧萧下，不尽长江滚滚来。", "行到水穷处，坐看云起时。", "海内存知己，天涯若比邻。", "长风破浪会有时，直挂云帆济沧海。"],
      },
      wallpaperPart: {
        title: "七种自定义滤镜，打造你的个性化主页",
      },
      toolsPart: {
        title: "简约\u00A0or\u00A0实用，完全由你定义",
        lead: "个性化新标签页",
        previous: "上一张",
        next: "下一张",
      },
    },
    pageTools: {
      eyebrow: "网页工具",
      title: "提问、预览、看视频，使用浏览器从未如此优雅",
    },
    utilities: {
      clip: { title: "网页剪裁", description: "把网页的一部分放进悬浮窗，方便随时对照" },
      autoPip: {
        title: "视频自动画中画",
        description: "切换标签页后，视频在小窗里继续播放",
      },
      linkPreview: { title: "网页预览", description: "按住 Shift 点击链接，不用新开标签页就能看" },
      tabSwitcher: { title: "标签切换器", description: "快速切换最近访问的\u00A05\u00A0个标签" },
      progress: {
        title: "追剧追更卡片",
        description: "自动记录看到哪一集，下次接着看",
      },
      pinned: { title: "标签页恢复", description: "重启后自动恢复置顶标签页" },
      openTabs: { title: "标签列表", description: "搜索并切换至任意已打开标签页" },
      splitView: { title: "快捷键分屏", description: "将搜索结果一键分屏打开" },
    },
    reviews: {
      eyebrow: "Chrome 应用商店",
      title: "高分好评插件，Build\u00A0In\u00A0Public",
      ariaLabel: "Chrome 应用商店的真实用户评价轮播",
      avatarLabel: "{name} 的头像",
      storeLinkLabel: "查看全部评价",
      press: { label: "少数派推荐", href: "https://sspai.com/post/113495", icon: "/assets/press/sspai.webp" },
      quotes: ["“", "”"],
    },
    openSource: {
      title: "注重隐私安全",
      points: {
        local: "不收集任何数据",
        source: "基于 GPL-3.0 协议开源",
        optional: "支持多种配置同步方式",
      },
      art: {
        privacy: {
          title: "Lumno 收集的数据",
          status: "不收集",
          items: { history: "浏览记录", bookmarks: "书签与标签页", searches: "搜索内容", usage: "使用统计", location: "位置信息" },
        },
        sync: {
          browser: "浏览器同步",
          webdav: "WebDAV",
          file: "导出文件",
        },
      },
      browsersLabel: "适用于 Chrome、Edge 等 Chromium 内核浏览器",
      browserNames: BROWSER_NAMES,
      githubLabel: "在 GitHub 查看源码",
    },
    faqTitle: "常见问题",
    faqAskLabel: "在 GitHub 提问",
    faqItems: [
      {
        question: "Lumno 免费吗？需要注册吗？",
        answer:
          "完全免费，代码在 GitHub 以 GPL-3.0 协议开源。Lumno 没有账号系统，安装后直接就能用，无需注册。",
      },
      {
        question: "支持哪些浏览器？",
        answer:
          "支持 Chrome、Edge、Dia、Brave、Vivaldi 等 Chromium 内核浏览器，暂不支持 Safari 和 Firefox。在 Dia 中可使用命令栏，新标签页暂不可用。",
        firefoxAnswer:
          "支持 Chrome、Edge、Dia、Brave、Vivaldi 等 Chromium 内核浏览器，也支持 Firefox 140 及以上版本和 Zen 等 Firefox 系浏览器，暂不支持 Safari。在 Dia 中可使用命令栏，新标签页暂不可用。",
      },
      {
        question: "Lumno 会上传我的浏览数据吗？",
        answer:
          "不会。标签页、书签和历史记录都在本地检索。使用网页搜索或 AI 搜索时，输入的内容会发送给你选择的搜索引擎或 AI 网站。",
      },
      {
        question: "能只用命令栏，继续用原来的新标签页吗？",
        answer:
          "可以。保持 Lumno 开启，再重新安装原来的新标签页扩展，让它重新接管新标签页即可，命令栏不受影响。",
      },
      {
        question: "Arc 停用了，换浏览器后还能用上熟悉的命令栏吗？",
        answer:
          "可以。Arc 已于 2026 年 12 月 22 日停用，Lumno 的交互借鉴了 Arc（与 Arc 官方无关），在 Dia、Chrome、Edge 里同样能随时唤出命令栏，统一搜索、快速切换。把快捷键改成 ⌘ T，就是熟悉的 Arc 手感。Arc 里的数据仍可导入 Dia 或导出，完成之前请不要卸载 Arc。",
        guide: { slug: "arc-command-bar", label: "查看 Arc 迁移指南" },
      },
      {
        question: "默认快捷键是什么？可以修改吗？",
        answer:
          "Mac 上默认是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可在 `chrome://extensions/shortcuts` 中修改。",
        firefoxAnswer:
          "Mac 上默认是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可在 `chrome://extensions/shortcuts` 中修改。Firefox 中默认是 ⌃ ⇧ K（Mac）或 Alt + K（Windows / Linux），可在 `about:addons` 右上角的齿轮菜单里修改。",
      },
      {
        question: "设置能在多台设备之间同步吗？",
        answer:
          "可以。默认通过浏览器账号同步；开启 WebDAV（支持坚果云和自建服务器）后，还能在不同浏览器之间同步图标和壁纸。",
      },
      {
        question: "为什么在部分页面按快捷键，打开的是新标签页？",
        answer:
          "浏览器不允许任何扩展在 `chrome://` 设置页、扩展商店等受限页面上运行，Lumno 无法在这些页面上显示命令栏，所以会改为新开标签页并聚焦搜索框，这并不是故障。如果想改为打开浏览器自己的新标签页，可以在设置的「常规 → 快捷键设置 → 在受限页行为」中选择「遵循浏览器设置」。如需在本地 PDF 或 HTML 文件中使用，请在扩展详情页开启「允许访问文件网址」。",
        firefoxAnswer:
          "浏览器不允许任何扩展在 `chrome://` 设置页、Firefox 的 `about:` 页面和扩展商店等受限页面上运行，Lumno 无法在这些页面上显示命令栏，所以会改为新开标签页并聚焦搜索框，这并不是故障。如果想改为打开浏览器自己的新标签页，可以在设置的「常规 → 快捷键设置 → 在受限页行为」中选择「遵循浏览器设置」。在 Chromium 内核浏览器中，开启扩展详情页的「允许访问文件网址」后，本地 PDF 和 HTML 文件中也能使用。",
      },
      {
        question: "Firefox 版有什么不同？",
        answer:
          "主要功能和 Chrome 版一致，可从 Firefox 附加组件安装，Zen、LibreWolf 等 Firefox 系浏览器也能使用。受 Firefox 平台限制，暂不支持网页剪裁和视频自动画中画，`about:` 页面、附加组件商店及本地文件中也无法唤出命令栏。",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "从 Arc 迁移",
      guideLabel: "查看 Arc 迁移指南",
      compareLabel: "功能对比",
      rows: {
        commandBar: "命令栏",
        tabSwitcher: "标签切换器",
        splitView: "分屏",
        copyUrl: "复制当前网址",
        pinned: "固定标签页",
        autoPip: "视频画中画",
        sidebar: "侧边栏和\u00A0Spaces",
      },
      states: { yes: "有", no: "无" },
    },
    faqMore: { lead: "还有别的疑问？", link: "去帮助中心看看", expand: "查看更多" },
    finalDescription: "开源免费，无需注册，安装后就能用",

    footerTagline: "开源的浏览器命令栏与极简新标签页",
    footerProduct: "产品",
    footerSupport: "支持",
    footerRelease: "近期更新",
    footerReportIssue: "报告问题",
    footerPrivacy: "隐私政策",
    footerMoreProjects: "更多作品",
    footerFriends: "友情链接",
    footerSocialAria: "关注 Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "扩展：GPL-3.0",
    footerWebsiteSource: "官网源码：MIT",
    languageSelectAria: "选择语言",
  },
  "zh-TW": {
    navigationAria: "主導覽",
    navFeatures: "功能",
    navRelease: "近期更新",
    navMoreMenuAria: "開啟更多導覽",
    community: {
      kind: "group",
      label: "意見回饋與功能許願",
      contactLabel: "聯絡作者",
      contactMenuAria: "開啟作者主頁",
      title: "加入 Lumno 使用者群組",
      closeLabel: "關閉",
      cta: "意見回饋與功能許願",
      ctaAria: "開啟 Lumno 使用者群組 QR Code",
      askLabel: "直接問作者",
      askAria: "開啟群組 QR Code，直接向作者提問",
      qrAlt: "Lumno 微信群組 QR Code",
      qrWechatHint: "長按 QR Code，即可識別並加入群組",
      qrPhoneHint: "長按圖片儲存到相簿，再用微信「掃一掃」從相簿選取",
      xiaohongshuLabel: "小紅書",
      xLabel: "X",
      issueNote: "習慣用 GitHub？提交 Issue",
    },
    installLabel: "安裝 Lumno",
    installAria: "開啟 Lumno 安裝選項",
    installChromeStoreLabel: "Chrome 線上應用程式商店",
    installEdgeStoreLabel: "Microsoft Edge 附加元件",
    installFirefoxStoreLabel: "Firefox 附加元件",
    installChromeRecommendation: "推薦",
    installChromeRecommendationNote: "更新更快",

    heroTitle: "瀏覽器裡的一切，一搜就到",
    heroOpenSource: {
      label: "GPL 3.0 開源",
      aria: "在 GitHub 查看 Lumno 的原始碼",
      ariaWithStars: "在 GitHub 查看 Lumno 的原始碼（{count} 顆星）",
    },
    heroDescription:
      "Lumno\u00A0是開源極簡的網頁命令列\u200B與新分頁效率擴充功能\n按下快速鍵，直接搜尋分頁、書籤和瀏覽紀錄",
    heroInstallLabel: "免費安裝 Lumno",
    heroInstallAria: {
      chrome: "透過 Chrome 線上應用程式商店免費安裝 Lumno",
      edge: "透過 Microsoft Edge 附加元件免費安裝 Lumno",
      firefox: "透過 Firefox 附加元件免費安裝 Lumno",
    },
    firefoxCopy: {
      browsersLabel: "適用於 Chrome、Edge 等 Chromium 瀏覽器與 Firefox",
    },
    heroDemoAria: "Lumno 命令列示範：搜尋瀏覽器內容、站內搜尋與指令",

    commandBar: {
      name: "命令列",
      eyebrow: "全域搜尋",
      title: "任何網頁，一鍵叫出強大命令列",
      tabsPart: { title: "分頁再多，也管得過來", lead: "你最熟悉的分頁管理功能，在任何瀏覽器上都能使用" },
      search: {
        title: "分頁、書籤、瀏覽紀錄\n什麼都能搜",
        description: "支援中英文模糊搜尋，也支援拼音首字母",
        query: "設計",
        mark: "設計",
        switchLabel: "切換",
        openLabel: "新開",
        results: [
          { icon: "gh", title: "lumno-web - 官網設計稿", detail: "github.com/kubai087/lumno-web", source: "已開啟", kind: "tab" },
          { icon: "yt", title: "設計系統入門：從零開始", detail: "YouTube / 設計 / 稍後觀看", source: "書籤", kind: "bookmark" },
          { icon: "zw", title: "使用者介面設計 - 維基百科", detail: "zh.wikipedia.org", source: "歷史", kind: "history" },
          { icon: "rd", title: "Reddit - 設計討論區", detail: "reddit.com/r/design", source: "常用", kind: "top" },
        ],
        webTitle: "搜尋「設計」",
        webAction: "搜尋",
      },
      scopes: {
        title: "搜網站&問 AI，一鍵即達",
        description: "順暢\u00A0TAB\u00A0面板，雙手不用離開鍵盤",
        items: {
          site: { title: "站內搜尋", description: "內建\u00A0YouTube、Reddit、GitHub\u00A0等\u00A053\u00A0個網站，也能自訂" },
          ai: { title: "AI 搜尋", description: "輸入\u00A0Prompt，按\u00A0Enter\u00A0一鍵送出" },
          aggregate: { title: "彙整搜尋", description: "一次取得多個網站的搜尋結果" },
        },
        query: "降噪耳機",
        aggregates: ["購物", "學習"],
        navigateLabel: "移動",
        selectLabel: "切換",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 1,
      },
      tabWords: { openTabs: "搜尋已開啟分頁", splitView: "分割畫面開啟" },
    },
    aiIntent: {
      title: "反白文字，順手問 AI",
      description: "點一下，AI\u00A0在背景分頁回答",
    },
    newTab: {
      eyebrow: "新分頁",
      title: "書籤和常用網站，打開就有",
      description: "內建豐富桌布，每天都有好心情",
      screenshotAlt: "Lumno 新分頁截圖：桌布、搜尋框與常用網站卡片",
      screenshotOpenLabel: "查看大圖",
      screenshotCloseLabel: "關閉大圖",
      filters: {
        alt: "Lumno 新分頁在同一張雪中村莊油畫桌布上套用不同濾鏡的效果",
        tablistLabel: "切換桌布濾鏡預覽",
        compareLabel: "拖曳比較原圖與濾鏡效果",
        searchPlaceholder: "搜尋或輸入網址…",
        items: {
          none: { name: "原圖", note: "不加濾鏡，保留原圖" },
          blur: { name: "毛玻璃", note: "柔化背景，前景更清楚" },
          grain: { name: "顆粒", note: "像底片一樣的細膩顆粒" },
          blocks: { name: "積木", note: "把畫面拼成一格格像素" },
          halftone: { name: "網點", note: "復古印刷般的圓點網紋" },
          dither: { name: "混色", note: "復古低色階的像素點陣" },
          ascii: { name: "ASCII", note: "用字元拼出畫面的明暗" },
          crt: { name: "CRT", note: "老螢幕的掃描線、光暈與曲屏" },
        },
      },
      wallpapers: {
        label: "桌布",
        title: "桌布每日更換",
        description: "精選桌布來源與內建桌布，可自訂",
        alt: "Lumno 外觀設定面板：在內建桌布之間切換",
      },
      dark: {
        label: "深色模式",
        title: "深色模式",
        description: "跟隨瀏覽器自動切換",
        alt: "深色模式下的 Lumno 新分頁",
      },
      bookmarks: {
        label: "書籤",
        title: "3\u00A0種書籤版面",
        description: "支援多層清單、多層資料夾，也能固定在頁面頂部",
        alt: "Lumno 新分頁的三種書籤版面：多層資料夾、多層選單與頂部書籤列",
        views: { folder: "多層資料夾", list: "多層選單", top: "頂部書籤列" },
      },
      dock: {
        label: "捷徑",
        title: "網站捷徑",
        description: "顯示常用網站，也能建立資料夾",
        alt: "滑鼠停留時放大的捷徑圖示",
      },
      clock: {
        label: "時間與名句",
        title: "時鐘與每日詩詞",
        description: "可更換字型與顯示形式",
        alt: "搜尋框上方的時鐘與下方的每日名句",
      },
      zen: {
        label: "Zen 模式",
        title: "Zen\u00A0模式",
        description: "呈現最極簡的新分頁樣式",
        alt: "Zen 模式下只剩搜尋框的新分頁",
      },
      scene: {
        searchPlaceholder: "搜尋或輸入網址…",
        bookmarksHeading: "書籤",
        sourceLabel: "來源",
        sources: ["內建", "本機", "Bing", "精選"],
        lightLabel: "淺色",
        darkLabel: "深色",
        systemLabel: "跟隨系統",
        folders: ["參考", "設計規範", "靈感", "競品", "AI 研究", "設計系統"],
        subfolder: "圖示",
        zenOff: "Zen：已關閉",
        zenEnter: "Lumno：進入 Zen 模式",
        quotes: ["無邊落木蕭蕭下，不盡長江滾滾來。", "行到水窮處，坐看雲起時。", "海內存知己，天涯若比鄰。", "長風破浪會有時，直掛雲帆濟滄海。"],
      },
      wallpaperPart: {
        title: "七種自訂濾鏡，打造你的個人化首頁",
      },
      toolsPart: {
        title: "簡約或實用，完全由你定義",
        lead: "個人化新分頁",
        previous: "上一張",
        next: "下一張",
      },
    },
    pageTools: {
      eyebrow: "網頁工具",
      title: "提問、預覽、看影片，瀏覽網頁從未如此優雅",
    },
    utilities: {
      clip: { title: "網頁剪裁", description: "把網頁的一部分放進浮動視窗，方便隨時對照" },
      autoPip: {
        title: "影片自動子母畫面",
        description: "切換分頁後，影片在小視窗裡繼續播放",
      },
      linkPreview: { title: "網頁預覽", description: "按住 Shift 點連結，不用另開分頁就能看" },
      tabSwitcher: { title: "分頁切換器", description: "快速切換最近造訪的\u00A05\u00A0個分頁" },
      progress: {
        title: "追劇進度卡片",
        description: "自動記錄看到哪一集，下次接著看",
      },
      pinned: { title: "分頁復原", description: "重啟後自動還原釘選分頁" },
      openTabs: { title: "分頁清單", description: "搜尋並切換至任意已開啟分頁" },
      splitView: { title: "快速鍵分割畫面", description: "將搜尋結果一鍵以分割畫面開啟" },
    },
    reviews: {
      eyebrow: "Chrome 線上應用程式商店",
      title: "高分好評擴充功能，Build\u00A0In\u00A0Public",
      ariaLabel: "Chrome 線上應用程式商店的真實使用者評價輪播",
      avatarLabel: "{name} 的頭像",
      storeLinkLabel: "查看所有評價",
      press: { label: "少數派推薦", href: "https://sspai.com/post/113495", icon: "/assets/press/sspai.webp" },
      quotes: ["「", "」"],
    },
    openSource: {
      title: "注重隱私安全",
      points: {
        local: "不蒐集任何資料",
        source: "以 GPL-3.0 授權開源",
        optional: "支援多種設定同步方式",
      },
      art: {
        privacy: {
          title: "Lumno 蒐集的資料",
          status: "不蒐集",
          items: { history: "瀏覽紀錄", bookmarks: "書籤與分頁", searches: "搜尋內容", usage: "使用統計", location: "位置資訊" },
        },
        sync: {
          browser: "瀏覽器同步",
          webdav: "WebDAV",
          file: "匯出檔案",
        },
      },
      browsersLabel: "適用於 Chrome、Edge 等 Chromium 核心瀏覽器",
      browserNames: BROWSER_NAMES,
      githubLabel: "在 GitHub 查看原始碼",
    },
    faqTitle: "常見問題",
    faqAskLabel: "在 GitHub 提問",
    faqItems: [
      {
        question: "Lumno 免費嗎？需要註冊嗎？",
        answer:
          "完全免費，程式碼在 GitHub 以 GPL-3.0 授權開源。Lumno 沒有帳號系統，安裝後直接就能用，不需要註冊。",
      },
      {
        question: "支援哪些瀏覽器？",
        answer:
          "支援 Chrome、Edge、Dia、Brave、Vivaldi 等 Chromium 核心瀏覽器，目前不支援 Safari 與 Firefox。在 Dia 中可使用命令列，新分頁暫時無法使用。",
        firefoxAnswer:
          "支援 Chrome、Edge、Dia、Brave、Vivaldi 等 Chromium 核心瀏覽器，也支援 Firefox 140 以上版本與 Zen 等 Firefox 系瀏覽器，目前不支援 Safari。在 Dia 中可使用命令列，新分頁暫時無法使用。",
      },
      {
        question: "Lumno 會上傳我的瀏覽資料嗎？",
        answer:
          "不會。分頁、書籤與瀏覽紀錄都在本機檢索。使用網頁搜尋或 AI 搜尋時，輸入的內容會傳送給你選擇的搜尋引擎或 AI 網站。",
      },
      {
        question: "能只用命令列，繼續用原本的新分頁嗎？",
        answer:
          "可以。讓 Lumno 保持啟用，再重新安裝原本的新分頁擴充功能，讓它重新接管新分頁即可，命令列不受影響。",
      },
      {
        question: "Arc 停止服務了，換瀏覽器後還能用到熟悉的命令列嗎？",
        answer:
          "可以。Arc 已於 2026 年 12 月 22 日停止服務，Lumno 的互動參考了 Arc（與 Arc 官方無關），在 Dia、Chrome、Edge 裡一樣能隨時叫出命令列，統一搜尋、快速切換。把快速鍵改成 ⌘ T，就是熟悉的 Arc 手感。Arc 裡的資料仍可匯入 Dia 或匯出，完成之前請不要解除安裝 Arc。",
        guide: { slug: "arc-command-bar", label: "查看 Arc 搬家指南" },
      },
      {
        question: "預設快速鍵是什麼？可以修改嗎？",
        answer:
          "Mac 上預設是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可到 `chrome://extensions/shortcuts` 修改。",
        firefoxAnswer:
          "Mac 上預設是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可到 `chrome://extensions/shortcuts` 修改。Firefox 中預設是 ⌃ ⇧ K（Mac）或 Alt + K（Windows / Linux），可到 `about:addons` 右上角的齒輪選單修改。",
      },
      {
        question: "設定能在多台裝置之間同步嗎？",
        answer:
          "可以。預設透過瀏覽器帳號同步；開啟 WebDAV（支援堅果雲與自架伺服器）後，還能在不同瀏覽器之間同步圖示與桌布。",
      },
      {
        question: "為什麼在部分頁面按快速鍵，開啟的是新分頁？",
        answer:
          "瀏覽器不允許任何擴充功能在 `chrome://` 設定頁、線上商店等受限頁面上執行，Lumno 無法在這些頁面上顯示命令列，因此會改開新分頁並聚焦搜尋框，這並不是故障。如果想改為開啟瀏覽器本身的新分頁，可以到設定的「一般 → 快速鍵設定 → 在受限頁行為」選擇「遵循瀏覽器設定」。若要在本機 PDF 或 HTML 檔案中使用，請到擴充功能詳細資料頁開啟「允許存取檔案網址」。",
        firefoxAnswer:
          "瀏覽器不允許任何擴充功能在 `chrome://` 設定頁、Firefox 的 `about:` 頁面與線上商店等受限頁面上執行，Lumno 無法在這些頁面上顯示命令列，因此會改開新分頁並聚焦搜尋框，這並不是故障。如果想改為開啟瀏覽器本身的新分頁，可以到設定的「一般 → 快速鍵設定 → 在受限頁行為」選擇「遵循瀏覽器設定」。在 Chromium 核心瀏覽器中，到擴充功能詳細資料頁開啟「允許存取檔案網址」後，本機 PDF 與 HTML 檔案中也能使用。",
      },
      {
        question: "Firefox 版有什麼不同？",
        answer:
          "主要功能和 Chrome 版一致，可從 Firefox 附加元件安裝，Zen、LibreWolf 等 Firefox 系瀏覽器也能使用。受 Firefox 平台限制，暫不支援網頁剪裁與影片自動子母畫面，`about:` 頁面、附加元件網站及本機檔案中也無法叫出命令列。",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "從 Arc 搬家",
      guideLabel: "查看 Arc 搬家指南",
      compareLabel: "功能比較",
      rows: {
        commandBar: "命令列",
        tabSwitcher: "分頁切換器",
        splitView: "分割畫面",
        copyUrl: "複製目前網址",
        pinned: "固定分頁",
        autoPip: "影片子母畫面",
        sidebar: "側邊欄和\u00A0Spaces",
      },
      states: { yes: "有", no: "無" },
    },
    faqMore: { lead: "還有別的疑問？", link: "到說明中心看看", expand: "查看更多" },
    finalDescription: "開源免費，無需註冊，安裝後就能用",

    footerTagline: "開源的瀏覽器命令列與極簡新分頁",
    footerProduct: "產品",
    footerSupport: "支援",
    footerRelease: "近期更新",
    footerReportIssue: "回報問題",
    footerPrivacy: "隱私權政策",
    footerMoreProjects: "更多作品",
    footerFriends: "友站連結",
    footerSocialAria: "追蹤 Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "擴充功能：GPL-3.0",
    footerWebsiteSource: "官網原始碼：MIT",
    languageSelectAria: "選擇語言",
  },
  en: {
    navigationAria: "Primary navigation",
    navFeatures: "Features",
    navRelease: "Release notes",
    navMoreMenuAria: "Open more navigation",
    community: {
      kind: "open",
      label: "Community",
      contactLabel: "Contact",
      contactMenuAria: "Open the author's profiles",
      title: "Lumno community",
      closeLabel: "Close",
      github: { label: "Ask on GitHub", description: "Bugs, ideas and questions, out in the open" },
      x: { label: "Follow on X", description: "Updates from the maker, @kubai087" },
      heroLabel: "GitHub",
      heroAria: "View Lumno's source code on GitHub",
    },
    installLabel: "Install Lumno",
    installLabelShort: "Install",
    installAria: "Open Lumno install options",
    installChromeStoreLabel: "Chrome Web Store",
    installEdgeStoreLabel: "Microsoft Edge Add-ons",
    installFirefoxStoreLabel: "Firefox Add-ons",
    installChromeRecommendation: "Recommended",
    installChromeRecommendationNote: "Faster updates",

    heroTitle: "The whole browser, at your command.",
    heroTitleSerif: { lead: "The whole browser,", accent: "at your command." },
    heroOpenSource: {
      label: "Open source under GPL 3.0",
      aria: "View Lumno's source code on GitHub",
      ariaWithStars: "View Lumno's source code on GitHub ({count} stars)",
    },
    heroDescription:
      "Lumno is a minimal, open-source command bar and a new tab that saves you time.\nPress one shortcut to search your tabs, bookmarks, and history.",
    heroInstallLabel: "Install Lumno — it’s free",
    heroInstallAria: {
      chrome: "Install Lumno for free from the Chrome Web Store",
      edge: "Install Lumno for free from Microsoft Edge Add-ons",
      firefox: "Install Lumno for free from Firefox Add-ons",
    },
    firefoxCopy: {
      browsersLabel: "Works in Chrome, Edge, Firefox, and other Chromium browsers",
    },
    heroDemoAria: "Lumno command bar demo: browser search, site search, and commands",

    commandBar: {
      name: "Command bar",
      eyebrow: "Global search",
      title: "A powerful command bar,\non any page.",
      tabsPart: { title: "Dozens of tabs, all under control", lead: "The tab management you know, now in any browser" },
      search: {
        title: "Tabs, bookmarks, history.\nSearch it all.",
        description: "A few letters of a title or URL are enough, even in the wrong keyboard layout.",
        query: "design",
        mark: "design",
        switchLabel: "Switch",
        openLabel: "New Tab",
        results: [
          { icon: "gh", title: "lumno-web - Website design", detail: "github.com/kubai087/lumno-web", source: "Opened", kind: "tab" },
          { icon: "yt", title: "Design systems in 10 minutes", detail: "YouTube / Design / Watch later", source: "Bookmark", kind: "bookmark" },
          { icon: "wk", title: "User interface design - Wikipedia", detail: "en.wikipedia.org", source: "History", kind: "history" },
          { icon: "rd", title: "r/design - Reddit", detail: "reddit.com/r/design", source: "Frequent", kind: "top" },
        ],
        webTitle: "Search \"design\"",
        webAction: "Search",
      },
      scopes: {
        title: "Search sites or ask AI, straight from the bar",
        description: "Press Tab to choose where to search. Your hands never leave the keyboard.",
        items: {
          site: { title: "Site search", description: "53 sites built in, including Reddit and GitHub. Add your own too." },
          ai: { title: "AI search", description: "Type your prompt and hit Enter to send it right away." },
          aggregate: { title: "Aggregate searches", description: "Search several sites at once with a single query." },
        },
        query: "headphones",
        aggregates: ["Shopping", "Learning"],
        navigateLabel: "Move",
        selectLabel: "Switch",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 2,
      },
      tabWords: { openTabs: "Search open tabs", splitView: "Split View" },
    },
    aiIntent: {
      title: "Select text.\nAsk AI.",
      description: "One click, and AI answers in a background tab.",
    },
    newTab: {
      eyebrow: "New tab",
      title: "Bookmarks and sites,\nready in every new tab.",
      description: "A large collection of built-in wallpapers to brighten every day.",
      screenshotAlt: "Lumno new tab with a wallpaper, search box, and site cards",
      screenshotOpenLabel: "View full size",
      screenshotCloseLabel: "Close full-size view",
      filters: {
        alt: "The Lumno new tab with different filters applied to the same snowy village painting",
        tablistLabel: "Preview wallpaper filters",
        compareLabel: "Drag to compare the original with the filter",
        searchPlaceholder: "Search or type a URL…",
        items: {
          none: { name: "Original", note: "The wallpaper as it is" },
          blur: { name: "Glass blur", note: "Soft focus behind your content" },
          grain: { name: "Grain", note: "Fine, film-like noise" },
          blocks: { name: "Blocks", note: "Rebuilt from pixel tiles" },
          halftone: { name: "Halftone", note: "Print-style dot screen" },
          dither: { name: "Dither", note: "Retro dots in a limited palette" },
          ascii: { name: "ASCII", note: "Shadows or highlights, in type" },
          crt: { name: "CRT", note: "Scanlines, bloom, and curve" },
        },
      },
      wallpapers: {
        label: "Wallpapers",
        title: "Daily wallpapers",
        description: "Curated sources and built-in picks, or upload your own.",
        alt: "The Lumno appearance panel switching between built-in wallpapers",
      },
      dark: {
        label: "Dark mode",
        title: "Dark mode",
        description: "Follows your browser’s theme automatically.",
        alt: "The Lumno new tab in dark mode",
      },
      bookmarks: {
        label: "Bookmarks",
        title: "3 bookmark layouts",
        description: "Nested menus, multi-level folders, or a bar pinned to the top.",
        alt: "Three bookmark layouts on the Lumno new tab: folders, nested menus, and a top bar",
        views: { folder: "Folders", list: "Nested menus", top: "Top bar" },
      },
      dock: {
        label: "Shortcuts",
        title: "Site shortcuts",
        description: "Your most-used sites, with folders to group them.",
        alt: "Shortcut icons magnifying under the pointer",
      },
      clock: {
        label: "Clock",
        title: "Clock",
        description: "Customize its font and display style.",
        alt: "The time above the search box",
      },
      zen: {
        label: "Zen mode",
        title: "Zen mode",
        description: "Your new tab, at its most minimal.",
        alt: "The new tab in Zen mode, with only the search box",
      },
      scene: {
        searchPlaceholder: "Search or type a URL…",
        bookmarksHeading: "Bookmarks",
        sourceLabel: "Source",
        sources: ["Built-in", "Local", "Bing", "Curated"],
        lightLabel: "Light",
        darkLabel: "Dark",
        systemLabel: "Follow system",
        folders: ["Reference", "Guidelines", "Inspiration", "Competitors", "AI research", "Design systems"],
        subfolder: "Icons",
        zenOff: "Zen: Off",
        zenEnter: "Lumno: enter Zen mode",
      },
      wallpaperPart: {
        title: "Seven wallpaper filters, tuned to your taste",
      },
      toolsPart: {
        title: "Minimal or fully loaded, your call",
        lead: "A customizable new tab",
        previous: "Previous",
        next: "Next",
      },
    },
    pageTools: {
      eyebrow: "On the page",
      title: "Ask, preview, watch.\nBrowsing, refined.",
    },
    utilities: {
      clip: { title: "Web Clip", description: "Keep part of a page in a floating window for reference. It stays live." },
      autoPip: {
        title: "Auto Picture-in-Picture",
        description: "Switch tabs and the video keeps playing in a small window.",
      },
      linkPreview: {
        title: "Link preview",
        description: "Shift+click a link to read it without opening a new tab.",
      },
      tabSwitcher: { title: "Tab switcher", description: "Quickly switch between your 5 most recent tabs." },
      progress: {
        title: "Episode tracking",
        description: "Remembers which episode you’re on, so you can pick up where you left off.",
      },
      pinned: { title: "Pinned tab recovery", description: "Brings your pinned tabs back automatically after a restart." },
      openTabs: { title: "Tab list", description: "Search and jump straight to any open tab." },
      splitView: { title: "Split view shortcut", description: "Open any search result right beside the current page." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Top-rated extension,\nbuilt in public.",
      ariaLabel: "Real user reviews from the Chrome Web Store",
      avatarLabel: "{name}’s avatar",
      storeLinkLabel: "Read all reviews",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "Built for privacy\nand security.",
      points: {
        local: "Collects no data",
        source: "Open source under GPL-3.0",
        optional: "Several ways to sync settings",
      },
      art: {
        privacy: {
          title: "Data Lumno collects",
          status: "Not collected",
          items: { history: "Browsing history", bookmarks: "Bookmarks & tabs", searches: "Searches", usage: "Usage stats", location: "Location" },
        },
        sync: {
          browser: "Browser sync",
          webdav: "WebDAV",
          file: "Export file",
        },
      },
      browsersLabel: "Works in Chrome, Edge, and other Chromium browsers",
      browserNames: BROWSER_NAMES,
      githubLabel: "View source on GitHub",
    },
    faqTitle: "Questions,\nanswered.",
    faqAskLabel: "Ask on GitHub",
    faqItems: [
      {
        question: "Is Lumno free? Do I need an account?",
        answer:
          "Completely free, and open source under GPL-3.0 on GitHub. There’s no account to create: install it and start using it.",
      },
      {
        question: "Which browsers are supported?",
        answer:
          "Chromium browsers that install Chrome extensions, including Chrome, Edge, Dia, Brave, and Vivaldi. Safari and Firefox aren’t supported yet. In Dia, you get the command bar but not Lumno’s new tab.",
        firefoxAnswer:
          "Chromium browsers that install Chrome extensions, including Chrome, Edge, Dia, Brave, and Vivaldi, plus Firefox 140 or later and Firefox-based browsers like Zen. Safari isn’t supported yet. In Dia, you get the command bar but not Lumno’s new tab.",
      },
      {
        question: "Does Lumno upload my browsing data?",
        answer:
          "No. Tabs, bookmarks, and history are searched locally. Only when you run a web or AI search is what you type sent to the search engine or AI site you picked.",
      },
      {
        question: "Can I keep my current new tab and just use the command bar?",
        answer:
          "Yes. Leave Lumno on, then turn your other new tab extension off and on again, or reinstall it, so it takes the new tab back. The command bar isn’t affected.",
      },
      {
        question: "Arc has shut down. Can I keep the command bar I’m used to?",
        answer:
          "Yes. Arc shut down on December 22, 2026, but Lumno’s command bar borrows from the way Arc’s worked (the two aren’t affiliated). In Dia, Chrome, or Edge, you can still call it up anytime, search everything in one place, and switch fast. Set the shortcut to ⌘ T and it will feel familiar. You can still import your Arc data into Dia or export it, so don’t uninstall Arc until you’re done.",
        guide: { slug: "arc-command-bar", label: "Read the Arc migration guide" },
      },
      {
        question: "What is the default shortcut? Can I change it?",
        answer:
          "⌘ ⇧ K on Mac and Ctrl + Shift + K on Windows by default. You can change it at `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "⌘ ⇧ K on Mac and Ctrl + Shift + K on Windows by default. You can change it at `chrome://extensions/shortcuts`. In Firefox, it’s ⌃ ⇧ K on Mac and Alt + K on Windows and Linux; change it from the gear menu in `about:addons` under Manage Extension Shortcuts.",
      },
      {
        question: "Can I sync my settings across devices?",
        answer:
          "Yes. Settings sync through your browser account by default. Turn on WebDAV (Nextcloud, a NAS, or your own server) to also sync icons and wallpapers between different browsers.",
      },
      {
        question: "Why does the shortcut open a new tab on some pages?",
        answer:
          "Browsers don’t let any extension run on restricted pages like `chrome://` settings and the Web Store, so Lumno can’t show the command bar there and opens a new tab with the search box instead. That isn’t a bug. To open your browser’s own new tab there, choose “Follow browser setting” under Settings › General › Shortcut Settings › Restricted page behavior. For local PDF and HTML files, turn on “Allow access to file URLs” on the extension’s details page.",
        firefoxAnswer:
          "Browsers don’t let any extension run on restricted pages like `chrome://` settings, Firefox’s `about:` pages, and the add-on stores, so Lumno can’t show the command bar there and opens a new tab with the search box instead. That isn’t a bug. To open your browser’s own new tab there, choose “Follow browser setting” under Settings › General › Shortcut Settings › Restricted page behavior. In Chromium browsers, turn on “Allow access to file URLs” on the extension’s details page to use it in local PDF and HTML files too.",
      },
      {
        question: "How is the Firefox version different?",
        answer:
          "The main features match the Chrome version. Install it from Firefox Add-ons, including in Firefox-based browsers like Zen and LibreWolf. Firefox’s limits mean Web Clip and Auto Picture-in-Picture aren’t available, and the command bar can’t open on `about:` pages, the add-ons site, or local files.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Moving from Arc",
      guideLabel: "Read the Arc migration guide",
      compareLabel: "Feature comparison",
      rows: {
        commandBar: "Command bar",
        tabSwitcher: "Tab switcher",
        splitView: "Split view",
        copyUrl: "Copy the current URL",
        pinned: "Pinned tabs",
        autoPip: "Picture-in-picture",
        sidebar: "Sidebar and Spaces",
      },
      states: { yes: "Yes", no: "No" },
    },
    faqMore: { lead: "Didn’t find your question? ", link: "Browse the Help Center", expand: "More questions" },
    finalDescription: "Free and open source. No account needed.",

    footerTagline: "An open-source command bar and minimalist new tab for your browser.",
    footerProduct: "Product",
    footerSupport: "Support",
    footerRelease: "Release notes",
    footerReportIssue: "Report an issue",
    footerPrivacy: "Privacy policy",
    footerMoreProjects: "More projects",
    footerFriends: "Friends",
    footerSocialAria: "Follow Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "Extension: GPL-3.0",
    footerWebsiteSource: "Website source: MIT",
    languageSelectAria: "Choose language",
  },
  ja: {
    navigationAria: "メインナビゲーション",
    navFeatures: "機能",
    navRelease: "更新履歴",
    navMoreMenuAria: "その他のメニューを開く",
    community: {
      kind: "open",
      label: "コミュニティ",
      contactLabel: "作者に連絡",
      contactMenuAria: "作者のプロフィールを開く",
      title: "Lumno コミュニティ",
      closeLabel: "閉じる",
      github: { label: "GitHub で質問する", description: "不具合、アイデア、質問をオープンに" },
      x: { label: "X でフォロー", description: "作者の最新情報（@kubai087）" },
      heroLabel: "GitHub",
      heroAria: "GitHub で Lumno のソースコードを見る",
    },
    installLabel: "インストール",
    installAria: "Lumno のインストール先を選ぶ",
    installChromeStoreLabel: "Chrome ウェブストア",
    installEdgeStoreLabel: "Microsoft Edge アドオン",
    installFirefoxStoreLabel: "Firefox アドオン",
    installChromeRecommendation: "おすすめ",
    installChromeRecommendationNote: "更新が早い",

    heroTitle: "ブラウザのすべてを、キーひとつで。",
    heroOpenSource: {
      label: "GPL 3.0 オープンソース",
      aria: "GitHub で Lumno のソースコードを見る",
      ariaWithStars: "GitHub で Lumno のソースコードを見る（スター {count} 件）",
    },
    heroDescription:
      "Lumno は、ミニマルなオープンソースのコマンドバーと、時短になる新しいタブです。\nショートカットひとつで、タブ、ブックマーク、履歴を検索できます。",
    heroInstallLabel: "Lumno を無料でインストール",
    heroInstallAria: {
      chrome: "Chrome ウェブストアから Lumno を無料でインストール",
      edge: "Microsoft Edge アドオンから Lumno を無料でインストール",
      firefox: "Firefox アドオンから Lumno を無料でインストール",
    },
    firefoxCopy: {
      browsersLabel: "Chrome、Edge、Firefox と、ほとんどの Chromium 系ブラウザで使えます",
    },
    heroDemoAria: "Lumno コマンドバーのデモ：ブラウザ内検索、サイト内検索、コマンド",

    commandBar: {
      name: "コマンドバー",
      eyebrow: "グローバル検索",
      title: "どのページでも、強力なコマンドバーを一発起動",
      tabsPart: { title: "タブが増えても、きちんと管理", lead: "いつものタブ管理を、どのブラウザでも" },
      search: {
        title: "タブ、ブックマーク、履歴\nなんでも検索",
        description: "全角・半角の違いを問わず、タイトルや URL からすばやく一致。",
        query: "デザイン",
        mark: "デザイン",
        switchLabel: "切り替え",
        openLabel: "新規",
        results: [
          { icon: "gh", title: "lumno-web - Webサイトのデザイン", detail: "github.com/kubai087/lumno-web", source: "開いている", kind: "tab" },
          { icon: "yt", title: "10分でわかるデザインシステム", detail: "YouTube / デザイン / 後で見る", source: "ブックマーク", kind: "bookmark" },
          { icon: "wk", title: "ユーザーインターフェースデザイン - Wikipedia", detail: "ja.wikipedia.org", source: "履歴", kind: "history" },
          { icon: "rd", title: "Reddit - デザインの話題", detail: "reddit.com/r/design", source: "よく使う", kind: "top" },
        ],
        webTitle: "「デザイン」を検索",
        webAction: "検索",
      },
      scopes: {
        title: "サイト検索も AI 質問も、キーひとつで",
        description: "軽快な Tab パネル。キーボードから手を離さずに完結。",
        items: {
          site: { title: "サイト内検索", description: "YouTube や GitHub など 53 サイトを内蔵。追加も自在。" },
          ai: { title: "AI検索", description: "プロンプトを入力し、Enter でそのまま送信。" },
          aggregate: { title: "一括検索", description: "一度の検索で複数サイトの結果をまとめて表示。" },
        },
        query: "ヘッドホン",
        aggregates: ["買い物", "学習"],
        navigateLabel: "移動",
        selectLabel: "切替",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 1,
      },
      tabWords: { openTabs: "開いているタブを検索", splitView: "分割ビューで開く" },
    },
    aiIntent: {
      title: "文字を選んで、そのまま AI に",
      description: "ワンクリックで、AI が裏のタブで答えます。",
    },
    newTab: {
      eyebrow: "新しいタブ",
      title: "開いてすぐ、ブックマーク",
      description: "豊富な壁紙を内蔵し、毎日新鮮な気分に。",
      screenshotAlt: "Lumno の新しいタブ：壁紙、検索ボックス、よく使うサイトのカード",
      screenshotOpenLabel: "拡大して見る",
      screenshotCloseLabel: "拡大表示を閉じる",
      filters: {
        alt: "雪の村を描いた同じ油絵の壁紙に、さまざまなフィルターをかけた Lumno の新しいタブ",
        tablistLabel: "壁紙フィルターのプレビューを切り替え",
        compareLabel: "ドラッグして元の画像とフィルターを比較",
        searchPlaceholder: "検索またはURLを入力…",
        items: {
          none: { name: "オフ", note: "壁紙をそのままの姿で" },
          blur: { name: "すりガラス", note: "背景をぼかして、文字を読みやすく" },
          grain: { name: "粒子", note: "フィルムのような細かい粒子" },
          blocks: { name: "ブロック", note: "画面をピクセルで組み直す" },
          halftone: { name: "網点", note: "印刷物のようなドットの網" },
          dither: { name: "ディザ", note: "少ない色数で描くレトロな質感" },
          ascii: { name: "ASCII", note: "暗部や明部を文字で描き直す" },
          crt: { name: "CRT", note: "走査線、にじみ、画面の湾曲" },
        },
      },
      wallpapers: {
        label: "壁紙",
        title: "毎日替わる壁紙",
        description: "厳選ソースと内蔵壁紙に加え、好きな画像も設定可能。",
        alt: "Lumno の外観設定パネルで内蔵の壁紙を切り替えているところ",
      },
      dark: {
        label: "ダークモード",
        title: "ダークモード",
        description: "ブラウザに合わせて自動で切り替え。",
        alt: "ダークモードの Lumno の新しいタブ",
      },
      bookmarks: {
        label: "ブックマーク",
        title: "3 つのブックマーク表示",
        description: "多階層リスト、多層フォルダ、上部バー固定に対応。",
        alt: "Lumno の新しいタブの 3 つのブックマーク表示：多層フォルダ、多階層リスト、上部ブックマークバー",
        views: { folder: "多層フォルダ", list: "多階層リスト", top: "上部バー" },
      },
      dock: {
        label: "ショートカット",
        title: "サイトショートカット",
        description: "よく使うサイトを一覧表示。フォルダ分けにも対応。",
        alt: "ポインタを合わせると拡大するショートカットのアイコン",
      },
      clock: {
        label: "時計",
        title: "時計",
        description: "フォントや表示スタイルを自在にカスタマイズ。",
        alt: "検索ボックスの上に表示された時計",
      },
      zen: {
        label: "Zen モード",
        title: "Zen モード",
        description: "もっともミニマルな新しいタブに。",
        alt: "検索ボックスだけになった Zen モードの新しいタブ",
      },
      scene: {
        searchPlaceholder: "検索またはURLを入力…",
        bookmarksHeading: "ブックマーク",
        sourceLabel: "ソース",
        sources: ["内蔵", "この端末", "Bing", "厳選"],
        lightLabel: "ライト",
        darkLabel: "ダーク",
        systemLabel: "システムに従う",
        folders: ["参考資料", "ガイドライン", "インスピレーション", "競合調査", "AI リサーチ", "デザインシステム"],
        subfolder: "アイコン",
        zenOff: "Zen：オフ",
        zenEnter: "Lumno：Zen モードに切り替え",
      },
      wallpaperPart: {
        title: "7 つのカスタムフィルターで、自分だけのスタートページに",
      },
      toolsPart: {
        title: "シンプルも多機能も、思いのまま",
        lead: "あなた好みの新しいタブ",
        previous: "前へ",
        next: "次へ",
      },
    },
    pageTools: {
      eyebrow: "ページ上のツール",
      title: "質問もプレビューも、ブラウザがもっと心地よく",
    },
    utilities: {
      clip: { title: "Webクリップ", description: "ページの一部を小窓に表示し、見比べながら作業できます。" },
      autoPip: {
        title: "自動ピクチャー・イン・ピクチャー",
        description: "タブを切り替えても、動画は小窓で再生を続けます。",
      },
      linkPreview: { title: "リンクプレビュー", description: "Shift を押しながらクリックすると、タブを開かずに中身を確認できます。" },
      tabSwitcher: { title: "タブ切り替え", description: "直近で開いた 5 つのタブをすばやく切り替え。" },
      progress: {
        title: "進捗カード",
        description: "どこまで見たかを自動で記録し、続きから見られます。",
      },
      pinned: { title: "タブ復元", description: "再起動後に固定タブを自動で復元。" },
      openTabs: { title: "タブ一覧", description: "開いているタブを検索してそのまま移動。" },
      splitView: { title: "ショートカット分割", description: "検索結果をワンキーで分割ビュー表示。" },
    },
    reviews: {
      eyebrow: "Chrome ウェブストア",
      title: "高評価の拡張機能、Build\u00A0In\u00A0Public",
      ariaLabel: "Chrome ウェブストアに寄せられたユーザーレビュー",
      avatarLabel: "{name} のアバター",
      storeLinkLabel: "すべてのレビューを見る",
      quotes: ["「", "」"],
    },
    openSource: {
      title: "プライバシーと安全を大切に",
      points: {
        local: "データは一切収集しません",
        source: "GPL-3.0 のオープンソース",
        optional: "設定の同期方法を選べる",
      },
      art: {
        privacy: {
          title: "Lumno が収集するデータ",
          status: "収集しない",
          items: { history: "閲覧履歴", bookmarks: "ブックマークとタブ", searches: "検索内容", usage: "利用統計", location: "位置情報" },
        },
        sync: {
          browser: "ブラウザ同期",
          webdav: "WebDAV",
          file: "ファイルに書き出し",
        },
      },
      browsersLabel: "Chrome、Edge をはじめ、ほとんどの Chromium 系ブラウザで使えます",
      browserNames: BROWSER_NAMES,
      githubLabel: "GitHub でソースを見る",
    },
    faqTitle: "よくある質問",
    faqAskLabel: "GitHub で質問する",
    faqItems: [
      {
        question: "Lumno は無料ですか？ 登録は必要ですか？",
        answer:
          "完全に無料です。ソースコードは GPL-3.0 ライセンスで GitHub に公開しています。アカウントの仕組みはないので、インストールすればすぐに使えます。",
      },
      {
        question: "どのブラウザで使えますか？",
        answer:
          "Chrome、Edge、Dia、Brave、Vivaldi など、Chrome 拡張機能を入れられる Chromium 系ブラウザで使えます。Safari と Firefox には未対応です。Dia ではコマンドバーは使えますが、Lumno の新しいタブは使えません。",
        firefoxAnswer:
          "Chrome、Edge、Dia、Brave、Vivaldi など、Chrome 拡張機能を入れられる Chromium 系ブラウザに加え、Firefox 140 以降と Zen などの Firefox 系ブラウザで使えます。Safari には未対応です。Dia ではコマンドバーは使えますが、Lumno の新しいタブは使えません。",
      },
      {
        question: "閲覧データがアップロードされることはありますか？",
        answer:
          "ありません。タブ、ブックマーク、履歴はすべて端末内で検索します。Web 検索や AI 検索をしたときだけ、入力した内容があなたの選んだ検索エンジンや AI サイトに送られます。",
      },
      {
        question: "今の新しいタブはそのままで、コマンドバーだけ使えますか？",
        answer:
          "はい。Lumno をオンにしたまま、使っていた新しいタブの拡張機能を入れ直せば、新しいタブはそちらに戻ります。コマンドバーには影響しません。",
      },
      {
        question: "Arc の提供が終了しましたが、いつものコマンドバーは使えますか？",
        answer:
          "使えます。Arc は 2026年12月22日に提供を終了しましたが、Lumno の操作感は Arc を参考にしています（Arc とは無関係です）。Dia、Chrome、Edge でもいつでもコマンドバーを呼び出し、まとめて検索して素早く切り替えられます。ショートカットを ⌘ T に変えれば、Arc と同じ感覚で使えます。Arc のデータは今も Dia に読み込むか書き出せます。終わるまで Arc はアンインストールしないでください。",
        guide: { slug: "arc-command-bar", label: "Arc からの移行ガイドを見る" },
      },
      {
        question: "初期設定のショートカットは？ 変更できますか？",
        answer:
          "初期設定は Mac が ⌘ ⇧ K、Windows が Ctrl + Shift + K です。`chrome://extensions/shortcuts` で変更できます。",
        firefoxAnswer:
          "初期設定は Mac が ⌘ ⇧ K、Windows が Ctrl + Shift + K です。`chrome://extensions/shortcuts` で変更できます。Firefox では Mac が ⌃ ⇧ K、Windows と Linux が Alt + K で、`about:addons` の歯車メニューから変更できます。",
      },
      {
        question: "設定は複数のデバイスで同期できますか？",
        answer:
          "できます。初期設定ではブラウザのアカウントで同期されます。WebDAV（NAS や自前のサーバーなど）をオンにすると、アイコンや壁紙も別のブラウザ間で同期できます。",
      },
      {
        question: "ページによって、ショートカットで新しいタブが開くのはなぜですか？",
        answer:
          "`chrome://` の設定ページやウェブストアなどの制限ページでは、ブラウザが拡張機能の動作を許可していません。そのため Lumno はコマンドバーを表示できず、代わりに新しいタブで検索ボックスを開きます。不具合ではありません。ブラウザ本来の新しいタブを開きたい場合は、設定の「一般 → キー設定 → 制限ページでの動作」で「ブラウザ設定に従う」を選んでください。ローカルの PDF や HTML ファイルで使うには、拡張機能の詳細ページで「ファイルの URL へのアクセスを許可する」をオンにしてください。",
        firefoxAnswer:
          "`chrome://` の設定ページ、Firefox の `about:` ページ、拡張機能ストアなどの制限ページでは、ブラウザが拡張機能の動作を許可していません。そのため Lumno はコマンドバーを表示できず、代わりに新しいタブで検索ボックスを開きます。不具合ではありません。ブラウザ本来の新しいタブを開きたい場合は、設定の「一般 → キー設定 → 制限ページでの動作」で「ブラウザ設定に従う」を選んでください。Chromium 系ブラウザでは、拡張機能の詳細ページで「ファイルの URL へのアクセスを許可する」をオンにすると、ローカルの PDF や HTML ファイルでも使えます。",
      },
      {
        question: "Firefox 版は何が違いますか？",
        answer:
          "主な機能は Chrome 版と同じで、Firefox アドオンからインストールできます。Zen や LibreWolf などの Firefox 系ブラウザでも使えます。Firefox の制限により、Webクリップと自動ピクチャー・イン・ピクチャーは使えず、`about:` ページ、アドオンサイト、ローカルファイルではコマンドバーを開けません。",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Arc からの移行",
      guideLabel: "Arc からの移行ガイドを見る",
      compareLabel: "機能比較",
      rows: {
        commandBar: "コマンドバー",
        tabSwitcher: "タブスイッチャー",
        splitView: "分割ビュー",
        copyUrl: "現在の URL をコピー",
        pinned: "固定タブ",
        autoPip: "ピクチャー イン ピクチャー",
        sidebar: "サイドバーと Spaces",
      },
      states: { yes: "あり", no: "なし" },
    },
    faqMore: { lead: "お探しの質問が見つかりませんか？", link: "ヘルプセンターを見る", expand: "もっと見る" },
    finalDescription: "無料のオープンソース。登録は不要です。",

    footerTagline: "ブラウザのためのオープンソースのコマンドバーと、シンプルな新しいタブ。",
    footerProduct: "製品",
    footerSupport: "サポート",
    footerRelease: "更新履歴",
    footerReportIssue: "不具合を報告",
    footerPrivacy: "プライバシーポリシー",
    footerMoreProjects: "その他の作品",
    footerFriends: "友だちのサイト",
    footerSocialAria: "Lumno をフォロー",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "拡張機能：GPL-3.0",
    footerWebsiteSource: "サイトのソースコード：MIT",
    languageSelectAria: "言語を選択",
  },
  ko: {
    navigationAria: "주 메뉴",
    navFeatures: "기능",
    navRelease: "업데이트 내역",
    navMoreMenuAria: "메뉴 더 보기",
    community: {
      kind: "open",
      label: "커뮤니티",
      contactLabel: "개발자에게 연락",
      contactMenuAria: "개발자 프로필 열기",
      title: "Lumno 커뮤니티",
      closeLabel: "닫기",
      github: { label: "GitHub에서 질문하기", description: "버그, 아이디어, 질문을 공개적으로" },
      x: { label: "X에서 팔로우", description: "만든 사람의 새 소식(@kubai087)" },
      heroLabel: "GitHub",
      heroAria: "GitHub에서 Lumno 소스 코드 보기",
    },
    installLabel: "Lumno 설치",
    installAria: "Lumno 설치 옵션 열기",
    installChromeStoreLabel: "Chrome 웹 스토어",
    installEdgeStoreLabel: "Microsoft Edge 추가 기능",
    installFirefoxStoreLabel: "Firefox 부가 기능",
    installChromeRecommendation: "추천",
    installChromeRecommendationNote: "업데이트가 더 빨라요",

    heroTitle: "브라우저의 모든 것, 검색 한 번으로",
    heroOpenSource: {
      label: "GPL 3.0 오픈 소스",
      aria: "GitHub에서 Lumno 소스 코드 보기",
      ariaWithStars: "GitHub에서 Lumno 소스 코드 보기 (스타 {count}개)",
    },
    heroDescription:
      "Lumno는 미니멀한 오픈소스 커맨드 바와 작업 효율을 높이는 새 탭 확장 프로그램입니다.\n단축키 하나로 탭, 북마크, 방문 기록을 검색합니다.",
    heroInstallLabel: "Lumno 무료 설치",
    heroInstallAria: {
      chrome: "Chrome 웹 스토어에서 Lumno 무료 설치",
      edge: "Microsoft Edge 추가 기능에서 Lumno 무료 설치",
      firefox: "Firefox 부가 기능에서 Lumno 무료 설치",
    },
    firefoxCopy: {
      browsersLabel: "Chrome, Edge, Firefox와 대부분의 Chromium 기반 브라우저에서 작동합니다",
    },
    heroDemoAria: "Lumno 커맨드 바 데모: 브라우저 검색, 사이트 내 검색, 명령어",

    commandBar: {
      name: "커맨드 바",
      eyebrow: "통합 검색",
      title: "어느 페이지에서든, 강력한 커맨드 바를 한 번에",
      tabsPart: { title: "탭이 많아져도 손쉽게 관리", lead: "익숙한 탭 관리 기능을 어떤 브라우저에서나 그대로" },
      search: {
        title: "탭, 북마크, 방문 기록\n무엇이든 검색",
        description: "초성 검색과 한영 오타 입력까지 지원합니다.",
        query: "디자인",
        mark: "디자인",
        switchLabel: "전환",
        openLabel: "새 탭",
        results: [
          { icon: "gh", title: "lumno-web - 웹사이트 디자인", detail: "github.com/kubai087/lumno-web", source: "열린 탭", kind: "tab" },
          { icon: "yt", title: "10분 만에 이해하는 디자인 시스템", detail: "YouTube / 디자인 / 나중에 볼 동영상", source: "북마크", kind: "bookmark" },
          { icon: "wk", title: "사용자 인터페이스 디자인 - 위키백과", detail: "ko.wikipedia.org", source: "방문 기록", kind: "history" },
          { icon: "rd", title: "Reddit - 디자인 이야기", detail: "reddit.com/r/design", source: "자주 방문", kind: "top" },
        ],
        webTitle: "\"디자인\" 검색",
        webAction: "검색",
      },
      scopes: {
        title: "사이트 검색과 AI 질문을 한 번에",
        description: "매끄러운 Tab 패널, 키보드에서 손을 떼지 마세요.",
        items: {
          site: { title: "사이트 검색", description: "YouTube, GitHub 등 53개 사이트 내장, 직접 추가도 가능." },
          ai: { title: "AI 검색", description: "프롬프트를 입력하고 Enter 한 번으로 바로 전송." },
          aggregate: { title: "통합 검색", description: "한 번의 검색으로 여러 사이트의 결과를 동시에 확인." },
        },
        query: "헤드폰",
        aggregates: ["쇼핑", "공부"],
        navigateLabel: "이동",
        selectLabel: "전환",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 1,
      },
      tabWords: { openTabs: "열린 탭 검색", splitView: "분할 화면으로 열기" },
    },
    aiIntent: {
      title: "텍스트를 선택하고, 바로 AI에게",
      description: "클릭 한 번이면 AI가 백그라운드 탭에서 답합니다.",
    },
    newTab: {
      eyebrow: "새 탭",
      title: "북마크와 자주 가는 사이트, 열면 바로",
      description: "풍부한 기본 배경화면으로 매일 새로운 기분을.",
      screenshotAlt: "Lumno 새 탭: 배경화면, 검색창, 사이트 카드",
      screenshotOpenLabel: "크게 보기",
      screenshotCloseLabel: "크게 보기 닫기",
      filters: {
        alt: "같은 눈 내린 마을 유화 배경화면에 여러 필터를 적용한 Lumno 새 탭",
        tablistLabel: "배경화면 필터 미리 보기",
        compareLabel: "드래그해서 원본과 필터 비교",
        searchPlaceholder: "검색하거나 URL 입력…",
        items: {
          none: { name: "원본", note: "배경화면 그대로" },
          blur: { name: "유리 블러", note: "배경을 흐리게 해 콘텐츠를 또렷하게" },
          grain: { name: "그레인", note: "필름 같은 고운 입자" },
          blocks: { name: "블록", note: "픽셀 타일로 다시 쌓은 화면" },
          halftone: { name: "망점", note: "인쇄물 같은 점 패턴" },
          dither: { name: "디더", note: "적은 색으로 표현한 레트로 질감" },
          ascii: { name: "ASCII", note: "어두운 곳이나 밝은 곳을 문자로" },
          crt: { name: "CRT", note: "주사선, 번짐, 휘어진 화면" },
        },
      },
      wallpapers: {
        label: "배경화면",
        title: "매일 바뀌는 배경화면",
        description: "엄선된 소스와 기본 배경화면, 직접 설정도 가능.",
        alt: "내장 배경화면을 바꾸는 Lumno 모양 설정 패널",
      },
      dark: {
        label: "다크 모드",
        title: "다크 모드",
        description: "브라우저 설정에 맞춰 자동 전환.",
        alt: "다크 모드의 Lumno 새 탭",
      },
      bookmarks: {
        label: "북마크",
        title: "3가지 북마크 레이아웃",
        description: "다단계 목록, 중첩 폴더, 상단 고정 바 지원.",
        alt: "Lumno 새 탭의 세 가지 북마크 레이아웃: 폴더, 중첩 메뉴, 상단 북마크바",
        views: { folder: "폴더", list: "중첩 메뉴", top: "상단 바" },
      },
      dock: {
        label: "바로가기",
        title: "사이트 바로가기",
        description: "자주 가는 사이트를 표시하고 폴더도 추가.",
        alt: "마우스를 올리면 커지는 바로가기 아이콘",
      },
      clock: {
        label: "시계",
        title: "시계",
        description: "글꼴과 표시 스타일을 자유롭게 변경.",
        alt: "검색창 위에 표시된 시계",
      },
      zen: {
        label: "Zen 모드",
        title: "Zen 모드",
        description: "가장 미니멀한 새 탭 화면.",
        alt: "검색창만 남은 Zen 모드의 새 탭",
      },
      scene: {
        searchPlaceholder: "검색하거나 URL 입력…",
        bookmarksHeading: "북마크",
        sourceLabel: "소스",
        sources: ["기본 제공", "로컬", "Bing", "추천"],
        lightLabel: "라이트",
        darkLabel: "다크",
        systemLabel: "시스템 설정 따르기",
        folders: ["참고 자료", "가이드라인", "영감", "경쟁사", "AI 리서치", "디자인 시스템"],
        subfolder: "아이콘",
        zenOff: "Zen: 꺼짐",
        zenEnter: "Lumno: Zen 모드 시작",
      },
      wallpaperPart: {
        title: "7가지 커스텀 필터로 나만의 시작 페이지를",
      },
      toolsPart: {
        title: "미니멀하게도, 실용적으로도",
        lead: "나만의 새 탭",
        previous: "이전",
        next: "다음",
      },
    },
    pageTools: {
      eyebrow: "페이지 도구",
      title: "질문부터 영상까지, 브라우징이 더 우아하게",
    },
    utilities: {
      clip: { title: "웹 클립", description: "페이지 일부를 작은 창에 띄워 비교하며 봅니다. 내용은 실시간으로 바뀝니다." },
      autoPip: {
        title: "자동 PIP",
        description: "탭을 바꿔도 동영상은 작은 창에서 계속 재생됩니다.",
      },
      linkPreview: { title: "링크 미리보기", description: "Shift를 누른 채 클릭하면 새 탭을 열지 않고 볼 수 있습니다." },
      tabSwitcher: { title: "탭 전환기", description: "최근에 방문한 탭 5개를 빠르게 전환합니다." },
      progress: {
        title: "진도 카드",
        description: "어디까지 봤는지 자동으로 기록해 이어서 볼 수 있습니다.",
      },
      pinned: { title: "탭 복원", description: "재시작 후 고정된 탭을 자동으로 복원합니다." },
      openTabs: { title: "탭 목록", description: "열려 있는 모든 탭을 검색하고 바로 이동합니다." },
      splitView: { title: "단축키 분할 화면", description: "검색 결과를 단축키 하나로 분할 화면에서 엽니다." },
    },
    reviews: {
      eyebrow: "Chrome 웹 스토어",
      title: "높은 평점의 확장 프로그램, Build\u00A0In\u00A0Public",
      ariaLabel: "Chrome 웹 스토어 실제 사용자 리뷰",
      avatarLabel: "{name} 님의 프로필 사진",
      storeLinkLabel: "리뷰 모두 보기",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "개인정보와 보안을 최우선으로",
      points: {
        local: "데이터를 전혀 수집하지 않음",
        source: "GPL-3.0 오픈 소스",
        optional: "설정 동기화 방식 선택 가능",
      },
      art: {
        privacy: {
          title: "Lumno가 수집하는 데이터",
          status: "수집 안 함",
          items: { history: "방문 기록", bookmarks: "북마크와 탭", searches: "검색어", usage: "사용 통계", location: "위치 정보" },
        },
        sync: {
          browser: "브라우저 동기화",
          webdav: "WebDAV",
          file: "파일로 내보내기",
        },
      },
      browsersLabel: "Chrome, Edge 등 대부분의 Chromium 기반 브라우저에서 작동합니다",
      browserNames: BROWSER_NAMES,
      githubLabel: "GitHub에서 소스 보기",
    },
    faqTitle: "자주 묻는 질문",
    faqAskLabel: "GitHub에 질문하기",
    faqItems: [
      {
        question: "Lumno는 무료인가요? 가입해야 하나요?",
        answer:
          "완전히 무료이며, GitHub에 GPL-3.0 라이선스로 소스 코드가 공개되어 있습니다. 따로 계정이 없어서 설치하면 바로 쓸 수 있습니다.",
      },
      {
        question: "어떤 브라우저를 지원하나요?",
        answer:
          "Chrome, Edge, Dia, Brave, Vivaldi 등 Chrome 확장 프로그램을 설치할 수 있는 Chromium 기반 브라우저를 지원합니다. Safari와 Firefox는 아직 지원하지 않습니다. Dia에서는 커맨드 바만 쓸 수 있고 Lumno 새 탭은 쓸 수 없습니다.",
        firefoxAnswer:
          "Chrome, Edge, Dia, Brave, Vivaldi 등 Chrome 확장 프로그램을 설치할 수 있는 Chromium 기반 브라우저와 Firefox 140 이상, Zen 같은 Firefox 기반 브라우저를 지원합니다. Safari는 아직 지원하지 않습니다. Dia에서는 커맨드 바만 쓸 수 있고 Lumno 새 탭은 쓸 수 없습니다.",
      },
      {
        question: "Lumno가 제 방문 기록을 업로드하나요?",
        answer:
          "아니요. 탭, 북마크, 방문 기록은 모두 기기 안에서 검색합니다. 웹 검색이나 AI 검색을 할 때만 입력한 내용이 사용자가 고른 검색 엔진이나 AI 사이트로 전송됩니다.",
      },
      {
        question: "지금 쓰는 새 탭은 그대로 두고 커맨드 바만 쓸 수 있나요?",
        answer:
          "네. Lumno를 켜 둔 채로 기존 새 탭 확장 프로그램을 다시 설치하면 새 탭이 그쪽으로 돌아갑니다. 커맨드 바에는 영향이 없습니다.",
      },
      {
        question: "Arc 서비스가 종료되었는데, 익숙한 커맨드 바를 계속 쓸 수 있나요?",
        answer:
          "네. Arc는 2026년 12월 22일에 서비스를 종료했지만, Lumno는 Arc의 사용 방식을 참고했습니다(Arc와는 관련이 없습니다). Dia, Chrome, Edge에서도 언제든 커맨드 바를 불러 한곳에서 검색하고 빠르게 전환할 수 있습니다. 단축키를 ⌘ T로 바꾸면 Arc와 같은 손맛 그대로입니다. Arc 데이터는 지금도 Dia로 가져오거나 내보낼 수 있으니, 끝날 때까지 Arc를 삭제하지 마세요.",
        guide: { slug: "arc-command-bar", label: "Arc 이전 가이드 보기" },
      },
      {
        question: "기본 단축키는 무엇인가요? 바꿀 수 있나요?",
        answer:
          "기본값은 Mac에서 ⌘ ⇧ K, Windows에서 Ctrl + Shift + K입니다. `chrome://extensions/shortcuts`에서 바꿀 수 있습니다.",
        firefoxAnswer:
          "기본값은 Mac에서 ⌘ ⇧ K, Windows에서 Ctrl + Shift + K입니다. `chrome://extensions/shortcuts`에서 바꿀 수 있습니다. Firefox에서는 Mac에서 ⌃ ⇧ K, Windows와 Linux에서 Alt + K이며, `about:addons`의 톱니바퀴 메뉴에서 바꿀 수 있습니다.",
      },
      {
        question: "여러 기기에서 설정을 동기화할 수 있나요?",
        answer:
          "네. 기본적으로 브라우저 계정으로 동기화됩니다. WebDAV(NAS나 직접 운영하는 서버 등)를 켜면 아이콘과 배경화면도 다른 브라우저 사이에서 동기화할 수 있습니다.",
      },
      {
        question: "일부 페이지에서 단축키를 누르면 새 탭이 열리는 이유는 무엇인가요?",
        answer:
          "브라우저는 `chrome://` 설정 페이지나 웹 스토어 같은 제한된 페이지에서 확장 프로그램 실행을 막기 때문에, Lumno는 그곳에 커맨드 바를 띄우지 못하고 대신 새 탭에서 검색창을 엽니다. 오류가 아닙니다. 브라우저 자체의 새 탭을 열고 싶다면 Settings › General › Shortcut Settings › Restricted page behavior에서 ‘Follow browser setting’을 선택하세요. 로컬 PDF나 HTML 파일에서 쓰려면 확장 프로그램 세부정보 페이지에서 ‘파일 URL에 대한 액세스 허용’을 켜세요.",
        firefoxAnswer:
          "브라우저는 `chrome://` 설정 페이지, Firefox의 `about:` 페이지, 확장 프로그램 스토어 같은 제한된 페이지에서 확장 프로그램 실행을 막기 때문에, Lumno는 그곳에 커맨드 바를 띄우지 못하고 대신 새 탭에서 검색창을 엽니다. 오류가 아닙니다. 브라우저 자체의 새 탭을 열고 싶다면 Settings › General › Shortcut Settings › Restricted page behavior에서 ‘Follow browser setting’을 선택하세요. Chromium 브라우저에서는 확장 프로그램 세부정보 페이지에서 ‘파일 URL에 대한 액세스 허용’을 켜면 로컬 PDF나 HTML 파일에서도 쓸 수 있습니다.",
      },
      {
        question: "Firefox 버전은 무엇이 다른가요?",
        answer:
          "주요 기능은 Chrome 버전과 같습니다. Firefox 부가 기능에서 설치할 수 있고, Zen, LibreWolf 같은 Firefox 기반 브라우저에서도 쓸 수 있습니다. Firefox의 제약으로 웹 클립과 자동 PIP는 쓸 수 없고, `about:` 페이지, 부가 기능 사이트, 로컬 파일에서는 커맨드 바를 열 수 없습니다.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Arc에서 옮겨오기",
      guideLabel: "Arc 이전 가이드 보기",
      compareLabel: "기능 비교",
      rows: {
        commandBar: "커맨드 바",
        tabSwitcher: "탭 전환기",
        splitView: "분할 화면",
        copyUrl: "현재 URL 복사",
        pinned: "고정 탭",
        autoPip: "PIP 모드",
        sidebar: "사이드바와 Spaces",
      },
      states: { yes: "있음", no: "없음" },
    },
    faqMore: { lead: "찾는 질문이 없나요? ", link: "도움말 센터 보기", expand: "더 보기" },
    finalDescription: "무료 오픈 소스, 가입도 필요 없습니다.",

    footerTagline: "오픈 소스 브라우저 커맨드 바와 미니멀한 새 탭.",
    footerProduct: "제품",
    footerSupport: "지원",
    footerRelease: "업데이트 내역",
    footerReportIssue: "문제 신고",
    footerPrivacy: "개인정보처리방침",
    footerMoreProjects: "다른 작품",
    footerFriends: "친구 사이트",
    footerSocialAria: "Lumno 팔로우",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "확장 프로그램: GPL-3.0",
    footerWebsiteSource: "웹사이트 소스 코드: MIT",
    languageSelectAria: "언어 선택",
  },
  de: {
    navigationAria: "Hauptnavigation",
    navFeatures: "Funktionen",
    navRelease: "Versionshinweise",
    navMoreMenuAria: "Weitere Links öffnen",
    community: {
      kind: "open",
      label: "Community",
      contactLabel: "Kontakt",
      contactMenuAria: "Profile des Entwicklers öffnen",
      title: "Lumno-Community",
      closeLabel: "Schließen",
      github: { label: "Auf GitHub fragen", description: "Fehler, Ideen und Fragen – öffentlich" },
      x: { label: "Auf X folgen", description: "Neues vom Entwickler, @kubai087" },
      heroLabel: "GitHub",
      heroAria: "Lumnos Quellcode auf GitHub ansehen",
    },
    installLabel: "Installieren",
    installAria: "Installationsoptionen für Lumno öffnen",
    installChromeStoreLabel: "Chrome Web Store",
    installEdgeStoreLabel: "Microsoft Edge-Add-ons",
    installFirefoxStoreLabel: "Firefox-Add-ons",
    installChromeRecommendation: "Empfohlen",
    installChromeRecommendationNote: "Schnellere Updates",

    heroTitle: "Dein Browser, auf Befehl.",
    heroTitleSerif: { lead: "Dein Browser,", accent: "auf Befehl." },
    heroOpenSource: {
      label: "Open Source unter GPL 3.0",
      aria: "Lumnos Quellcode auf GitHub ansehen",
      ariaWithStars: "Lumnos Quellcode auf GitHub ansehen ({count} Sterne)",
    },
    heroDescription:
      "Lumno ist eine schlanke Open-Source-Befehlsleiste mit zeitsparendem neuen Tab.\nEin Kürzel durchsucht Tabs, Lesezeichen und Verlauf.",
    heroInstallLabel: "Lumno kostenlos installieren",
    heroInstallAria: {
      chrome: "Lumno kostenlos im Chrome Web Store installieren",
      edge: "Lumno kostenlos über Microsoft Edge-Add-ons installieren",
      firefox: "Lumno kostenlos über Firefox-Add-ons installieren",
    },
    firefoxCopy: {
      browsersLabel: "Läuft in Chrome, Edge, Firefox und den meisten Chromium-Browsern",
    },
    heroDemoAria: "Demo der Lumno-Befehlsleiste: Browsersuche, Seitensuche und Befehle",

    commandBar: {
      name: "Befehlsleiste",
      eyebrow: "Globale Suche",
      title: "Eine starke Befehlsleiste,\nauf jeder Seite.",
      tabsPart: { title: "Viele Tabs, alle im Griff", lead: "Die Tab-Verwaltung, die du kennst – in jedem Browser" },
      search: {
        title: "Tabs, Lesezeichen, Verlauf.\nAlles durchsuchen.",
        description: "Findet Titel und URLs – auch ohne Umlaute oder bei falschem Layout.",
        query: "design",
        mark: "design",
        switchLabel: "Wechseln",
        openLabel: "Neuer Tab",
        results: [
          { icon: "gh", title: "lumno-web - Website-Design", detail: "github.com/kubai087/lumno-web", source: "Geöffnet", kind: "tab" },
          { icon: "yt", title: "Designsysteme in 10 Minuten", detail: "YouTube / Design / Später ansehen", source: "Lesezeichen", kind: "bookmark" },
          { icon: "wk", title: "Interfacedesign – Wikipedia", detail: "de.wikipedia.org", source: "Verlauf", kind: "history" },
          { icon: "rd", title: "r/design - Reddit", detail: "reddit.com/r/design", source: "Häufig", kind: "top" },
        ],
        webTitle: "Nach „design“ suchen",
        webAction: "Suchen",
      },
      scopes: {
        title: "Websites & KI auf Knopfdruck",
        description: "Flüssiges Tab-Panel – die Hände bleiben auf der Tastatur.",
        items: {
          site: { title: "Websitesuche", description: "53 Websites wie Reddit und GitHub integriert, plus eigene." },
          ai: { title: "KI-Suche", description: "Prompt eingeben und mit Enter direkt absenden." },
          aggregate: { title: "Sammelsuchen", description: "Ergebnisse mehrerer Websites in einer Suche abrufen." },
        },
        query: "Kopfhörer",
        aggregates: ["Einkaufen", "Lernen"],
        navigateLabel: "Bewegen",
        selectLabel: "Wechseln",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 2,
      },
      tabWords: { openTabs: "Offene Tabs durchsuchen", splitView: "Geteilte Ansicht" },
    },
    aiIntent: {
      title: "Text markieren.\nKI fragen.",
      description: "Ein Klick, und die KI antwortet im Hintergrund.",
    },
    newTab: {
      eyebrow: "Neuer Tab",
      title: "Lesezeichen und Websites\nin jedem neuen Tab.",
      description: "Voller kuratierter Hintergründe für gute Laune jeden Tag.",
      screenshotAlt: "Neuer Tab von Lumno mit Hintergrundbild, Suchfeld und Website-Karten",
      screenshotOpenLabel: "In voller Größe ansehen",
      screenshotCloseLabel: "Vollansicht schließen",
      filters: {
        alt: "Der neue Tab von Lumno mit verschiedenen Filtern auf demselben Gemälde eines verschneiten Dorfs",
        tablistLabel: "Hintergrundfilter in der Vorschau",
        compareLabel: "Ziehen, um Original und Filter zu vergleichen",
        searchPlaceholder: "Suchen oder URL eingeben…",
        items: {
          none: { name: "Original", note: "Das Bild, wie es ist" },
          blur: { name: "Milchglas", note: "Weicher Fokus hinter deinen Inhalten" },
          grain: { name: "Körnung", note: "Feines Rauschen wie auf Film" },
          blocks: { name: "Blöcke", note: "Aus Pixelkacheln neu gebaut" },
          halftone: { name: "Raster", note: "Punktraster wie im Druck" },
          dither: { name: "Dithering", note: "Retro-Look mit wenigen Farben" },
          ascii: { name: "ASCII", note: "Schatten oder Lichter aus Zeichen" },
          crt: { name: "CRT", note: "Zeilen, Glühen und Wölbung" },
        },
      },
      wallpapers: {
        label: "Hintergründe",
        title: "Tägliche Hintergründe",
        description: "Kuratierte Quellen, integrierte Auswahl oder eigene Bilder.",
        alt: "Die Darstellungseinstellungen von Lumno beim Wechsel zwischen integrierten Hintergründen",
      },
      dark: {
        label: "Dunkelmodus",
        title: "Dunkelmodus",
        description: "Wechselt automatisch mit deinem Browser.",
        alt: "Der neue Tab von Lumno im Dunkelmodus",
      },
      bookmarks: {
        label: "Lesezeichen",
        title: "3 Lesezeichen-Layouts",
        description: "Verschachtelte Listen, Ordner oder oben angeheftet.",
        alt: "Drei Lesezeichen-Layouts im neuen Tab von Lumno: Ordner, verschachtelte Menüs und obere Leiste",
        views: { folder: "Ordner", list: "Menüs", top: "Obere Leiste" },
      },
      dock: {
        label: "Verknüpfungen",
        title: "Website-Verknüpfungen",
        description: "Zeigt häufige Websites und unterstützt Ordner.",
        alt: "Verknüpfungssymbole, die unter dem Mauszeiger größer werden",
      },
      clock: {
        label: "Uhr",
        title: "Uhr",
        description: "Schriftart und Darstellung frei anpassen.",
        alt: "Eine Uhr über dem Suchfeld",
      },
      zen: {
        label: "Zen-Modus",
        title: "Zen-Modus",
        description: "Der neue Tab in seiner minimalistischsten Form.",
        alt: "Der neue Tab im Zen-Modus, nur mit dem Suchfeld",
      },
      scene: {
        searchPlaceholder: "Suchen oder URL eingeben…",
        bookmarksHeading: "Lesezeichen",
        sourceLabel: "Quelle",
        sources: ["Integriert", "Lokal", "Bing", "Ausgewählt"],
        lightLabel: "Hell",
        darkLabel: "Dunkel",
        systemLabel: "Wie System",
        folders: ["Referenzen", "Richtlinien", "Inspiration", "Wettbewerb", "KI-Recherche", "Designsysteme"],
        subfolder: "Icons",
        zenOff: "Zen: Aus",
        zenEnter: "Lumno: Zen-Modus aktivieren",
      },
      wallpaperPart: {
        title: "Sieben eigene Filter für deine persönliche Startseite",
      },
      toolsPart: {
        title: "Minimalistisch oder praktisch – deine Wahl",
        lead: "Dein ganz eigener neuer Tab",
        previous: "Zurück",
        next: "Weiter",
      },
    },
    pageTools: {
      eyebrow: "Auf der Seite",
      title: "Fragen, ansehen, schauen.\nSurfen war nie eleganter.",
    },
    utilities: {
      clip: { title: "Webausschnitt", description: "Behalte ein Stück der Seite im schwebenden Fenster im Blick." },
      autoPip: {
        title: "Automatisches Bild-in-Bild",
        description: "Tab wechseln, und das Video läuft im kleinen Fenster weiter.",
      },
      linkPreview: {
        title: "Link-Vorschau",
        description: "Umschalt + Klick zeigt den Link, ohne einen Tab zu öffnen.",
      },
      tabSwitcher: {
        title: "Tab-Umschalter",
        description: "Wechsle blitzschnell zwischen den 5 zuletzt besuchten Tabs.",
      },
      progress: {
        title: "Fortschrittskarten",
        description: "Merkt sich die Folge, damit du dort weiterschaust.",
      },
      pinned: { title: "Tab-Wiederherstellung", description: "Stellt angeheftete Tabs nach einem Neustart automatisch wieder her." },
      openTabs: { title: "Tab-Liste", description: "Durchsuche alle offenen Tabs und springe direkt hin." },
      splitView: { title: "Geteilte Ansicht per Kürzel", description: "Öffnet jedes Suchergebnis per Tastenkürzel in geteilter Ansicht." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Top bewertet,\noffen entwickelt.",
      ariaLabel: "Echte Bewertungen aus dem Chrome Web Store",
      avatarLabel: "Avatar von {name}",
      storeLinkLabel: "Alle Bewertungen lesen",
      quotes: ["„", "“"],
    },
    openSource: {
      title: "Datenschutz und\nSicherheit zuerst.",
      points: {
        local: "Sammelt keinerlei Daten",
        source: "Open Source unter GPL-3.0",
        optional: "Flexibel synchronisieren",
      },
      art: {
        privacy: {
          title: "Daten, die Lumno sammelt",
          status: "Keine",
          items: { history: "Browserverlauf", bookmarks: "Lesezeichen & Tabs", searches: "Suchanfragen", usage: "Nutzungsstatistik", location: "Standort" },
        },
        sync: {
          browser: "Browser-Sync",
          webdav: "WebDAV",
          file: "Datei-Export",
        },
      },
      browsersLabel: "Läuft in Chrome, Edge und den meisten Chromium-Browsern",
      browserNames: BROWSER_NAMES,
      githubLabel: "Quellcode auf GitHub ansehen",
    },
    faqTitle: "Fragen und\nAntworten.",
    faqAskLabel: "Auf GitHub fragen",
    faqItems: [
      {
        question: "Ist Lumno kostenlos? Brauche ich ein Konto?",
        answer:
          "Komplett kostenlos – und Open Source unter GPL-3.0 auf GitHub. Ein Konto gibt es nicht: installieren und loslegen.",
      },
      {
        question: "Welche Browser werden unterstützt?",
        answer:
          "Chromium-Browser, die Chrome-Erweiterungen installieren können, etwa Chrome, Edge, Dia, Brave und Vivaldi. Safari und Firefox werden noch nicht unterstützt. In Dia gibt es die Befehlsleiste, aber nicht den neuen Tab von Lumno.",
        firefoxAnswer:
          "Chromium-Browser, die Chrome-Erweiterungen installieren können, etwa Chrome, Edge, Dia, Brave und Vivaldi, dazu Firefox ab Version 140 und Firefox-basierte Browser wie Zen. Safari wird noch nicht unterstützt. In Dia gibt es die Befehlsleiste, aber nicht den neuen Tab von Lumno.",
      },
      {
        question: "Lädt Lumno meine Browserdaten hoch?",
        answer:
          "Nein. Tabs, Lesezeichen und Verlauf werden lokal durchsucht. Nur bei einer Web- oder KI-Suche geht deine Eingabe an die Suchmaschine oder KI-Website, die du gewählt hast.",
      },
      {
        question: "Kann ich meinen bisherigen neuen Tab behalten und nur die Befehlsleiste nutzen?",
        answer:
          "Ja. Lass Lumno aktiviert und installiere deine andere Neuer-Tab-Erweiterung neu, damit sie den neuen Tab wieder übernimmt. Die Befehlsleiste bleibt davon unberührt.",
      },
      {
        question: "Arc wurde eingestellt. Kann ich die gewohnte Befehlsleiste behalten?",
        answer:
          "Ja. Arc wurde am 22. Dezember 2026 eingestellt, aber Lumno orientiert sich an der Bedienung von Arc (ohne Verbindung zu Arc): Auch in Dia, Chrome oder Edge rufst du die Befehlsleiste jederzeit auf, suchst an einem Ort und wechselst blitzschnell. Leg das Kürzel auf ⌘ T, und es fühlt sich an wie in Arc. Deine Arc-Daten kannst du weiterhin in Dia importieren oder exportieren. Deinstalliere Arc erst danach.",
        guide: { slug: "arc-command-bar", label: "Zur Anleitung für den Umstieg von Arc" },
      },
      {
        question: "Wie lautet das Standardkürzel? Kann ich es ändern?",
        answer:
          "Standardmäßig ⌘ ⇧ K auf dem Mac und Strg + Umschalt + K unter Windows. Ändern kannst du es unter `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "Standardmäßig ⌘ ⇧ K auf dem Mac und Strg + Umschalt + K unter Windows. Ändern kannst du es unter `chrome://extensions/shortcuts`. In Firefox ist es ⌃ ⇧ K auf dem Mac und Alt + K unter Windows und Linux; ändern kannst du es über das Zahnradmenü unter `about:addons`.",
      },
      {
        question: "Kann ich meine Einstellungen zwischen Geräten synchronisieren?",
        answer:
          "Ja. Standardmäßig synchronisieren sie sich über dein Browserkonto. Mit WebDAV (z. B. ein NAS oder ein eigener Server) gleichst du zusätzlich Symbole und Hintergründe zwischen verschiedenen Browsern ab.",
      },
      {
        question: "Warum öffnet das Tastenkürzel auf manchen Seiten einen neuen Tab?",
        answer:
          "Browser lassen keine Erweiterung auf geschützten Seiten wie den `chrome://`-Einstellungen oder dem Web Store laufen. Lumno kann die Befehlsleiste dort nicht zeigen und öffnet stattdessen einen neuen Tab mit dem Suchfeld – das ist kein Fehler. Soll sich lieber der neue Tab deines Browsers öffnen, wähle unter Settings › General › Shortcut Settings › Restricted page behavior die Option „Follow browser setting“. Für lokale PDF- und HTML-Dateien aktiviere auf der Detailseite der Erweiterung „Zugriff auf Datei-URLs zulassen“.",
        firefoxAnswer:
          "Browser lassen keine Erweiterung auf geschützten Seiten wie den `chrome://`-Einstellungen, den `about:`-Seiten von Firefox oder den Add-on-Stores laufen. Lumno kann die Befehlsleiste dort nicht zeigen und öffnet stattdessen einen neuen Tab mit dem Suchfeld – das ist kein Fehler. Soll sich lieber der neue Tab deines Browsers öffnen, wähle unter Settings › General › Shortcut Settings › Restricted page behavior die Option „Follow browser setting“. In Chromium-Browsern funktioniert sie auch in lokalen PDF- und HTML-Dateien, wenn du auf der Detailseite der Erweiterung „Zugriff auf Datei-URLs zulassen“ aktivierst.",
      },
      {
        question: "Was ist bei der Firefox-Version anders?",
        answer:
          "Die wichtigsten Funktionen sind dieselben wie in der Chrome-Version. Du installierst sie über Firefox-Add-ons, auch in Firefox-basierten Browsern wie Zen und LibreWolf. Wegen der Grenzen von Firefox fehlen Web Clip und automatisches Bild-in-Bild, und auf `about:`-Seiten, der Add-ons-Website und lokalen Dateien lässt sich die Befehlsleiste nicht öffnen.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Umstieg von Arc",
      guideLabel: "Zur Anleitung für den Umstieg von Arc",
      compareLabel: "Funktionsvergleich",
      rows: {
        commandBar: "Befehlsleiste",
        tabSwitcher: "Tab-Umschalter",
        splitView: "Geteilte Ansicht",
        copyUrl: "Aktuelle URL kopieren",
        pinned: "Angeheftete Tabs",
        autoPip: "Bild-in-Bild",
        sidebar: "Seitenleiste und Spaces",
      },
      states: { yes: "Ja", no: "Nein" },
    },
    faqMore: { lead: "Deine Frage ist nicht dabei? ", link: "Zur Hilfe", expand: "Weitere Fragen" },
    finalDescription: "Kostenlos, Open Source und ohne Konto.",

    footerTagline: "Eine Open-Source-Befehlsleiste und ein minimalistischer neuer Tab für deinen Browser.",
    footerProduct: "Produkt",
    footerSupport: "Support",
    footerRelease: "Versionshinweise",
    footerReportIssue: "Problem melden",
    footerPrivacy: "Datenschutz",
    footerMoreProjects: "Weitere Projekte",
    footerFriends: "Befreundete Seiten",
    footerSocialAria: "Lumno folgen",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "Erweiterung: GPL-3.0",
    footerWebsiteSource: "Quellcode der Website: MIT",
    languageSelectAria: "Sprache wählen",
  },
  fr: {
    navigationAria: "Navigation principale",
    navFeatures: "Fonctionnalités",
    navRelease: "Notes de version",
    navMoreMenuAria: "Afficher plus de liens",
    community: {
      kind: "open",
      label: "Communauté",
      contactLabel: "Contact",
      contactMenuAria: "Ouvrir les profils de l’auteur",
      title: "Communauté Lumno",
      closeLabel: "Fermer",
      github: { label: "Poser la question sur GitHub", description: "Bugs, idées et questions, en public" },
      x: { label: "Suivre sur X", description: "Les nouvelles du créateur, @kubai087" },
      heroLabel: "GitHub",
      heroAria: "Voir le code source de Lumno sur GitHub",
    },
    installLabel: "Installer",
    installAria: "Voir les options d’installation de Lumno",
    installChromeStoreLabel: "Chrome Web Store",
    installEdgeStoreLabel: "Modules complémentaires Microsoft Edge",
    installFirefoxStoreLabel: "Modules complémentaires Firefox",
    installChromeRecommendation: "Recommandé",
    installChromeRecommendationNote: "Mises à jour plus rapides",

    heroTitle: "Votre navigateur, à vos ordres.",
    heroTitleSerif: { lead: "Votre navigateur,", accent: "à vos ordres." },
    heroOpenSource: {
      label: "Open source sous GPL 3.0",
      aria: "Voir le code source de Lumno sur GitHub",
      ariaWithStars: "Voir le code source de Lumno sur GitHub ({count} étoiles)",
    },
    heroDescription:
      "Lumno est une barre de commandes open source épurée et un nouvel onglet efficace.\nUn raccourci suffit pour chercher dans vos onglets, favoris et historique.",
    heroInstallLabel: "Installer Lumno, c’est gratuit",
    heroInstallAria: {
      chrome: "Installer gratuitement Lumno depuis le Chrome Web Store",
      edge: "Installer gratuitement Lumno depuis les modules complémentaires Microsoft Edge",
      firefox: "Installer gratuitement Lumno depuis les modules complémentaires Firefox",
    },
    firefoxCopy: {
      browsersLabel: "Fonctionne dans Chrome, Edge, Firefox et la plupart des navigateurs Chromium",
    },
    heroDemoAria: "Démo de la barre de commande Lumno : recherche dans le navigateur, sur les sites et commandes",

    commandBar: {
      name: "Barre de commande",
      eyebrow: "Recherche globale",
      title: "Une barre puissante,\nsur chaque page.",
      tabsPart: { title: "Autant d’onglets que vous voulez, sous contrôle", lead: "La gestion d’onglets que vous aimez, dans n’importe quel navigateur" },
      search: {
        title: "Onglets, favoris, historique.\nTout chercher.",
        description: "Trouve titres et URL, même sans accents ni majuscules.",
        query: "design",
        mark: "design",
        switchLabel: "Basculer",
        openLabel: "Nouvel onglet",
        results: [
          { icon: "gh", title: "lumno-web - Design du site", detail: "github.com/kubai087/lumno-web", source: "Ouvert", kind: "tab" },
          { icon: "yt", title: "Les design systems en 10 minutes", detail: "YouTube / Design / À regarder plus tard", source: "Favori", kind: "bookmark" },
          { icon: "wk", title: "Design d’interaction — Wikipédia", detail: "fr.wikipedia.org", source: "Historique", kind: "history" },
          { icon: "rd", title: "r/design - Reddit", detail: "reddit.com/r/design", source: "Fréquent", kind: "top" },
        ],
        webTitle: "Rechercher «\u00A0design\u00A0»",
        webAction: "Rechercher",
      },
      scopes: {
        title: "Sites et IA, en une touche",
        description: "Panneau Tab fluide, sans quitter le clavier.",
        items: {
          site: { title: "Recherche sur site", description: "53 sites intégrés comme Reddit et GitHub, plus les vôtres." },
          ai: { title: "Recherche IA", description: "Saisissez votre prompt, appuyez sur Entrée pour l’envoyer." },
          aggregate: { title: "Recherches combinées", description: "Affichez les résultats de plusieurs sites en une seule recherche." },
        },
        query: "casque audio",
        aggregates: ["Achats", "Études"],
        navigateLabel: "Naviguer",
        selectLabel: "Basculer",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 2,
      },
      tabWords: { openTabs: "Rechercher dans les onglets ouverts", splitView: "Écran partagé" },
    },
    aiIntent: {
      title: "Sélectionnez.\nDemandez à l’IA.",
      description: "Un clic, et l’IA répond en arrière-plan.",
    },
    newTab: {
      eyebrow: "Nouvel onglet",
      title: "Vos favoris et vos sites\ndans chaque nouvel onglet.",
      description: "Une riche collection de fonds d’écran pour bien commencer chaque journée.",
      screenshotAlt: "Nouvel onglet Lumno avec fond d’écran, champ de recherche et cartes de sites",
      screenshotOpenLabel: "Voir en grand",
      screenshotCloseLabel: "Fermer l’aperçu",
      filters: {
        alt: "Le nouvel onglet Lumno avec différents filtres appliqués au même tableau d’un village enneigé",
        tablistLabel: "Aperçu des filtres de fond d’écran",
        compareLabel: "Faites glisser pour comparer l’original et le filtre",
        searchPlaceholder: "Rechercher ou saisir une URL…",
        items: {
          none: { name: "Original", note: "Le fond d’écran tel quel" },
          blur: { name: "Verre dépoli", note: "Un flou doux derrière vos contenus" },
          grain: { name: "Grain", note: "Un grain fin, comme sur pellicule" },
          blocks: { name: "Blocs", note: "Recomposé en tuiles de pixels" },
          halftone: { name: "Similigravure", note: "Une trame de points façon imprimé" },
          dither: { name: "Dithering", note: "Rétro, avec peu de couleurs" },
          ascii: { name: "ASCII", note: "Ombres ou lumières, en caractères" },
          crt: { name: "CRT", note: "Balayage, halo et écran bombé" },
        },
      },
      wallpapers: {
        label: "Fonds d’écran",
        title: "Fonds d’écran du jour",
        description: "Sources choisies, galerie intégrée ou vos propres images.",
        alt: "Le panneau d’apparence de Lumno passant d’un fond d’écran intégré à l’autre",
      },
      dark: {
        label: "Mode sombre",
        title: "Mode sombre",
        description: "Suit automatiquement votre navigateur.",
        alt: "Le nouvel onglet Lumno en mode sombre",
      },
      bookmarks: {
        label: "Favoris",
        title: "3 affichages de favoris",
        description: "Listes imbriquées, dossiers ou barre épinglée en haut.",
        alt: "Trois mises en page des favoris dans le nouvel onglet Lumno : dossiers, menus imbriqués et barre du haut",
        views: { folder: "Dossiers", list: "Menus", top: "Barre du haut" },
      },
      dock: {
        label: "Raccourcis",
        title: "Raccourcis de sites",
        description: "Affiche vos sites fréquents, avec gestion des dossiers.",
        alt: "Icônes de raccourcis qui grossissent sous le pointeur",
      },
      clock: {
        label: "Horloge",
        title: "Horloge",
        description: "Personnalisez la police et le style d’affichage.",
        alt: "Une horloge au-dessus du champ de recherche",
      },
      zen: {
        label: "Mode Zen",
        title: "Mode Zen",
        description: "Le nouvel onglet dans sa forme la plus épurée.",
        alt: "Le nouvel onglet en mode Zen, avec seulement le champ de recherche",
      },
      scene: {
        searchPlaceholder: "Rechercher ou saisir une URL…",
        bookmarksHeading: "Favoris",
        sourceLabel: "Source",
        sources: ["Intégrés", "Locaux", "Bing", "Sélection"],
        lightLabel: "Clair",
        darkLabel: "Sombre",
        systemLabel: "Suivre le système",
        folders: ["Références", "Guidelines", "Inspiration", "Concurrence", "Veille IA", "Design systems"],
        subfolder: "Icônes",
        zenOff: "Zen : désactivé",
        zenEnter: "Lumno : activer le mode Zen",
      },
      wallpaperPart: {
        title: "Sept filtres personnalisés pour une page d’accueil unique",
      },
      toolsPart: {
        title: "Minimaliste ou complet, à vous de choisir",
        lead: "Un nouvel onglet à votre image",
        previous: "Précédent",
        next: "Suivant",
      },
    },
    pageTools: {
      eyebrow: "Dans la page",
      title: "Demander, voir, regarder.\nNaviguer avec élégance.",
    },
    utilities: {
      clip: { title: "Extrait Web", description: "Gardez un morceau de page visible dans une fenêtre flottante." },
      autoPip: {
        title: "Picture-in-picture automatique",
        description: "Changez d’onglet\u00A0: la vidéo continue dans une petite fenêtre.",
      },
      linkPreview: {
        title: "Aperçu des liens",
        description: "Maj + clic pour lire un lien sans ouvrir d’onglet.",
      },
      tabSwitcher: {
        title: "Sélecteur d’onglets",
        description: "Passez rapidement entre vos 5 onglets les plus récents.",
      },
      progress: {
        title: "Cartes de progression",
        description: "La carte retient l’épisode, pour reprendre où vous en étiez.",
      },
      pinned: { title: "Restauration d’onglets", description: "Restaure automatiquement vos onglets épinglés au redémarrage." },
      openTabs: { title: "Liste d’onglets", description: "Cherchez et accédez à n’importe quel onglet ouvert." },
      splitView: { title: "Écran partagé rapide", description: "Ouvrez un résultat en écran partagé d’un seul raccourci." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Très bien notée,\nconçue en public.",
      ariaLabel: "Avis réels d’utilisateurs du Chrome Web Store",
      avatarLabel: "Avatar de {name}",
      storeLinkLabel: "Lire tous les avis",
      quotes: ["«\u00A0", "\u00A0»"],
    },
    openSource: {
      title: "Vie privée et sécurité\navant tout.",
      points: {
        local: "Zéro donnée collectée",
        source: "Open source sous GPL-3.0",
        optional: "Synchro à votre façon",
      },
      art: {
        privacy: {
          title: "Données collectées par Lumno",
          status: "Aucune",
          items: { history: "Historique", bookmarks: "Favoris et onglets", searches: "Recherches", usage: "Statistiques d’usage", location: "Localisation" },
        },
        sync: {
          browser: "Synchro du navigateur",
          webdav: "WebDAV",
          file: "Fichier exporté",
        },
      },
      browsersLabel: "Fonctionne dans Chrome, Edge et la plupart des navigateurs Chromium",
      browserNames: BROWSER_NAMES,
      githubLabel: "Voir le code sur GitHub",
    },
    faqTitle: "Vos questions,\nnos réponses.",
    faqAskLabel: "Poser la question sur GitHub",
    faqItems: [
      {
        question: "Lumno est-il gratuit\u00A0? Faut-il créer un compte\u00A0?",
        answer:
          "Entièrement gratuit, et son code est ouvert sous licence GPL-3.0 sur GitHub. Aucun compte n’est nécessaire\u00A0: installez-le et c’est parti.",
      },
      {
        question: "Quels navigateurs sont pris en charge ?",
        answer:
          "Les navigateurs Chromium qui acceptent les extensions Chrome, dont Chrome, Edge, Dia, Brave et Vivaldi. Safari et Firefox ne sont pas encore pris en charge. Dans Dia, vous avez la barre de commande, mais pas le nouvel onglet de Lumno.",
        firefoxAnswer:
          "Les navigateurs Chromium qui acceptent les extensions Chrome, dont Chrome, Edge, Dia, Brave et Vivaldi, ainsi que Firefox 140 ou plus récent et les navigateurs basés sur Firefox comme Zen. Safari n’est pas encore pris en charge. Dans Dia, vous avez la barre de commande, mais pas le nouvel onglet de Lumno.",
      },
      {
        question: "Lumno envoie-t-il mes données de navigation ?",
        answer:
          "Non. Onglets, favoris et historique sont recherchés en local. Ce que vous tapez n’est envoyé au moteur de recherche ou au site d’IA choisi que lorsque vous lancez une recherche web ou IA.",
      },
      {
        question: "Puis-je garder mon nouvel onglet actuel et n’utiliser que la barre de commande ?",
        answer:
          "Oui. Laissez Lumno activé, puis réinstallez votre autre extension de nouvel onglet pour qu’elle reprenne la main. La barre de commande n’est pas concernée.",
      },
      {
        question: "Arc s’est arrêté. Puis-je garder la barre de commande à laquelle je suis habitué ?",
        answer:
          "Oui. Arc s’est arrêté le 22 décembre 2026, mais Lumno s’inspire de ses interactions (sans lien avec Arc) : dans Dia, Chrome ou Edge, vous ouvrez la barre de commande à tout moment, cherchez partout au même endroit et passez d’un onglet à l’autre en un éclair. Réglez le raccourci sur ⌘ T pour retrouver vos réflexes d’Arc. Vous pouvez toujours importer vos données d’Arc dans Dia ou les exporter : ne désinstallez pas Arc avant d’avoir terminé.",
        guide: { slug: "arc-command-bar", label: "Lire le guide pour quitter Arc" },
      },
      {
        question: "Quel est le raccourci par défaut ? Puis-je le modifier ?",
        answer:
          "Par défaut, ⌘ ⇧ K sur Mac et Ctrl + Maj + K sous Windows. Vous pouvez le modifier dans `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "Par défaut, ⌘ ⇧ K sur Mac et Ctrl + Maj + K sous Windows. Vous pouvez le modifier dans `chrome://extensions/shortcuts`. Dans Firefox, c’est ⌃ ⇧ K sur Mac et Alt + K sous Windows et Linux\u00A0; modifiez-le depuis le menu en forme d’engrenage de `about:addons`.",
      },
      {
        question: "Puis-je synchroniser mes réglages entre plusieurs appareils ?",
        answer:
          "Oui. Par défaut, ils se synchronisent via votre compte de navigateur. Activez WebDAV (un NAS ou votre propre serveur, par exemple) pour synchroniser aussi icônes et fonds d’écran entre différents navigateurs.",
      },
      {
        question: "Pourquoi le raccourci ouvre-t-il un nouvel onglet sur certaines pages\u00A0?",
        answer:
          "Les navigateurs n’autorisent aucune extension sur les pages protégées, comme les réglages `chrome://` et le Web Store\u00A0: Lumno ne peut pas y afficher la barre de commande et ouvre à la place un nouvel onglet avec le champ de recherche. Ce n’est pas un bug. Pour ouvrir plutôt le nouvel onglet de votre navigateur, choisissez «\u00A0Follow browser setting\u00A0» dans Settings › General › Shortcut Settings › Restricted page behavior. Pour les fichiers PDF et HTML locaux, activez «\u00A0Autoriser l’accès aux URL de fichier\u00A0» dans la page de détails de l’extension.",
        firefoxAnswer:
          "Les navigateurs n’autorisent aucune extension sur les pages protégées, comme les réglages `chrome://`, les pages `about:` de Firefox et les boutiques d’extensions\u00A0: Lumno ne peut pas y afficher la barre de commande et ouvre à la place un nouvel onglet avec le champ de recherche. Ce n’est pas un bug. Pour ouvrir plutôt le nouvel onglet de votre navigateur, choisissez «\u00A0Follow browser setting\u00A0» dans Settings › General › Shortcut Settings › Restricted page behavior. Dans les navigateurs Chromium, activez «\u00A0Autoriser l’accès aux URL de fichier\u00A0» dans la page de détails de l’extension pour l’utiliser aussi dans les fichiers PDF et HTML locaux.",
      },
      {
        question: "Qu’est-ce qui change avec la version Firefox ?",
        answer:
          "Les fonctions principales sont les mêmes que dans la version Chrome. Installez-la depuis les modules complémentaires Firefox, y compris dans les navigateurs basés sur Firefox comme Zen et LibreWolf. En raison des limites de Firefox, Web Clip et le picture-in-picture automatique ne sont pas disponibles, et la barre de commande ne s’ouvre ni sur les pages `about:`, ni sur le site des modules complémentaires, ni dans les fichiers locaux.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Venir d’Arc",
      guideLabel: "Lire le guide pour quitter Arc",
      compareLabel: "Comparatif des fonctions",
      rows: {
        commandBar: "Barre de commandes",
        tabSwitcher: "Sélecteur d’onglets",
        splitView: "Écran partagé",
        copyUrl: "Copier l’URL",
        pinned: "Onglets épinglés",
        autoPip: "Image dans l’image",
        sidebar: "Barre latérale et Spaces",
      },
      states: { yes: "Oui", no: "Non" },
    },
    faqMore: { lead: "Vous ne trouvez pas votre question\u00A0? ", link: "Consulter le centre d’aide", expand: "Plus de questions" },
    finalDescription: "Gratuit, open source et sans inscription.",

    footerTagline: "Une barre de commande et un nouvel onglet minimaliste, open source, pour votre navigateur.",
    footerProduct: "Produit",
    footerSupport: "Assistance",
    footerRelease: "Notes de version",
    footerReportIssue: "Signaler un problème",
    footerPrivacy: "Confidentialité",
    footerMoreProjects: "Autres projets",
    footerFriends: "Sites amis",
    footerSocialAria: "Suivre Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "Extension\u00A0: GPL-3.0",
    footerWebsiteSource: "Code source du site\u00A0: MIT",
    languageSelectAria: "Choisir la langue",
  },
  es: {
    navigationAria: "Navegación principal",
    navFeatures: "Funciones",
    navRelease: "Novedades",
    navMoreMenuAria: "Ver más enlaces",
    community: {
      kind: "open",
      label: "Comunidad",
      contactLabel: "Contacto",
      contactMenuAria: "Abrir los perfiles del autor",
      title: "Comunidad de Lumno",
      closeLabel: "Cerrar",
      github: { label: "Preguntar en GitHub", description: "Errores, ideas y preguntas, en abierto" },
      x: { label: "Sigue en X", description: "Novedades del creador, @kubai087" },
      heroLabel: "GitHub",
      heroAria: "Ver el código fuente de Lumno en GitHub",
    },
    installLabel: "Instalar",
    installAria: "Ver opciones para instalar Lumno",
    installChromeStoreLabel: "Chrome Web Store",
    installEdgeStoreLabel: "Complementos de Microsoft Edge",
    installFirefoxStoreLabel: "Complementos de Firefox",
    installChromeRecommendation: "Recomendado",
    installChromeRecommendationNote: "Se actualiza antes",

    heroTitle: "Tu navegador, a tus órdenes.",
    heroTitleSerif: { lead: "Tu navegador,", accent: "a tus órdenes." },
    heroOpenSource: {
      label: "Código abierto con GPL 3.0",
      aria: "Ver el código fuente de Lumno en GitHub",
      ariaWithStars: "Ver el código fuente de Lumno en GitHub ({count} estrellas)",
    },
    heroDescription:
      "Lumno es una barra de comandos open source minimalista y una nueva pestaña ágil.\nCon un atajo buscas en tus pestañas, marcadores e historial.",
    heroInstallLabel: "Instalar Lumno, es gratis",
    heroInstallAria: {
      chrome: "Instalar Lumno gratis desde Chrome Web Store",
      edge: "Instalar Lumno gratis desde Complementos de Microsoft Edge",
      firefox: "Instalar Lumno gratis desde Complementos de Firefox",
    },
    firefoxCopy: {
      browsersLabel: "Funciona en Chrome, Edge, Firefox y la mayoría de navegadores Chromium",
    },
    heroDemoAria: "Demostración de la barra de comandos de Lumno: búsqueda en el navegador, en sitios y comandos",

    commandBar: {
      name: "Barra de comandos",
      eyebrow: "Búsqueda global",
      title: "Una barra potente,\nen cualquier página.",
      tabsPart: { title: "Muchas pestañas, todas bajo control", lead: "La gestión de pestañas que conoces, ahora en cualquier navegador" },
      search: {
        title: "Pestañas, marcadores, historial.\nBusca en todo.",
        description: "Encuentra títulos y URL sin importar tildes ni mayúsculas.",
        query: "diseño",
        mark: "diseño",
        switchLabel: "Cambiar",
        openLabel: "Nueva pestaña",
        results: [
          { icon: "gh", title: "lumno-web - Diseño del sitio", detail: "github.com/kubai087/lumno-web", source: "Abierta", kind: "tab" },
          { icon: "yt", title: "Sistemas de diseño en 10 minutos", detail: "YouTube / Diseño / Ver más tarde", source: "Marcador", kind: "bookmark" },
          { icon: "wk", title: "Diseño de interfaz de usuario - Wikipedia", detail: "es.wikipedia.org", source: "Historial", kind: "history" },
          { icon: "rd", title: "Reddit - Comunidad de diseño", detail: "reddit.com/r/design", source: "Frecuente", kind: "top" },
        ],
        webTitle: "Buscar \"diseño\"",
        webAction: "Buscar",
      },
      scopes: {
        title: "Sitios e IA, en una tecla",
        description: "Panel Tab fluido, sin despegar las manos del teclado.",
        items: {
          site: { title: "Búsqueda en sitios", description: "53 sitios integrados como Reddit y GitHub, y personalizables." },
          ai: { title: "Búsqueda con IA", description: "Escribe tu prompt y pulsa Intro para enviarlo al instante." },
          aggregate: { title: "Búsquedas combinadas", description: "Obtén resultados de varios sitios en una sola búsqueda." },
        },
        query: "auriculares",
        aggregates: ["Compras", "Estudio"],
        navigateLabel: "Mover",
        selectLabel: "Cambiar",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 1,
      },
      tabWords: { openTabs: "Buscar en pestañas abiertas", splitView: "Vista dividida" },
    },
    aiIntent: {
      title: "Selecciona texto.\nPregunta a la IA.",
      description: "Un clic y la IA responde en segundo plano.",
    },
    newTab: {
      eyebrow: "Nueva pestaña",
      title: "Tus marcadores y sitios\nen cada pestaña nueva.",
      description: "Repleta de fondos integrados para estrenar buen ánimo cada día.",
      screenshotAlt: "Nueva pestaña de Lumno con fondo de pantalla, buscador y tarjetas de sitios",
      screenshotOpenLabel: "Ver a tamaño completo",
      screenshotCloseLabel: "Cerrar la vista ampliada",
      filters: {
        alt: "La nueva pestaña de Lumno con distintos filtros sobre el mismo cuadro de un pueblo nevado",
        tablistLabel: "Vista previa de los filtros del fondo",
        compareLabel: "Arrastra para comparar el original con el filtro",
        searchPlaceholder: "Busca o escribe una URL…",
        items: {
          none: { name: "Original", note: "El fondo tal cual" },
          blur: { name: "Cristal", note: "Un desenfoque suave tras tu contenido" },
          grain: { name: "Grano", note: "Ruido fino, como de película" },
          blocks: { name: "Bloques", note: "Reconstruido con píxeles" },
          halftone: { name: "Semitono", note: "Trama de puntos, como en imprenta" },
          dither: { name: "Tramado", note: "Aire retro con pocos colores" },
          ascii: { name: "ASCII", note: "Sombras o luces, hechas de texto" },
          crt: { name: "CRT", note: "Líneas, brillo y pantalla curva" },
        },
      },
      wallpapers: {
        label: "Fondos",
        title: "Fondos diarios",
        description: "Fuentes elegidas, galería integrada o tus propias imágenes.",
        alt: "El panel de apariencia de Lumno cambiando entre los fondos integrados",
      },
      dark: {
        label: "Modo oscuro",
        title: "Modo oscuro",
        description: "Cambia automáticamente con tu navegador.",
        alt: "La nueva pestaña de Lumno en modo oscuro",
      },
      bookmarks: {
        label: "Marcadores",
        title: "3 diseños de marcadores",
        description: "Listas anidadas, carpetas o barra fijada arriba.",
        alt: "Tres diseños de marcadores en la nueva pestaña de Lumno: carpetas, menús anidados y barra superior",
        views: { folder: "Carpetas", list: "Menús", top: "Barra superior" },
      },
      dock: {
        label: "Accesos directos",
        title: "Accesos directos",
        description: "Muestra tus sitios frecuentes y admite carpetas.",
        alt: "Iconos de accesos directos que se amplían bajo el puntero",
      },
      clock: {
        label: "Reloj",
        title: "Reloj",
        description: "Personaliza la tipografía y el estilo.",
        alt: "Un reloj encima del buscador",
      },
      zen: {
        label: "Modo Zen",
        title: "Modo Zen",
        description: "Tu nueva pestaña en su versión más minimalista.",
        alt: "La nueva pestaña en modo Zen, solo con el buscador",
      },
      scene: {
        searchPlaceholder: "Busca o escribe una URL…",
        bookmarksHeading: "Marcadores",
        sourceLabel: "Origen",
        sources: ["Integrados", "Locales", "Bing", "Seleccionados"],
        lightLabel: "Claro",
        darkLabel: "Oscuro",
        systemLabel: "Seguir el sistema",
        folders: ["Referencias", "Guías", "Inspiración", "Competencia", "IA", "Sistemas de diseño"],
        subfolder: "Iconos",
        zenOff: "Zen: desactivado",
        zenEnter: "Lumno: entrar en modo Zen",
      },
      wallpaperPart: {
        title: "Siete filtros personalizados para una página de inicio tuya",
      },
      toolsPart: {
        title: "Minimalista o práctico, tú decides",
        lead: "Una nueva pestaña a tu medida",
        previous: "Anterior",
        next: "Siguiente",
      },
    },
    pageTools: {
      eyebrow: "En la página",
      title: "Pregunta, consulta, mira.\nNavegar, sin fricciones.",
    },
    utilities: {
      clip: { title: "Recorte web", description: "Ten una parte de la página a la vista en una ventana flotante, siempre al día." },
      autoPip: {
        title: "Imagen en imagen automática",
        description: "Cambia de pestaña y el vídeo sigue en una ventana pequeña.",
      },
      linkPreview: {
        title: "Vista previa de enlaces",
        description: "Mayús + clic para ver un enlace sin abrir otra pestaña.",
      },
      tabSwitcher: {
        title: "Selector de pestañas",
        description: "Alterna rápidamente entre tus 5 pestañas más recientes.",
      },
      progress: {
        title: "Tarjetas de progreso",
        description: "Recuerda el episodio para que sigas donde lo dejaste.",
      },
      pinned: { title: "Recuperar pestañas", description: "Restaura tus pestañas fijadas automáticamente al reiniciar." },
      openTabs: { title: "Lista de pestañas", description: "Busca y salta directamente a cualquier pestaña abierta." },
      splitView: { title: "Vista dividida rápida", description: "Abre cualquier resultado en vista dividida con un atajo." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Muy bien valorada,\ncreada en público.",
      ariaLabel: "Reseñas reales de Chrome Web Store",
      avatarLabel: "Avatar de {name}",
      storeLinkLabel: "Ver todas las reseñas",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "Privacidad y seguridad\npor principio.",
      points: {
        local: "No recopila ningún dato",
        source: "Código abierto con GPL-3.0",
        optional: "Varias formas de sincronizar",
      },
      art: {
        privacy: {
          title: "Datos que recopila Lumno",
          status: "Ninguno",
          items: { history: "Historial", bookmarks: "Marcadores y pestañas", searches: "Búsquedas", usage: "Estadísticas de uso", location: "Ubicación" },
        },
        sync: {
          browser: "Sincronización del navegador",
          webdav: "WebDAV",
          file: "Archivo exportado",
        },
      },
      browsersLabel: "Funciona en Chrome, Edge y la mayoría de navegadores Chromium",
      browserNames: BROWSER_NAMES,
      githubLabel: "Ver el código en GitHub",
    },
    faqTitle: "Tus preguntas,\nrespondidas.",
    faqAskLabel: "Preguntar en GitHub",
    faqItems: [
      {
        question: "¿Lumno es gratis? ¿Hace falta una cuenta?",
        answer:
          "Totalmente gratis, y de código abierto con licencia GPL-3.0 en GitHub. No hay cuentas: lo instalas y ya puedes usarlo.",
      },
      {
        question: "¿Qué navegadores son compatibles?",
        answer:
          "Los navegadores Chromium que instalan extensiones de Chrome, como Chrome, Edge, Dia, Brave y Vivaldi. Safari y Firefox aún no son compatibles. En Dia tienes la barra de comandos, pero no la nueva pestaña de Lumno.",
        firefoxAnswer:
          "Los navegadores Chromium que instalan extensiones de Chrome, como Chrome, Edge, Dia, Brave y Vivaldi, además de Firefox 140 o posterior y navegadores basados en Firefox como Zen. Safari aún no es compatible. En Dia tienes la barra de comandos, pero no la nueva pestaña de Lumno.",
      },
      {
        question: "¿Lumno sube mis datos de navegación?",
        answer:
          "No. Las pestañas, los marcadores y el historial se buscan en tu dispositivo. Solo cuando haces una búsqueda web o con IA se envía lo que escribes al buscador o sitio de IA que hayas elegido.",
      },
      {
        question: "¿Puedo conservar mi nueva pestaña actual y usar solo la barra de comandos?",
        answer:
          "Sí. Deja Lumno activado y vuelve a instalar tu otra extensión de nueva pestaña para que la recupere. La barra de comandos no se ve afectada.",
      },
      {
        question: "Arc ha cerrado. ¿Puedo seguir con la barra de comandos de siempre?",
        answer:
          "Sí. Arc cerró el 22 de diciembre de 2026, pero Lumno se inspira en sus interacciones (sin relación con Arc): en Dia, Chrome o Edge puedes abrir la barra de comandos cuando quieras, buscar todo en un solo lugar y cambiar de pestaña al instante. Asigna el atajo a ⌘ T para tener la sensación de Arc que ya conoces. Todavía puedes importar tus datos de Arc en Dia o exportarlos: no desinstales Arc hasta haber terminado.",
        guide: { slug: "arc-command-bar", label: "Ver la guía para dejar Arc" },
      },
      {
        question: "¿Cuál es el atajo predeterminado? ¿Puedo cambiarlo?",
        answer:
          "Por defecto es ⌘ ⇧ K en Mac y Ctrl + Mayús + K en Windows. Puedes cambiarlo en `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "Por defecto es ⌘ ⇧ K en Mac y Ctrl + Mayús + K en Windows. Puedes cambiarlo en `chrome://extensions/shortcuts`. En Firefox es ⌃ ⇧ K en Mac y Alt + K en Windows y Linux; cámbialo desde el menú del engranaje en `about:addons`.",
      },
      {
        question: "¿Puedo sincronizar mis ajustes entre dispositivos?",
        answer:
          "Sí. Por defecto se sincronizan con tu cuenta del navegador. Activa WebDAV (por ejemplo, un NAS o tu propio servidor) para sincronizar también iconos y fondos entre distintos navegadores.",
      },
      {
        question: "¿Por qué el atajo abre una pestaña nueva en algunas páginas?",
        answer:
          "Los navegadores no dejan que ninguna extensión se ejecute en páginas protegidas, como los ajustes de `chrome://` y Chrome Web Store, así que Lumno no puede mostrar ahí la barra de comandos y abre en su lugar una pestaña nueva con el cuadro de búsqueda. No es un fallo. Si prefieres que se abra la nueva pestaña de tu navegador, elige «Follow browser setting» en Settings › General › Shortcut Settings › Restricted page behavior. Para archivos PDF y HTML locales, activa «Permitir el acceso a las URL de archivo» en la página de detalles de la extensión.",
        firefoxAnswer:
          "Los navegadores no dejan que ninguna extensión se ejecute en páginas protegidas, como los ajustes de `chrome://`, las páginas `about:` de Firefox y las tiendas de extensiones, así que Lumno no puede mostrar ahí la barra de comandos y abre en su lugar una pestaña nueva con el cuadro de búsqueda. No es un fallo. Si prefieres que se abra la nueva pestaña de tu navegador, elige «Follow browser setting» en Settings › General › Shortcut Settings › Restricted page behavior. En los navegadores Chromium, activa «Permitir el acceso a las URL de archivo» en la página de detalles de la extensión para usarla también en archivos PDF y HTML locales.",
      },
      {
        question: "¿Qué cambia en la versión para Firefox?",
        answer:
          "Las funciones principales son las mismas que en la versión para Chrome. Instálala desde Complementos de Firefox, también en navegadores basados en Firefox como Zen y LibreWolf. Por las limitaciones de Firefox, Web Clip y la imagen en imagen automática no están disponibles, y la barra de comandos no se abre en páginas `about:`, en el sitio de complementos ni en archivos locales.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Pasarse desde Arc",
      guideLabel: "Ver la guía para dejar Arc",
      compareLabel: "Comparativa de funciones",
      rows: {
        commandBar: "Barra de comandos",
        tabSwitcher: "Selector de pestañas",
        splitView: "Vista dividida",
        copyUrl: "Copiar la URL actual",
        pinned: "Pestañas fijadas",
        autoPip: "Imagen en imagen",
        sidebar: "Barra lateral y Spaces",
      },
      states: { yes: "Sí", no: "No" },
    },
    faqMore: { lead: "¿No encuentras tu pregunta? ", link: "Visita el centro de ayuda", expand: "Más preguntas" },
    finalDescription: "Gratis, de código abierto y sin registro.",

    footerTagline: "Una barra de comandos y una nueva pestaña minimalista de código abierto para tu navegador.",
    footerProduct: "Producto",
    footerSupport: "Soporte",
    footerRelease: "Novedades",
    footerReportIssue: "Informar de un problema",
    footerPrivacy: "Privacidad",
    footerMoreProjects: "Otros proyectos",
    footerFriends: "Sitios amigos",
    footerSocialAria: "Seguir a Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "Extensión: GPL-3.0",
    footerWebsiteSource: "Código fuente del sitio: MIT",
    languageSelectAria: "Elegir idioma",
  },
  "pt-BR": {
    navigationAria: "Navegação principal",
    navFeatures: "Recursos",
    navRelease: "Novidades",
    navMoreMenuAria: "Ver mais links",
    community: {
      kind: "open",
      label: "Comunidade",
      contactLabel: "Contato",
      contactMenuAria: "Abrir os perfis do autor",
      title: "Comunidade do Lumno",
      closeLabel: "Fechar",
      github: { label: "Perguntar no GitHub", description: "Problemas, ideias e perguntas, em aberto" },
      x: { label: "Siga no X", description: "Novidades do criador, @kubai087" },
      heroLabel: "GitHub",
      heroAria: "Ver o código-fonte do Lumno no GitHub",
    },
    installLabel: "Instalar",
    installAria: "Ver opções para instalar o Lumno",
    installChromeStoreLabel: "Chrome Web Store",
    installEdgeStoreLabel: "Complementos do Microsoft Edge",
    installFirefoxStoreLabel: "Complementos do Firefox",
    installChromeRecommendation: "Recomendado",
    installChromeRecommendationNote: "Atualiza primeiro",

    heroTitle: "Seu navegador, às suas ordens.",
    heroTitleSerif: { lead: "Seu navegador,", accent: "às suas ordens." },
    heroOpenSource: {
      label: "Código aberto sob GPL 3.0",
      aria: "Ver o código-fonte do Lumno no GitHub",
      ariaWithStars: "Ver o código-fonte do Lumno no GitHub ({count} estrelas)",
    },
    heroDescription:
      "O Lumno é uma barra de comandos minimalista e uma nova aba ágil de código aberto.\nCom um atalho, você pesquisa abas, favoritos e histórico.",
    heroInstallLabel: "Instalar o Lumno, é grátis",
    heroInstallAria: {
      chrome: "Instalar o Lumno grátis pela Chrome Web Store",
      edge: "Instalar o Lumno grátis pelos Complementos do Microsoft Edge",
      firefox: "Instalar o Lumno grátis pelos Complementos do Firefox",
    },
    firefoxCopy: {
      browsersLabel: "Funciona no Chrome, no Edge, no Firefox e na maioria dos navegadores Chromium",
    },
    heroDemoAria: "Demonstração da barra de comandos do Lumno: pesquisa no navegador, em sites e comandos",

    commandBar: {
      name: "Barra de comandos",
      eyebrow: "Busca global",
      title: "Uma barra poderosa,\nem qualquer página.",
      tabsPart: { title: "Muitas abas, todas sob controle", lead: "A gestão de abas que você já conhece, em qualquer navegador" },
      search: {
        title: "Abas, favoritos, histórico.\nPesquise tudo.",
        description: "Encontra títulos e URLs mesmo sem acentos ou maiúsculas.",
        query: "design",
        mark: "design",
        switchLabel: "Alternar",
        openLabel: "Nova guia",
        results: [
          { icon: "gh", title: "lumno-web - Design do site", detail: "github.com/kubai087/lumno-web", source: "Aberta", kind: "tab" },
          { icon: "yt", title: "Design systems em 10 minutos", detail: "YouTube / Design / Assistir mais tarde", source: "Favorito", kind: "bookmark" },
          { icon: "wk", title: "Design de interação – Wikipédia", detail: "pt.wikipedia.org", source: "Histórico", kind: "history" },
          { icon: "rd", title: "r/design - Reddit", detail: "reddit.com/r/design", source: "Frequente", kind: "top" },
        ],
        webTitle: "Pesquisar \"design\"",
        webAction: "Pesquisar",
      },
      scopes: {
        title: "Sites e IA em uma só tecla",
        description: "Painel Tab fluido, sem tirar as mãos do teclado.",
        items: {
          site: { title: "Pesquisa no site", description: "53 sites integrados como Reddit e GitHub, e personalizáveis." },
          ai: { title: "Pesquisa com IA", description: "Digite o prompt e aperte Enter para enviar na hora." },
          aggregate: { title: "Pesquisas combinadas", description: "Reúna resultados de vários sites em uma única busca." },
        },
        query: "fones de ouvido",
        aggregates: ["Compras", "Estudos"],
        navigateLabel: "Mover",
        selectLabel: "Alternar",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "pplx", name: "Perplexity" },
          { key: "ds", name: "DeepSeek" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 1,
      },
      tabWords: { openTabs: "Pesquisar nas guias abertas", splitView: "Tela dividida" },
    },
    aiIntent: {
      title: "Selecione o texto.\nPergunte à IA.",
      description: "Um clique e a IA responde em segundo plano.",
    },
    newTab: {
      eyebrow: "Nova aba",
      title: "Seus favoritos e sites\nem cada nova aba.",
      description: "Cheia de papéis de parede integrados para um astral novo todo dia.",
      screenshotAlt: "Nova aba do Lumno com papel de parede, caixa de pesquisa e cartões de sites",
      screenshotOpenLabel: "Ver em tamanho real",
      screenshotCloseLabel: "Fechar a visualização ampliada",
      filters: {
        alt: "A nova aba do Lumno com filtros diferentes sobre a mesma pintura de uma vila com neve",
        tablistLabel: "Prévia dos filtros do papel de parede",
        compareLabel: "Arraste para comparar o original com o filtro",
        searchPlaceholder: "Pesquise ou digite um URL…",
        items: {
          none: { name: "Original", note: "O papel de parede como ele é" },
          blur: { name: "Vidro fosco", note: "Desfoque suave atrás do conteúdo" },
          grain: { name: "Granulado", note: "Ruído fino, como em filme" },
          blocks: { name: "Blocos", note: "Remontado em pixels" },
          halftone: { name: "Retícula", note: "Pontos de impressão gráfica" },
          dither: { name: "Pontilhado", note: "Visual retrô com poucas cores" },
          ascii: { name: "ASCII", note: "Sombras ou luzes feitas de texto" },
          crt: { name: "CRT", note: "Linhas, brilho e tela curva" },
        },
      },
      wallpapers: {
        label: "Papéis de parede",
        title: "Papéis de parede diários",
        description: "Fontes selecionadas, galeria integrada ou suas próprias imagens.",
        alt: "O painel de aparência do Lumno alternando entre os papéis de parede integrados",
      },
      dark: {
        label: "Modo escuro",
        title: "Modo escuro",
        description: "Muda automaticamente com o seu navegador.",
        alt: "A nova aba do Lumno no modo escuro",
      },
      bookmarks: {
        label: "Favoritos",
        title: "3 layouts de favoritos",
        description: "Listas aninhadas, pastas ou barra fixada no topo.",
        alt: "Três layouts de favoritos na nova aba do Lumno: pastas, menus aninhados e barra superior",
        views: { folder: "Pastas", list: "Menus", top: "Barra superior" },
      },
      dock: {
        label: "Atalhos",
        title: "Atalhos de sites",
        description: "Mostra seus sites frequentes, com suporte a pastas.",
        alt: "Ícones de atalho que crescem sob o ponteiro",
      },
      clock: {
        label: "Relógio",
        title: "Relógio",
        description: "Personalize a fonte e o estilo de exibição.",
        alt: "Um relógio acima da caixa de pesquisa",
      },
      zen: {
        label: "Modo Zen",
        title: "Modo Zen",
        description: "Sua nova aba no estilo mais minimalista.",
        alt: "A nova aba no modo Zen, só com a caixa de pesquisa",
      },
      scene: {
        searchPlaceholder: "Pesquise ou digite um URL…",
        bookmarksHeading: "Favoritos",
        sourceLabel: "Origem",
        sources: ["Integrados", "Local", "Bing", "Selecionados"],
        lightLabel: "Claro",
        darkLabel: "Escuro",
        systemLabel: "Seguir o sistema",
        folders: ["Referências", "Diretrizes", "Inspiração", "Concorrentes", "Pesquisa IA", "Design systems"],
        subfolder: "Ícones",
        zenOff: "Zen: desativado",
        zenEnter: "Lumno: entrar no modo Zen",
      },
      wallpaperPart: {
        title: "Sete filtros para personalizar sua página inicial",
      },
      toolsPart: {
        title: "Minimalista ou prático, você escolhe",
        lead: "Uma nova aba do seu jeito",
        previous: "Anterior",
        next: "Próximo",
      },
    },
    pageTools: {
      eyebrow: "Na página",
      title: "Pergunte, veja, assista.\nNavegar com mais leveza.",
    },
    utilities: {
      clip: { title: "Recorte da Web", description: "Mantenha parte da página à vista numa janela flutuante." },
      autoPip: {
        title: "Picture-in-picture automático",
        description: "Troque de aba e o vídeo continua numa janela pequena.",
      },
      linkPreview: {
        title: "Prévia de links",
        description: "Shift + clique para ver um link sem abrir outra aba.",
      },
      tabSwitcher: { title: "Alternador de abas", description: "Alterne rápido entre as 5 abas visitadas recentemente." },
      progress: {
        title: "Cartões de progresso",
        description: "Lembra o episódio para você continuar de onde parou.",
      },
      pinned: { title: "Recuperação de abas", description: "Restaura abas fixadas automaticamente após reiniciar." },
      openTabs: { title: "Lista de abas", description: "Pesquise e vá direto para qualquer aba aberta." },
      splitView: { title: "Tela dividida por atalho", description: "Abra qualquer resultado em tela dividida com um atalho." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Bem avaliada,\nfeita em público.",
      ariaLabel: "Avaliações reais da Chrome Web Store",
      avatarLabel: "Avatar de {name}",
      storeLinkLabel: "Ler todas as avaliações",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "Privacidade e segurança\nem primeiro lugar.",
      points: {
        local: "Não coleta nenhum dado",
        source: "Código aberto sob GPL-3.0",
        optional: "Várias formas de sincronizar",
      },
      art: {
        privacy: {
          title: "Dados que o Lumno coleta",
          status: "Nenhum",
          items: { history: "Histórico", bookmarks: "Favoritos e abas", searches: "Pesquisas", usage: "Estatísticas de uso", location: "Localização" },
        },
        sync: {
          browser: "Sincronização do navegador",
          webdav: "WebDAV",
          file: "Arquivo exportado",
        },
      },
      browsersLabel: "Funciona no Chrome, no Edge e na maioria dos navegadores Chromium",
      browserNames: BROWSER_NAMES,
      githubLabel: "Ver o código no GitHub",
    },
    faqTitle: "Suas perguntas,\nrespondidas.",
    faqAskLabel: "Perguntar no GitHub",
    faqItems: [
      {
        question: "O Lumno é gratuito? Preciso criar uma conta?",
        answer:
          "Totalmente gratuito, e o código é aberto sob a licença GPL-3.0 no GitHub. Não existe conta: é só instalar e usar.",
      },
      {
        question: "Quais navegadores são compatíveis?",
        answer:
          "Navegadores Chromium que instalam extensões do Chrome, como Chrome, Edge, Dia, Brave e Vivaldi. Safari e Firefox ainda não são compatíveis. No Dia, você usa a barra de comandos, mas não a nova aba do Lumno.",
        firefoxAnswer:
          "Navegadores Chromium que instalam extensões do Chrome, como Chrome, Edge, Dia, Brave e Vivaldi, além do Firefox 140 ou mais recente e navegadores baseados no Firefox, como o Zen. Safari ainda não é compatível. No Dia, você usa a barra de comandos, mas não a nova aba do Lumno.",
      },
      {
        question: "O Lumno envia meus dados de navegação?",
        answer:
          "Não. Abas, favoritos e histórico são pesquisados no seu dispositivo. Só quando você faz uma pesquisa na web ou com IA o que você digita vai para o buscador ou site de IA que você escolheu.",
      },
      {
        question: "Posso manter minha nova aba atual e usar só a barra de comandos?",
        answer:
          "Pode. Deixe o Lumno ativado e reinstale sua outra extensão de nova aba para ela voltar a assumir a nova aba. A barra de comandos não muda.",
      },
      {
        question: "O Arc foi encerrado. Posso continuar com a barra de comandos que já conheço?",
        answer:
          "Sim. O Arc foi encerrado em 22 de dezembro de 2026, mas o Lumno se inspira nas interações dele (sem relação com o Arc): no Dia, no Chrome ou no Edge, você abre a barra de comandos a qualquer momento, pesquisa tudo num só lugar e troca de aba num instante. Defina o atalho como ⌘ T para ter o Arc que você conhece. Você ainda pode importar seus dados do Arc para o Dia ou exportá-los: não desinstale o Arc antes de terminar.",
        guide: { slug: "arc-command-bar", label: "Ver o guia para sair do Arc" },
      },
      {
        question: "Qual é o atalho padrão? Dá para mudar?",
        answer:
          "O padrão é ⌘ ⇧ K no Mac e Ctrl + Shift + K no Windows. Você pode mudar em `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "O padrão é ⌘ ⇧ K no Mac e Ctrl + Shift + K no Windows. Você pode mudar em `chrome://extensions/shortcuts`. No Firefox, é ⌃ ⇧ K no Mac e Alt + K no Windows e no Linux; mude pelo menu de engrenagem em `about:addons`.",
      },
      {
        question: "Dá para sincronizar as configurações entre dispositivos?",
        answer:
          "Dá. Por padrão, elas sincronizam pela sua conta do navegador. Ative o WebDAV (um NAS ou seu próprio servidor, por exemplo) para sincronizar também ícones e papéis de parede entre navegadores diferentes.",
      },
      {
        question: "Por que o atalho abre uma nova aba em algumas páginas?",
        answer:
          "Os navegadores não deixam nenhuma extensão rodar em páginas protegidas, como as configurações `chrome://` e a Chrome Web Store, então o Lumno não consegue mostrar a barra de comandos ali e abre uma nova aba com a caixa de pesquisa. Não é um erro. Se preferir a nova aba do próprio navegador, escolha “Follow browser setting” em Settings › General › Shortcut Settings › Restricted page behavior. Para arquivos PDF e HTML locais, ative “Permitir acesso aos URLs de arquivo” na página de detalhes da extensão.",
        firefoxAnswer:
          "Os navegadores não deixam nenhuma extensão rodar em páginas protegidas, como as configurações `chrome://`, as páginas `about:` do Firefox e as lojas de extensões, então o Lumno não consegue mostrar a barra de comandos ali e abre uma nova aba com a caixa de pesquisa. Não é um erro. Se preferir a nova aba do próprio navegador, escolha “Follow browser setting” em Settings › General › Shortcut Settings › Restricted page behavior. Nos navegadores Chromium, ative “Permitir acesso aos URLs de arquivo” na página de detalhes da extensão para usá-la também em arquivos PDF e HTML locais.",
      },
      {
        question: "O que muda na versão para Firefox?",
        answer:
          "Os principais recursos são os mesmos da versão para Chrome. Instale pelos Complementos do Firefox, inclusive em navegadores baseados no Firefox, como Zen e LibreWolf. Por limitações do Firefox, Web Clip e o picture-in-picture automático não estão disponíveis, e a barra de comandos não abre em páginas `about:`, no site de complementos nem em arquivos locais.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Migrar do Arc",
      guideLabel: "Ver o guia para sair do Arc",
      compareLabel: "Comparativo de recursos",
      rows: {
        commandBar: "Barra de comandos",
        tabSwitcher: "Seletor de abas",
        splitView: "Tela dividida",
        copyUrl: "Copiar a URL atual",
        pinned: "Abas fixadas",
        autoPip: "Picture-in-picture",
        sidebar: "Barra lateral e Spaces",
      },
      states: { yes: "Sim", no: "Não" },
    },
    faqMore: { lead: "Não encontrou sua pergunta? ", link: "Visite a central de ajuda", expand: "Mais perguntas" },
    finalDescription: "Grátis, de código aberto e sem cadastro.",

    footerTagline: "Uma barra de comandos e uma nova aba minimalista de código aberto para o seu navegador.",
    footerProduct: "Produto",
    footerSupport: "Suporte",
    footerRelease: "Novidades",
    footerReportIssue: "Relatar um problema",
    footerPrivacy: "Privacidade",
    footerMoreProjects: "Outros projetos",
    footerFriends: "Sites amigos",
    footerSocialAria: "Seguir o Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "Extensão: GPL-3.0",
    footerWebsiteSource: "Código-fonte do site: MIT",
    languageSelectAria: "Escolher idioma",
  },
  ru: {
    navigationAria: "Основная навигация",
    navFeatures: "Возможности",
    navRelease: "Что нового",
    navMoreMenuAria: "Показать ещё ссылки",
    community: {
      kind: "open",
      label: "Сообщество",
      contactLabel: "Связаться",
      contactMenuAria: "Открыть профили автора",
      title: "Сообщество Lumno",
      closeLabel: "Закрыть",
      github: { label: "Спросить на GitHub", description: "Ошибки, идеи и вопросы — открыто" },
      x: { label: "Следить в X", description: "Новости от автора, @kubai087" },
      heroLabel: "GitHub",
      heroAria: "Исходный код Lumno на GitHub",
    },
    installLabel: "Установить",
    installAria: "Варианты установки Lumno",
    installChromeStoreLabel: "Интернет-магазин Chrome",
    installEdgeStoreLabel: "Надстройки Microsoft Edge",
    installFirefoxStoreLabel: "Дополнения Firefox",
    installChromeRecommendation: "Рекомендуем",
    installChromeRecommendationNote: "Обновления быстрее",

    heroTitle: "Весь браузер — под рукой.",
    heroTitleSerif: { lead: "Весь браузер —", accent: "под рукой." },
    heroOpenSource: {
      label: "Открытый код, GPL 3.0",
      aria: "Исходный код Lumno на GitHub",
      ariaWithStars: "Исходный код Lumno на GitHub (звёзд: {count})",
    },
    heroDescription:
      "Lumno — простая командная панель и удобная новая вкладка с открытым кодом.\nОдно сочетание клавиш ищет по вкладкам, закладкам и истории.",
    heroInstallLabel: "Установить Lumno — бесплатно",
    heroInstallAria: {
      chrome: "Бесплатно установить Lumno из интернет-магазина Chrome",
      edge: "Бесплатно установить Lumno из надстроек Microsoft Edge",
      firefox: "Бесплатно установить Lumno из дополнений Firefox",
    },
    firefoxCopy: {
      browsersLabel: "Работает в Chrome, Edge, Firefox и большинстве браузеров на Chromium",
    },
    heroDemoAria: "Демонстрация командной панели Lumno: поиск по браузеру, по сайтам и команды",

    commandBar: {
      name: "Командная панель",
      eyebrow: "Глобальный поиск",
      title: "Мощная командная панель\nна любой странице.",
      tabsPart: { title: "Вкладок много, и все под контролем", lead: "Привычное управление вкладками — в любом браузере" },
      search: {
        title: "Вкладки, закладки, история.\nИщите всё сразу.",
        description: "Находит заголовки и адреса — даже с неправильной раскладкой.",
        query: "дизайн",
        mark: "дизайн",
        switchLabel: "Перейти",
        openLabel: "Новая вкладка",
        results: [
          { icon: "gh", title: "lumno-web - Дизайн сайта", detail: "github.com/kubai087/lumno-web", source: "Открыта", kind: "tab" },
          { icon: "yt", title: "Дизайн-системы за 10 минут", detail: "YouTube / Дизайн / Смотреть позже", source: "Закладка", kind: "bookmark" },
          { icon: "wk", title: "Дизайн интерфейса — Википедия", detail: "ru.wikipedia.org", source: "История", kind: "history" },
          { icon: "rd", title: "Reddit - Всё про дизайн", detail: "reddit.com/r/design", source: "Частое", kind: "top" },
        ],
        webTitle: "Искать «дизайн»",
        webAction: "Найти",
      },
      scopes: {
        title: "Сайты и ИИ — по одной клавише",
        description: "Плавная панель Tab: руки не покидают клавиатуру.",
        items: {
          site: { title: "Поиск по сайту", description: "53 встроенных сайта вроде Reddit и GitHub, плюс свои." },
          ai: { title: "Поиск с ИИ", description: "Введите промпт и нажмите Enter для отправки." },
          aggregate: { title: "Сводные поиски", description: "Результаты сразу с нескольких сайтов за один запрос." },
        },
        query: "наушники",
        aggregates: ["Покупки", "Учёба"],
        navigateLabel: "Перемещение",
        selectLabel: "Выбрать",
        providers: [
          { key: "gpt", name: "ChatGPT" },
          { key: "gm", name: "Gemini" },
          { key: "ds", name: "DeepSeek" },
          { key: "pplx", name: "Perplexity" },
          { key: "kimi", name: "Kimi" },
          { key: "mx", name: "MiniMax" },
        ],
        pick: 2,
      },
      tabWords: { openTabs: "Поиск по открытым вкладкам", splitView: "Разделить окно" },
    },
    aiIntent: {
      title: "Выделите текст.\nСпросите ИИ.",
      description: "Один клик — и ИИ ответит в фоновой вкладке.",
    },
    newTab: {
      eyebrow: "Новая вкладка",
      title: "Закладки и сайты\nв каждой новой вкладке.",
      description: "Большая коллекция встроенных обоев — для хорошего настроения каждый день.",
      screenshotAlt: "Новая вкладка Lumno: фон, строка поиска и карточки сайтов",
      screenshotOpenLabel: "Открыть крупно",
      screenshotCloseLabel: "Закрыть крупный просмотр",
      filters: {
        alt: "Новая вкладка Lumno с разными фильтрами на одной и той же картине с заснеженной деревней",
        tablistLabel: "Предпросмотр фильтров фона",
        compareLabel: "Потяните, чтобы сравнить оригинал и фильтр",
        searchPlaceholder: "Введите запрос или URL…",
        items: {
          none: { name: "Оригинал", note: "Фон как есть" },
          blur: { name: "Матовое стекло", note: "Мягкое размытие под контентом" },
          grain: { name: "Зерно", note: "Мелкий шум, как на плёнке" },
          blocks: { name: "Блоки", note: "Картина из пиксельных плиток" },
          halftone: { name: "Растр", note: "Точечный растр, как в печати" },
          dither: { name: "Дизеринг", note: "Ретро с ограниченной палитрой" },
          ascii: { name: "ASCII", note: "Тени или света из символов" },
          crt: { name: "ЭЛТ", note: "Строки развёртки, свечение, изгиб" },
        },
      },
      wallpapers: {
        label: "Фоны",
        title: "Обои дня",
        description: "Подборки, встроенная коллекция или свои изображения.",
        alt: "Панель оформления Lumno: переключение встроенных фонов",
      },
      dark: {
        label: "Тёмная тема",
        title: "Тёмная тема",
        description: "Переключается вслед за браузером.",
        alt: "Новая вкладка Lumno в тёмной теме",
      },
      bookmarks: {
        label: "Закладки",
        title: "3 вида закладок",
        description: "Вложенные списки, папки или закреплённая верхняя панель.",
        alt: "Три вида закладок в новой вкладке Lumno: папки, вложенные меню и верхняя панель",
        views: { folder: "Папки", list: "Меню", top: "Панель" },
      },
      dock: {
        label: "Ярлыки",
        title: "Ярлыки сайтов",
        description: "Показывает частые сайты, поддерживает папки.",
        alt: "Значки ярлыков, увеличивающиеся под курсором",
      },
      clock: {
        label: "Часы",
        title: "Часы",
        description: "Настраиваемые шрифт и вид отображения.",
        alt: "Часы над строкой поиска",
      },
      zen: {
        label: "Режим Zen",
        title: "Режим Zen",
        description: "Максимально минималистичная новая вкладка.",
        alt: "Новая вкладка в режиме Zen, только со строкой поиска",
      },
      scene: {
        searchPlaceholder: "Введите запрос или URL…",
        bookmarksHeading: "Закладки",
        sourceLabel: "Источник",
        sources: ["Встроенные", "Локальные", "Bing", "Подборка"],
        lightLabel: "Светлая",
        darkLabel: "Темная",
        systemLabel: "Как в системе",
        folders: ["Справочники", "Гайдлайны", "Вдохновение", "Конкуренты", "ИИ", "Дизайн-системы"],
        subfolder: "Иконки",
        zenOff: "Zen: выкл.",
        zenEnter: "Lumno: включить режим Zen",
      },
      wallpaperPart: {
        title: "Семь фильтров для вашей стартовой страницы",
      },
      toolsPart: {
        title: "Минимализм или максимум — решать вам",
        lead: "Новая вкладка по вашему вкусу",
        previous: "Назад",
        next: "Вперёд",
      },
    },
    pageTools: {
      eyebrow: "На странице",
      title: "Вопросы, превью, видео.\nБраузер стал изящнее.",
    },
    utilities: {
      clip: { title: "Вырезка страницы", description: "Часть страницы остаётся на виду в плавающем окне." },
      autoPip: {
        title: "Авто «картинка в картинке»",
        description: "Смените вкладку — видео продолжится в маленьком окне.",
      },
      linkPreview: {
        title: "Предпросмотр ссылок",
        description: "Shift + щелчок покажет ссылку без новой вкладки.",
      },
      tabSwitcher: {
        title: "Переключатель вкладок",
        description: "Быстрое переключение между 5 последними вкладками.",
      },
      progress: {
        title: "Карточки прогресса",
        description: "Запоминает серию, чтобы вы продолжили с того же места.",
      },
      pinned: { title: "Восстановление вкладок", description: "Автоматически возвращает закреплённые вкладки после перезапуска." },
      openTabs: { title: "Список вкладок", description: "Ищите и переходите к любой открытой вкладке." },
      splitView: { title: "Быстрое разделение", description: "Откройте любой результат поиска рядом в одно нажатие." },
    },
    reviews: {
      eyebrow: "Интернет-магазин Chrome",
      title: "Высокий рейтинг,\nразработка открыта.",
      ariaLabel: "Настоящие отзывы из интернет-магазина Chrome",
      avatarLabel: "Аватар пользователя {name}",
      storeLinkLabel: "Читать все отзывы",
      quotes: ["«", "»"],
    },
    openSource: {
      title: "Приватность и защита\nна первом месте.",
      points: {
        local: "Не собирает никаких данных",
        source: "Открытый код под GPL-3.0",
        optional: "Синхронизация на выбор",
      },
      art: {
        privacy: {
          title: "Какие данные собирает Lumno",
          status: "Никакие",
          items: { history: "История", bookmarks: "Закладки и вкладки", searches: "Запросы", usage: "Статистика", location: "Местоположение" },
        },
        sync: {
          browser: "Синхронизация браузера",
          webdav: "WebDAV",
          file: "Файл экспорта",
        },
      },
      browsersLabel: "Работает в Chrome, Edge и большинстве браузеров на Chromium",
      browserNames: BROWSER_NAMES,
      githubLabel: "Исходный код на GitHub",
    },
    faqTitle: "Вопросы\nи ответы.",
    faqAskLabel: "Спросить на GitHub",
    faqItems: [
      {
        question: "Lumno бесплатный? Нужна ли регистрация?",
        answer:
          "Полностью бесплатный, с открытым кодом под лицензией GPL-3.0 на GitHub. Аккаунтов нет: установите и пользуйтесь.",
      },
      {
        question: "Какие браузеры поддерживаются?",
        answer:
          "Браузеры на Chromium, в которые можно ставить расширения Chrome: Chrome, Edge, Dia, Brave, Vivaldi и другие. Safari и Firefox пока не поддерживаются. В Dia доступна командная панель, но не новая вкладка Lumno.",
        firefoxAnswer:
          "Браузеры на Chromium, в которые можно ставить расширения Chrome: Chrome, Edge, Dia, Brave, Vivaldi и другие, а также Firefox 140 и новее и браузеры на основе Firefox, например Zen. Safari пока не поддерживается. В Dia доступна командная панель, но не новая вкладка Lumno.",
      },
      {
        question: "Lumno отправляет мои данные о просмотре?",
        answer:
          "Нет. Вкладки, закладки и история ищутся прямо на устройстве. Введённый текст уходит в выбранный поисковик или сервис ИИ, только когда вы запускаете веб-поиск или поиск с ИИ.",
      },
      {
        question: "Можно оставить свою новую вкладку и пользоваться только командной панелью?",
        answer:
          "Да. Оставьте Lumno включённым и переустановите своё расширение новой вкладки, чтобы оно снова её заняло. Командная панель продолжит работать.",
      },
      {
        question: "Arc закрылся. Можно сохранить привычную командную панель?",
        answer:
          "Да. Arc прекратил работу 22 декабря 2026 года, а Lumno вдохновлён его интерфейсом (и никак с Arc не связан): в Dia, Chrome или Edge вы так же вызываете командную панель в любой момент, ищете всё в одном месте и мгновенно переключаетесь. Назначьте сочетание ⌘ T — и всё будет как в Arc. Данные из Arc по-прежнему можно импортировать в Dia или экспортировать — не удаляйте Arc, пока не закончите.",
        guide: { slug: "arc-command-bar", label: "Руководство по переходу с Arc" },
      },
      {
        question: "Какое сочетание клавиш по умолчанию? Можно ли его изменить?",
        answer:
          "По умолчанию ⌘ ⇧ K на Mac и Ctrl + Shift + K в Windows. Изменить его можно на странице `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "По умолчанию ⌘ ⇧ K на Mac и Ctrl + Shift + K в Windows. Изменить его можно на странице `chrome://extensions/shortcuts`. В Firefox — ⌃ ⇧ K на Mac и Alt + K в Windows и Linux; изменить его можно через меню с шестерёнкой на странице `about:addons`.",
      },
      {
        question: "Настройки синхронизируются между устройствами?",
        answer:
          "Да. По умолчанию они синхронизируются через аккаунт браузера. Включите WebDAV (например, NAS или собственный сервер), чтобы синхронизировать между разными браузерами ещё и значки с фонами.",
      },
      {
        question: "Почему на некоторых страницах сочетание клавиш открывает новую вкладку?",
        answer:
          "Браузеры не пускают расширения на защищённые страницы, например настройки `chrome://` и интернет-магазин Chrome. Lumno не может показать там командную панель и вместо этого открывает новую вкладку со строкой поиска — это не ошибка. Чтобы открывалась новая вкладка самого браузера, выберите «Follow browser setting» в Settings › General › Shortcut Settings › Restricted page behavior. Для локальных PDF- и HTML-файлов включите «Разрешить открывать файлы по ссылкам» на странице сведений о расширении.",
        firefoxAnswer:
          "Браузеры не пускают расширения на защищённые страницы, например настройки `chrome://`, страницы `about:` в Firefox и магазины расширений. Lumno не может показать там командную панель и вместо этого открывает новую вкладку со строкой поиска — это не ошибка. Чтобы открывалась новая вкладка самого браузера, выберите «Follow browser setting» в Settings › General › Shortcut Settings › Restricted page behavior. В браузерах на Chromium включите «Разрешить открывать файлы по ссылкам» на странице сведений о расширении, чтобы пользоваться им и в локальных PDF- и HTML-файлах.",
      },
      {
        question: "Чем отличается версия для Firefox?",
        answer:
          "Основные функции те же, что и в версии для Chrome. Установите её из дополнений Firefox — в том числе в браузеры на основе Firefox, например Zen и LibreWolf. Из-за ограничений Firefox недоступны Web Clip и авто «картинка в картинке», а командную панель нельзя открыть на страницах `about:`, на сайте дополнений и в локальных файлах.",
        firefoxOnly: true,
      },
    ],
    arc: {
      title: "Переход с Arc",
      guideLabel: "Руководство по переходу с Arc",
      compareLabel: "Сравнение функций",
      rows: {
        commandBar: "Командная панель",
        tabSwitcher: "Переключатель вкладок",
        splitView: "Разделение экрана",
        copyUrl: "Копирование адреса",
        pinned: "Закреплённые вкладки",
        autoPip: "Картинка в картинке",
        sidebar: "Боковая панель и Spaces",
      },
      states: { yes: "Есть", no: "Нет" },
    },
    faqMore: { lead: "Не нашли свой вопрос? ", link: "Загляните в справку", expand: "Ещё вопросы" },
    finalDescription: "Бесплатно, с открытым кодом и без регистрации.",

    footerTagline: "Командная панель и минималистичная новая вкладка с открытым исходным кодом.",
    footerProduct: "Продукт",
    footerSupport: "Поддержка",
    footerRelease: "Что нового",
    footerReportIssue: "Сообщить о проблеме",
    footerPrivacy: "Конфиденциальность",
    footerMoreProjects: "Другие проекты",
    footerFriends: "Друзья",
    footerSocialAria: "Следить за Lumno",
    footerGithub: "GitHub",
    footerCopyright: "Lumno",
    footerExtensionLicense: "Расширение: GPL-3.0",
    footerWebsiteSource: "Исходный код сайта: MIT",
    languageSelectAria: "Выбрать язык",
  },
};

/**
 * `firefoxListed` swaps in the Firefox wording; leave it off until Firefox Add-ons
 * serves a listed version, so the site never promises a store that isn't live.
 */
export function getHomeContent(
  locale: SupportedLocale,
  { firefoxListed = false }: { firefoxListed?: boolean } = {},
): HomeContent {
  const content = keepCopyTogether(HOME_CONTENT[locale] || HOME_CONTENT["zh-CN"], locale);
  if (!firefoxListed) return { ...content, faqItems: content.faqItems.filter((item) => !item.firefoxOnly) };
  return {
    ...content,
    openSource: {
      ...content.openSource,
      browsersLabel: content.firefoxCopy.browsersLabel,
      browserNames: content.openSource.browserNames.flatMap((name) => (name === "Edge" ? [name, "Firefox"] : [name])),
    },
    faqItems: content.faqItems.map((item) => (item.firefoxAnswer ? { ...item, answer: item.firefoxAnswer } : item)),
  };
}
