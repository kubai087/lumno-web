import type { GuideLocaleContent } from "../../lib/guides";

/** Simplified Chinese is the source text the other guide languages translate. */
const content: GuideLocaleContent = {
  ui: {
    navLabel: "帮助中心",
    navTitle: "Lumno 帮助中心",
    groups: {
      about: "了解 Lumno",
      quickstart: "快速上手",
      trust: "兼容性与安全",
    },
    sections: {
      setup: "安装与设置",
      "command-bar": "命令栏",
      "new-tab": "新标签页",
      more: "更多功能",
      scenarios: "按场景",
    },
    navToggle: "目录",
    updatedLabel: "{date}更新",
    tocLabel: "本页内容",
    faqTitle: "常见问题",
    previousLabel: "上一篇",
    nextLabel: "下一篇",
    homeCardLabel: "官网",
    homeCardTitle: "回到 Lumno 首页",
    zoomLabel: "查看大图",
    closeLabel: "关闭",
    copyLabel: "复制",
    copiedLabel: "已复制",
    privacyLabel: "隐私政策",
    searchPlaceholder: "搜索帮助",
    searchLabel: "搜索帮助中心",
    searchEmpty: "没有找到相关内容，欢迎与开发者联系",
    searchRecommended: "推荐阅读",
    searchFeedbackGroup: "加入反馈群",
    searchFeedbackIssue: "创建 Issue",
    searchFeedbackAuthor: "联系作者",
    stuckText: "仍未解决？欢迎加入用户群提问，作者也在群里。",
    stuckPrimary: "加入用户群",
    stuckSecondary: "提交 Issue",
  },
  pages: {
    "what-is-lumno": {
      pageTitle: "Lumno 是什么：开源的浏览器命令栏与新标签页扩展｜Lumno 帮助中心",
      pageDescription:
        "Lumno 是免费开源的浏览器扩展，按 ⌘⇧K 打开命令栏，搜索标签页、书签和历史记录，或向 AI 提问，并提供可自定义的新标签页。支持 Chrome、Edge、Dia 和 Firefox。",
      keywords: ["Lumno", "浏览器命令栏", "Chrome 命令栏插件", "聚焦搜索", "新标签页插件", "Arc 命令栏"],
      title: "Lumno 是什么",
      navTitle: "Lumno 是什么",
      faq: [
        {
          question: "Lumno 收费吗？",
          answer: "不收费。Lumno 基于 GPL-3.0 协议开源，所有功能免费使用，不需要注册账号。",
        },
        {
          question: "Lumno 支持哪些浏览器？",
          answer: "支持 Chrome、Edge、Dia、Brave、Arc、Vivaldi 等 Chromium 内核浏览器，以及 Firefox 和 Zen 等基于 Firefox 的浏览器，暂不支持 Safari。详见「浏览器兼容性」。",
        },
      ],
    },
    limitations: {
      pageTitle: "Lumno 做不到的事：功能边界与已知限制｜Lumno 帮助中心",
      pageDescription:
        "Lumno 是浏览器扩展，不是浏览器：在 chrome:// 等受限页面无法显示命令栏；暂不支持 Safari，Dia 中新标签页不可用。安装前可以先了解这些限制。",
      keywords: ["Lumno 限制", "Chrome 扩展受限页面", "Arc 侧边栏替代", "Dia 新标签页"],
      title: "Lumno 做不到的事",
      navTitle: "Lumno 做不到的事",
    },
    "use-cases": {
      pageTitle: "Lumno 使用场景：标签页太多、从 Arc 迁移、开发与写作｜Lumno 帮助中心",
      pageDescription:
        "Lumno 适合哪些人和场景：标签页开得很多、从 Arc 换到 Chrome 或 Dia、经常查文档和 GitHub 的开发者、需要找回资料的研究和写作者、常用 AI 的人，以及想要简洁新标签页的人。",
      keywords: ["Lumno 使用场景", "标签页太多怎么办", "Arc 迁移", "开发者浏览器插件", "AI 快捷提问"],
      title: "使用场景",
      navTitle: "使用场景",
    },
    faq: {
      pageTitle: "Lumno 常见问题：快捷键、受限页面、新标签页与数据同步｜Lumno 帮助中心",
      pageDescription:
        "Lumno 的常见问题：快捷键和修改方法、快捷键没有反应怎么办、图标风格、能否搭配其他新标签页扩展、支持哪些浏览器、抖音提示高危插件、设置如何同步，以及是否上传浏览数据。",
      keywords: ["Lumno 常见问题", "Lumno FAQ", "Chrome 扩展快捷键没反应", "新标签页插件冲突", "Lumno 收费吗"],
      title: "常见问题",
      navTitle: "常见问题",
    },
    install: {
      pageTitle: "安装 Lumno：Chrome、Edge 和 Firefox 的安装方法｜Lumno 帮助中心",
      pageDescription:
        "从 Chrome 应用商店、Microsoft Edge 加载项或 Firefox 附加组件安装 Lumno，Dia、Brave、Arc 和 Zen 也可以使用。安装后会打开欢迎页，按 ⌘⇧K 即可开始使用。",
      keywords: ["安装 Lumno", "Lumno Chrome 应用商店", "Lumno Edge 加载项", "Lumno Firefox 附加组件", "Chrome 扩展安装"],
      title: "安装 Lumno",
      navTitle: "安装 Lumno",
      faq: [
        {
          question: "需要注册账号吗？",
          answer: "不需要。Lumno 没有账号系统，安装后即可使用。",
        },
        {
          question: "如何卸载？",
          answer: "在 chrome://extensions（Edge 中为 edge://extensions）找到 Lumno，点击「移除」；Firefox 中在 about:addons 里移除。卸载会删除扩展保存在本机的设置和图片。",
        },
      ],
    },
    "keyboard-shortcuts": {
      pageTitle: "Lumno 快捷键大全：默认快捷键、修改方法和全部按键｜Lumno 帮助中心",
      pageDescription:
        "Lumno 默认用 ⌘⇧K（Windows 为 Ctrl+Shift+K）打开命令栏，⌥Q（Alt+Q）打开最近标签页切换器。介绍修改方法，附命令栏、新标签页、切换器和网页剪裁的全部按键。",
      keywords: ["Lumno 快捷键", "修改 Chrome 扩展快捷键", "chrome://extensions/shortcuts", "⌘T 命令栏", "后台打开标签页"],
      title: "快捷键",
      navTitle: "快捷键",
      faq: [
        {
          question: "快捷键没有反应怎么办？",
          answer:
            "先确认当前不是 chrome:// 设置页或扩展商店这类受限页面；再到 chrome://extensions/shortcuts 检查快捷键是否被其他扩展占用。在 Dia 中，请把范围改为「全局」。",
        },
      ],
    },
    sync: {
      pageTitle: "同步设置：用浏览器同步和 WebDAV 在多台电脑间同步 Lumno｜Lumno 帮助中心",
      pageDescription:
        "Lumno 的设置通过浏览器自带的同步功能同步；开启 WebDAV 后，图标、自定义壁纸、名句库和稍后再读列表也能同步。也可以导出包含图片的配置文件，附坚果云填写方法。",
      keywords: ["Lumno 同步", "WebDAV 同步", "坚果云 WebDAV", "Chrome 扩展同步设置", "新标签页同步"],
      title: "同步设置",
      navTitle: "同步设置",
      faq: [
        {
          question: "同步需要注册 Lumno 账号吗？",
          answer: "不需要。Lumno 没有账号和服务器，设置通过浏览器自带的同步传递；图标和壁纸可以通过你自己的 WebDAV 同步。",
        },
        {
          question: "Chrome 和 Firefox 之间能同步吗？",
          answer: "可以用 WebDAV。两个浏览器连接同一个 WebDAV 服务器和目录，即使在同一台电脑上同时打开也能同步。",
        },
      ],
    },
    "search-tabs-bookmarks-history": {
      pageTitle: "搜索已打开的标签页、书签和历史记录｜Lumno 帮助中心",
      pageDescription:
        "在任意网页按 ⌘⇧K（Windows 为 Ctrl+Shift+K）打开 Lumno，在同一个搜索框中搜索已打开的标签页、书签、历史记录和常用网站，支持拼音搜索，也可以只搜索已打开的标签页。",
      keywords: ["Chrome 标签页搜索", "书签搜索插件", "历史记录搜索", "搜索已打开标签页", "拼音搜索书签", "Chrome 聚焦搜索"],
      title: "搜索标签页、书签和历史记录",
      navTitle: "搜索标签页、书签和历史",
      faq: [
        {
          question: "Lumno 会上传我的浏览记录或书签吗？",
          answer:
            "不会。标签页、书签和历史记录都在浏览器本地搜索，Lumno 不收集这些数据。输入时，内容会发送到当前搜索引擎的搜索建议接口，用于显示搜索建议，和在浏览器地址栏输入时相同。",
        },
        {
          question: "搜索结果可以在新标签页中打开吗？",
          answer: "可以。在 Lumno 设置中可以选择在当前标签页、当前标签页的左侧或右侧，或标签栏末尾打开。",
        },
      ],
    },
    "site-search": {
      pageTitle: "站内搜索：输入简称按 Tab，在 GitHub、B 站、知乎中直接搜索｜Lumno 帮助中心",
      pageDescription:
        "Lumno 内置 53 个搜索入口：输入 gh、bb、zh 等简称后按 Tab 或空格，直接在 GitHub、Bilibili、知乎中搜索，或把问题发给 ChatGPT、DeepSeek。可预填常用搜索引擎，附简称列表。",
      keywords: ["Chrome 站内搜索", "Tab 键站内搜索", "浏览器搜索快捷方式", "快速搜索 GitHub", "DeepSeek 快捷提问", "自定义搜索引擎", "搜索源排序"],
      title: "站内搜索和 AI 提问",
      navTitle: "站内搜索和 AI 提问",
      faq: [
        {
          question: "支持哪些网站？",
          answer:
            "内置 53 个：12 个搜索引擎，16 个 AI 和 AI 搜索（如 ChatGPT、DeepSeek、Kimi、Perplexity），以及 GitHub、YouTube、Bilibili、知乎、小红书等 24 个网站，还有 Lumno 帮助中心。也可以添加自定义网站。",
        },
        {
          question: "站内搜索会经过 Lumno 的服务器吗？",
          answer: "不会。Lumno 没有自己的服务器，按回车后会直接打开目标网站的搜索地址。",
        },
      ],
    },
    "tab-switcher": {
      pageTitle: "最近标签页切换器：按 ⌥Q 在最近的标签页之间切换｜Lumno 帮助中心",
      pageDescription:
        "按 ⌥Q（Windows 为 Alt+Q）打开 Lumno 的最近标签页切换器，标签页按最近使用的顺序排列并显示页面预览。按住 ⌥ 连按 Q 选择，松开即切换，也可以在切换器中直接关闭标签页。",
      keywords: ["Chrome 标签页切换", "最近标签页", "Alt Tab 浏览器", "Arc Ctrl Tab"],
      title: "切换最近的标签页",
      navTitle: "切换最近的标签页",
    },
    "newtab-wallpaper": {
      pageTitle: "新标签页壁纸：名画、Bing 每日壁纸、本地图片和滤镜｜Lumno 帮助中心",
      pageDescription:
        "更换 Lumno 新标签页的壁纸：内置名画、随时间变化的动态壁纸、Bing 每日壁纸、精选摄影或本地图片，可调整遮罩和滤镜，为深浅模式分别设置，还可调整液态玻璃的着色。",
      keywords: ["新标签页壁纸", "动态壁纸", "Chrome 新标签页壁纸", "Bing 每日壁纸", "新标签页插件", "液态玻璃", "亚克力"],
      title: "更换壁纸",
      navTitle: "更换壁纸",
    },
    "newtab-bookmarks-shortcuts": {
      pageTitle: "新标签页的快捷方式和书签：添加、分组与三种书签布局｜Lumno 帮助中心",
      pageDescription:
        "在 Lumno 新标签页添加网站快捷方式、自定义图标、分组并排或合并成文件夹，为书签选择图标，用多层文件夹、多级列表或顶部书签栏查看书签，还可调整行数或隐藏书签。",
      keywords: ["新标签页快捷方式", "快捷方式分组", "书签图标", "新标签页书签", "Chrome 书签栏", "书签文件夹", "隐藏新标签页书签"],
      title: "快捷方式和书签",
      navTitle: "快捷方式和书签",
    },
    "newtab-frequent-sites": {
      pageTitle: "常访网站和追更卡片：置顶网站，自动记录看到哪一集｜Lumno 帮助中心",
      pageDescription:
        "Lumno 新标签页底部显示最常访问或最近访问的网站，最多可置顶 3 个；置顶剧集或连载小说后，卡片会自动更新到最新一集或一章。也可以调整行数或关闭。",
      keywords: ["新标签页常用网站", "追剧进度", "连载小说进度", "置顶网站", "关闭新标签页卡片"],
      title: "常访网站和追更卡片",
      navTitle: "常访网站和追更卡片",
    },
    "newtab-clock-zen": {
      pageTitle: "时钟、每日名句和 Zen 模式：让新标签页只留搜索框｜Lumno 帮助中心",
      pageDescription:
        "在 Lumno 新标签页显示时钟和每日名句，也可以导入自己的句库。输入 /zen 只保留搜索框；共享屏幕时输入 /present，隐藏书签和浏览记录。",
      keywords: ["新标签页时钟", "每日一句", "自定义名言", "极简新标签页", "Zen 模式", "演示模式"],
      title: "时钟、名句和 Zen 模式",
      navTitle: "时钟、名句和 Zen 模式",
    },
    "newtab-other-extensions": {
      pageTitle: "搭配 Momentum、WeTab 等新标签页扩展，只用 Lumno 命令栏｜Lumno 帮助中心",
      pageDescription:
        "继续使用 Momentum、WeTab 等新标签页扩展，同时使用 Lumno 的命令栏：让另一个扩展更晚启用即可。浏览器询问是否保留更改时请选择保留。",
      keywords: ["新标签页扩展冲突", "Chrome 新标签页被扩展接管", "只用 Lumno 命令栏", "Momentum", "WeTab", "Infinity 新标签页"],
      title: "搭配其他新标签页扩展",
      navTitle: "搭配其他新标签页扩展",
    },
    "read-later": {
      pageTitle: "稍后再读：把网页存进侧边栏，有空再看｜Lumno 帮助中心",
      pageDescription:
        "用 Lumno 的稍后再读，从右键菜单、工具栏弹窗或命令栏的 /later 存入网页，在浏览器侧边栏中按时间查看、批量打开和移除，最多 500 个页面，可通过 WebDAV 同步。",
      keywords: ["稍后再读", "稍后阅读插件", "浏览器侧边栏阅读列表", "Chrome 阅读清单", "网页收藏稍后看"],
      title: "稍后再读",
      navTitle: "稍后再读",
      faq: [
        {
          question: "打开过的页面会自动从列表中删除吗？",
          answer: "不会。打开过的页面只会标为已读，仍留在列表中，需要你点击「读完，移除」才会移除；误删时可以按 ⌘Z（Windows 为 Ctrl+Z）撤回。",
        },
        {
          question: "稍后再读列表会同步到其他电脑吗？",
          answer: "列表保存在本机，不通过浏览器同步。开启 WebDAV 同步后，各台设备上的列表会合并；导出配置时也会一并带上。",
        },
      ],
    },
    "selection-actions": {
      pageTitle: "划词快捷操作：选中文字，让 AI 解释、翻译或总结｜Lumno 帮助中心",
      pageDescription:
        "在网页上选中文字后，Lumno 会根据内容给出解答、翻译、解释、总结等 AI 操作，可选 ChatGPT、DeepSeek 等。是否显示由本机判断，不会每次划词都出现。",
      keywords: ["划词翻译", "划词 AI", "选中文字 AI 解释", "浏览器划词插件", "划词总结"],
      title: "划词快捷操作",
      navTitle: "划词快捷操作",
    },
    "auto-pip": {
      pageTitle: "视频自动画中画：切换标签页时视频自动小窗播放｜Lumno 帮助中心",
      pageDescription:
        "看视频时切换到其他标签页，视频会自动进入画中画小窗继续播放，切回来时自动收起。介绍触发条件、不会触发的网站、没有反应时的设置方法和开关位置。",
      keywords: ["自动画中画", "Chrome 画中画插件", "切换标签页视频小窗", "Arc 自动画中画", "视频悬浮窗"],
      title: "视频自动画中画",
      navTitle: "视频自动画中画",
    },
    "link-preview": {
      pageTitle: "网页预览：按住 Shift 点击链接，在小窗中预览网页｜Lumno 帮助中心",
      pageDescription:
        "按住 Shift 点击链接，网页会在当前页面上方的小窗中打开，看完关闭即可回到原位，也可以移到新标签页或分屏。介绍操作方法、小窗中的按钮、无法预览的情况和开关位置。",
      keywords: ["网页预览", "链接预览", "Shift 点击链接", "Chrome 链接预览插件", "不打开新标签页查看链接", "Arc Peek"],
      title: "网页预览",
      navTitle: "网页预览",
    },
    "web-clip": {
      pageTitle: "网页剪裁：把网页的一部分放进悬浮窗口对照查看｜Lumno 帮助中心",
      pageDescription:
        "在命令栏输入 /clip，选中网页中的表格、代码或图表，即可在悬浮窗口中单独查看，切换标签页时也一直显示。介绍如何开启、选取内容、操作窗口和使用限制。",
      keywords: ["网页剪裁", "网页悬浮窗", "Document Picture-in-Picture", "网页局部画中画", "Chrome 网页内容悬浮"],
      title: "网页剪裁",
      navTitle: "网页剪裁",
    },
    "arc-command-bar": {
      pageTitle: "Arc 停用后怎么迁移：导出数据、选浏览器与快捷键对照｜Lumno 帮助中心",
      pageDescription:
        "Arc 已于 2026 年 12 月 22 日停用。了解停用后如何导出数据或导入 Dia，以及如何用 Lumno 在 Chrome、Dia、Edge 中继续使用类似 Arc 的命令栏，附快捷键对照表。",
      keywords: ["Arc 停用", "Arc 关闭", "Arc 浏览器替代", "Arc 导出数据", "Arc 迁移 Chrome", "Arc 命令栏替代", "Arc 快捷键"],
      title: "从 Arc 迁移",
      navTitle: "从 Arc 迁移",
      faq: [
        {
          question: "现在还能打开 Arc 吗？",
          answer: "不能正常使用了。Mac 和 Windows 版 Arc 已于 2026 年 12 月 22 日停用，也不能再登录。如果电脑上还装着 Arc，仍可以把数据导入 Dia，或打开 Arc 导出链接列表。",
        },
        {
          question: "在 Arc 里装的 Lumno，设置能迁移到新浏览器吗？",
          answer: "如果之前导出过配置，在新浏览器安装 Lumno 后导入即可；如果开启过 WebDAV 同步，连接同一个服务器就能取回。Arc 停用后，无法再从 Arc 里导出 Lumno 的设置。",
        },
        {
          question: "Lumno 和 Arc 是什么关系？",
          answer: "Lumno 是独立的开源项目，交互参考了 Arc，与 Arc 和 The Browser Company 没有关系。",
        },
      ],
    },
    "browser-compatibility": {
      pageTitle: "浏览器兼容性：Chrome、Edge、Dia、Brave、Firefox 与 Safari｜Lumno 帮助中心",
      pageDescription:
        "Lumno 在 Chrome、Edge、Brave、Arc 等 Chromium 浏览器中可以使用全部功能；Dia 中新标签页不可用；Firefox 版有若干限制；暂不支持 Safari 和手机浏览器。",
      keywords: ["Lumno 兼容性", "Dia 插件", "Edge 扩展", "Firefox 版", "Chromium 浏览器扩展"],
      title: "浏览器兼容性",
      navTitle: "浏览器兼容性",
    },
    "security-open-source": {
      pageTitle: "安全与开源：GPL-3.0 源码、权限和 Manifest V3｜Lumno 帮助中心",
      pageDescription:
        "Lumno 基于 GPL-3.0 协议开源，源码在 GitHub 公开；采用 Manifest V3，不运行远程代码。没有存放用户数据的服务器，只申请必要的浏览器权限。",
      keywords: ["Lumno 开源", "Lumno 安全", "Chrome 扩展权限", "Manifest V3"],
      title: "安全与开源",
      navTitle: "安全与开源",
    },
    "ratings-reviews": {
      pageTitle: "评分与评测：Chrome 应用商店评分和少数派报道｜Lumno 帮助中心",
      pageDescription:
        "查看用户对 Lumno 的评价：Chrome 应用商店的评分与评价、Firefox 附加组件的评价页，以及少数派对 Lumno 的介绍文章和浏览器扩展合集推荐。",
      keywords: ["Lumno 评价", "Lumno 评分", "少数派 Lumno", "Chrome 命令栏插件推荐"],
      title: "评分与评测",
      navTitle: "评分与评测",
    },
  },
};

export default content;
