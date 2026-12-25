/* Tabti Psy Wellness — «ملفّي الفنّي»: dated snapshots of coloring sheets, wheels, hats tours and free drawings (local only),
   wheel comparison over time, "send to my therapist" (with consent), and a printable monthly progress report */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;
const KEY = 'portfolio', MAX = 24;
const list = () => store.get(KEY) || [];
const put = L => { let x = L.slice(-MAX); while (x.length) { try { localStorage.setItem('tw_' + KEY, JSON.stringify(x)); return true; } catch (e) { x = x.slice(1); } } return false; };
const fmtD = iso => new Date(iso).toLocaleDateString('ar-DZ', { day: 'numeric', month: 'long', year: 'numeric' });
const KIND = { sheet: 'ورقة تلوين', wheel: 'عجلة الحياة', hats: 'قبعات التفكير', canvas: 'رسم حر' };

async function svgJpeg(svg, w = 520, overlay) {
  const vb = svg.viewBox.baseVal, h = Math.round(w * vb.height / vb.width), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await im.decode(); const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.drawImage(im, 0, 0, w, h); if (overlay) c.drawImage(overlay, 0, 0, w, h);
  return cv.toDataURL('image/jpeg', .72);
}
function canvasJpeg(src, w = 520) { const h = Math.round(w * src.height / src.width), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.drawImage(src, 0, 0, w, h); return cv.toDataURL('image/jpeg', .72); }

async function add(kind) {
  let item = { id: Date.now().toString(36), kind, at: new Date().toISOString() };
  try {
    if (kind === 'sheet') { const svg = $('.csvg'); if (!svg) return; item.title = ($('.cbox h3') || {}).textContent || 'ورقة تلوين'; item.img = await svgJpeg(svg);
      item.text = $$('[data-ci]').map(i => i.value.trim() ? (i.previousElementSibling ? i.previousElementSibling.textContent + ': ' : '') + i.value.trim() : '').filter(Boolean); }
    else if (kind === 'wheel') { const svg = $('.wsvg'); if (!svg) return; const w = store.get('wheel_v1') || {}; item.title = 'عجلة حياتي'; item.img = await svgJpeg(svg, 520, w.draw ? $('#wdraw') : null);
      item.scores = (T.WHEEL || []).map(([k, nm]) => [nm, +((w.now || {})[k] || 0), +((w.wish || {})[k] || 0)]); }
    else if (kind === 'hats') { const h = store.get('hats_tour') || {}; item.title = 'قبعات التفكير: ' + (h.sit || 'موقف'); item.text = (T.HATS || []).filter(x => (h.a || {})[x.k]).map(x => x.n + ': ' + (h.a[x.k] || []).filter(Boolean).join(' · ')); }
    else if (kind === 'canvas') { const cv = $('#acv'); if (!cv) return; item.title = 'رسمة حرّة'; item.img = canvasJpeg(cv); item.text = [($('#aptxt') || {}).textContent || ''].filter(Boolean); }
  } catch (e) { return T.toast('تعذّر حفظ الصورة، جرّب مرة أخرى'); }
  const L = list(); L.push(item); if (!put(L)) return T.toast('مساحة الجهاز ممتلئة');
  T.toast('أُضيفت إلى ملفّي الفنّي 📁'); T.sfx && T.sfx('chime'); refresh();
}

function grid(L, compact) {
  if (!L.length) return `<p class="small muted">ملفّك فارغ بعد. بعد أن تلوّن ورقة أو تملأ عجلة الحياة أو ترسم، اضغط «أضف لملفّي الفنّي» لتحتفظ بها بتاريخها.</p>`;
  return `<div class="pfgrid">${L.slice().reverse().slice(0, compact ? 8 : MAX).map(it => `<div class="pfi card">${it.img ? `<img src="${it.img}" alt="${esc(it.title)}" data-pfview="${it.id}" loading="lazy">` : `<div class="pftx" data-pfview="${it.id}">${esc((it.text || [])[0] || it.title)}</div>`}
    <b class="small">${esc(it.title)}</b><span class="small muted">${KIND[it.kind] || ''} · ${fmtD(it.at)}</span>
    <div class="row"><button class="btn ghost sm" type="button" data-pfsend="${it.id}" title="أرسل لأخصائيك">${ic('chat')}</button><button class="btn ghost sm" type="button" data-pfdl="${it.id}" title="تحميل">${ic('doc')}</button><button class="btn ghost sm" type="button" data-pfdel="${it.id}" title="حذف">✕</button></div></div>`).join('')}</div>`;
}
const block = compact => { const L = list(), wheels = L.filter(x => x.kind === 'wheel');
  return `<div class="card pfbox" id="pfbox"><div class="row" style="justify-content:space-between;align-items:center"><div><span class="kicker">ملفّي الفنّي</span><h3 style="margin:2px 0">${ic('layers')} أعمالي بتاريخها (${L.length})</h3></div>
    <div class="row">${wheels.length > 1 ? `<button class="btn o sm" type="button" id="pfcmp">قارن عجلاتي (${wheels.length})</button>` : ''}<button class="btn p sm" type="button" id="pfrep">${ic('print')} تقريري الشهري</button></div></div>
    ${grid(L, compact)}<p class="small muted" style="margin:8px 0 0">${ic('lock')} يُحفظ ملفّك على هذا الجهاز فقط. لا يُرسل أيّ عمل لأحد إلا حين تضغط أنت «أرسل».</p></div>`; };
function refresh() { const b = $('#pfbox'); if (b) { b.outerHTML = block(!!$('.mewel')); wire(); } }

function send(it) {
  const msg = `مرحباً أستاذ ${T.B.person || ''}،\nأشاركك عملاً من ملفّي الفنّي لنناقشه في الجلسة:\n\n«${it.title}» — ${fmtD(it.at)}\n${(it.text || []).join('\n')}${it.scores ? '\n' + it.scores.map(s => `${s[0]}: ${s[1]}/10${s[2] ? ' (أريد ' + s[2] + ')' : ''}`).join('\n') : ''}${it.img ? '\n\n(أرسل الصورة مع هذه الرسالة: حُمّلت على جهازي الآن)' : ''}`;
  T.modal(`<h2>${ic('chat')} أرسل لأخصائيك</h2><p class="small">بإرسالك هذا العمل توافق على مشاركته مع أخصائيك فقط لاستعماله في متابعتك. يمكنك التراجع الآن.</p>
    <label class="chk"><input type="checkbox" id="pfok"><span>أوافق على المشاركة</span></label><div class="row"><button class="btn p" type="button" id="pfgo" disabled>متابعة</button></div>`);
  $('#pfok').onchange = e => $('#pfgo').disabled = !e.target.checked;
  $('#pfgo').onclick = () => { if (it.img) dl(it); T.closeModal(); setTimeout(() => T.contact(msg, 'أرسل عملك لأخصائيك'), 120); T.hook('exercises', { kind: 'portfolio-share', item: it.title, type: it.kind }); };
}
async function dl(it) {
  if (!it.img) { T.copyText((it.text || []).join('\n')); return; }
  const b = await (await fetch(it.img)).blob(), name = 'tabti-' + it.kind + '-' + it.at.slice(0, 10) + '.jpg';
  if (window.claude && window.claude.use) { try { const d = await window.claude.use('downloads'); await d.save({ filename: name, data: b }); return T.toast('تم التحميل ✓'); } catch (e) { } }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { T.toast('تعذّر التحميل هنا'); }
}
function compare() {
  const W = list().filter(x => x.kind === 'wheel'), a = W[0], b = W[W.length - 1];
  T.modal(`<h2>عجلتي عبر الزمن</h2><div class="grid two">${[a, b].map(x => `<div><img src="${x.img}" alt="" style="width:100%;border-radius:12px"><p class="small muted" style="text-align:center">${fmtD(x.at)}</p></div>`).join('')}</div>
    <table class="small" style="width:100%;margin-top:8px"><tr><th>المجال</th><th>${fmtD(a.at)}</th><th>${fmtD(b.at)}</th><th>التغيّر</th></tr>${a.scores.map((s, i) => { const d = b.scores[i][1] - s[1]; return `<tr><td>${esc(s[0])}</td><td>${s[1] || '–'}</td><td>${b.scores[i][1] || '–'}</td><td style="color:${d > 0 ? '#5B9E38' : d < 0 ? '#E07F00' : '#5A6B80'};font-weight:800">${d > 0 ? '+' + d : d || '='}</td></tr>`; }).join('')}</table>
    <p class="small muted">التغيّر ليس حكماً عليك. لاحظ ما تحسّن واسأل نفسك: ما الذي ساعد؟</p>`, true);
}
function report() {
  const since = Date.now() - 31 * 864e5, L = list().filter(x => +new Date(x.at) >= since), R = (store.get('results') || []).filter(r => +new Date(r.at) >= since),
    p = store.get('plan') || {}, G = store.get('goal_rec') || {}, prof = store.get('profile') || store.get('user') || {}, w = store.get('wheel_v1') || {}, mood = store.get('mood') || [];
  const name = prof.name || [prof.first, prof.last].filter(Boolean).join(' ') || '';
  const goals = (p.g || []).map(g => { const r = (G[g.id] || []).filter(x => +new Date(x.d) >= since); return `<tr><td>${esc(g.s || '')}</td><td>${r.length}</td><td>${r.length ? r[r.length - 1].v : '–'}</td></tr>`; }).join('');
  T.printDoc('تقريري الشهري', T.sheetHead('تقريري الشهري', ['مساحتي العلاجية', new Date().toLocaleDateString('ar-DZ', { month: 'long', year: 'numeric' })]) +
    `<p><b>الاسم:</b> ${esc(name || '……………………')} · <b>الفترة:</b> آخر 30 يوماً · <b>تاريخ التقرير:</b> ${fmtD(new Date().toISOString())}</p>
    <h2>المقاييس والاختبارات (${R.length})</h2>${R.length ? `<table><tr><th>المقياس</th><th>النتيجة</th><th>التفسير</th><th>التاريخ</th></tr>${R.map(r => `<tr><td>${esc(r.scale)}</td><td>${r.total}/${r.max}</td><td>${esc(r.label || '')}</td><td>${fmtD(r.at)}</td></tr>`).join('')}</table>` : '<p>لا توجد نتائج في هذه الفترة.</p>'}
    <h2>أهدافي SMARTER</h2>${goals ? `<table><tr><th>الهدف</th><th>مرات التسجيل</th><th>آخر قيمة</th></tr>${goals}</table>` : '<p>لم تُحدَّد أهداف بعد.</p>'}
    <h2>عجلة الحياة الحالية</h2>${(T.WHEEL || []).length ? `<table><tr>${T.WHEEL.map(d => `<th>${esc(d[1])}</th>`).join('')}</tr><tr>${T.WHEEL.map(d => `<td>${(w.now || {})[d[0]] || '–'}</td>`).join('')}</tr></table>` : ''}
    ${Array.isArray(mood) && mood.length ? `<h2>المزاج</h2><p>${mood.length} تسجيلات في المزاج.</p>` : ''}
    <h2>ملفّي الفنّي (${L.length})</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${L.map(x => `<div style="border:1px solid #C9DCEE;border-radius:8px;padding:6px;break-inside:avoid">${x.img ? `<img src="${x.img}" style="width:100%">` : ''}<div style="font-size:11px"><b>${esc(x.title)}</b><br>${fmtD(x.at)}${(x.text || []).length ? '<br>' + x.text.slice(0, 3).map(esc).join('<br>') : ''}</div></div>`).join('')}</div>
    <h2>ملاحظاتي للجلسة القادمة</h2><div class="fl"><span></span></div><div class="fl"><span></span></div><div class="fl"><span></span></div>
    <p class="cite">تقرير ذاتي للمتابعة، أُعدّ على جهازك. ليس تشخيصاً، ويُناقش مع أخصائيك.</p>`, 'monthly-report');
}
function wire() {
  const b = $('#pfbox'); if (!b) return;
  b.onclick = e => { const g = a => e.target.closest('[' + a + ']'), find = id => list().find(x => x.id === id);
    let t; if ((t = g('data-pfview'))) { const it = find(t.dataset.pfview); T.modal(`<h2>${esc(it.title)}</h2><p class="small muted">${KIND[it.kind]} · ${fmtD(it.at)}</p>${it.img ? `<img src="${it.img}" alt="" style="width:100%;border-radius:12px">` : ''}${(it.text || []).length ? `<ul class="small">${it.text.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`, true); }
    else if ((t = g('data-pfsend'))) send(find(t.dataset.pfsend));
    else if ((t = g('data-pfdl'))) dl(find(t.dataset.pfdl));
    else if ((t = g('data-pfdel'))) { put(list().filter(x => x.id !== t.dataset.pfdel)); refresh(); }
    else if (e.target.closest('#pfcmp')) compare();
    else if (e.target.closest('#pfrep')) report(); };
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pfadd]'); if (b) { e.preventDefault(); add(b.dataset.pfadd); } });
T.portfolio = { add, list, report };

/* mount: art page (top) + client space */
const ov = V.art; V.art = () => { const h = ov(), sec = `<section class="band" style="padding-top:12px" id="portfolio"><div class="wrap">${block(true)}</div></section>`; const i = h.indexOf('<section', h.indexOf('<section') + 1); return i > 0 ? h.slice(0, i) + sec + h.slice(i) : h + sec; };
const oa = after.art; after.art = () => { oa && oa(); wire(); };
const om = V.me; V.me = () => { const h = om(); return h.includes('mewel') ? h + `<section class="band" style="padding-top:0"><div class="wrap">${block(true)}</div></section>` : h; };
const oam = after.me; after.me = () => { oam && oam(); wire(); };
}
