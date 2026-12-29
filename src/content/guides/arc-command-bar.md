[Arc](https://arc.net/) 已于 2026 年 12 月 22 日停用，Mac 和 Windows 版 Arc 不能再正常使用。如果电脑上还装着 Arc，仍然可以把数据导入 Dia 或导出，完成之前请不要卸载。Lumno 参考了 Arc 的多项交互，包括命令栏、最近标签页切换、重启后恢复固定标签页和视频自动画中画，在 Chrome、Dia、Edge 中安装后即可继续使用。

Lumno 是独立的开源项目，与 Arc 及 The Browser Company 没有任何关联。

## Arc 停用时间表 {#timeline}

- **10 月 22 日**：Arc 宣布停用，不能再注册新的 Arc 账号。
- **11 月 23 日**：iOS 和 Android 版 Arc Search 关闭 AI 功能，也不能再登录和同步。
- **12 月 15 日**：申请获取或删除 Arc 账号个人数据的最后一天，现已截止。
- **12 月 22 日**：Mac 和 Windows 版 Arc 停用，不能再登录，也不再更新。所有账号停用，账号相关的个人数据在 30 天内删除。Android 版 Arc Search 同日停用，iOS 版仍可作为普通浏览器使用。

存在电脑上的 Arc 数据不会随停用删除。完整说明见 [arc.net](https://arc.net/) 和 Arc 官方的 [Arc Sunset: Key Dates and What to Expect](https://resources.arc.net/hc/en-us/articles/44412972248471)。

## 停用后导出数据 {#export}

- **换到 Dia**：不需要导出。安装 Dia 后选择从 Arc 导入，Spaces、固定标签页、文件夹、书签、历史记录、密码和扩展都会一并导入，Spaces 会变成 Dia 的 Profiles。导入时 Arc 需要保持安装，详见 [Move from Arc to Dia](https://resources.arc.net/hc/en-us/articles/44413129117591)。
- **换到其他浏览器**：打开 Arc，在未登录的界面中仍然可以导出数据。导出的是链接列表而不是书签文件，需要在新浏览器中手动打开或加入书签，详见 [arc.net](https://arc.net/)。

Easel 和 Boost 无法导出，也不会导入 Dia。

## 在 Arc 中用过 Lumno？ {#lumno-settings}

Lumno 的设置保存在所在的浏览器里，Arc 停用后无法再从中导出。如果之前[导出过配置](../sync/#export)，在新浏览器装好 Lumno 后导入即可；如果开启过 [WebDAV 同步](../sync/)，在新浏览器中连接同一个服务器，就能取回设置、图标和壁纸。两者都没有时，需要重新设置。

换到 Dia 时扩展会被一起导入，但 Lumno 的设置不一定会保留，导入后请检查一遍。

## 选择新浏览器 {#choose}

| 浏览器 | 与 Arc 的相似之处 | 搭配 Lumno |
| --- | --- | --- |
| Dia | 同一团队开发，有侧边栏、固定标签页和标签页切换器，可直接从 Arc 导入 | 可使用命令栏，新标签页暂不可用 |
| Chrome、Edge | 没有侧边栏和 Spaces，扩展生态最完整 | 全部功能可用 |
| [Zen Browser](https://zen-browser.app/) | 基于 Firefox，有侧边栏、工作区和分屏，与 Arc 十分相似 | 从 Firefox 附加组件安装，部分功能受限 |
| [Vivaldi](https://vivaldi.com/) | 有侧边栏、工作区和分屏 | 全部功能可用 |

各浏览器的具体支持情况见[浏览器兼容性](../browser-compatibility/)。

## 操作对照 {#mapping}

| Arc | Lumno |
| --- | --- |
| `⌘ T` 打开命令栏 | `⌘ ⇧ K` 唤出命令栏，也可以改为 `⌘ T` |
| 在命令栏中切换到已打开的标签页 | 选中标有「已打开」的结果，按回车键切换 |
| `⌃ Tab` 切换最近的标签页 | `⌥ Q` 打开最近标签页切换器 |
| `⌘ ⇧ C` 复制当前网址 | 在扩展快捷键页面为「复制当前网页链接」设置快捷键 |
| 重启后保留固定标签页 | 在 Lumno 设置中开启「重启后恢复置顶标签页」 |
| 切换标签页时视频自动进入画中画 | [视频自动画中画](../auto-pip/)，默认开启 |
| 把网页分屏放在当前页面旁边 | 在命令栏中按 `⌥ ↩`，或在[网页预览](../link-preview/)中点击「分屏打开」（需要 Chrome 155 及以上版本） |
| 新标签页 | Lumno 新标签页（暂不支持 Dia） |

## 迁移步骤 {#steps}

1. [安装 Lumno](../install/)：Chrome、Dia 用户从 Chrome 应用商店安装，Edge 用户从 Edge 加载项安装。
2. 打开 `chrome://extensions/shortcuts`，把「唤起聚焦搜索窗口」改为 `⌘ T`，和 Arc、[Zen](https://zen-browser.app/) 中的操作一致，详见[快捷键](../keyboard-shortcuts/#change)。Dia 用户需要先修改 Dia 自带的 `⌘ T` 快捷键，见下文。
3. 按 `⌘ T`，尝试[搜索标签页、书签和历史记录](../search-tabs-bookmarks-history/)。
4. 需要在最近几个页面之间来回切换时，按 `⌥ Q` 打开[最近标签页切换器](../tab-switcher/)。

Dia 自己的快捷键优先于扩展，因此在 Dia 中需要先打开 Settings → Shortcuts，把「New Tab」的 `⌘ T` 改为其他按键，详见[浏览器兼容性](../browser-compatibility/#dia)。在 Dia 中按下快捷键没有反应时，请在扩展快捷键页面将范围从「In Dia」改为「Global」。

## Lumno 无法提供的 Arc 功能 {#limits}

侧边栏和 Spaces 需要浏览器本身支持，扩展无法实现。分屏也由浏览器提供：浏览器自带分屏时（目前为 Chrome 155 及以上版本），Lumno 可以在分屏中打开命令栏中的结果和网页预览，详见[浏览器兼容性](../browser-compatibility/#split-view)。如果需要侧边栏和 Spaces，可以选择上文的 Dia、Zen 或 Vivaldi。更多说明见 [Lumno 做不到的事](../limitations/)。
