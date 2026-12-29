import type { GuideLocaleContent } from "../../lib/guides";

/** 日本語ヘルプセンター：直訳ではなく、日本語の製品ページらしい言葉で。 */
const content: GuideLocaleContent = {
  ui: {
    navLabel: "ヘルプセンター",
    navTitle: "Lumno ヘルプセンター",
    groups: {
      about: "Lumno について",
      quickstart: "はじめかた",
      trust: "互換性と安全性",
    },
    sections: {
      setup: "インストールと設定",
      "command-bar": "コマンドバー",
      "new-tab": "新しいタブ",
      more: "そのほかの機能",
      scenarios: "シーン別",
    },
    navToggle: "目次",
    updatedLabel: "{date}更新",
    tocLabel: "このページの内容",
    faqTitle: "よくある質問",
    previousLabel: "前へ",
    nextLabel: "次へ",
    homeCardLabel: "公式サイト",
    homeCardTitle: "Lumno のトップページへ",
    zoomLabel: "拡大表示",
    closeLabel: "閉じる",
    copyLabel: "コピー",
    copiedLabel: "コピーしました",
    privacyLabel: "プライバシーポリシー",
    searchPlaceholder: "ヘルプを検索",
    searchLabel: "ヘルプセンターを検索",
    searchEmpty: "見つかりませんでした。お気軽に開発者までご連絡ください。",
    searchRecommended: "おすすめの記事",
    searchFeedbackGroup: "WeChat グループに参加",
    searchFeedbackIssue: "Issue を作成",
    searchFeedbackAuthor: "作者に連絡",
    stuckText: "解決しない場合は、GitHub で質問するか、X でお問い合わせください。",
    stuckPrimary: "GitHub で質問する",
    stuckSecondary: "X で連絡する",
  },
  pages: {
    "what-is-lumno": {
      pageTitle: "Lumno とは：オープンソースのブラウザコマンドバーと新しいタブ｜Lumno ヘルプ",
      pageDescription:
        "Lumno は無料・オープンソースのブラウザ拡張機能です。⌘⇧K でタブ・ブックマーク・履歴を検索し、AI にも質問できます。Chrome、Edge、Dia、Firefox に対応。",
      keywords: ["Lumno", "ブラウザ コマンドバー", "Chrome コマンドパレット 拡張機能", "タブ検索", "新しいタブ 拡張機能", "Arc コマンドバー"],
      title: "Lumno とは",
      navTitle: "Lumno とは",
      faq: [
        { question: "Lumno は無料ですか？", answer: "はい。GPL-3.0 のオープンソースで、すべての機能を無料で使えます。アカウント登録も不要です。" },
        {
          question: "どのブラウザで使用できますか？",
          answer: "Chrome、Edge、Dia、Brave、Arc、Vivaldi など Chromium 系のブラウザと、Firefox や Zen などの Firefox 系ブラウザです。Safari には対応していません。詳しくは「ブラウザ互換性」を参照してください。",
        },
      ],
    },
    limitations: {
      pageTitle: "Lumno にできないこと：機能の範囲と既知の制限｜Lumno ヘルプ",
      pageDescription:
        "Lumno はブラウザではなく拡張機能です。chrome:// などの制限ページではコマンドバーを開けません。Safari には非対応で、Dia では新しいタブを使えません。",
      keywords: ["Lumno 制限", "Chrome 拡張機能 制限ページ", "Arc サイドバー 代わり", "Dia 新しいタブ"],
      title: "Lumno にできないこと",
      navTitle: "Lumno にできないこと",
    },
    "use-cases": {
      pageTitle: "Lumno が役立つ場面：多すぎるタブ、Arc からの移行、開発｜Lumno ヘルプ",
      pageDescription:
        "タブを何十個も開いている、Arc から乗り換えた、ドキュメントと GitHub を行き来する、AI にすぐ聞きたい。Lumno が役立つ場面と使い方を紹介します。",
      keywords: ["Lumno 使い方", "タブが多すぎる", "Arc 代わり", "開発者 拡張機能", "AI にすぐ質問"],
      title: "活用シーン",
      navTitle: "活用シーン",
    },
    faq: {
      pageTitle: "Lumno のよくある質問：ショートカット、新しいタブ、同期｜Lumno ヘルプ",
      pageDescription:
        "Lumno のよくある質問。ショートカットの変更方法と反応しない場合の対処、ほかの新しいタブ拡張機能との併用、対応ブラウザ、同期、閲覧データの扱いを説明します。",
      keywords: ["Lumno よくある質問", "Lumno FAQ", "Chrome 拡張機能 ショートカット 反応しない", "新しいタブ 拡張機能 競合", "Lumno 無料"],
      title: "よくある質問",
      navTitle: "よくある質問",
    },
    install: {
      pageTitle: "Lumno のインストール方法：Chrome、Edge、Firefox｜Lumno ヘルプ",
      pageDescription:
        "Lumno を Chrome ウェブストア、Microsoft Edge アドオン、Firefox アドオンからインストールする方法。Dia、Brave、Arc、Zen でも使えます。⌘⇧K ですぐに始められます。",
      keywords: ["Lumno インストール", "Lumno Chrome ウェブストア", "Lumno Edge アドオン", "Lumno Firefox アドオン", "Chrome 拡張機能 インストール"],
      title: "Lumno をインストールする",
      navTitle: "インストール",
      faq: [
        { question: "アカウントは必要ですか？", answer: "いいえ。Lumno にはアカウントの仕組みがありません。インストール後すぐに使用できます。" },
        {
          question: "アンインストールするにはどうすればよいですか？",
          answer: "chrome://extensions（Edge では edge://extensions）で Lumno の「削除」をクリックします。Firefox では about:addons から削除します。この端末に保存された設定や画像も削除されます。",
        },
      ],
    },
    "keyboard-shortcuts": {
      pageTitle: "Lumno のキーボードショートカット一覧と変更方法｜Lumno ヘルプ",
      pageDescription:
        "Lumno は ⌘⇧K（Windows は Ctrl+Shift+K）でコマンドバー、⌥Q（Alt+Q）で最近のタブ切り替えを開きます。変更方法とすべてのキーをまとめました。",
      keywords: ["Lumno ショートカット", "Chrome 拡張機能 ショートカット 変更", "chrome://extensions/shortcuts", "⌘T コマンドバー", "バックグラウンドで開く"],
      title: "キーボードショートカット",
      navTitle: "ショートカット",
      faq: [
        {
          question: "ショートカットキーが反応しない場合はどうすればよいですか？",
          answer:
            "chrome:// の設定ページや拡張機能ストアなどの制限ページでないか確認し、chrome://extensions/shortcuts でほかの拡張機能と重なっていないか確かめてください。Dia では範囲を「グローバル」にします。",
        },
      ],
    },
    sync: {
      pageTitle: "同期：ブラウザの同期と WebDAV で Lumno を複数のパソコンに｜Lumno ヘルプ",
      pageDescription:
        "Lumno の設定はブラウザの同期で引き継がれます。WebDAV 同期をオンにすれば、アイコンや壁紙、名言リストも同期できます。Nextcloud や NAS などを使えます。",
      keywords: ["Lumno 同期", "WebDAV 同期", "Nextcloud WebDAV", "Chrome 拡張機能 設定 同期", "新しいタブ 同期"],
      title: "同期",
      navTitle: "同期",
      faq: [
        { question: "同期に Lumno のアカウントは必要ですか？", answer: "いいえ。Lumno にはアカウントもサーバーもありません。設定はブラウザの同期で、アイコンや壁紙は自分の WebDAV で同期します。" },
        { question: "Chrome と Firefox の間で同期できますか？", answer: "はい、WebDAV を使用すれば同期できます。両方のブラウザを同じサーバーとフォルダに接続すると、同じパソコンで同時に開いている場合でも同期されます。" },
      ],
    },
    "search-tabs-bookmarks-history": {
      pageTitle: "開いているタブ・ブックマーク・履歴をまとめて検索｜Lumno ヘルプ",
      pageDescription:
        "どのページでも ⌘⇧K（Windows は Ctrl+Shift+K）で Lumno を開き、タブ、ブックマーク、履歴、よくアクセスするサイトをひとつの検索ボックスで探せます。",
      keywords: ["Chrome タブ 検索", "ブックマーク 検索 拡張機能", "履歴 検索", "開いているタブを検索", "Chrome コマンドパレット"],
      title: "タブ・ブックマーク・履歴を検索する",
      navTitle: "タブ・ブックマーク・履歴の検索",
      faq: [
        {
          question: "Lumno は履歴やブックマークをアップロードしますか？",
          answer:
            "しません。タブ、ブックマーク、履歴はブラウザ内で検索され、Lumno が収集することはありません。入力内容は候補を表示するために検索エンジンの候補サービスへ送られます。アドレスバーで入力するときと同じです。",
        },
        { question: "検索結果を新しいタブで開けますか？", answer: "はい。Lumno の設定で、現在のタブ、その左右、またはタブバーの末尾のどこで開くか選べます。" },
      ],
    },
    "site-search": {
      pageTitle: "サイト内検索：略称と Tab で GitHub や YouTube を検索｜Lumno ヘルプ",
      pageDescription:
        "Lumno には 53 の検索ショートカットが入っています。gh や yt と入力して Tab を押せば GitHub や YouTube を直接検索。ChatGPT や Gemini への質問もできます。",
      keywords: ["Chrome サイト内検索", "Tab で検索", "ブラウザ 検索 ショートカット", "GitHub すばやく検索", "ChatGPT ショートカット", "カスタム検索エンジン"],
      title: "サイト内検索と AI への質問",
      navTitle: "サイト内検索と AI",
      faq: [
        {
          question: "どのサイトに対応していますか？",
          answer: "53 種類です。検索エンジン 12、AI チャットと AI 検索 16（ChatGPT、Gemini、Perplexity、DeepSeek など）、GitHub、YouTube、Stack Overflow などのサイト 24、そして Lumno ヘルプセンター。自分でサイトを追加することもできます。",
        },
        { question: "サイト内検索は Lumno のサーバーを経由しますか？", answer: "いいえ。Lumno にはサーバーがなく、Enter キーを押すと目的のサイトの検索ページが直接開きます。" },
      ],
    },
    "tab-switcher": {
      pageTitle: "最近のタブ切り替え：⌥Q で直前のタブへ｜Lumno ヘルプ",
      pageDescription:
        "⌥Q（Windows は Alt+Q）で Lumno の最近のタブ切り替えを開くと、使った順にプレビュー付きで並びます。⌥ を押したまま Q で選び、離すと切り替わります。",
      keywords: ["Chrome タブ 切り替え", "最近のタブ", "ブラウザ Alt Tab", "Arc Ctrl Tab"],
      title: "最近のタブを切り替える",
      navTitle: "最近のタブを切り替える",
    },
    "newtab-wallpaper": {
      pageTitle: "新しいタブの壁紙：名画、Bing の今日の一枚、自分の写真｜Lumno ヘルプ",
      pageDescription:
        "Lumno の新しいタブの壁紙を変更する方法。名画やイラスト、Bing の今日の一枚、自分の画像から選び、フィルターやライト・ダーク別の壁紙も設定できます。",
      keywords: ["新しいタブ 壁紙", "Chrome 新しいタブ 背景", "Bing 壁紙 毎日", "新しいタブ 拡張機能", "リキッドグラス"],
      title: "壁紙を変える",
      navTitle: "壁紙を変える",
    },
    "newtab-bookmarks-shortcuts": {
      pageTitle: "新しいタブのショートカットとブックマーク｜Lumno ヘルプ",
      pageDescription: "Lumno の新しいタブによく使うサイトを追加し、アイコンやグループ、フォルダで整理できます。ブックマークは 3 つのレイアウトから選べ、非表示にもできます。",
      keywords: ["新しいタブ ショートカット", "ショートカット グループ", "新しいタブ ブックマーク", "Chrome ブックマークバー", "ブックマーク フォルダ", "新しいタブ ブックマーク 非表示"],
      title: "ショートカットとブックマーク",
      navTitle: "ショートカットとブックマーク",
    },
    "newtab-frequent-sites": {
      pageTitle: "よくアクセスするサイトと進捗カード：続きをすぐ開く｜Lumno ヘルプ",
      pageDescription:
        "Lumno の新しいタブには、よくアクセスするサイトや最近のサイトが並びます。3 つまで固定でき、ドラマや連載小説は次の話に進むたびにカードが更新されます。",
      keywords: ["新しいタブ よくアクセス", "ドラマ 進捗", "連載小説 続き", "サイト 固定", "新しいタブ カード 非表示"],
      title: "よくアクセスするサイトと進捗カード",
      navTitle: "よくアクセスするサイト",
    },
    "newtab-clock-zen": {
      pageTitle: "時計、今日の一言、Zen モード：検索ボックスだけの新しいタブ｜Lumno ヘルプ",
      pageDescription: "Lumno の新しいタブに時計や今日の一言を表示できます。/zen で検索ボックスだけの画面に、画面共有のときは /present でブックマークや閲覧履歴を隠せます。",
      keywords: ["新しいタブ 時計", "新しいタブ 名言", "ミニマル 新しいタブ", "Zen モード", "集中 新しいタブ", "プレゼンモード"],
      title: "時計、一言、Zen モード",
      navTitle: "時計、一言、Zen モード",
    },
    "newtab-other-extensions": {
      pageTitle: "ほかの新しいタブ拡張機能と Lumno を併用する｜Lumno ヘルプ",
      pageDescription:
        "Momentum や Tabliss などの新しいタブ拡張機能を使いながら、Lumno のコマンドバーだけを使う方法。ほかの拡張機能を Lumno よりあとにオンにします。",
      keywords: ["新しいタブ 拡張機能 競合", "Chrome 新しいタブ 拡張機能で変更", "Lumno コマンドバーだけ", "Momentum", "Tabliss"],
      title: "ほかの新しいタブ拡張機能と併用する",
      navTitle: "ほかの新しいタブ拡張機能と併用",
    },
    "read-later": {
      pageTitle: "あとで読む：ページをサイドパネルに保存して、あとで読む｜Lumno ヘルプ",
      pageDescription:
        "Lumno の「あとで読む」で、右クリックメニュー、ツールバーのポップアップ、コマンドバーの /later からページを保存し、ブラウザのサイドパネルで日時ごとに確認、まとめて開く、削除ができます。500 件まで、WebDAV で同期できます。",
      keywords: ["あとで読む", "あとで読む 拡張機能", "サイドパネル 読書リスト", "Chrome リーディングリスト", "ページを保存してあとで読む"],
      title: "あとで読む",
      navTitle: "あとで読む",
      faq: [
        {
          question: "開いたページはリストから自動的に削除されますか？",
          answer: "いいえ。開いたページは既読になるだけで、「読了して削除」をクリックするまでリストに残ります。間違って削除した場合は ⌘Z（Windows では Ctrl+Z）で元に戻せます。",
        },
        {
          question: "「あとで読む」リストはほかのパソコンと同期されますか？",
          answer: "リストはこのパソコンに保存され、ブラウザの同期機能では同期されません。WebDAV 同期をオンにすると各デバイスのリストが統合され、設定の書き出しにも含まれます。",
        },
      ],
    },
    "selection-actions": {
      pageTitle: "選択したテキストを AI で説明・翻訳・要約｜Lumno ヘルプ",
      pageDescription:
        "ウェブページでテキストを選択すると、Lumno が内容に応じて回答、翻訳、説明、要約などの AI 操作を表示します。必要かどうかはデバイス上で判断します。",
      keywords: ["選択テキスト AI", "選択 翻訳 拡張機能", "選択した文章 説明", "Chrome 選択 AI", "選択 要約"],
      title: "選択テキストのクイック操作",
      navTitle: "選択テキストのクイック操作",
    },
    "auto-pip": {
      pageTitle: "動画の自動ピクチャー・イン・ピクチャー：タブ切り替え時｜Lumno ヘルプ",
      pageDescription:
        "動画の再生中に別のタブへ切り替えると、自動でピクチャー・イン・ピクチャーになり、戻ると元に戻ります。動作する条件、対象外のサイト、設定方法を説明します。",
      keywords: ["自動ピクチャーインピクチャー", "Chrome ピクチャーインピクチャー 拡張機能", "タブ切り替え 動画 小窓", "Arc 自動 PiP", "動画 フローティング"],
      title: "動画の自動ピクチャー・イン・ピクチャー",
      navTitle: "自動ピクチャー・イン・ピクチャー",
    },
    "link-preview": {
      pageTitle: "リンクプレビュー：Shift + クリックで小さなウインドウに｜Lumno ヘルプ",
      pageDescription:
        "Shift キーを押しながらリンクをクリックすると、ページの上の小さなウインドウで開けます。使い方、ウインドウのボタン、プレビューできない場合、設定方法を説明します。",
      keywords: ["リンクプレビュー", "リンク先 プレビュー", "Shift クリック リンク", "Chrome 拡張機能 リンクプレビュー", "新しいタブを開かずにリンクを見る", "Arc Peek"],
      title: "リンクプレビュー",
      navTitle: "リンクプレビュー",
    },
    "web-clip": {
      pageTitle: "Webクリップ：ページの一部をフローティングウインドウで表示｜Lumno ヘルプ",
      pageDescription:
        "Webクリップを使うと、表やコード、グラフなどをフローティングウインドウに表示し、タブを切り替えても見続けられます。オンにする方法、使い方、制限を説明します。",
      keywords: ["Webクリップ", "ドキュメント ピクチャーインピクチャー", "ページの一部 小窓", "Chrome 拡張機能 フローティング", "Web ページ 見比べ"],
      title: "Webクリップ",
      navTitle: "Webクリップ",
    },
    "arc-command-bar": {
      pageTitle: "Arc の提供終了後の乗り換え：データの書き出しと移行先の選び方｜Lumno ヘルプ",
      pageDescription:
        "Arc は 2026年12月22日に提供を終了しました。データの書き出しや Dia への読み込み、Lumno で Arc のようなコマンドバーを使い続ける方法をまとめました。",
      keywords: ["Arc 提供終了", "Arc サービス終了", "Arc ブラウザ 代わり", "Arc データ 書き出し", "Arc から Chrome", "Arc コマンドバー 代わり", "Arc ショートカット"],
      title: "Arc から乗り換える",
      navTitle: "Arc から乗り換える",
      faq: [
        {
          question: "Arc はまだ使えますか？",
          answer: "いいえ。Mac 版と Windows 版の Arc は 2026年12月22日に提供を終了し、サインインもできません。Arc がコンピュータに残っていれば、データを Dia に読み込むか、Arc を開いてリンクの一覧を書き出せます。",
        },
        {
          question: "Arc で使っていた Lumno の設定は引き継げますか？",
          answer: "以前にエクスポートしたファイルがあれば、新しいブラウザに Lumno をインストールしてからインポートしてください。WebDAV 同期をオンにしていた場合は、同じサーバーに接続すると取り戻せます。提供が終了した Arc からは、Lumno の設定を取り出せません。",
        },
        {
          question: "Lumno は Arc と関係がありますか？",
          answer: "いいえ。Lumno は Arc を参考にした独立したオープンソースプロジェクトであり、Arc および The Browser Company とは関係ありません。",
        },
      ],
    },
    "browser-compatibility": {
      pageTitle: "ブラウザ互換性：Chrome、Edge、Dia、Brave、Firefox、Safari｜Lumno ヘルプ",
      pageDescription:
        "Lumno は Chrome、Edge、Brave、Arc などですべての機能が使えます。Dia では新しいタブが使えず、Firefox 版は一部制限があります。Safari とスマートフォンは非対応です。",
      keywords: ["Lumno 互換性", "Dia 拡張機能", "Edge 拡張機能", "Firefox 版", "Chromium 拡張機能"],
      title: "ブラウザ互換性",
      navTitle: "ブラウザ互換性",
    },
    "security-open-source": {
      pageTitle: "安全性とオープンソース：GPL-3.0、権限、Manifest V3｜Lumno ヘルプ",
      pageDescription: "Lumno は GPL-3.0 のオープンソースで、コードは GitHub で公開しています。Manifest V3 を採用し、リモートのコードは実行しません。必要な権限だけを要求します。",
      keywords: ["Lumno オープンソース", "Lumno 安全性", "Chrome 拡張機能 権限", "Manifest V3"],
      title: "安全性とオープンソース",
      navTitle: "安全性とオープンソース",
    },
    "ratings-reviews": {
      pageTitle: "評価とメディア掲載：Chrome ウェブストアのレビューと記事｜Lumno ヘルプ",
      pageDescription: "Chrome ウェブストアでの Lumno の評価とレビュー、Firefox アドオンのレビューページ、紹介記事をまとめています。GitHub では不具合の報告や新機能の提案もできます。",
      keywords: ["Lumno レビュー", "Lumno 評価", "Chrome コマンドバー 拡張機能 おすすめ"],
      title: "評価とメディア掲載",
      navTitle: "評価とメディア掲載",
    },
  },
};

export default content;
