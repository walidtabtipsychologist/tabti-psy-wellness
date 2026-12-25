/* Tabti Psy Wellness — simpler browsing (Dec 2026)
   1) one-row header on phone + ☰ menu with everything, grouped and folded
   2) bottom tab bar on phone: الرئيسية · افهم · المقاييس · تمرّن · احجز
   3) short menus on desktop (4–5 main links per group + «كل الأقسام»)
   4) shorter home: the doors (tiles) first; long showcases stay reachable from the menu
   Nothing is deleted: remove <script src="simple.js"> to go back. */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after;

/* groups: [title, icon, color, [route, label, main?]] — main items show first, the rest under «المزيد» */
const G = [
  ['افهم', 'book', '#1B5E91', [['topics', 'المحاور النفسية', 1], ['wounds', 'جروح الطفولة', 1], ['anx', 'الهلع والقلق', 1], ['adhd', 'فرط الحركة وتشتّت الانتباه', 1], ['articles', 'الموسوعة', 1], ['firstaid', 'ساعد شخصاً تحبّه', 1],
    ['wounds-science', 'مقالات الجروح العلمية'], ['mind-body', 'الدماغ والجسد'], ['guide-2026', 'الدليل التطبيقي'], ['dz-corner', 'الركن الجزائري']]],
  ['قيّم نفسك', 'scale', '#6D2077', [['library', 'المقاييس والاختبارات', 1], ['apps', 'تطبيقاتنا', 1]]],
  ['تمرّن', 'bulb', '#5B9E38', [['ib', 'الكتيّبات التفاعلية', 1], ['exercises', 'التمارين العلاجية', 1], ['relax', 'مساحة الاسترخاء', 1], ['activities', 'الأنشطة التفاعلية', 1], ['my-plan', 'خطتي العلاجية', 1], ['my-work', 'أعمالي', 1],
    ['art', 'العلاج بالفن'], ['games', 'الألعاب'], ['tools', 'الأدوات'], ['dbt', 'DBT'], ['cbt', 'TCC'], ['ba', 'التنشيط السلوكي'], ['act', 'ACT'], ['emdr', 'EMDR'], ['schema', 'المخططات']]],
  ['التعافي', 'shield', '#F39200', [['pr', 'التعافي من الإباحية', 1], ['sub', 'التعافي من المخدّرات', 1], ['recovery', 'مسار التعافي والعائلة', 1]]],
  ['المتجر والبرامج', 'heart', '#1B5E91', [['offers', 'كل منتجاتنا', 1], ['digital', 'اطلب منتجك الرقمي', 1], ['works', 'كل مشاريعي', 1], ['nature', 'Nature & Psychology: خرجات في الطبيعة', 1], ['charter', 'ميثاق المجموعة'], ['nature-dims', 'ترفيه، استرخاء ومساحة للصلاة'], ['events', 'البرامج والويبنارات', 1], ['groups', 'الجلسات الجماعية', 1], ['bac', 'الباك والبيام', 1],
    ['booklets', 'مخطّطات التعافي'], ['workbooks', 'الدفاتر والبروتوكولات'], ['shelf', 'المكتبة الرقمية'], ['collab', 'التعاون'], ['faq', 'الأسئلة الشائعة']]]
];
const ok = ([h]) => V[h];
const cur = () => (location.hash || '#home').slice(1) || 'home';

const CSS = `<style id="simple-css">
.smenu,.sbar{display:none}
.sdr{position:fixed;inset:0;z-index:90;background:rgba(20,28,50,.45);opacity:0;pointer-events:none;transition:opacity .25s}
.sdr.open{opacity:1;pointer-events:auto}
.sdr .sp{position:absolute;inset-block:0;inset-inline-end:0;width:min(88vw,380px);background:#fff;overflow-y:auto;padding:14px 14px 90px;transform:translateX(-105%);transition:transform .28s ease;box-shadow:0 0 40px rgba(0,0,0,.18)}
.sdr.open .sp{transform:none}
html[data-theme=dark] .sdr .sp{background:#141a30;color:#fff}
.sp .shd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.sp .shd b{font:800 18px var(--disp)}
.sp .sx{width:40px;height:40px;border-radius:12px;border:1px solid var(--line);background:none;font-size:22px;cursor:pointer;color:inherit}
.sp .sbook{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin:4px 0 12px}
.sgrp{border:1px solid var(--line);border-radius:16px;margin-bottom:8px;overflow:hidden}
.sgrp>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 14px;font:800 16px var(--disp);cursor:pointer}
.sgrp>summary::-webkit-details-marker{display:none}.sgrp>summary:after{content:'▾';margin-inline-start:auto;opacity:.5;transition:transform .2s}.sgrp[open]>summary:after{transform:rotate(180deg)}
.sgrp>summary .sdot{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 14%,#fff);color:var(--c)}.sgrp>summary .sdot svg{width:18px;height:18px}
.sgrp .sl{display:grid;padding:0 8px 10px}
.sgrp .sl a{display:block;padding:10px 12px;border-radius:10px;text-decoration:none;color:inherit;font-size:15.5px}
.sgrp .sl a:hover,.sgrp .sl a.on{background:var(--sky2);color:var(--blue);font-weight:700}
.sgrp .smore{border:0;background:none;color:var(--blue);font:700 14px var(--disp);padding:8px 12px;text-align:start;cursor:pointer}
.sset{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}
.sset h4{width:100%;margin:0 0 2px;font:800 14px var(--disp);color:var(--muted,#667)}
.sset{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}.sset h4{grid-column:1/-1}
.sset>*{min-width:0;max-width:100%}
.sset .sbtn,.sset .istart,.sset .mebtn{display:inline-flex!important;width:100%!important;justify-content:center;box-sizing:border-box;margin:0!important}
.sset .lsw{grid-column:1/-1;position:static!important}
.sset .lsw>button{width:100%!important;height:auto!important;padding:9px 14px!important;justify-content:center;box-sizing:border-box}
.sset .lsw>button span{display:inline!important}
.sset .lsw ul{position:static!important;inset:auto!important;box-shadow:none!important;border:1px solid var(--line);margin-top:6px;min-width:0!important;width:100%;box-sizing:border-box}
.sdr .sp{overflow-x:hidden}
.nd .nall{border-top:1px solid var(--line);margin-top:4px;font-weight:700;color:var(--blue)}
@media(max-width:860px){
  .hbar{flex-wrap:nowrap!important;padding-top:0!important;min-height:60px;gap:8px}
  .hbar nav.main,.hbar .lsw,.hbar .istart,.hbar .sbtn,.hbar .nbtn,.hbar .mebtn,.hbar .hcta{display:none!important}
  .hbar .qbtn{margin-inline-start:auto}.hbar .qbtn span{display:none}
  .smenu{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:8px 12px;font:800 14px var(--disp);color:var(--ink);cursor:pointer}
  html[data-theme=dark] .smenu{background:#1d2340;color:#fff}
  .sbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;inset-inline:0;bottom:0;z-index:60;background:rgba(255,255,255,.97);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -6px 20px rgba(31,47,92,.08)}
  html[data-theme=dark] .sbar{background:rgba(20,26,48,.97)}
  .sbar a,.sbar button{display:flex;flex-direction:column;align-items:center;gap:3px;border:0;background:none;text-decoration:none;color:var(--ink);font:700 11.5px var(--disp);padding:4px 0;cursor:pointer}
  html[data-theme=dark] .sbar a,html[data-theme=dark] .sbar button{color:#dfe5f5}
  .sbar svg{width:22px;height:22px}.sbar .on{color:var(--blue)}
  .sbar .sbk span.i{background:#F39200;color:#fff;border-radius:14px;padding:4px 12px}
  body{padding-bottom:72px}
  #wafab{bottom:84px!important}#tgfab{bottom:146px!important}
  .holi{font-size:13.5px}.holi .wrap{padding-block:8px!important;gap:8px!important}.holi .hic{display:none}
}
@media(min-width:861px){.sdr .sset{display:none}}
</style>`;

/* drawer with every section, grouped */
function drawerHTML() {
  const h = cur();
  return `<div class="sp" role="dialog" aria-modal="true" aria-label="القائمة"><div class="shd"><b>القائمة</b><button class="sx" type="button" data-sclose aria-label="إغلاق">×</button></div>
  ${(T.QUICK || [['services', 'احجز جلستك', '', 'chat', '#E58A00']]).map(([r, l, , i, c]) => `<a class="btn sbook" href="#${r}" style="background:${c};color:#fff;border-color:${c};margin:0 0 6px">${ic(i)} ${l}</a>`).join('')}
  <a class="btn ghost sbook" href="#home" style="margin-top:-4px">${ic('compass')} الرئيسية</a>
  ${G.map(([t, i, c, L], n) => { const all = L.filter(ok), main = all.filter(x => x[2]), more = all.filter(x => !x[2]); if (!all.length) return '';
    return `<details class="sgrp" data-g="${n}" style="--c:${c}"><summary><span class="sdot">${ic(i)}</span>${esc(t)}</summary><div class="sl">${main.map(([r, l]) => `<a href="#${r}" class="${r === h ? 'on' : ''}">${esc(l)}</a>`).join('')}${more.length ? `<button class="smore" type="button">+ المزيد (${more.length})</button><div hidden>${more.map(([r, l]) => `<a href="#${r}" class="${r === h ? 'on' : ''}">${esc(l)}</a>`).join('')}</div>` : ''}</div></details>`; }).join('')}
  <div class="sset" id="sset"><h4>الإعدادات</h4></div></div>`;
}
let moved = [];
function openDrawer(g) {
  let d = $('#sdr'); if (!d) { d = document.createElement('div'); d.id = 'sdr'; d.className = 'sdr'; document.body.appendChild(d); }
  d.innerHTML = drawerHTML();
  /* on phone, the header's small buttons (language, start here, sound, theme, account) live in the menu */
  if (innerWidth <= 860) { const box = $('#sset', d); moved = ['.lsw', '.istart', '.sbtn:not(.nbtn)', '.nbtn', '.mebtn'].map(s => $('.hbar ' + s)).filter(Boolean).map(el => { const ph = document.createComment('s'); el.parentNode.insertBefore(ph, el); box.appendChild(el); return [el, ph]; }); }
  const grp = g != null ? $(`.sgrp[data-g="${g}"]`, d) : $$('.sgrp', d).find(x => x.querySelector('a.on'));
  if (grp) grp.open = true;
  d.onclick = e => {
    if (e.target === d || e.target.closest('[data-sclose]') || e.target.closest('a[href^="#"]')) return closeDrawer();
    const m = e.target.closest('.smore'); if (m) { m.nextElementSibling.hidden = false; m.remove(); }
  };
  requestAnimationFrame(() => d.classList.add('open'));
  setTimeout(() => { const f = $('.sx', d); f && f.focus(); }, 50);
}
function closeDrawer() {
  const d = $('#sdr'); if (!d) return; d.classList.remove('open');
  moved.forEach(([el, ph]) => { ph.parentNode && ph.parentNode.replaceChild(el, ph); }); moved = [];
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
window.addEventListener('hashchange', () => { closeDrawer(); markBar(); });
T.openMenu = openDrawer;

/* phone bottom bar */
const BAR = [['home', 'الرئيسية', 'compass'], [0, 'افهم', 'book'], ['library', 'المقاييس', 'scale'], [2, 'تمرّن', 'bulb'], ['services', 'احجز', 'chat', 'sbk']];
function bar() {
  if ($('.sbar')) return;
  const n = document.createElement('nav'); n.className = 'sbar'; n.setAttribute('aria-label', 'التنقل السريع');
  n.innerHTML = BAR.map(([r, l, i, cls]) => typeof r === 'number' ? `<button type="button" data-sg="${r}">${ic(i)}<span>${l}</span></button>` : `<a href="#${r}" data-sr="${r}" class="${cls || ''}">${cls ? `<span class="i">${ic(i)}</span>` : ic(i)}<span>${l}</span></a>`).join('');
  n.addEventListener('click', e => { const b = e.target.closest('[data-sg]'); if (b) openDrawer(+b.dataset.sg); });
  document.body.appendChild(n); markBar();
}
function markBar() {
  const h = cur();
  $$('.sbar [data-sr]').forEach(a => a.classList.toggle('on', a.dataset.sr === h || (a.dataset.sr === 'library' && /^(scale|test)-/.test(h))));
  $$('.sbar [data-sg]').forEach(b => b.classList.toggle('on', G[+b.dataset.sg][3].some(x => x[0] === h)));
}

/* desktop: shorter dropdowns, same markup as nav.js so its open/close and highlighting keep working */
function shortNav() {
  const nav = $('#nav'); if (!nav) return;
  nav.innerHTML = `<a href="#home" data-r="home">الرئيسية</a>` + G.map(([t, , , L], i) => { const m = L.filter(ok).filter(x => x[2]), all = L.filter(ok); if (!all.length) return '';
    return `<div class="ng" data-ng="${i}"><button type="button" class="ngb" aria-expanded="false" aria-haspopup="true">${esc(t)} <span aria-hidden="true">▾</span></button><div class="nd" role="menu">${m.map(([h, l]) => `<a href="#${h}" data-r="${h}" role="menuitem">${esc(l)}</a>`).join('')}${all.length > m.length ? `<a href="#" class="nall" data-sall="${i}" role="menuitem">كل أقسام «${esc(t)}» ←</a>` : ''}</div></div>`; }).join('');
  nav.addEventListener('click', e => { const a = e.target.closest('[data-sall]'); if (a) { e.preventDefault(); openDrawer(+a.dataset.sall); } });
}

/* home: keep the doors, the topics, the wounds, about and help; long showcases stay one tap away in the menu */
const HIDE = ['stats', 'marq', 'axhub', 'prhub', 'ttree', 'recband', 'bband'];
const HIDE_T = ['جرّب الآن: أنشطة تفاعلية', 'مسرح الجروح'];
const pa = after.home;
after.home = () => {
  if (pa) pa();
  [...($('#main') || document).children].forEach(el => {
    const t = (el.querySelector('h2') || {}).textContent || '';
    if (HIDE.some(c => el.classList.contains(c)) || HIDE_T.some(x => t.includes(x))) el.hidden = true;
  });
};

const ob = T.boot2;
T.boot2 = () => {
  ob();
  document.head.insertAdjacentHTML('beforeend', CSS);
  const h = $('.hbar');
  if (h && !$('.smenu')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'smenu'; b.setAttribute('aria-label', 'القائمة'); b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>القائمة</span>'; b.onclick = () => openDrawer(); h.appendChild(b); }
  bar();
  setTimeout(shortNav, 5); /* after nav.js has built its menu */
};
}
