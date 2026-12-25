/* «الكتيّبات التفاعلية» in the site: #ib (library) and #ib-<id> (fill on the device, autosave),
   with PDF (fillable, printable) and standalone HTML downloads from assets/ib/. Content: ib-data.js · engine: ib-core.js */
(function () {
const T = window.TW, B = window.TW_IB, IB = window.IB; if (!T || !B || !IB) return;
const { $, esc, ic, V, after } = T;
const key = id => 'ib_' + id, get = id => T.store.get(key(id)) || {}, set = (id, v) => T.store.set(key(id), v);
const AGEL = { pre: '4–5 سنوات', child: '6–12 سنة', teen: '13–17 سنة', adult: '18+' };
const PROGL = { adhd: 'فرط الحركة وتشتّت الانتباه', anx: 'القلق ونوبات الهلع', pr: 'التعافي من الإباحية', sub: 'التعافي من المخدّرات' };
const css = () => { if (!$('#ib-css')) document.head.insertAdjacentHTML('beforeend', `<style id="ib-css">${IB.css}
.ibgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:14px}
.ibcard{--a:#1B5E91;--s:#EEF4FA;display:flex;flex-direction:column;gap:8px;border:1px solid #E3E8F1;border-top:5px solid var(--a);border-radius:18px;padding:16px;background:#fff}
.ibcard h3{margin:0;font-size:18px}.ibcard .tags{display:flex;flex-wrap:wrap;gap:6px}.ibcard .tags span{background:var(--s);color:var(--a);border-radius:99px;padding:3px 10px;font-size:12.5px;font-weight:700}
.ibcard .row{margin-top:auto}.ibdl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 12px}
html[data-theme=dark] .ibcard,html[data-theme=dark] .ibsec,html[data-theme=dark] .ibtoc a,html[data-theme=dark] .ibprog{background:#1b2240;color:#fff}</style>`); };
const pct = b => { const v = get(b.id), n = IB.countFields(b); return Math.min(100, Math.round(Object.keys(v).length / n * 100)); };
const dl = b => `<a class="btn ghost sm" href="assets/ib/${b.id}.pdf" download>${ic('doc')} PDF مجاني (10 صفحات)</a><button class="btn o sm" type="button" data-dgbuy="ib-${b.id}">${ic('check')} اطلب نسخة HTML</button>`;
const card = b => { const h = IB.HUE[b.hue] || IB.HUE.blue, p = pct(b); return `<div class="ibcard rv" style="--a:${h[0]};--s:${h[1]}"><div class="tags"><span>${esc(PROGL[b.prog] || '')}</span>${b.age ? `<span>${AGEL[b.age]}</span>` : ''}<span>${b.sec.length - 1} أقسام</span></div><h3>${esc(b.title)}</h3><p class="small muted" style="margin:0">${esc(b.sub)}</p><p class="small" style="margin:0"><b>${esc(b.who)}</b></p>${p ? `<div class="ibbar"><i style="width:${p}%;background:${h[0]}"></i></div><small class="muted">أنجزت ${p}%</small>` : ''}<div class="row"><a class="btn p sm" href="#ib-${b.id}">${ic('bulb')} ${p ? 'أكمل' : 'ابدأ'} الكتيّب</a></div><div class="row">${dl(b)}</div></div>`; };

V.ib = () => T.head('الكتيّبات التفاعلية', 'الكتيّبات التفاعلية', 'كتيّبات عملية تملؤها على هاتفك (تُحفظ إجاباتك على جهازك فقط)، أو تحمّل منها 10 صفحات PDF مجاناً للملء والطباعة، أو تطلب نسخة HTML كاملة. كل كتيّب فيه قياس قبل وبعد لترى تقدّمك.') +
  `<section class="band" style="padding-top:16px"><div class="wrap">${Object.keys(PROGL).map(pg => { const L = B.filter(b => b.prog === pg); return L.length ? `<h2 style="margin:18px 0 10px">${esc(PROGL[pg])}</h2><div class="ibgrid">${L.map(card).join('')}</div>` : ''; }).join('')}
  <p class="small muted" style="margin-top:16px">محتوى تثقيفي وتدريبي، وليس تشخيصاً ولا بديلاً عن المتابعة مع مختص.</p></div></section>`;
after.ib = css;
B.forEach(b => {
  V['ib-' + b.id] = () => T.head(esc(b.title), `<a href="#ib">الكتيّبات التفاعلية</a> / ${esc(b.title)}`, '') + `<section class="band" style="padding-top:12px"><div class="wrap"><div class="ibdl">${dl(b)}<a class="btn ghost sm" href="#${b.prog}">${ic('compass')} البرنامج كاملاً</a><button class="btn ghost sm" type="button" id="ibclr">مسح إجاباتي</button></div><div id="ibroot">${IB.web(b, get(b.id))}</div></div></section>`;
  after['ib-' + b.id] = () => { css(); const r = $('#ibroot'); IB.bind(r, b, () => get(b.id), v => set(b.id, v));
    $('#ibclr').onclick = () => { let ok = true; try { ok = window.confirm('مسح كل إجاباتك في هذا الكتيّب من جهازك؟'); } catch (e) { } if (ok) { set(b.id, {}); T.route(); } }; };
});

/* links from the programs, the menu and the services list */
const band = pg => `<section class="band" style="padding:6px 0"><div class="wrap"><div class="card" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;border-inline-start:5px solid #D9800F"><div><b>${ic('book')} الكتيّب التفاعلي لهذا البرنامج</b><p class="small muted" style="margin:4px 0 0">املأه على هاتفك، أو حمّله PDF قابلاً للملء والطباعة.</p></div><div class="row">${B.filter(b => b.prog === pg).map(b => `<a class="btn ${pg === 'adhd' ? 'ghost' : 'p'} sm" href="#ib-${b.id}">${esc(b.age ? AGEL[b.age] : 'افتح الكتيّب')}</a>`).join('')}</div></div></div></section>`;
['anx', 'pr', 'sub', 'adhd'].forEach(pg => { const o = V[pg]; if (o) V[pg] = (...a) => { const h = o(...a), i = h.lastIndexOf('</section>'); return i > 0 ? h.slice(0, i + 10) + band(pg) + h.slice(i + 10) : h + band(pg); }; });
})();
