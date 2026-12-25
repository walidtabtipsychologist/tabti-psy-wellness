/* Nature & Psychology — five dimensions UI (recreation · relaxation catalog · spiritual accommodation) + outing planner.
   Framework-free renderer window.NDimsUI shared by the site and the standalone landing page.
   Site-only parts (when window.TW exists): #nature-dims page, #nature-plan organiser planner, outing schedule block.
   Data: window.TW_NDIMS (nature-dims-data.js). No hard-coded prayer times anywhere. */
(function () {
'use strict';
const D = window.TW_NDIMS; if (!D) return;
const P = {
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  smile: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4M9 9.5h.01M15 9.5h.01',
  feather: 'M20 4C11 4 6 9 6 18l-2 2M6 18c6 0 11-4 12-10M9 15h6M11 11h5',
  leaf: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15M5 19l8-8',
  prayer: 'M6 21V10a6 6 0 0 1 12 0v11M4 21h16M9 21v-6a3 3 0 0 1 6 0v6M12 4V2',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 21h6M10 17h4',
  mask: 'M4 6c3 1 13 1 16 0v5c0 5-4 9-8 9s-8-4-8-9zM8.5 11h2M13.5 11h2M9 15c2 1.5 4 1.5 6 0',
  coop: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2-6 5-6s4 2 4 2 1-2 4-2 5 3 5 6',
  chat: 'M4 5h11v8H9l-4 3v-3H4zM15 9h5v8h-1v3l-3-3h-4v-3',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  mug: 'M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 4h-2M8 3v2M11 3v2',
  walk: 'M13 4.5a1.5 1.5 0 1 0 0-.01M10 21l2-6 3 3v3M9 12l2-4 3 2 3 1M7 10l2-2',
  lungs: 'M12 3v8M12 11c-1 1-3 1.5-4 1M12 11c1 1 3 1.5 4 1M8 7c-3 1-4 6-4 10 0 2 1 3 3 3s3-1 3-3V9M16 7c3 1 4 6 4 10 0 2-1 3-3 3s-3-1-3-3V9',
  waves: 'M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0',
  body: 'M12 5.5a1.5 1.5 0 1 0 0-.01M6 9h12M12 9v6M9 21l3-6 3 6',
  scan: 'M12 5.5a1.5 1.5 0 1 0 0-.01M8 9h8M12 9v6M10 21l2-6 2 6M3 4h3M18 4h3M3 20h3M18 20h3',
  focus: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3',
  hand5: 'M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2 7-6 7-3 0-4-2-6-5l-1-2a1.5 1.5 0 0 1 2.5-1.5L8 13',
  cloud: 'M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z',
  ear: 'M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0M10 9a2 2 0 0 1 4 0',
  stretch: 'M12 4.5a1.5 1.5 0 1 0 0-.01M5 8l7 2 7-2M12 10v5M9 21l3-6 3 6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  pin: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  hourglass: 'M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9',
  group: 'M12 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 20c0-3 2-6 5-6s5 3 5 6M2 18c0-2 1-4 3-4M22 18c0-2-1-4-3-4',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z'
};
const icon = k => `<svg class="nd-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path pathLength="1" d="${P[k] || P.leaf}"/></svg>`;
const E = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
.ndm{--nv:#1F2F5C;--tx:#2A3042;--ln:#E3E8F1;color:var(--tx);direction:rtl;text-align:right}
.ndm *{box-sizing:border-box}.ndm h2,.ndm h3{color:var(--nv);line-height:1.45}
.nd-sh{text-align:center;margin:0 auto 16px;max-width:760px}.nd-sh h2{margin:6px 0;font-size:clamp(21px,3.6vw,29px)}.nd-sh p{margin:6px auto 0;color:#55606C;font-size:16px;line-height:1.8}
.nd-kk{display:inline-block;font-weight:800;font-size:13px;color:#2F6B4F;background:#EEF6F0;border-radius:99px;padding:4px 12px}
.nd-tri{display:grid;gap:8px;max-width:760px;margin:0 auto 18px}
.nd-tri p{margin:0;background:#fff;border:1px solid var(--ln);border-radius:16px;padding:11px 16px;font-weight:700;font-size:16.5px;color:var(--nv);line-height:1.7;border-inline-start:5px solid var(--c);opacity:0;transform:translateX(-12px);transition:opacity .6s,transform .6s}
.ndm .in .nd-tri p,.nd-tri.in p{opacity:1;transform:none}.nd-tri p:nth-child(2){transition-delay:.15s}.nd-tri p:nth-child(3){transition-delay:.3s}
.nd-dims{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
.nd-dim{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:1px solid var(--ln);border-radius:20px;padding:14px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;transition:transform .25s,box-shadow .25s,border-color .25s;min-height:150px}
.nd-dim:hover,.nd-dim[aria-pressed=true]{transform:translateY(-3px);box-shadow:0 10px 24px rgba(31,47,92,.1);border-color:var(--c)}
.nd-dim:focus-visible,.nd-card:focus-visible,.nd-btn:focus-visible{outline:3px solid #E58A00;outline-offset:3px}
.nd-n{font-size:12px;font-weight:800;color:var(--c)}.nd-dim b{font-size:15.5px;color:var(--nv);line-height:1.45}.nd-dim small{font-size:12px;color:#7A848E;direction:ltr}
.nd-ib{width:52px;height:52px;border-radius:17px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 12%,#fff);color:var(--c)}
.nd-ic{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.nd-ic path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.4s ease .1s}.in .nd-ic path,.nd-ic.on path{stroke-dashoffset:0}
.nd-dim:hover .nd-ib{animation:ndBob 1.2s ease-in-out infinite}@keyframes ndBob{50%{transform:translateY(-3px) rotate(-4deg)}}
.nd-dx{margin-top:12px;background:#fff;border:1px solid var(--ln);border-radius:18px;padding:14px 16px;min-height:64px;font-size:16px;line-height:1.8;border-inline-start:5px solid var(--c,#2F6B4F)}
.nd-dx .lb{display:block;font-weight:800;color:var(--nv)}.nd-dx .nt{display:block;font-size:14px;color:#6A7470;margin-top:4px}
.nd-bal{font-size:14.5px;color:#55606C;text-align:center;max-width:68ch;margin:12px auto 0;line-height:1.8}
.nd-pills{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));margin-top:18px}
.nd-pill{background:#fff;border:1px solid var(--ln);border-radius:22px;padding:16px;border-top:5px solid var(--c)}
.nd-pill h3{margin:6px 0 2px;font-size:18px}.nd-pill .tr{direction:ltr;text-align:right;font-size:12.5px;color:#7A848E}.nd-pill p{font-size:15px;line-height:1.75;margin:8px 0}
.nd-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:10px 18px;border-radius:99px;background:var(--c,#2F6B4F);color:#fff;font-weight:800;font-size:15px}
.nd-btn.o{background:#fff;color:var(--c,#2F6B4F);border:2px solid var(--c,#2F6B4F)}
.nd-grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}
.nd-mini{background:#fff;border:1px solid var(--ln);border-radius:18px;padding:12px 14px;display:flex;gap:12px;align-items:flex-start}
.nd-mini .nd-ib{width:44px;height:44px;border-radius:14px;flex:none}.nd-mini b{display:block;color:var(--nv);font-size:15.5px}.nd-mini span{font-size:14px;color:#55606C;line-height:1.6}.nd-mini em{font-style:normal;font-size:12px;font-weight:800;color:var(--c)}
.nd-rules{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:6px}.nd-rules li{background:#F6F8FB;border-radius:12px;padding:9px 12px;font-size:15px;line-height:1.7}.nd-rules li::before{content:'✓ ';color:var(--c,#2F6B4F);font-weight:800}
.nd-blk{margin:26px 0;background:#fff;border:1px solid var(--ln);border-radius:26px;padding:18px 14px}
.nd-blk>.nd-sh .tr{direction:ltr;color:#7A848E;font-size:13.5px}
.nd-relax{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));align-items:start}
.nd-item{background:#fff;border:1px solid var(--ln);border-radius:18px;overflow:hidden;transition:box-shadow .3s,border-color .3s}.nd-item.open{box-shadow:0 10px 24px rgba(31,47,92,.1);border-color:#B9CDE8}
.nd-card{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:14px;min-height:72px;text-align:right}
.nd-card .t{display:block;font-weight:800;color:var(--nv);font-size:16px}.nd-card .e{display:block;direction:ltr;text-align:right;font-size:12.5px;color:#7A848E}.nd-card .m{display:block;font-size:12.5px;color:#2F6FB5;font-weight:700;margin-top:2px}
.nd-ch{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#F2F4F8;color:#6A7470;font-size:13px;transition:transform .3s}.open .nd-ch{transform:rotate(180deg);background:#2F6FB5;color:#fff}
.nd-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s}.open>.nd-body{grid-template-rows:1fr}.nd-body>div{overflow:hidden}
.nd-in{padding:0 16px 14px}.nd-in p{margin:8px 0;font-size:15.5px;line-height:1.8}.nd-in ol{margin:6px 0;padding-inline-start:22px}.nd-in li{margin:4px 0;font-size:15px;line-height:1.75}
.nd-kv{display:grid;gap:6px;margin-top:8px}.nd-kv div{background:#F6F8FB;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.7}.nd-kv b{color:var(--nv)}.nd-kv .sf{background:#FFF6E8}
.nd-breath{display:flex;flex-direction:column;align-items:center;gap:8px;margin:6px auto 14px}
.nd-orb{width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#DCEBFA,#9CC0E8);display:grid;place-items:center;color:#1F2F5C;font-weight:800;font-size:15px;transform:scale(.75);transition:transform 4s ease-in-out;box-shadow:0 0 0 10px rgba(47,111,181,.08)}
.nd-orb.big{transform:scale(1);transition-duration:4s}.nd-orb.small{transform:scale(.75);transition-duration:5s}
.nd-note{font-size:13px;color:#6A7470;text-align:center;margin:6px 0 0}
.nd-sched{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:6px}
.nd-sched li{display:grid;grid-template-columns:62px 1fr;gap:10px;align-items:center;background:#fff;border:1px solid var(--ln);border-radius:14px;padding:8px 10px;border-inline-start:5px solid var(--c)}
.nd-sched .tm{font-weight:800;color:var(--nv);direction:ltr;text-align:center;font-size:14px}.nd-sched .cg{font-size:12px;font-weight:800;color:var(--c)}
@media (min-width:760px){.nd-dims{grid-template-columns:repeat(5,1fr)}}
@media (prefers-reduced-motion:reduce){.ndm *{animation:none!important;transition:none!important}.nd-tri p{opacity:1;transform:none}.nd-ic path{stroke-dashoffset:0}}
html[data-theme=dark] .nd-dim,html[data-theme=dark] .nd-pill,html[data-theme=dark] .nd-mini,html[data-theme=dark] .nd-blk,html[data-theme=dark] .nd-item,html[data-theme=dark] .nd-dx,html[data-theme=dark] .nd-tri p{background:#18223a;color:#E9EEF6}`;
let cssOn = false;
const css = () => { if (cssOn || document.getElementById('nd-css')) return; cssOn = true; const s = document.createElement('style'); s.id = 'nd-css'; s.textContent = CSS; document.head.appendChild(s); };

const dimC = id => (D.dims.find(d => d.id === id) || {}).c || '#2F6B4F';
/* landing section: 3 messages + 5 interactive dimension cards + 3 pillar teasers. opts.more = link to full catalog (site) or null */
function section(opts = {}) {
  const d0 = D.dims[0];
  return `<div class="ndm" data-nd>
  <div class="nd-sh"><span class="nd-kk">تجربة متوازنة · Une expérience équilibrée</span><h2>خمسة أبعاد تتكامل في كل خرجة</h2></div>
  <div class="nd-tri">${D.msgs.map((m, i) => `<p style="--c:${['#7B5CB8', '#E58A00', '#3E7A6A'][i]}">${m}</p>`).join('')}</div>
  <div class="nd-dims" role="group" aria-label="أبعاد التجربة">${D.dims.map((d, i) => `<button class="nd-dim" type="button" style="--c:${d.c}" data-dim="${i}" aria-pressed="${i === 0}" aria-controls="nd-dx"><span class="nd-ib">${icon(d.i)}</span><span class="nd-n">${i + 1}</span><b>${d.ar}</b><small>${d.en}</small></button>`).join('')}</div>
  <div class="nd-dx" id="nd-dx" aria-live="polite" style="--c:${d0.c}"><span class="lb">${d0.ar}</span>${d0.s}<span class="nt">${d0.note}</span></div>
  <p class="nd-bal">${D.balanceNote}</p>
  ${opts.link ? `<p style="text-align:center;margin:14px 0 0"><a class="nd-btn o" href="${opts.link}">تفاصيل الترفيه والاسترخاء والصلاة</a></p>` : ''}
  ${opts.pills === false ? '' : `<div class="nd-pills">${[['fun', D.fun, 'smile'], ['relax', D.relax, 'feather'], ['spirit', D.spirit, 'prayer']].map(([k, x, i]) => `<div class="nd-pill" style="--c:${dimC(k)}"><span class="nd-ib" style="--c:${dimC(k)}">${icon(i)}</span><h3>${x.t}</h3><div class="tr">${x.en} · ${x.fr}</div><p>${x.lead}</p>
    ${opts.more ? `<a class="nd-btn o" style="--c:${dimC(k)}" href="${opts.more}-${k}">اكتشف التفاصيل</a>` : ''}</div>`).join('')}</div>`}
</div>`;
}
/* full catalog (site page and standalone page) */
function catalog(opts = {}) {
  const F = D.fun, R = D.relax, S = D.spirit, cf = dimC('fun'), cr = dimC('relax'), cs = dimC('spirit');
  const mini = (x, c) => `<div class="nd-mini" style="--c:${c}"><span class="nd-ib">${icon(x.i)}</span><div><b>${x.t}</b><span>${x.s}</span>${x.d ? `<br><em>${x.d}</em>` : ''}</div></div>`;
  return `<div class="ndm" data-nd>
  <section class="nd-blk" id="${opts.idp || 'nd'}-fun" style="--c:${cf}"><div class="nd-sh"><span class="nd-ib" style="margin:0 auto;--c:${cf}">${icon('smile')}</span><h2>${F.t}</h2><div class="tr">${F.en} · ${F.fr}</div><p>${F.lead}</p></div>
    <div class="nd-grid">${F.items.map(x => mini(x, cf)).join('')}</div><ul class="nd-rules">${F.rules.map(r => `<li>${r}</li>`).join('')}</ul></section>

  <section class="nd-blk" id="${opts.idp || 'nd'}-relax" style="--c:${cr}"><div class="nd-sh"><span class="nd-ib" style="margin:0 auto;--c:${cr}">${icon('feather')}</span><h2>${R.t}</h2><div class="tr">${R.en} · ${R.fr}</div><p>${R.lead}</p></div>
    <div class="nd-relax">${R.items.map((x, i) => `<div class="nd-item" data-ri="${i}"><button class="nd-card" type="button" aria-expanded="false" aria-controls="${opts.idp || 'nd'}-r${i}"><span class="nd-ib" style="--c:${cr}">${icon(x.i)}</span><span><span class="t">${x.ar}</span><span class="e">${x.intl}</span><span class="m">${x.dur} · ${x.fmt}</span></span><span class="nd-ch" aria-hidden="true">▾</span></button>
      <div class="nd-body" id="${opts.idp || 'nd'}-r${i}"><div><div class="nd-in"><p>${x.s}</p><b>الخطوات:</b><ol>${x.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      <div class="nd-kv"><div><b>المدّة المقترحة:</b> ${x.dur}</div><div><b>الصيغة:</b> ${x.fmt}</div><div><b>المكان والأدوات:</b> ${x.set}</div><div class="sf"><b>السلامة:</b> ${x.safe}</div></div></div></div></div></div>`).join('')}</div>
    <ul class="nd-rules">${R.general.map(r => `<li>${r}</li>`).join('')}</ul></section>

  <section class="nd-blk" id="${opts.idp || 'nd'}-spirit" style="--c:${cs}"><div class="nd-sh"><span class="nd-ib" style="margin:0 auto;--c:${cs}">${icon('prayer')}</span><h2>${S.t}</h2><div class="tr">${S.en} · ${S.fr}</div><p>${S.lead}</p></div>
    <div class="nd-grid">${S.items.map(x => mini(x, cs)).join('')}</div><ul class="nd-rules">${S.rules.map(r => `<li>${r}</li>`).join('')}</ul></section>
</div>`;
}
function bind(root, o = {}) {
  const play = o.play || (() => {}); if (!root) return;
  root.querySelectorAll('[data-nd]').forEach(box => {
    if (box.dataset.ndb) return; box.dataset.ndb = 1;
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 }); box.querySelectorAll('.nd-tri,.nd-dims,.nd-pills,.nd-grid,.nd-relax,.nd-sh').forEach(el => io.observe(el)); }
    else box.querySelectorAll('.nd-tri,.nd-dims,.nd-pills,.nd-grid,.nd-relax,.nd-sh').forEach(el => el.classList.add('in'));
    const dx = box.querySelector('#nd-dx');
    box.querySelectorAll('[data-dim]').forEach(b => b.addEventListener('click', () => { const d = D.dims[+b.dataset.dim];
      box.querySelectorAll('[data-dim]').forEach(x => x.setAttribute('aria-pressed', x === b)); dx.style.setProperty('--c', d.c);
      dx.innerHTML = `<span class="lb">${d.ar}</span>${d.s}<span class="nt">${d.note}</span>`; play('pop'); }));
    box.querySelectorAll('.nd-card').forEach(b => b.addEventListener('click', () => { const it = b.closest('.nd-item'), op = !it.classList.contains('open'); it.classList.toggle('open', op); b.setAttribute('aria-expanded', op); play(op ? 'pop' : 'soft'); }));
    const orb = box.querySelector('[data-orb]'), go = box.querySelector('[data-orbgo]'); let tm = null;
    if (orb && go) go.addEventListener('click', () => {
      if (tm) { clearTimeout(tm); tm = null; orb.className = 'nd-orb'; orb.textContent = 'جاهز؟'; go.textContent = 'جرّب دقيقة تنفّس هادئ'; go.setAttribute('aria-pressed', false); return; }
      const rm = matchMedia('(prefers-reduced-motion: reduce)').matches; let n = 0; go.textContent = 'توقّف'; go.setAttribute('aria-pressed', true);
      const step = () => { if (n >= 7) { orb.className = 'nd-orb'; orb.textContent = 'أحسنت'; go.textContent = 'جرّب دقيقة تنفّس هادئ'; go.setAttribute('aria-pressed', false); tm = null; play('chime'); return; }
        orb.className = 'nd-orb big'; orb.textContent = 'شهيق'; tm = setTimeout(() => { orb.className = 'nd-orb small'; orb.textContent = 'زفير'; n++; tm = setTimeout(step, 5000); }, 4000); if (rm) orb.style.transition = 'none'; };
      step(); });
  });
}
window.NDimsUI = { css, icon, section, catalog, bind, D };

/* ===================== site-only ===================== */
const T = window.TW; if (!T || !T.V) return;
const { $, V, after } = T;
const sfx = n => T.sfx && T.sfx(n);

/* outing page block: schedule (if planned) + permanent prayer accommodation note */
const catOf = id => D.cats.find(c => c.id === id) || D.cats[0];
T.NPD = {
  outingBlock: o => {
    const sc = Array.isArray(o.schedule) ? o.schedule : [], pr = o.prayer || {};
    return `<div class="ndm" style="margin-top:16px"><div class="card" style="border-top:4px solid ${dimC('spirit')}">
      ${sc.length ? `<span class="kicker">برنامج اليوم</span><ul class="nd-sched">${sc.map(r => { const c = catOf(r.cat); return `<li style="--c:${c.c}"><span class="tm">${E(r.time || '—')}</span><span><span class="cg">${c.ar}</span><br>${E(r.title || '')}${r.dur ? ` <small class="muted">(${E(r.dur)} د)</small>` : ''}</span></li>`; }).join('')}</ul>` : '<p class="small muted">يُعلن برنامج اليوم التفصيلي قريباً.</p>'}
      <h3 style="margin:14px 0 4px;display:flex;gap:8px;align-items:center"><span class="nd-ib" style="--c:${dimC('spirit')};width:40px;height:40px">${icon('prayer')}</span> وقت للصلاة لمن يرغب</h3>
      <p class="small" style="margin:4px 0">${pr.time ? `الموعد المبرمج: <b dir="ltr">${E(pr.time)}</b>${pr.prayers ? ` (${E(pr.prayers)})` : ''} حسب مواقيت يوم الخرجة ومكانها. ` : 'يُحدَّد موعد استراحة الصلاة حسب مواقيت يوم الخرجة ومكانها. '}${pr.place ? E(pr.place) + '. ' : ''}${pr.collective ? 'صلاة جماعية عندما يكون ذلك ممكناً وبرغبة المشاركين. ' : ''}</p>
      <p class="small muted" style="margin:0">الصلاة اختيارية تماماً ولا ضغط على أحد، والوقت نفسه استراحة حرّة لمن لا يرغب.</p></div></div>`;
  }
};

/* ---------- #nature-dims : full catalog page ---------- */
V['nature-dims'] = () => T.head('أبعاد التجربة: ترفيه، استرخاء، واحترام الجانب الروحي', '<a href="#nature">Nature &amp; Psychology</a> / أبعاد التجربة', 'ليست مجرد أنشطة نفسية… بل تجربة متوازنة تجمع المتعة والاسترخاء واكتشاف الذات، مع وقت للصلاة لمن يرغب.') +
  `<section class="band" style="padding-top:12px"><div class="wrap">${section({})}${catalog({ idp: 'ndp' })}
  <div style="text-align:center;margin:18px 0"><a class="btn p" href="#nature">العودة إلى الخرجات والتسجيل</a> <a class="btn o" href="#charter">ميثاق المجموعة</a> <a class="btn o" href="#nature-plan">أداة تخطيط الخرجة (للمنظّم)</a></div></div></section>`;
after['nature-dims'] = () => { css(); bind($('#main') || document.body, { play: sfx });
  const h = (location.hash.match(/^#nature-dims-(fun|relax|spirit)$/) || [])[1]; if (h) setTimeout(() => { const t = document.getElementById('ndp-' + h); t && t.scrollIntoView({ block: 'start' }); }, 60); };
['fun', 'relax', 'spirit'].forEach(k => { V['nature-dims-' + k] = V['nature-dims']; after['nature-dims-' + k] = after['nature-dims']; });

/* ---------- #nature-plan : organiser planner (local only, exports JSON for nature-data.js) ---------- */
const PK = 'nature_plan';
const blank = () => ({ title: '', theme: '', date: '', destination: '', start: '', end: '', rows: [], prayer: { prayers: '', time: '', dur: 25, place: '', collective: true, note: '' } });
const fromTpl = id => { const t = D.templates.find(x => x.id === id) || D.templates[0], p = blank(); p.rows = t.rows.map(([cat, title, dur]) => ({ cat, title, dur, time: '' })); return p; };
const load = () => { const p = T.store.get(PK); return p && Array.isArray(p.rows) ? p : fromTpl('half'); };
const ensurePrayer = p => { if (!p.rows.some(r => r.cat === 'prayer')) p.rows.splice(Math.min(4, p.rows.length), 0, { cat: 'prayer', title: 'استراحة الصلاة للمهتمين', dur: 25, time: '' }); return p; };
const PLACES = ['مكان نظيف وآمن متوفّر في عين المكان', 'مسجد أو مصلّى قريب من الوجهة', 'مساحة نظيفة نجهّزها (سجّادات وتحديد القبلة)', 'يُحدَّد بعد معاينة المكان'];

V['nature-plan'] = () => T.head('أداة تخطيط الخرجة', '<a href="#nature">Nature &amp; Psychology</a> / تخطيط خرجة', 'للمنظّم: ابنِ برنامج كل خرجة بتوازن مرن بين الأبعاد الخمسة. استراحة الصلاة موجودة دائماً ويُضبط توقيتها حسب تاريخ الخرجة ووجهتها.') +
  `<section class="band" style="padding-top:12px"><div class="wrap ndm" id="ndplan"></div></section>`;
after['nature-plan'] = () => {
  css(); const box = $('#ndplan'); if (!box) return; box.setAttribute('data-nogate', '');
  let p = ensurePrayer(load());
  const save = () => T.store.set(PK, p);
  const mins = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
  const hm = n => String(Math.floor(n / 60) % 24).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  const draw = () => {
    const tot = {}; let all = 0; p.rows.forEach(r => { const d = +r.dur || 0; tot[r.cat] = (tot[r.cat] || 0) + d; all += d; });
    const warn = [];
    if (!p.prayer.time) warn.push('أدخل موعد استراحة الصلاة حسب مواقيت الصلاة الرسمية ليوم الخرجة وولاية الوجهة.');
    if (!p.prayer.place) warn.push('حدّد ترتيبات مكان الصلاة (لا نفترض وجود مصلّى في كل وجهة).');
    if (!tot.fun) warn.push('لا يوجد وقت للترفيه: الترفيه جزء أصيل من كل خرجة.');
    if (!tot.relax) warn.push('لم تُبرمج لحظة استرخاء أو تنفّس.');
    if ((tot.psy || 0) + (tot.drama || 0) > all * .6 && all) warn.push('الأنشطة النفسية تأخذ أغلب اليوم: فكّر في تخفيفها لصالح الترفيه والراحة.');
    box.innerHTML = `
    <div class="card"><div class="grid two">
      ${[['title', 'عنوان الخرجة'], ['theme', 'الموضوع النفسي'], ['destination', 'الوجهة'], ['date', 'التاريخ', 'date'], ['start', 'ساعة الانطلاق', 'time'], ['end', 'ساعة العودة التقريبية', 'time']].map(([k, l, t]) => `<label class="f">${l}<input class="in" data-f="${k}" type="${t || 'text'}" value="${E(p[k])}"></label>`).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${D.templates.map(t => `<button class="btn o sm" type="button" data-tpl="${t.id}">قالب: ${t.t}</button>`).join('')}<button class="btn o sm" type="button" data-auto>احسب الأوقات من ساعة الانطلاق</button></div></div>

    <div class="card" style="margin-top:12px"><h3 style="margin:0 0 4px">توازن الأبعاد في هذه الخرجة</h3><p class="small muted" style="margin:0 0 8px">تقديري، دون نسب مفروضة. المجموع: ${Math.floor(all / 60)} س ${all % 60} د</p>
      <div style="display:flex;height:14px;border-radius:8px;overflow:hidden;background:#EEF1F5">${D.cats.filter(c => tot[c.id]).map(c => `<i title="${c.ar}" style="width:${tot[c.id] / all * 100}%;background:${c.c}"></i>`).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px;font-size:13px">${D.cats.map(c => `<span><b style="color:${c.c}">●</b> ${c.ar}: ${tot[c.id] || 0} د</span>`).join('')}</div>
      ${warn.length ? `<ul class="nd-rules" style="--c:#B5523B">${warn.map(w => `<li style="background:#FFF6E8">${w}</li>`).join('')}</ul>` : '<p class="small" style="color:#2F6B4F;margin:8px 0 0">✓ البرنامج متوازن ويتضمّن استراحة الصلاة.</p>'}</div>

    <div class="card" style="margin-top:12px"><h3 style="margin:0 0 8px">برنامج اليوم</h3>
      <div style="display:grid;gap:8px">${p.rows.map((r, i) => { const c = catOf(r.cat), lock = r.cat === 'prayer' && p.rows.filter(x => x.cat === 'prayer').length === 1;
        return `<div style="display:grid;grid-template-columns:84px 1fr;gap:8px;border:1px solid #E3E8F1;border-inline-start:5px solid ${c.c};border-radius:14px;padding:8px">
          <input class="in" type="time" data-r="${i}" data-k="time" value="${E(r.time)}" aria-label="الوقت">
          <div style="display:grid;gap:6px;grid-template-columns:1fr 1fr 70px"><select class="in" data-r="${i}" data-k="cat" aria-label="الفئة" ${lock ? 'disabled title="استراحة الصلاة إلزامية في كل برنامج"' : ''}>${D.cats.map(x => `<option value="${x.id}" ${x.id === r.cat ? 'selected' : ''}>${x.ar}</option>`).join('')}</select>
            <input class="in" data-r="${i}" data-k="title" value="${E(r.title)}" aria-label="النشاط" list="ndacts">
            <input class="in" type="number" min="5" max="240" step="5" data-r="${i}" data-k="dur" value="${E(r.dur)}" aria-label="المدّة بالدقائق"></div>
          <div></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn o sm" type="button" data-up="${i}" aria-label="أعلى">↑</button><button class="btn o sm" type="button" data-dn="${i}" aria-label="أسفل">↓</button>
            ${lock ? '<span class="small muted" style="align-self:center">🔒 استراحة الصلاة ثابتة في كل برنامج</span>' : `<button class="btn o sm" type="button" data-del="${i}">حذف</button>`}</div></div>`; }).join('')}</div>
      <datalist id="ndacts">${[...D.fun.items.map(x => x.t), ...D.relax.items.map(x => x.ar), 'ورشة الموضوع النفسي للخرجة', 'نشاط مستوحى من السيكودراما', 'استراحة الصلاة للمهتمين', 'وجبة ووقت حرّ', 'دائرة ختام'].map(x => `<option value="${E(x)}">`).join('')}</datalist>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${D.cats.map(c => `<button class="btn o sm" type="button" data-add="${c.id}" style="border-color:${c.c};color:${c.c}">+ ${c.ar}</button>`).join('')}</div></div>

    <div class="card" style="margin-top:12px;border-top:4px solid ${dimC('spirit')}"><h3 style="margin:0 0 4px;display:flex;gap:8px;align-items:center"><span class="nd-ib" style="--c:${dimC('spirit')};width:40px;height:40px">${icon('prayer')}</span> ترتيبات الصلاة (دائمة في كل خرجة)</h3>
      <p class="small muted" style="margin:0 0 8px">لا مواقيت مخزّنة في الموقع: راجع التقويم الرسمي لمواقيت الصلاة لتاريخ الخرجة وولاية الوجهة، ثم أدخل الموعد هنا.</p>
      <div class="grid two"><label class="f">الصلاة/الصلوات التي تقع خلال الخرجة<input class="in" data-pr="prayers" value="${E(p.prayer.prayers)}" placeholder="مثلاً: الظهر، العصر"></label>
        <label class="f">موعد الاستراحة<input class="in" type="time" data-pr="time" value="${E(p.prayer.time)}"></label>
        <label class="f">المدّة (دقائق)<input class="in" type="number" min="10" max="60" step="5" data-pr="dur" value="${E(p.prayer.dur)}"></label>
        <label class="f">المكان المتاح<select class="in" data-pr="place"><option value="">اختر…</option>${PLACES.map(x => `<option ${x === p.prayer.place ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>
      <label class="chk" style="margin-top:8px"><input type="checkbox" data-pr="collective" ${p.prayer.collective ? 'checked' : ''}><span>صلاة جماعية عندما يكون ذلك عملياً وبرغبة المشاركين</span></label>
      <label class="f" style="margin-top:8px">ملاحظة تنظيمية (اختياري)<input class="in" data-pr="note" value="${E(p.prayer.note)}" placeholder="ماء للوضوء، سجّادات، تحديد القبلة…"></label>
      <p class="small" style="margin:8px 0 0">الصلاة اختيارية، ولا ضغط على أحد. الوقت نفسه استراحة حرّة لمن لا يرغب. لا نقاشات دينية أو سياسية في الخرجات الاعتيادية.</p></div>

    <div class="card" style="margin-top:12px"><h3 style="margin:0 0 6px">التصدير</h3><p class="small muted" style="margin:0 0 8px">البرنامج محفوظ على هذا الجهاز فقط. انسخ كتلة الخرجة والصقها في <code dir="ltr">outings</code> داخل nature-data.js (الحالة 'draft' حتى تأكيد التفاصيل).</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn p sm" type="button" data-exp>انسخ كتلة الخرجة (JSON)</button><button class="btn o sm" type="button" data-print>اطبع البرنامج</button><button class="btn o sm" type="button" data-reset>ابدأ من جديد</button></div>
      <pre id="ndexp" dir="ltr" style="display:none;white-space:pre-wrap;font-size:12px;background:#F6F8FB;border-radius:12px;padding:10px;margin-top:10px;max-height:260px;overflow:auto"></pre></div>`;
  };
  const out = () => { const id = (p.title || 'outing').trim().replace(/\s+/g, '-').replace(/[^\w؀-ۿ-]/g, '').slice(0, 40) || 'outing';
    return { id, status: 'draft', season: '', title: p.title, theme: p.theme, desc: '', destination: p.destination, date: p.date, duration: p.start && p.end ? p.start + ' – ' + p.end : '', profile: '', activities: [], photo: '', price: '', places: '',
      schedule: p.rows.map(r => ({ time: r.time, cat: r.cat, title: r.title, dur: +r.dur || '' })), prayer: { prayers: p.prayer.prayers, time: p.prayer.time, dur: +p.prayer.dur || '', place: p.prayer.place, collective: !!p.prayer.collective, note: p.prayer.note } }; };
  box.addEventListener('input', e => { const t = e.target;
    if (t.dataset.f) { p[t.dataset.f] = t.value; save(); return; }
    if (t.dataset.pr) { p.prayer[t.dataset.pr] = t.type === 'checkbox' ? t.checked : t.value; if (t.dataset.pr === 'time') { const r = p.rows.find(x => x.cat === 'prayer'); if (r && !r.time) r.time = t.value; } save(); return; }
    if (t.dataset.r != null) { p.rows[+t.dataset.r][t.dataset.k] = t.value; save(); } });
  box.addEventListener('change', e => { const t = e.target; if (t.dataset.k === 'cat' || t.dataset.k === 'dur' || t.dataset.pr === 'place' || t.dataset.pr === 'time' || t.dataset.pr === 'collective') { ensurePrayer(p); save(); draw(); sfx('tick'); } });
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.tpl) { const keep = { ...p }; p = fromTpl(d.tpl); ['title', 'theme', 'date', 'destination', 'start', 'end', 'prayer'].forEach(k => p[k] = keep[k]); }
    else if (d.add) { p.rows.push({ cat: d.add, title: d.add === 'prayer' ? 'استراحة الصلاة للمهتمين' : '', dur: 20, time: '' }); }
    else if (d.del != null) { const r = p.rows[+d.del]; if (r.cat === 'prayer' && p.rows.filter(x => x.cat === 'prayer').length === 1) return; p.rows.splice(+d.del, 1); }
    else if (d.up != null) { const i = +d.up; if (i > 0) [p.rows[i - 1], p.rows[i]] = [p.rows[i], p.rows[i - 1]]; }
    else if (d.dn != null) { const i = +d.dn; if (i < p.rows.length - 1) [p.rows[i + 1], p.rows[i]] = [p.rows[i], p.rows[i + 1]]; }
    else if (d.auto != null) { let m = mins(p.start); if (m == null) { T.toast && T.toast('أدخل ساعة الانطلاق أولاً'); return; } p.rows.forEach(r => { r.time = hm(m); m += +r.dur || 0; }); const pr = p.rows.find(r => r.cat === 'prayer'); if (pr && p.prayer.time) pr.time = p.prayer.time; }
    else if (d.exp != null) { const s = JSON.stringify(out(), null, 2), pre = $('#ndexp'); pre.style.display = 'block'; pre.textContent = s; try { navigator.clipboard.writeText(s).then(() => T.toast && T.toast('نُسخت كتلة الخرجة')).catch(() => {}); } catch (x) { } sfx('chime'); return; }
    else if (d.print != null) { const o = out(), w = document.createElement('div'); w.className = 'nd-print';
      w.innerHTML = `<style>@media print{body>*:not(.nd-print){display:none!important}.nd-print{display:block!important}}.nd-print{display:none;direction:rtl;font-family:inherit;padding:20px}.nd-print td{border:1px solid #ccc;padding:6px}</style><h2>${E(o.title || 'خرجة Nature & Psychology')}</h2><p>${E(o.theme)} · ${E(o.destination)} · ${E(o.date)}</p><table style="border-collapse:collapse;width:100%">${o.schedule.map(r => `<tr><td dir="ltr">${E(r.time)}</td><td>${catOf(r.cat).ar}</td><td>${E(r.title)}</td><td>${E(r.dur)} د</td></tr>`).join('')}</table><p>الصلاة: ${E(o.prayer.prayers)} ${E(o.prayer.time)} · ${E(o.prayer.place)} · ${o.prayer.collective ? 'جماعة عند الإمكان' : ''}. الصلاة اختيارية.</p>`;
      document.body.appendChild(w); window.print(); setTimeout(() => w.remove(), 1000); return; }
    else if (d.reset != null) { p = fromTpl('half'); }
    else return;
    ensurePrayer(p); save(); draw(); sfx('pop'); });
  draw();
};
})();
