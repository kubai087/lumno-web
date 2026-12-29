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
  | "arc";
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
  heroBrowserTooltipLabel: string;
  /** Replaces the Chromium-only browser wording once Firefox Add-ons lists Lumno. */
  firefoxCopy: { heroBrowserTooltipLabel: string; browsersLabel: string };
  heroDemoAria: string;

  commandBar: {
    eyebrow: string;
    title: string;
    /** Heading over the row about open tabs. */
    tabsPart: { title: string; lead: string };
    search: HomeBentoCard & {
      query: string;
      /** The part of each title the query matches (pinyin can match Chinese). */
      mark: string;
      switchLabel: string;
      openLabel: string;
      results: HomeOverlayRow[];
    };
    siteSearch: HomeBentoCard & {
      keyword: string;
      target: string;
      query: string;
      tabHint: string;
      resultTitle: string;
      actionLabel: string;
      fallbackTitle: string;
    };
    ai: HomeBentoCard & {
      prompt: string;
      groupLabel: string;
      navigateLabel: string;
      selectLabel: string;
      providers: Array<{ key: string; name: string }>;
      /** Index of the provider the demo settles on. */
      pick: number;
      resultTitle: string;
      actionLabel: string;
    };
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
    wallpaperPart: { title: string; lead: string };
    /** Heading over the carousel of everyday tools. */
    toolsPart: { title: string; lead: string; previous: string; next: string };
  };
  /** The section for what Lumno does on the page being read or watched. */
  pageTools: { eyebrow: string; title: string; description: string };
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

const BROWSER_NAMES = ["Chrome", "Edge", "Dia", "Brave", "Vivaldi", "Comet", "Atlas", "Helium"];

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
      "Lumno 是开源的浏览器命令栏与新标签页\n一个快捷键，省去翻找，也省去跳转",
    heroInstallLabel: "免费安装 Lumno",
    heroInstallAria: {
      chrome: "通过 Chrome 应用商店免费安装 Lumno",
      edge: "通过 Microsoft Edge 加载项免费安装 Lumno",
      firefox: "通过 Firefox 附加组件免费安装 Lumno",
    },
    heroBrowserTooltipLabel: "基于 GPL-3.0 开源，支持大多数 Chromium 内核浏览器",
    firefoxCopy: {
      heroBrowserTooltipLabel: "基于 GPL-3.0 开源，支持大多数 Chromium 内核浏览器及 Firefox",
      browsersLabel: "适用于 Chrome、Edge 等 Chromium 浏览器及 Firefox",
    },
    heroDemoAria: "Lumno 命令栏演示：搜索浏览器内容、站内搜索与指令",

    commandBar: {
      eyebrow: "命令栏",
      title: "任意网页，一键唤出",
      tabsPart: { title: "标签之间，来去自如", lead: "切换方便，重启不丢，从 Arc 换过来也容易上手" },
      search: {
        label: "统一搜索",
        title: "不用翻找，一搜就有",
        description: "标签页、书签和历史记录一起搜，支持拼音",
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
      },
      siteSearch: {
        label: "站内搜索",
        title: "不用打开首页，直接搜",
        description: "输入网站简称再按\u00A0Tab，可搜\u00A046\u00A0个网站",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "使用 GitHub 搜索",
        resultTitle: "在 GitHub 中搜索 \"lumno\"",
        actionLabel: "搜索",
        fallbackTitle: "搜索 \"lumno\"",
      },
      ai: {
        label: "AI 直达",
        title: "有问题，直接问 AI",
        description: "常用的 AI 都在这里，选一个，按回车提问",
        prompt: "用三句话讲清楚量子纠缠",
        groupLabel: "AI 搜索",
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
        resultTitle: "向 DeepSeek 提问 \"用三句话讲清楚量子纠缠\"",
        actionLabel: "打开 DeepSeek 网页版",
      },
    },
    aiIntent: {
      title: "选中文字，随手问 AI",
      description:
        "平时不出现，选中文字才显示\n点一下，AI\u00A0在后台标签页回答",
    },
    newTab: {
      eyebrow: "新标签页",
      title: "每次打开，都是一幅画",
      description: "名画当壁纸，书签和常用网站就在手边\n极简或丰富，由你决定",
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
        title: "每天都有新风景",
        description: "名画、风光和\u00A0Bing\u00A0每日一图，每天自动换新",
        alt: "Lumno 外观设置面板：在内置壁纸之间切换",
      },
      dark: {
        label: "深色模式",
        title: "夜深了，页面也暗下来",
        description: "跟随系统切换深色模式，壁纸也换成夜景",
        alt: "深色模式下的 Lumno 新标签页，月夜山水壁纸",
      },
      bookmarks: {
        label: "书签",
        title: "书签再多，也一目了然",
        description: "三种布局可选，几百个书签也好找",
        alt: "Lumno 新标签页的三种书签布局：多层文件夹、多级列表与顶部书签栏",
        views: { folder: "多层文件夹", list: "多级列表", top: "顶部书签栏" },
      },
      dock: {
        label: "快捷方式",
        title: "常用网站，一点就到",
        description: "排在搜索框下方，鼠标移上去会放大",
        alt: "悬停时放大的快捷方式图标",
      },
      clock: {
        label: "时间与名句",
        title: "看时间，也读一句诗",
        description: "时钟在搜索框上方，下面每天换一句诗词",
        alt: "搜索框上方的时钟与下方的每日名句",
      },
      zen: {
        label: "Zen 模式",
        title: "想专注时，只留搜索框",
        description: "输入 /zen 隐藏其他内容，再输一次恢复",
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
        title: "同一幅画，七种质感",
        lead: "左右拖动，对比原图和滤镜效果",
      },
      toolsPart: {
        title: "可繁可简，收放自如",
        lead: "常用功能都在手边，想专注时只留搜索框",
        previous: "上一张",
        next: "下一张",
      },
    },
    pageTools: {
      eyebrow: "网页工具",
      title: "读网页、看视频，更方便",
      description: "每一项都能单独开关，只留你需要的",
    },
    utilities: {
      clip: { title: "网页剪裁", description: "剪下网页的一部分，在悬浮窗里实时更新" },
      autoPip: {
        title: "视频自动画中画",
        description: "切换标签页后，视频在小窗里继续播放",
      },
      linkPreview: { title: "网页预览", description: "按住 Shift 点击链接，在小窗里先看一眼" },
      tabSwitcher: { title: "标签切换器", description: "像切换应用一样，切换最近看过的标签页" },
      progress: {
        title: "追剧追更卡片",
        description: "固定在新标签页，自动记录看到哪一集",
      },
      pinned: { title: "固定标签页恢复", description: "重启浏览器后，固定的网页自动恢复" },
      arc: { title: "从 Arc 换过来", description: "常用操作都有对应，换过来很快上手" },
    },
    reviews: {
      eyebrow: "Chrome 应用商店",
      title: "来自用户的真实评价",
      ariaLabel: "Chrome 应用商店的真实用户评价轮播",
      avatarLabel: "{name} 的头像",
      storeLinkLabel: "查看全部评价",
      press: { label: "少数派推荐", href: "https://sspai.com/post/113495", icon: "/assets/press/sspai.webp" },
      quotes: ["“", "”"],
    },
    openSource: {
      title: "代码开源，数据归你",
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
      "Lumno 是開源的瀏覽器命令列與新分頁\n一組快速鍵，省去翻找，也省去跳轉",
    heroInstallLabel: "免費安裝 Lumno",
    heroInstallAria: {
      chrome: "透過 Chrome 線上應用程式商店免費安裝 Lumno",
      edge: "透過 Microsoft Edge 附加元件免費安裝 Lumno",
      firefox: "透過 Firefox 附加元件免費安裝 Lumno",
    },
    heroBrowserTooltipLabel: "以 GPL-3.0 授權開源，支援大多數 Chromium 核心瀏覽器",
    firefoxCopy: {
      heroBrowserTooltipLabel: "以 GPL-3.0 授權開源，支援大多數 Chromium 核心瀏覽器與 Firefox",
      browsersLabel: "適用於 Chrome、Edge 等 Chromium 瀏覽器與 Firefox",
    },
    heroDemoAria: "Lumno 命令列示範：搜尋瀏覽器內容、站內搜尋與指令",

    commandBar: {
      eyebrow: "命令列",
      title: "任何網頁，一鍵叫出",
      tabsPart: { title: "分頁之間，來去自如", lead: "切換方便，重啟不遺失，從 Arc 換過來也容易上手" },
      search: {
        label: "統一搜尋",
        title: "不用翻找，一搜就有",
        description: "分頁、書籤和瀏覽紀錄一起搜，常用的排在前面",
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
      },
      siteSearch: {
        label: "站內搜尋",
        title: "不用打開首頁，直接搜",
        description: "輸入網站簡稱再按\u00A0Tab，可搜\u00A046\u00A0個網站",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "使用 GitHub 搜尋",
        resultTitle: "在 GitHub 中搜尋「lumno」",
        actionLabel: "搜尋",
        fallbackTitle: "搜尋「lumno」",
      },
      ai: {
        label: "AI 直達",
        title: "有問題，直接問 AI",
        description: "常用的 AI 都在這裡，選一個，按 Enter 提問",
        prompt: "用三句話解釋量子糾纏",
        groupLabel: "AI 搜尋",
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
        resultTitle: "向 Gemini 提問「用三句話解釋量子糾纏」",
        actionLabel: "開啟 Gemini 網頁版",
      },
    },
    aiIntent: {
      title: "反白文字，順手問 AI",
      description:
        "平時不出現，反白文字才顯示\n點一下，AI\u00A0在背景分頁回答",
    },
    newTab: {
      eyebrow: "新分頁",
      title: "每次開啟，都是一幅畫",
      description: "名畫當桌布，書籤和常用網站就在手邊\n極簡或豐富，由你決定",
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
        title: "每天都有新風景",
        description: "名畫、風景和\u00A0Bing\u00A0每日一圖，每天自動換新",
        alt: "Lumno 外觀設定面板：在內建桌布之間切換",
      },
      dark: {
        label: "深色模式",
        title: "夜深了，頁面也暗下來",
        description: "跟隨系統切換深色模式，桌布也換成夜景",
        alt: "深色模式下的 Lumno 新分頁，月夜山水桌布",
      },
      bookmarks: {
        label: "書籤",
        title: "書籤再多，也一目了然",
        description: "三種版面可選，幾百個書籤也好找",
        alt: "Lumno 新分頁的三種書籤版面：多層資料夾、多層選單與頂部書籤列",
        views: { folder: "多層資料夾", list: "多層選單", top: "頂部書籤列" },
      },
      dock: {
        label: "捷徑",
        title: "常用網站，一點就到",
        description: "排在搜尋框下方，滑鼠移上去會放大",
        alt: "滑鼠停留時放大的捷徑圖示",
      },
      clock: {
        label: "時間與名句",
        title: "看時間，也讀一句詩",
        description: "時鐘在搜尋框上方，底下每天換一句詩詞",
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
        title: "同一幅畫，七種質感",
        lead: "左右拖曳，比較原圖和濾鏡效果",
      },
      toolsPart: {
        title: "可繁可簡，收放自如",
        lead: "常用功能都在手邊，想專心時只留搜尋框",
        previous: "上一張",
        next: "下一張",
      },
    },
    pageTools: {
      eyebrow: "網頁工具",
      title: "讀網頁、看影片，更方便",
      description: "每一項都能單獨開關，只留你需要的",
    },
    utilities: {
      clip: { title: "網頁剪裁", description: "剪下網頁的一部分，在浮動視窗裡即時更新" },
      autoPip: {
        title: "影片自動子母畫面",
        description: "切換分頁後，影片在小視窗裡繼續播放",
      },
      linkPreview: { title: "網頁預覽", description: "按住 Shift 點連結，在小視窗裡先看一眼" },
      tabSwitcher: { title: "分頁切換器", description: "像切換 App 一樣，切換最近看過的分頁" },
      progress: {
        title: "追劇進度卡片",
        description: "釘選在新分頁，自動記錄看到哪一集",
      },
      pinned: { title: "釘選分頁復原", description: "重啟瀏覽器後，釘選的網頁自動復原" },
      arc: { title: "從 Arc 換過來", description: "常用操作都有對應，換過來很快上手" },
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
      "Lumno is an open-source command bar and new tab for your browser.\nOne shortcut, and no more digging through tabs.",
    heroInstallLabel: "Install Lumno — it’s free",
    heroInstallAria: {
      chrome: "Install Lumno for free from the Chrome Web Store",
      edge: "Install Lumno for free from Microsoft Edge Add-ons",
      firefox: "Install Lumno for free from Firefox Add-ons",
    },
    heroBrowserTooltipLabel: "Open source under GPL-3.0. Works in most Chromium-based browsers.",
    firefoxCopy: {
      heroBrowserTooltipLabel: "Open source under GPL-3.0. Works in most Chromium-based browsers and Firefox.",
      browsersLabel: "Works in Chrome, Edge, Firefox, and most Chromium-based browsers",
    },
    heroDemoAria: "Lumno command bar demo: browser search, site search, and commands",

    commandBar: {
      eyebrow: "Command bar",
      title: "Call it up\nfrom any page.",
      tabsPart: { title: "Move between tabs with ease", lead: "Switch fast, keep your pins, settle in quickly from Arc" },
      search: {
        label: "Unified search",
        title: "No digging.\nJust search.",
        description: "Tabs, bookmarks, and history in one search.",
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
      },
      siteSearch: {
        label: "Site search",
        title: "Skip the homepage.\nSearch the site.",
        description: "Type a site’s shortcut, press Tab, and search any of 46 sites.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "Search GitHub",
        resultTitle: "Search in GitHub \"lumno\"",
        actionLabel: "Search",
        fallbackTitle: "Search \"lumno\"",
      },
      ai: {
        label: "Ask AI",
        title: "Got a question?\nAsk AI.",
        description: "Pick the AI you like and press Return to ask.",
        prompt: "Explain entanglement simply",
        groupLabel: "AI search",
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
        resultTitle: "Ask Perplexity \"Explain entanglement simply\"",
        actionLabel: "Open Perplexity web app",
      },
    },
    aiIntent: {
      title: "Select text.\nAsk AI.",
      description:
        "Shows up when you select text.\nAI answers in a background tab.",
    },
    newTab: {
      eyebrow: "New tab",
      title: "A painting in\nevery new tab.",
      description:
        "Classic paintings as wallpaper, with bookmarks and favorite sites at hand.\nKeep it minimal or fill it up.",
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
        title: "A new view every day",
        description: "Paintings, landscapes, and Bing’s photo of the day.",
        alt: "The Lumno appearance panel switching between built-in wallpapers",
      },
      dark: {
        label: "Dark mode",
        title: "Night falls, and the page dims too",
        description: "Follows your system, with a night wallpaper to match.",
        alt: "The Lumno new tab in dark mode with a moonlit ink-wash wallpaper",
      },
      bookmarks: {
        label: "Bookmarks",
        title: "Plenty of bookmarks, easy to find",
        description: "Three layouts to choose from, even for hundreds.",
        alt: "Three bookmark layouts on the Lumno new tab: folders, nested menus, and a top bar",
        views: { folder: "Folders", list: "Nested menus", top: "Top bar" },
      },
      dock: {
        label: "Shortcuts",
        title: "Your favorite sites, one click away",
        description: "Right under the search box, larger as you hover.",
        alt: "Shortcut icons magnifying under the pointer",
      },
      clock: {
        label: "Clock",
        title: "The time, right where you look",
        description: "Just above the search box, with seconds if you like.",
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
        title: "One painting, seven looks",
        lead: "Drag to compare the original with each filter",
      },
      toolsPart: {
        title: "As full or as simple as you like",
        lead: "Everyday tools close by, or just the search box when you focus",
        previous: "Previous",
        next: "Next",
      },
    },
    pageTools: {
      eyebrow: "On the page",
      title: "Read and watch,\nwithout the detours.",
      description: "Each one has its own switch. Keep only what you use.",
    },
    utilities: {
      clip: { title: "Web Clip", description: "Keep part of a page in a floating window that stays live." },
      autoPip: {
        title: "Auto Picture-in-Picture",
        description: "Switch tabs and the video keeps playing in a small window.",
      },
      linkPreview: {
        title: "Link preview",
        description: "Shift+click a link to look at it in a small window first.",
      },
      tabSwitcher: { title: "Tab switcher", description: "Flip through recent tabs the way you switch apps." },
      progress: {
        title: "Progress cards",
        description: "Pin a show to your new tab, and it remembers your episode.",
      },
      pinned: { title: "Pinned tab recovery", description: "Restart the browser and your pinned pages come back." },
      arc: {
        title: "Coming from Arc",
        description: "The actions you know have a match here.",
      },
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
      "Lumno は、オープンソースのコマンドバーと新しいタブ。\nショートカットひとつで、タブやページを探し回る手間を減らします。",
    heroInstallLabel: "Lumno を無料でインストール",
    heroInstallAria: {
      chrome: "Chrome ウェブストアから Lumno を無料でインストール",
      edge: "Microsoft Edge アドオンから Lumno を無料でインストール",
      firefox: "Firefox アドオンから Lumno を無料でインストール",
    },
    heroBrowserTooltipLabel: "GPL-3.0 のオープンソース。ほとんどの Chromium 系ブラウザで使えます",
    firefoxCopy: {
      heroBrowserTooltipLabel: "GPL-3.0 のオープンソース。ほとんどの Chromium 系ブラウザと Firefox で使えます",
      browsersLabel: "Chrome、Edge、Firefox と、ほとんどの Chromium 系ブラウザで使えます",
    },
    heroDemoAria: "Lumno コマンドバーのデモ：ブラウザ内検索、サイト内検索、コマンド",

    commandBar: {
      eyebrow: "コマンドバー",
      title: "どのページでも、すぐ呼び出せる",
      tabsPart: { title: "タブの切り替えを、もっと自由に", lead: "再起動しても消えず、Arc からの移行もスムーズ" },
      search: {
        label: "まとめて検索",
        title: "探し回らず、まとめて検索",
        description: "タブ、ブックマーク、履歴を一度に検索できます。",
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
      },
      siteSearch: {
        label: "サイト内検索",
        title: "トップページを開かず、直接検索",
        description: "略称を入力して Tab を押すと、46 のサイト内を検索できます。",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "GitHub で検索",
        resultTitle: "GitHub で「lumno」を検索",
        actionLabel: "検索",
        fallbackTitle: "「lumno」を検索",
      },
      ai: {
        label: "AI に質問",
        title: "気になったら、そのまま AI に",
        description: "使いたい AI を選んで、Enter で質問できます。",
        prompt: "量子もつれを3行で説明して",
        groupLabel: "AI検索",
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
        resultTitle: "Gemini に「量子もつれを3行で説明して」と質問",
        actionLabel: "Gemini Web版を開く",
      },
    },
    aiIntent: {
      title: "文字を選んで、そのまま AI に",
      description: "文字を選んだときだけ現れ、\nAI が裏のタブで答えます。",
    },
    newTab: {
      eyebrow: "新しいタブ",
      title: "開くたびに、一枚の絵。",
      description: "名画を壁紙に。ブックマークもよく使うサイトも、すぐ手元に。\nシンプルにも、多機能にも。",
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
        title: "毎日、新しい景色に出会う",
        description: "名画、風景、Bing の今日の一枚が、毎日替わります。",
        alt: "Lumno の外観設定パネルで内蔵の壁紙を切り替えているところ",
      },
      dark: {
        label: "ダークモード",
        title: "夜になれば、画面も暗く",
        description: "システムに合わせて暗くなり、壁紙も夜景に。",
        alt: "ダークモードの Lumno の新しいタブ。月夜の水墨画の壁紙",
      },
      bookmarks: {
        label: "ブックマーク",
        title: "ブックマークが多くても、迷わない",
        description: "レイアウトは 3 種類。数百件でも見つけやすく。",
        alt: "Lumno の新しいタブの 3 つのブックマーク表示：多層フォルダ、多階層リスト、上部ブックマークバー",
        views: { folder: "多層フォルダ", list: "多階層リスト", top: "上部バー" },
      },
      dock: {
        label: "ショートカット",
        title: "よく使うサイトへ、ワンクリックで",
        description: "検索ボックスのすぐ下に。ポインタを合わせると拡大。",
        alt: "ポインタを合わせると拡大するショートカットのアイコン",
      },
      clock: {
        label: "時計",
        title: "目をやれば、そこに時刻",
        description: "検索ボックスのすぐ上に。秒の表示も選べます。",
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
        title: "一枚の絵に、7 つの質感",
        lead: "ドラッグして、元の絵とフィルターを見比べる",
      },
      toolsPart: {
        title: "多機能にも、ミニマルにも",
        lead: "よく使う機能は手元に。集中したいときは検索だけに",
        previous: "前へ",
        next: "次へ",
      },
    },
    pageTools: {
      eyebrow: "ページ上のツール",
      title: "読むのも見るのも、もっと快適に",
      description: "機能ごとにオン・オフできます。使うものだけ残せます。",
    },
    utilities: {
      clip: { title: "Webクリップ", description: "ページの一部を小窓に切り出し、常に最新の状態で表示します。" },
      autoPip: {
        title: "自動ピクチャー・イン・ピクチャー",
        description: "タブを切り替えても、動画は小窓で再生を続けます。",
      },
      linkPreview: { title: "リンクプレビュー", description: "Shift を押しながらクリックすると、小窓で先に確認できます。" },
      tabSwitcher: { title: "タブ切り替え", description: "アプリを切り替えるように、最近のタブを行き来できます。" },
      progress: {
        title: "進捗カード",
        description: "新しいタブに固定すると、どこまで見たかを記録します。",
      },
      pinned: { title: "固定タブの復元", description: "ブラウザを再起動しても、固定タブは自動で戻ります。" },
      arc: { title: "Arc からの乗り換え", description: "使い慣れた操作に対応する機能がそろっています。" },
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
      "Lumno는 오픈 소스 브라우저 커맨드 바이자 새 탭입니다.\n단축키 하나면 탭과 페이지를 뒤질 필요가 없습니다.",
    heroInstallLabel: "Lumno 무료 설치",
    heroInstallAria: {
      chrome: "Chrome 웹 스토어에서 Lumno 무료 설치",
      edge: "Microsoft Edge 추가 기능에서 Lumno 무료 설치",
      firefox: "Firefox 부가 기능에서 Lumno 무료 설치",
    },
    heroBrowserTooltipLabel: "GPL-3.0 오픈 소스. 대부분의 Chromium 기반 브라우저에서 작동합니다",
    firefoxCopy: {
      heroBrowserTooltipLabel: "GPL-3.0 오픈 소스. 대부분의 Chromium 기반 브라우저와 Firefox에서 작동합니다",
      browsersLabel: "Chrome, Edge, Firefox와 대부분의 Chromium 기반 브라우저에서 작동합니다",
    },
    heroDemoAria: "Lumno 커맨드 바 데모: 브라우저 검색, 사이트 내 검색, 명령어",

    commandBar: {
      eyebrow: "커맨드 바",
      title: "어떤 페이지에서든 바로 불러오기",
      tabsPart: { title: "탭 사이를 자유롭게", lead: "재시작해도 그대로, Arc에서 옮겨 와도 금방 익숙하게" },
      search: {
        label: "통합 검색",
        title: "뒤지지 말고, 검색하세요",
        description: "탭, 북마크, 방문 기록을 한 번에 검색합니다.",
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
      },
      siteSearch: {
        label: "사이트 내 검색",
        title: "홈페이지를 거치지 않고, 바로 검색",
        description: "약어를 입력하고 Tab을 누르면 46개 사이트에서 검색합니다.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "GitHub 검색",
        resultTitle: "GitHub에서 \"lumno\" 검색",
        actionLabel: "검색",
        fallbackTitle: "\"lumno\" 검색",
      },
      ai: {
        label: "AI에게 묻기",
        title: "궁금하면, 바로 AI에게",
        description: "원하는 AI를 고르고 Enter로 질문하세요.",
        prompt: "양자 얽힘을 세 문장으로 설명해 줘",
        groupLabel: "AI 검색",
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
        resultTitle: "Gemini에 \"양자 얽힘을 세 문장으로 설명해 줘\" 질문하기",
        actionLabel: "Gemini 웹 앱 열기",
      },
    },
    aiIntent: {
      title: "텍스트를 선택하고, 바로 AI에게",
      description: "텍스트를 선택할 때만 나타나고,\nAI는 백그라운드 탭에서 답합니다.",
    },
    newTab: {
      eyebrow: "새 탭",
      title: "열 때마다, 한 폭의 그림",
      description: "명화를 배경으로, 북마크와 자주 가는 사이트는 가까이에.\n미니멀하게도, 풍성하게도.",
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
        title: "매일 새로운 풍경",
        description: "명화, 풍경, Bing 오늘의 사진이 매일 바뀝니다.",
        alt: "내장 배경화면을 바꾸는 Lumno 모양 설정 패널",
      },
      dark: {
        label: "다크 모드",
        title: "밤이 되면 화면도 어둡게",
        description: "시스템에 맞춰 어두워지고, 배경화면도 야경으로.",
        alt: "다크 모드의 Lumno 새 탭, 달밤 수묵화 배경화면",
      },
      bookmarks: {
        label: "북마크",
        title: "북마크가 많아도 찾기 쉽게",
        description: "세 가지 레이아웃, 수백 개라도 쉽게 찾습니다.",
        alt: "Lumno 새 탭의 세 가지 북마크 레이아웃: 폴더, 중첩 메뉴, 상단 북마크바",
        views: { folder: "폴더", list: "중첩 메뉴", top: "상단 바" },
      },
      dock: {
        label: "바로가기",
        title: "자주 가는 사이트는 클릭 한 번",
        description: "검색창 바로 아래에, 마우스를 올리면 커집니다.",
        alt: "마우스를 올리면 커지는 바로가기 아이콘",
      },
      clock: {
        label: "시계",
        title: "고개만 들면 지금 시각",
        description: "검색창 바로 위에, 초 표시도 고를 수 있습니다.",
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
        title: "한 폭의 그림, 일곱 가지 질감",
        lead: "좌우로 드래그해 원본과 필터를 비교해 보세요",
      },
      toolsPart: {
        title: "풍성하게도, 단순하게도",
        lead: "자주 쓰는 기능은 가까이에, 집중할 땐 검색창만",
        previous: "이전",
        next: "다음",
      },
    },
    pageTools: {
      eyebrow: "페이지 도구",
      title: "읽을 때도 볼 때도, 더 편하게",
      description: "기능마다 따로 켜고 끌 수 있어요. 쓰는 것만 남기세요.",
    },
    utilities: {
      clip: { title: "웹 클립", description: "페이지 일부를 작은 창에 띄워 실시간으로 봅니다." },
      autoPip: {
        title: "자동 PIP",
        description: "탭을 바꿔도 동영상은 작은 창에서 계속 재생됩니다.",
      },
      linkPreview: { title: "링크 미리보기", description: "Shift를 누른 채 클릭하면 작은 창에서 먼저 봅니다." },
      tabSwitcher: { title: "탭 전환기", description: "앱을 전환하듯 최근 탭 사이를 오갑니다." },
      progress: {
        title: "진도 카드",
        description: "새 탭에 고정하면 어디까지 봤는지 기록합니다.",
      },
      pinned: { title: "고정 탭 복원", description: "브라우저를 다시 시작해도 고정 탭이 돌아옵니다." },
      arc: { title: "Arc에서 옮겨 오기", description: "익숙한 동작에 맞는 기능이 있어 금방 적응합니다." },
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
      "Lumno ist eine Open-Source-Befehlsleiste und ein neuer Tab.\nEin Kürzel genügt, und das Suchen in Tabs hat ein Ende.",
    heroInstallLabel: "Lumno kostenlos installieren",
    heroInstallAria: {
      chrome: "Lumno kostenlos im Chrome Web Store installieren",
      edge: "Lumno kostenlos über Microsoft Edge-Add-ons installieren",
      firefox: "Lumno kostenlos über Firefox-Add-ons installieren",
    },
    heroBrowserTooltipLabel: "Open Source unter GPL-3.0. Läuft in den meisten Chromium-Browsern.",
    firefoxCopy: {
      heroBrowserTooltipLabel: "Open Source unter GPL-3.0. Läuft in den meisten Chromium-Browsern und in Firefox.",
      browsersLabel: "Läuft in Chrome, Edge, Firefox und den meisten Chromium-Browsern",
    },
    heroDemoAria: "Demo der Lumno-Befehlsleiste: Browsersuche, Seitensuche und Befehle",

    commandBar: {
      eyebrow: "Befehlsleiste",
      title: "Auf jeder Seite\nsofort zur Hand.",
      tabsPart: { title: "Mühelos zwischen Tabs wechseln", lead: "Schnell gewechselt, nichts verloren, leicht von Arc umgestiegen" },
      search: {
        label: "Alles durchsuchen",
        title: "Nicht wühlen.\nEinfach suchen.",
        description: "Tabs, Lesezeichen und Verlauf in einer Suche.",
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
      },
      siteSearch: {
        label: "Seitensuche",
        title: "Startseite überspringen,\ndirekt suchen.",
        description: "Kürzel tippen, Tab drücken und auf 46 Websites suchen.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "GitHub durchsuchen",
        resultTitle: "In GitHub nach „lumno“ suchen",
        actionLabel: "Suchen",
        fallbackTitle: "Nach „lumno“ suchen",
      },
      ai: {
        label: "KI fragen",
        title: "Eine Frage?\nFrag die KI.",
        description: "KI auswählen, Enter drücken, fertig.",
        prompt: "Erklär Quantenverschränkung einfach",
        groupLabel: "KI-Suche",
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
        resultTitle: "Perplexity fragen: „Erklär Quantenverschränkung einfach“",
        actionLabel: "Perplexity-Web-App öffnen",
      },
    },
    aiIntent: {
      title: "Text markieren.\nKI fragen.",
      description: "Erscheint nur bei Textauswahl.\nDie KI antwortet im Hintergrund.",
    },
    newTab: {
      eyebrow: "Neuer Tab",
      title: "Ein Gemälde in\njedem neuen Tab.",
      description:
        "Gemälde als Hintergrund, Lesezeichen und Lieblingsseiten griffbereit.\nSchlicht oder voll ausgestattet – du entscheidest.",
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
        title: "Jeden Tag eine neue Aussicht",
        description: "Gemälde, Landschaften und das Bing-Bild des Tages.",
        alt: "Die Darstellungseinstellungen von Lumno beim Wechsel zwischen integrierten Hintergründen",
      },
      dark: {
        label: "Dunkelmodus",
        title: "Wird es Nacht, wird auch die Seite dunkel",
        description: "Folgt deinem System, mit passendem Nachtmotiv.",
        alt: "Der neue Tab von Lumno im Dunkelmodus mit einer Tuschelandschaft im Mondlicht",
      },
      bookmarks: {
        label: "Lesezeichen",
        title: "Viele Lesezeichen, schnell gefunden",
        description: "Drei Layouts zur Wahl, auch für Hunderte.",
        alt: "Drei Lesezeichen-Layouts im neuen Tab von Lumno: Ordner, verschachtelte Menüs und obere Leiste",
        views: { folder: "Ordner", list: "Menüs", top: "Obere Leiste" },
      },
      dock: {
        label: "Verknüpfungen",
        title: "Lieblingsseiten, einen Klick entfernt",
        description: "Direkt unter dem Suchfeld, größer beim Zeigen.",
        alt: "Verknüpfungssymbole, die unter dem Mauszeiger größer werden",
      },
      clock: {
        label: "Uhr",
        title: "Die Uhrzeit, genau im Blick",
        description: "Direkt über dem Suchfeld, Sekunden nach Wunsch.",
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
        title: "Ein Gemälde, sieben Looks",
        lead: "Ziehen, um Original und Filter zu vergleichen",
      },
      toolsPart: {
        title: "So viel oder so wenig, wie du willst",
        lead: "Alles Wichtige griffbereit oder nur das Suchfeld",
        previous: "Zurück",
        next: "Weiter",
      },
    },
    pageTools: {
      eyebrow: "Auf der Seite",
      title: "Lesen und schauen,\nohne Umwege.",
      description: "Jede Funktion hat ihren eigenen Schalter. Behalte nur, was du nutzt.",
    },
    utilities: {
      clip: { title: "Webausschnitt", description: "Ein Stück der Seite im schwebenden Fenster, immer aktuell." },
      autoPip: {
        title: "Automatisches Bild-in-Bild",
        description: "Tab wechseln, und das Video läuft im kleinen Fenster weiter.",
      },
      linkPreview: {
        title: "Link-Vorschau",
        description: "Mit Umschalt + Klick öffnet sich der Link erst im kleinen Fenster.",
      },
      tabSwitcher: {
        title: "Tab-Umschalter",
        description: "Zwischen den letzten Tabs wechseln wie zwischen Apps.",
      },
      progress: {
        title: "Fortschrittskarten",
        description: "Serie an den neuen Tab heften, und die Karte merkt sich die Folge.",
      },
      pinned: { title: "Angeheftete Tabs zurückholen", description: "Nach einem Neustart sind angeheftete Seiten wieder da." },
      arc: {
        title: "Umstieg von Arc",
        description: "Für gewohnte Aktionen gibt es hier ein Gegenstück.",
      },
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
      "Lumno, c’est une barre de commande et un nouvel onglet open source.\nUn seul raccourci, et plus besoin de fouiller parmi vos onglets.",
    heroInstallLabel: "Installer Lumno, c’est gratuit",
    heroInstallAria: {
      chrome: "Installer gratuitement Lumno depuis le Chrome Web Store",
      edge: "Installer gratuitement Lumno depuis les modules complémentaires Microsoft Edge",
      firefox: "Installer gratuitement Lumno depuis les modules complémentaires Firefox",
    },
    heroBrowserTooltipLabel: "Open source sous licence GPL-3.0. Fonctionne dans la plupart des navigateurs Chromium.",
    firefoxCopy: {
      heroBrowserTooltipLabel: "Open source sous licence GPL-3.0. Fonctionne dans la plupart des navigateurs Chromium et dans Firefox.",
      browsersLabel: "Fonctionne dans Chrome, Edge, Firefox et la plupart des navigateurs Chromium",
    },
    heroDemoAria: "Démo de la barre de commande Lumno : recherche dans le navigateur, sur les sites et commandes",

    commandBar: {
      eyebrow: "Barre de commande",
      title: "Sur n’importe quelle page,\nà portée de main.",
      tabsPart: { title: "Passez d’un onglet à l’autre sans effort", lead: "Rapide, sans rien perdre, et facile en venant d’Arc" },
      search: {
        label: "Recherche unifiée",
        title: "Ne fouillez plus.\nCherchez.",
        description: "Onglets, favoris et historique dans une seule recherche.",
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
      },
      siteSearch: {
        label: "Recherche par site",
        title: "Cherchez sans passer\npar la page d’accueil.",
        description: "Tapez l’abréviation, appuyez sur Tab et cherchez sur 46 sites.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "Rechercher sur GitHub",
        resultTitle: "Rechercher « lumno » dans GitHub",
        actionLabel: "Rechercher",
        fallbackTitle: "Rechercher « lumno »",
      },
      ai: {
        label: "Demander à l’IA",
        title: "Une question\u00A0?\nDemandez à l’IA.",
        description: "Choisissez votre IA et appuyez sur Entrée.",
        prompt: "Explique l’intrication simplement",
        groupLabel: "Recherche IA",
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
        resultTitle: "Demander « Explique l’intrication simplement » à Perplexity",
        actionLabel: "Ouvrir Perplexity sur le Web",
      },
    },
    aiIntent: {
      title: "Sélectionnez.\nDemandez à l’IA.",
      description: "Visible dès que vous sélectionnez.\nL’IA répond en arrière-plan.",
    },
    newTab: {
      eyebrow: "Nouvel onglet",
      title: "Un tableau dans\nchaque nouvel onglet.",
      description:
        "De grands tableaux en fond, vos favoris et vos sites à portée de main.\nÉpuré ou complet, à vous de choisir.",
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
        title: "Une nouvelle vue chaque jour",
        description: "Tableaux, paysages et photo du jour de Bing.",
        alt: "Le panneau d’apparence de Lumno passant d’un fond d’écran intégré à l’autre",
      },
      dark: {
        label: "Mode sombre",
        title: "La nuit tombe, la page s’assombrit",
        description: "Suit votre système, avec un fond d’écran nocturne.",
        alt: "Le nouvel onglet Lumno en mode sombre, avec un paysage à l’encre sous la lune",
      },
      bookmarks: {
        label: "Favoris",
        title: "Beaucoup de favoris, vite retrouvés",
        description: "Trois mises en page, même pour des centaines.",
        alt: "Trois mises en page des favoris dans le nouvel onglet Lumno : dossiers, menus imbriqués et barre du haut",
        views: { folder: "Dossiers", list: "Menus", top: "Barre du haut" },
      },
      dock: {
        label: "Raccourcis",
        title: "Vos sites préférés, à un clic",
        description: "Juste sous la recherche, plus grands au survol.",
        alt: "Icônes de raccourcis qui grossissent sous le pointeur",
      },
      clock: {
        label: "Horloge",
        title: "L’heure, juste sous vos yeux",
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
        title: "Un tableau, sept rendus",
        lead: "Faites glisser pour comparer l’original et le filtre",
      },
      toolsPart: {
        title: "Complet ou épuré, comme vous voulez",
        lead: "L’essentiel à portée de main, ou juste la recherche",
        previous: "Précédent",
        next: "Suivant",
      },
    },
    pageTools: {
      eyebrow: "Dans la page",
      title: "Lisez et regardez,\nsans détour.",
      description: "Chaque outil a son propre interrupteur. Ne gardez que ce qui vous sert.",
    },
    utilities: {
      clip: { title: "Extrait Web", description: "Un morceau de page dans une fenêtre flottante, toujours à jour." },
      autoPip: {
        title: "Picture-in-picture automatique",
        description: "Changez d’onglet\u00A0: la vidéo continue dans une petite fenêtre.",
      },
      linkPreview: {
        title: "Aperçu des liens",
        description: "Maj + clic pour voir d’abord le lien dans une petite fenêtre.",
      },
      tabSwitcher: {
        title: "Sélecteur d’onglets",
        description: "Passez d’un onglet récent à l’autre, comme entre deux apps.",
      },
      progress: {
        title: "Cartes de progression",
        description: "Épinglez une série au nouvel onglet\u00A0: la carte retient l’épisode.",
      },
      pinned: { title: "Onglets épinglés restaurés", description: "Après un redémarrage, vos onglets épinglés reviennent." },
      arc: {
        title: "Passer d’Arc à Lumno",
        description: "Vos gestes habituels ont leur équivalent ici.",
      },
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
      "Lumno es una barra de comandos y una nueva pestaña de código abierto.\nUn solo atajo y se acabó rebuscar entre pestañas.",
    heroInstallLabel: "Instalar Lumno, es gratis",
    heroInstallAria: {
      chrome: "Instalar Lumno gratis desde Chrome Web Store",
      edge: "Instalar Lumno gratis desde Complementos de Microsoft Edge",
      firefox: "Instalar Lumno gratis desde Complementos de Firefox",
    },
    heroBrowserTooltipLabel: "Código abierto con licencia GPL-3.0. Funciona en la mayoría de navegadores Chromium.",
    firefoxCopy: {
      heroBrowserTooltipLabel: "Código abierto con licencia GPL-3.0. Funciona en la mayoría de navegadores Chromium y en Firefox.",
      browsersLabel: "Funciona en Chrome, Edge, Firefox y la mayoría de navegadores Chromium",
    },
    heroDemoAria: "Demostración de la barra de comandos de Lumno: búsqueda en el navegador, en sitios y comandos",

    commandBar: {
      eyebrow: "Barra de comandos",
      title: "En cualquier página,\nsiempre a mano.",
      tabsPart: { title: "Cambia de pestaña con soltura", lead: "Rápido, sin perder nada y fácil si vienes de Arc" },
      search: {
        label: "Búsqueda unificada",
        title: "No rebusques.\nSolo busca.",
        description: "Pestañas, marcadores e historial en una sola búsqueda.",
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
      },
      siteSearch: {
        label: "Búsqueda en sitios",
        title: "Busca sin pasar por\nla página de inicio.",
        description: "Escribe la abreviatura, pulsa Tab y busca en 46 sitios.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "Buscar en GitHub",
        resultTitle: "Buscar \"lumno\" en GitHub",
        actionLabel: "Buscar",
        fallbackTitle: "Buscar \"lumno\"",
      },
      ai: {
        label: "Preguntar a la IA",
        title: "¿Una duda?\nPregunta a la IA.",
        description: "Elige tu IA y pulsa Intro para preguntar.",
        prompt: "Explica el entrelazamiento cuántico fácil",
        groupLabel: "Búsqueda con IA",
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
        resultTitle: "Preguntar a Gemini \"Explica el entrelazamiento cuántico fácil\"",
        actionLabel: "Abrir la web de Gemini",
      },
    },
    aiIntent: {
      title: "Selecciona texto.\nPregunta a la IA.",
      description: "Aparece al seleccionar texto.\nLa IA responde en segundo plano.",
    },
    newTab: {
      eyebrow: "Nueva pestaña",
      title: "Un cuadro en\ncada pestaña nueva.",
      description:
        "Grandes cuadros de fondo, con tus marcadores y sitios a mano.\nMinimalista o completa, tú decides.",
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
        title: "Un paisaje nuevo cada día",
        description: "Cuadros, paisajes y la foto del día de Bing.",
        alt: "El panel de apariencia de Lumno cambiando entre los fondos integrados",
      },
      dark: {
        label: "Modo oscuro",
        title: "Cae la noche y la página se oscurece",
        description: "Sigue a tu sistema, con un fondo nocturno a juego.",
        alt: "La nueva pestaña de Lumno en modo oscuro, con un paisaje a tinta bajo la luna",
      },
      bookmarks: {
        label: "Marcadores",
        title: "Muchos marcadores, fáciles de encontrar",
        description: "Tres diseños a elegir, aunque tengas cientos.",
        alt: "Tres diseños de marcadores en la nueva pestaña de Lumno: carpetas, menús anidados y barra superior",
        views: { folder: "Carpetas", list: "Menús", top: "Barra superior" },
      },
      dock: {
        label: "Accesos directos",
        title: "Tus sitios de siempre, a un clic",
        description: "Justo bajo el buscador, más grandes al señalarlos.",
        alt: "Iconos de accesos directos que se amplían bajo el puntero",
      },
      clock: {
        label: "Reloj",
        title: "La hora, justo donde miras",
        description: "Justo encima del buscador, con segundos si quieres.",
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
        title: "Un cuadro, siete estilos",
        lead: "Arrastra para comparar el original con cada filtro",
      },
      toolsPart: {
        title: "Tan completa o sencilla como quieras",
        lead: "Lo que usas, siempre a mano, o solo el buscador",
        previous: "Anterior",
        next: "Siguiente",
      },
    },
    pageTools: {
      eyebrow: "En la página",
      title: "Lee y mira vídeos\nsin interrupciones.",
      description: "Cada función tiene su propio interruptor. Quédate solo con lo que uses.",
    },
    utilities: {
      clip: { title: "Recorte web", description: "Una parte de la página en una ventana flotante, siempre al día." },
      autoPip: {
        title: "Imagen en imagen automática",
        description: "Cambia de pestaña y el vídeo sigue en una ventana pequeña.",
      },
      linkPreview: {
        title: "Vista previa de enlaces",
        description: "Mayús + clic para ver antes el enlace en una ventana pequeña.",
      },
      tabSwitcher: {
        title: "Selector de pestañas",
        description: "Salta entre tus pestañas recientes como entre apps.",
      },
      progress: {
        title: "Tarjetas de progreso",
        description: "Fija una serie en la nueva pestaña y la tarjeta recuerda el episodio.",
      },
      pinned: { title: "Pestañas fijadas a salvo", description: "Al reiniciar el navegador, tus pestañas fijadas vuelven." },
      arc: {
        title: "Si vienes de Arc",
        description: "Tus acciones de siempre tienen su equivalente aquí.",
      },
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
      "O Lumno é uma barra de comandos e uma nova aba de código aberto.\nUm só atalho, e chega de procurar aba por aba.",
    heroInstallLabel: "Instalar o Lumno, é grátis",
    heroInstallAria: {
      chrome: "Instalar o Lumno grátis pela Chrome Web Store",
      edge: "Instalar o Lumno grátis pelos Complementos do Microsoft Edge",
      firefox: "Instalar o Lumno grátis pelos Complementos do Firefox",
    },
    heroBrowserTooltipLabel: "Código aberto sob a licença GPL-3.0. Funciona na maioria dos navegadores Chromium.",
    firefoxCopy: {
      heroBrowserTooltipLabel: "Código aberto sob a licença GPL-3.0. Funciona na maioria dos navegadores Chromium e no Firefox.",
      browsersLabel: "Funciona no Chrome, no Edge, no Firefox e na maioria dos navegadores Chromium",
    },
    heroDemoAria: "Demonstração da barra de comandos do Lumno: pesquisa no navegador, em sites e comandos",

    commandBar: {
      eyebrow: "Barra de comandos",
      title: "Em qualquer página,\nsempre à mão.",
      tabsPart: { title: "Troque de aba com facilidade", lead: "Rápido, sem perder nada e fácil para quem vem do Arc" },
      search: {
        label: "Pesquisa unificada",
        title: "Não garimpe.\nÉ só pesquisar.",
        description: "Abas, favoritos e histórico em uma única pesquisa.",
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
      },
      siteSearch: {
        label: "Pesquisa em sites",
        title: "Pesquise sem passar\npela página inicial.",
        description: "Digite a abreviação, aperte Tab e pesquise em 46 sites.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "Pesquisar em GitHub",
        resultTitle: "Pesquisar \"lumno\" em GitHub",
        actionLabel: "Pesquisar",
        fallbackTitle: "Pesquisar \"lumno\"",
      },
      ai: {
        label: "Pergunte à IA",
        title: "Tem uma dúvida?\nPergunte à IA.",
        description: "Escolha a IA e aperte Enter para perguntar.",
        prompt: "Explique o emaranhamento quântico fácil",
        groupLabel: "Pesquisa com IA",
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
        resultTitle: "Perguntar ao Gemini \"Explique o emaranhamento quântico fácil\"",
        actionLabel: "Abrir o app da Web do Gemini",
      },
    },
    aiIntent: {
      title: "Selecione o texto.\nPergunte à IA.",
      description: "Aparece ao selecionar texto.\nA IA responde em segundo plano.",
    },
    newTab: {
      eyebrow: "Nova aba",
      title: "Um quadro em\ncada nova aba.",
      description:
        "Grandes pinturas ao fundo, com favoritos e sites sempre à mão.\nMinimalista ou completa, você escolhe.",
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
        title: "Uma paisagem nova todo dia",
        description: "Pinturas, paisagens e a foto do dia do Bing.",
        alt: "O painel de aparência do Lumno alternando entre os papéis de parede integrados",
      },
      dark: {
        label: "Modo escuro",
        title: "Anoitece, e a página escurece",
        description: "Segue o seu sistema, com um fundo noturno.",
        alt: "A nova aba do Lumno no modo escuro, com uma paisagem em nanquim sob a lua",
      },
      bookmarks: {
        label: "Favoritos",
        title: "Muitos favoritos, fáceis de achar",
        description: "Três layouts para escolher, mesmo com centenas.",
        alt: "Três layouts de favoritos na nova aba do Lumno: pastas, menus aninhados e barra superior",
        views: { folder: "Pastas", list: "Menus", top: "Barra superior" },
      },
      dock: {
        label: "Atalhos",
        title: "Seus sites favoritos, a um clique",
        description: "Logo abaixo da pesquisa, maiores ao passar o mouse.",
        alt: "Ícones de atalho que crescem sob o ponteiro",
      },
      clock: {
        label: "Relógio",
        title: "A hora, bem onde você olha",
        description: "Logo acima da pesquisa, com segundos se quiser.",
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
        title: "Uma pintura, sete estilos",
        lead: "Arraste para comparar o original com cada filtro",
      },
      toolsPart: {
        title: "Completa ou simples, como você quiser",
        lead: "O que você usa, sempre à mão, ou só a pesquisa",
        previous: "Anterior",
        next: "Próximo",
      },
    },
    pageTools: {
      eyebrow: "Na página",
      title: "Leia e assista\nsem interrupções.",
      description: "Cada recurso tem seu próprio botão. Fique só com o que você usa.",
    },
    utilities: {
      clip: { title: "Recorte da Web", description: "Uma parte da página numa janela flutuante, sempre atualizada." },
      autoPip: {
        title: "Picture-in-picture automático",
        description: "Troque de aba e o vídeo continua numa janela pequena.",
      },
      linkPreview: {
        title: "Prévia de links",
        description: "Shift + clique para ver o link antes, numa janela pequena.",
      },
      tabSwitcher: { title: "Alternador de abas", description: "Alterne entre as abas recentes como entre apps." },
      progress: {
        title: "Cartões de progresso",
        description: "Fixe uma série na nova aba, e o cartão lembra o episódio.",
      },
      pinned: { title: "Abas fixadas de volta", description: "Ao reiniciar o navegador, as abas fixadas voltam." },
      arc: {
        title: "Vindo do Arc",
        description: "As ações que você já conhece têm equivalente aqui.",
      },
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
      "Lumno — командная панель и новая вкладка с открытым кодом.\nОдно сочетание клавиш — и не нужно перебирать вкладки.",
    heroInstallLabel: "Установить Lumno — бесплатно",
    heroInstallAria: {
      chrome: "Бесплатно установить Lumno из интернет-магазина Chrome",
      edge: "Бесплатно установить Lumno из надстроек Microsoft Edge",
      firefox: "Бесплатно установить Lumno из дополнений Firefox",
    },
    heroBrowserTooltipLabel: "Открытый код под лицензией GPL-3.0. Работает в большинстве браузеров на Chromium.",
    firefoxCopy: {
      heroBrowserTooltipLabel: "Открытый код под лицензией GPL-3.0. Работает в большинстве браузеров на Chromium и в Firefox.",
      browsersLabel: "Работает в Chrome, Edge, Firefox и большинстве браузеров на Chromium",
    },
    heroDemoAria: "Демонстрация командной панели Lumno: поиск по браузеру, по сайтам и команды",

    commandBar: {
      eyebrow: "Командная панель",
      title: "Откроется на\nлюбой странице.",
      tabsPart: { title: "Легко переключайтесь между вкладками", lead: "Быстро, без потерь и привычно после Arc" },
      search: {
        label: "Единый поиск",
        title: "Не перебирайте.\nПросто ищите.",
        description: "Вкладки, закладки и история в одном поиске.",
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
      },
      siteSearch: {
        label: "Поиск по сайтам",
        title: "Поиск по сайту —\nминуя главную.",
        description: "Введите сокращение, нажмите Tab и ищите на 46 сайтах.",
        keyword: "gh",
        target: "GitHub",
        query: "lumno",
        tabHint: "Поиск: GitHub",
        resultTitle: "Искать на сайте GitHub: «lumno»",
        actionLabel: "Найти",
        fallbackTitle: "Искать «lumno»",
      },
      ai: {
        label: "Спросить ИИ",
        title: "Есть вопрос?\nСпросите ИИ.",
        description: "Выберите ИИ и нажмите Enter.",
        prompt: "Объясни квантовую запутанность просто",
        groupLabel: "Поиск с ИИ",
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
        resultTitle: "Спросить DeepSeek: «Объясни квантовую запутанность просто»",
        actionLabel: "Открыть веб-версию DeepSeek",
      },
    },
    aiIntent: {
      title: "Выделите текст.\nСпросите ИИ.",
      description: "Появляется при выделении.\nИИ отвечает в фоновой вкладке.",
    },
    newTab: {
      eyebrow: "Новая вкладка",
      title: "Картина в каждой\nновой вкладке.",
      description:
        "Живопись на фоне, закладки и любимые сайты под рукой.\nМинимализм или всё сразу — решать вам.",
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
        title: "Каждый день — новый вид",
        description: "Живопись, пейзажи и фото дня от Bing.",
        alt: "Панель оформления Lumno: переключение встроенных фонов",
      },
      dark: {
        label: "Тёмная тема",
        title: "Наступает ночь — темнеет и страница",
        description: "Следует за системой и подбирает ночной фон.",
        alt: "Новая вкладка Lumno в тёмной теме с лунным пейзажем тушью",
      },
      bookmarks: {
        label: "Закладки",
        title: "Закладок много, а найти легко",
        description: "Три раскладки на выбор, даже для сотен.",
        alt: "Три вида закладок в новой вкладке Lumno: папки, вложенные меню и верхняя панель",
        views: { folder: "Папки", list: "Меню", top: "Панель" },
      },
      dock: {
        label: "Ярлыки",
        title: "Любимые сайты в один клик",
        description: "Сразу под поиском, крупнее при наведении.",
        alt: "Значки ярлыков, увеличивающиеся под курсором",
      },
      clock: {
        label: "Часы",
        title: "Время — прямо перед глазами",
        description: "Прямо над поиском, секунды по желанию.",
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
        title: "Одна картина, семь стилей",
        lead: "Потяните, чтобы сравнить оригинал и фильтр",
      },
      toolsPart: {
        title: "Всё сразу или только нужное",
        lead: "Инструменты под рукой — или только строка поиска",
        previous: "Назад",
        next: "Вперёд",
      },
    },
    pageTools: {
      eyebrow: "На странице",
      title: "Читайте и смотрите,\nне отвлекаясь.",
      description: "Каждую функцию можно включить отдельно. Оставьте только нужное.",
    },
    utilities: {
      clip: { title: "Вырезка страницы", description: "Часть страницы в плавающем окне, которое обновляется само." },
      autoPip: {
        title: "Авто «картинка в картинке»",
        description: "Смените вкладку — видео продолжится в маленьком окне.",
      },
      linkPreview: {
        title: "Предпросмотр ссылок",
        description: "Shift + щелчок сначала открывает ссылку в небольшом окне.",
      },
      tabSwitcher: {
        title: "Переключатель вкладок",
        description: "Листайте недавние вкладки, как приложения.",
      },
      progress: {
        title: "Карточки прогресса",
        description: "Закрепите сериал на новой вкладке — карточка запомнит серию.",
      },
      pinned: { title: "Закреплённые вкладки", description: "После перезапуска они снова на месте." },
      arc: {
        title: "Переход с Arc",
        description: "У привычных действий здесь есть аналоги.",
      },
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
    heroBrowserTooltipLabel: content.firefoxCopy.heroBrowserTooltipLabel,
    openSource: {
      ...content.openSource,
      browsersLabel: content.firefoxCopy.browsersLabel,
      browserNames: content.openSource.browserNames.flatMap((name) => (name === "Edge" ? [name, "Firefox"] : [name])),
    },
    faqItems: content.faqItems.map((item) => (item.firefoxAnswer ? { ...item, answer: item.firefoxAnswer } : item)),
  };
}
