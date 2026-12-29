import type { GuideLocaleContent } from "../../lib/guides";

/** 繁體中文說明中心：用台灣慣用語寫，不是簡體的逐字轉換。 */
const content: GuideLocaleContent = {
  ui: {
    navLabel: "說明中心",
    navTitle: "Lumno 說明中心",
    groups: {
      about: "認識 Lumno",
      quickstart: "快速上手",
      trust: "相容性與安全",
    },
    sections: {
      setup: "安裝與設定",
      "command-bar": "命令列",
      "new-tab": "新分頁",
      more: "更多功能",
      scenarios: "依情境",
    },
    navToggle: "目錄",
    updatedLabel: "{date}更新",
    tocLabel: "本頁內容",
    faqTitle: "常見問題",
    previousLabel: "上一篇",
    nextLabel: "下一篇",
    homeCardLabel: "官網",
    homeCardTitle: "回到 Lumno 首頁",
    zoomLabel: "查看大圖",
    closeLabel: "關閉",
    copyLabel: "複製",
    copiedLabel: "已複製",
    privacyLabel: "隱私權政策",
    searchPlaceholder: "搜尋說明",
    searchLabel: "搜尋說明中心",
    searchEmpty: "沒有找到相關內容，歡迎與開發者聯繫",
    searchRecommended: "推薦閱讀",
    searchFeedbackGroup: "加入回饋群",
    searchFeedbackIssue: "建立 Issue",
    searchFeedbackAuthor: "聯絡作者",
    stuckText: "仍未解決？歡迎加入使用者群組提問，作者也在群組裡。",
    stuckPrimary: "加入使用者群組",
    stuckSecondary: "提交 Issue",
  },
  pages: {
    "what-is-lumno": {
      pageTitle: "Lumno 是什麼：開源的瀏覽器命令列與新分頁擴充功能｜Lumno 說明中心",
      pageDescription:
        "Lumno 是免費開源的瀏覽器擴充功能，按 ⌘⇧K 叫出命令列，搜尋分頁、書籤和瀏覽紀錄，或問 AI，還有可自訂的新分頁。支援 Chrome、Edge、Dia 和 Firefox。",
      keywords: ["Lumno", "瀏覽器命令列", "Chrome 命令列擴充功能", "聚焦搜尋", "新分頁擴充功能", "Arc 命令列"],
      title: "Lumno 是什麼",
      navTitle: "Lumno 是什麼",
      faq: [
        { question: "Lumno 要付費嗎？", answer: "不需要。Lumno 以 GPL-3.0 授權開源，所有功能免費使用，也不需要註冊帳號。" },
        {
          question: "Lumno 支援哪些瀏覽器？",
          answer: "支援 Chrome、Edge、Dia、Brave、Arc、Vivaldi 等 Chromium 核心的瀏覽器，以及 Firefox 和 Zen 等以 Firefox 為基礎的瀏覽器，暫不支援 Safari。詳見「瀏覽器相容性」。",
        },
      ],
    },
    limitations: {
      pageTitle: "Lumno 做不到的事：功能邊界與已知限制｜Lumno 說明中心",
      pageDescription:
        "Lumno 是擴充功能，不是瀏覽器：在 chrome:// 等受限頁面無法叫出命令列；暫不支援 Safari，Dia 中無法使用新分頁。安裝前可以先了解這些限制。",
      keywords: ["Lumno 限制", "Chrome 擴充功能受限頁面", "Arc 側邊欄替代", "Dia 新分頁"],
      title: "Lumno 做不到的事",
      navTitle: "Lumno 做不到的事",
    },
    "use-cases": {
      pageTitle: "Lumno 適合誰：分頁太多、從 Arc 搬家、開發與寫作｜Lumno 說明中心",
      pageDescription:
        "Lumno 適用的情境：分頁開了幾十個、從 Arc 換到 Chrome 或 Dia、常查文件和 GitHub 的開發者、需要找回資料的研究和寫作、習慣問 AI，以及想要簡潔新分頁的人。",
      keywords: ["Lumno 使用情境", "分頁太多", "Arc 替代", "開發者瀏覽器擴充功能", "快速問 AI"],
      title: "使用情境",
      navTitle: "使用情境",
    },
    faq: {
      pageTitle: "Lumno 常見問題：快速鍵、受限頁面、新分頁與資料同步｜Lumno 說明中心",
      pageDescription:
        "Lumno 的常見問題：預設快速鍵和修改方式、快速鍵沒有反應怎麼辦、能否搭配其他新分頁擴充功能、支援哪些瀏覽器、Firefox 版有什麼不同、設定如何同步，以及是否上傳瀏覽資料。",
      keywords: ["Lumno 常見問題", "Lumno FAQ", "Chrome 擴充功能快速鍵沒反應", "新分頁擴充功能衝突", "Lumno 免費嗎"],
      title: "常見問題",
      navTitle: "常見問題",
    },
    install: {
      pageTitle: "安裝 Lumno：Chrome、Edge 和 Firefox 的安裝方法｜Lumno 說明中心",
      pageDescription:
        "從 Chrome 線上應用程式商店、Microsoft Edge 附加元件或 Firefox 附加元件安裝 Lumno，Dia、Brave、Arc 和 Zen 也能使用。安裝後按 ⌘⇧K 即可開始使用。",
      keywords: ["安裝 Lumno", "Lumno Chrome 線上應用程式商店", "Lumno Edge 附加元件", "Lumno Firefox 附加元件", "安裝 Chrome 擴充功能"],
      title: "安裝 Lumno",
      navTitle: "安裝 Lumno",
      faq: [
        { question: "需要註冊帳號嗎？", answer: "不需要。Lumno 沒有帳號系統，安裝後即可使用。" },
        {
          question: "要怎麼移除？",
          answer: "在 chrome://extensions（Edge 為 edge://extensions）找到 Lumno，按「移除」；Firefox 則在 about:addons 中移除。移除後，擴充功能存在這台電腦上的設定和圖片也會一併刪除。",
        },
      ],
    },
    "keyboard-shortcuts": {
      pageTitle: "Lumno 快速鍵大全：預設快速鍵、修改方式與所有按鍵｜Lumno 說明中心",
      pageDescription:
        "Lumno 預設用 ⌘⇧K（Windows 為 Ctrl+Shift+K）叫出命令列，⌥Q（Alt+Q）開啟最近分頁切換器。說明修改方法，附命令列、新分頁、切換器和網頁剪裁的所有按鍵。",
      keywords: ["Lumno 快速鍵", "修改 Chrome 擴充功能快速鍵", "chrome://extensions/shortcuts", "⌘T 命令列", "在背景開啟分頁"],
      title: "快速鍵",
      navTitle: "快速鍵",
      faq: [
        {
          question: "按下快速鍵沒有反應怎麼辦？",
          answer:
            "先確認目前不是 chrome:// 設定頁或擴充功能商店這類受限頁面，再到 chrome://extensions/shortcuts 檢查是否被其他擴充功能佔用。在 Dia 中，請把範圍改成「全域」。",
        },
      ],
    },
    sync: {
      pageTitle: "同步設定：用瀏覽器同步和 WebDAV 在多台電腦間同步 Lumno｜Lumno 說明中心",
      pageDescription:
        "Lumno 的設定透過瀏覽器內建的同步功能同步；開啟 WebDAV 同步後，上傳的捷徑圖示、自訂桌布和匯入的名句庫也能同步，支援堅果雲、NAS 和自架伺服器。附堅果雲的填寫方式。",
      keywords: ["Lumno 同步", "WebDAV 同步", "堅果雲 WebDAV", "Chrome 擴充功能同步設定", "新分頁同步"],
      title: "同步設定",
      navTitle: "同步設定",
      faq: [
        { question: "同步需要註冊 Lumno 帳號嗎？", answer: "不需要。Lumno 沒有帳號和伺服器，設定透過瀏覽器內建的同步傳遞；圖示和桌布可以透過你自己的 WebDAV 同步。" },
        { question: "Chrome 和 Firefox 之間能同步嗎？", answer: "可以，請使用 WebDAV。兩個瀏覽器連線到同一個 WebDAV 伺服器和目錄，即使在同一台電腦上同時開啟也能同步。" },
      ],
    },
    "search-tabs-bookmarks-history": {
      pageTitle: "搜尋已開啟的分頁、書籤和瀏覽紀錄｜Lumno 說明中心",
      pageDescription:
        "在任何網頁按 ⌘⇧K（Windows 為 Ctrl+Shift+K）叫出 Lumno，在同一個搜尋框裡找到已開啟的分頁、書籤、瀏覽紀錄和常用網站，也可以只搜尋已開啟的分頁。",
      keywords: ["Chrome 分頁搜尋", "書籤搜尋擴充功能", "瀏覽紀錄搜尋", "搜尋已開啟分頁", "Chrome 聚焦搜尋"],
      title: "搜尋分頁、書籤和瀏覽紀錄",
      navTitle: "搜尋分頁、書籤和瀏覽紀錄",
      faq: [
        {
          question: "Lumno 會上傳我的瀏覽紀錄或書籤嗎？",
          answer:
            "不會。分頁、書籤和瀏覽紀錄都在瀏覽器本機搜尋，Lumno 不收集這些資料。輸入時，內容會傳送到目前搜尋引擎的建議服務來顯示搜尋建議，和在網址列輸入時一樣。",
        },
        { question: "搜尋結果可以在新分頁開啟嗎？", answer: "可以。在 Lumno 設定中可以選擇在目前分頁、目前分頁的左側或右側，或分頁列最後開啟。" },
      ],
    },
    "site-search": {
      pageTitle: "站內搜尋：輸入簡稱按 Tab，直接搜尋 GitHub、YouTube｜Lumno 說明中心",
      pageDescription:
        "Lumno 內建 53 個搜尋入口：輸入 gh、yt、zw 等簡稱後按 Tab，就能直接在 GitHub、YouTube、維基百科中搜尋，也能把問題直接送給 ChatGPT、Gemini、DeepSeek。附簡稱列表。",
      keywords: ["Chrome 站內搜尋", "Tab 鍵站內搜尋", "瀏覽器搜尋捷徑", "快速搜尋 GitHub", "快速問 ChatGPT", "自訂搜尋引擎"],
      title: "站內搜尋和問 AI",
      navTitle: "站內搜尋和問 AI",
      faq: [
        {
          question: "支援哪些網站？",
          answer: "內建 53 個：12 個搜尋引擎、16 個 AI 和 AI 搜尋（例如 ChatGPT、Gemini、DeepSeek、Perplexity），以及 GitHub、YouTube、維基百科等 24 個網站，還有 Lumno 說明中心。也可以加入自訂網站。",
        },
        { question: "站內搜尋會經過 Lumno 的伺服器嗎？", answer: "不會。Lumno 沒有自己的伺服器，按 Enter 後會直接開啟目標網站的搜尋網址。" },
      ],
    },
    "tab-switcher": {
      pageTitle: "最近分頁切換器：按 ⌥Q 在最近的分頁之間切換｜Lumno 說明中心",
      pageDescription:
        "按 ⌥Q（Windows 為 Alt+Q）開啟 Lumno 的最近分頁切換器，分頁依最近使用的順序排列並顯示預覽。按住 ⌥ 連按 Q 選擇，放開即可切換，也可以在切換器中直接關閉分頁。",
      keywords: ["Chrome 分頁切換", "最近分頁", "瀏覽器 Alt Tab", "Arc Ctrl Tab"],
      title: "切換最近的分頁",
      navTitle: "切換最近的分頁",
    },
    "newtab-wallpaper": {
      pageTitle: "新分頁桌布：內建名畫、Bing 每日桌布、本機圖片和濾鏡｜Lumno 說明中心",
      pageDescription:
        "更換 Lumno 新分頁的桌布：內建名畫與插畫、Bing 每日桌布、精選攝影或本機圖片，可調整遮罩和濾鏡，深色、淺色模式分開設定，還有玻璃材質可選。",
      keywords: ["新分頁桌布", "Chrome 新分頁背景", "Bing 每日桌布", "新分頁擴充功能", "液態玻璃", "壓克力"],
      title: "更換桌布",
      navTitle: "更換桌布",
    },
    "newtab-bookmarks-shortcuts": {
      pageTitle: "新分頁的捷徑和書籤：新增網站、分組與三種書籤版面｜Lumno 說明中心",
      pageDescription: "在 Lumno 新分頁加入網站捷徑、自訂圖示、分成群組並合併成資料夾，以多層資料夾、多層級列表或頂端書籤列瀏覽書籤，也可以調整行數或隱藏書籤。",
      keywords: ["新分頁捷徑", "捷徑群組", "新分頁書籤", "Chrome 書籤列", "書籤資料夾", "隱藏新分頁書籤"],
      title: "捷徑和書籤",
      navTitle: "捷徑和書籤",
    },
    "newtab-frequent-sites": {
      pageTitle: "常用網站和追劇卡片：釘選網站，自動記錄看到哪一集｜Lumno 說明中心",
      pageDescription:
        "Lumno 新分頁底端顯示最常或最近瀏覽的網站，最多可以釘選 3 張卡片；釘選劇集或連載小說後，卡片會自動更新到最新一集或一章。卡片可以顯示 1 至 2 行，也可以關閉。",
      keywords: ["新分頁常用網站", "追劇進度", "連載小說進度", "釘選網站", "關閉新分頁卡片"],
      title: "常用網站和追劇卡片",
      navTitle: "常用網站和追劇卡片",
    },
    "newtab-clock-zen": {
      pageTitle: "時鐘、每日名句和 Zen 模式：讓新分頁只留搜尋框｜Lumno 說明中心",
      pageDescription: "在 Lumno 新分頁顯示時鐘和每日名句，也可以匯入自己的句庫。輸入 /zen 只留下搜尋框；分享螢幕時輸入 /present，隱藏書籤和瀏覽紀錄。",
      keywords: ["新分頁時鐘", "每日一句", "自訂名言", "極簡新分頁", "Zen 模式", "簡報模式"],
      title: "時鐘、名句和 Zen 模式",
      navTitle: "時鐘、名句和 Zen 模式",
    },
    "newtab-other-extensions": {
      pageTitle: "搭配其他新分頁擴充功能：保留 Momentum 等起始頁，只用 Lumno 命令列｜Lumno 說明中心",
      pageDescription:
        "想繼續使用其他新分頁擴充功能，同時使用 Lumno 的命令列：讓另一個擴充功能更晚啟用即可接管新分頁。瀏覽器詢問是否保留變更時請選擇保留，選擇還原會停用整個擴充功能。",
      keywords: ["新分頁擴充功能衝突", "Chrome 新分頁被擴充功能接管", "只用 Lumno 命令列", "Momentum", "Infinity 新分頁"],
      title: "搭配其他新分頁擴充功能",
      navTitle: "搭配其他新分頁擴充功能",
    },
    "read-later": {
      pageTitle: "稍後再讀：把網頁存進側邊欄，有空再看｜Lumno 說明中心",
      pageDescription:
        "用 Lumno 的稍後再讀，從右鍵選單、工具列彈出視窗或命令列的 /later 存入網頁，在瀏覽器側邊欄中依時間查看、一次開啟和移除，最多 500 個頁面，可透過 WebDAV 同步。",
      keywords: ["稍後再讀", "稍後閱讀擴充功能", "瀏覽器側邊欄閱讀清單", "Chrome 閱讀清單", "網頁收藏稍後看"],
      title: "稍後再讀",
      navTitle: "稍後再讀",
      faq: [
        {
          question: "開啟過的頁面會自動從列表中刪除嗎？",
          answer: "不會。開啟過的頁面只會標為已讀，仍留在列表中，需要你按一下「讀完，移除」才會移除；誤刪時可以按 ⌘Z（Windows 為 Ctrl+Z）復原。",
        },
        {
          question: "稍後再讀列表會同步到其他電腦嗎？",
          answer: "列表儲存在本機，不會透過瀏覽器同步。開啟 WebDAV 同步後，各台裝置上的列表會合併；匯出設定時也會一併帶上。",
        },
      ],
    },
    "selection-actions": {
      pageTitle: "選字快捷操作：選取文字，讓 AI 解釋、翻譯或摘要｜Lumno 說明中心",
      pageDescription:
        "在網頁上選取文字後，Lumno 會依照內容提供解答、翻譯、解釋、總結等 AI 操作，可選 ChatGPT、DeepSeek 等。是否顯示由本機判斷，不會每次選字都出現。",
      keywords: ["選字翻譯", "選字 AI", "選取文字 AI 解釋", "瀏覽器選字擴充功能", "選字摘要"],
      title: "選字快捷操作",
      navTitle: "選字快捷操作",
    },
    "auto-pip": {
      pageTitle: "影片自動子母畫面：切換分頁時影片自動以小視窗播放｜Lumno 說明中心",
      pageDescription:
        "看影片時切換到其他分頁，影片會自動進入子母畫面小視窗繼續播放，切回來時自動收起。說明觸發條件、不會觸發的網站、沒有反應時的設定方法和開關位置。",
      keywords: ["自動子母畫面", "Chrome 子母畫面擴充功能", "切換分頁影片小視窗", "Arc 自動子母畫面", "影片浮動視窗"],
      title: "影片自動子母畫面",
      navTitle: "影片自動子母畫面",
    },
    "link-preview": {
      pageTitle: "網頁預覽：按住 Shift 點擊連結，在小視窗中預覽網頁｜Lumno 說明中心",
      pageDescription:
        "按住 Shift 點擊連結，網頁會在目前頁面上方的小視窗中開啟，看完關閉就能回到原處，也可以移到新分頁或分割畫面。說明操作方式、小視窗中的按鈕、無法預覽的情況和開關位置。",
      keywords: ["網頁預覽", "連結預覽", "Shift 點擊連結", "Chrome 連結預覽 擴充功能", "不開新分頁看連結", "Arc Peek"],
      title: "網頁預覽",
      navTitle: "網頁預覽",
    },
    "web-clip": {
      pageTitle: "網頁剪裁：把網頁的一部分放進浮動視窗對照查看｜Lumno 說明中心",
      pageDescription:
        "網頁剪裁可以把表格、程式碼或圖表等網頁內容放進浮動視窗，切換分頁時也一直顯示。說明如何開啟、輸入 /clip 選取內容、使用浮動視窗，以及有哪些限制。",
      keywords: ["網頁剪裁", "文件子母畫面", "網頁 浮動視窗", "Chrome 擴充功能 子母畫面", "網頁 對照查看"],
      title: "網頁剪裁",
      navTitle: "網頁剪裁",
    },
    "arc-command-bar": {
      pageTitle: "Arc 停止服務後怎麼搬家：匯出資料、選瀏覽器與快速鍵對照｜Lumno 說明中心",
      pageDescription:
        "Arc 已於 2026 年 12 月 22 日停止服務。了解如何匯出資料或匯入 Dia，以及如何用 Lumno 在 Chrome、Dia、Edge 中繼續使用 Arc 式命令列，附快速鍵對照表。",
      keywords: ["Arc 停止服務", "Arc 關閉", "Arc 瀏覽器替代", "Arc 匯出資料", "Arc 搬到 Chrome", "Arc 命令列替代", "Arc 快速鍵"],
      title: "從 Arc 搬家",
      navTitle: "從 Arc 搬家",
      faq: [
        {
          question: "現在還能開啟 Arc 嗎？",
          answer: "無法正常使用了。Mac 和 Windows 版 Arc 已於 2026 年 12 月 22 日停止服務，也無法再登入。如果電腦上還裝著 Arc，仍可以把資料匯入 Dia，或開啟 Arc 匯出連結清單。",
        },
        {
          question: "在 Arc 裡裝的 Lumno，設定能遷移到新瀏覽器嗎？",
          answer: "如果之前匯出過設定，在新瀏覽器安裝 Lumno 後匯入即可；如果開啟過 WebDAV 同步，連接同一個伺服器就能取回。Arc 停止服務後，無法再從 Arc 裡匯出 Lumno 的設定。",
        },
        {
          question: "Lumno 和 Arc 有什麼關係？",
          answer: "Lumno 是獨立的開源專案，互動參考了 Arc，和 Arc、The Browser Company 沒有關係。",
        },
      ],
    },
    "browser-compatibility": {
      pageTitle: "瀏覽器相容性：Chrome、Edge、Dia、Brave、Firefox 與 Safari｜Lumno 說明中心",
      pageDescription:
        "Lumno 在 Chrome、Edge、Brave、Arc 等 Chromium 瀏覽器中可以使用全部功能；Dia 無法使用新分頁；Firefox 版有部分限制；暫不支援 Safari 和手機瀏覽器。",
      keywords: ["Lumno 相容性", "Dia 擴充功能", "Edge 擴充功能", "Firefox 版", "Chromium 擴充功能"],
      title: "瀏覽器相容性",
      navTitle: "瀏覽器相容性",
    },
    "security-open-source": {
      pageTitle: "安全與開源：GPL-3.0 原始碼、權限與 Manifest V3｜Lumno 說明中心",
      pageDescription: "Lumno 以 GPL-3.0 授權開源，原始碼公開在 GitHub；採用 Manifest V3，不執行遠端程式碼。沒有存放使用者資料的伺服器，只申請必要的瀏覽器權限。",
      keywords: ["Lumno 開源", "Lumno 安全", "Chrome 擴充功能權限", "Manifest V3"],
      title: "安全與開源",
      navTitle: "安全與開源",
    },
    "ratings-reviews": {
      pageTitle: "評分與評測：Chrome 線上應用程式商店評分和少數派報導｜Lumno 說明中心",
      pageDescription: "查看使用者對 Lumno 的評價：Chrome 線上應用程式商店的評分與評論、Firefox 附加元件的評論頁，以及少數派對 Lumno 的介紹文章和瀏覽器擴充功能合集推薦。",
      keywords: ["Lumno 評價", "Lumno 評分", "少數派 Lumno", "Chrome 命令列擴充功能推薦"],
      title: "評分與評測",
      navTitle: "評分與評測",
    },
  },
};

export default content;
