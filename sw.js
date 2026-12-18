// Service Worker：离线缓存整个拼音小乐园（页面、脚本、音频、视频、图标）
// 修改静态资源后把 VERSION 加一，用户下次联网打开会自动换新缓存
const VERSION = 'v2';
const CACHE = 'pinyin-playground-' + VERSION;
const ASSETS = [
  './',
  './index.html',
  './letters.js',
  './artic.js',
  './mouth.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './audio/an1.m4a',
  './audio/ang2.m4a',
  './audio/ban1.m4a',
  './audio/ban4.m4a',
  './audio/bang1.m4a',
  './audio/bang4.m4a',
  './audio/bei1.m4a',
  './audio/bie2.m4a',
  './audio/ca1.m4a',
  './audio/cai4.m4a',
  './audio/cao3.m4a',
  './audio/ceng2.m4a',
  './audio/cha1.m4a',
  './audio/chai2.m4a',
  './audio/chao3.m4a',
  './audio/chen2.m4a',
  './audio/cheng2.m4a',
  './audio/chong1.m4a',
  './audio/chong2.m4a',
  './audio/chu1.m4a',
  './audio/chuan2.m4a',
  './audio/chuang2.m4a',
  './audio/chun1.m4a',
  './audio/cong2.m4a',
  './audio/cu1.m4a',
  './audio/cun1.m4a',
  './audio/diu1.m4a',
  './audio/dui4.m4a',
  './audio/fen1.m4a',
  './audio/feng1.m4a',
  './audio/fin-a.m4a',
  './audio/fin-ai.m4a',
  './audio/fin-an.m4a',
  './audio/fin-ang.m4a',
  './audio/fin-ao.m4a',
  './audio/fin-e.m4a',
  './audio/fin-ei.m4a',
  './audio/fin-en.m4a',
  './audio/fin-eng.m4a',
  './audio/fin-er.m4a',
  './audio/fin-i.m4a',
  './audio/fin-ie.m4a',
  './audio/fin-in.m4a',
  './audio/fin-ing.m4a',
  './audio/fin-iu.m4a',
  './audio/fin-o.m4a',
  './audio/fin-ong.m4a',
  './audio/fin-ou.m4a',
  './audio/fin-u.m4a',
  './audio/fin-ui.m4a',
  './audio/fin-un.m4a',
  './audio/fin-v.m4a',
  './audio/fin-ve.m4a',
  './audio/fin-vn.m4a',
  './audio/gan3.m4a',
  './audio/gang3.m4a',
  './audio/guan1.m4a',
  './audio/guang1.m4a',
  './audio/huan2.m4a',
  './audio/huang2.m4a',
  './audio/init-b.m4a',
  './audio/init-c.m4a',
  './audio/init-ch.m4a',
  './audio/init-d.m4a',
  './audio/init-f.m4a',
  './audio/init-g.m4a',
  './audio/init-h.m4a',
  './audio/init-j.m4a',
  './audio/init-k.m4a',
  './audio/init-l.m4a',
  './audio/init-m.m4a',
  './audio/init-n.m4a',
  './audio/init-p.m4a',
  './audio/init-q.m4a',
  './audio/init-r.m4a',
  './audio/init-s.m4a',
  './audio/init-sh.m4a',
  './audio/init-t.m4a',
  './audio/init-w.m4a',
  './audio/init-x.m4a',
  './audio/init-y.m4a',
  './audio/init-z.m4a',
  './audio/init-zh.m4a',
  './audio/jin1.m4a',
  './audio/jin4.m4a',
  './audio/jing1.m4a',
  './audio/jing4.m4a',
  './audio/la4.m4a',
  './audio/lan2.m4a',
  './audio/lang2.m4a',
  './audio/lao3.m4a',
  './audio/lei4.m4a',
  './audio/li3.m4a',
  './audio/lian2.m4a',
  './audio/lie4.m4a',
  './audio/lin2.m4a',
  './audio/ling2.m4a',
  './audio/liu2.m4a',
  './audio/long2.m4a',
  './audio/lu2.m4a',
  './audio/lu4.m4a',
  './audio/lun2.m4a',
  './audio/lv2.m4a',
  './audio/lv4.m4a',
  './audio/mei4.m4a',
  './audio/mie4.m4a',
  './audio/min2.m4a',
  './audio/ming2.m4a',
  './audio/na4.m4a',
  './audio/nan2.m4a',
  './audio/nao3.m4a',
  './audio/nei4.m4a',
  './audio/ni3.m4a',
  './audio/nian2.m4a',
  './audio/niu2.m4a',
  './audio/nong2.m4a',
  './audio/nu3.m4a',
  './audio/nv3.m4a',
  './audio/pei2.m4a',
  './audio/pen2.m4a',
  './audio/peng2.m4a',
  './audio/pie3.m4a',
  './audio/pin1.m4a',
  './audio/ping2.m4a',
  './audio/qin1.m4a',
  './audio/qing1.m4a',
  './audio/san1.m4a',
  './audio/san3.m4a',
  './audio/sen1.m4a',
  './audio/shan1.m4a',
  './audio/shan3.m4a',
  './audio/shang1.m4a',
  './audio/shen1.m4a',
  './audio/sheng1.m4a',
  './audio/shi4.m4a',
  './audio/shu1.m4a',
  './audio/shui4.m4a',
  './audio/si4.m4a',
  './audio/su1.m4a',
  './audio/sui4.m4a',
  './audio/wan3.m4a',
  './audio/wang3.m4a',
  './audio/xin1.m4a',
  './audio/xing1.m4a',
  './audio/yin1.m4a',
  './audio/ying1.m4a',
  './audio/zai1.m4a',
  './audio/zan4.m4a',
  './audio/zao3.m4a',
  './audio/zao4.m4a',
  './audio/zhai1.m4a',
  './audio/zhan4.m4a',
  './audio/zhao3.m4a',
  './audio/zhao4.m4a',
  './audio/zhen1.m4a',
  './audio/zheng1.m4a',
  './audio/zhi3.m4a',
  './audio/zi3.m4a',
  './audio/zt-chi.m4a',
  './audio/zt-ci.m4a',
  './audio/zt-ri.m4a',
  './audio/zt-shi.m4a',
  './audio/zt-si.m4a',
  './audio/zt-wu.m4a',
  './audio/zt-ye.m4a',
  './audio/zt-yi.m4a',
  './audio/zt-yin.m4a',
  './audio/zt-ying.m4a',
  './audio/zt-yu.m4a',
  './audio/zt-yuan.m4a',
  './audio/zt-yue.m4a',
  './audio/zt-yun.m4a',
  './audio/zt-zhi.m4a',
  './audio/zt-zi.m4a',
  './videos/a.mp4',
  './videos/all.mp4',
  './videos/b.mp4',
  './videos/c.mp4',
  './videos/d.mp4',
  './videos/e.mp4',
  './videos/f.mp4',
  './videos/g.mp4',
  './videos/h.mp4',
  './videos/i.mp4',
  './videos/j.mp4',
  './videos/k.mp4',
  './videos/l.mp4',
  './videos/m.mp4',
  './videos/n.mp4',
  './videos/o.mp4',
  './videos/p.mp4',
  './videos/q.mp4',
  './videos/r.mp4',
  './videos/s.mp4',
  './videos/t.mp4',
  './videos/u.mp4',
  './videos/v.mp4',
  './videos/w.mp4',
  './videos/x.mp4',
  './videos/y.mp4',
  './videos/z.mp4'
];
const MEDIA_RE = /\.(m4a|mp4|png|svg)$/i;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('pinyin-playground-') && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 带 Range 的媒体请求（如视频拖动）优先走网络
  if (req.headers.has('range')) {
    e.respondWith(fetch(req).catch(() => caches.match(url.pathname, { ignoreSearch: true })));
    return;
  }
  if (MEDIA_RE.test(url.pathname)) {
    // 音频/视频/图标：缓存优先，联网时顺手更新
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
  } else {
    // 页面/脚本/清单：网络优先，离线时回退到缓存
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(async () => {
        const hit = await caches.match(req);
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      })
    );
  }
});
