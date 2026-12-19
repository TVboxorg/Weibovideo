# 微博影片下載 — 無浮水印儲存

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文**

貼上連結，拿到影片檔案。不用裝 App，不用註冊，沒什麼要設定的。

這個工具最初只做一件事：把微博影片無浮水印存下來。現在支援 11 個平台的連結，用的人大多還是同一個原因——想留的影片總躲在一個不想裝的 App 後面。

![把影片存到手機](https://en.weibovideo.com/blog/img/weibo-video-save-phone-album.webp)

## 線上使用

| 語言 | 站點 |
| --- | --- |
| 繁體中文 | [ca.weibovideo.com](https://ca.weibovideo.com) |
| 简体中文 | [www.weibovideo.com](https://www.weibovideo.com) |
| English | [en.weibovideo.com](https://en.weibovideo.com) |

複製公開影片的連結，貼到輸入框，選畫質，儲存。就這麼幾步。

## 支援平台

微博 · 小紅書 · 抖音 · 快手 · B站 · TikTok · YouTube · X（Twitter）· Instagram · Facebook · Dailymotion

微博連結支援最好，App 分享的短連結也能認。其他平台請貼具體影片頁的連結，主頁、專輯、文章頁裡沒有可擷取的影片。

## Chrome 擴充功能

[`extension/`](extension/) 裡的擴充功能會自動讀取目前分頁連結，一鍵解析，省掉複製貼上。

![擴充功能介面](https://en.weibovideo.com/blog/img/extension-popup.png)

上架 Chrome 商店之前可以這樣試：

1. 打開 `chrome://extensions`，開啟開發人員模式。
2. 點「載入未封裝項目」，選 `extension/` 資料夾。
3. 打開支援的影片頁，點擴充功能圖示。

免費版每天解析 10 次。權限壓到最小：`activeTab` 讀目前頁面連結，`storage` 存每日計數，網路只連 weibovideo.com。

## API

做產品需要影片連結解析的，有 API 在內測：一個帶 Key 的 GET 請求，回傳標題、封面和媒體直連結 JSON。

介面、回應格式和定價見 [docs/api.md](docs/api.md)（英文）。公開註冊即將開放。

## 常見問題

**真的無浮水印嗎？**
微博等多個平台拿到的是平台提供的乾淨來源檔案，不是螢幕錄影，也不是 App 分享流程裡帶浮水印的那份。

**連結解析失敗是怎麼回事？**
常見原因：內容不公開（僅粉絲可見、要登入或付費）、影片已刪除、或對伺服器所在地區有地域限制。私密和付費內容我們不碰，工具只讀未登入訪客能看到的東西。

**你們存影片嗎？**
不存。我們只解析連結，把平台自己的媒體位址給你，不代管、不轉存。

**有次數限制嗎？**
網站免費使用。批次解析請走 API。

## 請合理使用

只儲存你有權留存的內容：自己的影片、獲得授權重複使用的作品、或明確允許下載的素材。下載不等於取得版權，搬運冒充的責任在下載者。我們不繞登入、不繞付費、不繞 DRM，以後也不會。

## 授權

本倉庫程式碼與文件採用 MIT 授權，見 [LICENSE](LICENSE)。weibovideo.com 服務與解析引擎不在本倉庫內，也未開源。
