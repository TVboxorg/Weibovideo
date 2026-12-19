# WeiboVideo API

> **Status: early access.** The API is running for a small group of testers. Public sign-up is coming soon — the endpoint and response format below are final, pricing may still move.

One request turns a public video page link into direct media URLs. Weibo, Xiaohongshu, Douyin, Kuaishou, Bilibili, TikTok, YouTube, X, Instagram, Facebook and Dailymotion links are supported. Weibo short links from the app work too.

## Request

```
GET https://api.weibovideo.com/v1?url=<url-encoded video page link>
X-API-Key: <your key>
```

```bash
curl "https://api.weibovideo.com/v1?url=https%3A%2F%2Fweibo.com%2F..." \
  -H "X-API-Key: YOUR_KEY"
```

Pass the link to the video page itself. Profile pages, albums and article pages return an error — there's no single video on them to extract.

## Response

```json
{
  "success": true,
  "data": {
    "title": "Video title",
    "thumbnail": "https://.../cover.jpg",
    "video_url": "https://.../video.mp4",
    "download_url": "https://.../video.mp4",
    "formats": [
      { "quality": "1080p", "url": "https://.../1080.mp4" },
      { "quality": "720p", "url": "https://.../720.mp4" }
    ],
    "images": []
  },
  "usage": {
    "plan": "basic",
    "used_today": 137,
    "daily_limit": 2000,
    "remaining_today": 1863
  }
}
```

`formats` lists the qualities the platform offers for that video; it can be empty, in which case use `download_url`. For image posts, `images` carries the picture URLs instead.

Media URLs point at the platform's own servers and can expire. Resolve the link when you need the file, not days in advance. We don't host or cache the media.

## Errors

Errors come back as `{ "error": { "code": "...", "message": "..." } }`:

| HTTP | Code | Meaning |
| --- | --- | --- |
| 400 | `invalid_url` | Missing or malformed `url` parameter |
| 401 | `missing_api_key` | No `X-API-Key` header |
| 401 | `invalid_api_key` | Key not recognized |
| 429 | `rate_limited` | Too many requests this minute; see `Retry-After` |
| 429 | `quota_exceeded` | Daily quota used up |
| 502 | `upstream_error` | The platform didn't answer; retry later |

A link that resolves to nothing (private post, deleted video, region lock) returns `success: false` with a human-readable `msg`. Only successful resolutions count against your quota.

## Pricing

| Plan | Price | Quota | Rate limit |
| --- | --- | --- | --- |
| Free | $0 | 100 / month | 10 / min |
| Basic | $5 / month | 2,000 / month | 30 / min |
| Pro | $15 / month | 10,000 / month | 60 / min |

Need more than Pro? Talk to us through [weibovideo.com](https://en.weibovideo.com).

## Fair use

The API reads what a logged-out visitor can see. It does not bypass logins, paywalls, DRM or region restrictions, and keys used to hammer the service or resell raw access get revoked. Only extract media you have the right to use.
