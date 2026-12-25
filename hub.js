/* «كل منتجاتنا وخدماتنا» (#offers): one place for every offering on the platform, read live from the existing data
   (WALID.products / services, booklets planners TW_BK via BKR + TW_PD, workbooks TW_WB, free interactive programmes),
   split into «جاهز الآن» and «قريباً» with filters. Plus the Telegram community everywhere: floating button, footer link,
   and a community band on the hub, panic/anxiety, wounds and recovery pages. */
(function () {
const T = window.TW; if (!T) return;
const V = T.V, after = T.after, esc = T.esc;
const W = window.WALID || {};
const TG = W.telegram || 'https://t.me/+xH5KPuhz9GllZDVk';
const snd = k => { try { T.sfx && T.sfx(k); } catch (e) { } };

/* ---- animated duotone badges (same family as the wounds map) ---- */
const G = {
  book: '<path class="m" d="M8 8c6-2 11-1 16 3v29c-5-4-10-5-16-3z"/><path class="a" d="M40 8c-6-2-11-1-16 3v29c5-4 10-5 16-3z"/>',
  plan: '<rect class="m" x="10" y="6" width="28" height="36" rx="4"/><rect fill="#fff" x="14" y="12" width="20" height="26" rx="2"/><path class="s" d="M17 19l2 2 4-4M17 29l2 2 4-4"/>',
  note: '<rect class="m" x="9" y="5" width="30" height="38" rx="4"/><path class="s" style="stroke:#fff" d="M15 14h18M15 21h18M15 28h12"/><circle class="a" cx="33" cy="35" r="6"/>',
  people: '<circle class="a" cx="33" cy="15" r="6"/><path class="a" d="M22 40c0-7 5-12 11-12s11 5 11 12z"/><circle class="m" cx="17" cy="17" r="7"/><path class="m" d="M4 42c0-8 6-14 13-14s13 6 13 14z"/>',
  hands: '<path class="a" d="M24 27s-8-5-8-11a4.5 4.5 0 0 1 8-2.5 4.5 4.5 0 0 1 8 2.5c0 6-8 11-8 11z"/><path class="m" d="M3 28c3-1 6 0 8 2l7 7h6v5H15L5 34zM45 28c-3-1-6 0-8 2l-7 7h-6v5h9l10-8z"/>',
  play: '<circle class="m" cx="24" cy="24" r="19"/><path fill="#fff" d="M20 15l13 9-13 9z"/>',
  tg: '<circle fill="#29A9EB" cx="24" cy="24" r="20"/><path fill="#fff" d="M12 23l22-9c1-.4 2 .4 1.7 1.6l-3.7 17.6c-.3 1.2-1.6 1.6-2.5.9l-6-4.5-3 2.9c-.4.4-1 .2-1.1-.4l-.6-5.6 11-10-13.6 8.3-5.2-1.7c-1.1-.4-1.1-1.8 0-2.1z"/>',
  clock: '<circle class="m" cx="24" cy="24" r="19"/><circle fill="#fff" cx="24" cy="24" r="14"/><path class="s" d="M24 15v10l6 4"/>'
};
const B = (n, c) => `<span class="of-b" style="--c:${c}" aria-hidden="true"><svg viewBox="0 0 48 48">${G[n] || G.book}</svg></span>`;

const CATS = [['all', 'الكل'], ['free', 'برامج مجانية'], ['booklet', 'كتيّبات'], ['book', 'كتب وأدلّة'], ['planner', 'مخطّطات التعافي'], ['workbook', 'دفاتر وبروتوكولات'], ['service', 'جلسات وبرامج']];
const CATN = Object.fromEntries(CATS);
const STN = { available: 'متاح للشراء', open: 'مفتوح الآن', free: 'مجاني ومتاح', soon: 'قريباً', in_progress: 'قيد الإعداد', unavailable: 'غير متاح مؤقتاً' };
const topicName = id => ((W.topics || []).find(t => t.id === id) || {}).name || '';

function collect() {
  const L = [];
  [['#wounds-map', 'خريطة جروح الطفولة التفاعلية', 'جدول شامل، بئر، تصفية نفسية، موجة الرغبة، أوراق عمل.', 'جروح الطفولة'],
   ['#anx', 'برنامج نوبات الهلع والقلق', 'دورة الهلع، تقييم، يوميات النوبات، تعرّض داخلي، «نوبة الآن».', 'نوبات الهلع'],
   ['#adhd', 'برنامج فرط الحركة وتشتّت الانتباه (ADHD)', 'لكل الأعمار: قياس قبل وأثناء وبعد، أدوات للأولياء والمعلّمين والبالغين.', 'فرط الحركة'],
   ['#pr', 'برنامج التعافي من الاستخدام القهري للإباحية', 'صفحة تفاعلية بمنهج CBT و ACT ومنع الانتكاس.', 'الإدمانات'],
   ['#program', 'برنامج جروح الطفولة', 'مسار تعليمي منظّم من الفهم إلى التطبيق.', 'جروح الطفولة']]
    .forEach(([h, t, d, tp]) => { if (V[h.slice(1)]) L.push({ cat: 'free', st: 'free', t, d, tp, href: h, icon: 'play', c: '#4F9A3A' }); });
  (W.products || []).forEach(p => L.push({ cat: p.type === 'booklet' ? 'booklet' : 'book', st: p.status, t: p.title, d: p.subtitle || p.benefit || '', tp: topicName(p.topic),
    href: p.status === 'available' ? `#shelf` : '#shelf', cover: p.cover, icon: 'book', c: '#8A4FA8', tag: p.interactive ? 'نسخة تفاعلية' : '' }));
  const R = window.BKR, P = window.TW_PD;
  if (R && P && R.list) R.list().forEach(id => { const c = P.byId(id) || {}; L.push({ cat: 'planner', st: 'available', t: `مخطّط التعافي العملي: ${c.n || id}`, d: 'جلسة أولى مجانية تفاعلية، والمخطّط الكامل يُسلَّم بعد الطلب.', tp: c.n || '', href: '#bk-' + id, icon: 'plan', c: '#DD8A2E' }); });
  (window.TW_WB || []).forEach(w => L.push({ cat: 'workbook', st: 'available', t: w.title, d: w.subtitle || '', tp: w.kind === 'pro' ? 'للمختصّين' : 'للمسترشد', href: V['wb-' + w.id] ? '#wb-' + w.id : '#workbooks', cover: w.cover, icon: 'note', c: '#2B4C9B' }));
  (W.services || []).forEach(s => L.push({ cat: 'service', st: s.status === 'open' ? 'open' : s.status === 'closed' ? 'unavailable' : s.status, t: s.title, d: s.goals ? [].concat(s.goals).slice(0, 2).join(' · ') : '', tp: s.topic ? topicName(s.topic) : '',
    href: s.kind === 'individual' ? '#services' : '#events', icon: s.kind === 'individual' ? 'hands' : 'people', c: '#2E8C8A', tg: s.register === 'telegram' }));
  return L;
}
const ready = x => ['available', 'open', 'free'].includes(x.st);

const CSS = `<style id="of-css">
.of-b{--c:#2B4C9B;width:46px;height:46px;flex:none;border-radius:50%;display:inline-grid;place-items:center;background:#F3F5FB;background:radial-gradient(circle at 30% 25%,#fff,color-mix(in srgb,var(--c) 16%,#fff) 70%);box-shadow:0 4px 12px color-mix(in srgb,var(--c) 22%,transparent)}
.of-b svg{width:64%;height:64%;filter:drop-shadow(0 2px 2px rgba(20,33,61,.18));animation:ofBob 3s ease-in-out infinite}.of-b .m{fill:var(--c)}.of-b .a{fill:#F2B233}.of-b .s{fill:none;stroke:var(--c);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
@keyframes ofBob{50%{transform:translateY(-2px) scale(1.04)}}
.of-kpi{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0 4px}.of-kpi div{background:#fff;border-radius:18px;padding:10px 18px;box-shadow:0 6px 18px rgba(31,47,92,.08);text-align:center}.of-kpi b{display:block;font:900 26px var(--disp);color:var(--c)}
.of-bar{display:flex;flex-direction:column;gap:10px;align-items:center;margin:6px 0 16px}
.of-seg{display:inline-flex;background:#EEF1F8;border-radius:99px;padding:4px;flex-wrap:wrap;justify-content:center}.of-seg button{border:0;background:transparent;border-radius:99px;padding:8px 14px;font:800 14px var(--body);color:#1F2F5C;cursor:pointer}.of-seg button[aria-pressed=true]{background:#1F2F5C;color:#fff}
.of-chips{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.of-chips button{border:1.5px solid #DDE3EE;background:#fff;border-radius:99px;padding:6px 12px;font:700 13.5px var(--body);color:#1F2F5C;cursor:pointer}.of-chips button[aria-pressed=true]{border-color:#3C6FE0;background:#EAF1FD}
.of-h{display:flex;align-items:center;gap:10px;margin:22px 0 10px}.of-h h2{margin:0}.of-h span{border-radius:99px;padding:3px 12px;font-weight:800;font-size:13px}
.of-g{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
.of-c{display:flex;flex-direction:column;gap:8px;background:#fff;border-radius:20px;padding:14px;box-shadow:0 8px 22px rgba(31,47,92,.07);border:1px solid #EEF0F6;border-top:5px solid var(--c);animation:ofIn .5s both;position:relative}
html[data-theme=dark] .of-c{background:#1d2340;border-color:#2c3560}
.of-c.up{background:linear-gradient(#fff,#FAFBFE)}.of-c.up::after{content:"";position:absolute;inset:0;border-radius:20px;pointer-events:none;background:repeating-linear-gradient(135deg,transparent 0 14px,rgba(31,47,92,.025) 14px 28px)}
@keyframes ofIn{from{opacity:0;transform:translateY(10px)}}
.of-top{display:flex;gap:10px;align-items:center}.of-top h3{margin:0;font-size:16px;line-height:1.45}.of-c p{margin:0;font-size:14px;color:var(--mut)}
.of-cov{width:100%;max-height:220px;object-fit:contain;border-radius:12px;background:#F6F8FC}
.of-tags{display:flex;gap:6px;flex-wrap:wrap}.of-tags span{font-size:12px;font-weight:800;border-radius:99px;padding:2px 10px;background:#F1F3F8;color:#1F2F5C}.of-tags .st-r{background:#E6F5E1;color:#2F7A2B}.of-tags .st-u{background:#FFF1DC;color:#9A5B00}
.of-c .btn{margin-top:auto;align-self:flex-start}
.of-tg{display:flex;gap:14px;align-items:center;flex-wrap:wrap;border-radius:22px;padding:14px 16px;background:linear-gradient(135deg,#E7F5FD,#EEF3FF);border:1px solid #CFE8F7}
.of-tg h3{margin:0}.of-tg p{margin:2px 0 0;font-size:14px;color:var(--mut)}.of-tg a.btn{margin-inline-start:auto;background:#29A9EB;color:#fff;border-color:#29A9EB}
.tgfab{position:fixed;bottom:84px;left:18px;z-index:75;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:#29A9EB;box-shadow:0 10px 26px rgba(41,169,235,.35);transition:transform .2s}.tgfab:hover{transform:scale(1.06)}.tgfab svg{width:58%;height:58%}
@media(max-width:600px){.tgfab{bottom:80px;width:50px;height:50px}}
@media(prefers-reduced-motion:reduce){.of-b svg,.of-c{animation:none}}
</style>`;

const tgBand = (title, text) => `<section class="band" style="padding:10px 0"><div class="wrap"><div class="of-tg">${B('tg', '#29A9EB')}<div><h3>${title}</h3><p>${text}</p></div><a class="btn" href="${esc(TG)}" target="_blank" rel="noopener">انضم إلى مجتمعنا على تيليغرام</a></div></div></section>`;
const card = x => { const r = ready(x);
  return `<article class="of-c${r ? '' : ' up'}" style="--c:${x.c}">${x.cover ? `<img class="of-cov" src="${esc(x.cover)}" alt="" loading="lazy">` : ''}
  <div class="of-top">${B(x.icon, x.c)}<h3>${esc(x.t)}</h3></div>${x.d ? `<p>${esc(x.d)}</p>` : ''}
  <div class="of-tags"><span class="${r ? 'st-r' : 'st-u'}">${STN[x.st] || x.st}</span><span>${CATN[x.cat]}</span>${x.tp ? `<span>${esc(x.tp)}</span>` : ''}${x.tag ? `<span>${esc(x.tag)}</span>` : ''}</div>
  ${r ? `<a class="btn sm" href="${x.href}">${x.st === 'free' ? 'ابدأ الآن مجاناً' : x.cat === 'service' ? 'التفاصيل والحجز' : 'اكتشف واطلب'}</a>`
      : `<a class="btn g sm" href="${esc(TG)}" target="_blank" rel="noopener">أعلمني عند الصدور (تيليغرام)</a>`}</article>`; };


/* ---- specialised programmes, step by step (each step links to what already exists; missing items say «قيد الإعداد») ---- */
const sc = sl => { const s = T.scaleBy && T.scaleBy(sl); if (!s) return null; return [T.hasItems && T.hasItems(s) ? '#test-' + sl : '#scale-' + sl, s.code || sl]; };
const bk = id => { const R = window.BKR, P = window.TW_PD; if (!R || !R.list || !R.list().includes(id)) return null; return ['#bk-' + id, 'مخطّط التعافي: ' + (((P && P.byId(id)) || {}).n || id)]; };
const wb = id => { const w = (window.TW_WB || []).find(x => x.id === id); return w ? [V['wb-' + id] ? '#wb-' + id : '#workbooks', w.title] : null; };
const rt = (r, t) => V[r] ? ['#' + r, t] : null;
const PROGS = () => [
  ['adhd', 'فرط الحركة وتشتّت الانتباه ADHD', '#E5A11B', [
    ['افهم وقِس', [rt('adhd', 'برنامج ADHD الكامل لكل الأعمار'), rt('library', 'مكتبة المقاييس')]],
    ['قيّم نفسك', [sc('asrs'), sc('snap-iv'), sc('nichq-vanderbilt')]],
    ['تدرّب', [rt('waiting', 'قاعة تدريب الوظائف التنفيذية')]],
    ['المنتج المرافق', [], 'دليل ADHD العملي: قيد الإعداد'],
    ['المرافقة', [['#services', 'جلسة فردية أونلاين']]]]],
  ['panic', 'نوبات الهلع والقلق', '#2E8BD6', [
    ['افهم وتدرّب', [rt('anx', 'برنامج الهلع والقلق الكامل')]],
    ['قيّم نفسك', [sc('gad-7'), sc('dass-21')]],
    ['إسعاف فوري', [rt('cards', 'بطاقة الإسعاف: نوبة الهلع'), rt('breathe', 'أداة التنفّس')]],
    ['المنتج المرافق', [bk('anxiety'), wb('topics')]],
    ['المرافقة', [['#services', 'جلسة فردية أونلاين']]]]],
  ['trauma', 'الصدمة النفسية', '#8A4FA8', [
    ['افهم', [rt('emdr', 'EMDR: علاج الصدمة'), rt('wounds', 'منصة جروح الطفولة')]],
    ['قيّم نفسك', [sc('pcl-5'), sc('ies-r'), sc('ace')]],
    ['تهدئة وأمان', [rt('relax', 'مساحة الاسترخاء'), rt('breathe', 'أداة التنفّس')]],
    ['المنتج المرافق', [bk('trauma'), wb('wounds')]],
    ['المرافقة', [['#services', 'جلسة فردية (CBT / EMDR)']]]]],
  ['pd', 'اضطرابات الشخصية', '#1F2F5C', [
    ['افهم', [rt('schema', 'العلاج بالمخططات'), rt('dbt', 'العلاج الجدلي السلوكي DBT')]],
    ['قيّم نفسك', [sc('pid-5'), sc('ders-18')]],
    ['تمرّن', [rt('quiz', 'اختبار القناع والقيم'), rt('worksheets', 'أوراق العمل')]],
    ['المنتج المرافق', ['borderline', 'avoidant', 'dependent', 'narcissistic', 'ocpd', 'histrionic', 'paranoid', 'schizoid', 'schizotypal', 'antisocial'].map(bk).concat([wb('schema'), wb('dbt')])],
    ['المرافقة', [['#services', 'جلسة فردية أونلاين']]]]]];
const PCSS = `<style id="pg-css">.pg-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px}.pg-tabs button{border:2px solid var(--c);background:#fff;color:var(--c);border-radius:16px;padding:10px 6px;font:800 14px/1.3 var(--disp);cursor:pointer;min-height:58px}.pg-tabs button[aria-pressed=true]{background:var(--c);color:#fff}
.pg-steps{list-style:none;margin:0;padding:0;display:grid;gap:8px;counter-reset:pg}.pg-steps li{display:grid;grid-template-columns:40px 1fr;gap:10px;align-items:start;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 4px 14px rgba(31,47,92,.06);animation:ofIn .45s both;animation-delay:calc(var(--k) * 80ms)}
.pg-steps li::before{counter-increment:pg;content:counter(pg);width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#fff;font-weight:900}.pg-steps b{display:block;color:#1F2F5C;margin-bottom:4px}
.pg-steps .lk{display:flex;flex-wrap:wrap;gap:6px}.pg-steps .lk a{border-radius:99px;padding:4px 10px;background:#F1F4FA;color:#1F2F5C;font-weight:700;font-size:13px;text-decoration:none}.pg-steps .lk a:hover{background:#E2EAFB}.pg-steps .lk .soon{border-radius:99px;padding:4px 10px;background:#FFF1DC;color:#9A5B00;font-weight:700;font-size:13px}
@media(max-width:600px){.pg-tabs{grid-template-columns:1fr 1fr}}</style>`;
const progBlock = () => { const P = PROGS(); return PCSS + `<div class="card" style="margin-bottom:18px"><h2 style="margin-top:0">برامج متخصّصة خطوة بخطوة</h2><p class="small muted" style="margin-top:0">لكل برنامج مسار واحد: افهم ← قيّم نفسك ← تدرّب ← المنتج المرافق ← المرافقة الفردية.</p>
  <div class="pg-tabs" role="group">${P.map((p, i) => `<button type="button" data-pg="${i}" aria-pressed="${!i}" style="--c:${p[2]}">${p[1]}</button>`).join('')}</div><div id="pg-out"></div></div>`; };
const progDraw = i => { const p = PROGS()[i], o = document.getElementById('pg-out'); if (!o) return;
  o.innerHTML = `<ol class="pg-steps" style="--c:${p[2]}">${p[3].map((s, k) => { const L = (s[1] || []).filter(Boolean); return `<li style="--k:${k}"><div><b>${s[0]}</b><div class="lk">${L.map(l => `<a href="${l[0]}">${T.esc(l[1])}</a>`).join('')}${!L.length ? `<span class="soon">${T.esc(s[2] || 'قيد الإعداد')}</span>` : ''}</div></div></li>`; }).join('')}</ol>`; };
V.offers = () => { const L = collect(), nr = L.filter(ready).length;
  return T.head('كل منتجاتنا وخدماتنا', 'المتجر', 'كل ما تقدّمه المنصة في مكان واحد: ما هو جاهز الآن، وما يُحضَّر قريباً.') + CSS +
  `<section class="band"><div class="wrap">${progBlock()}<div class="of-kpi"><div style="--c:#2F7A2B"><b>${nr}</b>جاهز الآن</div><div style="--c:#9A5B00"><b>${L.length - nr}</b>قريباً / قيد الإعداد</div><div style="--c:#29A9EB"><b>${B('tg', '#29A9EB')}</b>مجتمع تيليغرام</div></div>
  <div class="of-bar"><div class="of-seg" role="group" aria-label="الحالة"><button type="button" data-ofs="all" aria-pressed="true">الكل</button><button type="button" data-ofs="r" aria-pressed="false">جاهز الآن</button><button type="button" data-ofs="u" aria-pressed="false">قريباً</button></div>
  <div class="of-chips" role="group" aria-label="النوع">${CATS.map(([k, n], i) => `<button type="button" data-ofc="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div></div>
  <div id="of-list"></div><p class="small muted" style="text-align:center;margin-top:18px">الضغط على «اطلب» لا يعني الدفع: تُرسَل تفاصيل الدفع يدوياً بعد الطلب، ولا نطلب أبداً كلمات سرّ أو رموز تحقّق.</p></div></section>` +
  tgBand('مجتمعنا النفسي على تيليغرام', 'إعلانات الكتب الجديدة والويبنارات والبرامج أولاً بأول، ومحتوى تثقيفي مجاني.'); };
after.offers = () => { const L = collect(); let s = 'all', c = 'all';
  progDraw(0); document.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-pg]').forEach(x => x.setAttribute('aria-pressed', x === b)); snd('tap'); progDraw(+b.dataset.pg); });
  const draw = () => { const F = L.filter(x => (c === 'all' || x.cat === c) && (s === 'all' || (s === 'r') === ready(x)));
    const R = F.filter(ready), U = F.filter(x => !ready(x));
    document.getElementById('of-list').innerHTML = (R.length ? `<div class="of-h"><h2>جاهز الآن</h2><span style="background:#E6F5E1;color:#2F7A2B">${R.length}</span></div><div class="of-g">${R.map(card).join('')}</div>` : '') +
      (U.length ? `<div class="of-h"><h2>قريباً وقيد الإعداد</h2><span style="background:#FFF1DC;color:#9A5B00">${U.length}</span></div><p class="small muted" style="margin:0 0 10px">انضم إلى تيليغرام لتصلك الإعلانات عند الصدور. لا مواعيد ولا أسعار قبل الإعلان الرسمي.</p><div class="of-g">${U.map(card).join('')}</div>` : '') ||
      '<p class="muted" style="text-align:center">لا توجد عناصر بهذا التصفية.</p>'; };
  document.querySelectorAll('[data-ofs]').forEach(b => b.onclick = () => { s = b.dataset.ofs; document.querySelectorAll('[data-ofs]').forEach(x => x.setAttribute('aria-pressed', x === b)); snd('tap'); draw(); });
  document.querySelectorAll('[data-ofc]').forEach(b => b.onclick = () => { c = b.dataset.ofc; document.querySelectorAll('[data-ofc]').forEach(x => x.setAttribute('aria-pressed', x === b)); snd('tap'); draw(); });
  draw(); };

/* ---- Telegram everywhere ---- */
function tgFab() { if (document.getElementById('tgfab')) return; if (!document.getElementById('of-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const a = document.createElement('a'); a.id = 'tgfab'; a.className = 'tgfab'; a.href = TG; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'انضم إلى مجتمعنا على تيليغرام'); a.title = 'مجتمعنا على تيليغرام';
  a.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${G.tg.replace('fill="#29A9EB"', 'fill="none"')}</svg>`; document.body.appendChild(a); }
function tgFoot() { const f = document.querySelector('#foot .fct'); if (!f || f.querySelector('[data-tgf]')) return;
  f.insertAdjacentHTML('beforeend', `<a data-tgf href="${esc(TG)}" target="_blank" rel="noopener"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">${G.tg}</svg><span>مجتمع تيليغرام</span></a>`); }
const boot = () => { tgFab(); tgFoot(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 50)); else setTimeout(boot, 50);
window.addEventListener('hashchange', () => setTimeout(tgFoot, 60));

/* community band + offers link on the pages people stay on */
const BANDS = { anx: ['مجتمع الدعم: الهلع والقلق', 'تمارين وتذكيرات ومستجدّات البرنامج، ومساحة آمنة تقرأ فيها أنك لست وحدك.'],
  'wounds-map': ['تابع رحلة التعافي معنا', 'إعلانات الكتيّبات والويبنارات حول جروح الطفولة أولاً بأول.'],
  wounds: ['انضم إلى مجتمع جروح الطفولة', 'محتوى مجاني، وإعلانات الويبنار والبرنامج عند فتح التسجيل.'],
  pr: ['مجتمع التعافي', 'دعم مستمرّ ومستجدّات الدليل التفاعلي عند صدوره.'], shelf: ['لا تفوّت الإصدارات القادمة', 'أول من يعلم بصدور الكتب الجديدة.'], events: null };
Object.keys(BANDS).forEach(k => { const b = BANDS[k]; if (!b || !V[k]) return; const o = V[k];
  V[k] = (...a) => o(...a) + `<section class="band" style="padding:4px 0"><div class="wrap" style="text-align:center"><a class="btn g sm" href="#offers">كل منتجاتنا وخدماتنا: الجاهز والقادم</a></div></section>` + (document.getElementById('of-css') ? '' : CSS) + tgBand(b[0], b[1]); });

/* ---- home hero: one even grid of equal service tiles (icon above title) ---- */
const TI = {
  chat: '<path class="m" d="M6 8h36a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H20l-9 8v-8H6a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z"/><circle fill="#fff" cx="15" cy="21" r="2.6"/><circle fill="#fff" cx="24" cy="21" r="2.6"/><circle fill="#fff" cx="33" cy="21" r="2.6"/>',
  mask: '<path class="m" d="M6 10c12-6 24-6 36 0 0 18-8 30-18 30S6 28 6 10z"/><path fill="#fff" d="M12 18c3-2 7-2 9 1-3 3-7 3-9-1zM27 19c2-3 6-3 9-1-2 4-6 4-9 1z"/><path class="s" style="stroke:#fff;stroke-width:2.6" d="M17 30c4 3 10 3 14 0"/>',
  test: '<rect class="m" x="9" y="5" width="30" height="38" rx="4"/><rect fill="#fff" x="13" y="11" width="22" height="28" rx="2"/><path class="s" d="M17 18l2 2 4-4M17 27l2 2 4-4"/><path class="s" style="stroke-width:2" d="M26 18h6M26 27h6"/><circle class="a" cx="36" cy="38" r="6"/>',
  pulse: '<path class="m" d="M24 42S6 31 6 18a9 9 0 0 1 18-4 9 9 0 0 1 18 4c0 13-18 24-18 24z"/><path class="s" style="stroke:#fff;stroke-width:2.8" d="M9 24h8l3-6 4 11 3-7h12"/>',
  sprout: '<path class="s" d="M24 42V22"/><path class="m" d="M24 26c-9 0-14-6-14-13 8 0 14 5 14 13z"/><path class="a" d="M24 22c0-8 6-13 14-13 0 7-5 13-14 13z"/><path class="s" d="M14 42h20"/>',
  bag: '<path class="m" d="M9 16h30l-2 24a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z"/><path class="s" style="stroke-width:3.5" d="M17 20v-6a7 7 0 0 1 14 0v6"/><path class="a" d="M20 29h8v6h-8z"/>',
  compass: '<circle class="m" cx="24" cy="24" r="19"/><circle fill="#fff" cx="24" cy="24" r="14.5"/><path fill="#E0483C" d="M24 11l4 13h-8z"/><path class="m" d="M24 37l-4-13h8z"/><circle class="a" cx="24" cy="24" r="2.4"/>',
  people: G.people
};
const TILES = [['#wounds', 'منصة جروح الطفولة', 'mask', '#8A4FA8'], ['#library', 'الاختبارات النفسية', 'test', '#4F9A3A'], ['#anx', 'القلق ونوبات الهلع', 'pulse', '#2E8BD6'],
  ['#recovery', 'منصة التعافي من الإدمان', 'sprout', '#1F2F5C'], ['#offers', 'متجرنا للمنتجات الرقمية', 'bag', '#DD8A2E'], ['#events', 'البرامج والمجموعات', 'people', '#2E8C8A']];
const TCSS = `<style id="ht-css">.hcta2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.hcta2 a{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;min-height:64px;border-radius:18px;text-decoration:none;font:900 16px/1.3 var(--disp);color:#fff;padding:10px 12px;text-align:center}
.hcta2 .bk{background:linear-gradient(135deg,#F39200,#E07000);box-shadow:0 10px 22px rgba(229,138,0,.35)}
.hcta2 .st{background:linear-gradient(135deg,#1F2F5C,#3C6FE0);box-shadow:0 10px 22px rgba(60,111,224,.35);animation:hsGlow 2.2s ease-in-out infinite}
.hcta2 .st::before,.hcta2 .st::after{content:"";position:absolute;inset:-4px;border-radius:22px;border:2px solid #3C6FE0;opacity:0;animation:hsRing 2.2s ease-out infinite;pointer-events:none}.hcta2 .st::after{animation-delay:1.1s}
.hcta2 .st .cp{width:34px;height:34px;flex:none}.hcta2 .st .nd{transform-origin:24px 24px;animation:hsNeedle 2.6s ease-in-out infinite}
.hcta2 .st small{display:block;font:600 11.5px var(--body);opacity:.85}
@keyframes hsRing{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}@keyframes hsGlow{50%{filter:brightness(1.15)}}@keyframes hsNeedle{0%,100%{transform:rotate(-20deg)}40%{transform:rotate(25deg)}70%{transform:rotate(-5deg)}}
.htg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.htg a{--c:#3C6FE0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:118px;height:100%;padding:12px 8px;border-radius:18px;background:#fff;border:1.5px solid color-mix(in srgb,var(--c) 22%,#fff);box-shadow:0 6px 16px rgba(31,47,92,.07);text-decoration:none;color:#1F2F5C;font:800 14.5px/1.35 var(--disp);text-align:center;transition:transform .25s,box-shadow .25s,border-color .25s;animation:htIn .5s both;animation-delay:calc(var(--i) * 60ms)}
.htg a:hover,.htg a:focus-visible{transform:translateY(-3px);border-color:var(--c);box-shadow:0 12px 24px color-mix(in srgb,var(--c) 25%,transparent)}
.htb{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 13%,#fff)}.htb svg{width:64%;height:64%;animation:ofBob 3s ease-in-out infinite;animation-delay:calc(var(--i) * .3s)}
.htb .m{fill:var(--c)}.htb .a{fill:#F2B233}.htb .s{fill:none;stroke:var(--c);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
html[data-theme=dark] .htg a{background:#1d2340;color:#fff}
@keyframes htIn{from{opacity:0;transform:translateY(8px)}}@keyframes ofBob{50%{transform:translateY(-2px) scale(1.05)}}
@media(max-width:900px){.htg{grid-template-columns:repeat(2,minmax(0,1fr))}.htg a{min-height:112px;font-size:14px}.hcta2 a{font-size:15px}}
@media(prefers-reduced-motion:reduce){.htg a,.htb svg,.hcta2 .st,.hcta2 .st::before,.hcta2 .st::after,.hcta2 .st .nd{animation:none}}</style>`;
const tiles = () => TCSS + `<div class="hcta2"><a class="bk" href="#services"><span class="htb" style="--c:#E58A00;background:#fff;width:40px;height:40px" aria-hidden="true"><svg viewBox="0 0 48 48">${TI.chat}</svg></span>احجز جلستك</a>
  <a class="st" href="#navigator"><svg class="cp" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#fff"/><circle cx="24" cy="24" r="16" fill="none" stroke="#3C6FE0" stroke-width="2" stroke-dasharray="3 4"/><g class="nd"><path fill="#E0483C" d="M24 9l4 15h-8z"/><path fill="#1F2F5C" d="M24 39l-4-15h8z"/></g><circle cx="24" cy="24" r="2.6" fill="#F2B233"/></svg><span>من أين أبدأ؟<small>بوصلة المنصة</small></span></a></div>
  <nav class="htg" aria-label="خدمات المنصة">${TILES.map((t, i) => `<a href="${t[0]}" style="--c:${t[3]};--i:${i}"><span class="htb" aria-hidden="true"><svg viewBox="0 0 48 48">${TI[t[2]]}</svg></span>${t[1]}</a>`).join('')}</nav>`;
if (V.home) { const oh = V.home; V.home = (...a) => { const h = oh(...a); return h.replace(/<div class="row"><a class="btn o" href="#services">[\s\S]*?من أين أبدأ؟<\/a><\/div>/, tiles()); }; }
})();
