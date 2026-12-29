When you're halfway through a page, or find a link you want to read when you have time, save it to Read later. The list opens in the browser's side panel, so you can read without leaving the page you're on.

## Save a page {#save}

- Right-click an empty part of a page and choose Read this page later, or right-click a link and choose Read this link later.
- Click the Lumno icon in the toolbar and choose Add to Read later in the [popup](../install/#toolbar-popup).
- Open the command bar on a page, type `/later` and press `↩`. If the page is already in the list, the same command removes it.
- Click Add this page at the top of the list in the side panel.

You can save pages whose address starts with `http://` or `https://`, up to 500 of them; once the list is full, remove some first. If you don't need the item in the page menu, turn off Show “Read later” in the page context menu under General → New Tab Settings in Lumno's settings.

## Open the list {#open}

- Click the Lumno icon in the toolbar and choose Open Read later in the popup.
- Type `/list` in the command bar or the new tab's search box and press `↩`.

The list opens in the browser's side panel (in Firefox, in the sidebar), so you can sort through it while you read.

![The Read later list in the browser's side panel, grouped into Today, Yesterday and Previous 7 days, with Open all and Add this page at the top](rl-panel "The Read later list in the side panel")

## Read and tidy up {#manage}

- Pages are grouped by when you saved them: Today, Yesterday, Previous 7 days, Previous 30 days and Earlier, newest first.
- Click a page to open it. If it's already open in a tab, Lumno switches to that tab. If the tab you're on is a new tab, or shows another page from the list, the page opens there; otherwise it opens in a new tab.
- A page you've opened is marked as read but stays in the list until you remove it. When you're done, click Done, remove on the right of the page.
- If you remove a page by mistake, press `⌘ Z` to bring it back, as many times as you need; `⌘ ⇧ Z` removes it again.
- Click More on the right of a page to open it in the background, add it to your bookmarks or add it to your shortcuts. A page you've opened can also be marked as unread.
- Click Open all at the top to open every unread page in background tabs, grouped together. With more than 10 unread pages, the button reads Open 10 and opens 10 at a time.

## On the new tab {#newtab}

Once the list has pages, Read later appears among the choices in the heading of the site cards at the bottom of the new tab. Switch to it, and the cards show your latest saved pages; click Show all to open the whole list in the side panel.

![The site cards at the bottom of the new tab switched to Read later, showing the latest saved pages, with Show all next to the heading](rl-newtab "Read later on the new tab")

When the list is empty, the cards go back to your recent visits until you save a page again. To switch, see [Frequent sites and progress cards](../newtab-frequent-sites/#frequent).

## Removal animation {#removal-effect}

Removing a page from the list plays a short animation. Under Appearance → Read later list in Lumno's settings, change Animation when removing a page from Peel, the default, to Burn. With Lumno's Motion effects off, a removed page only fades out.

![The Read later list section under Appearance in Lumno's settings, where the removal animation can be set to Peel or Burn](rl-settings "Choosing the removal animation")

## Use on other devices {#sync}

Your Read later list is stored on this computer and doesn't go through browser sync. With [WebDAV sync](../sync/#webdav) on, the lists on your devices are merged. [Exported settings](../sync/#export) include the list too, and importing merges it with the list already on that computer.
