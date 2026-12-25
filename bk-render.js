/* «مخطّط التعافي العملي» — A4 sheet renderer, no dependencies. Needs window.TW_PD (pd-data + wellness-data) and window.TW_BK.
   BKR.cover(id) · BKR.sheet(id, n 1..6) · BKR.book(id) · BKR.css · BKR.list() · BKR.titles(id) */
window.BKR = (() => {
const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* logo palette (walid-icons BRAND), with very light tints so the pages stay easy on the eyes */
const HUE = { blue: ['#2B4C9B', '#EFF3FB'], green: ['#4F9A3A', '#F0F7EC'], orange: ['#DD8A2E', '#FDF4E8'], purple: ['#8A4FA8', '#F6EFF9'] };
const SK = '#F2C29E', SKD = '#E0A57E', NV = '#1F2F5C';
const BOX = { goal: 'blue', mine: 'purple', ck: 'green', qs: 'blue', bw: 'green', im: 'orange', notes: 'purple' };
const bv = h => `--a:${HUE[h][0]};--s:${HUE[h][1]}`;
const SVG = {
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.1-1.5 2.1M12 17.5h.01"/></svg>',
  sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-3 2.5-5 6-5 0 3-2.5 5-6 5z"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5h.01"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  leaf: '<svg viewBox="0 0 60 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10h56"/><path d="M14 10c3-5 8-6 11-5-2 4-6 6-11 5zM30 10c3 5 8 6 11 5-2-4-6-6-11-5zM44 10c2-4 6-5 9-4-2 3-5 5-9 4z"/></svg>'
};
const css = `
.bkp{width:210mm;height:297mm;box-sizing:border-box;padding:11mm 12mm 9mm;background:#FFFCF6;color:#2A3042;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;direction:rtl;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:2.6mm;page-break-after:always;break-after:page}
.bkp *{box-sizing:border-box}.bkp h1,.bkp h2,.bkp h3,.bkp h4{font-family:'Alexandria','IBM Plex Sans Arabic',sans-serif;margin:0;color:#1F2F5C;line-height:1.25}
.bkp .no{text-align:center;font:700 13px 'Alexandria',sans-serif;color:#1F2F5C;margin-bottom:-1mm}
.bkp .tt{text-align:center;font-size:30px;font-weight:800}
.bkp .sb{text-align:center;color:var(--a);font-weight:700;font-style:italic;font-size:15px}
.bkp .box{border:1.6px solid var(--a);border-radius:12px;background:#fff;padding:2.2mm 3.2mm}
.bkp .box.t{background:var(--s)}
.bkp .hd{display:flex;align-items:center;justify-content:space-between;gap:8px;font:700 14px 'Alexandria',sans-serif;color:#1F2F5C;margin-bottom:1.6mm}
.bkp .ico{width:26px;height:26px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;flex:none}.bkp .ico svg{width:16px;height:16px}
.bkp .goal{display:flex;align-items:center;gap:4mm}.bkp .goal p{margin:0;flex:1;font-size:13px;line-height:1.6}
.bkp .goal .gl{display:flex;align-items:center;gap:2mm;border-inline-start:1.5px solid var(--a);padding-inline-start:3mm;font:700 13px 'Alexandria',sans-serif;color:#1F2F5C;white-space:nowrap}
.bkp .chips{display:flex;flex-wrap:wrap;gap:1.6mm;justify-content:center}.bkp .chip{background:var(--s);border:1px solid var(--a);border-radius:99px;padding:1mm 3mm;font-size:11.5px;font-weight:600}
.bkp .dia{position:relative}
.bkp .pill{display:block;width:max-content;margin:0 auto 2mm;background:var(--a);color:#fff;border-radius:8px;padding:.8mm 4mm;font:700 13px 'Alexandria',sans-serif}
.bkp .cyc{position:relative;height:62mm;width:118mm;margin:0 auto}
.bkp .cyc svg.ar{position:absolute;inset:0;width:100%;height:100%;color:var(--a)}
.bkp .cn{position:absolute;width:37mm;height:26mm;border:2px solid #1F2F5C;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2mm}
.bkp .cn b{font:700 12.5px 'Alexandria',sans-serif;color:#1F2F5C}.bkp .cn small{font-size:9.6px;line-height:1.35}
.bkp .cn i{position:absolute;top:-2mm;width:6mm;height:6mm;border-radius:50%;background:var(--a);color:#fff;font:700 11px/6mm 'Alexandria';font-style:normal;text-align:center}
.bkp .cc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:24mm;height:24mm;border-radius:50%;background:var(--s);display:grid;place-items:center;text-align:center;font:800 14px 'Alexandria',sans-serif;color:var(--a)}
.bkp .steps{display:flex;gap:2mm;align-items:stretch}.bkp .st{flex:1;background:var(--s);border-radius:10px;padding:2mm;text-align:center;position:relative}
.bkp .st i{display:inline-block;width:7mm;height:7mm;border-radius:50%;background:var(--a);color:#fff;font:700 12px/7mm 'Alexandria';font-style:normal}
.bkp .st b{display:block;font:700 12.5px 'Alexandria',sans-serif;color:#1F2F5C;margin:1mm 0}.bkp .st small{font-size:11px;line-height:1.45;display:block}
.bkp .st+.st:before{content:'←';position:absolute;right:-2.4mm;top:40%;color:var(--a);font-weight:700;transform:translateX(50%)}
.bkp .split{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.bkp .split>div{border-radius:10px;padding:2mm 3mm}
.bkp .split .l{background:#F3F1EC}.bkp .split .r{background:var(--s)}
.bkp .split h4{font-size:13px;margin-bottom:1mm}.bkp .split ul{margin:0;padding-inline-start:5mm;font-size:12px;line-height:1.7}
.bkp .scale .rw{display:flex;align-items:center;gap:2mm;font-size:12px;margin:1.3mm 0}.bkp .scale .rw span{flex:1;border-bottom:1px dotted #999;min-height:5mm}
.bkp .sq{display:flex;gap:.8mm}.bkp .sq em{width:4.4mm;height:4.4mm;border:1px solid var(--a);border-radius:2px;font:8px/4.2mm sans-serif;font-style:normal;text-align:center;color:#999}
.bkp .wheel{position:relative;height:56mm;width:120mm;margin:0 auto}.bkp .wc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:26mm;height:26mm;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;font:800 14px 'Alexandria',sans-serif}
.bkp .wp{position:absolute;transform:translate(-50%,-50%);background:var(--s);border:1.4px solid var(--a);border-radius:12px;padding:1.4mm 2.6mm;font:600 11.5px 'IBM Plex Sans Arabic';text-align:center;max-width:36mm}
.bkp .wheel svg{position:absolute;inset:0;width:100%;height:100%;color:var(--a);opacity:.5}
.bkp .two{display:grid;grid-template-columns:1.25fr 1fr;gap:3mm}.bkp .two.eq{grid-template-columns:1fr 1fr}
.bkp .ln{display:flex;gap:2mm;font-size:12px;margin:1.6mm 0;align-items:flex-end}.bkp .ln b{font-weight:600;white-space:nowrap}.bkp .ln span{flex:1;border-bottom:1px solid #9AA3B5;min-height:5mm}
.bkp .ck{list-style:none;margin:0;padding:0;font-size:11.5px;line-height:1.6}.bkp .ck li{display:flex;align-items:center;gap:2mm}.bkp .ck li:before{content:'';width:3.4mm;height:3.4mm;border:1.3px solid #1F2F5C;border-radius:2px;flex:none}
.bkp .qs{list-style:none;margin:0;padding:0;font-size:12.4px;line-height:1.85}.bkp .qs li{display:flex;gap:2mm;align-items:baseline}.bkp .qs li:before{content:'';width:2mm;height:2mm;border-radius:50%;background:var(--a);flex:none;transform:translateY(-.4mm)}
.bkp .note{font-size:12px;line-height:1.65;margin:0}
.bkp .close{display:flex;align-items:center;justify-content:center;gap:4mm;color:var(--a);font:700 14px 'Alexandria',sans-serif;text-align:center;margin-top:auto}.bkp .close svg{width:18mm;color:#7FA88F}
.bkp .notes{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.bkp .mood{display:flex;justify-content:space-around;margin-bottom:1.5mm}.bkp .mood label{display:flex;flex-direction:column;align-items:center;color:var(--a);font-size:9.5px}.bkp .mood svg{width:10mm;height:10mm}
.bkp .area{flex:1;min-height:8mm;background:repeating-linear-gradient(to bottom,transparent 0 7.4mm,#C9CFDA 7.4mm 7.6mm)}
.bkp .tb{display:flex;align-items:center;gap:3mm;margin:-3mm 0 -1mm}.bkp .tb img{width:11mm;height:11mm;object-fit:contain}.bkp .tb b{display:block;font:700 13px 'Alexandria';color:#1F2F5C}.bkp .tb small{font-size:9.5px;color:#6B7285}.bkp .tb>span{margin-inline-start:auto;text-align:left;font-size:9.5px;color:#6B7285;line-height:1.4}.bkp .tb>span b{font-size:11px;color:var(--a)}
.bkp .bar4{height:1.2mm;border-radius:2mm;background:linear-gradient(90deg,#8A4FA8,#DD8A2E,#4F9A3A,#2B4C9B);opacity:.75}
.bkp .down .dn{display:flex;align-items:flex-end;gap:2mm;background:var(--s);border-radius:9px;padding:1.4mm 3mm;font-size:12px}.bkp .down .dn b{white-space:nowrap;color:#1F2F5C}.bkp .down .dn small{color:#6B7285;white-space:nowrap}.bkp .down .dn span{flex:1;border-bottom:1px solid #9AA3B5;min-height:5mm}.bkp .da{display:block;text-align:center;font-style:normal;color:var(--a);line-height:1;font-size:12px}
.bkp table.dt{width:100%;border-collapse:separate;border-spacing:0 1.2mm;font-size:11.5px}.bkp .dt th{font:700 11.5px 'Alexandria';color:#1F2F5C;text-align:right;padding:0 2mm}.bkp .dt td{background:var(--s);padding:1.6mm 2mm;vertical-align:middle;line-height:1.5}.bkp .dt td:first-child{border-radius:0 8px 8px 0;white-space:nowrap}.bkp .dt td:last-child{border-radius:8px 0 0 8px;text-align:center;width:12mm}
.bkp .cb{display:inline-block;width:4.2mm;height:4.2mm;border:1.3px solid #1F2F5C;border-radius:2px}
.bkp .ice{position:relative}.bkp .ice .lv{border-radius:10px;padding:1.8mm 3mm;margin:1mm 0;font-size:11.5px}.bkp .ice .lv b{font:700 13px 'Alexandria';color:#1F2F5C;display:inline}.bkp .ice .lv small{margin-inline-start:2mm;font-size:11px}.bkp .ice .ln{margin:1mm 0 0}
.bkp .ice .l0{background:#EFF3FB;margin-inline:18mm}.bkp .ice .l1{background:#E3EAF8;margin-inline:9mm}.bkp .ice .l2{background:#D5DFF3}.bkp .ice .wl{border-top:1.4px dashed #2B4C9B;text-align:center;font-size:10px;color:#2B4C9B;margin:1mm 0 -1mm}
.bkp .sg{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm}.bkp .sg div{background:#fff;border-radius:8px;padding:1.6mm 2mm;opacity:.7}.bkp .sg div.on{opacity:1;outline:1.6px solid var(--a)}.bkp .sg b{display:block;font:700 11.5px 'Alexandria';color:#1F2F5C}.bkp .sg small{font-size:10px;line-height:1.45;display:block}
.bkp .mk p{margin:0 0 1mm;font-size:12.5px;line-height:1.6}.bkp .mk .wk{font-size:11px;color:#6B7285}
.bkp ol.rf{margin:0;padding-inline-start:0;list-style:none;direction:ltr;text-align:left;font-size:11.2px;line-height:1.55}.bkp ol.rf li{margin:1.2mm 0;padding-left:5mm;text-indent:-5mm}
.bkp .ft{display:flex;justify-content:space-between;font-size:9.5px;color:#7A8192;border-top:1.2mm solid transparent;border-image:linear-gradient(90deg,#8A4FA8,#DD8A2E,#4F9A3A,#2B4C9B) 1;padding-top:1.6mm}
.bkp.cv{padding:0;background:var(--s);justify-content:flex-start}
.bkp .cvb{position:absolute;border-radius:50%;opacity:.55}
.bkp .cvi{position:relative;z-index:1;padding:20mm 18mm 0;display:flex;flex-direction:column;gap:6mm;height:100%}
.bkp .cvk{font:700 14px 'Alexandria';color:var(--a);letter-spacing:.3px}
.bkp .cvt{font-size:44px;font-weight:800;line-height:1.15}
.bkp .cvs{font-size:16px;line-height:1.8;max-width:150mm}
.bkp .cvl{background:#fff;border-radius:16px;padding:5mm 7mm;max-width:150mm}.bkp .cvl ol{margin:0;padding-inline-start:6mm;font-size:14px;line-height:2}
.bkp .cvn{font-size:11.5px;line-height:1.7;background:#ffffffb0;border-radius:12px;padding:3mm 5mm;max-width:160mm;border-inline-start:4px solid var(--a)}
.bkp .cvf{margin-top:auto;padding:8mm 0 12mm;font:700 14px 'Alexandria';color:#1F2F5C}.bkp .cvf small{display:block;font:500 12px 'IBM Plex Sans Arabic';color:#555}
.bkp .head-ill{width:46mm;height:46mm;align-self:flex-start}
`;
const P = () => window.TW_PD, B = () => window.TW_BK;
const cond = id => P().byId(id);
const hue = id => HUE[(cond(id) || {}).c] || HUE.blue;
const vars = id => { const h = hue(id); return `--a:${h[0]};--s:${h[1]}`; };
const brand = 'تابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي';
const foot = (id, n) => `<div class="ft"><span>${E(brand)} · @tabtiwalid.psy</span><span>${E(B().TITLE)} · ${E(cond(id).n)} · ${n}/${NS}</span></div>`;
const top = id => `<div class="tb"><img src="${LOGO}" alt=""><div><b>تابتي وليد</b><small>أخصائي نفسي عيادي · معالج معرفي سلوكي</small></div><span>${E(B().TITLE)}<br><b>${E(cond(id).n)}</b></span></div><div class="bar4"></div>`;
const box = (title, icon, inner, t, h) => `<div class="box${t ? ' t' : ''}"${h ? ` style="${bv(h)}"` : ''}><div class="hd"><span>${E(title)}</span><span class="ico">${SVG[icon]}</span></div>${inner}</div>`;

const cycle = (cy) => {
  const pos = [['right:0;top:0', '1'], ['right:0;bottom:0', '2'], ['left:0;bottom:0', '3'], ['left:0;top:0', '4']];
  return `<div class="cyc"><svg class="ar" viewBox="0 0 118 62" fill="none" stroke="currentColor" stroke-width="1"><defs><marker id="m" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="currentColor"/></marker></defs><path marker-end="url(#m)" d="M99.5 27.5 L99.5 34.5"/><path marker-end="url(#m)" d="M80 56 L40 56"/><path marker-end="url(#m)" d="M18.5 34.5 L18.5 27.5"/><path marker-end="url(#m)" d="M39 6 L78 6"/></svg>
    ${cy.n.map((x, i) => `<div class="cn" style="${pos[i][0]}"><i>${i + 1}</i><b>${E(x[0])}</b><small>${E(x[1])}</small></div>`).join('')}<div class="cc">${E(cy.c)}</div></div>`;
};
const wheel = d => {
  const n = d.i.length, R = [46, 22];
  return `<div class="wheel"><svg viewBox="0 0 120 56"><ellipse cx="60" cy="28" rx="44" ry="21" fill="none" stroke="currentColor" stroke-dasharray="2 2"/></svg><div class="wc">${E(d.c)}</div>${d.i.map((t, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n; return `<div class="wp" style="left:${(50 + R[0] / 1.2 * Math.cos(a)).toFixed(1)}%;top:${(50 + R[1] * 1.9 * Math.sin(a) / 1).toFixed(1)}%">${E(t)}</div>`; }).join('')}</div>`;
};
const sq = () => `<div class="sq fi" data-f="r">${Array.from({ length: 11 }, (_, i) => `<em data-v="${i}">${i}</em>`).join('')}</div>`;
const dia = d => {
  if (!d) return '';
  if (d.k === 'cycle') return `<div class="dia"><span class="pill">الدائرة</span>${cycle(d)}</div>`;
  if (d.k === 'steps') return `<div class="dia"><span class="pill">الخطوات</span><div class="steps">${d.i.map((s, i) => `<div class="st"><i>${i + 1}</i><b>${E(s[0])}</b><small>${E(s[1])}</small></div>`).join('')}</div></div>`;
  if (d.k === 'split') return `<div class="split"><div class="l"><h4>${E(d.L.h)}</h4><ul>${d.L.i.map(x => `<li>${E(x)}</li>`).join('')}</ul></div><div class="r"><h4>${E(d.R.h)}</h4><ul>${d.R.i.map(x => `<li>${E(x)}</li>`).join('')}</ul></div></div>`;
  if (d.k === 'scale') return `<div class="dia scale"><span class="pill">${E(d.h)}</span>${d.r.map(r => `<div class="rw"><b>${E(r)}</b><span class="fi" data-f="t"></span>${sq()}</div>`).join('')}</div>`;
  if (d.k === 'prepost') return `<div class="dia scale"><span class="pill">${E(d.h)}</span><div class="rw" style="font-weight:700"><b style="flex:1">السمة</b><b style="width:56mm;text-align:center">قبل (0-10)</b><b style="width:56mm;text-align:center">بعد (0-10)</b></div>${d.r.map(r => `<div class="rw"><b style="flex:1;font-weight:500">${E(r)}</b>${sq()}${sq()}</div>`).join('')}</div>`;
  if (d.k === 'wheel') return `<div class="dia">${wheel(d)}</div>`;
  if (d.k === 'down') return `<div class="dia down"><span class="pill">السهم النازل</span>${d.i.map((x, i) => `<div class="dn" style="margin-inline:${i * 4}mm"><b>${E(x[0])}</b><small>${E(x[1])}</small><span class="fi" data-f="t"></span></div>`).join('<i class="da">↓</i>')}</div>`;
  if (d.k === 'deftab') return `<div class="dia"><span class="pill">آليات دفاعية شائعة في هذه الصعوبة</span><table class="dt"><tr><th>الآلية</th><th>ماذا تفعل؟</th><th>مثال</th><th>عندي؟</th></tr>${d.r.map(r => `<tr><td><b>${E(r[0])}</b></td><td>${E(r[1])}</td><td><i>${E(r[2])}</i></td><td><span class="cb fi" data-f="c"></span></td></tr>`).join('')}</table></div>`;
  if (d.k === 'ice') return `<div class="dia ice">${d.r.map((x, i) => `<div class="lv l${i}"><b>${E(x[0])}</b><small>${E(x[1])}</small><div class="ln"><b>عندي:</b><span class="fi" data-f="t"></span></div></div>${i === 0 ? '<div class="wl">سطح الوعي</div>' : ''}`).join('')}</div>`;
  if (d.k === 'mask') return `<div class="split mk"><div class="l"><h4>قناعي (البرسونا)</h4><p>${E(d.pe)}</p>${d.w.length ? `<p class="wk">${d.w.map(w => `جرح ${E(w[0])} ← قناع ${E(w[1])}`).join('<br>')}</p>` : ''}</div><div class="r"><h4>ظلّي</h4><p>${E(d.sh)}</p><p class="wk">الظل عند يونغ: ما نرفضه في أنفسنا فنراه بقوّة في الآخرين.</p></div></div>`;
  return '';
};
const strBox = st => `<div class="box t str" style="${bv('purple')}"><div class="hd"><span>قراءة البنية عند جون برجوري</span></div><div class="sg">${['N', 'L', 'P'].map(k => { const x = (B().STR || {})[k]; return `<div class="${k === st.k ? 'on' : ''}"><b>${E(x[0])}</b><small>${E(x[1])}</small></div>`; }).join('')}</div><p class="note" style="margin-top:1.4mm"><b>في هذه الصعوبة:</b> ${st.k === 'V' ? E(st.d) : 'تقترب غالباً، في القراءة النظرية، من «' + E(st.t) + '»، دون أن يعني ذلك تشخيصاً.'}</p></div>`;
const lines = a => a.map(l => `<div class="ln"><b>${E(l)}</b><span class="fi" data-f="t"></span></div>`).join('');
const ck = a => `<ul class="ck">${a.map(x => `<li class="fi" data-f="c">${E(x)}</li>`).join('')}</ul>`;

/* session order: 7 generated sheets (deep track) + the 3 written technique sheets of each booklet */
const ORDER = ['cycle', 'core', 'def', 'ice', 'shadow', 0, 1, 2, 'measure', 'safe'];
const NS = ORDER.length;
const TT = {
  cycle: ['أفهم دائرتي', '', 'فهم الحلقة التي تُبقي على الصعوبة، والتعرّف على محفّزاتي الشخصية لأبدأ التغيير من المكان الصحيح.'],
  core: ['أفكاري الجوهرية', 'السهم النازل: من الفكرة السطحية إلى المعتقد العميق', 'الوصول خطوة بخطوة إلى المعتقد الجوهري الذي يغذّي أفكاري التلقائية، ثم صياغة معتقد بديل أكثر عدلاً.'],
  def: ['دفاعاتي ومقاومتي', 'الآليات التي تحميني… وتُبقيني في مكاني', 'التعرّف على الآليات الدفاعية التي يستعملها عقلي دون وعي، وعلى أشكال مقاومتي للتغيير، لأتعامل معها بفهم لا بلوم.'],
  ice: ['الوعي وما تحته', 'الوعي، ما قبل الوعي، اللاوعي · قراءة البنية عند برجوري', 'فهم لماذا أكرّر ما أعرف أنه يؤذيني: اللاوعي لا يتبع المنطق، ويعتبر المألوف المتكرّر «صحيحاً» ولو كان مؤلماً.'],
  shadow: ['قناعي وظلّي', 'مسار ثانٍ: الجروح والأقنعة (ليز بوربو) والقناع والظل (كارل يونغ)', 'رؤية القناع الذي أحمي به جرحي، والجزء الذي أرفضه في نفسي، والبدء في مصالحته.'],
  measure: ['أقيس تقدّمي', 'قياس قبلي وبعدي', 'ملاحظة التغيّر بالأرقام: قبل بداية المخطّط، ثم بعد 4 و8 أسابيع.'],
  safe: ['خطّتي للراحة والأمان', 'لي ولمن يرافقني', 'تجهيز خطّة واضحة للأيام الصعبة، ومشاركة ما يساعدني مع شخص أثق به.']
};
const head3 = k => ({ t: TT[k][0], sub: TT[k][1], goal: TT[k][2] });
const auto = (id, k) => {
  const c = cond(id), b = B().BK[id], D = (B().DEEP || {})[id] || {}, J = (B().JUNG || {})[id] || {}, h = head3(k);
  if (k === 'cycle') return Object.assign(h, { sub: c.gist, chips: c.traits.slice(0, 5), dia: Object.assign({ k: 'cycle' }, b.cyc),
    mine: ['ما يشعل دائرتي:', 'ما أفعله عادة:', 'ما أخاف منه:', 'كم تدوم الراحة:'], ch: { h: 'أتعرّف على نفسي', i: c.inside },
    qs: ['متى تبدأ هذه الدائرة عندي؟', 'في أي موقف تكون أقوى؟', 'ما الذي أربحه مؤقتاً، وما الذي أخسره على المدى البعيد؟'],
    bw: 'لاحظ دائرتك ثلاث مرات هذا الأسبوع، واكتبها مباشرة بعد حدوثها، دون حكم على نفسك.',
    im: (c.myths && c.myths[0]) ? `${c.myths[0][0]} — ${c.myths[0][1]}` : 'هذا فهم استكشافي وليس تشخيصاً.', cl: 'فهم الدائرة مفتاح للخروج منها.' });
  if (k === 'core') return Object.assign(h, { chips: D.core, dia: { k: 'down', i: [['الموقف', 'ما حدث بالضبط'], ['الفكرة التلقائية', 'ما خطر لي فوراً'], ['لو كانت صحيحة، ماذا تعني عنّي؟', 'أنزل درجة'], ['وماذا تعني عن الآخرين أو العالم؟', 'أنزل درجة أخرى'], ['المعتقد الجوهري', 'الجملة الأعمق التي وصلت إليها']] },
    mine: ['متى بدأت أؤمن بهذا المعتقد؟', 'التجارب التي غذّته:', 'ما الذي لا يتّفق معه في حياتي؟', 'معتقد بديل أكثر عدلاً:'], ch: { h: 'أيّ هذه المعتقدات يشبهني؟', i: D.core },
    qs: ['كيف يؤثّر هذا المعتقد على قراراتي وعلاقاتي؟', 'لو صدّقت المعتقد البديل بنسبة 10% فقط، ماذا سأفعل مختلفاً هذا الأسبوع؟'],
    bw: 'كلما لاحظت المعتقد القديم، اكتب دليلاً واحداً لصالح المعتقد البديل. المعتقدات تتغيّر بالتراكم لا بالقرار.',
    im: 'المعتقدات الجوهرية تكوّنت لتحميك في ظروف معيّنة؛ تغييرها بطيء ويحتاج صبراً، ويُستحسن العمل عليها مع مختص.', cl: 'ما تعلّمته يوماً، أستطيع أن أراجعه اليوم.' });
  if (k === 'def') return Object.assign(h, { dia: { k: 'deftab', r: (D.def || []).map(x => B().DEF[x]) },
    mine: ['الدفاع الذي ألاحظه أكثر:', 'ممّا يحميني؟', 'ماذا يكلّفني؟', 'استجابة أنضج أجرّبها:'], ch: { h: 'أشكال مقاومتي للتغيير', i: (D.res || []).concat(['نسيان التمارين أو تأجيلها']) },
    qs: ['ماذا أخاف أن يحدث لو تغيّرت فعلاً؟', 'ما الذي أخسره إن تخلّيت عن هذه الحماية؟'],
    bw: 'حين تلاحظ دفاعاً أو مقاومة، سمِّها بلطف: «هذا دفاعي يحاول حمايتي»، ثم اختر خطوة صغيرة رغم ذلك.',
    im: 'الدفاعات ليست عيوباً أخلاقية بل حمايات نفسية لاواعية؛ المقاومة جزء طبيعي من كل علاج، ومناقشتها مع مختصّك تفتح الطريق.', cl: 'أشكر دفاعاتي على حمايتي، وأختار طريقاً أوسع.' });
  if (k === 'ice') { const st = (B().STR || {})[D.str || 'V'] || ['', ''];
    return Object.assign(h, { dia: { k: 'ice', r: [['الوعي', 'ما أعرفه وأقوله عن نفسي الآن.'], ['ما قبل الوعي', 'ما يمكن أن أتذكّره أو أنتبه له إن ركّزت: ذكريات، مشاعر، تفاصيل.'], ['اللاوعي', 'لا يتبع المنطق ولا يفرّق بين الصح والخطأ؛ يعتبر المألوف المتكرّر «صحيحاً» ولو كان مؤلماً.']] },
    str: { k: D.str || 'V', t: st[0], d: st[1] },
    mine: ['نمط مألوف أكرّره رغم أنه يؤلمني:', 'أين تعلّمته أول مرة؟', 'لماذا يشعر لاوعيي أنه «صحيح»؟', 'خطوة غير مألوفة صغيرة أجرّبها:'], ch: { h: 'علامات أن المألوف يقودني', i: ['أختار نفس نوع العلاقات أو المواقف', 'أشعر براحة غريبة في ألم أعرفه', 'أعرف ما يجب فعله ولا أفعله', 'أشعر بقلق حين تسير الأمور جيداً'] },
    qs: ['ما الذي أشعر به حين أجرّب شيئاً غير مألوف؟', 'كيف يمكن أن يصبح الجديد الصحّي مألوفاً بالتكرار؟'],
    bw: 'كرّر الخطوة غير المألوفة نفسها عدّة مرات: التكرار هو اللغة التي يفهمها اللاوعي.',
    im: 'قراءة البنية عند جون برجوري إطار نظري يساعد على الفهم، وليست تشخيصاً؛ تحديد بنية الشخصية من اختصاص المختص بعد تقييم معمّق.', cl: 'ما يتكرّر يصبح مألوفاً؛ لذلك أكرّر ما يشفيني لا ما يؤلمني.' }); }
  if (k === 'shadow') { const W = B().WOUND || {};
    return Object.assign(h, { dia: { k: 'mask', w: (J.wk || []).map(x => W[x]).filter(Boolean), pe: J.pe || '', sh: J.sh || '' },
    mine: ['متى ألبس قناعي أكثر؟', 'ممّا يحميني؟', 'ما الذي أرفضه في نفسي (ظلّي)؟', 'وجهه الصحّي الذي أريد استعادته:'], ch: { h: 'خطوات المصالحة مع الظل', i: ['ألاحظ ما يزعجني بشدّة في الآخرين', 'أسأل: هل فيه شيء منّي؟', 'أسمّيه دون حكم', 'أبحث عن وجهه الصحّي', 'أعطيه مكاناً صغيراً آمناً في حياتي'] },
    qs: ['أيّ جرح يستيقظ عندي أكثر: الرفض، الهجر، الإذلال، الخيانة أم الظلم؟', 'من أكون حين أخلع القناع قليلاً أمام شخص آمن؟'],
    bw: 'لاحظ مرة يومياً لحظة لبست فيها القناع، واكتب ما كنت تحتاجه فعلاً في تلك اللحظة.',
    im: 'الجروح الخمسة (ليز بوربو) والقناع والظل (يونغ) لغة رمزية للفهم الذاتي، ونقرؤها مع نظرية التعلّق والمخططات؛ ليست تشخيصاً.', cl: 'حين أعترف بظلّي، يخفّ ثقل قناعي.' }); }
  if (k === 'measure') { const sc = (c.scales || P().SCALE_FOR[id] || []).map(s => s.toUpperCase());
    return Object.assign(h, { dia: { k: 'prepost', h: 'شدّة السمات عندي', r: c.traits.slice(0, 6) },
    mine: sc.length ? sc.map(s => `مقياس ${s} (قبل / بعد):`) : ['المقياس (قبل / بعد):'], ch: { h: 'نقاط قوّتي', i: c.strengths.concat(['ما أضيفه:']) },
    qs: ['ما الذي تغيّر أكثر؟', 'أي جلسة ساعدتني أكثر؟', 'ما خطوتي التالية؟'],
    bw: 'المقاييس متاحة على منصّة Tabti Psy Wellness؛ أعد القياس بعد 4 أسابيع ثم بعد 8 أسابيع.', im: 'المقاييس استكشافية وليست تشخيصاً؛ ناقش نتائجك مع مختص.', cl: 'كل تقدّم صغير يستحق أن يُرى.' }); }
  return Object.assign(h, { dia: { k: 'split', L: { h: 'لمن يرافقني: ما يساعد', i: c.helper.do }, R: { h: 'ما نتجنّبه', i: c.helper.dont } },
    mine: ['علامات إنذاري المبكر:', 'ما يهدّئني:', 'شخص أتواصل معه:', 'مختص أتواصل معه:'], ch: { h: 'جمل تريحني', i: c.comfort },
    qs: ['ما الذي ساعدني في أصعب يوم؟', 'من أخبره حين لا أكون بخير؟'],
    bw: 'احتفظ بهذه الصفحة قريبة منك (أو صوّرها على هاتفك)، وشاركها مع شخص تثق به إن أردت.',
    im: c.caution || 'عند خطر على نفسك أو على غيرك: اتصل بأقرب أخصائي نفسي حولك، وتواصل مع شخص تثق به.', cl: 'طلب المساعدة شجاعة، لا ضعف.' });
};
const data = (id, n) => { const k = ORDER[n - 1]; return typeof k === 'number' ? B().BK[id].s[k] : auto(id, k); };
let LOGO = 'logo.png';
const DAYS = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const fit = root => (root || document).querySelectorAll('.bkp .notes').forEach(n => { if (n.offsetHeight < 95) n.remove(); else if (n.offsetHeight < 150) { const m = n.querySelector('.mood'); if (m) m.remove(); } });
const sheet = (id, n) => {
  const s = data(id, n);
    return `<section class="bkp" style="${vars(id)}">${top(id)}<div class="no">الجلسة ${n}</div><h1 class="tt">${E(s.t)}</h1><div class="sb">${E(s.sub)}</div>
  <div class="box goal" style="${bv(BOX.goal)}"><p>${E(s.goal)}</p><span class="gl">الهدف العلاجي <span class="ico">${SVG.target}</span></span></div>
  ${s.chips ? `<div class="box t"><div class="hd" style="justify-content:center"><span>سمات شائعة</span></div><div class="chips">${s.chips.map(x => `<span class="chip">${E(x)}</span>`).join('')}</div></div>` : ''}
  ${dia(s.dia)}
  ${s.str ? strBox(s.str) : ''}
  <div class="two">${box('مساحتي', 'user', lines(s.mine), 0, BOX.mine)}${box(s.ch.h, 'list', ck(s.ch.i), 1, BOX.ck)}</div>
  ${box('أسئلة للتأمّل', 'q', `<ul class="qs">${s.qs.map(q => `<li>${E(q)}</li>`).join('')}</ul>`, 1, BOX.qs)}
  <div class="two eq">${box('بين الجلسات', 'sprout', `<p class="note">${E(s.bw)}</p>`, 0, BOX.bw)}${box('مهم', 'alert', `<p class="note">${E(s.im)}</p>`, 1, BOX.im)}</div>
  <div class="box notes" style="${bv(BOX.notes)}"><div class="hd"><span>ملاحظاتي · لوّن مزاج كل يوم</span><span class="ico">${SVG.sprout}</span></div><div class="mood">${DAYS.map(d => `<label class="fi" data-f="m"><svg viewBox="0 0 40 40"><path d="M20 4c8 6 14 13 14 20a14 14 0 0 1-28 0C6 17 12 10 20 4z" fill="#fff" stroke="currentColor" stroke-width="1.6"/></svg><small>${d}</small></label>`).join('')}</div><div class="fi area" data-f="a"></div></div>
  <div class="close"><span>${E(s.cl)}</span></div>${foot(id, n)}</section>`;
};
const titles = id => ORDER.map((k, i) => { const s = typeof k === 'number' ? B().BK[id].s[k] : head3(k); return { n: i + 1, t: s.t, sub: k === 'cycle' ? '' : s.sub, goal: s.goal }; });
const cover = id => {
  const c = cond(id), h = hue(id);
  return `<section class="bkp cv" style="${vars(id)}"><div class="cvb" style="width:120mm;height:120mm;background:${h[0]};left:-40mm;top:-40mm;opacity:.25"></div><div class="cvb" style="width:90mm;height:90mm;background:#fff;right:-25mm;bottom:40mm"></div><div class="cvb" style="width:60mm;height:60mm;background:${h[0]};right:20mm;top:30mm;opacity:.18"></div>
  <div class="cvi"><img src="${LOGO}" alt="" style="width:30mm;height:auto;align-self:flex-start"><span class="cvk">${E(B().TITLE)} · ${NS} جلسات عملية</span><h1 class="cvt">${E(c.n)}</h1><p class="cvs">${E(c.gist)}</p>
  <div class="cvl"><h3 style="margin-bottom:2mm">محتوى المخطّط</h3><ol>${titles(id).map(x => `<li><b>${E(x.t)}</b>${x.sub.length > 60 ? '' : ' — ' + E(x.sub)}</li>`).join('')}</ol></div>
  <p class="cvn"><b>كيف تستعمله؟</b> جلسة واحدة في الأسبوع: اقرأ، املأ مساحتك، وطبّق مهمة «بين الجلسات». يمكنك استعماله وحدك أو مع مختصّك.<br><b>تنبيه:</b> ${E(B().NOTE)}</p>
  <div class="cvf">${E(brand)}<small>@tabtiwalid.psy · Tabti Psy Wellness</small></div></div></section>`;
};
const IDX = id => Object.keys(B().BK).indexOf(id);
const plain = (id, title, inner, n) => `<section class="bkp" style="${vars(id)}">${top(id)}<h1 class="tt" style="margin-top:4mm">${E(title)}</h1>${inner}${n ? foot(id, n) : `<div class="ft"><span>${E(brand)} · @tabtiwalid.psy</span><span>${E(B().TITLE)} · ${E(cond(id).n)}</span></div>`}</section>`;
const consent = id => plain(id, 'وثيقة الموافقة المستنيرة', `<div class="sb">اقرأها قبل أن تبدأ</div>
  ${[['ما هذا المخطّط؟', `مخطّط تعافٍ عملي من ${NS} جلسات حول «${cond(id).n}»، يجمع بين العلاج المعرفي السلوكي، العلاج الجدلي السلوكي، العلاج بالقبول والالتزام، العلاج بالمخططات، وقراءة تحليلية للدفاعات والبنية. محتواه تثقيفي وتطبيقي.`, 'blue'],
     ['ما ليس هو', B().NOTE + ' ولا يقدّم تشخيصاً؛ التشخيص من اختصاص المختص بعد تقييم مباشر.', 'orange'],
     ['ما قد تشعر به', 'بعض الجلسات تلمس ذكريات أو مشاعر عميقة، وقد ترتفع حدّة الانفعال مؤقتاً. هذا متوقّع؛ تمهّل، وخذ استراحة، وعُد حين تكون مستعداً.', 'purple'],
     ['متى تتوقّف وتطلب المساعدة؟', 'إن راودتك أفكار إيذاء نفسك أو غيرك، أو شعرت أنك تفقد السيطرة أو الاتصال بالواقع: توقّف فوراً، تواصل مع شخص تثق به، واتصل بأقرب أخصائي نفسي حولك.', 'orange'],
     ['خصوصيتك', 'الملف ملكك ويبقى على جهازك. لا تصل إجاباتك إلى أحد إلا إذا قرّرت أنت مشاركتها مع مختصّك.', 'green'],
     ['حقوقك', 'استعماله اختياري بالكامل، ويمكنك التوقّف في أي وقت، واختيار الجلسات بالترتيب الذي يناسبك بعد الجلسة الأولى.', 'green']]
    .map(x => `<div class="box t" style="${bv(x[2])}"><div class="hd"><span>${E(x[0])}</span></div><p class="note">${E(x[1])}</p></div>`).join('')}
  <div class="box" style="${bv('blue')}"><div class="hd"><span>إقرار</span><span class="ico">${SVG.user}</span></div>
   <ul class="ck">${['قرأت هذه الوثيقة وفهمتها.', 'أفهم أن المخطّط مكمّل وليس بديلاً عن المختص أو الدواء.', 'أعرف ماذا أفعل إن شعرت بخطر على نفسي.'].map(x => `<li class="fi" data-f="c">${E(x)}</li>`).join('')}</ul>${lines(['الاسم:', 'التاريخ:', 'التوقيع:'])}</div>`);
const refs = id => { const R = B().REFS || {}; const list = (R[id] || []).concat(R.base || []);
  return plain(id, 'المصادر والمراجع العلمية', `<div class="sb">ما يستند إليه هذا المخطّط</div><div class="box" style="${bv('blue')}"><ol class="rf">${list.map(r => `<li>${E(r)}</li>`).join('')}</ol></div>
  <div class="box t" style="${bv('purple')}"><p class="note">صاغ المحتوى تابتي وليد، أخصائي نفسي عيادي ومعالج معرفي سلوكي، اعتماداً على هذه المراجع وعلى الخبرة العيادية. الأقسام التحليلية (برجوري، يونغ، بوربو) أطر نظرية للفهم والتأمّل، والتقنيات السلوكية والمعرفية هي الجزء المدعوم بالأدلّة التجريبية الأقوى.</p></div>`); };
const book = id => cover(id) + consent(id) + ORDER.map((_, i) => sheet(id, i + 1)).join('') + refs(id);
const list = () => Object.keys(B().BK).filter(id => cond(id));
return { NS, css, fit, setLogo: u => { LOGO = u; }, cover, sheet, book, titles, list, hue, E };
})();
