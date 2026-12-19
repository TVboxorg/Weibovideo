'use strict';
const API = 'https://www.weibovideo.com/api/parse.php?url=';
const FREE_DAILY = 10;
const zh = (navigator.language || 'en').toLowerCase().startsWith('zh');
const T = zh ? {
  tagline: '微博 · 小红书 · B站 · 抖音',
  url: '视频链接', ph: '粘贴视频链接…', parse: '解析并下载', parsing: '解析中…',
  quota: (u) => `免费版今日已用 ${u}/${FREE_DAILY} 次`,
  quotaFull: '今日免费次数已用完，明天再来，或去网站继续下载。',
  needUrl: '先粘贴一个视频链接', fail: '解析失败，换个链接试试', net: '网络错误，稍后再试',
  download: '下载', image: '图片', proT: 'Pro：批量下载', proD: '多链接排队，自动保存原画质。',
  proB: '即将上线', guide: '使用教程', current: '读取当前页面'
} : {
  tagline: 'Weibo · Xiaohongshu · Bilibili · Douyin',
  url: 'Video link', ph: 'Paste a video link…', parse: 'Parse & Download', parsing: 'Parsing…',
  quota: (u) => `Free plan: ${u}/${FREE_DAILY} used today`,
  quotaFull: 'Daily free limit reached. Try again tomorrow or use the website.',
  needUrl: 'Paste a video link first', fail: 'Could not parse this link', net: 'Network error, try again',
  download: 'Download', image: 'Image', proT: 'Pro: Batch download',
  proD: 'Queue multiple links, auto-save in original quality.',
  proB: 'Coming soon', guide: 'Guides', current: 'Use current tab'
};
const $ = (id) => document.getElementById(id);
const store = (typeof chrome !== 'undefined' && chrome.storage) ? chrome.storage.local : null;

function applyLang() {
  $('tagline').textContent = T.tagline;
  $('lbl-url').textContent = T.url;
  $('url').placeholder = T.ph;
  $('btn-parse').textContent = T.parse;
  $('btn-current').title = T.current;
  $('pro-title').textContent = T.proT;
  $('pro-desc').textContent = T.proD;
  $('btn-pro').textContent = T.proB;
  $('lnk-guide').textContent = T.guide;
}

async function getQuota() {
  const today = new Date().toISOString().slice(0, 10);
  if (!store) return { day: today, used: 0 };
  const v = await store.get('quota');
  const q = v.quota || { day: today, used: 0 };
  return q.day === today ? q : { day: today, used: 0 };
}
async function bumpQuota() {
  const q = await getQuota();
  q.used += 1;
  if (store) await store.set({ quota: q });
  $('quota').textContent = T.quota(q.used);
  return q;
}

async function fillCurrentTab() {
  if (typeof chrome === 'undefined' || !chrome.tabs) return;
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url && /^https?:/.test(tab.url)) $('url').value = tab.url;
  } catch (e) { /* activeTab not granted yet */ }
}

function setStatus(msg, err) {
  const s = $('status');
  s.textContent = msg || '';
  s.className = err ? 'err' : '';
}

function render(data) {
  $('result').hidden = false;
  $('title').textContent = data.title || '';
  const thumb = $('thumb');
  if (data.thumbnail) { thumb.src = data.thumbnail; thumb.hidden = false; }
  else thumb.hidden = true;

  const box = $('formats');
  box.innerHTML = '';
  const fmts = Array.isArray(data.formats) && data.formats.length
    ? data.formats
    : [{ quality: 'Video', url: data.download_url || data.video_url }];
  for (const f of fmts) {
    const url = f.url || f.download_url || f.video_url;
    if (!url) continue;
    const row = document.createElement('div');
    row.className = 'fmt';
    const label = document.createElement('span');
    label.textContent = f.quality || f.label || f.format || 'Video';
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = T.download;
    row.append(label, a);
    box.appendChild(row);
  }

  const imgs = $('images');
  imgs.innerHTML = '';
  for (const src of (data.images || [])) {
    const a = document.createElement('a');
    a.href = src; a.target = '_blank'; a.rel = 'noopener';
    const im = document.createElement('img');
    im.src = src; im.alt = T.image;
    a.appendChild(im);
    imgs.appendChild(a);
  }
}

async function parse() {
  const url = $('url').value.trim();
  if (!url) return setStatus(T.needUrl, true);
  const q = await getQuota();
  if (q.used >= FREE_DAILY) return setStatus(T.quotaFull, true);
  const btn = $('btn-parse');
  btn.disabled = true; btn.textContent = T.parsing; setStatus('');
  try {
    const r = await fetch(API + encodeURIComponent(url));
    const j = await r.json();
    if (!j.success || !j.data) throw new Error(j.message || T.fail);
    await bumpQuota();
    render(j.data);
  } catch (e) {
    setStatus(e.message && e.message !== 'Failed to fetch' ? e.message : T.net, true);
  } finally {
    btn.disabled = false; btn.textContent = T.parse;
  }
}

applyLang();
getQuota().then((q) => { $('quota').textContent = T.quota(q.used); });
fillCurrentTab();
$('btn-parse').addEventListener('click', parse);
$('btn-current').addEventListener('click', fillCurrentTab);
$('url').addEventListener('keydown', (e) => { if (e.key === 'Enter') parse(); });
$('btn-pro').addEventListener('click', () => setStatus(T.proB));
