/* EMDR page: explanation + bilateral stimulation simulator (visual + stereo audio), speed, direction, colours, set timer, SUDs pre/post */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const REF = [
  'Shapiro, F. (2018). Eye movement desensitization and reprocessing (EMDR) therapy: Basic principles, protocols, and procedures (3rd ed.). Guilford Press.',
  'World Health Organization. (2013). Guidelines for the management of conditions specifically related to stress. WHO.',
  'Cuijpers, P., Veen, S. C. v., Sijbrandij, M., Yoder, W., & Cristea, I. A. (2020). Eye movement desensitization and reprocessing for mental health problems: A systematic review and meta-analysis. Cognitive Behaviour Therapy, 49(3), 165–180.',
  'van den Hout, M. A., & Engelhard, I. M. (2012). How does EMDR work? Journal of Experimental Psychopathology, 3(5), 724–738.'
];
const PH = ['أخذ التاريخ والتخطيط', 'التحضير والاستقرار (المكان الآمن)', 'التقييم: الصورة، الفكرة السلبية والإيجابية، SUDs وVOC', 'إزالة التحسّس بالتنبيه الثنائي', 'ترسيخ الفكرة الإيجابية', 'فحص الجسد', 'الإغلاق', 'إعادة التقييم في الجلسة التالية'];
const DIR = [['h', 'أفقي ↔'], ['v', 'عمودي ↕'], ['d1', 'قطري ⤢'], ['d2', 'قطري ⤡'], ['inf', 'لانهاية ∞']];
const BG = [['#F0F7FF', 'سماوي'], ['#FFFFFF', 'أبيض'], ['#EEF7E9', 'أخضر هادئ'], ['#1E2A38', 'داكن']];
const BALL = ['#1B5E91', '#F39200', '#5B9E38', '#6D2077', '#D64545'];

V.emdr = () => T.head('EMDR: إعادة المعالجة والتنبيه الثنائي', '<a href="#cbt">المدارس العلاجية</a> / EMDR', 'علاج معتمد للصدمة توصي به منظمة الصحة العالمية، وأداة تنبيه ثنائي بصري وسمعي تعمل داخل المنصة.') + `
<section class="band" style="padding-top:18px"><div class="wrap">
  <div class="grid two" style="align-items:start">
    <div><span class="kicker">ما هو EMDR؟</span><h2 style="margin-top:4px">الذكرى تبقى… لكن شحنتها تهدأ</h2>
      <p>EMDR (إزالة التحسّس وإعادة المعالجة بحركات العين) علاج منظّم طوّرته فرانسين شابيرو. يركّز المسترشد على ذكرى مؤلمة بينما يتابع تنبيهاً ثنائياً (حركة العين، أصوات متناوبة، أو نقرات)، فتُعاد معالجة الذكرى حتى تفقد شدّتها الانفعالية ويتعزّز معتقد إيجابي عن الذات.</p>
      <p class="small">من التفسيرات المدروسة فرضية «الذاكرة العاملة»: الانتباه المزدوج يخفّف وضوح الذكرى وانفعاليتها أثناء استرجاعها (van den Hout & Engelhard, 2012).</p>
      <div class="tags">${['كرب ما بعد الصدمة', 'ذكريات مؤلمة', 'الرهاب بعد حادث', 'جروح الطفولة (ضمن خطة)'].map((t, i) => `<span class="tag c c-${['blue', 'orange', 'green', 'purple'][i]}">${t}</span>`).join('')}</div></div>
    <div class="card"><h3>المراحل الثماني للبروتوكول</h3><ol class="emph">${PH.map((p, i) => `<li style="--n:${i}">${p}</li>`).join('')}</ol></div></div>
  <div class="safety" style="margin-top:16px"><h3>${ic('shield')} تنبيه مهني مهم</h3><p style="margin:0">معالجة الذكريات الصادمة بـ EMDR تتمّ فقط مع أخصائي مكوَّن في EMDR وبعد مرحلة تحضير واستقرار. استعمل الأداة وحدك للتهدئة و«المكان الآمن» فقط، لا لاستحضار ذكريات صادمة. إذا شعرت بضيق شديد أوقف التمرين فوراً. ${esc(S.emergency)}</p></div>
</div></section>
<section class="band sky" id="emsim"><div class="wrap"><span class="kicker">أداة التنبيه الثنائي</span><h2>المحاكي البصري والسمعي</h2>
  <div class="emwrap">
    <div class="emstage" id="emst"><canvas id="emcv" aria-label="نقطة تتحرّك بين الجانبين"></canvas><div class="emhud"><span id="emset">المجموعة 0</span><span id="empass">0 / 24</span><span id="emtime">00:00</span></div><button class="emfs" id="emfs" type="button" aria-label="ملء الشاشة">⛶</button></div>
    <div class="card emctl">
      <label>شدّة الانزعاج قبل (SUDs 0–10): <b id="esp">5</b><input id="esuds1" type="range" min="0" max="10" value="5"></label>
      <label>السرعة: <b id="emspv">1.0</b> ذهاب/إياب في الثانية<input id="emsp" type="range" min="0.4" max="2.2" step="0.1" value="1"></label>
      <label>عدد الحركات في المجموعة: <b id="emnv">24</b><input id="emn" type="range" min="10" max="60" step="2" value="24"></label>
      <div><span class="small">الاتجاه</span><div class="emseg" id="emdir">${DIR.map((d, i) => `<button type="button" data-d="${d[0]}" class="${i ? '' : 'on'}">${d[1]}</button>`).join('')}</div></div>
      <div><span class="small">لون النقطة</span><div class="emsw" id="emball">${BALL.map((c, i) => `<button type="button" data-c="${c}" style="background:${c}" class="${i ? '' : 'on'}" aria-label="${c}"></button>`).join('')}</div></div>
      <div><span class="small">الخلفية</span><div class="emseg" id="embg">${BG.map((b, i) => `<button type="button" data-b="${b[0]}" class="${i ? '' : 'on'}">${b[1]}</button>`).join('')}</div></div>
      <div class="emseg" id="emsnd"><button type="button" data-s="1" class="on">🔊 صوت متناوب يمين/يسار</button><button type="button" data-s="0">🔇 بلا صوت</button></div>
      <p class="small muted" style="margin:0">استعمل سمّاعات الأذن ليصل الصوت إلى كل أذن بالتناوب.</p>
      <div class="row"><button class="btn o" id="emgo" type="button">▶ ابدأ المجموعة</button><button class="btn ghost" id="emstop" type="button">■ إيقاف</button></div>
      <label>شدّة الانزعاج بعد (SUDs 0–10): <b id="esq">5</b><input id="esuds2" type="range" min="0" max="10" value="5"></label>
      <div class="row"><button class="btn p sm" id="emsave" type="button">${ic('check')} سجّل الجلسة</button><button class="btn ghost sm" id="emprint" type="button">${ic('print')} طباعة</button></div>
      <div id="emlog"></div>
    </div></div>
</div></section>
<section class="band"><div class="wrap"><h2>الفعالية والمراجع</h2><ul class="dsm"><li>توصي منظمة الصحة العالمية بـ EMDR والعلاج المعرفي السلوكي المركّز على الصدمة لعلاج كرب ما بعد الصدمة لدى البالغين والأطفال (WHO, 2013).</li><li>تحليل بعدي يؤكّد فعاليته في كرب ما بعد الصدمة، مع الحاجة إلى دراسات أعلى جودة في الاضطرابات الأخرى (Cuijpers et al., 2020).</li></ul>
  <div class="practitioner card"><b>${esc(B.person)}</b> — ${esc(B.title)}<p class="small" style="margin:6px 0">أمارس EMDR ضمن خطة علاجية متكاملة مع TCC. الجلسات أونلاين حالياً، والحضوري بعد عيد الفطر (بعد رمضان).</p><a class="btn o sm" href="#services">${ic('chat')} احجز جلسة</a></div>
  ${REF.map(r => `<p class="cite">${esc(r)}</p>`).join('')}</div></section>`;

let st = null;
after.emdr = () => {
  const cv = $('#emcv'), ctx = cv.getContext('2d'), box = $('#emst');
  st = { run: false, dir: 'h', ball: BALL[0], bg: BG[0][0], snd: true, sp: 1, n: 24, pass: 0, set: 0, t0: 0, elapsed: 0, raf: 0, lastSide: 0 };
  let ac = null;
  const beep = side => { if (!st.snd) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; o.frequency.value = 520; o.type = 'sine'; g.gain.setValueAtTime(0.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.18); o.connect(g); if (p) { p.pan.value = side; g.connect(p).connect(ac.destination); } else g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.2); } catch (e) { } };
  const size = () => { const r = box.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const pos = (ph, w, h) => { const m = 30, x = Math.cos(ph) , A = (w - 2 * m) / 2, Bh = (h - 2 * m) / 2, cx = w / 2, cy = h / 2;
    /* ph: phase; cos gives -1..1 smooth back-and-forth */
    switch (st.dir) { case 'v': return [cx, cy + x * Bh]; case 'd1': return [cx + x * A, cy - x * Bh]; case 'd2': return [cx + x * A, cy + x * Bh]; case 'inf': return [cx + Math.sin(ph) * A, cy + Math.sin(2 * ph) * Bh * .6]; default: return [cx + x * A, cy]; } };
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const draw = now => {
    const r = box.getBoundingClientRect(), w = r.width, h = r.height;
    const el = st.run ? (now - st.t0) / 1000 : 0;
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, w, h);
    const [x, y] = pos(Math.PI + el * Math.PI * 2 * st.sp, w, h);
    const g = ctx.createRadialGradient(x - 5, y - 5, 2, x, y, 22); g.addColorStop(0, '#fff'); g.addColorStop(.35, st.ball); g.addColorStop(1, st.ball);
    ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.fillStyle = g; ctx.shadowColor = st.ball; ctx.shadowBlur = 18; ctx.fill(); ctx.shadowBlur = 0;
    if (st.run) {
      const half = Math.floor(el * st.sp * 2); /* each half-cycle = one sweep */
      if (half !== st.lastSide) { st.lastSide = half; st.pass = half; beep(half % 2 ? 1 : -1); $('#empass').textContent = Math.min(st.pass, st.n) + ' / ' + st.n; }
      $('#emtime').textContent = fmt(st.elapsed + el);
      if (st.pass >= st.n) { st.run = false; st.elapsed += el; T.sfx && T.sfx('chime'); $('#emgo').textContent = '▶ مجموعة جديدة'; T.toast('انتهت المجموعة: خذ نفساً، ولاحظ ما يأتي'); }
    }
    st.raf = requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', size);
  st.raf = requestAnimationFrame(draw);
  $('#emgo').onclick = () => { if (st.run) return; st.set++; st.pass = 0; st.lastSide = 0; st.t0 = performance.now(); st.run = true; $('#emset').textContent = 'المجموعة ' + st.set; $('#emgo').textContent = '… جارية'; };
  $('#emstop').onclick = () => { if (st.run) { st.elapsed += (performance.now() - st.t0) / 1000; st.run = false; } $('#emgo').textContent = '▶ ابدأ المجموعة'; };
  const seg = (id, key, attr, cast = v => v) => $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; $$(id + ' button').forEach(x => x.classList.toggle('on', x === b)); st[key] = cast(b.dataset[attr]); T.sfx && T.sfx('tick'); };
  seg('#emdir', 'dir', 'd'); seg('#emball', 'ball', 'c'); seg('#embg', 'bg', 'b'); seg('#emsnd', 'snd', 's', v => v === '1');
  $('#emsp').oninput = e => { st.sp = +e.target.value; $('#emspv').textContent = st.sp.toFixed(1); if (st.run) { /* keep continuity */ const el = (performance.now() - st.t0) / 1000; st.elapsed += el; st.t0 = performance.now(); st.lastSide = 0; st.n = Math.max(st.n - st.pass, 2); st.pass = 0; } };
  $('#emn').oninput = e => { st.n = +e.target.value; $('#emnv').textContent = st.n; $('#empass').textContent = '0 / ' + st.n; };
  $('#esuds1').oninput = e => { $('#esp').textContent = e.target.value; }; $('#esuds2').oninput = e => { $('#esq').textContent = e.target.value; };
  $('#emfs').onclick = () => { try { box.requestFullscreen ? box.requestFullscreen() : box.webkitRequestFullscreen(); } catch (e) { } };
  const log = () => { const L = T.store.get('emdr_log') || []; $('#emlog').innerHTML = L.length ? `<div class="table-wrap"><table class="tbl"><tr><th>التاريخ</th><th>المجموعات</th><th>SUDs قبل</th><th>بعد</th></tr>${L.slice(-6).reverse().map(l => `<tr><td>${new Date(l.at).toLocaleDateString('ar-DZ')}</td><td>${l.sets}</td><td>${l.pre}</td><td>${l.post}</td></tr>`).join('')}</table></div>` : ''; };
  const rec = () => ({ sets: st.set, minutes: Math.round(st.elapsed / 6) / 10, pre: +$('#esuds1').value, post: +$('#esuds2').value, dir: st.dir, speed: st.sp, at: new Date().toISOString() });
  $('#emsave').onclick = () => { const r = rec(); const L = T.store.get('emdr_log') || []; L.push(r); T.store.set('emdr_log', L.slice(-30)); T.hook('exercises', Object.assign({ kind: 'bilateral-stimulation' }, r)); T.toast('سُجّلت الجلسة ✓'); log(); };
  $('#emprint').onclick = () => { const r = rec(); T.printDoc('سجل جلسة التنبيه الثنائي', T.sheetHead('سجل جلسة التنبيه الثنائي (EMDR)', 'للاستعمال مع الأخصائي') + `<table><tr><th>التاريخ</th><td>${new Date().toLocaleDateString('ar-DZ')}</td></tr><tr><th>عدد المجموعات</th><td>${r.sets}</td></tr><tr><th>المدة (دقائق)</th><td>${r.minutes}</td></tr><tr><th>SUDs قبل</th><td>${r.pre}/10</td></tr><tr><th>SUDs بعد</th><td>${r.post}/10</td></tr><tr><th>الاتجاه / السرعة</th><td>${esc(r.dir)} · ${r.speed}</td></tr><tr><th>ملاحظات</th><td><div class="ln"></div><div class="ln"></div></td></tr></table>`, 'emdr-session'); };
  log();
  addEventListener('hashchange', () => { cancelAnimationFrame(st.raf); st.run = false; removeEventListener('resize', size); try { ac && ac.close(); } catch (e) { } }, { once: true });
};
})();
