Lumno 是瀏覽器擴充功能，會受到瀏覽器本身的限制，有些功能目前無法實現。以下是已知的不足；如果你剛好需要這些功能，文中提到的其他工具可能更適合。

## 部分頁面無法叫出命令列 {#restricted-pages}

基於安全考量，瀏覽器不允許任何擴充功能在以下頁面中執行指令碼或顯示自己的介面，Lumno 也無法繞過這個限制：

- 以 `chrome://`、`edge://` 開頭的瀏覽器頁面，例如設定頁和擴充功能頁
- Chrome 線上應用程式商店和 Edge 附加元件網站
- Firefox 中以 `about:` 開頭的頁面和 Firefox 附加元件網站

在這些頁面上按下快速鍵時，命令列無法出現在目前頁面上，Lumno 會開啟一個新分頁，並把游標放在搜尋框中，你可以接著搜尋。這並不是故障；在一般網頁上，命令列仍然直接在目前頁面中開啟。

如果希望改為開啟瀏覽器本身的新分頁，可以在 Lumno 設定的「一般 → 快速鍵設定 → 在受限頁行為」中選擇「遵循瀏覽器設定」。用其他擴充功能接管新分頁時，Lumno 會自動選擇這一項。

受到限制的只是在這些頁面上叫出命令列。從捷徑或命令列開啟 `chrome://inspect/#devices` 這類瀏覽器頁面不受影響，可以照常使用。

本機的 PDF、HTML 檔案（以 `file://` 開頭）可以使用命令列，但需要先在擴充功能詳細資料頁中開啟「允許存取檔案網址」。

## 瀏覽器以外的內容 {#outside-browser}

Lumno 只搜尋瀏覽器中的內容。如果想用一組快速鍵搜尋電腦上的應用程式、檔案和系統設定，可以試試 [Raycast](https://www.raycast.com/) 或 [Alfred](https://www.alfredapp.com/)（macOS）。

## 瀏覽器支援 {#browsers}

- 暫不支援 Safari，也不支援行動裝置上的瀏覽器。
- 在 Dia 中可以使用命令列，但無法使用新分頁；Dia 自己的快速鍵優先於擴充功能，想用 `⌘ T` 叫出命令列，需要先在 Dia 中改掉「New Tab」的快速鍵，詳見[瀏覽器相容性](../browser-compatibility/#dia)。
- Firefox 版有幾項功能無法使用，詳見[瀏覽器相容性](../browser-compatibility/)。

## 側邊欄、Spaces 和分割畫面 {#browser-ui}

側邊欄和 Spaces 屬於瀏覽器本身的介面，擴充功能無法加入。分割畫面同樣由瀏覽器提供：瀏覽器內建分割畫面時（目前為 Chrome 155 以上版本），Lumno 可以在分割畫面中開啟搜尋結果和網頁預覽；在其他瀏覽器中，會改為開新分頁，詳見[瀏覽器相容性](../browser-compatibility/#split-view)。需要側邊欄時，可以選擇 Dia、Zen 或 Vivaldi，見[從 Arc 搬家](../arc-command-bar/#choose)。

## 新分頁小工具 {#widgets}

Lumno 的新分頁以簡潔為主，不提供天氣、待辦、便利貼等小工具。如果需要功能豐富的起始頁，可以試試 [Momentum](https://momentumdash.com/) 或 [Infinity 新分頁](https://www.infinitynewtab.com/)。

受瀏覽器限制，同一時間只能由一個擴充功能接管新分頁。你可以繼續使用這些擴充功能的新分頁，同時保留 Lumno 的命令列，詳見[搭配其他新分頁擴充功能](../newtab-other-extensions/)。

## 雲端同步 {#data}

Lumno 沒有伺服器，因此不提供雲端帳號。設定會透過瀏覽器內建的同步功能同步；如果想同時同步圖示和桌布，需要自行準備一個 WebDAV 服務（例如堅果雲或 NAS），詳見[同步設定](../sync/)。

瀏覽紀錄、書籤和已開啟的分頁不在 Lumno 的同步範圍內，仍由瀏覽器本身負責同步。
