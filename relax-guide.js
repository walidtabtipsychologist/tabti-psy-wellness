/* Tabti Psy Wellness — مساحة الاسترخاء (2): CSS-3D breathing orb, Web Audio ambience, haptics, Screen Wake Lock, tilt parallax,
   and a complete theoretical + practical FACILITATOR guide (session plan, scripts, cautions, 4-week plan, evidence) with fullscreen facilitator mode and A4 print */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;

/* ---------- modern web tech helpers ---------- */
let wl = null, actx = null, amb = null;
T.relaxTech = {
  wake: async on => { try { if (on && 'wakeLock' in navigator) wl = await navigator.wakeLock.request('screen'); else if (!on && wl) { await wl.release(); wl = null; } } catch (e) { } },
  buzz: p => { try { navigator.vibrate && store.get('relaxHaptic') !== false && navigator.vibrate(p); } catch (e) { } },
  ambient: on => { try {
    if (!on) { if (amb) { amb.g.gain.setTargetAtTime(0, actx.currentTime, .6); const a = amb; setTimeout(() => { try { a.src.stop(); } catch (e) { } }, 1500); amb = null; } return; }
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (amb) return;
    const n = actx.sampleRate * 4, buf = actx.createBuffer(2, n, actx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let last = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.2; } }
    const src = actx.createBufferSource(); src.buffer = buf; src.loop = true; const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
    const g = actx.createGain(); g.gain.value = 0; const lfo = actx.createOscillator(), lg = actx.createGain(); lfo.frequency.value = .1; lg.gain.value = .05; lfo.connect(lg); lg.connect(g.gain);
    src.connect(lp); lp.connect(g); g.connect(actx.destination); src.start(); lfo.start(); g.gain.setTargetAtTime(.09, actx.currentTime, 1.2); amb = { src, g };
  } catch (e) { T.toast('الصوت المحيطي غير مدعوم في هذا المتصفح'); } }
};

/* 3D orb (pure CSS 3D: 12 rotated rings) */
const ORB = `<div class="orb3d" id="orb3d"><div class="orbs">${Array.from({ length: 12 }, (_, i) => `<i style="transform:rotateY(${i * 15}deg)"></i>`).join('')}${Array.from({ length: 5 }, (_, i) => `<b style="transform:rotateX(90deg) translateZ(${(i - 2) * 34}px) scale(${Math.cos((i - 2) * .55).toFixed(2)})"></b>`).join('')}</div><span id="orbt">ابدأ</span></div>`;

/* ---------- facilitator guide content (original wording; sources numbered → list below) ---------- */
const G = [
  { k: 'theory', t: 'الأساس النظري', i: 'bulb', c: '#1B5E91', body: `
    <h4>1. استجابة الضغط: جهاز إنذار ذكي</h4><p>أمام تهديد حقيقي أو متخيَّل ينشط <b>الجهاز العصبي الودّي</b> ومحور <b>الوطاء–النخامية–الكظر (HPA)</b>: يرتفع النبض والتنفّس، تشتدّ العضلات، ويُفرَز الأدرينالين والكورتيزول. هذا مفيد لفترة قصيرة، لكن تكراره دون عودة إلى الهدوء يرهق الجسد («الحِمل التوافقي») [7].</p>
    <h4>2. «استجابة الاسترخاء»</h4><p>وصف بنسون استجابة معاكسة يمكن تعلّمها: انخفاض النبض والتنفّس والتوتّر العضلي، بتنشيط <b>الجهاز نظير الودّي</b> [6]. تقنيات الاسترخاء طرق مختلفة للوصول إليها.</p>
    <h4>3. كيف تعمل كل تقنية؟</h4><ul class="wck"><li><b>العضلي التدريجي:</b> التباين بين الشدّ والإرخاء يدرّب الانتباه على إشارات التوتّر المبكّرة [1][2].</li><li><b>التنفّس البطيء</b> (حوالي 6 أنفاس/دقيقة) والزفير الأطول: يرفع تقلّب معدّل النبض (HRV) المرتبط بالنشاط المبهمي [9][10].</li><li><b>التخيّل الموجَّه:</b> الدماغ يتفاعل مع الصور الحسية الغنية كأنها تجربة، فتتغيّر الاستجابة الانفعالية [12].</li><li><b>التدريب الذاتي:</b> صيغ لفظية متكرّرة تُحدث «تحوّلاً» نحو الثقل والدفء عبر الانتباه السلبي غير المُجبِر [3][4].</li><li><b>التغذية الراجعة الحيوية:</b> رؤية مؤشّر جسدي لحظياً تُسرّع التعلّم والتحكّم الذاتي [10].</li></ul>
    <h4>4. ماذا تقول الأبحاث؟</h4><p>تحليلات تجميعية تُظهر أثراً متوسّطاً للتدريب على الاسترخاء في خفض القلق [5]، وأثراً جيداً للتدريب الذاتي [4]. «الاسترخاء التطبيقي» لأوست (Öst) طُوّر كمهارة مواجهة للقلق والهلع [8]. الاسترخاء غالباً جزء من خطة TCC، لا علاج منفرد للاضطرابات الشديدة.</p>
    <h4>5. نقطة دقيقة للميسّر</h4><p>عند بعض الأشخاص (خصوصاً مع القلق العالي أو الهلع) قد يرفع التركيزُ على الجسد القلقَ مؤقتاً: «القلق المُستحث بالاسترخاء» [11]. هذا ليس فشلاً؛ نعدّل التقنية ونقصّر المدّة ونسمح بالعينين مفتوحتين.</p>` },
  { k: 'choose', t: 'متى أستعمل أيّ تقنية؟', i: 'compass', c: '#5B9E38', body: `
    <div class="tw"><table class="rtab2"><tr><th>التقنية</th><th>الأنسب لـ</th><th>المدّة</th><th>مستوى الدليل</th><th>انتبه</th></tr>
    <tr><td>العضلي التدريجي</td><td>التوتّر الجسدي، الأرق، الصداع التوتّري</td><td>15–20 د (ثم 5 د)</td><td>قوي</td><td>إصابات، ألم مزمن، الحمل (البطن)</td></tr>
    <tr><td>التنفّس البطيء</td><td>القلق الحاد، الهلع، قبل موقف صعب</td><td>2–5 د</td><td>متوسّط–قوي</td><td>الدوار: لا تبالغ في العمق</td></tr>
    <tr><td>التخيّل الموجَّه</td><td>الضغط، الألم، التحضير للنوم</td><td>8–15 د</td><td>متوسّط</td><td>الصدمات: صور آمنة يختارها الشخص</td></tr>
    <tr><td>التدريب الذاتي</td><td>الضغط المزمن، الأعراض النفسجسدية</td><td>10–15 د يومياً لأسابيع</td><td>متوسّط–قوي</td><td>القلب، الضغط المنخفض، الذهان</td></tr>
    <tr><td>التغذية الراجعة</td><td>من يحتاج «دليلاً» مرئياً، الصداع، القلق</td><td>متغيّرة</td><td>متوسّط</td><td>تتطلّب جهازاً في صيغتها الكاملة</td></tr></table></div>
    <p class="small muted">«مستوى الدليل» تقدير مبسّط للميسّر انطلاقاً من المراجعات المذكورة، وليس تصنيفاً رسمياً.</p>` },
  { k: 'session', t: 'خطة جلسة للميسّر (45 دقيقة)', i: 'layers', c: '#6D2077', body: `
    <ol class="wsteps"><li><b>قبل الجلسة (فحص وتهيئة):</b> اسأل عن مشاكل صحية (قلب، ضغط، إصابات، حمل، صدمات، نوبات هلع، ذهان). مكان هادئ، إضاءة خافتة، كرسي مريح. اشرح أنّ المشاركة اختيارية وأنّ العينين يمكن أن تبقيا مفتوحتين.</li>
    <li><b>استقبال (5 د):</b> تقييم التوتّر من 0 إلى 10، وسؤال: «أين تشعر بالتوتّر في جسدك الآن؟».</li>
    <li><b>تثقيف نفسي (8 د):</b> جهاز الإنذار، استجابة الاسترخاء، «مهارة لا زر».</li>
    <li><b>تمرين موجَّه (15–20 د):</b> تقنية واحدة فقط في كل جلسة، بصوت هادئ وبطيء ولغة دعوة: «إن أردت… لاحظ…».</li>
    <li><b>مراجعة (7 د):</b> تقييم التوتّر من جديد. ماذا لاحظت؟ ما الذي كان سهلاً أو صعباً؟ طبّع أيّ تجربة غير متوقّعة.</li>
    <li><b>واجب منزلي (3 د):</b> مرة إلى مرتين يومياً مع سجلّ «قبل/بعد». أفضل وقت: حين لا تكون متوتراً جداً، لتتعلّم المهارة.</li></ol>
    <h4>نصائح لصوتك وأسلوبك</h4><ul class="wck"><li>تكلّم أبطأ من العادة، مع وقفات طويلة.</li><li>استعمل «يمكنك» و«إن أردت» بدل الأوامر.</li><li>لا تَعِد بنتيجة («ستهدأ تماماً»)، بل صِف («لاحظ ما يحدث»).</li><li>اختم دائماً بعودة تدريجية: تحريك الأصابع، نفس عميق، فتح العينين.</li></ul>` },
  { k: 'safety', t: 'السلامة والتكييف', i: 'shield', c: '#F39200', body: `
    <h4>إذا ظهر انزعاج أثناء التمرين</h4><ul class="wck"><li>افتح عينيك، انظر حولك، وسمِّ 3 أشياء تراها (تأريض).</li><li>قصّر التمرين، أو انتقل إلى التنفّس بعينين مفتوحتين.</li><li>مع ذكريات صادمة: توقّف، تأريض، وناقش مع الأخصائي قبل المتابعة.</li><li>دوار أثناء التنفّس: عد للتنفّس العادي؛ المطلوب البطء لا العمق.</li></ul>
    <h4>تكييفات</h4><ul class="wck"><li><b>الأطفال:</b> جمل قصيرة وصور مرحة («كن روبوتاً… ثم كن معكرونة طرية»)، 5–8 دقائق.</li><li><b>كبار السن:</b> شدّ خفيف، وضعية جلوس، مدّة أقصر.</li><li><b>الهلع:</b> ابدأ بالتنفّس بعينين مفتوحتين، واشرح أنّ الإحساسات الجسدية غير خطيرة.</li><li><b>الحمل:</b> لا شدّ للبطن، والاستلقاء على الجانب الأيسر.</li><li><b>الصدمات:</b> الاختيار للشخص، لا لمس، لا إظلام كامل، وإمكانية التوقّف في أيّ لحظة.</li></ul>
    <p class="note small">في حالة طوارئ نفسية، اتصل بأقرب أخصائي نفسي حولك.</p>` },
  { k: 'plan', t: 'برنامج 4 أسابيع', i: 'check', c: '#1F2F5C', body: `
    <div class="rweeks">${[['1', 'التعرّف', 'العضلي التدريجي الكامل (16 مجموعة) مرتين يومياً + سجلّ قبل/بعد'], ['2', 'الاختصار', '7 مجموعات ثم 4 مجموعات، مع إضافة التنفّس 4-6'], ['3', 'الاسترجاع', 'الإرخاء دون شدّ («استرجع شعور الارتخاء») + كلمة إشارة مثل «هدوء» مع الزفير'], ['4', 'التطبيق', 'استرخاء سريع (30–60 ثانية) في مواقف يومية حقيقية، وتجربة التخيّل أو التدريب الذاتي']].map(([n, t, d]) => `<div class="card"><span class="wnum">${n}</span><b>${t}</b><p class="small" style="margin:6px 0 0">${d}</p></div>`).join('')}</div>
    <p class="small muted">مستوحى من التدرّج في «الاسترخاء التطبيقي» [8] ومن دليل برنشتاين وبوركوفيك [2]، ومبسّط للاستعمال الذاتي.</p>` }
];
const SRC = [
  'Jacobson, E. (1938). Progressive relaxation (2nd ed.). University of Chicago Press.',
  'Bernstein, D. A., & Borkovec, T. D. (1973). Progressive relaxation training: A manual for the helping professions. Research Press.',
  'Schultz, J. H., & Luthe, W. (1969). Autogenic therapy: Vol. 1. Autogenic methods. Grune & Stratton.',
  'Stetter, F., & Kupper, S. (2002). Autogenic training: A meta-analysis of clinical outcome studies. Applied Psychophysiology and Biofeedback, 27(1), 45–98.',
  'Manzoni, G. M., Pagnini, F., Castelnuovo, G., & Molinari, E. (2008). Relaxation training for anxiety: A ten-years systematic review with meta-analysis. BMC Psychiatry, 8, 41.',
  'Benson, H. (1975). The relaxation response. William Morrow.',
  'McEwen, B. S. (1998). Protective and damaging effects of stress mediators. New England Journal of Medicine, 338(3), 171–179.',
  'Öst, L.-G. (1987). Applied relaxation: Description of a coping technique and review of controlled studies. Behaviour Research and Therapy, 25(5), 397–409.',
  'Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., & Gemignani, A. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353.',
  'Lehrer, P. M., & Gevirtz, R. (2014). Heart rate variability biofeedback: How and why does it work? Frontiers in Psychology, 5, 756.',
  'Heide, F. J., & Borkovec, T. D. (1983). Relaxation-induced anxiety: Paradoxical anxiety enhancement due to relaxation training. Journal of Consulting and Clinical Psychology, 51(2), 171–182.',
  'Utay, J., & Miller, M. (2006). Guided imagery as an effective therapeutic technique: A brief review of its history and efficacy research. Journal of Instructional Psychology, 33(1), 40–43.'
];
/* facilitator scripts (fullscreen presenter) */
const SCRIPT = {
  pmr: ['مرحباً بكم. اجلسوا بوضعية مريحة، القدمان على الأرض.', 'يمكنكم إغماض أعينكم، أو تركها مفتوحة وتنظرون إلى نقطة أمامكم.', 'سنشدّ كل مجموعة عضلية خمس ثوانٍ، ثم نرخيها عشر ثوانٍ.', 'اليدان: اقبضوا… أكثر قليلاً… والآن أرخوا. لاحظوا الفرق.', 'الكتفان: ارفعوهما نحو الأذنين… أمسكوا… والآن دعوهما يسقطان.', 'الوجه: اضغطوا العينين والشفتين… ثم أرخوا الجبين والفكّ.', 'البطن: شدّوا… ثم أرخوا، ودعوا التنفّس يصبح أبطأ.', 'الساقان: مدّوهما واسحبوا الأصابع… ثم أرخوا.', 'امسحوا الجسد كله بانتباهكم… أين ما زال شيء من التوتّر؟ دعوه يلين.', 'حرّكوا الأصابع، خذوا نفساً عميقاً، وافتحوا أعينكم حين تستعدّون.'],
  breath: ['ضعوا يداً على الصدر ويداً على البطن.', 'تنفّسوا من الأنف بهدوء… أربعة…', 'وازفروا من الفم ببطء… ستة…', 'لا نبحث عن نفس عميق جداً، بل عن نفس بطيء.', 'تابعوا معي: شهيق 4… زفير 6… (كرّر 6 مرات)', 'لاحظوا كيف صار الجسد الآن… دون حكم.'],
  imagery: ['أغمضوا أعينكم إن أردتم، وخذوا نفسين بطيئين.', 'تخيّلوا مكاناً تشعرون فيه بالأمان… حقيقياً أو متخيَّلاً.', 'ماذا ترون حولكم؟ الألوان، الضوء…', 'ماذا تسمعون؟… ماذا تشمّون؟… ما الذي تلمسه أيديكم؟', 'لاحظوا الإحساس بالأمان في أجسادكم… أين يكون؟', 'اختاروا كلمة صغيرة لهذا المكان، لتعودوا إليه متى شئتم.', 'ببطء، عودوا إلى الغرفة… حرّكوا أصابعكم… وافتحوا أعينكم.'],
  auto: ['اجلسوا أو استلقوا بوضعية مريحة.', 'كرّروا في داخلكم ببطء، دون إجبار: «أنا هادئ».', '«ذراعي اليمنى ثقيلة»… ثلاث مرات.', '«ذراعاي دافئتان»… ثلاث مرات.', '«تنفّسي هادئ»… ثلاث مرات.', '«جبيني منتعش»… ثلاث مرات.', 'للعودة: اقبضوا اليدين، اثنوا الذراعين، نفس عميق، وافتحوا الأعين.']
};

const guide = () => `<section class="band" id="rguide"><div class="wrap">
  <span class="kicker">للميسّرين والأخصائيين والمهتمّين</span><h2 style="margin:6px 0">الدليل الشامل للاسترخاء: من النظرية إلى التطبيق</h2>
  <p class="muted">دليل عملي لتيسير جلسة استرخاء فردية أو جماعية: لماذا يعمل الاسترخاء، أيّ تقنية لمن، كيف تُدار الجلسة، ما الذي ننتبه له، وبرنامج تدريب من 4 أسابيع، مع مصادر علمية محكّمة.</p>
  <div class="rflip">${G.map((g, i) => `<button type="button" class="rfc" data-rg="${i}" style="--c:${g.c}"><span class="rfi"><span class="rff">${ic(g.i)}<b>${esc(g.t)}</b></span><span class="rfb">افتح القسم ←</span></span></button>`).join('')}</div>
  <div class="card rgbody" id="rgbody"></div>
  <div class="row" style="margin-top:12px"><button class="btn p" type="button" id="rfac">${ic('eye')} وضع الميسّر (ملء الشاشة)</button><button class="btn ghost" type="button" id="rgprint">${ic('print')} طباعة الدليل A4</button><button class="btn ghost" type="button" id="rlogp">${ic('doc')} سجلّ التمرين الأسبوعي A4</button></div>
  <details class="card" style="margin-top:14px"><summary><b>📚 مصادر الدليل (${SRC.length})</b></summary><ol dir="ltr" class="small" style="text-align:left">${SRC.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details>
</div></section>`;

const techBar = () => `<div class="rtech card"><b class="small">${ic('bulb')} تقنيات حديثة في هذه المساحة:</b>
  <label class="chk"><input type="checkbox" id="ramb"><span>🎧 صوت محيطي هادئ (Web Audio)</span></label>
  <label class="chk"><input type="checkbox" id="rhap" ${store.get('relaxHaptic') === false ? '' : 'checked'}><span>📳 اهتزاز خفيف مع الإيقاع (الهاتف)</span></label>
  <span class="small muted">🔆 الشاشة تبقى مضاءة أثناء التمرين · 📱 أمِل هاتفك لتحريك المشهد ثلاثي الأبعاد</span></div>`;

/* ---------- facilitator presenter ---------- */
function presenter() {
  const k = (($('.rtab.on') || {}).dataset || {}).rt || 'pmr', L = SCRIPT[k] || SCRIPT.pmr; let i = 0, tm = 0, iv = null;
  const box = document.createElement('div'); box.className = 'rpres'; box.innerHTML = `<div class="rpt"><select id="rpk">${Object.keys(SCRIPT).map(x => `<option value="${x}"${x === k ? ' selected' : ''}>${{ pmr: 'العضلي التدريجي', breath: 'التنفّس', imagery: 'التخيّل الموجَّه', auto: 'التدريب الذاتي' }[x]}</option>`).join('')}</select><span id="rptm">00:00</span><button type="button" class="btn ghost sm" id="rpx">✕ خروج</button></div>
    <div class="rpline" id="rpl"></div><div class="rpnav"><button type="button" class="btn ghost" id="rpp">→ السابق</button><span id="rpn"></span><button type="button" class="btn p" id="rpnx">التالي ←</button></div>`;
  document.body.appendChild(box); document.body.style.overflow = 'hidden'; T.relaxTech.wake(true); try { box.requestFullscreen && box.requestFullscreen().catch(() => { }); } catch (e) { }
  let S = L; const draw = () => { $('#rpl').textContent = S[i]; $('#rpn').textContent = (i + 1) + ' / ' + S.length; $('#rpl').animate && $('#rpl').animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 500 }); };
  iv = setInterval(() => { tm++; $('#rptm').textContent = String(Math.floor(tm / 60)).padStart(2, '0') + ':' + String(tm % 60).padStart(2, '0'); }, 1000);
  const close = () => { clearInterval(iv); box.remove(); document.body.style.overflow = ''; T.relaxTech.wake(false); try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { } };
  $('#rpx').onclick = close; $('#rpnx').onclick = () => { if (i < S.length - 1) { i++; draw(); } }; $('#rpp').onclick = () => { if (i) { i--; draw(); } };
  $('#rpk').onchange = e => { S = SCRIPT[e.target.value]; i = 0; draw(); };
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === ' ') $('#rpnx').click(); if (e.key === 'ArrowRight') $('#rpp').click(); if (e.key === 'Escape') close(); }); box.tabIndex = 0; box.focus(); draw();
}

/* ---------- mount ---------- */
const ov = V.relax; V.relax = () => { let h = ov(); const k = h.indexOf('<div class="rtabs"'); h = h.slice(0, k) + techBar() + h.slice(k); return h + guide(); };
const oa = after.relax; after.relax = () => {
  oa && oa();
  const showG = i => { $$('.rfc').forEach((b, j) => b.classList.toggle('on', j === i)); const g = G[i]; $('#rgbody').innerHTML = `<h3 style="margin-top:0;color:${g.c}">${ic(g.i)} ${esc(g.t)}</h3>${g.body}`; $('#rgbody').style.borderTop = '5px solid ' + g.c; };
  $$('.rfc').forEach(b => b.onclick = () => showG(+b.dataset.rg)); showG(0);
  $('#ramb').onchange = e => T.relaxTech.ambient(e.target.checked); $('#rhap').onchange = e => store.set('relaxHaptic', e.target.checked);
  $('#rfac').onclick = presenter;
  $('#rgprint').onclick = () => T.printDoc('دليل الاسترخاء للميسّر', T.sheetHead('الدليل الشامل للاسترخاء', ['دليل الميسّر', 'نظري وعملي']) + G.map(g => `<h2>${esc(g.t)}</h2>${g.body}`).join('') + `<h2>المصادر</h2><ol dir="ltr" style="text-align:left;font-size:11px">${SRC.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`, 'relaxation-guide');
  $('#rlogp').onclick = () => T.printDoc('سجلّ الاسترخاء', T.sheetHead('سجلّ تمرين الاسترخاء الأسبوعي', ['ورقة عمل', 'قبل / بعد']) + `<table><tr><th>اليوم</th><th>الوقت</th><th>التقنية</th><th>المدّة</th><th>التوتّر قبل (0-10)</th><th>التوتّر بعد</th><th>ملاحظات</th></tr>${['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map(d => `<tr><td>${d}</td><td></td><td></td><td></td><td></td><td></td><td style="height:34px"></td></tr>`).join('')}</table><p>ما الذي ساعدني أكثر هذا الأسبوع؟</p><div class="fl"><span></span></div><div class="fl"><span></span></div>`, 'relaxation-log');
  /* tilt / pointer parallax on the 3D figure */
  const fig = $('.rhfig'); if (fig) { const tilt = (x, y) => fig.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    $('#rhero').addEventListener('pointermove', e => { const r = e.currentTarget.getBoundingClientRect(); tilt((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); });
    const or = e => { if (!document.body.contains(fig)) return removeEventListener('deviceorientation', or); tilt(Math.max(-1, Math.min(1, (e.gamma || 0) / 30)) / 2, Math.max(-1, Math.min(1, ((e.beta || 45) - 45) / 30)) / 2); }; addEventListener('deviceorientation', or); }
  window.addEventListener('hashchange', () => { T.relaxTech.ambient(false); T.relaxTech.wake(false); }, { once: true });
};
T.RELAX_ORB = ORB; T.RELAX_SRC = SRC;
}
