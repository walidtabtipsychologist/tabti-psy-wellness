/* Interactive & animated group-charter experience — ONE renderer shared by the site (#charter, #nature)
   and the standalone registration page. Text comes only from window.TW_CHARTER (charter-data.js).
   No libraries. RTL. Keyboard accessible (buttons + aria-expanded). Honors prefers-reduced-motion.
   Progress (explored cards / scenarios) is separate from consent and never pre-checks anything. */
(function () {
'use strict';
const P = { /* 24x24 stroke icons */
  respect: 'M4 15c2-1 3-3 5-3h3M20 15c-2-1-3-3-5-3h-3M7 18l3 2 4-1 3-2M12 12V8M9 6a3 3 0 0 1 6 0',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
  harmony: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 3c-3 3-3 6 0 9s3 6 0 9M8 8h.01M16 16h.01',
  coop: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2-6 5-6s4 2 4 2 1-2 4-2 5 3 5 6',
  chat: 'M4 5h11v8H9l-4 3v-3H4zM15 9h5v8h-1v3l-3-3h-4v-3',
  boundary: 'M4 12h6M14 12h6M12 4v16M7 9l-3 3 3 3M17 9l3 3-3 3',
  hand: 'M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2 7-6 7-3 0-4-2-6-5l-1-2a1.5 1.5 0 0 1 2.5-1.5L8 13',
  nojudge: 'M12 3l7 4v5c0 4-3 7-7 9-4-2-7-5-7-9V7zM9 12l2 2 4-4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  shield: 'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM12 9v6M9 12h6',
  leaf: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15M5 19l8-8',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  group: 'M12 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 20c0-3 2-6 5-6s5 3 5 6M2 18c0-2 1-4 3-4M22 18c0-2-1-4-3-4',
  strike: 'M13 3L6 13h5l-1 8 8-11h-5zM3 3l18 18',
  stop: 'M8 3h8l5 5v8l-5 5H8l-5-5V8zM8 12h8',
  crack: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0M12 13l-1 2 2 1-1 3',
  camera: 'M4 8h3l2-2h6l2 2h3v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 3l18 18',
  megaphone: 'M4 10v4h3l8 4V6L7 10zM18 9a4 4 0 0 1 0 6M7 14l1 5h2',
  broken: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10zM12 7.5l-2 4 3 1.5-2 4',
  push: 'M4 12h10M10 7l5 5-5 5M18 5v14',
  xcircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6',
  bottle: 'M10 3h4v4l2 3v10H8V10l2-3zM8 13h8M3 3l18 18',
  warning: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  tree: 'M12 21v-6M12 3l6 8h-3l4 5H5l4-5H6zM3 3l18 18',
  coins: 'M9 10a5 2 0 1 0 0-.01M4 10v4c0 1 2 2 5 2s5-1 5-2v-4M14 8c3 0 6 1 6 2v4c0 1-2 2-5 2M3 3l18 18',
  badge: 'M12 3l2.5 2 3-.5.5 3 2 2.5-2 2.5-.5 3-3-.5L12 17l-2.5-2-3 .5-.5-3L4 10l2-2.5.5-3 3 .5zM3 3l18 18',
  hug: 'M9 7a2.5 2.5 0 1 0 0-.01M15 7a2.5 2.5 0 1 0 0-.01M4 20c0-4 2-7 5-7 1.5 0 2.5.7 3 1.5.5-.8 1.5-1.5 3-1.5 3 0 5 3 5 7M3 3l18 18',
  food: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 4-3 7h3v11M3 3l18 18'
};
const icon = k => `<svg class="cx-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path pathLength="1" d="${P[k] || P.heart}"/></svg>`;
const esc = s => String(s).replace(/&(?!amp;)/g, '&amp;');

const CSS = `
.cx{--g:#2F6B4F;--g2:#EEF6F0;--nv:#1F2F5C;--tx:#2A3042;--co:#B5523B;--co2:#FBEFEB;--bl:#2F6FB5;--pu:#7B5CB8;--or:#E58A00;--ln:#E3E8F1;max-width:920px;margin:0 auto;color:var(--tx);direction:rtl;text-align:right}
.cx *{box-sizing:border-box}
.cx h2,.cx h3{color:var(--nv);line-height:1.45}
.cx-sec{margin:26px 0}.cx-sh{text-align:center;margin-bottom:14px}.cx-sh h2{margin:4px 0 4px;font-size:clamp(21px,3.6vw,28px)}.cx-sh p{margin:0 auto;max-width:60ch;font-size:16px;color:#55606C}
.cx-kk{display:inline-block;font-weight:800;font-size:13px;color:var(--g);background:var(--g2);border-radius:99px;padding:4px 12px}
/* intro */
.cx-intro{position:relative;overflow:hidden;border-radius:28px;background:#fff;border:1px solid var(--ln);text-align:center;padding:0 18px 24px}
.cx-scene{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}
.cx-intro h2{margin:2px 0 6px;font-size:clamp(23px,4.2vw,34px)}.cx-intro p{max-width:56ch;margin:0 auto 14px;font-size:17px}
.cx-fr{direction:ltr;color:#6A7470;font-size:13.5px;margin-top:4px}
.cx-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:12px 24px;border-radius:99px;background:var(--g);color:#fff;font-weight:800;font-size:16.5px;box-shadow:0 8px 22px rgba(47,107,79,.28);transition:transform .2s,box-shadow .2s}
.cx-btn:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(47,107,79,.34)}.cx-btn:focus-visible,.cx-card:focus-visible,.cx-op:focus-visible{outline:3px solid var(--or);outline-offset:3px}
.cx-btn.o{background:#fff;color:var(--g);border:2px solid var(--g);box-shadow:none}
.cx-emph{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 16px}.cx-emph span{background:var(--g2);color:var(--g);border:1px solid #CFE3D6;border-radius:99px;padding:5px 14px;font-weight:800;font-size:14.5px}
.cx-walk{animation:cxWalk 9s ease-in-out infinite alternate}.cx-walk2{animation:cxWalk 9s ease-in-out -3s infinite alternate}
.cx-sun{transform-origin:470px 58px;animation:cxPulse 5s ease-in-out infinite}.cx-sway{transform-origin:bottom;transform-box:fill-box;animation:cxSway 4s ease-in-out infinite alternate}
.cx-heart{transform-box:fill-box;transform-origin:center;animation:cxBeat 2.4s ease-in-out infinite}
@keyframes cxWalk{from{transform:translateX(-14px)}to{transform:translateX(14px)}}@keyframes cxPulse{50%{transform:scale(1.08)}}@keyframes cxSway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}@keyframes cxBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.25)}30%{transform:scale(1)}}
/* progress */
.cx-prog{position:sticky;top:8px;z-index:5;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:rgba(255,255,255,.94);backdrop-filter:blur(6px);border:1px solid var(--ln);border-radius:18px;padding:10px 12px;box-shadow:0 6px 18px rgba(31,47,92,.07)}
.cx-pi{font-size:12.5px;font-weight:700;color:#55606C;line-height:1.35}.cx-pi b{color:var(--nv);font-size:14px}
.cx-bar{height:6px;border-radius:6px;background:#EEF1EC;margin-top:5px;overflow:hidden}.cx-bar i{display:block;height:100%;width:0;border-radius:6px;background:var(--g);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.cx-pi.pro .cx-bar i{background:var(--co)}.cx-pi.sc .cx-bar i{background:var(--bl)}
.cx-pnote{grid-column:1/-1;font-size:12px;color:#7A848E;text-align:center;margin:0}
/* cards */
.cx-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));align-items:start}
.cx-item{background:#fff;border:1px solid var(--ln);border-radius:20px;overflow:hidden;opacity:0;transform:translateY(16px);transition:opacity .5s,transform .5s,border-color .3s,box-shadow .3s}
.cx-item.in{opacity:1;transform:none}.cx-item.open{box-shadow:0 10px 26px rgba(31,47,92,.10);border-color:#BFDCC9}
.cx-item.key{background:linear-gradient(180deg,#F3F9F5,#fff 70%);border-color:#CFE3D6}
.cx-card{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;width:100%;padding:14px;min-height:72px;text-align:right}
.cx-ib{width:50px;height:50px;border-radius:16px;display:grid;place-items:center;background:var(--g2);color:var(--g);flex:none;transition:transform .3s}
.cx-card:hover .cx-ib{transform:rotate(-6deg) scale(1.06)}
.cx-ic{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cx-ic path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.3s ease .15s}.in .cx-ic path,.cx-intro .cx-ic path{stroke-dashoffset:0}
.cx-n{font-size:12px;font-weight:800;color:var(--g)}.cx-t{display:block;font-weight:800;font-size:16.5px;color:var(--nv);line-height:1.45}.cx-s{display:block;font-size:14.5px;color:#55606C;line-height:1.6;margin-top:2px}
.cx-ch{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#F2F4F8;color:#6A7470;font-size:13px;transition:transform .3s,background .3s}
.open .cx-ch{transform:rotate(180deg);background:var(--g);color:#fff}
.cx-seen{position:absolute;inset-inline-start:8px;top:8px}
.cx-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s ease}.open>.cx-body{grid-template-rows:1fr}
.cx-body>div{overflow:hidden}.cx-body .in2{padding:0 16px 14px;border-top:1px dashed #DDE6DF;margin:0 14px;padding-inline:0}
.cx-body p{margin:10px 0 0;font-size:16px;line-height:1.85}
.cx-item.pro .cx-ib{background:var(--co2);color:var(--co)}.cx-item.pro .cx-n{color:var(--co)}.cx-item.pro.open{border-color:#E9B9AB}.open.pro .cx-ch{background:var(--co)}
.cx-item.seen .cx-n::after{content:' ✓';color:var(--g)}
.cx-proh{background:linear-gradient(180deg,#FFF8F5,#fff);border:1px solid #F1D9D0;border-radius:26px;padding:18px 14px}
.cx-proh .cx-fr2{direction:ltr;text-align:center;color:#8A6A60;font-size:13.5px;margin-top:2px}
/* scenarios */
.cx-scs{display:grid;gap:14px}
.cx-sc{background:#fff;border:1px solid var(--ln);border-radius:22px;padding:16px;opacity:0;transform:translateY(16px);transition:opacity .5s,transform .5s}.cx-sc.in{opacity:1;transform:none}
.cx-sc .st{display:flex;gap:10px;align-items:flex-start;font-size:16.5px;line-height:1.75;margin:0}
.cx-sc .st b{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#EAF1FA;color:var(--bl);font-size:15px}
.cx-sc .q{font-weight:800;color:var(--nv);margin:10px 0 8px;font-size:16.5px}
.cx-ops{display:grid;gap:8px}
.cx-op{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px solid #DCE3EE;border-radius:14px;padding:12px 14px;font-size:15.5px;line-height:1.6;min-height:48px;transition:all .25s}
.cx-op:hover{border-color:var(--bl);background:#F7FAFE}
.cx-op.pick{border-color:#8BA9D6;background:#F3F7FD}.cx-op.sug{border-color:var(--g);background:#EAF5EE}.cx-op.sug::before{content:'✓ ';color:var(--g);font-weight:800}
.cx-fb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s}.cx-fb.on{grid-template-rows:1fr}.cx-fb>div{overflow:hidden}
.cx-fb p{margin:10px 0 0;background:var(--g2);border-radius:14px;padding:12px 14px;font-size:15.5px;line-height:1.75}
/* end */
.cx-end{text-align:center;background:#fff;border:1px solid var(--ln);border-radius:28px;padding:22px 18px}
.cx-end p.lead{max-width:58ch;margin:6px auto 14px;font-size:17px;line-height:1.85}
.cx-consent{text-align:right;max-width:640px;margin:0 auto;border-radius:18px;padding:12px 14px;background:var(--g2);border:1px solid #CFE3D6}
.cx-consent label{display:flex;gap:12px;align-items:flex-start;font-weight:600;font-size:15.5px;line-height:1.7;margin:6px 0;cursor:pointer;min-height:44px}
.cx-consent input{width:24px;height:24px;flex:none;margin-top:3px;accent-color:var(--g)}
.cx-req{color:#C0392B}
.cx-state{margin:10px auto 0;font-weight:700;font-size:14.5px;color:#8A5A00}.cx-state.ok{color:var(--g)}
.cx-meta{font-size:12.5px;color:#7A848E;margin-top:10px}
.cx-burst{position:absolute;pointer-events:none;width:8px;height:8px;border-radius:50%;animation:cxBurst .8s ease-out forwards}
@keyframes cxBurst{to{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}
@media (max-width:560px){.cx-grid{grid-template-columns:1fr}.cx-pi{font-size:11.5px}.cx-prog{top:62px;padding:8px 10px}.cx-pnote{display:none}}
.cx-sec,.cx-intro{scroll-margin-top:140px}
@media (prefers-reduced-motion:reduce){.cx *,.cx *::before{animation:none!important;transition:none!important}.cx-item,.cx-sc{opacity:1;transform:none}.cx-ic path{stroke-dashoffset:0}}
html[data-theme=dark] .cx-intro,html[data-theme=dark] .cx-item,html[data-theme=dark] .cx-sc,html[data-theme=dark] .cx-end,html[data-theme=dark] .cx-prog{background:#18223a;color:#E9EEF6}
html[data-theme=dark] .cx h2,html[data-theme=dark] .cx h3,html[data-theme=dark] .cx-t,html[data-theme=dark] .cx-sc .q{color:#fff}html[data-theme=dark] .cx-proh{background:#1d2540}`;

const SCENE = `<svg class="cx-scene" viewBox="0 0 560 230" role="img" aria-label="مجموعة من الأشخاص يمشون معاً في الطبيعة">
<defs><linearGradient id="cxsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3FB"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient></defs>
<rect width="560" height="230" fill="url(#cxsk)"/>
<circle class="cx-sun" cx="470" cy="58" r="26" fill="#FFD9A0"/>
<path d="M0 170 Q90 110 190 150 T380 140 T560 130 V230 H0Z" fill="#DCEBDD"/>
<path d="M0 190 Q120 150 260 182 T560 170 V230 H0Z" fill="#C4DEC8"/>
<g class="cx-sway"><path d="M70 178 v-30" stroke="#6B8F71" stroke-width="4"/><circle cx="70" cy="140" r="16" fill="#8DBB93"/></g>
<g class="cx-sway" style="animation-delay:-2s"><path d="M500 170 v-34" stroke="#6B8F71" stroke-width="4"/><circle cx="500" cy="128" r="19" fill="#7FAE88"/></g>
<path d="M120 210 Q280 186 440 206" stroke="#E8DCC4" stroke-width="10" fill="none" stroke-linecap="round"/>
<g class="cx-walk"><g transform="translate(220 138)"><circle cx="0" cy="0" r="9" fill="#7B5CB8"/><path d="M-9 40 v-22 q9-10 18 0 v22" fill="#7B5CB8"/><path d="M-4 40 l-4 22 M4 40 l4 22" stroke="#7B5CB8" stroke-width="5" stroke-linecap="round"/></g>
<g transform="translate(258 134)"><circle cx="0" cy="0" r="10" fill="#2F6FB5"/><path d="M-10 44 v-24 q10-11 20 0 v24" fill="#2F6FB5"/><path d="M-5 44 l-4 24 M5 44 l4 24" stroke="#2F6FB5" stroke-width="5" stroke-linecap="round"/></g>
<path d="M229 160 q14 -8 20 -2" stroke="#F2C9A0" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<g class="cx-walk2"><g transform="translate(312 140)"><circle cx="0" cy="0" r="9" fill="#2F6B4F"/><path d="M-9 40 v-22 q9-10 18 0 v22" fill="#2F6B4F"/><path d="M-4 40 l-4 22 M4 40 l4 22" stroke="#2F6B4F" stroke-width="5" stroke-linecap="round"/></g>
<g transform="translate(346 142)"><circle cx="0" cy="0" r="9" fill="#E58A00"/><path d="M-9 38 v-21 q9-10 18 0 v21" fill="#E58A00"/><path d="M-4 38 l-4 22 M4 38 l4 22" stroke="#E58A00" stroke-width="5" stroke-linecap="round"/></g></g>
<path class="cx-heart" d="M286 96 s-12-7-12-16 a6 6 0 0 1 12-3 a6 6 0 0 1 12 3 c0 9-12 16-12 16z" fill="#E7836B"/>
</svg>`;

/* opts: { consent:bool, formId:'nlf', regHref:'#nature', idp:'cx' } */
function html(C, opts = {}) {
  const U = C.ui || {}, id = opts.idp || 'cx';
  const card = (kind, x, i) => `<div class="cx-item ${kind}${x.key ? ' key' : ''}" data-k="${kind}" data-i="${i}">
    <button class="cx-card" type="button" aria-expanded="false" aria-controls="${id}-${kind}-${i}">
      <span class="cx-ib">${icon(x.i)}</span>
      <span><span class="cx-n">${kind === 'pro' ? 'ممنوع' : 'المادة'} ${i + 1}</span><span class="cx-t">${x.t}</span><span class="cx-s">${x.s || ''}</span></span>
      <span class="cx-ch" aria-hidden="true">▾</span></button>
    <div class="cx-body" id="${id}-${kind}-${i}" role="region" aria-label="${x.t}"><div><div class="in2">${(kind === 'pro' ? [x.d] : x.p).map(p => `<p>${p}</p>`).join('')}</div></div></div></div>`;
  const nv = C.articles.length, np = (C.prohibited || []).length, ns = (C.scenarios || []).length;
  return `<div class="cx" data-cx data-nogate>
  <section class="cx-intro" aria-labelledby="${id}-it">${SCENE}
    <span class="cx-kk">${U.kicker || ''}</span><div class="cx-fr">${U.kickerFr || ''}</div>
    <h2 id="${id}-it">${U.introT}</h2><p>${U.introS}</p>
    <div class="cx-emph">${C.emphasis.map(x => `<span>${x}</span>`).join('')}</div>
    <button class="cx-btn" type="button" data-go="${id}-values">${U.cta} ↓</button>
    <div class="cx-meta">${esc(C.brand)} · ${C.title}<br><span dir="ltr">${C.fr}</span></div></section>

  <div class="cx-sec cx-prog" role="status" aria-live="polite">
    <div class="cx-pi va">القيم <b data-pc="v">0</b>/${nv}<div class="cx-bar"><i data-pb="v"></i></div></div>
    <div class="cx-pi pro">الممنوعات <b data-pc="p">0</b>/${np}<div class="cx-bar"><i data-pb="p"></i></div></div>
    <div class="cx-pi sc">المواقف <b data-pc="s">0</b>/${ns}<div class="cx-bar"><i data-pb="s"></i></div></div>
    <p class="cx-pnote">مؤشّر للاستكشاف فقط، ولا يُغني عن خانتي الإقرار في آخر الميثاق.</p></div>

  <section class="cx-sec" id="${id}-values"><div class="cx-sh"><span class="cx-kk">${C.intro ? 'ميثاقنا المشترك' : ''}</span><h2>${U.valuesT}</h2><p>${C.intro}</p><p style="margin-top:6px">${U.valuesS}</p></div>
    <div class="cx-grid">${C.articles.map((a, i) => card('va', a, i)).join('')}</div></section>

  <section class="cx-sec cx-proh" id="${id}-pro"><div class="cx-sh"><h2>${U.proT}</h2><p>${U.proS}</p><div class="cx-fr2">${U.proFr}</div></div>
    <div class="cx-grid">${(C.prohibited || []).map((a, i) => card('pro', a, i)).join('')}</div></section>

  <section class="cx-sec" id="${id}-sc"><div class="cx-sh"><h2>${U.scT}</h2><p>${U.scS}</p></div>
    <div class="cx-scs">${(C.scenarios || []).map((s, i) => `<div class="cx-sc" data-s="${i}"><p class="st"><b>${i + 1}</b><span>${s.s}</span></p><p class="q">${s.q}</p>
      <div class="cx-ops" role="group" aria-label="${s.q}">${s.o.map((o, j) => `<button class="cx-op" type="button" data-o="${j}">${o}</button>`).join('')}</div>
      <div class="cx-fb" aria-live="polite"><div><p data-f></p></div></div></div>`).join('')}</div></section>

  <section class="cx-sec cx-end" id="${id}-end"><h2>${U.endT}</h2><p class="lead">${U.endP}</p>
    ${opts.consent ? `<div class="cx-consent">${C.consent.map((t, i) => `<label><input type="checkbox" name="ch${i + 1}" value="1"${opts.formId ? ` form="${opts.formId}"` : ''} required><span>${t} <span class="cx-req" aria-hidden="true">*</span></span></label>`).join('')}</div>
    <p class="cx-state" data-cst>للمتابعة إلى التسجيل، يرجى التأشير على الخانتين.</p>`
    : `<a class="cx-btn" href="${opts.regHref || '#nature'}">سجّل في الخرجة القادمة</a>`}
    <div class="cx-meta">النسخة ${C.version} · ${C.date}</div></section>
</div>`;
}

/* bind: { C, play(name), store:{get(k),set(k,v)}, submit: Element|null } */
function bind(root, o = {}) {
  const C = o.C, play = o.play || (() => {}), st = o.store || { get: () => null, set: () => {} };
  const box = root.querySelector('[data-cx]') || root; if (!box || box.dataset.bound) return; box.dataset.bound = 1;
  const KEY = 'charter_seen';
  let seen = st.get(KEY); if (!seen || seen.v !== C.version) seen = { v: C.version, va: [], pro: [], s: [] };
  const tot = { va: C.articles.length, pro: (C.prohibited || []).length, s: (C.scenarios || []).length };
  const done = {};
  const upd = () => {
    [['v', 'va'], ['p', 'pro'], ['s', 's']].forEach(([a, k]) => {
      const n = seen[k].length, c = box.querySelector(`[data-pc="${a}"]`), b = box.querySelector(`[data-pb="${a}"]`);
      if (c) c.textContent = n; if (b) b.style.width = (tot[k] ? n / tot[k] * 100 : 0) + '%';
      if (n === tot[k] && tot[k] && done[k] === false) play('chime'); done[k] = n === tot[k];
    });
    seen.va.forEach(i => { const e = box.querySelector(`.cx-item[data-k="va"][data-i="${i}"]`); e && e.classList.add('seen'); });
    seen.pro.forEach(i => { const e = box.querySelector(`.cx-item[data-k="pro"][data-i="${i}"]`); e && e.classList.add('seen'); });
  };
  const mark = (k, i) => { if (!seen[k].includes(i)) { seen[k].push(i); st.set(KEY, seen); } upd(); };
  upd();
  /* reveal on scroll */
  const items = box.querySelectorAll('.cx-item,.cx-sc');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target, d = (+el.dataset.i || +el.dataset.s || 0) % 4; el.style.transitionDelay = d * 70 + 'ms'; el.classList.add('in'); io.unobserve(el); } }), { rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));
  /* CTA scroll */
  box.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const t = box.querySelector('#' + b.dataset.go); if (t) { t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); play('whoosh'); } }));
  /* expandable cards */
  box.querySelectorAll('.cx-card').forEach(b => b.addEventListener('click', () => {
    const it = b.closest('.cx-item'), op = !it.classList.contains('open');
    it.classList.toggle('open', op); b.setAttribute('aria-expanded', op);
    play(op ? 'pop' : 'soft'); if (op) mark(it.dataset.k, +it.dataset.i);
  }));
  /* scenarios — no score: show what the charter suggests, gently */
  box.querySelectorAll('.cx-sc').forEach(sc => {
    const s = C.scenarios[+sc.dataset.s];
    sc.querySelectorAll('.cx-op').forEach(b => b.addEventListener('click', () => {
      const j = +b.dataset.o; sc.querySelectorAll('.cx-op').forEach(x => x.classList.remove('pick', 'sug'));
      b.classList.add('pick'); sc.querySelector(`[data-o="${s.a}"]`).classList.add('sug');
      sc.querySelector('[data-f]').textContent = (j === s.a ? 'هذا بالضبط ما يقترحه ميثاقنا. ' : 'فكرة مفهومة، والميثاق يقترح الخيار المؤشَّر عليه. ') + s.f;
      sc.querySelector('.cx-fb').classList.add('on'); play(j === s.a ? 'rise' : 'soft'); mark('s', +sc.dataset.s);
    }));
  });
  /* consent: both required; registration stays blocked until both are checked */
  const cbs = [...box.querySelectorAll('.cx-consent input')], cst = box.querySelector('[data-cst]');
  const sync = () => {
    const ok = cbs.length && cbs.every(c => c.checked);
    if (cst) { cst.textContent = ok ? 'شكراً لك. يمكنك الآن إتمام التسجيل.' : 'للمتابعة إلى التسجيل، يرجى التأشير على الخانتين.'; cst.classList.toggle('ok', ok); }
    if (o.submit) { o.submit.disabled = !ok; o.submit.setAttribute('aria-disabled', !ok); o.submit.title = ok ? '' : 'يرجى التأشير على خانتي الإقرار والالتزام في الميثاق'; }
    return ok;
  };
  cbs.forEach(c => c.addEventListener('change', () => { play(c.checked ? 'tick' : 'soft'); if (sync()) burst(c); }));
  if (cbs.length) sync();
  function burst(el) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect(), cols = ['#2F6FB5', '#7B5CB8', '#E58A00', '#2F6B4F'];
    for (let k = 0; k < 14; k++) { const d = document.createElement('i'); d.className = 'cx-burst'; const a = Math.random() * 6.28, R = 30 + Math.random() * 50;
      d.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${cols[k % 4]};--x:${Math.cos(a) * R}px;--y:${Math.sin(a) * R}px`;
      document.body.appendChild(d); setTimeout(() => d.remove(), 900); }
  }
  return { sync, seen: () => seen };
}
let cssDone = false;
const css = () => { if (cssDone || document.getElementById('cx-css')) return; cssDone = true; const s = document.createElement('style'); s.id = 'cx-css'; s.textContent = CSS; document.head.appendChild(s); };
window.CharterUI = { html, bind, css, icon };
})();
