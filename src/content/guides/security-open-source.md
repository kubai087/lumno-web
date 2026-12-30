Lumno 的全部代码都是公开的，扩展做了什么、没做什么，任何人都可以查看。

## 开源 {#open-source}

- 源码：[github.com/kubai087/lumno-extension](https://github.com/kubai087/lumno-extension)
- 协议：GPL-3.0
- 反馈问题：欢迎在 GitHub 提交 Issue

商店中的每个版本都由同一份源码打包，每次的改动可以在[近期更新](/release/)和 GitHub Releases 中查看。

## 安全设计 {#design}

- Manifest V3：浏览器不允许 Manifest V3 扩展下载并运行远程代码，Lumno 的全部代码都包含在经过审核的安装包中。
- 没有服务器：没有账号系统，也没有任何存放你数据的地方。
- WebDAV 的应用密码保存在本机，浏览器同步的内容中不包含它。

## 权限 {#permissions}

Lumno 申请的都是功能必需的权限，没有可选权限。访问所有网站的权限用于在网页上显示命令栏等功能，网页内容不会被批量读取或上传。

每项权限的具体用途见[隐私政策](/privacy/#permissions)。
