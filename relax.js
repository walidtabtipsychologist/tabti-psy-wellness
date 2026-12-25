/* Tabti Psy Wellness — مساحة الاسترخاء: PMR, breathing, guided imagery, autogenic training, self-biofeedback (tension + tapped pulse), before/after log */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store, head = T.head;
const say = t => T.voice && T.voice.speak ? T.voice.speak(t, .85) : Promise.resolve(false);
const stopAll = () => { timers.forEach(clearTimeout); timers = []; T.voice && T.voice.stop && T.voice.stop(); run = null; T.relaxTech && T.relaxTech.wake(false); };
let timers = [], run = null, pre = null;
const wait = ms => new Promise(r => timers.push(setTimeout(r, ms)));

/* ---------- content ---------- */
const PMR = [['hands', 'اليدان', 'اقبض يديك بقوة كأنك تعصر ليمونة'], ['arms', 'الذراعان', 'اثنِ مرفقيك وشُدّ عضلات الذراعين'], ['shoulders', 'الكتفان', 'ارفع كتفيك نحو أذنيك'], ['face', 'الوجه', 'اضغط عينيك وشفتيك برفق'], ['neck', 'الرقبة', 'اضغط ذقنك نحو صدرك قليلاً'], ['chest', 'الصدر والظهر', 'خذ نفساً وشدّ كتفيك إلى الخلف'], ['belly', 'البطن', 'شدّ عضلات بطنك كأنك تستعد لدفعة خفيفة'], ['legs', 'الساقان والقدمان', 'مدّ ساقيك واسحب أصابع قدميك نحوك']];
const IMG = {
  sea: ['أغمض عينيك أو اخفض نظرك بهدوء.', 'تخيّل أنك تمشي على شاطئ هادئ عند الغروب.', 'الرمل دافئ تحت قدميك… لاحظ ملمسه.', 'استمع لصوت الموج: يقترب… ويبتعد… مع أنفاسك.', 'نسيم خفيف ولطيف يلامس وجهك.', 'لاحظ ألوان السماء: برتقالي، وردي، وأزرق هادئ.', 'اجلس في مكان مريح على الشاطئ. هنا أنت آمن.', 'اختر كلمة صغيرة لهذا المكان… لتعود إليه متى شئت.', 'خذ نفساً عميقاً… وحين تستعد، افتح عينيك ببطء.'],
  forest: ['أغمض عينيك أو اخفض نظرك بهدوء.', 'تخيّل طريقاً صغيراً في غابة خضراء بعد المطر.', 'رائحة التراب والأوراق المبلّلة تملأ أنفاسك.', 'أشعة الشمس تتسلّل بين الأغصان بلطف.', 'صوت عصفور بعيد… وماء جدول صغير.', 'مع كل خطوة، تترك شيئاً من ثقلك على الطريق.', 'تصل إلى شجرة كبيرة. تستند إليها… وتشعر بثباتها.', 'اختر كلمة صغيرة لهذا المكان… لتعود إليه متى شئت.', 'خذ نفساً عميقاً… وحين تستعد، افتح عينيك ببطء.']
};
const AUTO = [['الثقل', 'ذراعي اليمنى ثقيلة… ذراعاي ثقيلتان', 'heavy'], ['الدفء', 'ذراعاي دافئتان… ساقاي دافئتان', 'warm'], ['القلب', 'قلبي ينبض بهدوء وانتظام', 'heart'], ['التنفّس', 'تنفّسي هادئ… أنفاسي تتنفّسني', 'breath'], ['البطن', 'بطني دافئ ومرتاح', 'belly'], ['الجبين', 'جبيني منتعش وبارد قليلاً', 'head']];
const TECH = [
  ['pmr', 'الاسترخاء العضلي التدريجي', 'Progressive Muscle Relaxation', 'شدّ مجموعة عضلية 5 ثوانٍ، ثم إرخاؤها 10 ثوانٍ، لتتعلّم الفرق بين التوتّر والارتخاء.', '#1B5E91'],
  ['breath', 'تمارين التنفّس', 'Breathing Exercises', 'زفير أطول من الشهيق يرسل للجسد إشارة أمان ويخفّض الاستثارة تدريجياً.', '#5B9E38'],
  ['imagery', 'التخيّل الموجَّه', 'Guided Imagery', 'صور ذهنية هادئة بكل الحواس: ما تراه، تسمعه، تشمّه، تلمسه.', '#6D2077'],
  ['auto', 'التدريب الذاتي', 'Autogenic Training', 'جمل قصيرة تكرّرها بهدوء حول الثقل والدفء والانتظام، فيتبعها الجسد شيئاً فشيئاً.', '#F39200'],
  ['bio', 'المراقبة الذاتية (تغذية راجعة مبسّطة)', 'Biofeedback-inspired', 'تقيس نبضك وتوتّرك قبل وبعد، فترى بعينيك كيف يستجيب جسدك.', '#1F2F5C']
];

/* ---------- body svg for PMR ---------- */
const BODY = `<svg class="rbody" viewBox="0 0 200 330" aria-hidden="true"><g fill="#E9F1F8" stroke="#1F2F5C" stroke-width="2.4" stroke-linejoin="round">
  <circle data-m="face" cx="100" cy="42" r="28"/><path data-m="neck" d="M90 68h20v14H90z"/><path data-m="shoulders" d="M58 84q42-12 84 0l6 18H52z"/><path data-m="chest" d="M56 102h88l-4 56H60z"/><path data-m="belly" d="M60 158h80l-4 46H64z"/>
  <path data-m="arms" d="M52 102l-20 70 14 4 18-62zM148 102l20 70-14 4-18-62z"/><g data-m="hands"><circle cx="38" cy="186" r="11"/><circle cx="162" cy="186" r="11"/></g>
  <path data-m="legs" d="M66 204h32l-4 96H76zM102 204h32l-10 96h-18z"/></g></svg>`;


/* ---------- interactive motion hero: alarm ⇄ calm ---------- */
const HERO = `<section class="rhero" id="rhero"><canvas id="rhc" aria-hidden="true"></canvas><div class="wrap rhw">
  <div class="rhtxt"><span class="kicker">مساحة الاسترخاء</span><h1 style="margin:6px 0">جسدك في حالة <span id="rhs">تأهّب</span>… حرّك المؤشّر وشاهده يهدأ</h1>
    <p>هذا ما يحدث في الداخل: النبض، والتنفّس، وعضلات الكتفين. الاسترخاء يعلّمك تحريك هذا المؤشّر بنفسك.</p>
    <label class="f" for="rhr" style="color:inherit">مستوى الاستثارة: <b id="rhv">8</b>/10</label><input type="range" id="rhr" min="0" max="10" value="8" class="rrange big">
    <div class="row"><button type="button" class="btn p" id="rhcalm">${ic('wind')} اهدأ معي (30 ثانية)</button><a class="btn ghost" href="#rcheck" data-sec="rcheck">ابدأ تمريناً ←</a></div></div>
  <div class="rhfig"><svg viewBox="0 0 260 300" aria-hidden="true"><defs><radialGradient id="rhg"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <circle cx="130" cy="150" r="120" fill="url(#rhg)" opacity=".5" id="rhaura"/>
    <path id="rhbody" d="M70 280Q72 190 130 186Q188 190 190 280Z" fill="#fff" stroke="#1F2F5C" stroke-width="3"/>
    <path id="rhsh" d="M66 214Q130 170 194 214" fill="none" stroke="#1F2F5C" stroke-width="5" stroke-linecap="round"/>
    <circle cx="130" cy="118" r="44" fill="#FFE8D6" stroke="#1F2F5C" stroke-width="3"/>
    <path id="rhbrL" d="M104 104l16 4" stroke="#1F2F5C" stroke-width="3" stroke-linecap="round"/><path id="rhbrR" d="M156 104l-16 4" stroke="#1F2F5C" stroke-width="3" stroke-linecap="round"/>
    <path id="rheL" d="M106 118q8 0 14 0" stroke="#1F2F5C" stroke-width="3" fill="none" stroke-linecap="round"/><path id="rheR" d="M140 118q8 0 14 0" stroke="#1F2F5C" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path id="rhm" d="M116 140q14 -6 28 0" stroke="#1F2F5C" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g id="rhh" transform="translate(130 232)"><path d="M0 12C-22 -4 -14 -20 0 -10C14 -20 22 -4 0 12Z" fill="#E2574C"/></g></svg>
    <div class="rhstats"><span>💓 <b id="rhbpm">110</b> نبضة/د</span><span>🌬️ <b id="rhbr">22</b> نفَس/د</span><span>💪 توتّر <b id="rhmt">80</b>%</span></div></div></div></section>`;
function hero() {
  const cv = $('#rhc'), r = $('#rhr'); if (!cv || !r) return; const ctx = cv.getContext('2d'); let lvl = +r.value, tgt = lvl, ph = 0, hb = 0, last = performance.now(), parts = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), s: .3 + Math.random() }));
  const fit = () => { const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = b.width * d; cv.height = b.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); }; fit(); addEventListener('resize', fit, { passive: true });
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  r.oninput = () => { tgt = +r.value; };
  $('#rhcalm').onclick = async () => { const b = $('#rhcalm'); b.disabled = true; const st = performance.now();
    const loop = () => { const e = (performance.now() - st) / 1000; if (e > 30 || !document.body.contains(b)) { b.disabled = false; b.innerHTML = ic('wind') + ' اهدأ معي (30 ثانية)'; return; } const inh = (e % 10) < 4; b.textContent = inh ? 'شهيق… ' + Math.ceil(4 - (e % 10)) : 'زفير… ' + Math.ceil(10 - (e % 10)); tgt = Math.max(1, 8 - e / 4); r.value = Math.round(tgt); requestAnimationFrame(loop); }; loop(); voiceOn2() && say('شهيق من الأنف أربعة… وزفير طويل من الفم ستة'); };
  const step = now => { if (!document.body.contains(cv)) return; const dt = Math.min(.05, (now - last) / 1000); last = now; lvl += (tgt - lvl) * Math.min(1, dt * 2.2); const t = lvl / 10;
    const bpm = Math.round(62 + t * 58), brpm = Math.round(7 + t * 15); ph += dt * brpm / 60 * Math.PI * 2; hb += dt * bpm / 60;
    $('#rhv').textContent = Math.round(lvl); $('#rhbpm').textContent = bpm; $('#rhbr').textContent = brpm; $('#rhmt').textContent = Math.round(t * 100); $('#rhs').textContent = t > .66 ? 'تأهّب' : t > .33 ? 'توتّر خفيف' : 'هدوء';
    const W = cv.width / Math.min(2, devicePixelRatio || 1), H = cv.height / Math.min(2, devicePixelRatio || 1), c1 = mix([214, 236, 246], [255, 214, 196], t), c2 = mix([232, 246, 236], [255, 236, 214], t);
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, `rgb(${c1})`); g.addColorStop(1, `rgb(${c2})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); const amp = 10 + (1 - t) * 18 + k * 6, fr = .006 + t * .02, yb = H * (.62 + k * .12); for (let x = 0; x <= W; x += 6) { const j = t > .5 ? (Math.random() - .5) * t * 10 : 0; ctx.lineTo(x, yb + Math.sin(x * fr + ph * (1 + k * .3)) * amp * (k ? .6 : 1) + j); } ctx.strokeStyle = `rgba(${mix([27, 94, 145], [226, 87, 76], t)},${.28 - k * .07})`; ctx.lineWidth = 3 - k * .6; ctx.stroke(); }
    parts.forEach(p => { p.y -= dt * (t > .5 ? .25 : .05) * p.s; p.x += dt * (t > .5 ? (Math.random() - .5) * .8 : Math.sin(ph + p.s) * .01); if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
      ctx.beginPath(); if (t > .5) { ctx.moveTo(p.x * W, p.y * H); ctx.lineTo(p.x * W + 6 * p.s, p.y * H - 8 * p.s); ctx.strokeStyle = `rgba(243,146,0,${.5 * t})`; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.arc(p.x * W, p.y * H, 3 + 4 * p.s, 0, 7); ctx.fillStyle = `rgba(91,158,56,${.18 * (1 - t) + .05})`; ctx.fill(); } });
    const sh = 214 - t * 22 + Math.sin(ph) * 3 * (1 - t); $('#rhsh').setAttribute('d', `M66 ${sh}Q130 ${170 - t * 20} 194 ${sh}`);
    const br = t * 8; $('#rhbrL').setAttribute('d', `M104 ${100 + br}l16 ${4 - br}`); $('#rhbrR').setAttribute('d', `M156 ${100 + br}l-16 ${4 - br}`);
    const ey = t < .3 ? 'q7 5 14 0' : 'q7 0 14 0'; $('#rheL').setAttribute('d', 'M106 118' + ey); $('#rheR').setAttribute('d', 'M140 118' + ey); $('#rhm').setAttribute('d', `M116 140q14 ${(t - .45) * -18} 28 0`);
    const beat = Math.max(0, Math.sin((hb % 1) * Math.PI * 2)) ** 6; $('#rhh').setAttribute('transform', `translate(130 232) scale(${1 + beat * .35})`);
    $('#rhaura').setAttribute('opacity', (.3 + (1 - t) * .5 + Math.sin(ph) * .1 * (1 - t)).toFixed(2)); $('#rhbody').setAttribute('transform', `translate(0 ${Math.sin(ph) * 2.5 * (1 - t * .6)})`);
    requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const voiceOn2 = () => store.get('voiceOn') !== false;

/* ---------- page ---------- */
V.relax = () => HERO + `
<section class="band"><div class="wrap">
  <div class="grid two" style="align-items:center"><div>
    <span class="kicker">مهارة، لا زرّ لإيقاف المشاعر</span><h2 style="margin:6px 0">الاسترخاء ليس هروباً من الضغط… بل طريقة لتنظيم استجابتنا له</h2>
    <p class="muted">الهدف ليس أن تختفي الأفكار أو المشاعر الصعبة، بل أن تتعلّم ملاحظة التوتّر في جسدك، ثم مساعدة جسدك وعقلك على العودة تدريجياً إلى الهدوء. ومع التكرار اليومي تصبح هذه المهارة أسرع وأسهل.</p>
    <ul class="wck"><li>إدارة الضغوط اليومية</li><li>خفض التوتّر والاستثارة الجسدية</li><li>التعامل مع بعض أعراض القلق والهلع</li><li>زيادة الوعي بإشارات الجسد</li><li>دعم مهارات المواجهة داخل خطة علاجية</li></ul></div>
    <div class="card rcheck" id="rcheck"></div></div>
  <div class="rtabs" role="tablist">${TECH.map(([k, t, en, , c], i) => `<button type="button" role="tab" class="rtab${i ? '' : ' on'}" data-rt="${k}" style="--c:${c}"><span class="rti rti-${k}" aria-hidden="true"><i></i><i></i><i></i></span><b>${esc(t)}</b><small dir="ltr">${en}</small></button>`).join('')}</div>
  <div class="card rstage" id="rstage"></div>
  <div class="card" style="margin-top:16px"><h3 style="margin-top:0">${ic('layers')} سجلّ جلساتي</h3><div id="rlog"></div></div>
  <p class="note small" style="margin-top:16px">⚠️ الاسترخاء أداة مساندة، وليس بديلاً عن العلاج النفسي أو الطبي حين توجد مشكلة تحتاج تدخّلاً مختصاً. توقّف إن شعرت بدوار أو ألم، ولا تشدّ عضلة مصابة. إن كانت لديك مشكلة قلبية أو ضغط منخفض أو كنتِ حاملاً، استشر طبيبك قبل الشدّ القوي أو تمرين «القلب» في التدريب الذاتي. أحياناً يشعر بعض الناس بقلق أكبر في البداية حين يركّزون على أجسادهم؛ هذا معروف، ويمكن البدء بجلسات قصيرة مع أخصائيك.</p>
  <div class="row" style="margin-top:10px"><a class="btn ghost sm" href="#breathe">${ic('wind')} التنفّس والتأريض السريع</a><a class="btn ghost sm" href="#anx">${ic('shield')} برنامج الهلع والقلق</a><a class="btn p sm" href="#services">${ic('chat')} تعلّم الاسترخاء مع أخصائي</a></div>
</div></section>`;

/* ---------- before / after self-check (biofeedback-lite) ---------- */
function checkCard(mode) {
  const el = $('#rcheck'); if (!el) return; const b = mode === 'after';
  el.innerHTML = `<span class="kicker">${b ? 'بعد التمرين' : 'قبل أن تبدأ'}</span><h3 style="margin:4px 0">${b ? 'كيف صار جسدك الآن؟' : 'لاحظ جسدك أولاً'}</h3>
    <label class="f" for="rten">التوتّر في جسدي: <b id="rtv">5</b>/10</label><input type="range" id="rten" min="0" max="10" value="${b && pre ? pre.t : 5}" class="rrange">
    <div class="rpulse"><button type="button" class="btn ghost sm" id="rtap">${ic('pulse')} قِس نبضي (اختياري)</button><span id="rbpm" class="small muted">ضع إصبعين على معصمك، واضغط الزرّ مع كل نبضة لمدة 15 ثانية.</span></div>
    <button type="button" class="btn ${b ? 'o' : 'p'} sm" id="rsave">${b ? 'سجّل النتيجة وقارن' : 'سجّلت حالتي، لنبدأ'}</button><div id="rres"></div>`;
  const r = $('#rten'); r.oninput = () => $('#rtv').textContent = r.value; $('#rtv').textContent = r.value;
  let taps = [], bpm = null, t0 = 0, iv = null;
  $('#rtap').onclick = () => { const now = performance.now(); if (!t0) { t0 = now; taps = [now]; $('#rtap').classList.add('beat'); iv = setInterval(() => { const s = 15 - Math.floor((performance.now() - t0) / 1000); $('#rbpm').textContent = s > 0 ? `اضغط مع كل نبضة… ${s} ث` : ''; if (s <= 0) { clearInterval(iv); $('#rtap').classList.remove('beat'); const d = taps.length > 2 ? (taps[taps.length - 1] - taps[0]) / (taps.length - 1) : 0; bpm = d ? Math.round(60000 / d) : null; $('#rbpm').innerHTML = bpm && bpm > 35 && bpm < 200 ? `نبضك تقريباً: <b>${bpm}</b> نبضة/دقيقة` : 'لم نلتقط نبضات كافية، جرّب مرة أخرى.'; if (!(bpm > 35 && bpm < 200)) bpm = null; t0 = 0; } }, 250); }
    else taps.push(now); $('#rtap').animate && $('#rtap').animate([{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 180 }); };
  $('#rsave').onclick = () => { clearInterval(iv); const v = { t: +r.value, bpm };
    if (!b) { pre = v; el.innerHTML = `<span class="kicker">قبل التمرين</span><p>سجّلنا: توتّر <b>${v.t}</b>/10${v.bpm ? ` · نبض <b>${v.bpm}</b>` : ''}. اختر تقنية واحدة وتمرّن، ثم عد هنا.</p><button type="button" class="btn o sm" id="rafter">${ic('check')} أنهيت التمرين: قِس من جديد</button>`; $('#rafter').onclick = () => checkCard('after'); return; }
    const L = store.get('relax_log') || [], cur = ($('.rtab.on') || {}).dataset; L.push({ at: new Date().toISOString(), tech: cur ? cur.rt : '', pre: pre || null, post: v }); store.set('relax_log', L.slice(-30)); T.hook('exercises', { kind: 'relaxation', tech: cur ? cur.rt : '', tensionBefore: pre ? pre.t : null, tensionAfter: v.t });
    const dt = pre ? pre.t - v.t : null, db = pre && pre.bpm && v.bpm ? pre.bpm - v.bpm : null;
    $('#rres').innerHTML = `<p class="small" style="margin-top:8px">${dt != null ? (dt > 0 ? `🌿 انخفض توتّرك ${dt} نقاط.` : dt === 0 ? 'التوتّر بقي كما هو؛ هذا طبيعي في البداية، والتكرار يصنع الفرق.' : 'ارتفع التوتّر قليلاً: أحياناً يحدث هذا حين ننتبه لأجسادنا. جرّب تقنية أخرى أو جلسة أقصر.') : ''}${db ? ` ونبضك ${db > 0 ? 'انخفض' : 'ارتفع'} ${Math.abs(db)} نبضة.` : ''}</p>`;
    pre = null; T.sfx && T.sfx('chime'); log(); setTimeout(() => checkCard('before'), 6000); };
}
function log() {
  const L = (store.get('relax_log') || []).slice(-10), el = $('#rlog'); if (!el) return;
  if (!L.length) { el.innerHTML = '<p class="small muted">سجّل حالتك قبل التمرين وبعده لترى تقدّمك هنا. كل شيء يبقى على جهازك.</p>'; return; }
  const W = 560, H = 150, bw = W / L.length;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H + 30}" class="rchart" role="img" aria-label="التوتّر قبل وبعد"><line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="#C9D6E3"/>${L.map((x, i) => { const a = x.pre ? x.pre.t : null, b = x.post.t, X = i * bw + bw / 2; return `${a != null ? `<rect x="${X - 14}" y="${H - a * 13}" width="12" height="${a * 13}" rx="3" fill="#F9C98B"/>` : ''}<rect x="${X + 2}" y="${H - b * 13}" width="12" height="${b * 13}" rx="3" fill="#9ED8C9"/><text x="${X}" y="${H + 18}" font-size="10" text-anchor="middle" fill="#5A6B80">${new Date(x.at).getDate()}/${new Date(x.at).getMonth() + 1}</text>`; }).join('')}</svg>
    <p class="small muted"><span style="color:#E07F00">■</span> قبل · <span style="color:#5B9E38">■</span> بعد · آخر ${L.length} جلسات</p>`;
}

/* ---------- technique players ---------- */
const P = {
  pmr: () => `<div class="rgrid"><div class="rvis">${BODY}<div class="rcue" id="rcue">جاهز؟</div></div><div><h3 style="margin-top:0">الاسترخاء العضلي التدريجي (جاكوبسون)</h3><p class="small muted">اجلس مرتاحاً. لكل مجموعة: شُدّ 5 ثوانٍ بقوة متوسّطة (لا ألم)، ثم أرخِ 10 ثوانٍ ولاحظ الفرق. المدّة: حوالي 3 دقائق.</p><ol class="small rlist">${PMR.map(([k, n, d]) => `<li data-pi="${k}"><b>${n}</b>: ${d}</li>`).join('')}</ol>${ctl()}</div></div>`,
  breath: () => `<div class="rgrid"><div class="rvis r3d">${T.RELAX_ORB || '<div class="rball" id="rball"><span id="rbt">ابدأ</span></div>'}</div><div><h3 style="margin-top:0">تنفّس منظّم</h3><p class="small muted">اختر نمطاً. اتبع الدائرة: تكبر مع الشهيق وتصغر مع الزفير. 6 دورات تكفي للبداية.</p>
    <div class="row"><label class="chk"><input type="radio" name="rbp" value="46" checked><span>4 شهيق · 6 زفير (للتهدئة)</span></label><label class="chk"><input type="radio" name="rbp" value="box"><span>المربّع 4-4-4-4 (للتركيز)</span></label></div>${ctl()}</div></div>`,
  imagery: () => `<div class="rgrid"><div class="rvis rimg sea" id="rimg"><div class="rsun"></div><div class="rwave"></div><div class="rwave w2"></div><div class="rtree"></div><p id="rline">مكاني الآمن</p></div><div><h3 style="margin-top:0">التخيّل الموجَّه: مكاني الآمن</h3><p class="small muted">اختر مكاناً، وشغّل الصوت إن أردت. كل جملة تبقى بضع ثوانٍ لتعيشها بحواسك.</p>
    <div class="row"><label class="chk"><input type="radio" name="rim" value="sea" checked><span>الشاطئ</span></label><label class="chk"><input type="radio" name="rim" value="forest"><span>الغابة</span></label></div>${ctl()}</div></div>`,
  auto: () => `<div class="rgrid"><div class="rvis"><div class="rauto" id="rauto"><b id="raf">ابدأ</b><small id="ran"></small></div></div><div><h3 style="margin-top:0">التدريب الذاتي (شولتز)</h3><p class="small muted">ست صيغ كلاسيكية. كرّر كل جملة في داخلك 3 مرات ببطء، دون أن تجبر جسدك على شيء؛ فقط لاحظ.</p><ol class="small rlist">${AUTO.map(([n, s], i) => `<li data-ai="${i}"><b>${n}</b>: «${s}»</li>`).join('')}</ol><p class="small muted">تخطَّ صيغة «القلب» إن كانت لديك مشكلة قلبية أو تجعلك تنتبه لنبضك بقلق.</p>${ctl()}</div></div>`,
  bio: () => `<div class="rgrid"><div class="rvis"><div class="rheart">❤</div></div><div><h3 style="margin-top:0">التغذية الراجعة الحيوية… بنسخة مبسّطة</h3><p class="small">في العيادة تُستعمل أجهزة تقيس النبض وتغيّره (HRV) أو توتّر العضلات أو حرارة الجلد، فتظهر على الشاشة لحظة بلحظة، ويتعلّم الشخص كيف يغيّرها بالتنفّس والاسترخاء.</p>
    <p class="small">هنا نجرّب الفكرة نفسها ببساطة: <b>قِس نبضك وتوتّرك</b> في البطاقة أعلاه قبل تمرين، ثم بعده. الرسم في «سجلّ جلساتي» يريك كيف يستجيب جسدك، ومع الوقت تتعلّم أيّ تقنية تناسبك أكثر.</p>
    <ul class="small wck"><li>القياس باللمس تقريبي، وهدفه الملاحظة لا التشخيص.</li><li>تغيّر بضع نبضات طبيعي؛ المهمّ هو الاتجاه عبر الأيام.</li><li>إن لاحظت نبضاً سريعاً جداً أو غير منتظم وأنت مرتاح، راجع طبيباً.</li></ul>
    <button type="button" class="btn p sm" id="rgochk">${ic('pulse')} اذهب إلى القياس</button></div></div>`
};
const ctl = () => `<div class="row" style="margin-top:10px"><button type="button" class="btn p" id="rgo">▶ ابدأ</button><button type="button" class="btn ghost" id="rstop">■ توقّف</button><label class="chk"><input type="checkbox" id="rvoice" ${store.get('voiceOn') === false ? '' : 'checked'}><span>توجيه صوتي</span></label></div>`;
const voiceOn = () => ($('#rvoice') || {}).checked;
const cue = t => { const c = $('#rcue'); if (c) c.textContent = t; };

async function playPMR(id) {
  for (const [k, n, d] of PMR) { if (run !== id) return;
    $$('.rbody [data-m]').forEach(e => e.classList.toggle('tense', e.dataset.m === k)); $$('[data-pi]').forEach(l => l.classList.toggle('on', l.dataset.pi === k));
    cue('شُدّ: ' + n); voiceOn() && say(n + '. ' + d); T.relaxTech && T.relaxTech.buzz([200]); for (let s = 5; s > 0; s--) { if (run !== id) return; cue(`شُدّ ${n}… ${s}`); await wait(1000); }
    $$('.rbody [data-m]').forEach(e => { if (e.dataset.m === k) { e.classList.remove('tense'); e.classList.add('soft'); } }); voiceOn() && say('أرخِ… ولاحظ الفرق');
    for (let s = 10; s > 0; s--) { if (run !== id) return; cue(`أرخِ ولاحظ… ${s}`); await wait(1000); } }
  cue('انتهت الجولة. لاحظ الهدوء في جسدك 🌿'); voiceOn() && say('انتهت الجولة. لاحظ الهدوء في جسدك'); T.sfx && T.sfx('chime'); done();
}
async function playBreath(id) {
  const box = (document.querySelector('[name=rbp]:checked') || {}).value === 'box', ph = box ? [['شهيق', 4, 1], ['احبس', 4, 1], ['زفير', 4, .55], ['احبس', 4, .55]] : [['شهيق', 4, 1], ['زفير', 6, .55]], b = $('#orb3d .orbs') || $('#rball'), t = $('#orbt') || $('#rbt');
  for (let c = 1; c <= 6; c++) for (const [n, s, sc] of ph) { if (run !== id) return; b.style.transition = `transform ${s}s ease-in-out`; b.style.transform = `scale(${sc})`; voiceOn() && say(n); T.relaxTech && T.relaxTech.buzz(n === 'شهيق' ? [60] : n === 'زفير' ? [30, 80, 30] : [15]);
    for (let x = s; x > 0; x--) { if (run !== id) return; t.innerHTML = `${n}<br><b>${x}</b><small>دورة ${c}/6</small>`; await wait(1000); } }
  t.textContent = 'أحسنت 🌿'; b.style.transform = 'scale(.8)'; T.sfx && T.sfx('chime'); done();
}
async function playImagery(id) {
  const k = (document.querySelector('[name=rim]:checked') || {}).value || 'sea', L = IMG[k], box = $('#rimg'), line = $('#rline'); box.className = 'rvis rimg ' + k + ' go';
  for (const s of L) { if (run !== id) return; line.style.opacity = 0; await wait(500); line.textContent = s; line.style.opacity = 1; if (voiceOn()) await say(s); await wait(voiceOn() ? 4500 : 8000); }
  box.classList.remove('go'); T.sfx && T.sfx('chime'); done();
}
async function playAuto(id) {
  const f = $('#raf'), n = $('#ran'), a = $('#rauto');
  for (let i = 0; i < AUTO.length; i++) { const [nm, s, cls] = AUTO[i]; $$('[data-ai]').forEach(l => l.classList.toggle('on', +l.dataset.ai === i)); a.className = 'rauto ' + cls;
    for (let r = 1; r <= 3; r++) { if (run !== id) return; f.textContent = s; n.textContent = `${nm} · ${r}/3`; if (voiceOn()) await say(s); await wait(voiceOn() ? 3500 : 7000); } }
  f.textContent = 'خذ نفساً عميقاً، حرّك يديك، وافتح عينيك 🌿'; n.textContent = 'العودة'; voiceOn() && say('خذ نفساً عميقاً، حرّك يديك وقدميك، وافتح عينيك'); T.sfx && T.sfx('chime'); done();
}
const done = () => { const c = $('#rcheck'); if (pre && c) { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); checkCard('after'); } run = null; };
function show(k) {
  stopAll(); $$('.rtab').forEach(b => b.classList.toggle('on', b.dataset.rt === k)); const st = $('#rstage'); st.innerHTML = P[k](); st.style.setProperty('--c', (TECH.find(x => x[0] === k) || [])[4]);
  const go = $('#rgo'); if (go) go.onclick = () => { stopAll(); T.relaxTech && T.relaxTech.wake(true); const id = run = Math.random(); ({ pmr: playPMR, breath: playBreath, imagery: playImagery, auto: playAuto })[k](id); };
  const sp = $('#rstop'); if (sp) sp.onclick = () => { stopAll(); cue('توقّفت. يمكنك البدء من جديد متى شئت.'); };
  const g = $('#rgochk'); if (g) g.onclick = () => $('#rcheck').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
after.relax = () => { hero(); checkCard('before'); log(); show('pmr'); $$('.rtab').forEach(b => b.onclick = () => show(b.dataset.rt)); window.addEventListener('hashchange', stopAll, { once: true }); };
T.RELAX = TECH;
}
