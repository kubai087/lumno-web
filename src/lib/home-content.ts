import type { SupportedLocale } from "./locales";
import type { InstallStore } from "./site-links";
import type { GuideNavKey } from "./guides";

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
      followLabel: string;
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
    /** Arc's logo follows its name. */
    title: string;
    lead: string;
    guideLabel: string;
    note: string;
    rows: Record<HomeArcRowId, { title: string; description: string }>;
    /** What stands where a feature has no keys. */
    states: { custom: string; settings: string; byDefault: string; browser: string };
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

/** Shown when the pointer rests on a feature that links to its help page. */
export const GUIDE_HINT: Record<SupportedLocale, string> = {
  "zh-CN": "了解用法",
  "zh-TW": "了解用法",
  en: "How to use it",
  ja: "使い方を見る",
  ko: "사용법 보기",
  de: "So geht’s",
  fr: "Mode d’emploi",
  es: "Cómo se usa",
  "pt-BR": "Como usar",
  ru: "Как пользоваться",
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
      askLabel: "直接问作者（秒回）",
      askAria: "打开用户群二维码，直接向作者提问",
      qrAlt: "Lumno 微信群二维码",
      qrWechatHint: "长按二维码，选择「识别图中的二维码」即可加入",
      qrPhoneHint: "长按图片存到相册，再用微信「扫一扫」从相册选取",
      followLabel: "关注作者",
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
      "Lumno 是开源的浏览器命令栏与精美新标签页插件\n按下快捷键，直接搜标签页、书签和历史记录",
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
        title: "一次搜遍标签页、书签和历史记录",
        description: "何必记住存在哪里，输入拼音也能搜到",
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
        title: "搜网站、问 AI，都不用先打开它们",
        description: "在搜索框里连按两下\u00A0Tab，选择去哪里搜，再输入内容",
        items: {
          site: { title: "站内搜索", description: "直接搜小红书、知乎、GitHub\u00A0等\u00A046\u00A0个网站" },
          ai: { title: "AI 搜索", description: "选好\u00A0AI，打开时问题已经填好" },
          aggregate: { title: "聚合搜索", description: "搜一次，同时打开京东、小红书等几个网站" },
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
        description: "来源可选名画、风光和\u00A0Bing\u00A0每日一图",
        alt: "Lumno 外观设置面板：在内置壁纸之间切换",
      },
      dark: {
        label: "深色模式",
        title: "深色模式",
        description: "跟随系统自动切换，壁纸也一起换成夜景",
        alt: "深色模式下的 Lumno 新标签页，月夜山水壁纸",
      },
      bookmarks: {
        label: "书签",
        title: "三种书签布局",
        description: "点开文件夹、悬停展开列表，或固定在页面顶部",
        alt: "Lumno 新标签页的三种书签布局：多层文件夹、多级列表与顶部书签栏",
        views: { folder: "多层文件夹", list: "多级列表", top: "顶部书签栏" },
      },
      dock: {
        label: "快捷方式",
        title: "网站快捷方式",
        description: "常用网站排在搜索框下方，点一下就打开",
        alt: "悬停时放大的快捷方式图标",
      },
      clock: {
        label: "时间与名句",
        title: "时钟和每日诗词",
        description: "时钟显示在搜索框上方，诗词每天更换",
        alt: "搜索框上方的时钟与下方的每日名句",
      },
      zen: {
        label: "Zen 模式",
        title: "Zen\u00A0模式",
        description: "输入\u00A0/zen，页面只留搜索框，再输一次恢复",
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
        lead: "100%\u00A0个性化的超级新标签页",
        previous: "上一张",
        next: "下一张",
      },
    },
    pageTools: {
      eyebrow: "网页工具",
      title: "提问、预览、看视频，不用来回切换",
    },
    utilities: {
      clip: { title: "网页剪裁", description: "把网页的一部分放进悬浮窗，方便随时对照" },
      autoPip: {
        title: "视频自动画中画",
        description: "切换标签页后，视频在小窗里继续播放",
      },
      linkPreview: { title: "网页预览", description: "按住 Shift 点击链接，不用新开标签页就能看" },
      tabSwitcher: { title: "标签切换器", description: "按最近使用的顺序列出，不用在标签栏里找" },
      progress: {
        title: "追剧追更卡片",
        description: "自动记录看到哪一集，下次接着看",
      },
      pinned: { title: "固定标签页恢复", description: "重启浏览器后自动恢复，不用重新打开" },
      openTabs: { title: "已打开标签页", description: "唤出命令栏就能看到，按\u00A0Tab\u00A0只搜这些" },
      splitView: { title: "分屏打开", description: "把搜到的网页放在当前页旁边，需\u00A0Chrome\u00A0155\u00A0及以上" },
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
          "不会。标签页、书签和历史记录都在本地检索。只有在网页搜索或 AI 搜索时，你输入的内容才会发送给你选择的搜索引擎或 AI 网站。",
      },
      {
        question: "Arc 停用了，换浏览器后还能用上熟悉的命令栏吗？",
        answer:
          "可以。Arc 已于 2026 年 12 月 22 日停用，Lumno 的交互借鉴了 Arc（与 Arc 官方无关），在 Dia、Chrome、Edge 里同样能随时唤出命令栏，统一搜索、快速切换。把快捷键改成 ⌘ T，就是熟悉的 Arc 手感。Arc 里的数据仍可导入 Dia 或导出，完成之前请不要卸载 Arc。",
        guide: { slug: "arc-command-bar", label: "查看 Arc 迁移指南" },
      },
      {
        question: "能只用命令栏，继续用原来的新标签页吗？",
        answer:
          "可以。保持 Lumno 开启，再重新安装原来的新标签页扩展，让它重新接管新标签页即可，命令栏不受影响。",
      },
      {
        question: "默认快捷键是什么？可以修改吗？",
        answer:
          "Mac 上默认是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可在 `chrome://extensions/shortcuts` 中修改。",
        firefoxAnswer:
          "Mac 上默认是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可在 `chrome://extensions/shortcuts` 中修改。Firefox 中默认是 ⌃ ⇧ K（Mac）或 Alt + K（Windows / Linux），可在 `about:addons` 右上角的齿轮菜单里修改。",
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
      {
        question: "设置能在多台设备之间同步吗？",
        answer:
          "可以。默认通过浏览器账号同步；开启 WebDAV（支持坚果云和自建服务器）后，还能在不同浏览器之间同步图标和壁纸。",
      },
    ],
    arc: {
      title: "从 Arc 迁移",
      lead: "你熟悉的操作与功能，现可在任意浏览器上重现",
      guideLabel: "查看 Arc 迁移指南",
      note: "Lumno\u00A0的很多功能受\u00A0Arc\u00A0启发，感谢\u00A0Arc\u00A0团队",
      rows: {
        commandBar: { title: "命令栏", description: "搜标签页、书签和历史记录，快捷键可以自己改" },
        tabSwitcher: { title: "标签切换器", description: "按最近使用的顺序来回切换" },
        splitView: { title: "分屏", description: "把网页放在当前页旁边，需\u00A0Chrome\u00A0155\u00A0及以上" },
        copyUrl: { title: "复制当前网址", description: "不用点地址栏，直接复制链接" },
        pinned: { title: "固定标签页", description: "重启浏览器后自动恢复" },
        autoPip: { title: "视频画中画", description: "切换标签页后，小窗继续播放" },
        sidebar: { title: "侧边栏和\u00A0Spaces", description: "扩展无法提供，由浏览器决定" },
      },
      states: { custom: "自行设置", settings: "设置中开启", byDefault: "默认开启", browser: "取决于浏览器" },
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
      askLabel: "直接問作者（秒回）",
      askAria: "開啟群組 QR Code，直接向作者提問",
      qrAlt: "Lumno 微信群組 QR Code",
      qrWechatHint: "長按 QR Code，即可識別並加入群組",
      qrPhoneHint: "長按圖片儲存到相簿，再用微信「掃一掃」從相簿選取",
      followLabel: "追蹤作者",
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
      "Lumno 是開源的瀏覽器命令列與新分頁\n按下快速鍵，直接搜尋分頁、書籤和瀏覽紀錄",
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
      eyebrow: "命令列",
      title: "任何網頁，一鍵叫出",
      tabsPart: { title: "分頁再多，也管得過來", lead: "尋找、切換、分割畫面、復原，都不用在分頁列裡翻" },
      search: {
        title: "分頁、書籤和瀏覽紀錄，一次搜完",
        description: "不用記得存在哪裡，常用的排在前面",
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
        title: "搜網站、問 AI，都不用先打開它們",
        description: "在搜尋框裡連按兩下\u00A0Tab，選擇去哪裡搜，再輸入內容",
        items: {
          site: { title: "站內搜尋", description: "直接搜\u00A0YouTube、Reddit、GitHub\u00A0等\u00A046\u00A0個網站" },
          ai: { title: "AI 搜尋", description: "選好\u00A0AI，打開時問題已經填好" },
          aggregate: { title: "彙整搜尋", description: "搜一次，同時打開\u00A0YouTube、Reddit\u00A0等幾個網站" },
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
      description: "內建名畫桌布，可以每天自動更換\n不需要的內容都能隱藏",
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
        title: "桌布每天自動更換",
        description: "可選名畫、風景和\u00A0Bing\u00A0每日一圖",
        alt: "Lumno 外觀設定面板：在內建桌布之間切換",
      },
      dark: {
        label: "深色模式",
        title: "跟隨系統，自動切換深色",
        description: "桌布一起換成夜景，晚上看不刺眼",
        alt: "深色模式下的 Lumno 新分頁，月夜山水桌布",
      },
      bookmarks: {
        label: "書籤",
        title: "不開書籤管理員，也能找書籤",
        description: "資料夾、選單、頂部書籤列，三種版面",
        alt: "Lumno 新分頁的三種書籤版面：多層資料夾、多層選單與頂部書籤列",
        views: { folder: "多層資料夾", list: "多層選單", top: "頂部書籤列" },
      },
      dock: {
        label: "捷徑",
        title: "常用網站，點一下就打開",
        description: "圖示排在搜尋框下方，不用每次輸入網址",
        alt: "滑鼠停留時放大的捷徑圖示",
      },
      clock: {
        label: "時間與名句",
        title: "時間和詩詞，打開就能看到",
        description: "時鐘在搜尋框上方，詩詞每天更換",
        alt: "搜尋框上方的時鐘與下方的每日名句",
      },
      zen: {
        label: "Zen 模式",
        title: "想專心時，只留搜尋框",
        description: "輸入 /zen 隱藏其他內容，再輸入一次恢復",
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
        title: "七種濾鏡，直接套用在桌布上",
      },
      toolsPart: {
        title: "留下要用的，隱藏不用的",
        lead: "書籤、時鐘和桌布都能個別設定",
        previous: "上一張",
        next: "下一張",
      },
    },
    pageTools: {
      eyebrow: "網頁工具",
      title: "提問、預覽、看影片，不用來回切換",
    },
    utilities: {
      clip: { title: "網頁剪裁", description: "把網頁的一部分放進浮動視窗，方便隨時對照" },
      autoPip: {
        title: "影片自動子母畫面",
        description: "切換分頁後，影片在小視窗裡繼續播放",
      },
      linkPreview: { title: "網頁預覽", description: "按住 Shift 點連結，不用另開分頁就能看" },
      tabSwitcher: { title: "分頁切換器", description: "依最近使用的順序列出，不用在分頁列裡找" },
      progress: {
        title: "追劇進度卡片",
        description: "自動記錄看到哪一集，下次接著看",
      },
      pinned: { title: "釘選分頁復原", description: "重啟瀏覽器後自動復原，不用重新打開" },
      openTabs: { title: "已開啟的分頁", description: "叫出命令列就能看到，按\u00A0Tab\u00A0只搜這些" },
      splitView: { title: "分割畫面", description: "把搜到的網頁放在目前頁面旁邊，需\u00A0Chrome\u00A0155\u00A0以上" },
    },
    reviews: {
      eyebrow: "Chrome 線上應用程式商店",
      title: "來自使用者的真實評價",
      ariaLabel: "Chrome 線上應用程式商店的真實使用者評價輪播",
      avatarLabel: "{name} 的頭像",
      storeLinkLabel: "查看所有評價",
      press: { label: "少數派推薦", href: "https://sspai.com/post/113495", icon: "/assets/press/sspai.webp" },
      quotes: ["「", "」"],
    },
    openSource: {
      title: "程式碼開源，資料歸你",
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
          "不會。分頁、書籤與瀏覽紀錄都在本機檢索。只有在網頁搜尋或 AI 搜尋時，你輸入的內容才會傳送給你選擇的搜尋引擎或 AI 網站。",
      },
      {
        question: "Arc 停止服務了，換瀏覽器後還能用到熟悉的命令列嗎？",
        answer:
          "可以。Arc 已於 2026 年 12 月 22 日停止服務，Lumno 的互動參考了 Arc（與 Arc 官方無關），在 Dia、Chrome、Edge 裡一樣能隨時叫出命令列，統一搜尋、快速切換。把快速鍵改成 ⌘ T，就是熟悉的 Arc 手感。Arc 裡的資料仍可匯入 Dia 或匯出，完成之前請不要解除安裝 Arc。",
        guide: { slug: "arc-command-bar", label: "查看 Arc 搬家指南" },
      },
      {
        question: "能只用命令列，繼續用原本的新分頁嗎？",
        answer:
          "可以。讓 Lumno 保持啟用，再重新安裝原本的新分頁擴充功能，讓它重新接管新分頁即可，命令列不受影響。",
      },
      {
        question: "預設快速鍵是什麼？可以修改嗎？",
        answer:
          "Mac 上預設是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可到 `chrome://extensions/shortcuts` 修改。",
        firefoxAnswer:
          "Mac 上預設是 ⌘ ⇧ K，Windows 上是 Ctrl + Shift + K，可到 `chrome://extensions/shortcuts` 修改。Firefox 中預設是 ⌃ ⇧ K（Mac）或 Alt + K（Windows / Linux），可到 `about:addons` 右上角的齒輪選單修改。",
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
      {
        question: "設定能在多台裝置之間同步嗎？",
        answer:
          "可以。預設透過瀏覽器帳號同步；開啟 WebDAV（支援堅果雲與自架伺服器）後，還能在不同瀏覽器之間同步圖示與桌布。",
      },
    ],
    arc: {
      title: "從 Arc 搬家",
      lead: "你熟悉的操作與功能，現在任何瀏覽器都能重現",
      guideLabel: "查看 Arc 搬家指南",
      note: "Lumno\u00A0的許多功能受\u00A0Arc\u00A0啟發，感謝\u00A0Arc\u00A0團隊",
      rows: {
        commandBar: { title: "命令列", description: "搜尋分頁、書籤和瀏覽紀錄，快速鍵可以自己改" },
        tabSwitcher: { title: "分頁切換器", description: "依最近使用的順序來回切換" },
        splitView: { title: "分割畫面", description: "把網頁放在目前頁面旁邊，需\u00A0Chrome\u00A0155\u00A0以上" },
        copyUrl: { title: "複製目前網址", description: "不用點網址列，直接複製連結" },
        pinned: { title: "固定分頁", description: "重新啟動瀏覽器後自動還原" },
        autoPip: { title: "影片子母畫面", description: "切換分頁後，小視窗繼續播放" },
        sidebar: { title: "側邊欄和\u00A0Spaces", description: "擴充功能無法提供，由瀏覽器決定" },
      },
      states: { custom: "自行設定", settings: "在設定中開啟", byDefault: "預設開啟", browser: "取決於瀏覽器" },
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

    heroTitle: "Your browser, at command.",
    heroTitleSerif: { lead: "Your browser,", accent: "at command." },
    heroOpenSource: {
      label: "Open source under GPL 3.0",
      aria: "View Lumno's source code on GitHub",
      ariaWithStars: "View Lumno's source code on GitHub ({count} stars)",
    },
    heroDescription:
      "Lumno is an open-source command bar and new tab for your browser.\nPress one shortcut to search your tabs, bookmarks, and history.",
    heroInstallLabel: "Install Lumno — it’s free",
    heroInstallAria: {
      chrome: "Install Lumno for free from the Chrome Web Store",
      edge: "Install Lumno for free from Microsoft Edge Add-ons",
      firefox: "Install Lumno for free from Firefox Add-ons",
    },
    firefoxCopy: {
      browsersLabel: "Works in Chrome, Edge, Firefox, and most Chromium-based browsers",
    },
    heroDemoAria: "Lumno command bar demo: browser search, site search, and commands",

    commandBar: {
      name: "Command bar",
      eyebrow: "Command bar",
      title: "Call it up\nfrom any page.",
      tabsPart: { title: "However many tabs, all under control", lead: "Find, switch, split, and restore them without digging through the tab bar" },
      search: {
        title: "Tabs, bookmarks, history.\nOne search.",
        description: "No need to remember where you saved it.",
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
        title: "Search a site or ask AI without opening it first",
        description: "Press Tab twice in the search box, pick where to search, then type.",
        items: {
          site: { title: "Site search", description: "Search 46 sites directly, from Reddit to GitHub." },
          ai: { title: "AI search", description: "Pick an AI, and it opens with your question filled in." },
          aggregate: { title: "Aggregate searches", description: "One search opens several sites at once, like YouTube and Reddit." },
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
      description:
        "Classic paintings as wallpaper, with a new one each day if you like.\nHide anything you don’t need.",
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
          dither: { name: "Dither", note: "Retro, limited-palette dither" },
          ascii: { name: "ASCII", note: "Shadows or highlights, in type" },
          crt: { name: "CRT", note: "Scanlines, bloom, and curve" },
        },
      },
      wallpapers: {
        label: "Wallpapers",
        title: "A new wallpaper every day",
        description: "Paintings, landscapes, or Bing’s photo of the day.",
        alt: "The Lumno appearance panel switching between built-in wallpapers",
      },
      dark: {
        label: "Dark mode",
        title: "Goes dark when your system does",
        description: "The wallpaper changes to a night scene too.",
        alt: "The Lumno new tab in dark mode with a moonlit ink-wash wallpaper",
      },
      bookmarks: {
        label: "Bookmarks",
        title: "Find bookmarks without the manager",
        description: "Choose folders, nested menus, or a top bar.",
        alt: "Three bookmark layouts on the Lumno new tab: folders, nested menus, and a top bar",
        views: { folder: "Folders", list: "Nested menus", top: "Top bar" },
      },
      dock: {
        label: "Shortcuts",
        title: "Open your usual sites in one click",
        description: "Right under the search box, no address to type.",
        alt: "Shortcut icons magnifying under the pointer",
      },
      clock: {
        label: "Clock",
        title: "See the time in every new tab",
        description: "Above the search box, with seconds if you like.",
        alt: "A clock with seconds above the search box",
      },
      zen: {
        label: "Zen mode",
        title: "To focus, keep just the search box",
        description: "Type /zen to hide the rest, and again to restore it.",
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
        title: "Seven filters for your wallpaper",
      },
      toolsPart: {
        title: "Keep what you use, hide the rest",
        lead: "Set bookmarks, clock, and wallpaper separately",
        previous: "Previous",
        next: "Next",
      },
    },
    pageTools: {
      eyebrow: "On the page",
      title: "Ask, preview, and watch\nwithout switching tabs.",
    },
    utilities: {
      clip: { title: "Web Clip", description: "Keep part of a page in a floating window for reference. It stays live." },
      autoPip: {
        title: "Auto Picture-in-Picture",
        description: "Switch tabs and the video keeps playing in a small window.",
      },
      linkPreview: {
        title: "Link preview",
        description: "Shift+click a link to read it without a new tab.",
      },
      tabSwitcher: { title: "Tab switcher", description: "Lists recent tabs first, so you don’t hunt through the tab bar." },
      progress: {
        title: "Progress cards",
        description: "Remembers your episode, so you can pick up where you left off.",
      },
      pinned: { title: "Pinned tab recovery", description: "They come back after a restart, with nothing to reopen." },
      openTabs: { title: "Open tabs", description: "Listed as soon as the command bar opens. Press Tab to search only them." },
      splitView: { title: "Split view", description: "Opens a result beside the page you’re on. Needs Chrome 155 or later." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "What people say\nabout Lumno.",
      ariaLabel: "Real user reviews from the Chrome Web Store",
      avatarLabel: "{name}’s avatar",
      storeLinkLabel: "Read all reviews",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "Open source.\nYour data stays yours.",
      points: {
        local: "Collects no usage data",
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
      browsersLabel: "Works in Chrome, Edge, and most Chromium-based browsers",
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
        question: "Arc has shut down. Can I keep the command bar I’m used to?",
        answer:
          "Yes. Arc shut down on December 22, 2026, but Lumno borrows from its interactions (it isn’t affiliated with Arc), so in Dia, Chrome, or Edge you can still call up the command bar anytime, search everything in one place, and switch fast. Set the shortcut to ⌘ T for the Arc feel you know. You can still import your Arc data into Dia or export it, so don’t uninstall Arc until you’re done.",
        guide: { slug: "arc-command-bar", label: "Read the Arc migration guide" },
      },
      {
        question: "Can I keep my current new tab and just use the command bar?",
        answer:
          "Yes. Leave Lumno on, then reinstall your other new tab extension so it takes the new tab back. The command bar isn’t affected.",
      },
      {
        question: "What is the default shortcut? Can I change it?",
        answer:
          "⌘ ⇧ K on Mac and Ctrl + Shift + K on Windows by default. You can change it at `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "⌘ ⇧ K on Mac and Ctrl + Shift + K on Windows by default. You can change it at `chrome://extensions/shortcuts`. In Firefox, it’s ⌃ ⇧ K on Mac and Alt + K on Windows and Linux; change it from the gear menu in `about:addons` under Manage Extension Shortcuts.",
      },
      {
        question: "Why does the shortcut open a new tab on some pages?",
        answer:
          "Browsers don’t let any extension run on restricted pages like `chrome://` settings and the Web Store, so Lumno can’t show the command bar there and opens a new tab with the search box instead. That isn’t a bug. To get your browser’s own new tab instead, choose “Follow browser setting” under Settings › General › Shortcut Settings › Restricted page behavior. For local PDF and HTML files, turn on “Allow access to file URLs” on the extension’s details page.",
        firefoxAnswer:
          "Browsers don’t let any extension run on restricted pages like `chrome://` settings, Firefox’s `about:` pages, and the add-on stores, so Lumno can’t show the command bar there and opens a new tab with the search box instead. That isn’t a bug. To get your browser’s own new tab instead, choose “Follow browser setting” under Settings › General › Shortcut Settings › Restricted page behavior. In Chromium browsers, turn on “Allow access to file URLs” on the extension’s details page to use it in local PDF and HTML files too.",
      },
      {
        question: "How is the Firefox version different?",
        answer:
          "The main features match the Chrome version. Install it from Firefox Add-ons, including in Firefox-based browsers like Zen and LibreWolf. Firefox’s limits mean Web Clip and Auto Picture-in-Picture aren’t available, and the command bar can’t open on `about:` pages, the add-ons site, or local files.",
        firefoxOnly: true,
      },
      {
        question: "Can I sync my settings across devices?",
        answer:
          "Yes. Settings sync through your browser account by default. Turn on WebDAV (Nutstore or your own server) to also sync icons and wallpapers between different browsers.",
      },
    ],
    arc: {
      title: "Moving from Arc",
      lead: "The moves and features you know, now in any browser.",
      guideLabel: "Read the Arc migration guide",
      note: "Many of Lumno’s features were inspired by Arc. Thank you to the Arc team.",
      rows: {
        commandBar: { title: "Command bar", description: "Search tabs, bookmarks, and history. The shortcut is yours to change." },
        tabSwitcher: { title: "Tab switcher", description: "Step through tabs in the order you last used them." },
        splitView: { title: "Split view", description: "Put a page beside this one. Needs Chrome 155 or later." },
        copyUrl: { title: "Copy the current URL", description: "Without a trip to the address bar." },
        pinned: { title: "Pinned tabs", description: "Back again after the browser restarts." },
        autoPip: { title: "Picture-in-picture", description: "Videos keep playing when you switch tabs." },
        sidebar: { title: "Sidebar and Spaces", description: "An extension can’t add these; it’s up to the browser." },
      },
      states: { custom: "Set your own", settings: "On in settings", byDefault: "On by default", browser: "Browser" },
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
      "Lumno は、オープンソースのコマンドバーと新しいタブページです。\nショートカットひとつで、タブ、ブックマーク、履歴を検索できます。",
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
      eyebrow: "コマンドバー",
      title: "どのページでも、すぐ呼び出せる",
      tabsPart: { title: "タブが増えても、きちんと管理", lead: "検索、切り替え、分割表示、復元。タブバーを探し回る必要はありません" },
      search: {
        title: "タブも履歴も、まとめて検索",
        description: "どこに保存したか、覚えていなくても見つかります。",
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
        title: "サイト検索も AI への質問も、開かずにそのまま",
        description: "検索ボックスで Tab を2回押し、検索先を選んでから入力します。",
        items: {
          site: { title: "サイト内検索", description: "YouTube や GitHub など、46 のサイトを直接検索できます。" },
          ai: { title: "AI検索", description: "AI を選ぶと、質問が入力された状態で開きます。" },
          aggregate: { title: "一括検索", description: "一度の検索で、YouTube や Reddit など複数のサイトを同時に開きます。" },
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
      description: "名画の壁紙を内蔵。毎日自動で替えることもできます。\n使わないものは非表示にできます。",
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
          blocks: { name: "ブロック", note: "画面をピクセルのタイルで組み直す" },
          halftone: { name: "網点", note: "印刷物のようなドットの網" },
          dither: { name: "ディザ", note: "少ない色数で描くレトロな質感" },
          ascii: { name: "ASCII", note: "暗部や明部を文字で描き直す" },
          crt: { name: "CRT", note: "走査線、にじみ、画面の湾曲" },
        },
      },
      wallpapers: {
        label: "壁紙",
        title: "壁紙が毎日自動で替わる",
        description: "名画、風景、Bing の今日の一枚から選べます。",
        alt: "Lumno の外観設定パネルで内蔵の壁紙を切り替えているところ",
      },
      dark: {
        label: "ダークモード",
        title: "システムに合わせて自動でダークに",
        description: "壁紙も夜景に替わり、夜でもまぶしくありません。",
        alt: "ダークモードの Lumno の新しいタブ。月夜の水墨画の壁紙",
      },
      bookmarks: {
        label: "ブックマーク",
        title: "管理画面を開かずにブックマークを探せる",
        description: "フォルダー、階層メニュー、上部バーから選べます。",
        alt: "Lumno の新しいタブの 3 つのブックマーク表示：多層フォルダ、多階層リスト、上部ブックマークバー",
        views: { folder: "多層フォルダ", list: "多階層リスト", top: "上部バー" },
      },
      dock: {
        label: "ショートカット",
        title: "よく使うサイトを、ワンクリックで開く",
        description: "検索ボックスのすぐ下に。URL の入力は不要です。",
        alt: "ポインタを合わせると拡大するショートカットのアイコン",
      },
      clock: {
        label: "時計",
        title: "新しいタブで、すぐ時刻を確認",
        description: "検索ボックスの上に表示。秒の表示も選べます。",
        alt: "検索ボックスの上に表示された秒付きの時計",
      },
      zen: {
        label: "Zen モード",
        title: "集中したいときは、検索ボックスだけ",
        description: "/zen でほかを隠し、もう一度入力すると元どおり。",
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
        title: "壁紙に使える 7 つのフィルター",
      },
      toolsPart: {
        title: "使うものだけ表示、あとは非表示",
        lead: "ブックマーク、時計、壁紙を個別に設定",
        previous: "前へ",
        next: "次へ",
      },
    },
    pageTools: {
      eyebrow: "ページ上のツール",
      title: "質問もプレビューも、タブを切り替えずに",
    },
    utilities: {
      clip: { title: "Webクリップ", description: "ページの一部を小窓に表示し、見比べながら作業できます。" },
      autoPip: {
        title: "自動ピクチャー・イン・ピクチャー",
        description: "タブを切り替えても、動画は小窓で再生を続けます。",
      },
      linkPreview: { title: "リンクプレビュー", description: "Shift を押しながらクリックすると、タブを開かずに中身を確認できます。" },
      tabSwitcher: { title: "タブ切り替え", description: "最近使った順に並び、タブバーから探さずに済みます。" },
      progress: {
        title: "進捗カード",
        description: "どこまで見たかを自動で記録し、続きから見られます。",
      },
      pinned: { title: "固定タブの復元", description: "ブラウザを再起動しても自動で戻ります。" },
      openTabs: { title: "開いているタブ", description: "コマンドバーを開くと一覧に。Tab を押すと、その中だけを検索できます。" },
      splitView: { title: "分割ビュー", description: "検索結果を今のページの横に並べて表示。Chrome 155 以降が必要です。" },
    },
    reviews: {
      eyebrow: "Chrome ウェブストア",
      title: "ユーザーから届いた声",
      ariaLabel: "Chrome ウェブストアに寄せられたユーザーレビュー",
      avatarLabel: "{name} のアバター",
      storeLinkLabel: "すべてのレビューを見る",
      quotes: ["「", "」"],
    },
    openSource: {
      title: "コードは公開、データはあなたのもの",
      points: {
        local: "使用データは一切収集しません",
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
        question: "Arc の提供が終了しましたが、いつものコマンドバーは使えますか？",
        answer:
          "使えます。Arc は 2026年12月22日に提供を終了しましたが、Lumno の操作感は Arc を参考にしています（Arc とは無関係です）。Dia、Chrome、Edge でもいつでもコマンドバーを呼び出し、まとめて検索して素早く切り替えられます。ショートカットを ⌘ T に変えれば、Arc と同じ感覚で使えます。Arc のデータは今も Dia に読み込むか書き出せます。終わるまで Arc はアンインストールしないでください。",
        guide: { slug: "arc-command-bar", label: "Arc からの移行ガイドを見る" },
      },
      {
        question: "今の新しいタブはそのままで、コマンドバーだけ使えますか？",
        answer:
          "はい。Lumno をオンにしたまま、使っていた新しいタブの拡張機能を入れ直せば、新しいタブはそちらに戻ります。コマンドバーには影響しません。",
      },
      {
        question: "初期設定のショートカットは？ 変更できますか？",
        answer:
          "初期設定は Mac が ⌘ ⇧ K、Windows が Ctrl + Shift + K です。`chrome://extensions/shortcuts` で変更できます。",
        firefoxAnswer:
          "初期設定は Mac が ⌘ ⇧ K、Windows が Ctrl + Shift + K です。`chrome://extensions/shortcuts` で変更できます。Firefox では Mac が ⌃ ⇧ K、Windows と Linux が Alt + K で、`about:addons` の歯車メニューから変更できます。",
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
      {
        question: "設定は複数のデバイスで同期できますか？",
        answer:
          "できます。初期設定ではブラウザのアカウントで同期されます。WebDAV（NAS や自前のサーバーなど）をオンにすると、アイコンや壁紙も別のブラウザ間で同期できます。",
      },
    ],
    arc: {
      title: "Arc からの移行",
      lead: "使い慣れた操作と機能を、どのブラウザでも。",
      guideLabel: "Arc からの移行ガイドを見る",
      note: "Lumno の多くの機能は Arc から着想を得ています。Arc チームに感謝します。",
      rows: {
        commandBar: { title: "コマンドバー", description: "タブ、ブックマーク、履歴を検索。ショートカットは変更できます" },
        tabSwitcher: { title: "タブスイッチャー", description: "最近使った順にタブを切り替え" },
        splitView: { title: "分割ビュー", description: "ページを横に並べて表示。Chrome 155 以降" },
        copyUrl: { title: "現在の URL をコピー", description: "アドレスバーを使わずにコピー" },
        pinned: { title: "固定タブ", description: "ブラウザの再起動後に自動で復元" },
        autoPip: { title: "ピクチャー イン ピクチャー", description: "タブを切り替えても動画を再生" },
        sidebar: { title: "サイドバーと Spaces", description: "拡張機能では追加できず、ブラウザによります" },
      },
      states: { custom: "自分で設定", settings: "設定でオン", byDefault: "初期設定でオン", browser: "ブラウザ次第" },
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
      "Lumno는 오픈소스 브라우저 명령 바이자 새 탭입니다.\n단축키 하나로 탭, 북마크, 방문 기록을 검색합니다.",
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
      eyebrow: "커맨드 바",
      title: "어떤 페이지에서든 바로 불러오기",
      tabsPart: { title: "탭이 많아져도 손쉽게 관리", lead: "찾기, 전환, 분할 화면, 복원까지 탭 바를 뒤지지 않아도 됩니다" },
      search: {
        title: "탭, 북마크, 기록을 한 번에 검색",
        description: "어디에 저장했는지 기억하지 않아도 됩니다.",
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
        title: "사이트 검색도 AI 질문도, 먼저 열지 않고 바로",
        description: "검색창에서 Tab을 두 번 누르고, 검색할 곳을 고른 뒤 입력하세요.",
        items: {
          site: { title: "사이트 검색", description: "YouTube, GitHub 등 46개 사이트를 바로 검색합니다." },
          ai: { title: "AI 검색", description: "AI를 고르면 질문이 입력된 상태로 열립니다." },
          aggregate: { title: "통합 검색", description: "한 번 검색하면 YouTube, Reddit 등 여러 사이트가 함께 열립니다." },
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
      description: "명화 배경화면이 들어 있고, 매일 자동으로 바꿀 수도 있습니다.\n필요 없는 항목은 숨길 수 있습니다.",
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
        title: "배경화면이 매일 자동으로 바뀝니다",
        description: "명화, 풍경, Bing 오늘의 사진 중에서 고르세요.",
        alt: "내장 배경화면을 바꾸는 Lumno 모양 설정 패널",
      },
      dark: {
        label: "다크 모드",
        title: "시스템에 맞춰 자동으로 어둡게",
        description: "배경화면도 야경으로 바뀌어 밤에도 눈부시지 않습니다.",
        alt: "다크 모드의 Lumno 새 탭, 달밤 수묵화 배경화면",
      },
      bookmarks: {
        label: "북마크",
        title: "북마크 관리자 없이도 바로 찾기",
        description: "폴더, 다단계 메뉴, 상단 바 중에서 고르세요.",
        alt: "Lumno 새 탭의 세 가지 북마크 레이아웃: 폴더, 중첩 메뉴, 상단 북마크바",
        views: { folder: "폴더", list: "중첩 메뉴", top: "상단 바" },
      },
      dock: {
        label: "바로가기",
        title: "자주 가는 사이트를 클릭 한 번으로",
        description: "검색창 아래에 있어 주소를 입력하지 않아도 됩니다.",
        alt: "마우스를 올리면 커지는 바로가기 아이콘",
      },
      clock: {
        label: "시계",
        title: "새 탭에서 바로 시간 확인",
        description: "검색창 위에 표시되고, 초 표시도 고를 수 있습니다.",
        alt: "검색창 위에 초까지 표시된 시계",
      },
      zen: {
        label: "Zen 모드",
        title: "집중할 땐 검색창만",
        description: "/zen으로 나머지를 숨기고, 다시 입력하면 돌아옵니다.",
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
        title: "배경화면에 바로 쓰는 필터 일곱 가지",
      },
      toolsPart: {
        title: "쓰는 것만 남기고, 나머지는 숨기기",
        lead: "북마크, 바로가기, 시계, 배경화면을 따로 설정할 수 있습니다",
        previous: "이전",
        next: "다음",
      },
    },
    pageTools: {
      eyebrow: "페이지 도구",
      title: "질문도 미리보기도, 탭을 옮기지 않고",
    },
    utilities: {
      clip: { title: "웹 클립", description: "페이지 일부를 작은 창에 띄워 비교하며 봅니다. 내용은 실시간으로 바뀝니다." },
      autoPip: {
        title: "자동 PIP",
        description: "탭을 바꿔도 동영상은 작은 창에서 계속 재생됩니다.",
      },
      linkPreview: { title: "링크 미리보기", description: "Shift를 누른 채 클릭하면 새 탭을 열지 않고 볼 수 있습니다." },
      tabSwitcher: { title: "탭 전환기", description: "최근에 쓴 순서로 보여 줘 탭 바에서 찾지 않아도 됩니다." },
      progress: {
        title: "진도 카드",
        description: "어디까지 봤는지 자동으로 기록해 이어서 볼 수 있습니다.",
      },
      pinned: { title: "고정 탭 복원", description: "브라우저를 다시 시작하면 자동으로 돌아와 다시 열 필요가 없습니다." },
      openTabs: { title: "열린 탭", description: "커맨드 바를 열면 바로 보이고, Tab을 누르면 그 안에서만 검색합니다." },
      splitView: { title: "분할 화면", description: "검색 결과를 지금 페이지 옆에 나란히 엽니다. Chrome 155 이상이 필요합니다." },
    },
    reviews: {
      eyebrow: "Chrome 웹 스토어",
      title: "사용자들이 남긴 이야기",
      ariaLabel: "Chrome 웹 스토어 실제 사용자 리뷰",
      avatarLabel: "{name} 님의 프로필 사진",
      storeLinkLabel: "리뷰 모두 보기",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "코드는 공개, 데이터는 내 것",
      points: {
        local: "사용 데이터를 수집하지 않음",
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
        question: "Arc 서비스가 종료되었는데, 익숙한 커맨드 바를 계속 쓸 수 있나요?",
        answer:
          "네. Arc는 2026년 12월 22일에 서비스를 종료했지만, Lumno는 Arc의 사용 방식을 참고했습니다(Arc와는 관련이 없습니다). Dia, Chrome, Edge에서도 언제든 커맨드 바를 불러 한곳에서 검색하고 빠르게 전환할 수 있습니다. 단축키를 ⌘ T로 바꾸면 Arc와 같은 손맛 그대로입니다. Arc 데이터는 지금도 Dia로 가져오거나 내보낼 수 있으니, 끝날 때까지 Arc를 삭제하지 마세요.",
        guide: { slug: "arc-command-bar", label: "Arc 이전 가이드 보기" },
      },
      {
        question: "지금 쓰는 새 탭은 그대로 두고 커맨드 바만 쓸 수 있나요?",
        answer:
          "네. Lumno를 켜 둔 채로 기존 새 탭 확장 프로그램을 다시 설치하면 새 탭이 그쪽으로 돌아갑니다. 커맨드 바에는 영향이 없습니다.",
      },
      {
        question: "기본 단축키는 무엇인가요? 바꿀 수 있나요?",
        answer:
          "기본값은 Mac에서 ⌘ ⇧ K, Windows에서 Ctrl + Shift + K입니다. `chrome://extensions/shortcuts`에서 바꿀 수 있습니다.",
        firefoxAnswer:
          "기본값은 Mac에서 ⌘ ⇧ K, Windows에서 Ctrl + Shift + K입니다. `chrome://extensions/shortcuts`에서 바꿀 수 있습니다. Firefox에서는 Mac에서 ⌃ ⇧ K, Windows와 Linux에서 Alt + K이며, `about:addons`의 톱니바퀴 메뉴에서 바꿀 수 있습니다.",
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
      {
        question: "여러 기기에서 설정을 동기화할 수 있나요?",
        answer:
          "네. 기본적으로 브라우저 계정으로 동기화됩니다. WebDAV(NAS나 직접 운영하는 서버 등)를 켜면 아이콘과 배경화면도 다른 브라우저 사이에서 동기화할 수 있습니다.",
      },
    ],
    arc: {
      title: "Arc에서 옮겨오기",
      lead: "익숙한 조작과 기능을 이제 어떤 브라우저에서나.",
      guideLabel: "Arc 이전 가이드 보기",
      note: "Lumno의 많은 기능은 Arc에서 영감을 받았습니다. Arc 팀에 감사드립니다.",
      rows: {
        commandBar: { title: "커맨드 바", description: "탭, 북마크, 방문 기록 검색. 단축키는 바꿀 수 있습니다" },
        tabSwitcher: { title: "탭 전환기", description: "최근에 쓴 순서대로 전환" },
        splitView: { title: "분할 화면", description: "페이지를 옆에 나란히. Chrome 155 이상 필요" },
        copyUrl: { title: "현재 URL 복사", description: "주소창을 거치지 않고 바로 복사" },
        pinned: { title: "고정 탭", description: "브라우저를 다시 시작해도 자동 복원" },
        autoPip: { title: "PIP 모드", description: "탭을 바꿔도 영상이 작은 창에서 계속 재생" },
        sidebar: { title: "사이드바와 Spaces", description: "확장 프로그램으로는 불가, 브라우저에 따라 다름" },
      },
      states: { custom: "직접 설정", settings: "설정에서 켜기", byDefault: "기본으로 켜짐", browser: "브라우저" },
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
      "Lumno ist eine quelloffene Befehlsleiste und neue Tab-Seite.\nEin Kürzel durchsucht Tabs, Lesezeichen und Verlauf.",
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
      eyebrow: "Befehlsleiste",
      title: "Auf jeder Seite\nsofort zur Hand.",
      tabsPart: { title: "Viele Tabs, alle im Griff", lead: "Finden, wechseln, teilen und wiederherstellen, ohne Suchen in der Tableiste" },
      search: {
        title: "Tabs, Lesezeichen, Verlauf.\nEine Suche.",
        description: "Du musst nicht wissen, wo du es gespeichert hast.",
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
        title: "Websites durchsuchen oder KI fragen, ohne sie erst zu öffnen",
        description: "Im Suchfeld zweimal Tab drücken, Ziel wählen, dann tippen.",
        items: {
          site: { title: "Websitesuche", description: "46 Websites direkt durchsuchen, von Reddit bis GitHub." },
          ai: { title: "KI-Suche", description: "KI wählen, und sie öffnet sich mit deiner Frage." },
          aggregate: { title: "Sammelsuchen", description: "Eine Suche öffnet mehrere Websites zugleich, etwa YouTube und Reddit." },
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
      description:
        "Gemälde als Hintergrund, auf Wunsch täglich ein neues.\nWas du nicht brauchst, blendest du aus.",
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
        title: "Jeden Tag ein neues Hintergrundbild",
        description: "Gemälde, Landschaften oder das Bing-Bild des Tages.",
        alt: "Die Darstellungseinstellungen von Lumno beim Wechsel zwischen integrierten Hintergründen",
      },
      dark: {
        label: "Dunkelmodus",
        title: "Wird mit deinem System dunkel",
        description: "Auch das Hintergrundbild wechselt zum Nachtmotiv.",
        alt: "Der neue Tab von Lumno im Dunkelmodus mit einer Tuschelandschaft im Mondlicht",
      },
      bookmarks: {
        label: "Lesezeichen",
        title: "Lesezeichen finden, ohne den Manager",
        description: "Als Ordner, verschachtelte Menüs oder obere Leiste.",
        alt: "Drei Lesezeichen-Layouts im neuen Tab von Lumno: Ordner, verschachtelte Menüs und obere Leiste",
        views: { folder: "Ordner", list: "Menüs", top: "Obere Leiste" },
      },
      dock: {
        label: "Verknüpfungen",
        title: "Deine Websites mit einem Klick öffnen",
        description: "Direkt unter dem Suchfeld, ohne Adressen einzutippen.",
        alt: "Verknüpfungssymbole, die unter dem Mauszeiger größer werden",
      },
      clock: {
        label: "Uhr",
        title: "Die Uhrzeit in jedem neuen Tab",
        description: "Über dem Suchfeld, auf Wunsch mit Sekunden.",
        alt: "Eine Uhr mit Sekunden über dem Suchfeld",
      },
      zen: {
        label: "Zen-Modus",
        title: "Zum Konzentrieren nur das Suchfeld",
        description: "/zen blendet den Rest aus und wieder ein.",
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
        title: "Sieben Filter für dein Hintergrundbild",
      },
      toolsPart: {
        title: "Zeig, was du nutzt, und blende den Rest aus",
        lead: "Lesezeichen, Uhr und Hintergrund einzeln einstellen",
        previous: "Zurück",
        next: "Weiter",
      },
    },
    pageTools: {
      eyebrow: "Auf der Seite",
      title: "Fragen, ansehen, abspielen,\nohne Tab-Wechsel.",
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
        description: "Zeigt zuletzt genutzte Tabs zuerst, ohne Suchen in der Tableiste.",
      },
      progress: {
        title: "Fortschrittskarten",
        description: "Merkt sich die Folge, damit du dort weiterschaust.",
      },
      pinned: { title: "Angeheftete Tabs zurückholen", description: "Sie sind nach einem Neustart wieder da, ohne erneutes Öffnen." },
      openTabs: { title: "Offene Tabs", description: "Erscheinen, sobald die Befehlsleiste aufgeht. Tab durchsucht nur sie." },
      splitView: { title: "Geteilte Ansicht", description: "Öffnet ein Ergebnis neben der aktuellen Seite. Ab Chrome 155." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Was Nutzer\nüber Lumno sagen.",
      ariaLabel: "Echte Bewertungen aus dem Chrome Web Store",
      avatarLabel: "Avatar von {name}",
      storeLinkLabel: "Alle Bewertungen lesen",
      quotes: ["„", "“"],
    },
    openSource: {
      title: "Offener Code.\nDeine Daten gehören dir.",
      points: {
        local: "Sammelt keine Nutzungsdaten",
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
        question: "Arc wurde eingestellt. Kann ich die gewohnte Befehlsleiste behalten?",
        answer:
          "Ja. Arc wurde am 22. Dezember 2026 eingestellt, aber Lumno orientiert sich an der Bedienung von Arc (ohne Verbindung zu Arc): Auch in Dia, Chrome oder Edge rufst du die Befehlsleiste jederzeit auf, suchst an einem Ort und wechselst blitzschnell. Leg das Kürzel auf ⌘ T, und es fühlt sich an wie in Arc. Deine Arc-Daten kannst du weiterhin in Dia importieren oder exportieren. Deinstalliere Arc erst danach.",
        guide: { slug: "arc-command-bar", label: "Zur Anleitung für den Umstieg von Arc" },
      },
      {
        question: "Kann ich meinen bisherigen neuen Tab behalten und nur die Befehlsleiste nutzen?",
        answer:
          "Ja. Lass Lumno aktiviert und installiere deine andere Neuer-Tab-Erweiterung neu, damit sie den neuen Tab wieder übernimmt. Die Befehlsleiste bleibt davon unberührt.",
      },
      {
        question: "Wie lautet das Standardkürzel? Kann ich es ändern?",
        answer:
          "Standardmäßig ⌘ ⇧ K auf dem Mac und Strg + Umschalt + K unter Windows. Ändern kannst du es unter `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "Standardmäßig ⌘ ⇧ K auf dem Mac und Strg + Umschalt + K unter Windows. Ändern kannst du es unter `chrome://extensions/shortcuts`. In Firefox ist es ⌃ ⇧ K auf dem Mac und Alt + K unter Windows und Linux; ändern kannst du es über das Zahnradmenü unter `about:addons`.",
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
      {
        question: "Kann ich meine Einstellungen zwischen Geräten synchronisieren?",
        answer:
          "Ja. Standardmäßig synchronisieren sie sich über dein Browserkonto. Mit WebDAV (z. B. ein NAS oder ein eigener Server) gleichst du zusätzlich Symbole und Hintergründe zwischen verschiedenen Browsern ab.",
      },
    ],
    arc: {
      title: "Umstieg von Arc",
      lead: "Vertraute Handgriffe und Funktionen, jetzt in jedem Browser.",
      guideLabel: "Zur Anleitung für den Umstieg von Arc",
      note: "Viele Funktionen von Lumno sind von Arc inspiriert. Danke an das Arc-Team.",
      rows: {
        commandBar: { title: "Befehlsleiste", description: "Durchsucht Tabs, Lesezeichen und Verlauf. Das Kürzel ist änderbar." },
        tabSwitcher: { title: "Tab-Umschalter", description: "Wechselt in der Reihenfolge der letzten Nutzung." },
        splitView: { title: "Geteilte Ansicht", description: "Seite neben der aktuellen öffnen. Ab Chrome 155." },
        copyUrl: { title: "Aktuelle URL kopieren", description: "Ohne Umweg über die Adressleiste." },
        pinned: { title: "Angeheftete Tabs", description: "Nach einem Neustart wieder da." },
        autoPip: { title: "Bild-in-Bild", description: "Videos laufen beim Tab-Wechsel weiter." },
        sidebar: { title: "Seitenleiste und Spaces", description: "Kann keine Erweiterung ergänzen, das ist Sache des Browsers." },
      },
      states: { custom: "Selbst festlegen", settings: "In Einstellungen", byDefault: "Standardmäßig an", browser: "Browser" },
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
      "Lumno est une barre de commandes et un nouvel onglet open source.\nUn raccourci suffit pour chercher dans vos onglets, favoris et historique.",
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
      eyebrow: "Barre de commande",
      title: "Sur n’importe quelle page,\nà portée de main.",
      tabsPart: { title: "Autant d’onglets que vous voulez, sous contrôle", lead: "Trouver, changer, diviser et restaurer, sans fouiller dans la barre d’onglets" },
      search: {
        title: "Onglets et favoris,\nune seule recherche.",
        description: "Historique compris. Inutile de savoir où c’était enregistré.",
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
        title: "Chercher sur un site ou interroger une IA, sans l’ouvrir d’abord",
        description: "Appuyez deux fois sur Tab, choisissez où chercher, puis tapez.",
        items: {
          site: { title: "Recherche sur site", description: "Cherchez directement dans 46 sites, de Reddit à GitHub." },
          ai: { title: "Recherche IA", description: "Choisissez une IA, elle s’ouvre avec votre question." },
          aggregate: { title: "Recherches combinées", description: "Une recherche ouvre plusieurs sites à la fois, comme YouTube et Reddit." },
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
      description:
        "Des tableaux en fond d’écran, renouvelés chaque jour si vous le souhaitez.\nMasquez ce qui ne vous sert pas.",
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
        title: "Un nouveau fond d’écran chaque jour",
        description: "Tableaux, paysages ou photo du jour de Bing.",
        alt: "Le panneau d’apparence de Lumno passant d’un fond d’écran intégré à l’autre",
      },
      dark: {
        label: "Mode sombre",
        title: "Passe en sombre avec votre système",
        description: "Le fond d’écran passe aussi en version nocturne.",
        alt: "Le nouvel onglet Lumno en mode sombre, avec un paysage à l’encre sous la lune",
      },
      bookmarks: {
        label: "Favoris",
        title: "Trouvez un favori sans le gestionnaire",
        description: "Dossiers, menus imbriqués ou barre en haut.",
        alt: "Trois mises en page des favoris dans le nouvel onglet Lumno : dossiers, menus imbriqués et barre du haut",
        views: { folder: "Dossiers", list: "Menus", top: "Barre du haut" },
      },
      dock: {
        label: "Raccourcis",
        title: "Ouvrez vos sites habituels en un clic",
        description: "Sous la recherche, sans adresse à saisir.",
        alt: "Icônes de raccourcis qui grossissent sous le pointeur",
      },
      clock: {
        label: "Horloge",
        title: "L’heure dans chaque nouvel onglet",
        description: "Au-dessus de la recherche, secondes en option.",
        alt: "Une horloge avec les secondes au-dessus du champ de recherche",
      },
      zen: {
        label: "Mode Zen",
        title: "Pour se concentrer, juste la recherche",
        description: "/zen masque le reste, puis le rétablit.",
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
        title: "Sept filtres pour votre fond d’écran",
      },
      toolsPart: {
        title: "Gardez l’utile, masquez le reste",
        lead: "Favoris, horloge et fond d’écran se règlent à part",
        previous: "Précédent",
        next: "Suivant",
      },
    },
    pageTools: {
      eyebrow: "Dans la page",
      title: "Interroger, lire, regarder,\nsans changer d’onglet.",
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
        description: "Les onglets récents d’abord, sans fouiller dans la barre d’onglets.",
      },
      progress: {
        title: "Cartes de progression",
        description: "La carte retient l’épisode, pour reprendre où vous en étiez.",
      },
      pinned: { title: "Onglets épinglés restaurés", description: "Ils reviennent au redémarrage, sans rien rouvrir." },
      openTabs: { title: "Onglets ouverts", description: "Affichés dès l’ouverture de la barre. Tab ne cherche que dans ceux-ci." },
      splitView: { title: "Écran partagé", description: "Ouvre un résultat à côté de la page en cours. Dès Chrome 155." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Ce que disent\nles utilisateurs.",
      ariaLabel: "Avis réels d’utilisateurs du Chrome Web Store",
      avatarLabel: "Avatar de {name}",
      storeLinkLabel: "Lire tous les avis",
      quotes: ["«\u00A0", "\u00A0»"],
    },
    openSource: {
      title: "Code ouvert.\nVos données sont à vous.",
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
        question: "Arc s’est arrêté. Puis-je garder la barre de commande à laquelle je suis habitué ?",
        answer:
          "Oui. Arc s’est arrêté le 22 décembre 2026, mais Lumno s’inspire de ses interactions (sans lien avec Arc) : dans Dia, Chrome ou Edge, vous ouvrez la barre de commande à tout moment, cherchez partout au même endroit et passez d’un onglet à l’autre en un éclair. Réglez le raccourci sur ⌘ T pour retrouver vos réflexes d’Arc. Vous pouvez toujours importer vos données d’Arc dans Dia ou les exporter : ne désinstallez pas Arc avant d’avoir terminé.",
        guide: { slug: "arc-command-bar", label: "Lire le guide pour quitter Arc" },
      },
      {
        question: "Puis-je garder mon nouvel onglet actuel et n’utiliser que la barre de commande ?",
        answer:
          "Oui. Laissez Lumno activé, puis réinstallez votre autre extension de nouvel onglet pour qu’elle reprenne la main. La barre de commande n’est pas concernée.",
      },
      {
        question: "Quel est le raccourci par défaut ? Puis-je le modifier ?",
        answer:
          "Par défaut, ⌘ ⇧ K sur Mac et Ctrl + Maj + K sous Windows. Vous pouvez le modifier dans `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "Par défaut, ⌘ ⇧ K sur Mac et Ctrl + Maj + K sous Windows. Vous pouvez le modifier dans `chrome://extensions/shortcuts`. Dans Firefox, c’est ⌃ ⇧ K sur Mac et Alt + K sous Windows et Linux\u00A0; modifiez-le depuis le menu en forme d’engrenage de `about:addons`.",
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
      {
        question: "Puis-je synchroniser mes réglages entre plusieurs appareils ?",
        answer:
          "Oui. Par défaut, ils se synchronisent via votre compte de navigateur. Activez WebDAV (un NAS ou votre propre serveur, par exemple) pour synchroniser aussi icônes et fonds d’écran entre différents navigateurs.",
      },
    ],
    arc: {
      title: "Venir d’Arc",
      lead: "Vos gestes et fonctions habituels, dans tous les navigateurs.",
      guideLabel: "Lire le guide pour quitter Arc",
      note: "Beaucoup de fonctions de Lumno s’inspirent d’Arc. Merci à l’équipe d’Arc.",
      rows: {
        commandBar: { title: "Barre de commandes", description: "Cherche onglets, favoris et historique. Raccourci modifiable." },
        tabSwitcher: { title: "Sélecteur d’onglets", description: "Dans l’ordre de dernière utilisation." },
        splitView: { title: "Écran partagé", description: "Une page à côté de l’autre. Dès Chrome\u00A0155." },
        copyUrl: { title: "Copier l’URL", description: "Sans passer par la barre d’adresse." },
        pinned: { title: "Onglets épinglés", description: "De retour après un redémarrage." },
        autoPip: { title: "Image dans l’image", description: "La vidéo continue quand vous changez d’onglet." },
        sidebar: { title: "Barre latérale et Spaces", description: "Hors de portée d’une extension, cela dépend du navigateur." },
      },
      states: { custom: "À définir", settings: "Dans les réglages", byDefault: "Activé par défaut", browser: "Navigateur" },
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
      "Lumno es una barra de comandos y una nueva pestaña de código abierto.\nCon un atajo buscas en tus pestañas, marcadores e historial.",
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
      eyebrow: "Barra de comandos",
      title: "En cualquier página,\nsiempre a mano.",
      tabsPart: { title: "Muchas pestañas, todas bajo control", lead: "Encuentra, cambia, divide y recupera sin rebuscar en la barra de pestañas" },
      search: {
        title: "Pestañas y marcadores,\nuna sola búsqueda.",
        description: "También el historial. No hace falta recordar dónde estaba.",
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
        title: "Busca en un sitio o pregunta a la IA sin abrirlos antes",
        description: "Pulsa Tab dos veces en el buscador, elige dónde buscar y escribe.",
        items: {
          site: { title: "Búsqueda en sitios", description: "Busca directamente en 46 sitios, de Reddit a GitHub." },
          ai: { title: "Búsqueda con IA", description: "Elige una IA y se abre con tu pregunta escrita." },
          aggregate: { title: "Búsquedas combinadas", description: "Una búsqueda abre varios sitios a la vez, como YouTube y Reddit." },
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
      description:
        "Cuadros como fondo, con uno nuevo cada día si quieres.\nOculta lo que no necesites.",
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
        title: "Un fondo nuevo cada día",
        description: "Cuadros, paisajes o la foto del día de Bing.",
        alt: "El panel de apariencia de Lumno cambiando entre los fondos integrados",
      },
      dark: {
        label: "Modo oscuro",
        title: "Se oscurece con tu sistema",
        description: "El fondo también cambia a una escena nocturna.",
        alt: "La nueva pestaña de Lumno en modo oscuro, con un paisaje a tinta bajo la luna",
      },
      bookmarks: {
        label: "Marcadores",
        title: "Marcadores a mano, sin el gestor",
        description: "En carpetas, menús anidados o barra superior.",
        alt: "Tres diseños de marcadores en la nueva pestaña de Lumno: carpetas, menús anidados y barra superior",
        views: { folder: "Carpetas", list: "Menús", top: "Barra superior" },
      },
      dock: {
        label: "Accesos directos",
        title: "Abre tus sitios habituales con un clic",
        description: "Bajo el buscador, sin escribir direcciones.",
        alt: "Iconos de accesos directos que se amplían bajo el puntero",
      },
      clock: {
        label: "Reloj",
        title: "La hora en cada pestaña nueva",
        description: "Encima del buscador, con segundos si quieres.",
        alt: "Un reloj con segundos encima del buscador",
      },
      zen: {
        label: "Modo Zen",
        title: "Para concentrarte, solo el buscador",
        description: "/zen oculta lo demás y lo vuelve a mostrar.",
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
        title: "Siete filtros para tu fondo",
      },
      toolsPart: {
        title: "Muestra lo que usas y oculta el resto",
        lead: "Marcadores, reloj y fondo se ajustan por separado",
        previous: "Anterior",
        next: "Siguiente",
      },
    },
    pageTools: {
      eyebrow: "En la página",
      title: "Pregunta, consulta y mira\nsin cambiar de pestaña.",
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
        description: "Muestra primero las recientes, sin buscar en la barra de pestañas.",
      },
      progress: {
        title: "Tarjetas de progreso",
        description: "Recuerda el episodio para que sigas donde lo dejaste.",
      },
      pinned: { title: "Pestañas fijadas a salvo", description: "Vuelven al reiniciar el navegador, sin tener que abrirlas de nuevo." },
      openTabs: { title: "Pestañas abiertas", description: "Aparecen al abrir la barra. Pulsa Tab para buscar solo en ellas." },
      splitView: { title: "Vista dividida", description: "Abre un resultado junto a la página actual. Desde Chrome 155." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "Lo que dicen\nnuestros usuarios.",
      ariaLabel: "Reseñas reales de Chrome Web Store",
      avatarLabel: "Avatar de {name}",
      storeLinkLabel: "Ver todas las reseñas",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "Código abierto.\nTus datos son tuyos.",
      points: {
        local: "No recopila datos de uso",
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
        question: "Arc ha cerrado. ¿Puedo seguir con la barra de comandos de siempre?",
        answer:
          "Sí. Arc cerró el 22 de diciembre de 2026, pero Lumno se inspira en sus interacciones (sin relación con Arc): en Dia, Chrome o Edge puedes abrir la barra de comandos cuando quieras, buscar todo en un solo lugar y cambiar de pestaña al instante. Asigna el atajo a ⌘ T para tener la sensación de Arc que ya conoces. Todavía puedes importar tus datos de Arc en Dia o exportarlos: no desinstales Arc hasta haber terminado.",
        guide: { slug: "arc-command-bar", label: "Ver la guía para dejar Arc" },
      },
      {
        question: "¿Puedo conservar mi nueva pestaña actual y usar solo la barra de comandos?",
        answer:
          "Sí. Deja Lumno activado y vuelve a instalar tu otra extensión de nueva pestaña para que la recupere. La barra de comandos no se ve afectada.",
      },
      {
        question: "¿Cuál es el atajo predeterminado? ¿Puedo cambiarlo?",
        answer:
          "Por defecto es ⌘ ⇧ K en Mac y Ctrl + Mayús + K en Windows. Puedes cambiarlo en `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "Por defecto es ⌘ ⇧ K en Mac y Ctrl + Mayús + K en Windows. Puedes cambiarlo en `chrome://extensions/shortcuts`. En Firefox es ⌃ ⇧ K en Mac y Alt + K en Windows y Linux; cámbialo desde el menú del engranaje en `about:addons`.",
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
      {
        question: "¿Puedo sincronizar mis ajustes entre dispositivos?",
        answer:
          "Sí. Por defecto se sincronizan con tu cuenta del navegador. Activa WebDAV (por ejemplo, un NAS o tu propio servidor) para sincronizar también iconos y fondos entre distintos navegadores.",
      },
    ],
    arc: {
      title: "Pasarse desde Arc",
      lead: "Los gestos y funciones que conoces, ahora en cualquier navegador.",
      guideLabel: "Ver la guía para dejar Arc",
      note: "Muchas funciones de Lumno se inspiran en Arc. Gracias al equipo de Arc.",
      rows: {
        commandBar: { title: "Barra de comandos", description: "Busca pestañas, marcadores e historial. Puedes cambiar el atajo." },
        tabSwitcher: { title: "Selector de pestañas", description: "En el orden en que las usaste." },
        splitView: { title: "Vista dividida", description: "Una página junto a otra. Desde Chrome 155." },
        copyUrl: { title: "Copiar la URL actual", description: "Sin pasar por la barra de direcciones." },
        pinned: { title: "Pestañas fijadas", description: "Vuelven al reiniciar el navegador." },
        autoPip: { title: "Imagen en imagen", description: "El vídeo sigue al cambiar de pestaña." },
        sidebar: { title: "Barra lateral y Spaces", description: "Una extensión no puede añadirlos, depende del navegador." },
      },
      states: { custom: "A tu gusto", settings: "En ajustes", byDefault: "Activado", browser: "Navegador" },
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
      "O Lumno é uma barra de comandos e uma nova aba de código aberto.\nCom um atalho, você pesquisa abas, favoritos e histórico.",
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
      eyebrow: "Barra de comandos",
      title: "Em qualquer página,\nsempre à mão.",
      tabsPart: { title: "Muitas abas, todas sob controle", lead: "Encontre, alterne, divida e recupere sem vasculhar a barra de abas" },
      search: {
        title: "Abas, favoritos, histórico.\nUma só pesquisa.",
        description: "Você não precisa lembrar onde salvou.",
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
        title: "Pesquise num site ou pergunte à IA sem abri-los antes",
        description: "Aperte Tab duas vezes na busca, escolha onde pesquisar e digite.",
        items: {
          site: { title: "Pesquisa no site", description: "Pesquise direto em 46 sites, do Reddit ao GitHub." },
          ai: { title: "Pesquisa com IA", description: "Escolha uma IA e ela abre com a pergunta preenchida." },
          aggregate: { title: "Pesquisas combinadas", description: "Uma pesquisa abre vários sites de uma vez, como YouTube e Reddit." },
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
      description:
        "Pinturas como fundo, com uma nova por dia se você quiser.\nEsconda o que não precisa.",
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
        title: "Um fundo novo todo dia",
        description: "Pinturas, paisagens ou a foto do dia do Bing.",
        alt: "O painel de aparência do Lumno alternando entre os papéis de parede integrados",
      },
      dark: {
        label: "Modo escuro",
        title: "Escurece junto com o sistema",
        description: "O fundo também muda para uma cena noturna.",
        alt: "A nova aba do Lumno no modo escuro, com uma paisagem em nanquim sob a lua",
      },
      bookmarks: {
        label: "Favoritos",
        title: "Ache favoritos sem abrir o gerenciador",
        description: "Em pastas, menus aninhados ou barra superior.",
        alt: "Três layouts de favoritos na nova aba do Lumno: pastas, menus aninhados e barra superior",
        views: { folder: "Pastas", list: "Menus", top: "Barra superior" },
      },
      dock: {
        label: "Atalhos",
        title: "Abra seus sites de sempre com um clique",
        description: "Abaixo da pesquisa, sem digitar endereços.",
        alt: "Ícones de atalho que crescem sob o ponteiro",
      },
      clock: {
        label: "Relógio",
        title: "A hora em cada nova aba",
        description: "Acima da pesquisa, com segundos se quiser.",
        alt: "Um relógio com segundos acima da caixa de pesquisa",
      },
      zen: {
        label: "Modo Zen",
        title: "Para focar, só a pesquisa",
        description: "/zen esconde o resto e traz tudo de volta.",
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
        title: "Sete filtros para o seu fundo",
      },
      toolsPart: {
        title: "Mostre o que usa e esconda o resto",
        lead: "Favoritos, atalhos, relógio e fundo têm ajustes separados",
        previous: "Anterior",
        next: "Próximo",
      },
    },
    pageTools: {
      eyebrow: "Na página",
      title: "Pergunte, leia e assista\nsem trocar de aba.",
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
      tabSwitcher: { title: "Alternador de abas", description: "Mostra primeiro as abas recentes, sem procurar na barra de abas." },
      progress: {
        title: "Cartões de progresso",
        description: "Lembra o episódio para você continuar de onde parou.",
      },
      pinned: { title: "Abas fixadas de volta", description: "Voltam ao reiniciar o navegador, sem precisar abrir de novo." },
      openTabs: { title: "Abas abertas", description: "Aparecem ao abrir a barra. Aperte Tab para pesquisar só nelas." },
      splitView: { title: "Tela dividida", description: "Abre um resultado ao lado da página atual. A partir do Chrome 155." },
    },
    reviews: {
      eyebrow: "Chrome Web Store",
      title: "O que dizem\nnossos usuários.",
      ariaLabel: "Avaliações reais da Chrome Web Store",
      avatarLabel: "Avatar de {name}",
      storeLinkLabel: "Ler todas as avaliações",
      quotes: ["“", "”"],
    },
    openSource: {
      title: "Código aberto.\nSeus dados são seus.",
      points: {
        local: "Não coleta dados de uso",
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
        question: "O Arc foi encerrado. Posso continuar com a barra de comandos que já conheço?",
        answer:
          "Sim. O Arc foi encerrado em 22 de dezembro de 2026, mas o Lumno se inspira nas interações dele (sem relação com o Arc): no Dia, no Chrome ou no Edge, você abre a barra de comandos a qualquer momento, pesquisa tudo num só lugar e troca de aba num instante. Defina o atalho como ⌘ T para ter o Arc que você conhece. Você ainda pode importar seus dados do Arc para o Dia ou exportá-los: não desinstale o Arc antes de terminar.",
        guide: { slug: "arc-command-bar", label: "Ver o guia para sair do Arc" },
      },
      {
        question: "Posso manter minha nova aba atual e usar só a barra de comandos?",
        answer:
          "Pode. Deixe o Lumno ativado e reinstale sua outra extensão de nova aba para ela voltar a assumir a nova aba. A barra de comandos não muda.",
      },
      {
        question: "Qual é o atalho padrão? Dá para mudar?",
        answer:
          "O padrão é ⌘ ⇧ K no Mac e Ctrl + Shift + K no Windows. Você pode mudar em `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "O padrão é ⌘ ⇧ K no Mac e Ctrl + Shift + K no Windows. Você pode mudar em `chrome://extensions/shortcuts`. No Firefox, é ⌃ ⇧ K no Mac e Alt + K no Windows e no Linux; mude pelo menu de engrenagem em `about:addons`.",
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
      {
        question: "Dá para sincronizar as configurações entre dispositivos?",
        answer:
          "Dá. Por padrão, elas sincronizam pela sua conta do navegador. Ative o WebDAV (um NAS ou seu próprio servidor, por exemplo) para sincronizar também ícones e papéis de parede entre navegadores diferentes.",
      },
    ],
    arc: {
      title: "Migrar do Arc",
      lead: "Os gestos e recursos que você conhece, agora em qualquer navegador.",
      guideLabel: "Ver o guia para sair do Arc",
      note: "Muitos recursos do Lumno foram inspirados no Arc. Obrigado à equipe do Arc.",
      rows: {
        commandBar: { title: "Barra de comandos", description: "Busca abas, favoritos e histórico. Dá para mudar o atalho." },
        tabSwitcher: { title: "Seletor de abas", description: "Na ordem em que você usou." },
        splitView: { title: "Tela dividida", description: "Uma página ao lado da outra. Chrome 155 ou superior." },
        copyUrl: { title: "Copiar a URL atual", description: "Sem passar pela barra de endereço." },
        pinned: { title: "Abas fixadas", description: "De volta ao reiniciar o navegador." },
        autoPip: { title: "Picture-in-picture", description: "O vídeo continua ao trocar de aba." },
        sidebar: { title: "Barra lateral e Spaces", description: "Uma extensão não consegue oferecer, depende do navegador." },
      },
      states: { custom: "Você define", settings: "Nas configurações", byDefault: "Ativado", browser: "Navegador" },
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
      "Lumno — командная строка и новая вкладка с открытым кодом.\nОдно сочетание клавиш ищет по вкладкам, закладкам и истории.",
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
      eyebrow: "Командная панель",
      title: "Откроется на\nлюбой странице.",
      tabsPart: { title: "Вкладок много, и все под контролем", lead: "Находите, переключайте, разделяйте и возвращайте, не роясь в панели вкладок" },
      search: {
        title: "Вкладки, закладки, история.\nОдин поиск.",
        description: "Не нужно помнить, где вы это сохранили.",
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
        title: "Ищите на сайтах и спрашивайте ИИ, не открывая их",
        description: "Дважды нажмите Tab в строке поиска, выберите, где искать, и вводите.",
        items: {
          site: { title: "Поиск по сайту", description: "Ищите прямо на 46 сайтах, от Reddit до GitHub." },
          ai: { title: "Поиск с ИИ", description: "Выберите ИИ — он откроется с вашим вопросом." },
          aggregate: { title: "Сводные поиски", description: "Один поиск откроет сразу несколько сайтов, например YouTube и Reddit." },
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
      description:
        "Картины на фоне, при желании — новая каждый день.\nЛишнее можно скрыть.",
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
        title: "Новые обои каждый день",
        description: "Живопись, пейзажи или фото дня от Bing.",
        alt: "Панель оформления Lumno: переключение встроенных фонов",
      },
      dark: {
        label: "Тёмная тема",
        title: "Темнеет вместе с системой",
        description: "Обои тоже сменяются на ночные.",
        alt: "Новая вкладка Lumno в тёмной теме с лунным пейзажем тушью",
      },
      bookmarks: {
        label: "Закладки",
        title: "Закладки без диспетчера закладок",
        description: "Папки, вложенные меню или верхняя панель.",
        alt: "Три вида закладок в новой вкладке Lumno: папки, вложенные меню и верхняя панель",
        views: { folder: "Папки", list: "Меню", top: "Панель" },
      },
      dock: {
        label: "Ярлыки",
        title: "Любимые сайты в один клик",
        description: "Сразу под поиском — адрес вводить не нужно.",
        alt: "Значки ярлыков, увеличивающиеся под курсором",
      },
      clock: {
        label: "Часы",
        title: "Время в каждой новой вкладке",
        description: "Над строкой поиска, секунды по желанию.",
        alt: "Часы с секундами над строкой поиска",
      },
      zen: {
        label: "Режим Zen",
        title: "Когда нужен фокус — только поиск",
        description: "/zen скрывает остальное и возвращает обратно.",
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
        title: "Семь фильтров для обоев",
      },
      toolsPart: {
        title: "Оставьте нужное, скройте остальное",
        lead: "Закладки, часы и обои настраиваются отдельно",
        previous: "Назад",
        next: "Вперёд",
      },
    },
    pageTools: {
      eyebrow: "На странице",
      title: "Спрашивайте и смотрите,\nне меняя вкладку.",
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
        description: "Недавние вкладки первыми — искать не нужно.",
      },
      progress: {
        title: "Карточки прогресса",
        description: "Запоминает серию, чтобы вы продолжили с того же места.",
      },
      pinned: { title: "Закреплённые вкладки", description: "Вернутся после перезапуска — открывать заново не нужно." },
      openTabs: { title: "Открытые вкладки", description: "Видны сразу в командной панели. Tab — поиск только по ним." },
      splitView: { title: "Разделение экрана", description: "Откроет результат рядом с текущей страницей. С Chrome 155." },
    },
    reviews: {
      eyebrow: "Интернет-магазин Chrome",
      title: "Что говорят\nпользователи.",
      ariaLabel: "Настоящие отзывы из интернет-магазина Chrome",
      avatarLabel: "Аватар пользователя {name}",
      storeLinkLabel: "Читать все отзывы",
      quotes: ["«", "»"],
    },
    openSource: {
      title: "Открытый код.\nВаши данные — ваши.",
      points: {
        local: "Не собирает ваши данные",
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
        question: "Arc закрылся. Можно сохранить привычную командную панель?",
        answer:
          "Да. Arc прекратил работу 22 декабря 2026 года, а Lumno вдохновлён его интерфейсом (и никак с Arc не связан): в Dia, Chrome или Edge вы так же вызываете командную панель в любой момент, ищете всё в одном месте и мгновенно переключаетесь. Назначьте сочетание ⌘ T — и всё будет как в Arc. Данные из Arc по-прежнему можно импортировать в Dia или экспортировать — не удаляйте Arc, пока не закончите.",
        guide: { slug: "arc-command-bar", label: "Руководство по переходу с Arc" },
      },
      {
        question: "Можно оставить свою новую вкладку и пользоваться только командной панелью?",
        answer:
          "Да. Оставьте Lumno включённым и переустановите своё расширение новой вкладки, чтобы оно снова её заняло. Командная панель продолжит работать.",
      },
      {
        question: "Какое сочетание клавиш по умолчанию? Можно ли его изменить?",
        answer:
          "По умолчанию ⌘ ⇧ K на Mac и Ctrl + Shift + K в Windows. Изменить его можно на странице `chrome://extensions/shortcuts`.",
        firefoxAnswer:
          "По умолчанию ⌘ ⇧ K на Mac и Ctrl + Shift + K в Windows. Изменить его можно на странице `chrome://extensions/shortcuts`. В Firefox — ⌃ ⇧ K на Mac и Alt + K в Windows и Linux; изменить его можно через меню с шестерёнкой на странице `about:addons`.",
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
      {
        question: "Настройки синхронизируются между устройствами?",
        answer:
          "Да. По умолчанию они синхронизируются через аккаунт браузера. Включите WebDAV (например, NAS или собственный сервер), чтобы синхронизировать между разными браузерами ещё и значки с фонами.",
      },
    ],
    arc: {
      title: "Переход с Arc",
      lead: "Привычные действия и функции — теперь в любом браузере.",
      guideLabel: "Руководство по переходу с Arc",
      note: "Многие функции Lumno вдохновлены Arc. Спасибо команде Arc.",
      rows: {
        commandBar: { title: "Командная панель", description: "Поиск по вкладкам, закладкам и истории. Сочетание можно изменить." },
        tabSwitcher: { title: "Переключатель вкладок", description: "В порядке последнего использования." },
        splitView: { title: "Разделение экрана", description: "Страница рядом с текущей. Нужен Chrome 155 или новее." },
        copyUrl: { title: "Копирование адреса", description: "Без перехода в адресную строку." },
        pinned: { title: "Закреплённые вкладки", description: "Возвращаются после перезапуска браузера." },
        autoPip: { title: "Картинка в картинке", description: "Видео продолжается при смене вкладки." },
        sidebar: { title: "Боковая панель и Spaces", description: "Расширение их добавить не может, это зависит от браузера." },
      },
      states: { custom: "Задаёте сами", settings: "В настройках", byDefault: "Включено", browser: "Браузер" },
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
  const content = HOME_CONTENT[locale] || HOME_CONTENT["zh-CN"];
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
