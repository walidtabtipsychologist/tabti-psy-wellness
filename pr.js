/* Recovery program for problematic pornography use («من التحكم في السلوك إلى فهم الذات»):
   start screen, assessments (A: porn use + wounds, B: anxiety/panic DSM-5-TR + CINÉ), 90-day dashboard with daily check-in and SOS,
   strategic planner (SWOT, Eisenhower, SMART), relapse analysis lab, family & partner portal, packages. Data stays on the device (+ optional webhooks). */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
T.makeRecovery = function (P) {
const st = k => T.store.get(P.id + '_' + k), put = (k, v) => T.store.set(P.id + '_' + k, v);
const DAY = 864e5, today = () => new Date().toISOString().slice(0, 10);
const C = { s: '#10B981', w: '#F97316', o: '#2563EB', t: '#7C3AED' };
const TABS = [['go', 'انطلق', 'compass'], ['dash', 'لوحة ' + (P.days || 90) + ' يوماً', 'pulse'], ['plan', 'مختبر التخطيط', 'grid'], ['lab', 'تحليل الانتكاسة', 'layers'], ['family', 'الأسرة والشريك', 'heart'], ['pk', 'الباقات', 'chat']];

/* ---------- assessments ---------- */
const A7 = ['أبداً', 'نادراً', 'أحياناً', 'غالباً', 'كثيراً جداً'];
const PPC = [ /* six components, paraphrased; inspired by PPCS-6 dimensions (Bőthe et al., 2021) */
  ['البروز', 'أفكّر في مشاهدة المحتوى الإباحي حتى وأنا منشغل بأمور أخرى.'],
  ['تعديل المزاج', 'ألجأ إليه لأهرب من التوتر أو الحزن أو الملل.'],
  ['الصراع', 'سبّب لي مشاكل في نومي أو دراستي/عملي أو علاقاتي.'],
  ['التحمّل', 'صرت أحتاج وقتاً أطول أو محتوى أشدّ لأشعر بنفس الأثر.'],
  ['الانتكاس', 'حاولت التوقف أو التقليل ولم أنجح.'],
  ['الانسحاب', 'أشعر بالتوتر أو الضيق إذا لم أستطع المشاهدة.']];
const FREQ = ['أقل من مرة في الأسبوع', '1–2 مرات في الأسبوع', '3–5 مرات في الأسبوع', 'يومياً تقريباً', 'عدة مرات يومياً'];
const TIMES = ['آخر الليل قبل النوم', 'بعد يوم متعب أو ضغط', 'عند الوحدة في البيت', 'بعد خلاف أو رفض', 'وقت الفراغ والملل', 'بعد تصفّح مواقع التواصل'];
const EMO = ['الملل', 'الوحدة', 'التوتر والضغط', 'الحزن', 'الغضب', 'الإحساس بالرفض', 'الخجل من الذات'];
const WQ = [ /* wound-linked statements (exploratory) */
  ['rej', 'الرفض', 'أشعر في داخلي أنني غير مرغوب فيّ أو أنني «زائد» في المكان.'],
  ['aba', 'الهجر', 'يرعبني أن أبقى وحيداً، وأبحث عن أي شيء يملأ الفراغ.'],
  ['hum', 'الإذلال', 'أخجل كثيراً من نفسي ومن جسدي، وألوم نفسي بقسوة.'],
  ['bet', 'الخيانة', 'يصعب عليّ أن أثق في الآخرين، وأحتاج أن أتحكّم في كل شيء.'],
  ['inj', 'الظلم', 'أطلب من نفسي الكمال، وأي خطأ صغير يجعلني أشعر بالفشل.']];
const WPLAN = P.wplan || { rej: 'تقبّل الذات والانتماء: تمارين الوجود الآمن ومجموعة دعم.', aba: 'تحمّل الوحدة: روتين مسائي آمن وشبكة دعم تتصل بها.', hum: 'التعاطف مع الذات: إيقاف جلد الذات بعد الزلّة ورسالة الراشد السليم.', bet: 'الثقة والتحكّم: بناء الثقة تدريجياً وتفويض بعض السيطرة.', inj: 'المرونة: أهداف واقعية بدل الكمال، والتعامل مع الزلّة كمعلومة.' };

const q5 = (name, label, i) => `<fieldset class="prq" style="--n:${i}"><legend>${label}</legend><div class="prs">${A7.map((a, v) => `<label><input type="radio" name="${name}" value="${v}"><span>${a}</span></label>`).join('')}</div></fieldset>`;
const chips = (name, arr) => `<div class="bneeds">${arr.map((x, i) => `<label style="--n:${i}"><input type="checkbox" name="${name}" value="${esc(x)}"><span>${esc(x)}</span></label>`).join('')}</div>`;
const formA = () => `<form id="pfa" class="card bform"><h3>1. كم مرة تقريباً خلال الشهر الماضي؟</h3><select class="in" name="freq">${FREQ.map((f, i) => `<option value="${i}">${f}</option>`).join('')}</select>
  <h3>2. ستة أبعاد للاستعمال الإشكالي</h3>${PPC.map((p, i) => q5('p' + i, p[1], i)).join('')}
  <h3>3. متى وأين يحدث غالباً؟</h3>${chips('times', TIMES)}
  <h3>4. ماذا كنت تشعر قبل السلوك مباشرة؟</h3>${chips('emo', EMO)}
  <h3>5. الجروح والسلوك: إلى أي حدّ تنطبق عليك هذه الجمل؟</h3>${WQ.map((w, i) => q5('w' + w[0], w[2], i)).join('')}
  <p class="err" id="pfaerr"></p><button class="btn o" type="submit">${ic('check')} اعرض بطاقتي</button></form>`;
function resultA(d) {
  const ppc = PPC.map((_, i) => +d.get('p' + i)), w = WQ.map(x => [x, +d.get('w' + x[0])]);
  if (ppc.some(Number.isNaN) || w.some(x => Number.isNaN(x[1]))) return null;
  const sc = ppc.reduce((a, b) => a + b, 0), lvl = sc >= 17 ? ['مرتفع', 'purple', 'مؤشرات واضحة على استعمال إشكالي. خطة الـ 90 يوماً مع متابعة مختص مناسبة لك.'] : sc >= 10 ? ['متوسط', 'orange', 'مؤشرات متوسطة. البرنامج يساعدك على استعادة التحكم قبل أن تتعمّق.'] : ['منخفض', 'green', 'مؤشرات منخفضة. ركّز على الوقاية وفهم المحفّزات.'];
  const top = w.slice().sort((a, b) => b[1] - a[1])[0][0];
  return { kind: 'A', at: new Date().toISOString(), score: sc, max: 24, level: lvl[0], color: lvl[1], note: lvl[2], freq: FREQ[+d.get('freq')], times: d.getAll('times'), emo: d.getAll('emo'), wound: top[0], woundName: top[1], dims: PPC.map((p, i) => [p[0], ppc[i]]) };
}
const cardA = r => `<div class="card prres c-${r.color}"><div class="row" style="justify-content:space-between"><div><span class="kicker">بطاقتك الاستكشافية</span><h2 style="margin:2px 0">مستوى الاستعمال الإشكالي: ${r.level}</h2><p class="small muted" style="margin:0">${r.score} / ${r.max} · التكرار: ${esc(r.freq)}</p></div><span class="prbig" style="--c:var(--c)">${r.score}</span></div><p>${r.note}</p>
  <div class="prbars">${r.dims.map(x => `<div><span>${x[0]}</span><i style="--w:${x[1] / 4 * 100}%"></i></div>`).join('')}</div>
  <div class="grid two"><div><b>المحفّزات الزمنية والمكانية</b><p class="small">${r.times.map(esc).join('، ') || '—'}</p></div><div><b>المشاعر السابقة للسلوك</b><p class="small">${r.emo.map(esc).join('، ') || '—'}</p></div></div>
  <div class="prwound"><b>الجرح الأقرب لتجربتك: ${r.woundName}</b><p class="small" style="margin:4px 0 0">${WPLAN[r.wound]}</p></div>
  <p class="small muted">قراءة استكشافية للتوجيه وليست تشخيصاً. الربط بالجروح لغة وصفية تساعد على الفهم، تُناقش مع المختص.</p></div>`;

/* ---------- 90-day plan ---------- */
const PHASES = P.phases || [['1–30', 'الاستقرار', 'ضبط البيئة، النوم، وزر النجدة', 'blue'], ['31–60', 'الفهم', 'المحفّزات، الأفكار المُبيحة، والعمل على الجرح', 'purple'], ['61–90', 'إعادة البناء', 'القيم، العلاقات، والوقاية من الانتكاس', 'green']];
const TASKS = P.tasks || { 1: ['ضع الهاتف خارج غرفة النوم قبل 11 ليلاً', 'فعّل أدوات الحماية في الهاتف', 'سجّل حالتك اليومية', 'تمرين تنفّس 5 دقائق'], 2: ['املأ سجلّ محفّز واحد', 'تحدَّ فكرة مُبيحة واحدة', 'تمرين الجرح المقترح', 'نشاط بديل عند الملل'], 3: ['خطوة نحو قيمة مهمّة', 'تواصل مع شخص داعم', 'راجع خطة الوقاية', 'كافئ نفسك على التقدّم'] };
const dayN = () => { const s = st('start'); return s ? Math.floor((Date.now() - new Date(s)) / DAY) + 1 : 0; };
const streak = () => { const r = st('lastSlip') || st('start'); return r ? Math.max(0, Math.floor((Date.now() - new Date(r)) / DAY)) : 0; };

const page = tab => {
  const ra = st('resA'), started = !!st('start'), DN = P.days || 90;
  const views = {
    go: () => `${P.intro ? P.intro() : ''}<div class="card prpath"><span class="kicker" style="color:var(--purple)">التقييم الاستكشافي</span><h2>${P.assessTitle}</h2><p class="small muted">${P.assessDesc}</p><button class="btn pu" type="button" data-start-a>${ic('compass')} ابدأ التقييم</button>${ra ? `<p class="small" style="margin:8px 0 0">آخر نتيجة: <b>${ra.level}</b>${ra.woundName ? ' · الجرح الأقرب: ' + ra.woundName : ''}</p>` : ''}</div>
      <div id="prform"></div>${ra ? (P.card || cardA)(ra) : ''}`,
    dash: () => !started ? `<div class="card center">${T.icBox('pulse', 'blue')}<h2>خطة الـ ${DN} يوماً</h2><p class="muted">ابدأ بالتقييم لتُضبط خطتك حسب نتيجتك، أو ابدأ مباشرة.</p><div class="row" style="justify-content:center"><button class="btn pu" type="button" data-tab2="go">ابدأ بالتقييم</button><button class="btn ghost" type="button" id="prstart">ابدأ الخطة الآن</button></div></div>` : (() => {
      const n = Math.min(dayN(), DN), ph = n <= DN / 3 ? 1 : n <= DN * 2 / 3 ? 2 : 3, ci = st('checkins') || {}, c = ci[today()], goals = st('smart') || [];
      return `<div class="prdash"><div class="card prstreak"><div class="prring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="mbg"/><circle cx="60" cy="60" r="52" class="mfg" style="stroke:var(--purple);stroke-dashoffset:${1 - n / DN}" pathLength="1"/></svg><span><b>${n}</b><small>من ${DN}</small></span></div><div><span class="kicker">العدّاد الذكي</span><h2 style="margin:2px 0">${streak()} ${P.streakLabel || 'يوماً دون انتكاسة'}</h2><p class="small muted" style="margin:0">المرحلة ${ph}: ${PHASES[ph - 1][1]} · ${PHASES[ph - 1][2]}</p></div></div>
        <div class="prphases">${PHASES.map((p, i) => `<div class="c-${p[3]} ${i + 1 === ph ? 'on' : ''}"><b>${p[1]}</b><small>الأيام ${p[0]}</small></div>`).join('')}</div>
        <div class="grid two" style="align-items:start"><div class="card"><h3>${ic('check')} التسجيل اليومي (Check-in)</h3>${c ? `<p class="prdone">${ic('check')} سجّلت اليوم: المزاج ${c.mood}/10 · الرغبة ${c.urge}/10 ${c.slip ? '· زلّة (لا بأس، حلّلها في المختبر)' : '· يوم ناجح'}</p>` : `<label>مزاجي اليوم: <b id="pcmv">5</b>/10<input type="range" id="pcm" min="0" max="10" value="5"></label><label>شدّة الرغبة: <b id="pcuv">3</b>/10<input type="range" id="pcu" min="0" max="10" value="3"></label><label class="chk"><input type="checkbox" id="pcs"><span>حدثت زلّة اليوم</span></label><button class="btn p sm" id="pcsave" type="button">${ic('check')} سجّل</button>`}
          <svg class="mdsv" id="pcsv" viewBox="0 0 300 80"></svg></div>
          <div class="card"><h3>${ic('layers')} مهام المرحلة</h3><ul class="prtasks">${TASKS[ph].concat(P.extraTask ? P.extraTask(ra) : ra && WPLAN[ra.wound] ? [WPLAN[ra.wound].split(':')[0]] : []).map((t, i) => { const k = 'task_' + today() + '_' + i, d = (st('tasks') || {})[k]; return `<li><label class="chk"><input type="checkbox" data-task="${k}" ${d ? 'checked' : ''}><span>${esc(t)}</span></label></li>`; }).join('')}</ul>
            ${goals.length ? `<h3 style="margin-top:12px">بطاقات الالتزام</h3>${goals.map((g, i) => { const done = (g.days || []).length, pct = Math.min(100, Math.round(done / (g.n || 14) * 100)); return `<div class="prgoal"><b>${esc(g.s)}</b><div class="prbar"><i style="width:${pct}%"></i></div><div class="row small" style="justify-content:space-between"><span>${done}/${g.n || 14} يوماً</span><button class="btn ghost sm" type="button" data-gday="${i}" ${(g.days || []).includes(today()) ? 'disabled' : ''}>${ic('check')} التزمت اليوم</button></div></div>`; }).join('')}` : `<p class="small muted">أضف هدفاً ذكياً من «مختبر التخطيط» ليظهر هنا.</p>`}</div></div></div>`; })(),
    plan: () => planner(),
    lab: () => relapseLab(),
    family: () => familyPortal(),
    pk: () => packages()
  };
  return `<div class="prtabs fqtabs" role="tablist">${TABS.map(t => `<button type="button" data-tab2="${t[0]}" class="${t[0] === tab ? 'on' : ''}">${ic(t[2])}<span>${t[1]}</span></button>`).join('')}</div><div id="prview" class="prview">${views[tab]()}</div>`;
};

/* ---------- planner ---------- */
const SW = P.sw || { s: ['الوعي بالمشكلة', 'طلب المساعدة المتخصصة', 'الالتزام الرياضي', 'وجود دعم أسري', 'مهارات التحكم في التنفّس'], w: ['العزلة الاجتماعية', 'السهر ليلاً', 'ضعف إدارة التوتر', 'جلد الذات بعد الانتكاسة', 'جروح الطفولة غير المعالجة'], o: ['الالتزام ببرنامج Tabti Psy Wellness', 'المشي في الطبيعة', 'ملء الفراغ بمشاريع منتجة', 'ضبط إعدادات الحماية في الهاتف'], t: ['تصفّح مواقع التواصل ليلاً بلا هدف', 'ضغوط العمل أو الدراسة المفاجئة', 'الفراغ العاطفي', 'البقاء وحيداً لفترات طويلة'] };
const SWN = { s: ['نقاط القوة', 'Strengths'], w: ['نقاط الضعف', 'Weaknesses'], o: ['الفرص', 'Opportunities'], t: ['التهديدات', 'Threats'] };
const EQ = P.eq || [['q1', 'هام وعاجل', 'افعل الآن', C.w, ['تفعيل SOS عند الشعور بالرغبة', 'حذف التطبيقات المثيرة', 'التسجيل اليومي', 'حضور الجلسة العلاجية']], ['q2', 'هام وغير عاجل', 'خطّط وجدول', C.o, ['تمارين العلاج المعرفي السلوكي', 'جلسات جروح الطفولة', 'الرياضة والمشي', 'القراءة وبناء عادات جديدة']], ['q3', 'غير هام وعاجل', 'فوّض أو قلّص', C.s, ['الرد الفوري على رسائل غير ضرورية', 'الانشغال بمشاكل الآخرين', 'التزامات ثانوية مستنزفة']], ['q4', 'غير هام وغير عاجل', 'احذف فوراً', C.t, ['التصفّح الليلي العشوائي', 'السهر بلا هدف', 'متابعة الحسابات المثيرة', 'العزلة السلبية']]];
const SMARTF = P.smartf || [['s', 'محدد (Specific)', 'ماذا تريد أن تحقق بالضبط؟', 'إغلاق الهاتف ووضعه خارج غرفة النوم قبل 11 ليلاً'], ['m', 'قابل للقياس (Measurable)', 'كيف ستقيس التزامك؟', 'تسجيل الالتزام يومياً لمدة 14 يوماً'], ['a', 'قابل للتحقيق (Achievable)', 'ما الأدوات التي تضمن نجاحك؟', 'منبّه تقليدي بدل منبّه الهاتف'], ['r', 'ذو صلة بقيمك (Relevant · ACT)', 'لماذا يهمّك هذا الهدف؟', 'صفاء الذهن، احترام الذات، علاقاتي الأسرية'], ['t', 'محدد بزمن (Time-bound)', 'متى تقيّم وتراجع؟', 'تقييم كل خميس لمدة شهر']];
const planner = () => { const sw = st('swot') || { s: [], w: [], o: [], t: [] }, eq = st('eis') || { q1: [], q2: [], q3: [], q4: [] };
  return `<div class="row" style="justify-content:space-between"><h2 style="margin:0">مختبر التخطيط وإدارة التعافي</h2><button class="btn o" type="button" id="plprint">${ic('print')} طباعة الخطة العلاجية (A4)</button></div>
  <h3>1. مصفوفة SWOT للتشخيص الذاتي</h3><div class="swot">${Object.keys(SWN).map(k => `<div class="swq" style="--c:${C[k]}"><b>${SWN[k][0]} <small>${SWN[k][1]}</small></b><ul data-sw="${k}">${sw[k].map((x, i) => `<li>${esc(x)}<button type="button" data-swdel="${k}:${i}" aria-label="حذف">×</button></li>`).join('')}</ul><div class="swadd"><input class="in" data-swin="${k}" placeholder="أضف…" maxlength="80"><button class="btn sm" type="button" data-swadd="${k}" style="background:var(--c);color:#fff">+</button></div><div class="swsug">${SW[k].filter(x => !sw[k].includes(x)).map(x => `<button type="button" data-swsug="${k}" data-v="${esc(x)}">+ ${esc(x)}</button>`).join('')}</div></div>`).join('')}</div>
  <h3>2. مصفوفة أيزنهاور للأولويات وتفكيك المحفّزات</h3><p class="small muted">اسحب البطاقات بين المربّعات (أو اضغط على بطاقة ثم على المربّع).</p><div class="eis">${EQ.map(q => `<div class="eisq" data-q="${q[0]}" style="--c:${q[3]}"><b>${q[1]}</b><small>${q[2]}</small><ul>${(eq[q[0]].length ? eq[q[0]] : []).map((x, i) => `<li draggable="true" data-item="${q[0]}:${i}">${esc(x)}<button type="button" data-edel="${q[0]}:${i}" aria-label="حذف">×</button></li>`).join('')}</ul><div class="swadd"><input class="in" data-ein="${q[0]}" placeholder="أضف مهمة…" maxlength="80"><button class="btn sm" type="button" data-eadd="${q[0]}" style="background:var(--c);color:#fff">+</button></div>${eq[q[0]].length ? '' : `<button class="btn ghost sm" type="button" data-efill="${q[0]}">أمثلة جاهزة</button>`}</div>`).join('')}</div>
  <h3>3. باني أهداف التعافي الذكية (SMART)</h3><form id="smf" class="card smart">${SMARTF.map((f, i) => `<label style="--n:${i}"><span class="smk" style="background:${[C.o, C.s, C.w, C.t, '#1B5E91'][i]}">${f[0].toUpperCase()}</span><b>${f[1]}</b><small>${f[2]}</small><input class="in" name="${f[0]}" maxlength="140" placeholder="مثال: ${f[3]}"></label>`).join('')}<label>عدد أيام المتابعة<input class="in" type="number" name="n" min="3" max="90" value="14"></label><button class="btn pu" type="submit">${ic('check')} حوّلها إلى بطاقة التزام</button></form>
  ${(st('smart') || []).length ? `<div class="smcards">${st('smart').map(g => `<div class="smcard"><b>${esc(g.s)}</b><small>${esc(g.m)} · ${esc(g.t)}</small><em>لماذا: ${esc(g.r)}</em></div>`).join('')}</div>` : ''}`; };

/* ---------- relapse lab ---------- */
const relapseLab = () => `<h2 style="margin-top:0">مختبر تحليل الانتكاسة</h2><p class="muted">الزلّة ليست فشلاً بل معلومة. نحوّلها إلى خطة بدل جلد الذات.</p>
  <form id="rlf" class="rlsteps">${[['1', 'ما قبل الانتكاسة', 'المحفّزات والإنذار المبكر', [['rl1', 'الموقف (أين؟ متى؟ مع من؟)'], ['rl2', 'الأفكار التلقائية'], ['rl3', 'المشاعر (ملل، ضغط، وحدة…)']], C.o], ['2', 'أثناء الانتكاسة', 'حلقة السلوك', [['rl4', 'لحظة اتخاذ القرار: ماذا حدث في داخلي؟'], ['rl5', 'كيف برّرتُها لنفسي؟ (الفكرة المُبيحة)']], C.t], ['3', 'ما بعد الانتكاسة', 'خطة التعديل والتعاطف مع الذات', [['rl6', 'الثغرة التي سأسدّها'], ['rl7', 'ماذا سأفعل في المرة القادمة؟'], ['rl8', 'جملة تعاطف مع ذاتي (كما أقول لصديق)']], C.s]].map((s, i) => `<div class="card rlcard" style="--c:${s[4]};--n:${i}"><div class="rlh"><span>${s[0]}</span><div><b>${s[1]}</b><small>${s[2]}</small></div></div>${s[3].map(f => `<label>${f[1]}<textarea class="in" id="${f[0]}" rows="2" maxlength="400"></textarea></label>`).join('')}</div>`).join('')}
  <div class="row"><button class="btn p" type="submit">${ic('check')} احفظ التقرير وحدّث مصفوفة أيزنهاور</button><button class="btn ghost" type="button" id="rlprint">${ic('print')} طباعة</button></div></form>
  ${(st('relapses') || []).length ? `<h3>سجلّ التحليلات</h3><div class="table-wrap"><table class="tbl"><tr><th>التاريخ</th><th>الموقف</th><th>الثغرة</th><th>الخطة</th></tr>${st('relapses').slice(-8).reverse().map(r => `<tr><td>${new Date(r.at).toLocaleDateString('ar-DZ')}</td><td>${esc(r.rl1)}</td><td>${esc(r.rl6)}</td><td>${esc(r.rl7)}</td></tr>`).join('')}</table></div>` : ''}`;

/* ---------- family & partner ---------- */
const DO = P.do || [['ابدأ بنفسك: قيمتك ليست مرتبطة بسلوكه', 'السلوك القهري لا يعني أنك «غير كافٍ/كافية». هذا ليس انعكاساً لقيمتك.'], ['تكلّم بلغة «أنا»', '«أنا أشعر بالأذى والقلق حين…» بدل «أنت مقرف/كاذب».'], ['ضع حدوداً واضحة ومعلنة', 'مثال: «أحتاج الشفافية، وإن تكرّر الكذب سأطلب استشارة زوجية».'], ['اعتنِ بنفسك', 'تحدّث مع شخص تثق به، ولا تحمل الأمر وحدك.']];
const DONT = P.dont || [['التفتيش القهري', 'مراقبة الهاتف باستمرار ترهقك ولا تمنع السلوك، وتحوّل العلاقة إلى رقابة.'], ['التواطؤ والتغطية', 'الكذب لأجله أو تجاهل المشكلة يطيلها.'], ['الإذلال والتهديد', 'يزيد الخجل، والخجل يغذّي السلوك نفسه.'], ['تحمّل مسؤولية تعافيه', 'دعمك مهم، لكن القرار والعمل مسؤوليته هو.']];
const familyPortal = () => `<div class="card fam"><h2 style="margin-top:0">${P.famTitle || 'للزوجة، للزوج، وللأهل'}</h2><p>اكتشاف المشكلة مؤلم ومربك. هذه المساحة لك أنت أيضاً.</p>
  <h3>${ic('bulb')} الفهم العلمي باختصار</h3><p class="small">${P.science || `السلوك القهري يرتبط بنظام المكافأة في الدماغ: الدوبامين يدفع إلى البحث عن مكافأة سريعة، ومع التكرار يصبح السلوك وسيلة لتهدئة التوتر أو الوحدة أو الملل، فتضعف القدرة على التوقف. فهم هذه الآلية لا يبرّر السلوك، لكنه يفصل بين قيمتك الذاتية وما يفعله الشخص الآخر.`}</p></div>
  <div class="grid two"><div><h3 style="color:var(--green)">${ic('check')} ما يُستحسن فعله</h3>${DO.map((d, i) => `<details class="flipc ok" style="--n:${i}"><summary>${d[0]}</summary><p class="small">${d[1]}</p></details>`).join('')}</div><div><h3 style="color:var(--orange)">✕ ما يُستحسن تجنّبه</h3>${DONT.map((d, i) => `<details class="flipc no" style="--n:${i}"><summary>${d[0]}</summary><p class="small">${d[1]}</p></details>`).join('')}</div></div>
  ${P.nvc === false ? '' : `<div class="card nvc"><h3>${ic('chat')} صغ رسالتك بالتواصل غير العنيف</h3><div class="grid two">${[['nv1', 'الملاحظة (دون حكم)', 'لاحظت أنك تبقى مستيقظاً على الهاتف حتى ساعة متأخرة'], ['nv2', 'شعوري', 'أشعر بالقلق والوحدة'], ['nv3', 'حاجتي', 'لأنني أحتاج القرب والثقة بيننا'], ['nv4', 'طلبي (واضح وممكن)', 'هل نتفق أن نضع الهواتف خارج الغرفة بعد 11؟']].map(f => `<label>${f[1]}<input class="in" id="${f[0]}" placeholder="${f[2]}"></label>`).join('')}</div><p class="nvout" id="nvout"></p><button class="btn ghost sm" type="button" id="nvcopy">${ic('copy')} انسخ رسالتي</button></div>
  `}<div class="card center"><h3>جلسة توجيه أسري</h3><p class="small muted">جلسة مع ${esc(B.person)} لفهم ما يحدث ووضع حدود صحية وخطة دعم.</p><a class="btn g" href="${T.wa('مرحباً، أرغب في حجز جلسة توجيه أسري ضمن ' + P.short + '.\n\nالاسم: \nصلتي بالشخص: \nالوقت المناسب: ')}" target="_blank" rel="noopener">${ic('wa')} احجز استشارة أسرية</a></div>`;

/* ---------- packages ---------- */
const PAY = P.pay || ['BaridiMob', 'CIB', 'Edahabia', 'Visa'];
const packages = () => `<div class="grid two" style="align-items:stretch">${[['free', 'الباقة المجانية', 'blue', ['العدّاد الذكي', 'التسجيل اليومي', 'زر النجدة SOS', 'التقييم الاستكشافي'], null], ['full', 'الباقة المتكاملة', 'purple', [`خطة ${P.days || 90} يوماً مخصّصة حسب تقييمك`, 'المكتبة الصوتية والتمارين الموجّهة', 'مختبر التخطيط SWOT / SMART / Eisenhower', 'مختبر تحليل الانتكاسات', 'جلسات متابعة مع الأخصائي']]].map(p => `<div class="card c-${p[2]}" style="border-top:5px solid var(--c)"><h3>${p[1]}</h3><ul class="dsm">${p[3].map(x => `<li>${x}</li>`).join('')}</ul>${p[0] === 'free' ? `<span class="tag c c-blue">مفعّلة لك الآن</span>` : `<a class="btn pu" href="${T.wa('مرحباً، أرغب في الاشتراك في الباقة المتكاملة لـ' + P.short + '.\n\nالاسم: \nالبريد الإلكتروني: \n\nأرجو إرسال التفاصيل والسعر.')}" target="_blank" rel="noopener">${ic('wa')} اطلب الباقة المتكاملة</a>`}</div>`).join('')}</div>
  <div class="card"><h3>وسائل الدفع المعتمدة</h3><div class="paybadges">${PAY.map(p => `<span>${p}</span>`).join('')}</div><p class="small muted" style="margin:6px 0 0">تفاصيل الدفع تُرسل في رسالة واتساب. لا نطلب أبداً كلمات السر أو رموز OTP.</p><a class="btn ghost sm" href="#services">الجلسات الفردية وأسعارها</a></div>`;

/* ---------- page ---------- */
V[P.id] = () => T.head(P.title, P.crumb || 'برنامج التعافي', P.lead) + `
<section class="band" style="padding-top:16px"><div class="wrap"><div class="prtop"><p class="small muted" style="margin:0">${ic('lock')} كل ما تكتبه هنا يبقى على جهازك.</p><button class="btn sos" type="button" id="prsos">SOS · أحتاج دعماً الآن</button></div><div id="prroot">${page(st('tab') || 'go')}</div></div></section>`;

function sos() {
  T.modal(`<div class="sosm"><h2>${ic('shield')} توقّف لحظة… الرغبة موجة وستمرّ</h2><ol class="sossteps">${(P.sos || ['<b>ابتعد</b> عن الشاشة والمكان الآن: قم، افتح الباب، اخرج من الغرفة.', '<b>تنفّس</b> مع الدائرة: شهيق 4 · زفير 6.', '<b>سمِّ</b> ما تشعر به: ملل؟ وحدة؟ ضغط؟', '<b>اتصل</b> بشخص داعم أو افعل نشاطاً بديلاً 10 دقائق.']).map(x => `<li>${x}</li>`).join('')}</ol><div class="bball on" id="sosb" style="margin:10px auto"><span id="sost">شهيق…</span></div>
    <p class="small muted">${esc(S.emergency)}</p><div class="row" style="justify-content:center"><a class="btn ghost sm" href="#recovery" data-sec="p2">ركوب موجة الرغبة (3 دقائق)</a><button class="btn p sm" type="button" id="sosok">${ic('check')} مرّت الموجة</button></div></div>`, true);
  const b = $('#sosb'); let ex = false; const iv = setInterval(() => { if (!document.body.contains(b)) return clearInterval(iv); ex = !ex; b.classList.toggle('ex', ex); $('#sost').textContent = ex ? 'زفير…' : 'شهيق…'; }, 5000);
  $('#sosok').onclick = () => { const L = st('sos') || []; L.push(new Date().toISOString()); put('sos', L.slice(-200)); T.hook('exercises', { kind: 'sos-used', program: P.id }); clearInterval(iv); T.closeModal(); T.toast('أحسنت. هذه خطوة تعافٍ حقيقية ✓'); T.sfx && T.sfx('chime'); };
  T.sfx && T.sfx('soft');
}

const rerender = tab => { put('tab', tab); $('#prroot').innerHTML = page(tab); wire(tab); };
function wire(tab) {
  const R = $('#prroot');
  R.onclick = e => { const b = e.target.closest('[data-tab2]'); if (b) { rerender(b.dataset.tab2); T.sfx && T.sfx('whoosh'); } };
  if (tab === 'go') {
    const sa = $('[data-start-a]');
    sa.onclick = () => { $('#prform').innerHTML = (P.form || formA)(); $('#prform').scrollIntoView({ behavior: 'smooth' }); P.wireForm && P.wireForm(); $('#pfa').onsubmit = e => { e.preventDefault(); const r = (P.result || resultA)(new FormData(e.target)); if (!r) return $('#pfaerr').textContent = 'أجب عن كل البنود من فضلك.'; put('resA', r); if (!st('start')) put('start', new Date().toISOString()); T.hook('results', { scale: P.code, total: r.score, max: r.max, label: r.level, wound: r.wound || null, program: P.id }); T.sfx && T.sfx('chime'); rerender('go'); setTimeout(() => { const c = $('.prres'); c && c.scrollIntoView({ behavior: 'smooth' }); }, 200); }; };
    P.wireIntro && P.wireIntro(rerender);
  }
  if (tab === 'dash') {
    const s0 = $('#prstart'); if (s0) s0.onclick = () => { put('start', new Date().toISOString()); rerender('dash'); };
    const m = $('#pcm'); if (m) { m.oninput = () => $('#pcmv').textContent = m.value; $('#pcu').oninput = () => $('#pcuv').textContent = $('#pcu').value;
      $('#pcsave').onclick = () => { const ci = st('checkins') || {}, slip = $('#pcs').checked; ci[today()] = { mood: +m.value, urge: +$('#pcu').value, slip }; put('checkins', ci); if (slip) put('lastSlip', new Date().toISOString()); T.hook('exercises', { kind: 'checkin', program: P.id, mood: +m.value, urge: +$('#pcu').value, slip }); T.sfx && T.sfx(slip ? 'soft' : 'chime'); rerender(slip ? 'lab' : 'dash'); if (slip) T.toast('لا بأس. لنحوّل الزلّة إلى درس'); }; }
    const ci = st('checkins') || {}, days = Array.from({ length: 14 }, (_, i) => new Date(Date.now() - (13 - i) * DAY).toISOString().slice(0, 10)), x = i => 10 + i * 20.7;
    $('#pcsv').innerHTML = days.map((d, i) => ci[d] ? `<rect x="${x(i) - 5}" y="${70 - ci[d].urge * 6}" width="10" height="${ci[d].urge * 6}" rx="3" fill="${ci[d].slip ? C.w : C.o}" opacity=".85"/>` : `<rect x="${x(i) - 5}" y="68" width="10" height="2" fill="#E3ECF6"/>`).join('') + `<text x="150" y="78" text-anchor="middle" font-size="8" fill="#8A9BB0">شدّة الرغبة · آخر 14 يوماً</text>`;
    $$('[data-task]').forEach(c => c.onchange = () => { const t = st('tasks') || {}; t[c.dataset.task] = c.checked; put('tasks', t); T.sfx && T.sfx(c.checked ? 'pop' : 'tick'); });
    $$('[data-gday]').forEach(b => b.onclick = () => { const G = st('smart') || [], g = G[+b.dataset.gday]; g.days = (g.days || []).concat(today()); put('smart', G); T.sfx && T.sfx('chime'); rerender('dash'); });
  }
  if (tab === 'plan') {
    const sw = () => st('swot') || { s: [], w: [], o: [], t: [] }, eq = () => st('eis') || { q1: [], q2: [], q3: [], q4: [] };
    const addSw = (k, v) => { v = (v || '').trim(); if (!v) return; const o = sw(); if (!o[k].includes(v)) o[k].push(v); put('swot', o); rerender('plan'); T.sfx && T.sfx('pop'); };
    $$('[data-swadd]').forEach(b => b.onclick = () => addSw(b.dataset.swadd, $(`[data-swin="${b.dataset.swadd}"]`).value));
    $$('[data-swsug]').forEach(b => b.onclick = () => addSw(b.dataset.swsug, b.dataset.v));
    $$('[data-swdel]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.swdel.split(':'), o = sw(); o[k].splice(+i, 1); put('swot', o); rerender('plan'); });
    const addE = (q, v) => { v = (v || '').trim(); if (!v) return; const o = eq(); o[q].push(v); put('eis', o); rerender('plan'); T.sfx && T.sfx('pop'); };
    $$('[data-eadd]').forEach(b => b.onclick = () => addE(b.dataset.eadd, $(`[data-ein="${b.dataset.eadd}"]`).value));
    $$('[data-efill]').forEach(b => b.onclick = () => { const o = eq(), q = EQ.find(x => x[0] === b.dataset.efill); o[q[0]] = q[4].slice(); put('eis', o); rerender('plan'); });
    $$('[data-edel]').forEach(b => b.onclick = () => { const [q, i] = b.dataset.edel.split(':'), o = eq(); o[q].splice(+i, 1); put('eis', o); rerender('plan'); });
    let sel = null; const move = (from, to) => { const [q, i] = from.split(':'), o = eq(); if (q === to) return; const [it] = o[q].splice(+i, 1); o[to].push(it); put('eis', o); rerender('plan'); T.sfx && T.sfx('whoosh'); };
    $$('.eisq li').forEach(li => { li.ondragstart = e => { e.dataTransfer.setData('text/plain', li.dataset.item); li.classList.add('drag'); }; li.onclick = e => { if (e.target.closest('button')) return; $$('.eisq li').forEach(x => x.classList.remove('sel')); sel = li.dataset.item; li.classList.add('sel'); }; });
    $$('.eisq').forEach(q => { q.ondragover = e => { e.preventDefault(); q.classList.add('over'); }; q.ondragleave = () => q.classList.remove('over'); q.ondrop = e => { e.preventDefault(); move(e.dataTransfer.getData('text/plain'), q.dataset.q); };
      q.addEventListener('click', e => { if (sel && !e.target.closest('li,button,input')) { move(sel, q.dataset.q); sel = null; } }); });
    $('#smf').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target), g = { s: d.get('s').trim(), m: d.get('m').trim(), a: d.get('a').trim(), r: d.get('r').trim(), t: d.get('t').trim(), n: Math.max(3, Math.min(90, +d.get('n') || 14)), days: [], at: new Date().toISOString() };
      if (!g.s || !g.m || !g.t) return T.toast('املأ على الأقل: المحدد، القابل للقياس، والزمن'); const G = st('smart') || []; G.push(g); put('smart', G); T.hook('exercises', { kind: 'smart-goal', program: P.id, goal: g.s }); T.toast('أُضيفت بطاقة الالتزام إلى لوحتك ✓'); T.sfx && T.sfx('unlock'); if (!st('start')) put('start', new Date().toISOString()); rerender('plan'); };
    $('#plprint').onclick = () => { const o = sw(), q = eq(), G = st('smart') || [];
      T.printDoc('الخطة العلاجية للتعافي', T.sheetHead('مختبر التخطيط وإدارة التعافي', 'Tabti Psy Wellness — الأخصائي النفسي TABTI Walid') +
        `<h2>مصفوفة SWOT</h2><table><tr>${['s', 'w'].map(k => `<th style="background:${C[k]};color:#fff">${SWN[k][0]}</th>`).join('')}</tr><tr>${['s', 'w'].map(k => `<td>${o[k].map(esc).join('<br>') || '<div class="ln"></div>'}</td>`).join('')}</tr><tr>${['o', 't'].map(k => `<th style="background:${C[k]};color:#fff">${SWN[k][0]}</th>`).join('')}</tr><tr>${['o', 't'].map(k => `<td>${o[k].map(esc).join('<br>') || '<div class="ln"></div>'}</td>`).join('')}</tr></table>
        <h2>مصفوفة أيزنهاور</h2><table><tr>${EQ.slice(0, 2).map(x => `<th style="background:${x[3]};color:#fff">${x[1]} — ${x[2]}</th>`).join('')}</tr><tr>${EQ.slice(0, 2).map(x => `<td>${q[x[0]].map(esc).join('<br>') || '<div class="ln"></div>'}</td>`).join('')}</tr><tr>${EQ.slice(2).map(x => `<th style="background:${x[3]};color:#fff">${x[1]} — ${x[2]}</th>`).join('')}</tr><tr>${EQ.slice(2).map(x => `<td>${q[x[0]].map(esc).join('<br>') || '<div class="ln"></div>'}</td>`).join('')}</tr></table>
        <h2>بطاقات الالتزام (SMART)</h2>${G.length ? `<table><tr><th>محدد</th><th>قياس</th><th>أدوات</th><th>القيمة</th><th>الزمن</th><th>التقدّم</th></tr>${G.map(g => `<tr><td>${esc(g.s)}</td><td>${esc(g.m)}</td><td>${esc(g.a)}</td><td>${esc(g.r)}</td><td>${esc(g.t)}</td><td class="c">${(g.days || []).length}/${g.n}</td></tr>`).join('')}</table>` : '<div class="ln"></div><div class="ln"></div>'}`, 'recovery-plan'); };
  }
  if (tab === 'lab') {
    const read = () => { const r = { at: new Date().toISOString() }; for (let i = 1; i <= 8; i++) r['rl' + i] = $('#rl' + i).value.trim(); return r; };
    $('#rlf').onsubmit = e => { e.preventDefault(); const r = read(); if (!r.rl1 && !r.rl6) return T.toast('اكتب الموقف والثغرة على الأقل'); const L = st('relapses') || []; L.push(r); put('relapses', L.slice(-50));
      const o = st('eis') || { q1: [], q2: [], q3: [], q4: [] }; if (r.rl7) o.q1.push('خطة: ' + r.rl7.slice(0, 70)); if (r.rl6) o.q4.push('سدّ الثغرة: ' + r.rl6.slice(0, 70)); put('eis', o);
      T.hook('exercises', { kind: 'relapse-analysis', program: P.id }); T.toast('حُفظ التقرير وحُدّثت مصفوفة أيزنهاور ✓'); T.sfx && T.sfx('chime'); rerender('lab'); };
    $('#rlprint').onclick = () => { const r = read(); T.printDoc('تحليل الانتكاسة', T.sheetHead('مختبر تحليل الانتكاسة', 'CBT / ACT — تحويل الزلّة إلى تعلّم') + `<table>${[['الموقف', r.rl1], ['الأفكار التلقائية', r.rl2], ['المشاعر', r.rl3], ['لحظة القرار', r.rl4], ['التبرير (الفكرة المُبيحة)', r.rl5], ['الثغرة', r.rl6], ['الخطة', r.rl7], ['جملة التعاطف مع الذات', r.rl8]].map(x => `<tr><th style="width:32%">${x[0]}</th><td>${esc(x[1]) || '<div class="ln"></div>'}</td></tr>`).join('')}</table>`, 'relapse-analysis'); };
  }
  if (tab === 'family') { const out = () => { const v = ['nv1', 'nv2', 'nv3', 'nv4'].map(i => $('#' + i).value.trim()); $('#nvout').textContent = v.some(Boolean) ? `${v[0] ? 'حين ' + v[0] + '، ' : ''}${v[1] ? v[1] + ' ' : ''}${v[2] ? v[2] + '. ' : ''}${v[3] || ''}` : ''; }; $$('.nvc input').forEach(i => i.oninput = out); $('#nvcopy').onclick = () => { out(); T.copyText($('#nvout').textContent); }; }
}
after[P.id] = () => { $('#prsos').onclick = sos; wire(st('tab') || 'go'); };
P.st = st; P.put = put;
};

/* ---------- generic home hub for a program ---------- */
T.progHub = h => `<section class="band prhub" id="${h.id}hub" style="--g1:${h.g[0]};--g2:${h.g[1]};--g3:${h.g[2]}"><div class="wrap"><div class="prhubg">
  <div class="rv"><span class="kicker" style="color:#fff;opacity:.9">${h.kicker}</span><h2>${h.title}</h2><p>${h.text}</p>
    <div class="prhs">${h.stats.map(x => `<div><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
    <div class="row"><a class="btn" href="#${h.id}" style="background:#fff;color:${h.g[1]}">${ic('compass')} ${h.cta}</a>${h.cta2 ? `<a class="btn prghost" href="#${h.id}" data-prtab="${h.id}:${h.cta2[1]}">${ic('heart')} ${h.cta2[0]}</a>` : ''}</div></div>
  <div class="prhubc rv">${h.minis.map((x, i) => `<a href="#${h.id}" class="prmini" style="--n:${i}"${x[3] ? ` data-prtab="${h.id}:${x[3]}"` : ''}>${ic(x[0])}<b>${x[1]}</b><small>${x[2]}</small></a>`).join('')}</div></div></div></section>`;
document.addEventListener('click', e => { const a = e.target.closest('[data-prtab]'); if (a) { const [id, tab] = a.dataset.prtab.split(':'); T.store.set(id + '_tab', tab); } });

/* ---------- program 1: problematic pornography use ---------- */
T.makeRecovery({ id: 'pr', code: 'PR-A', short: 'برنامج التعافي من الاستعمال الإشكالي للإباحية والعادة السرية',
  title: 'برنامج التعافي: من التحكم في السلوك إلى فهم الذات', lead: 'برنامج سرّي ومنظّم للتعامل مع الاستعمال الإشكالي للمحتوى الإباحي والعادة السرية، بلا لوم ولا وصم.',
  assessTitle: 'الاستعمال الإشكالي للمحتوى الإباحي والعادة السرية', assessDesc: 'التكرار، المحفّزات، المشاعر السابقة، والربط بجروح الطفولة الخمسة. 5 دقائق.' });
const MINI = id => [['compass', 'تقييم سرّي', 'نتيجة فورية وخطة مخصّصة', 'go'], ['pulse', 'لوحة المتابعة', 'عدّاد، تسجيل يومي، ومهام', 'dash'], ['grid', 'مختبر التخطيط', 'SWOT · أيزنهاور · SMART', 'plan'], ['layers', 'تحليل الانتكاسة', 'الزلّة درس لا فشل', 'lab'], ['heart', 'الأسرة والشريك', 'حدود صحية ودعم متوازن', 'family'], ['shield', 'زر النجدة SOS', 'الموجة تمرّ', 'go']];
const ph = V.home; V.home = () => ph().replace('<section class="band ttree"', T.progHub({ id: 'pr', g: ['#4A1653', '#6D2077', '#1B5E91'], kicker: 'منصة التعافي · برنامج سرّي بلا لوم ولا وصم', title: 'من التحكم في السلوك إلى فهم الذات', text: 'منصة للتعافي من الاستعمال الإشكالي للإباحية والعادة السرية: نفهم المحفّزات، نصل إلى الجرح الذي يحرّك السلوك، ونبني حياة أكثر حرية خطوة بخطوة.', stats: [['90', 'يوماً لخطة مخصّصة'], ['SOS', 'زر نجدة في كل لحظة'], ['100%', 'سرّي على جهازك']], cta: 'ابدأ التقييم السرّي', cta2: ['للزوجة والأهل', 'family'], minis: MINI('pr') }) + '<section class="band ttree"');
const psv = V.services; V.services = () => psv().replace('<a class="card rv recsv" href="#recovery">', `<a class="card rv recsv" href="#pr" style="background:linear-gradient(135deg,#F3ECF8,#fff)">${T.icBox('lock', 'purple')}<div><h3 style="margin:0">برنامج التعافي من الإباحية والعادة السرية</h3><p class="small muted" style="margin:4px 0 0">تقييم سرّي، خطة 90 يوماً، SOS، ومختبر التخطيط.</p></div></a><a class="card rv recsv" href="#recovery">`);
T.progMini = MINI;
})();
