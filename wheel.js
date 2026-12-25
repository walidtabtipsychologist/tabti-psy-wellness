/* Tabti Psy Wellness — عجلة الحياة (Wheel of Life) inside art therapy: tap-to-rate & colour rings, "now vs. wish" layers,
   animated rolling wheel (balance → smooth ride), reflective writing per domain, free-drawing overlay, fullscreen, PNG + A4 print */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;
const D = [
  ['health', 'الصحة والجسد', '#9ED8C9'], ['family', 'العائلة', '#F6B5B5'], ['friends', 'الأصدقاء والعلاقات', '#F2B8D6'], ['work', 'العمل أو الدراسة', '#A9CBEF'],
  ['money', 'المال', '#BFE3A5'], ['growth', 'النمو والتعلّم', '#C7B6EA'], ['fun', 'الترفيه والهوايات', '#F9C98B'], ['meaning', 'المعنى والروحانية', '#FBE38E']
];
const PAL = ['#9ED8C9', '#F6B5B5', '#F2B8D6', '#A9CBEF', '#BFE3A5', '#C7B6EA', '#F9C98B', '#FBE38E', '#E2574C', '#F39200', '#5B9E38', '#1B5E91', '#6D2077', '#2A3042'];
const KEY = 'wheel_v1', N = D.length, CX = 300, CY = 300, R0 = 46, RS = 21;
let S = Object.assign({ now: {}, wish: {}, col: {}, notes: {}, draw: null }, store.get(KEY) || {}), layer = 'now', sel = 'health', drawOn = false, raf = null;
const save = () => { try { store.set(KEY, S); } catch (e) { S.draw = null; store.set(KEY, S); } };
const n = v => Math.round(v * 10) / 10;
const ang = i => -Math.PI / 2 + i * 2 * Math.PI / N;
const P = (r, a) => `${n(CX + r * Math.cos(a))} ${n(CY + r * Math.sin(a))}`;
const seg = (r1, r2, a1, a2) => `M${P(r1, a1)}L${P(r2, a1)}A${r2} ${r2} 0 0 1 ${P(r2, a2)}L${P(r1, a2)}A${r1} ${r1} 0 0 0 ${P(r1, a1)}Z`;
const colOf = k => S.col[k] || D.find(d => d[0] === k)[2];
const val = (L, k) => +(S[L][k] || 0);

function wheelSvg() {
  let g = '';
  D.forEach(([k, name], i) => { const a1 = ang(i) + .012, a2 = ang(i + 1) - .012, am = (a1 + a2) / 2;
    for (let v = 1; v <= 10; v++) g += `<path class="wc" data-d="${k}" data-v="${v}" d="${seg(R0 + (v - 1) * RS, R0 + v * RS, a1, a2)}"/>`;
    const lx = CX + 282 * Math.cos(am), ly = CY + 282 * Math.sin(am);
    g += `<g class="wl" data-d="${k}" style="cursor:pointer"><text x="${n(lx)}" y="${n(ly)}" text-anchor="middle" dominant-baseline="middle" font-size="15" font-weight="800" fill="#1F2F5C">${esc(name)}</text></g>`; });
  for (let v = 2; v <= 10; v += 2) g += `<text x="${CX + 3}" y="${n(CY - R0 - v * RS + 13)}" font-size="9" fill="#8a96a6" pointer-events="none">${v}</text>`;
  return `<svg class="wsvg" viewBox="-40 -20 680 640" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Sans Arabic,Tahoma,sans-serif"><rect x="-40" y="-20" width="680" height="640" fill="#fff"/>${g}
    <polygon class="wpw" points="" fill="none" stroke="#6D2077" stroke-width="3" stroke-dasharray="8 6" pointer-events="none"/>
    <polygon class="wpn" points="" fill="rgba(31,47,92,.06)" stroke="#1F2F5C" stroke-width="3" stroke-linejoin="round" pointer-events="none"/>
    <circle cx="${CX}" cy="${CY}" r="${R0 - 4}" fill="#fff" stroke="#2A3042" stroke-width="2"/><text class="wavg" x="${CX}" y="${CY - 4}" text-anchor="middle" dominant-baseline="middle" font-size="26" font-weight="900" fill="#1B5E91">–</text><text x="${CX}" y="${CY + 20}" text-anchor="middle" font-size="10" fill="#5A6B80">المعدّل</text></svg>`;
}
const poly = L => D.map(([k], i) => { const a = (ang(i) + ang(i + 1)) / 2, r = R0 + val(L, k) * RS; return P(r || R0, a).replace(' ', ','); }).join(' ');
function paint() {
  const svg = $('.wsvg'); if (!svg) return;
  $$('.wc', svg).forEach(p => { const k = p.dataset.d, v = +p.dataset.v, nv = val('now', k), wv = val('wish', k);
    p.setAttribute('fill', v <= nv ? colOf(k) : '#fff'); p.setAttribute('fill-opacity', v <= nv ? (.45 + v * .055).toFixed(2) : 1);
    p.setAttribute('stroke', v === wv ? '#6D2077' : '#C9D6E3'); p.setAttribute('stroke-width', v === wv ? 2.6 : 1); });
  $$('.wl', svg).forEach(l => l.querySelector('text').setAttribute('fill', l.dataset.d === sel ? '#F39200' : '#1F2F5C'));
  $('.wpn', svg).setAttribute('points', poly('now')); $('.wpw', svg).setAttribute('points', Object.keys(S.wish).length ? poly('wish') : '');
  const vals = D.map(([k]) => val('now', k)), rated = vals.filter(Boolean), avg = rated.length ? rated.reduce((a, b) => a + b, 0) / rated.length : 0;
  $('.wavg', svg).textContent = rated.length ? avg.toFixed(1) : '–';
  insights(vals, avg); side();
}
function insights(vals, avg) {
  const el = $('#winsight'); if (!el) return; const rated = vals.filter(Boolean).length;
  if (rated < N) { el.innerHTML = `<p class="small muted">قيّم المجالات الثمانية (${rated}/${N}) بالضغط على الحلقة التي تناسب رضاك الآن: من 1 (قريب من المركز) إلى 10 (الحافة).</p>`; return; }
  const sd = Math.sqrt(vals.reduce((a, v) => a + (v - avg) ** 2, 0) / N), ord = D.map((d, i) => [d, vals[i]]).sort((a, b) => a[1] - b[1]);
  const gaps = D.map(([k, nm]) => [nm, val('wish', k) - val('now', k)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
  el.innerHTML = `<div class="wbal"><b>${sd < 1.3 ? '🟢 عجلة متوازنة نسبياً' : sd < 2.4 ? '🟡 عجلة فيها بعض التعرّجات' : '🟠 عجلة متعرّجة: الرحلة قد تكون متعبة'}</b><span class="small muted">الانحراف بين المجالات: ${sd.toFixed(1)}</span></div>
    <p class="small">أقوى مجالاتك الآن: <b>${esc(ord[N - 1][0][1])}</b> و<b>${esc(ord[N - 2][0][1])}</b>. هذه موارد تستند إليها.</p>
    <p class="small">أكثر ما يطلب انتباهك: <b>${esc(ord[0][0][1])}</b>${gaps.length ? ` · أكبر فجوة بين «الآن» و«ما أريده»: <b>${esc(gaps[0][0])}</b> (+${gaps[0][1]})` : ''}.</p>
    <p class="small muted">نصيحة علمية بسيطة: لا تحاول رفع كل المجالات معاً. اختر مجالاً واحداً، وخطوة واحدة صغيرة ترفعه نقطة واحدة خلال أسبوع.</p>`;
}
function side() {
  const el = $('#wnote'); if (!el) return; const d = D.find(x => x[0] === sel), no = S.notes[sel] || {};
  el.innerHTML = `<div class="wnh" style="--wc:${colOf(sel)}"><span class="wdot"></span><b>${esc(d[1])}</b><span class="small">الآن: <b>${val('now', sel) || '–'}</b>/10 · ما أريده: <b>${val('wish', sel) || '–'}</b>/10</span></div>
    <div class="wpal" aria-label="لوّن هذا المجال">${PAL.map(c => `<button type="button" class="sw${c === colOf(sel) ? ' on' : ''}" data-wcol="${c}" style="background:${c}" aria-label="لون"></button>`).join('')}</div>
    ${[['why', 'لماذا اخترت هذا الرقم، وليس رقماً أقل؟ (ما الذي يعمل جيداً؟)'], ['plus', 'كيف سيبدو هذا المجال لو ارتفع نقطة واحدة فقط؟'], ['step', 'خطوة صغيرة وواقعية هذا الأسبوع (متى؟ أين؟)']].map(([k, l]) => `<label class="f" for="wn-${k}">${l}</label><textarea class="in" id="wn-${k}" data-wn="${k}" rows="2" maxlength="300">${esc(no[k] || '')}</textarea>`).join('')}`;
  $$('[data-wcol]', el).forEach(b => b.onclick = () => { S.col[sel] = b.dataset.wcol; save(); paint(); });
  $$('[data-wn]', el).forEach(t => t.addEventListener('input', () => { (S.notes[sel] = S.notes[sel] || {})[t.dataset.wn] = t.value; save(); }));
}

/* ---------- rolling wheel motion graphic ---------- */
function roll() {
  const cv = $('#wroll'); if (!cv) return; const ctx = cv.getContext('2d'); let t0 = performance.now();
  const fit = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  fit(); window.addEventListener('resize', fit, { passive: true });
  const step = now => {
    if (!document.body.contains(cv)) return cancelAnimationFrame(raf);
    const W = cv.width / Math.min(2, devicePixelRatio || 1), H = cv.height / Math.min(2, devicePixelRatio || 1), t = (now - t0) / 1000;
    const vals = D.map(([k]) => val('now', k) || 5), sc = (H * .36) / 10, rr = vals.map(v => 6 + v * sc);
    const rot = t * 1.4, rAt = th => { const s = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), i = Math.floor(s / (2 * Math.PI) * N), f = s / (2 * Math.PI) * N - i; return rr[i % N] * (1 - f) + rr[(i + 1) % N] * f; };
    const contact = rAt(Math.PI / 2 - rot + Math.PI / 2 - Math.PI / N), ground = H - 18, cy = ground - contact, cx = ((t * 1.4 * (H * .3)) % (W + 2 * H * .45)) - H * .45;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = '#C9D6E3'; ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.lineDashOffset = t * 40; ctx.beginPath(); ctx.moveTo(0, ground + 2); ctx.lineTo(W, ground + 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.save(); ctx.translate(W - cx, cy); ctx.rotate(-rot);
    D.forEach(([k], i) => { const a1 = ang(i), a2 = ang(i + 1); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(rr[i] * Math.cos(a1), rr[i] * Math.sin(a1)); ctx.arc(0, 0, rr[i], a1, a2); ctx.closePath(); ctx.fillStyle = colOf(k); ctx.fill(); ctx.strokeStyle = '#2A3042'; ctx.lineWidth = 1.5; ctx.stroke(); });
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fillStyle = '#2A3042'; ctx.fill(); ctx.restore();
    for (let i = 0; i < 3; i++) { const x = (W - cx) + 30 + i * 14, y = ground - 6 - ((t * 3 + i) % 1) * 10; ctx.globalAlpha = .35 * (1 - ((t * 3 + i) % 1)); ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fillStyle = '#9AB6D0'; ctx.fill(); ctx.globalAlpha = 1; }
    raf = requestAnimationFrame(step);
  };
  cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
}

/* ---------- free drawing overlay ---------- */
function drawLayer() {
  const cv = $('#wdraw'), st = $('.wstage'); if (!cv) return; const ctx = cv.getContext('2d'); let pen = false, last = null, col = '#1B5E91';
  const fit = () => { const r = st.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), keep = cv.width ? cv.toDataURL() : S.draw; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); if (keep && keep.length > 30) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0, r.width, r.height); im.src = keep; } };
  new ResizeObserver(fit).observe(st);
  const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { if (!drawOn) return; pen = true; last = pt(e); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!pen) return; const p = pt(e); ctx.strokeStyle = col; ctx.lineWidth = +($('#wsz') || {}).value || 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last = p; });
  const end = () => { if (!pen) return; pen = false; S.draw = cv.toDataURL('image/png'); save(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  $$('[data-dcol]').forEach(b => b.onclick = () => { col = b.dataset.dcol; $$('[data-dcol]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#wclr').onclick = () => { ctx.clearRect(0, 0, cv.width, cv.height); S.draw = null; save(); };
}
const setDraw = on => { drawOn = on; $('.wstage').classList.toggle('drawing', on); $('#wdtog').className = 'btn sm ' + (on ? 'o' : 'ghost'); $('#wdtog').textContent = on ? '✏️ الرسم مفعّل (اضغط للتلوين)' : '✏️ رسم حرّ فوق العجلة'; $('#wdbar').hidden = !on; };

const section = () => `<section class="band" id="wheel"><div class="wrap">
  <span class="kicker">العلاج بالفن · عجلة الحياة</span>
  <h2 style="margin:6px 0">عجلة حياتي: أين أنا اليوم… وإلى أين أريد؟</h2>
  <p class="muted">عجلة الحياة أداة تأمّل بصرية شائعة في الإرشاد: ثمانية مجالات، وكل مجال تقيّم رضاك عنه من 1 إلى 10 بالتلوين. حين تكتمل، تظهر «شكل» حياتك الآن. والعجلة المتوازنة تدور بنعومة، أمّا المتعرّجة فتجعل الرحلة متعبة.</p>
  <div class="wrolltrack card noinv"><canvas id="wroll" aria-label="رسم متحرّك لعجلة تدور حسب تقييمك"></canvas><span class="small">عجلتك وهي تدور: كلما تقاربت المجالات صارت الرحلة أنعم</span></div>
  <div class="wbox card" id="wbox">
    <div class="row wtop"><div class="cmode"><button type="button" class="btn sm" data-wl="now">● الآن</button><button type="button" class="btn sm" data-wl="wish">◌ ما أريده</button></div>
      <button type="button" class="btn ghost sm" id="wdtog">✏️ رسم حرّ فوق العجلة</button><span class="hsp"></span>
      <button class="btn ghost sm" type="button" id="wfs">⛶ ملء الشاشة</button><button class="btn ghost sm" type="button" id="wpng">${ic('doc')} صورة</button><button class="btn ghost sm" type="button" id="wprint">${ic('print')} A4</button><button class="btn ghost sm" type="button" id="wreset">عجلة جديدة</button><button class="btn o sm" type="button" data-pfadd="wheel">📁 أضف لملفّي</button></div>
    <div class="row" id="wdbar" hidden style="margin:6px 0">${PAL.map((c, i) => `<button type="button" class="sw${i === 11 ? ' on' : ''}" data-dcol="${c}" style="background:${c}" aria-label="لون القلم"></button>`).join('')}<input type="range" id="wsz" min="2" max="24" value="5" aria-label="سمك القلم"><button class="btn ghost sm" type="button" id="wclr">مسح الرسم</button></div>
    <div class="wgrid"><div class="wstage noinv">${wheelSvg()}<canvas id="wdraw" aria-label="طبقة الرسم الحر"></canvas></div>
      <div class="wside"><div id="winsight"></div><div id="wnote" class="card" style="margin-top:10px"></div>
        <div class="cq"><b class="small">${ic('bulb')} أسئلة للتأمّل</b><ol class="small"><li>ما المجال الذي يؤثّر تحسّنه في مجالات أخرى معه؟</li><li>هل رقمك يعكس قيمك أنت، أم توقّعات الآخرين منك؟</li><li>أعد ملء العجلة بعد شهر، وقارن الشكلين بلطف.</li></ol></div>
        <a class="btn p sm" href="#services">${ic('chat')} ناقش عجلتك في جلسة</a></div></div></div>
  <p class="small muted" style="margin-top:10px">عجلة الحياة أداة تأمّل وتخطيط، وليست مقياساً نفسياً مقنّناً ولا تشخيصاً. نسبتها شائعة إلى بول ج. ماير (معهد Success Motivation، ستينيات القرن العشرين)، وتنسجم مع أبحاث الرضا عن الحياة والتوازن بين الحاجات النفسية.</p>
</div></section>`;

const ov = V.art; V.art = () => ov() + section();
const oa = after.art; after.art = () => {
  oa && oa(); const box = $('#wbox'); if (!box) return;
  const svg = $('.wsvg');
  svg.addEventListener('click', e => { if (drawOn) return; const c = e.target.closest('.wc'), l = e.target.closest('.wl');
    if (l) { sel = l.dataset.d; return paint(); }
    if (!c) return; const k = c.dataset.d, v = +c.dataset.v; sel = k; S[layer][k] = val(layer, k) === v ? v - 1 : v; if (!S[layer][k]) delete S[layer][k]; save(); paint(); T.sfx && T.sfx('pop');
    c.animate && c.animate([{ transform: 'scale(1.06)', transformOrigin: `${CX}px ${CY}px` }, { transform: 'none' }], { duration: 260 }); });
  const setL = L => { layer = L; $$('[data-wl]').forEach(b => b.className = 'btn sm ' + (b.dataset.wl === L ? 'p' : 'ghost')); };
  $$('[data-wl]').forEach(b => b.onclick = () => { setL(b.dataset.wl); T.toast(b.dataset.wl === 'now' ? 'تلوين رضاك الآن' : 'حدّد المستوى الذي تريده (خط بنفسجي متقطّع)'); }); setL('now');
  $('#wdtog').onclick = () => setDraw(!drawOn); setDraw(false);
  $('#wfs').onclick = () => { const on = !box.classList.contains('fsx'); box.classList.toggle('fsx', on); document.body.style.overflow = on ? 'hidden' : ''; $('#wfs').textContent = on ? '✕ خروج' : '⛶ ملء الشاشة'; try { if (on && box.requestFullscreen) box.requestFullscreen().catch(() => { }); else if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) { } };
  box.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && box.classList.contains('fsx')) $('#wfs').click(); });
  $('#wreset').onclick = () => { S = { now: {}, wish: {}, col: {}, notes: {}, draw: null }; save(); const c = $('#wdraw'); c.getContext('2d').clearRect(0, 0, c.width, c.height); paint(); };
  $('#wprint').onclick = () => { const s = svg.cloneNode(true); s.removeAttribute('class'); s.setAttribute('style', 'width:100%;max-height:150mm');
    T.printDoc('عجلة الحياة', T.sheetHead('عجلة حياتي', ['العلاج بالفن', 'عجلة الحياة']) + `<div style="text-align:center">${s.outerHTML}</div>` + D.map(([k, nm]) => { const no = S.notes[k] || {}; return `<h2>${esc(nm)} — الآن ${val('now', k) || '…'}/10 · أريد ${val('wish', k) || '…'}/10</h2><p><b>ما يعمل جيداً:</b> ${esc(no.why || '……………………')}<br><b>نقطة واحدة أكثر:</b> ${esc(no.plus || '……………………')}<br><b>خطوتي:</b> ${esc(no.step || '……………………')}</p>`; }).join(''), 'wheel-of-life'); };
  $('#wpng').onclick = async () => { const vb = [680, 640], sc = 2, cv = document.createElement('canvas'); cv.width = vb[0] * sc; cv.height = vb[1] * sc; const c = cv.getContext('2d');
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)); try { await im.decode(); } catch (e) { return T.toast('تعذّر إنشاء الصورة'); }
    c.drawImage(im, 0, 0, cv.width, cv.height); const d = $('#wdraw'); if (S.draw) c.drawImage(d, 0, 0, cv.width, cv.height);
    cv.toBlob(async b => { if (window.claude && window.claude.use) { try { const dl = await window.claude.use('downloads'); await dl.save({ filename: 'tabti-wheel.png', data: b }); return T.toast('تم الحفظ ✓'); } catch (e) { } }
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'tabti-wheel.png'; document.body.appendChild(a); a.click(); a.remove(); T.toast('تم الحفظ ✓'); } catch (e) { T.toast('تعذّر الحفظ هنا'); } }, 'image/png'); };
  drawLayer(); paint(); roll();
};
T.WHEEL = D;
}
