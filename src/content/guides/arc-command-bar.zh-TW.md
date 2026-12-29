[Arc](https://arc.net/) 已於 2026 年 12 月 22 日停止服務，Mac 和 Windows 版 Arc 無法再正常使用。如果電腦上還裝著 Arc，仍然可以把資料匯入 Dia 或匯出，完成之前請不要解除安裝。Lumno 參考了 Arc 的多項互動，包括命令列、最近分頁切換、重新啟動後還原釘選分頁，以及影片自動子母畫面，在 Chrome、Dia、Edge 中安裝後即可繼續使用。

Lumno 是獨立的開源專案，與 Arc 及 The Browser Company 沒有任何關聯。

## Arc 停止服務時間表 {#timeline}

- **10 月 22 日**：Arc 宣布停止服務，無法再註冊新的 Arc 帳號。
- **11 月 23 日**：iOS 和 Android 版 Arc Search 關閉 AI 功能，也無法再登入和同步。
- **12 月 15 日**：申請取得或刪除 Arc 帳號個人資料的最後一天，現已截止。
- **12 月 22 日**：Mac 和 Windows 版 Arc 停止服務，無法再登入，也不再更新。所有帳號停用，帳號相關的個人資料會在 30 天內刪除。Android 版 Arc Search 同日停止服務，iOS 版仍可當作一般瀏覽器使用。

存在電腦上的 Arc 資料不會因停止服務而刪除。完整說明見 [arc.net](https://arc.net/) 和 Arc 官方的 [Arc Sunset: Key Dates and What to Expect](https://resources.arc.net/hc/en-us/articles/44412972248471)。

## 停止服務後匯出資料 {#export}

- **換到 Dia**：不需要匯出。安裝 Dia 後選擇從 Arc 匯入，Spaces、釘選分頁、資料夾、書籤、瀏覽紀錄、密碼和擴充功能都會一併匯入，Spaces 會變成 Dia 的 Profiles。匯入期間請保留 Arc，詳見 [Move from Arc to Dia](https://resources.arc.net/hc/en-us/articles/44413129117591)。
- **換到其他瀏覽器**：開啟 Arc，在未登入的畫面中仍然可以匯出資料。匯出的是連結清單而不是書籤檔，需要在新瀏覽器中自行開啟或加入書籤，詳見 [arc.net](https://arc.net/)。

Easel 和 Boost 無法匯出，也不會匯入 Dia。

## 在 Arc 裡用過 Lumno？ {#lumno-settings}

Lumno 的設定儲存在所在的瀏覽器裡，Arc 停止服務後無法再從中匯出。如果之前[匯出過設定](../sync/#export)，在新瀏覽器裝好 Lumno 後匯入即可；如果開啟過 [WebDAV 同步](../sync/)，在新瀏覽器中連接同一個伺服器，就能取回設定、圖示和桌布。兩者都沒有時，需要重新設定。

換到 Dia 時擴充功能會一起匯入，但 Lumno 的設定不一定會保留，匯入後請檢查一遍。

## 選擇新瀏覽器 {#choose}

| 瀏覽器 | 和 Arc 的相似之處 | 搭配 Lumno |
| --- | --- | --- |
| Dia | 同一團隊開發，有側邊欄、釘選分頁和分頁切換器，可直接從 Arc 匯入 | 可使用命令列，新分頁暫不可用 |
| Chrome、Edge | 沒有側邊欄和 Spaces，擴充功能生態最完整 | 所有功能都可用 |
| [Zen Browser](https://zen-browser.app/) | 以 Firefox 為基礎，有側邊欄、工作區和分割畫面，與 Arc 十分相似 | 從 Firefox 附加元件安裝，部分功能受限 |
| [Vivaldi](https://vivaldi.com/) | 有側邊欄、工作區和分割畫面 | 所有功能都可用 |

各瀏覽器的支援情況見[瀏覽器相容性](../browser-compatibility/)。

## 操作對照 {#mapping}

| Arc | Lumno |
| --- | --- |
| `⌘ T` 開啟命令列 | `⌘ ⇧ K` 叫出命令列，也可以改為 `⌘ T` |
| 在命令列中切換到已開啟的分頁 | 選取標有「已開啟」的結果，按下 Enter 切換 |
| `⌃ Tab` 切換最近的分頁 | `⌥ Q` 開啟最近分頁切換器 |
| `⌘ ⇧ C` 複製目前網址 | 在擴充功能快速鍵頁面為「複製目前網頁連結」設定快速鍵 |
| 重新啟動後保留釘選分頁 | 在 Lumno 設定中開啟「重新啟動後還原釘選分頁」 |
| 切換分頁時影片自動進入子母畫面 | [影片自動子母畫面](../auto-pip/)，預設開啟 |
| 在目前頁面旁邊以分割畫面開啟網頁 | 在命令列中按 `⌥ ↩`，或在[網頁預覽](../link-preview/)中按一下「分割畫面開啟」（需要 Chrome 155 以上版本） |
| 新分頁 | Lumno 新分頁（暫不支援 Dia） |

## 轉移步驟 {#steps}

1. [安裝 Lumno](../install/)：Chrome、Dia 使用者從 Chrome 線上應用程式商店安裝，Edge 使用者從 Edge 附加元件安裝。
2. 開啟 `chrome://extensions/shortcuts`，把「叫出聚焦搜尋視窗」改為 `⌘ T`，和 Arc、[Zen](https://zen-browser.app/) 中的操作一致，詳見[快速鍵](../keyboard-shortcuts/#change)。Dia 使用者需要先讓出 `⌘ T`，見下文。
3. 按 `⌘ T`，試著[搜尋分頁、書籤和瀏覽紀錄](../search-tabs-bookmarks-history/)。
4. 需要在最近幾個頁面之間來回切換時，按 `⌥ Q` 開啟[最近分頁切換器](../tab-switcher/)。

Dia 自己的快速鍵優先於擴充功能，因此在 Dia 中需要先開啟 Settings → Shortcuts，把「New Tab」的 `⌘ T` 改為其他按鍵，詳見[瀏覽器相容性](../browser-compatibility/#dia)。在 Dia 中按下快速鍵沒有反應時，請在擴充功能快速鍵頁面將範圍從「In Dia」改為「Global」。

## Lumno 無法提供的 Arc 功能 {#limits}

側邊欄和 Spaces 需要瀏覽器本身支援，擴充功能無法實現。分割畫面也由瀏覽器提供：瀏覽器內建分割畫面時（目前為 Chrome 155 以上版本），Lumno 可以在分割畫面中開啟命令列中的結果和網頁預覽，詳見[瀏覽器相容性](../browser-compatibility/#split-view)。如果需要側邊欄和 Spaces，可以選擇上文的 Dia、Zen 或 Vivaldi。更多說明見 [Lumno 做不到的事](../limitations/)。
