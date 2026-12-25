/* «كل مشاريعي» (#works): replaces the first version in features.js. Data: works-data.js. Also adds a band on the home page. */
(function () {
const T = window.TW, D = window.TW_WORKS; if (!T || !D) return;
const { V, after, esc, ic, icBox } = T;
const TG = (window.WALID || {}).telegram || 'https://t.me/+xH5KPuhz9GllZDVk';
/* a card whose page is missing is shown as «قيد الإعداد», never as a dead link */
const ready = p => !!(p.url || p.ask || (p.route && V[p.route]));
const all = () => D.flatMap(g => g.L);

const CSS = `<style id="wk-css">
.wk-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 22px}
.wk-bar button{border:1.5px solid var(--line);background:#fff;color:#1F2F5C;border-radius:99px;min-height:44px;padding:8px 18px;font:700 15px var(--disp);cursor:pointer}
.wk-bar button[aria-pressed=true]{background:#1F2F5C;border-color:#1F2F5C;color:#fff}
.wk-bar button:focus-visible{outline:3px solid #F39200;outline-offset:2px}
.wk-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:14px;margin-bottom:32px;align-items:start}
.wk-c{display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px;box-shadow:0 8px 22px rgba(31,47,92,.07)}
.wk-c>img{width:100%;height:170px;object-fit:cover;border-radius:12px;background:#F6F8FC}.wk-c>img.cv{object-fit:contain}
.wk-t{display:flex;align-items:center;gap:12px}.wk-t h3{margin:0;font-size:17px;line-height:1.45}.wk-t .ic{flex:none;margin:0}
.wk-c p{margin:0;font-size:15px;color:var(--mut)}
.wk-s{display:flex;flex-wrap:wrap;gap:6px}.wk-s span{border-radius:99px;padding:2px 11px;font-size:13px;font-weight:700;background:#E6F5E1;color:#2F6B2B}.wk-s .u{background:#FFF1DC;color:#8A5000}.wk-s .w{background:#EEF1F8;color:#1F2F5C}
.wk-c .btn{margin-top:auto;align-self:flex-start}
.wk-home{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}.wk-home h2{margin:0}.wk-home p{margin:4px 0 0}
</style>`;
const card = p => { const r = ready(p), cover = /cover/.test(p.img || '');
  const go = p.url ? `<a class="btn p sm" href="${esc(p.url)}" target="_blank" rel="noopener">افتح</a>`
    : r && p.route ? `<a class="btn p sm" href="#${p.route}">اكتشف</a>`
    : r ? `<button class="btn p sm" type="button" data-title="اطلب معاينة" data-contact="${esc(`مرحباً، أرغب في معاينة: ${p.t}.`)}">اطلب معاينة</button>`
    : `<a class="btn ghost sm" href="${esc(TG)}" target="_blank" rel="noopener">أعلمني عند الصدور</a>`;
  return `<article class="wk-c">${p.img ? `<img${cover ? ' class="cv"' : ''} src="${esc(p.img)}" alt="" loading="lazy">` : ''}<div class="wk-t">${icBox(p.i, p.c)}<h3>${esc(p.t)}</h3></div><p>${esc(p.d)}</p>
    <div class="wk-s"><span class="${r ? '' : 'u'}">${r ? 'متاح الآن' : 'قيد الإعداد'}</span>${p.for ? `<span class="w">${esc(p.for)}</span>` : ''}</div>${go}</article>`; };
const list = (k, s) => D.filter(g => k === 'all' || g.k === k).map(g => { const L = g.L.filter(p => !s || ready(p)).sort((a, b) => ready(b) - ready(a)); return L.length ? `<h2>${esc(g.n)}</h2><div class="wk-g">${L.map(card).join('')}</div>` : ''; }).join('');

V.works = () => CSS + T.head('كل مشاريعي', 'أعمالي', `منصات وكتب وبرامج من إعداد ${esc('تابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي')}.`) +
  `<section class="band" style="padding-top:22px"><div class="wrap"><div class="wk-bar" role="group" aria-label="تصفية المشاريع">${[['all', 'الكل']].concat(D.map(g => [g.k, g.n])).map(([k, n], i) => `<button type="button" data-wk="${k}" aria-pressed="${!i}">${esc(n)}</button>`).join('')}<button type="button" id="wk-now" aria-pressed="false">المتاح الآن فقط</button></div>
  <div id="wk-list">${list('all', false)}</div>
  <p class="note">هذه المواد تثقيفية وتطبيقية، ولا تُغني عن التقييم أو العلاج مع مختص.</p></div></section>`;
after.works = () => { let k = 'all', s = false; const bs = [...document.querySelectorAll('[data-wk]')], now = document.getElementById('wk-now');
  const draw = () => { document.getElementById('wk-list').innerHTML = list(k, s); };
  bs.forEach(b => b.onclick = () => { k = b.dataset.wk; bs.forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  now.onclick = () => { s = !s; now.setAttribute('aria-pressed', s); draw(); }; };

const oh = V.home;
V.home = (...a) => { const h = oh(...a), n = all().length, band = CSS + `<section class="band" id="wk-band" style="padding:18px 0"><div class="wrap"><div class="card wk-home"><div><h2>كل مشاريعي</h2><p class="muted">${n} مشروعاً بين منصات وكتب وبرامج، منها ${all().filter(ready).length} متاحة الآن.</p></div><a class="btn p" href="#works">${ic('layers')} اكتشف المشاريع</a></div></div></section>`;
  const i = h.indexOf('<section class="band tend"'); return i > 0 ? h.slice(0, i) + band + h.slice(i) : h + band; };
})();
