# 微博视频下载 — 无水印保存

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md)

粘贴链接，拿到视频文件。不用装 App，不用注册，没什么要设置的。

这个工具最初只做一件事：把微博视频无水印存下来。现在支持 11 个平台的链接，用的人大多还是同一个原因——想留的视频总躲在一个不想装的 App 后面。

![把视频存到手机](https://en.weibovideo.com/blog/img/weibo-video-save-phone-album.webp)

## 在线使用

| 语言 | 站点 |
| --- | --- |
| 简体中文 | [www.weibovideo.com](https://www.weibovideo.com) |
| 繁體中文 | [ca.weibovideo.com](https://ca.weibovideo.com) |
| English | [en.weibovideo.com](https://en.weibovideo.com) |

复制公开视频的链接，粘到输入框，选清晰度，保存。就这么几步。

## 支持平台

微博 · 小红书 · 抖音 · 快手 · B站 · TikTok · YouTube · X（Twitter）· Instagram · Facebook · Dailymotion

微博链接支持最好，App 分享的短链也能认。其他平台请粘具体视频页的链接，主页、专辑、文章页里没有可提取的视频。

## Chrome 插件

[`extension/`](extension/) 里的插件会自动读取当前标签页链接，一键解析，省掉复制粘贴。

![插件界面](https://en.weibovideo.com/blog/img/extension-popup.png)

上架 Chrome 商店之前可以这样试：

1. 打开 `chrome://extensions`，开启开发者模式。
2. 点「加载已解压的扩展程序」，选 `extension/` 目录。
3. 打开支持的视频页，点插件图标。

免费版每天解析 10 次。权限压到最小：`activeTab` 读当前页链接，`storage` 存每日计数，网络只连 weibovideo.com。

## API

做产品需要视频链接解析的，有 API 在内测：一个带 Key 的 GET 请求，返回标题、封面和媒体直链 JSON。

接口、响应格式和定价见 [docs/api.md](docs/api.md)（英文）。公开注册即将开放。

## 常见问题

**真的无水印吗？**
微博等多个平台拿到的是平台提供的干净源文件，不是录屏，也不是 App 分享流程里带水印的那份。

**链接解析失败是怎么回事？**
常见原因：内容不公开（仅粉丝可见、要登录或付费）、视频已删除、或对服务器所在地区有地域限制。私密和付费内容我们不碰，工具只读未登录访客能看到的东西。

**你们存视频吗？**
不存。我们只解析链接，把平台自己的媒体地址给你，不托管、不转存。

**有次数限制吗？**
网站免费使用。批量解析请走 API。

## 请合理使用

只保存你有权留存的内容：自己的视频、获得授权复用的作品、或明确允许下载的素材。下载不等于获得版权，搬运冒充的责任在下载者。我们不绕登录、不绕付费、不绕 DRM，以后也不会。

## 许可

本仓库代码与文档采用 MIT 许可，见 [LICENSE](LICENSE)。weibovideo.com 服务与解析引擎不在本仓库内，也未开源。
