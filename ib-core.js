/* Interactive booklets engine — «الكتيّبات التفاعلية» (Dec 2026).
   One content source (window.TW_IB, ib-data.js) → two renderings:
   - web: fill on phone, autosave on the device, live scores for the measures (IB.web / IB.bind)
   - print: fixed A4 pages for PDF (IB.print); every input carries data-fld so form fields can be added to the PDF.
   Block types: p (paragraph) · ul (list) · tip · warn · t (text area) · c (checklist) · r (rating 0–10) · tb (table) · q (measure).
   No dependencies. */
window.IB = (() => {
const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HUE = { blue: ['#1B5E91', '#EEF4FA'], green: ['#4F8F35', '#F0F7EC'], orange: ['#D9800F', '#FDF4E8'], purple: ['#7A3E93', '#F6EFF9'], teal: ['#2E8C8A', '#EAF6F5'] };
const NAME = 'تابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي', HANDLE = '@tabtiwalid.psy';
const fid = (s, b, k) => `s${s}b${b}${k != null ? '_' + k : ''}`;

/* ---------- scoring for measure blocks ---------- */
function qScore(q, val, s, b) {
  const v = q.items.map((_, i) => val[fid(s, b, i)]); const done = v.filter(x => x !== undefined && x !== '').length;
  const nums = v.map(x => x === undefined || x === '' ? null : +x);
  const out = { done, n: q.items.length, parts: [] };
  (q.parts || [['المجموع', 0, q.items.length]]).forEach(([l, a, z]) => { const sl = nums.slice(a, z).filter(x => x != null); out.parts.push([l, sl.reduce((p, c) => p + c, 0), (z - a) * (q.opts.length - 1), sl.length ? sl.reduce((p, c) => p + c, 0) / sl.length : 0, z - a]); });
  return out;
}
const qSummary = (q, val, s, b) => { const r = qScore(q, val, s, b); return `<div class="ibqs">${r.parts.map(([l, sum, max, mean]) => `<span><b>${E(l)}</b> ${q.mean ? mean.toFixed(2) + ' / ' + (q.opts.length - 1) : sum + ' / ' + max}</span>`).join('')}<small>${r.done}/${r.n} بنداً${q.note ? ' · ' + E(q.note) : ''}</small></div>`; };

/* ---------- web rendering ---------- */
function webBlock(k, s, b, val) {
  const v = n => val[n] == null ? '' : val[n];
  switch (k.k) {
    case 'p': return `<p>${k.x}</p>`;
    case 'ul': return `${k.l ? `<p class="ibl">${E(k.l)}</p>` : ''}<ul>${k.x.map(x => `<li>${x}</li>`).join('')}</ul>`;
    case 'tip': return `<div class="ibtip">${k.x}</div>`;
    case 'warn': return `<div class="ibwarn">${k.x}</div>`;
    case 't': return `<label class="ibf"><span>${E(k.l)}</span><textarea name="${fid(s, b)}" rows="${Math.min(k.n || 3, 6)}" placeholder="${E(k.ph || 'اكتب هنا…')}">${E(v(fid(s, b)))}</textarea></label>`;
    case 'c': return `<fieldset class="ibf"><legend>${E(k.l)}</legend>${k.x.map((x, i) => `<label class="ibck"><input type="checkbox" name="${fid(s, b, i)}" ${v(fid(s, b, i)) ? 'checked' : ''}><span>${E(x)}</span></label>`).join('')}</fieldset>`;
    case 'r': return `<fieldset class="ibf"><legend>${E(k.l)}</legend><div class="ibr">${Array.from({ length: 11 }, (_, i) => `<label><input type="radio" name="${fid(s, b)}" value="${i}" ${String(v(fid(s, b))) === String(i) ? 'checked' : ''}><span>${i}</span></label>`).join('')}</div>${k.a ? `<div class="ibra"><small>0 = ${E(k.a[0])}</small><small>10 = ${E(k.a[1])}</small></div>` : ''}</fieldset>`;
    case 'tb': return `<div class="ibf"><span>${E(k.l)}</span><div class="ibtw"><table class="ibtb"><tr>${k.c.map(c => `<th>${E(c)}</th>`).join('')}</tr>${Array.from({ length: k.n || 3 }, (_, r) => `<tr>${k.c.map((_, c) => { const n = fid(s, b, r + '_' + c), pre = k.pre && k.pre[r] && k.pre[r][c]; return `<td>${pre ? `<b>${E(pre)}</b>` : `<input name="${n}" value="${E(v(n))}">`}</td>`; }).join('')}</tr>`).join('')}</table></div></div>`;
    case 'q': return `<div class="ibq" data-q="${s}-${b}"><p class="ibl">${E(k.l)}</p>${k.stem ? `<p class="ibstem">${E(k.stem)}</p>` : ''}${k.items.map((it, i) => `<fieldset class="ibqi"><legend>${i + 1}. ${E(it)}</legend><div class="ibqo">${k.opts.map((o, j) => `<label><input type="radio" name="${fid(s, b, i)}" value="${j}" ${String(v(fid(s, b, i))) === String(j) ? 'checked' : ''}><span>${E(o)}</span></label>`).join('')}</div></fieldset>`).join('')}<div class="ibqsum">${qSummary(k, val, s, b)}</div></div>`;
  }
  return '';
}
function web(book, val = {}) {
  const h = HUE[book.hue] || HUE.blue, total = countFields(book), filled = Object.keys(val).filter(k => val[k] !== '' && val[k] != null && val[k] !== false).length;
  return `<div class="ib" style="--a:${h[0]};--s:${h[1]}">
  <div class="ibcover"><img src="logo.png" alt="" class="iblogo"><span class="ibkick">${E(book.kind || 'كتيّب تفاعلي')}</span><h1>${E(book.title)}</h1><p>${E(book.sub)}</p><p class="ibwho">${E(book.who)}</p><p class="ibname">${NAME}<br><span dir="ltr">${HANDLE}</span></p></div>
  <div class="ibprog"><span>تقدّمك في الكتيّب</span><div class="ibbar"><i style="width:${Math.min(100, Math.round(filled / Math.max(total, 1) * 100))}%"></i></div><small>${filled} من ${total} خانة</small></div>
  <nav class="ibtoc">${book.sec.map((sc, i) => `<a href="#" data-ibgo="${i}"><b>${i + 1}</b>${E(sc.t)}</a>`).join('')}</nav>
  ${book.sec.map((sc, s) => `<section class="ibsec" id="ibs${s}"><span class="ibnum">${sc.tag || 'الجلسة ' + s}</span><h2>${E(sc.t)}</h2>${sc.g ? `<p class="ibgoal"><b>الهدف:</b> ${E(sc.g)}</p>` : ''}${sc.b.map((k, b) => webBlock(k, s, b, val)).join('')}</section>`).join('')}
  <section class="ibsec ibrefs"><h2>المراجع</h2><ol dir="ltr">${book.refs.map(r => `<li>${r}</li>`).join('')}</ol><p class="ibsafe">تقييم ومحتوى تثقيفي، وليس تشخيصاً ولا بديلاً عن المتابعة مع مختص. في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.</p></section></div>`;
}
function countFields(book) { let n = 0; book.sec.forEach(sc => sc.b.forEach(k => { if (k.k === 't' || k.k === 'r') n++; else if (k.k === 'c') n += k.x.length; else if (k.k === 'q') n += k.items.length; else if (k.k === 'tb') n += (k.n || 3) * k.c.length - (k.pre ? k.pre.flat().filter(Boolean).length : 0); })); return n; }

/* wire inputs: get() → values object, set(values) persists */
function bind(root, book, get, set) {
  const save = el => { const v = get(); v[el.name] = el.type === 'checkbox' ? el.checked : el.value; if (v[el.name] === '' || v[el.name] === false) delete v[el.name]; set(v);
    const q = el.closest('[data-q]'); if (q) { const [s, b] = q.dataset.q.split('-').map(Number); q.querySelector('.ibqsum').innerHTML = qSummary(book.sec[s].b[b], v, s, b); }
    const t = countFields(book), f = Object.keys(v).length, bar = root.querySelector('.ibbar i'); if (bar) { bar.style.width = Math.min(100, Math.round(f / t * 100)) + '%'; root.querySelector('.ibprog small').textContent = f + ' من ' + t + ' خانة'; } };
  let tm; root.addEventListener('input', e => { if (!e.target.name) return; clearTimeout(tm); const el = e.target; tm = setTimeout(() => save(el), el.tagName === 'TEXTAREA' || el.type === 'text' ? 400 : 0); });
  root.addEventListener('change', e => { if (e.target.name) save(e.target); });
  root.addEventListener('click', e => { const a = e.target.closest('[data-ibgo]'); if (!a) return; e.preventDefault(); const s = root.querySelector('#ibs' + a.dataset.ibgo); if (s) window.scrollTo({ top: s.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' }); });
}

/* ---------- print rendering (A4, then paginated by IB.paginate in the browser) ---------- */
const lines = (n, name) => `<div class="pl" data-fld="${name}" data-ft="tx" style="height:${n * 8.2}mm"></div>`;
function printBlock(k, s, b) {
  switch (k.k) {
    case 'p': return `<p>${k.x}</p>`;
    case 'ul': return `<div class="pb">${k.l ? `<p class="ibl">${E(k.l)}</p>` : ''}<ul>${k.x.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    case 'tip': return `<div class="ibtip">${k.x}</div>`;
    case 'warn': return `<div class="ibwarn">${k.x}</div>`;
    case 't': return `<div class="pb"><p class="ibl">${E(k.l)}</p>${lines(k.n || 3, fid(s, b))}</div>`;
    case 'c': return `<div class="pb"><p class="ibl">${E(k.l)}</p><div class="pc">${k.x.map((x, i) => `<div><i class="bx" data-fld="${fid(s, b, i)}" data-ft="ck"></i><span>${E(x)}</span></div>`).join('')}</div></div>`;
    case 'r': return `<div class="pb"><p class="ibl">${E(k.l)}</p><div class="pr">${Array.from({ length: 11 }, (_, i) => `<span><i class="bx" data-fld="${fid(s, b)}_${i}" data-ft="ck"></i>${i}</span>`).join('')}</div>${k.a ? `<div class="ibra"><small>0 = ${E(k.a[0])}</small><small>10 = ${E(k.a[1])}</small></div>` : ''}</div>`;
    case 'tb': return `<div class="pb"><p class="ibl">${E(k.l)}</p><table class="ibtb"><tr>${k.c.map(c => `<th>${E(c)}</th>`).join('')}</tr>${Array.from({ length: k.n || 3 }, (_, r) => `<tr>${k.c.map((_, c) => { const pre = k.pre && k.pre[r] && k.pre[r][c]; return `<td style="height:${k.h || 11}mm">${pre ? `<b>${E(pre)}</b>` : `<div class="cell" data-fld="${fid(s, b, r + '_' + c)}" data-ft="tx"></div>`}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
    case 'q': return `<p class="ibl">${E(k.l)}</p>${k.stem ? `<p class="ibstem">${E(k.stem)}</p>` : ''}<div class="pb pqh" style="--o:${k.opts.length}"><span></span>${k.opts.map(o => `<span>${E(o)}</span>`).join('')}</div>${k.items.map((it, i) => `<div class="pb pq" style="--o:${k.opts.length}"><span>${i + 1}. ${E(it)}</span>${k.opts.map((_, j) => `<span><i class="bx" data-fld="${fid(s, b, i)}_${j}" data-ft="ck"></i></span>`).join('')}</div>`).join('')}<div class="pb pqt">${(k.parts || [['المجموع', 0, k.items.length]]).map(p => `<span>${E(p[0])}: <i class="cell sm" data-fld="${fid(s, b)}_t_${E(p[0])}" data-ft="tx"></i></span>`).join('')}${k.note ? `<small>${E(k.note)}</small>` : ''}</div>`;
  }
  return '';
}
function print(book) {
  const h = HUE[book.hue] || HUE.blue;
  return `<div class="ibp" style="--a:${h[0]};--s:${h[1]}" data-title="${E(book.title)}">
  <div class="pg cover"><img src="logo.png" alt="" class="iblogo"><span class="ibkick">${E(book.kind || 'كتيّب تفاعلي')}</span><h1>${E(book.title)}</h1><p class="csub">${E(book.sub)}</p><p class="ibwho">${E(book.who)}</p>
    <div class="cmeta"><div>الاسم أو الاسم المستعار: <i class="cell" data-fld="meta_name" data-ft="tx"></i></div><div>تاريخ البداية: <i class="cell" data-fld="meta_date" data-ft="tx"></i></div></div>
    <p class="ibname">${NAME}<br><span dir="ltr">${HANDLE}</span></p></div>
  <div class="flow">${book.sec.map((sc, s) => `<div class="psec" data-sec="${s}"><div class="pb phead"><span class="ibnum">${sc.tag || 'الجلسة ' + s}</span><h2>${E(sc.t)}</h2>${sc.g ? `<p class="ibgoal"><b>الهدف:</b> ${E(sc.g)}</p>` : ''}</div>${sc.b.map((k, b) => printBlock(k, s, b)).join('')}</div>`).join('')}
  <div class="psec" data-sec="refs"><div class="pb phead"><h2>المراجع</h2></div><ol dir="ltr" class="pb">${book.refs.map(r => `<li>${r}</li>`).join('')}</ol><p class="ibsafe pb">تقييم ومحتوى تثقيفي، وليس تشخيصاً ولا بديلاً عن المتابعة مع مختص. في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.</p></div></div></div>`;
}
/* flow blocks into fixed A4 pages; each section starts on a new page */
function paginate(root) {
  const flow = root.querySelector('.flow'), title = root.dataset.title; let page, body, n = 1;
  const newPage = () => { n++; page = document.createElement('div'); page.className = 'pg'; page.innerHTML = `<div class="ph"><span>${E(title)}</span><span dir="ltr">${HANDLE}</span></div><div class="pbody"></div><div class="pf"><span>${NAME}</span><span>${n}</span></div>`; root.appendChild(page); body = page.querySelector('.pbody'); };
  const fits = () => body.scrollHeight <= body.clientHeight + 1;
  [...flow.children].forEach(sec => { newPage(); [...sec.children].forEach(el => { body.appendChild(el); if (!fits()) { body.removeChild(el); newPage(); body.appendChild(el); } }); });
  flow.remove(); return n;
}

const CSS = `
.ib{--a:#1B5E91;--s:#EEF4FA;max-width:760px;margin:0 auto;color:#2A3042}
.ib h1,.ib h2,.ibp h1,.ibp h2{font-family:Alexandria,'IBM Plex Sans Arabic',sans-serif;color:#1F2F5C}
.ibcover{text-align:center;background:linear-gradient(160deg,var(--s),#fff);border:1px solid color-mix(in srgb,var(--a) 25%,#fff);border-radius:24px;padding:26px 18px;margin-bottom:12px}
.iblogo{width:84px;height:84px;object-fit:contain}.ibkick{display:inline-block;background:var(--a);color:#fff;border-radius:99px;padding:4px 14px;font-weight:700;font-size:13px;margin:8px 0}
.ibcover h1{margin:6px 0;font-size:clamp(22px,5vw,30px);line-height:1.35}.ibwho{font-weight:700;color:var(--a)}.ibname{font-size:13px;color:#5A6275;margin-top:14px}
.ibprog{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;position:sticky;top:64px;z-index:5;background:#fff;border:1px solid #E3E8F1;border-radius:14px;padding:8px 12px;margin-bottom:12px;font-size:13px}
.ibbar{height:8px;border-radius:8px;background:#EEF1F7;overflow:hidden}.ibbar i{display:block;height:100%;background:var(--a);transition:width .3s}
.ibtoc{display:grid;gap:6px;margin-bottom:14px}.ibtoc a{display:flex;gap:10px;align-items:center;text-decoration:none;color:inherit;border:1px solid #E3E8F1;border-radius:12px;padding:9px 12px;background:#fff;font-weight:600}
.ibtoc b{width:26px;height:26px;border-radius:50%;background:var(--s);color:var(--a);display:grid;place-items:center;font-size:13px;flex:none}
.ibsec{background:#fff;border:1px solid #E3E8F1;border-top:5px solid var(--a);border-radius:18px;padding:16px;margin-bottom:14px}
.ibnum{font-size:12.5px;font-weight:800;color:var(--a);letter-spacing:.3px}.ibsec h2{margin:4px 0 8px;font-size:21px}
.ibgoal{background:var(--s);border-radius:12px;padding:8px 12px;font-size:14.5px}
.ibtip{background:#F0F7EC;border-inline-start:4px solid #4F8F35;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:14.5px}
.ibwarn{background:#FFF4E5;border-inline-start:4px solid #D9800F;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:14.5px}
.ibl{font-weight:700;margin:12px 0 4px;color:#1F2F5C}.ibstem{font-size:14px;color:#5A6275;margin:0 0 6px}
.ibf{display:block;border:0;padding:0;margin:12px 0}.ibf>span,.ibf>legend{display:block;font-weight:700;margin-bottom:6px;color:#1F2F5C;padding:0}
.ibf textarea,.ibf input:not([type]),.ibtb input{width:100%;box-sizing:border-box;border:1.5px solid #DCE3EE;border-radius:12px;padding:10px;font:inherit;background:#FCFDFF;color:inherit}
.ibf textarea:focus,.ibtb input:focus{outline:2px solid var(--a);border-color:transparent}
.ibck{display:flex;gap:10px;align-items:flex-start;padding:7px 4px;border-bottom:1px dashed #E8ECF3}.ibck input{width:20px;height:20px;accent-color:var(--a);flex:none;margin-top:2px}
.ibr{display:grid;grid-template-columns:repeat(11,1fr);gap:4px}.ibr label{display:block}.ibr input,.ibqo input{position:absolute;opacity:0}
.ibr span{display:grid;place-items:center;height:38px;border:1.5px solid #DCE3EE;border-radius:10px;font-weight:800;cursor:pointer}.ibr input:checked+span{background:var(--a);color:#fff;border-color:var(--a)}
.ibra{display:flex;justify-content:space-between;color:#5A6275;margin-top:4px}
.ibtw{overflow-x:auto}.ibtb{width:100%;border-collapse:collapse;font-size:14px}.ibtb th{background:var(--s);color:#1F2F5C;padding:7px;border:1px solid #DCE3EE;text-align:start}.ibtb td{border:1px solid #DCE3EE;padding:4px;min-width:90px;vertical-align:top}.ibtb td input{border:0;border-radius:6px;padding:8px;background:transparent}
.ibq{margin:12px 0}.ibqi{border:0;margin:0 0 8px;padding:10px;background:var(--s);border-radius:12px}.ibqi legend{font-weight:600;padding:0;float:right;width:100%;margin-bottom:6px}
.ibqo{display:flex;flex-wrap:wrap;gap:6px;clear:both}.ibqo label{display:block}.ibqo span{display:inline-block;border:1px solid #DCE3EE;background:#fff;border-radius:99px;padding:6px 12px;cursor:pointer;font-size:14px}.ibqo input:checked+span{background:var(--a);color:#fff;border-color:var(--a)}
.ibqsum{position:sticky;bottom:72px}.ibqs{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#1F2F5C;color:#fff;border-radius:14px;padding:10px 14px}.ibqs span{background:rgba(255,255,255,.12);border-radius:99px;padding:4px 10px}.ibqs small{opacity:.8}
.ibrefs ol{font-size:13px;line-height:1.6;text-align:left;padding-left:20px}.ibsafe{font-size:13px;color:#5A6275;background:#F6F7FA;border-radius:10px;padding:10px}
/* print / PDF */
.ibp{font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif;color:#2A3042;font-size:10.5pt;line-height:1.6}
.ibp .pg{width:210mm;height:297mm;box-sizing:border-box;padding:16mm 16mm 14mm;position:relative;overflow:hidden;page-break-after:always;break-after:page;display:flex;flex-direction:column;background:#fff}
.ibp .pbody{flex:1;overflow:hidden}
.ibp .ph{display:flex;justify-content:space-between;font-size:8.5pt;color:#7A8296;border-bottom:2px solid var(--a);padding-bottom:3mm;margin-bottom:5mm}
.ibp .pf{display:flex;justify-content:space-between;font-size:8pt;color:#7A8296;border-top:1px solid #E3E8F1;padding-top:2mm;margin-top:3mm}
.ibp .cover{justify-content:center;align-items:center;text-align:center;background:linear-gradient(170deg,var(--s) 0%,#fff 70%);border:0}
.ibp .cover .iblogo{width:42mm;height:42mm}.ibp .cover h1{font-size:25pt;line-height:1.35;margin:4mm 0}.ibp .csub{font-size:13pt;max-width:150mm}
.ibp .cmeta{width:150mm;margin:12mm 0;text-align:start;display:grid;gap:6mm}.ibp .cmeta div{display:flex;gap:3mm;align-items:end}.ibp .cmeta .cell{flex:1;height:8mm;border-bottom:1.2px solid #9AA3B5}
.ibp h2{font-size:16pt;margin:1mm 0 2mm}.ibp .ibgoal{font-size:10pt;margin:0 0 3mm}.ibp p{margin:0 0 2.5mm}.ibp ul{margin:0 0 2.5mm;padding-inline-start:6mm}
.ibp .ibl{margin:3mm 0 1.5mm}.ibp .pl{background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(8.2mm - 1px),#B9C1D0 calc(8.2mm - 1px),#B9C1D0 8.2mm);border:1px solid #E3E8F1;border-radius:2mm;margin-bottom:2mm}
.ibp .bx{display:inline-block;width:4.2mm;height:4.2mm;border:1.3px solid #6C7488;border-radius:1mm;vertical-align:middle;flex:none;background:#fff}
.ibp .pc{display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 6mm}.ibp .pc div{display:flex;gap:2.5mm;align-items:flex-start}.ibp .pc .bx{margin-top:1mm}
.ibp .pr{display:flex;justify-content:space-between}.ibp .pr span{display:flex;flex-direction:column;align-items:center;gap:1mm;font-size:9pt}
.ibp .ibtb{font-size:9.5pt}.ibp .ibtb td{padding:0}.ibp .ibtb .cell{display:block;height:100%;min-height:8mm}
.ibp .pq,.ibp .pqh{display:grid;grid-template-columns:1fr repeat(var(--o,4),15mm);align-items:center;gap:0 1mm;border-bottom:1px solid #EEF1F6;padding:1.3mm 0;font-size:9.5pt}
.ibp .pqh{font-size:8pt;color:#5A6275;font-weight:700;border-bottom:1.5px solid var(--a)}.ibp .pqh span,.ibp .pq span:not(:first-child){text-align:center}
.ibp .pqt{display:flex;flex-wrap:wrap;gap:4mm 8mm;align-items:center;margin:2mm 0 3mm;font-weight:700}.ibp .pqt span{display:flex;gap:2mm;align-items:end}.ibp .cell.sm{display:inline-block;width:22mm;height:6mm;border-bottom:1.2px solid #9AA3B5}
.ibp .ibtip,.ibp .ibwarn{font-size:9.8pt;padding:2.5mm 3.5mm;margin:2.5mm 0}
.ibp ol{font-size:8.6pt;line-height:1.5;text-align:left;padding-left:5mm}.ibp .ibsafe{font-size:9pt}
@page{size:A4;margin:0}
@media print{body{margin:0}.ibp .pg{box-shadow:none}}
`;
return { web, bind, print, paginate, css: CSS, qScore, countFields, HUE };
})();
