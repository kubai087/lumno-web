To search GitHub, you'd normally open GitHub first and then use its search box. With Lumno, you can skip the home page: type the site's shortcut, press `Tab`, type your search and press `↩` to go straight to the results. Asking AI works the same way.

## How to use site search {#how}

1. Press `⌘ ⇧ K` on any page.
2. Type a site shortcut, such as `gh`.
3. Press `Tab`. GitHub appears on the left of the search box.
4. Type your search and press `↩`.

![The search box shows GitHub on the left; typing command palette offers to search GitHub for command palette](sitesearch "Type gh and press Tab to search GitHub directly")

To return to a normal search, press `Esc`.

## Use Space for site search {#space-key}

If `Tab` doesn't feel natural, change Site search key to Space under General → Shortcut Settings in Lumno's settings. With Space:

- Type a site shortcut and press the space bar to start site search; `Tab` then only completes suggestions.
- Press `⌫` right after starting a site search to get back the text you typed, so you can keep typing an ordinary sentence that starts with a shortcut.
- With a search scope chosen, pressing the space bar in an empty search box opens the search scope panel. Once there's text in the box, the space bar types a space, and `Tab` opens the panel.
- A space typed while choosing characters in an input method isn't affected.

## Start with a search engine chosen {#prefill}

If you always use one search engine or one of your custom searches, choose it for Search engine set in the search box under General → Search Result Settings in Lumno's settings. New tabs and the command bar then open with it already shown on the left of the search box, so you can just type. The default is None (default search engine).

![The new tab's search box opens with a Google tag already on its left and nothing typed](nt-prefill "A search engine set in the search box")

- Press `⌫` in the empty search box to clear it and use your default search engine.
- A full web address typed under the chosen engine opens directly; searching for it with that engine is the second row.
- Turn on Reopen the search box with the last site search in the same place, and after you search with a site search or aggregate search, the next search box opens with it. Starting a site search without searching isn't remembered; remove it from the search box, or turn the setting off, to forget it. This comes before the search engine set in the search box.

## Site shortcuts {#shortcuts}

Lumno includes 53 built-in search shortcuts; some of them are listed below. If you don't remember a shortcut, you can also type the site's name, such as `github` or `youtube`.

| Site | Shortcut |
| --- | --- |
| GitHub | `gh` |
| YouTube | `yt` |
| Stack Overflow | `sf` |
| MDN | `mdn` |
| npm | `npm` |
| Hugging Face | `hf` |
| Reddit | `rd` |
| X | `tw` |
| Wikipedia | `wk` |
| Google Scholar | `gs` |
| Google Maps | `maps` |

## Ask AI {#ai}

Type the AI's shortcut, press `Tab`, write your question and press `↩`. Lumno opens that AI's web app and sends the question for you.

| AI | Shortcut |
| --- | --- |
| ChatGPT | `gpt` |
| Gemini | `gm` |
| Perplexity | `pplx` |
| DeepSeek | `ds` |
| Kimi | `kimi` |
| Ant Afu | `af` |

![The search box shows ChatGPT on the left with a question about alternatives to Arc's command bar, ready to open ChatGPT](ai "Type gpt and press Tab to send your question to ChatGPT")

## Ask the Help Center {#help-center}

Not sure how something works? Ask from the search box: type `lm` or `lumno`, press `Tab`, then write your question, such as "change a shortcut". Up to six matching help pages appear, each with the passage that matched. Choose one and press Enter to open the page at that section. Choose the top row to search on the Help Center site instead.

Your question is matched inside your browser; Lumno only downloads the index of the help pages.

## Choose from the search scope panel {#scope-panel}

Press `Tab` twice while the search box is empty to open the search scope panel. Search engines, sites and AI are grouped by category. Use the arrow keys to choose one, or type to filter.

![The search scope panel, with search engines and site search grouped](modemenu "The search scope panel")

## Reorder search sources {#order}

You can put the sources you use most first:

- In the search scope panel, drag an icon to move it within its group. Hover over a group's title and click the move up or move down button to move the whole group.
- In Search sources in Lumno's settings, drag the tags at the top to change the order of the groups in the panel, and drag the items in the lists below to change the order within each group. You can also drag the options under Visible Result Types to change the order of open tabs, bookmarks, history and other results.

If you move something by mistake, press `⌘ Z` to undo and `⌘ ⇧ Z` to redo. The order syncs through your browser.

## Add a custom search {#custom}

You can add your company intranet, documentation sites you use often and other sites as custom searches in Lumno's settings, each with a shortcut that's easy to remember.

You can also combine 2 to 10 sources into an aggregate search: type your search once, and the results open in several tabs at the same time, grouped into one tab group.
