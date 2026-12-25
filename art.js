/* Tabti Psy Wellness — العلاج بالفن: free drawing canvas, smart shape beautifier (circle, triangle, rectangle, line, face), guided prompts, reflective (non-diagnostic) reading */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, HEX = T.HEX;
const PAL = ['#13263A', '#1B5E91', '#4FA3D9', '#5B9E38', '#9BCB6B', '#F39200', '#F7C948', '#E2574C', '#E58FB0', '#6D2077', '#A78BDA', '#8B5E3C'];
const BGS = [['#FFFFFF', 'أبيض'], ['#FFF8EC', 'كريمي'], ['#F0F7FF', 'سماوي']];
const PROMPTS = ['ارسم شعورك الآن بالألوان والأشكال فقط، دون كلمات.', 'ارسم مكانك الآمن: مكان حقيقي أو متخيَّل تشعر فيه بالهدوء.', 'ارسم شجرة تشبهك اليوم: جذورها، جذعها، أوراقها.', 'ارسم «الطقس» في داخلك اليوم: شمس، غيوم، مطر، رياح…', 'خربش بحرية لمدة دقيقة واحدة، ثم انظر: ماذا ترى؟', 'ارسم قناعك من الخارج، ثم ارسم ما يختبئ خلفه.', 'ارسم نفسك بعد سنة، وأنت أقرب إلى ما يهمّك.'];
const REFS = ['Lilienfeld, S. O., Wood, J. M., & Garb, H. N. (2000). The scientific status of projective techniques. Psychological Science in the Public Interest, 1(2), 27–66.'];

V.art = () => T.head('العلاج بالفن: ارسم، خربش، واكتشف', 'العلاج بالفن', 'مساحة حرّة للتعبير بالألوان والأشكال. ارسم كما تشاء؛ الأشكال الذكية تحوّل خطوطك إلى أشكال فنية أنيقة، وفي النهاية قراءة تأمّلية تساعدك على اكتشاف معناك أنت.') +
  `<section class="band" style="padding-top:18px"><div class="wrap">
  <div class="artbox">
    <div class="atools card">
      <div class="tgrp"><b class="small">الأداة</b><div class="row">${[['pen', 'قلم'], ['brush', 'فرشاة'], ['eraser', 'ممحاة']].map((t, i) => `<button class="btn sm ${i ? 'ghost' : 'p'}" data-tool="${t[0]}" type="button">${t[1]}</button>`).join('')}</div></div>
      <div class="tgrp"><b class="small">اللون</b><div class="swatches">${PAL.map((c, i) => `<button class="sw${i === 1 ? ' on' : ''}" data-col="${c}" style="background:${c}" type="button" aria-label="لون ${i + 1}"></button>`).join('')}<label class="sw pick" aria-label="لون مخصّص"><input type="color" id="acol" value="#1B5E91"></label></div></div>
      <div class="tgrp"><b class="small">السُّمك: <span id="asz">6</span></b><input type="range" class="rng" id="asize" min="2" max="40" value="6"></div>
      <label class="chk" style="margin:4px 0"><input type="checkbox" id="asmart" checked><span>الأشكال الذكية (دائرة، مثلث، مربع، خط، وجه)</span></label>
      <div class="tgrp"><b class="small">الخلفية</b><div class="row">${BGS.map((b, i) => `<button class="btn sm ${i ? 'ghost' : 'p'}" data-bg="${b[0]}" type="button">${b[1]}</button>`).join('')}</div></div>
      <div class="row"><button class="btn ghost sm" id="aundo" type="button">${ic('arrow')} تراجع</button><button class="btn ghost sm" id="aclear" type="button">مسح الكل</button></div>
      <div class="row"><button class="btn g sm" id="asave" type="button">${ic('doc')} حفظ صورة</button><button class="btn pu sm" id="aread" type="button">${ic('bulb')} قراءة تأمّلية</button></div>
      <button class="btn o sm" type="button" data-pfadd="canvas">📁 أضف لملفّي الفنّي</button>
    </div>
    <div class="astage"><div class="aprompt card"><span class="small muted">اقتراح للرسم:</span> <b id="aptxt">${esc(PROMPTS[0])}</b> <button class="btn ghost sm" id="anext" type="button">اقتراح آخر</button></div>
      <div class="acanvas" id="acw"><button class="btn sm afsb" type="button" id="afs" aria-label="تكبير شاشة الرسم">⛶ تكبير</button><canvas id="acv" aria-label="لوحة الرسم"></canvas><div class="ahint" id="ahint">ارسم هنا بإصبعك أو بالفأرة ✦ جرّب دائرة، مثلثاً، أو دائرة بعينين وفم</div></div></div>
  </div>
  <div id="arefl" style="margin-top:18px"></div>
  <div class="grid two" style="margin-top:22px"><div class="card"><h3>ما هو العلاج بالفن؟</h3><p class="small">العلاج بالفن يستعمل الرسم والألوان كلغة للتعبير عمّا يصعب قوله بالكلمات. القيمة في عملية التعبير والحوار حول الرسمة، لا في جمالها ولا في «تفسيرها» من الخارج.</p></div>
    <div class="card"><h3>حدود علمية مهمّة</h3><p class="small">تفسير الرسومات بقواعد ثابتة (مثلاً: اللون الداكن = اكتئاب) لا يملك صدقاً علمياً كافياً، ولا يُستعمل للتشخيص. لذلك تقدّم المنصة قراءة وصفية وأسئلة تأمّلية؛ المعنى الحقيقي لرسمتك تكتشفه أنت، ويمكن مناقشته في جلسة.</p><p class="cite small">${esc(REFS[0])}</p></div></div>
  </div></section>`;

after.art = () => {
  { const box = document.querySelector('.artbox'), b = $('#afs'); if (box && b) { const set = on => { box.classList.toggle('fsx', on); document.body.style.overflow = on ? 'hidden' : ''; b.textContent = on ? '✕ تصغير' : '⛶ تكبير'; };
    b.onclick = () => { const on = !box.classList.contains('fsx'); set(on); try { if (on && box.requestFullscreen) box.requestFullscreen().catch(() => { }); else if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) { } };
    box.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) set(false); }); } }
  const cv = $('#acv'), wrap = $('#acw'), ctx = cv.getContext('2d');
  const st = { tool: 'pen', col: '#1B5E91', size: 6, bg: '#FFFFFF', items: [], cur: null, pi: 0 };
  let W = 0, H = 0, dpr = 1, anim = null;
  const fit = () => { if (!document.body.contains(cv)) return ro.disconnect(); const r = wrap.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); redraw(); };
  const ro = new ResizeObserver(fit); ro.observe(wrap);
  const hexA = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  function smooth(p) { if (p.length < 3) { ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); p.forEach(q => ctx.lineTo(q[0], q[1])); ctx.stroke(); return; } ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; ctx.quadraticCurveTo(p[i][0], p[i][1], mx, my); } ctx.lineTo(p[p.length - 1][0], p[p.length - 1][1]); ctx.stroke(); }
  function drawItem(it, k) {
    const s = k == null ? 1 : k; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = it.col; ctx.lineWidth = it.size;
    if (it.t !== 'free' && s !== 1) { const c = it.c || [it.x + it.w / 2, it.y + it.h / 2]; ctx.translate(c[0], c[1]); ctx.scale(s, s); ctx.translate(-c[0], -c[1]); }
    if (it.t === 'free') {
      if (it.tool === 'eraser') { ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = '#000'; }
      if (it.tool === 'brush') { ctx.globalAlpha = .55; ctx.shadowColor = it.col; ctx.shadowBlur = it.size * .8; ctx.lineWidth = it.size * 1.8; }
      smooth(it.p);
    } else {
      const fill = (path) => { ctx.fillStyle = hexA(it.col, .16); ctx.fill(path); ctx.stroke(path); };
      const P = new Path2D();
      if (it.t === 'ellipse' || it.t === 'face') P.ellipse(it.x + it.w / 2, it.y + it.h / 2, Math.max(2, it.w / 2), Math.max(2, it.h / 2), 0, 0, Math.PI * 2);
      else if (it.t === 'rect') { const r = Math.min(it.w, it.h) * .12; P.roundRect ? P.roundRect(it.x, it.y, it.w, it.h, r) : P.rect(it.x, it.y, it.w, it.h); }
      else if (it.t === 'poly') { P.moveTo(it.v[0][0], it.v[0][1]); it.v.slice(1).forEach(q => P.lineTo(q[0], q[1])); P.closePath(); }
      if (it.t === 'line') { ctx.beginPath(); ctx.moveTo(it.a[0], it.a[1]); ctx.lineTo(it.b[0], it.b[1]); ctx.stroke(); }
      else fill(P);
      if (it.t === 'face') { /* artistic face */
        const cx = it.x + it.w / 2, cy = it.y + it.h / 2, rx = it.w / 2, ry = it.h / 2;
        ctx.fillStyle = it.col; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.ellipse(cx + sd * rx * .35, cy - ry * .18, Math.max(2, rx * .09), Math.max(2.5, ry * .12), 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + sd * rx * .35 + rx * .03, cy - ry * .23, Math.max(1, rx * .03), 0, 7); ctx.fill(); ctx.fillStyle = it.col; });
        ctx.fillStyle = 'rgba(243,146,0,.25)'; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.ellipse(cx + sd * rx * .55, cy + ry * .15, rx * .13, ry * .08, 0, 0, 7); ctx.fill(); });
        ctx.beginPath(); ctx.lineWidth = Math.max(2, it.size * .9); ctx.arc(cx, cy + ry * .05, rx * .42, Math.PI * .15, Math.PI * .85); ctx.stroke();
      }
    }
    ctx.restore();
  }
  function redraw(extra) { ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); ctx.restore();
    /* drawing layer then background behind it */
    st.items.forEach(it => drawItem(it, it === (anim && anim.it) ? anim.k : 1)); if (st.cur) drawItem(st.cur);
    ctx.save(); ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = st.bg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  /* ---------- shape recognition ---------- */
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function rdp(p, eps) { if (p.length < 3) return p; let dmax = 0, idx = 0; const [a, b] = [p[0], p[p.length - 1]], L = dist(a, b) || 1; for (let i = 1; i < p.length - 1; i++) { const d = Math.abs((b[1] - a[1]) * p[i][0] - (b[0] - a[0]) * p[i][1] + b[0] * a[1] - b[1] * a[0]) / L; if (d > dmax) { dmax = d; idx = i; } } if (dmax > eps) { const l = rdp(p.slice(0, idx + 1), eps), r = rdp(p.slice(idx), eps); return l.slice(0, -1).concat(r); } return [a, b]; }
  function bbox(p) { const xs = p.map(q => q[0]), ys = p.map(q => q[1]); const x = Math.min(...xs), y = Math.min(...ys); return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; }
  function recognise(it) {
    const p = it.p; if (p.length < 8) return it; const b = bbox(p), diag = Math.hypot(b.w, b.h); if (diag < 30) return it;
    const closed = dist(p[0], p[p.length - 1]) < diag * .28;
    if (!closed) { const s = rdp(p, diag * .06); if (s.length === 2) return { t: 'line', a: p[0], b: p[p.length - 1], col: it.col, size: it.size, c: [(p[0][0] + p[p.length - 1][0]) / 2, (p[0][1] + p[p.length - 1][1]) / 2] }; return it; }
    const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length;
    const nd = p.map(q => Math.hypot((q[0] - cx) / (b.w / 2 || 1), (q[1] - cy) / (b.h / 2 || 1))), m = nd.reduce((a, v) => a + v, 0) / nd.length, sd = Math.sqrt(nd.reduce((a, v) => a + (v - m) ** 2, 0) / nd.length);
    let v = rdp(p.concat([p[0]]), diag * .09); v = v.slice(0, -1);
    if (v.length >= 3 && v.length <= 5) { /* merge near-duplicate vertices */ const u = []; v.forEach(q => { if (!u.length || dist(u[u.length - 1], q) > diag * .12) u.push(q); }); if (u.length > 3 && dist(u[0], u[u.length - 1]) < diag * .12) u.pop(); v = u; }
    if (sd / m < .13 && v.length > 4 || (sd / m < .1)) return { t: 'ellipse', x: b.x, y: b.y, w: b.w, h: b.h, col: it.col, size: it.size };
    if (v.length === 3) return { t: 'poly', v, col: it.col, size: it.size, c: [cx, cy] };
    if (v.length === 4) { const ax = v.every((q, i) => { const r = v[(i + 1) % 4]; return Math.abs(q[0] - r[0]) < diag * .15 || Math.abs(q[1] - r[1]) < diag * .15; }); return ax ? { t: 'rect', x: b.x, y: b.y, w: b.w, h: b.h, col: it.col, size: it.size } : { t: 'poly', v, col: it.col, size: it.size, c: [cx, cy] }; }
    if (sd / m < .2) return { t: 'ellipse', x: b.x, y: b.y, w: b.w, h: b.h, col: it.col, size: it.size };
    return it;
  }
  function detectFace() {
    for (const e of st.items.filter(i => i.t === 'ellipse' && i.w > 60 && i.h > 60)) {
      const inside = st.items.filter(i => i !== e && i.tool !== 'eraser' && (i.t === 'free' || i.t === 'line' || i.t === 'ellipse')).map(i => ({ i, b: i.t === 'free' ? bbox(i.p) : i.t === 'line' ? bbox([i.a, i.b]) : i })).filter(o => o.b.x > e.x && o.b.y > e.y && o.b.x + o.b.w < e.x + e.w && o.b.y + o.b.h < e.y + e.h);
      const eyes = inside.filter(o => o.b.y + o.b.h / 2 < e.y + e.h * .5 && o.b.w < e.w * .3 && o.b.h < e.h * .3), mouth = inside.filter(o => o.b.y + o.b.h / 2 > e.y + e.h * .5 && o.b.w > e.w * .22);
      if (eyes.length >= 2 && mouth.length >= 1) { const used = new Set(eyes.slice(0, 2).concat(mouth.slice(0, 1)).map(o => o.i)); st.items = st.items.filter(i => !used.has(i)); e.t = 'face'; pop(e, 'chime'); T.toast('✦ ظهر وجه!'); return; }
    }
  }
  function pop(it, snd) { T.sfx(snd || 'pop'); if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return redraw(); const t0 = performance.now(); anim = { it, k: .6 }; const step = t => { const k = Math.min(1, (t - t0) / 380); anim.k = .6 + .4 * (1 - Math.pow(1 - k, 3)) + Math.sin(k * Math.PI) * .08; redraw(); if (k < 1) requestAnimationFrame(step); else { anim = null; redraw(); } }; requestAnimationFrame(step); }
  /* ---------- input ---------- */
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); $('#ahint').classList.add('off'); st.cur = { t: 'free', tool: st.tool, col: st.col, size: st.tool === 'eraser' ? st.size * 2.5 : st.size, p: [pos(e)] }; redraw(); });
  cv.addEventListener('pointermove', e => { if (!st.cur) return; const q = pos(e), l = st.cur.p[st.cur.p.length - 1]; if (dist(q, l) > 1.5) { st.cur.p.push(q); redraw(); } });
  const end = () => { if (!st.cur) return; let it = st.cur; st.cur = null; const smart = $('#asmart').checked && it.tool !== 'eraser';
    const r = smart ? recognise(it) : it; st.items.push(r); if (r !== it) pop(r); else redraw(); if (smart) detectFace(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.style.touchAction = 'none';
  /* ---------- tools ---------- */
  $$('[data-tool]').forEach(b => b.onclick = () => { st.tool = b.dataset.tool; $$('[data-tool]').forEach(x => x.className = 'btn sm ' + (x === b ? 'p' : 'ghost')); });
  $$('[data-col]').forEach(b => b.onclick = () => { st.col = b.dataset.col; $$('.sw').forEach(x => x.classList.toggle('on', x === b)); if (st.tool === 'eraser') $('[data-tool=pen]').click(); });
  $('#acol').oninput = e => { st.col = e.target.value; $$('.sw').forEach(x => x.classList.remove('on')); e.target.parentElement.classList.add('on'); };
  $('#asize').oninput = e => { st.size = +e.target.value; $('#asz').textContent = st.size; };
  $$('[data-bg]').forEach(b => b.onclick = () => { st.bg = b.dataset.bg; $$('[data-bg]').forEach(x => x.className = 'btn sm ' + (x === b ? 'p' : 'ghost')); redraw(); });
  $('#aundo').onclick = () => { st.items.pop(); redraw(); };
  $('#aclear').onclick = () => { st.items = []; $('#arefl').innerHTML = ''; redraw(); };
  $('#anext').onclick = () => { st.pi = (st.pi + 1) % PROMPTS.length; $('#aptxt').textContent = PROMPTS[st.pi]; T.sfx('soft'); };
  $('#asave').onclick = () => cv.toBlob(async blob => { const name = 'tabti-art-' + new Date().toISOString().slice(0, 10) + '.png';
    if (T.dl) { try { await T.dl.save({ filename: name, data: blob }); return T.toast('تم الحفظ ✓'); } catch (e) { } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { T.modal(`<p>اضغط مطوّلاً على الصورة لحفظها:</p><img src="${URL.createObjectURL(blob)}" style="width:100%;border-radius:12px" alt="رسمتي">`); } }, 'image/png');
  /* ---------- reflective reading (descriptive, never diagnostic) ---------- */
  const fam = c => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx < 70) return 'dark'; if (mx - mn < 25) return 'neutral'; if (r >= g && r >= b) return 'warm'; if (g > b && r > 150) return 'warm'; return 'cool'; };
  $('#aread').onclick = () => {
    const ink = st.items.filter(i => i.tool !== 'eraser'); if (!ink.length) return T.toast('ارسم شيئاً أولاً');
    const cols = [...new Set(ink.map(i => i.col))], fams = ink.reduce((a, i) => (a[fam(i.col)] = (a[fam(i.col)] || 0) + 1, a), {});
    const boxes = ink.map(i => i.t === 'free' ? bbox(i.p) : i.t === 'line' ? bbox([i.a, i.b]) : i.t === 'poly' ? bbox(i.v) : i);
    const U = boxes.reduce((a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), x2: Math.max(a.x2, b.x + b.w), y2: Math.max(a.y2, b.y + b.h) }), { x: 1e9, y: 1e9, x2: -1e9, y2: -1e9 });
    const cover = Math.round(Math.min(1, (U.x2 - U.x) * (U.y2 - U.y) / (W * H)) * 100), cy = ((U.y + U.y2) / 2) / H, cx = ((U.x + U.x2) / 2) / W;
    const shapes = ink.filter(i => i.t !== 'free').map(i => ({ ellipse: 'دائرة', rect: 'مستطيل', poly: i.v && i.v.length === 3 ? 'مثلث' : 'مضلّع', line: 'خط', face: 'وجه' })[i.t]);
    const famTxt = { warm: 'دافئة', cool: 'باردة', dark: 'داكنة', neutral: 'محايدة' }, domF = Object.entries(fams).sort((a, b) => b[1] - a[1])[0][0];
    const place = (cy < .4 ? 'في الجزء العلوي' : cy > .6 ? 'في الجزء السفلي' : 'في الوسط') + (cx < .38 ? '، يميل إلى اليسار' : cx > .62 ? '، يميل إلى اليمين' : '');
    const obs = [`استعملت ${cols.length} ${cols.length > 2 ? 'ألوان' : cols.length === 2 ? 'لونين' : 'لوناً واحداً'}، أغلبها ${famTxt[domF]}.`, `تشغل الرسمة نحو ${cover}% من المساحة، وتتركّز ${place}.`, `فيها ${ink.length} عنصراً${shapes.length ? '، منها: ' + [...new Set(shapes)].join('، ') : ''}.`];
    $('#arefl').innerHTML = `<div class="result rv in"><span class="kicker">قراءة تأمّلية لرسمتك</span><h3>ماذا نلاحظ؟ (وصف، لا تفسير)</h3><div class="tags">${cols.map(c => `<span class="tag" style="background:${c};color:${fam(c) === 'dark' || fam(c) === 'cool' ? '#fff' : '#13263A'}">${c}</span>`).join('')}</div><ul class="dsm">${obs.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
      <h3>أسئلة لتكتشف معناك أنت</h3><ol class="steps"><li>لو أعطيت رسمتك عنواناً، ماذا سيكون؟</li><li>ما الجزء الذي يجذب نظرك أكثر؟ ولماذا؟</li><li>ما الشعور الذي يرافقك وأنت تنظر إليها الآن؟</li><li>لو استطاعت الرسمة أن تتكلّم، ماذا ستقول لك؟</li><li>هل تودّ أن تضيف أو تغيّر شيئاً؟ ماذا يعني هذا التغيير لك؟</li></ol>
      <label class="f" for="ajr">دفتري (يبقى على جهازك)</label><textarea class="in" id="ajr" rows="3" placeholder="عنوان الرسمة، ما شعرت به، ما اكتشفته…">${esc(T.store.get('art_journal') || '')}</textarea>
      <p class="small muted">هذه قراءة وصفية وليست تحليلاً نفسياً ولا تشخيصاً؛ ألوان الرسم وأشكاله لا تُفسَّر بقواعد ثابتة. يمكنك مناقشة رسمتك في جلسة.</p>
      <div class="row">${T.readBtn ? T.readBtn('#arefl .dsm') : ''}<a class="btn o sm" href="#services">ناقش رسمتك في جلسة</a></div></div>`;
    $('#ajr').addEventListener('input', e => T.store.set('art_journal', e.target.value)); T.sfx('chime'); $('#arefl').scrollIntoView({ behavior: 'smooth' });
  };
  fit();
};

/* surface the page */
const ot = V.tools; V.tools = () => ot().replace('</div></section>', `<a class="card rv" href="#art">${icBox('bulb', 'purple')}<h3>العلاج بالفن</h3><p class="small muted">ارسم وخربش مع أشكال ذكية</p></a></div></section>`);
['for-clients', 'for-public', 'for-students'].forEach(id => { const p = T.S.personas.find(x => x.id === id); if (p) p.links.push(['art', 'العلاج بالفن: ارسم واكتشف']); });
}
