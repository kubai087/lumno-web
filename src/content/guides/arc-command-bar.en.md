[Arc](https://arc.net/) shut down on December 22, 2026, and Arc for Mac and Windows no longer works. If Arc is still installed on your computer, you can still import your data into Dia or export it, so don't uninstall Arc until you're done. Lumno brings several of Arc's interactions to Chrome, Dia and Edge: the command bar, switching between recent tabs, restoring pinned tabs after a restart, and automatic picture-in-picture for videos.

Lumno is an independent open-source project and is not affiliated with Arc or The Browser Company.

## Arc shutdown timeline {#timeline}

- **October 22**: Arc announced the shutdown. New Arc accounts can no longer be created.
- **November 23**: Arc Search for iOS and Android lost its AI features, along with sign-in and sync.
- **December 15**: Last day to request a copy of your Arc account data, or to ask for it to be deleted. Requests are now closed.
- **December 22**: Arc for Mac and Windows stopped working, with no more sign-in or updates. All accounts were deactivated, and account data is deleted within 30 days. Arc Search for Android was discontinued the same day; the iOS app still works as a basic browser.

Arc data stored on your computer isn't deleted by the shutdown. For the full details, see [arc.net](https://arc.net/) and Arc's [Arc Sunset: Key Dates and What to Expect](https://resources.arc.net/hc/en-us/articles/44412972248471).

## Export your data after the shutdown {#export}

- **Moving to Dia**: no export needed. Install Dia and choose to import from Arc. Your Spaces, pinned tabs, folders, bookmarks, history, passwords and extensions come along, and Spaces become Dia Profiles. Keep Arc installed until the import finishes. See [Move from Arc to Dia](https://resources.arc.net/hc/en-us/articles/44413129117591).
- **Moving to another browser**: open Arc. You can still export your data from the signed-out screen. You get a list of links, not a bookmarks file, so you open or bookmark the ones you want in your new browser yourself. See [arc.net](https://arc.net/).

Easels and Boosts can't be exported and don't come over to Dia.

## Used Lumno in Arc? {#lumno-settings}

Lumno keeps its settings in the browser it's installed in, and they can't be exported from Arc now that it has shut down. If you [exported your settings](../sync/#export) earlier, import that file after installing Lumno in your new browser. If you had [WebDAV sync](../sync/) on, connect to the same server to get your settings, icons and wallpapers back. Otherwise, you'll need to set Lumno up again.

Dia brings the extension over, but Lumno's settings may not come with it, so check them after importing.

## Choose your next browser {#choose}

| Browser | What it shares with Arc | With Lumno |
| --- | --- | --- |
| Dia | Made by the same team, with a sidebar, pinned tabs and a tab switcher; imports straight from Arc | Command bar works; new tab not yet available |
| Chrome, Edge | No sidebar or Spaces, but the widest choice of extensions | Everything works |
| [Zen Browser](https://zen-browser.app/) | Firefox-based, with a sidebar, workspaces and split view, much like Arc | Install from Firefox Add-ons; a few features are limited |
| [Vivaldi](https://vivaldi.com/) | Sidebar, workspaces and split view | Everything works |

For details on each browser, see [Browser compatibility](../browser-compatibility/).

## Arc and Lumno compared {#mapping}

| Arc | Lumno |
| --- | --- |
| `⌘ T` opens the command bar | `⌘ ⇧ K` opens the command bar; you can change it to `⌘ T` |
| Switch to an open tab from the command bar | Select a result marked "Opened" and press `↩` |
| `⌃ Tab` switches between recent tabs | `⌥ Q` opens the recent tab switcher |
| `⌘ ⇧ C` copies the URL | Assign a shortcut to "Copy Current Page URL" on the extensions page |
| Pinned tabs come back after a restart | Turn on "Restore Pinned Tabs After Restart" in Lumno's settings |
| Videos move into picture-in-picture when you switch tabs | [Auto picture-in-picture](../auto-pip/), on by default |
| Split view beside the current page | Press `⌥ ↩` in the command bar, or click "Open in split view" in a [link preview](../link-preview/) (Chrome 155 or later) |
| New tab | Lumno's new tab (not yet available in Dia) |

## How to switch {#steps}

1. [Install Lumno](../install/): from the Chrome Web Store for Chrome and Dia, or from Edge Add-ons for Edge.
2. Open `chrome://extensions/shortcuts` and set "Open command bar" to `⌘ T`, the same key as in Arc and [Zen](https://zen-browser.app/). See [Keyboard shortcuts](../keyboard-shortcuts/#change). In Dia, free `⌘ T` first (see below).
3. Press `⌘ T` and try [searching your tabs, bookmarks and history](../search-tabs-bookmarks-history/).
4. To move between your last few pages, press `⌥ Q` to open the [recent tab switcher](../tab-switcher/).

Dia's own shortcuts take priority, so in Dia, first open Settings → Shortcuts and change "New Tab" from `⌘ T` to another key. See [Browser compatibility](../browser-compatibility/#dia). If the shortcut doesn't work in Dia, change its scope from "In Dia" to "Global" on the extensions page.

## Arc features Lumno can't provide {#limits}

A sidebar and Spaces depend on the browser itself, so an extension can't add them. Split view comes from the browser too: where the browser has it (Chrome 155 or later for now), Lumno can open command bar results and link previews in a split view. See [Browser compatibility](../browser-compatibility/#split-view). If you rely on a sidebar and Spaces, choose Dia, Zen or Vivaldi from the table above. For more, see [What Lumno can't do](../limitations/).
