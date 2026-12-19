# WeiboVideo — Weibo Video Downloader Without Watermark

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

Paste a link, get the video file. No app to install, no account, nothing to configure.

WeiboVideo started as a simple tool for one job: saving Weibo videos without the watermark. It now handles links from 11 platforms, and most people use it for the same reason we built it — a video they want to keep keeps disappearing behind an app they don't want to install.

![Saving a video to your phone](https://en.weibovideo.com/blog/img/weibo-video-save-phone-album.webp)

## Use it online

| Language | Site |
| --- | --- |
| English | [en.weibovideo.com](https://en.weibovideo.com) |
| 繁體中文 | [ca.weibovideo.com](https://ca.weibovideo.com) |
| 简体中文 | [www.weibovideo.com](https://www.weibovideo.com) |

Copy the link to a public video, paste it into the box, pick a quality, save the file. That's the whole flow.

## Supported platforms

Weibo · Xiaohongshu (RED) · Douyin · Kuaishou · Bilibili · TikTok · YouTube · X (Twitter) · Instagram · Facebook · Dailymotion

Weibo links work best, including short links from the app. For the others, paste the link to the video page itself — profile pages, albums and article pages have nothing to extract.

## Chrome extension

The extension in [`extension/`](extension/) reads the URL of the tab you're on and resolves it in one click, so you skip the copy-paste step.

![Extension popup](https://en.weibovideo.com/blog/img/extension-popup.png)

To try it before it lands in the Chrome Web Store:

1. Open `chrome://extensions` and turn on Developer mode.
2. Click "Load unpacked" and select the `extension/` folder.
3. Open a supported video page and click the WeiboVideo icon.

The free version resolves 10 links a day. Permissions are minimal on purpose: `activeTab` to read the current page URL, `storage` for the daily counter, and network access to weibovideo.com only.

## API

Building something that needs video link extraction? There's an API in early access: one GET request with your key, back comes the title, thumbnail and direct media URLs in JSON.

See [docs/api.md](docs/api.md) for the endpoint, response format and pricing. Public sign-up is coming soon.

## FAQ

**Does it remove the watermark?**
For Weibo and several other platforms, the file you get is the clean source the platform serves, without the burned-in watermark you'd get from screen recording or the app's own share flow.

**Why did my link fail?**
The usual causes: the post isn't public (followers-only, login-walled or paid), the video was deleted, or it's region-restricted from where our server sits. Private and paid content stays private — the tool only reads what a logged-out visitor can see.

**Do you store the videos?**
No. We resolve the link and hand you the platform's own media URL. Nothing is hosted, re-uploaded or kept on our side.

**Is there a limit?**
The website is free to use. If you're resolving links in bulk, that's what the API is for.

## Please download responsibly

Only save content you have the right to keep: your own videos, work you have permission to reuse, or material licensed for it. Downloading someone else's video doesn't transfer their rights to you, and reposting it as your own is on you, not us. We don't bypass logins, paywalls or DRM, and we never will.

## License

The code and documentation in this repository are MIT licensed — see [LICENSE](LICENSE). The weibovideo.com service and its parsing engine are not part of this repository and are not open source.
