# WeiboVideo Downloader — Chrome Extension

One click from a video page to the file. The popup reads the current tab's URL, resolves it through weibovideo.com, and lists the available qualities. Paste a link by hand if you'd rather.

## Install (developer mode)

The extension is on its way to the Chrome Web Store. Until then:

1. Open `chrome://extensions` and enable Developer mode.
2. Click "Load unpacked" and select this `extension/` folder.
3. Open a Weibo, Xiaohongshu, Bilibili or Douyin video page and click the toolbar icon.

## How it works

- Manifest V3, no remote code — all JavaScript ships in this folder.
- Permissions: `activeTab` (read the current page URL when you click), `storage` (free-tier daily counter), and network access to `www.weibovideo.com` only.
- The link you resolve is sent to the WeiboVideo API; nothing else leaves the browser. No browsing history is collected.
- Free tier: 10 resolutions a day. The counter lives in local storage.

## Files

- `manifest.json` — MV3 manifest
- `popup.html / popup.css / popup.js` — popup UI and logic
- `icons/` — toolbar icons
- `_locales/en|zh_CN/` — store listing strings (English / 简体中文)

Interface language follows your browser language (English / 简体中文).

## License

MIT, as part of the [WeiboVideo repository](../LICENSE). The weibovideo.com service itself is not open source.
