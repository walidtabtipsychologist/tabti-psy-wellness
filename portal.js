/* «مساحتي العلاجية»: client portal with first-month full access, age-adaptive dashboard, recommended track + all tracks open,
   fillable/printable worksheets, pre/post progress, WhatsApp share. subscriptionTier is future-ready for paid tiers/codes. */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const DAY = 864e5, TRIAL = 30;
const AGES = [['child', 'طفل (6–12)', 'heart', 'orange'], ['teen', 'مراهق (13–17)', 'bulb', 'green'], ['adult', 'بالغ (+18)', 'pulse', 'blue']];
const CONCERNS = [['anx', 'القلق والتوتر'], ['dep', 'الحزن وفقدان الطاقة'], ['stress', 'الضغط اليومي والإرهاق'], ['wounds', 'جروح الطفولة والعلاقات'], ['emo', 'الغضب وتنظيم الانفعالات'], ['self', 'تقدير الذات'], ['sleep', 'النوم'], ['child', 'صعوبات طفلي (لولي الأمر)'], ['grow', 'أريد أن أفهم نفسي أكثر']];
const TRACKS = [
  { k: 'cbt', t: 'العلاج المعرفي السلوكي', s: 'TCC', c: 'blue', i: 'bulb', d: 'سجلّ الأفكار، التشوّهات المعرفية، ومراقبة المزاج اليومي.' },
  { k: 'act', t: 'القبول والالتزام', s: 'ACT', c: 'green', i: 'leaf', d: 'بوصلة القيم، فكّ الاندماج، وتأمّل واعٍ بمؤقّت.' },
  { k: 'schema', t: 'العلاج بالمخططات', s: 'Schema', c: 'purple', i: 'layers', d: 'الجروح الخمسة، المخططات، الأنماط، وتقوية الراشد السليم.' },
  { k: 'art', t: 'الفن والاسترخاء الجسدي', s: 'Art & Somatic', c: 'orange', i: 'wind', d: 'لوحة رسم حرة، التنفّس البطني، واسترخاء جاكوبسون المتدرّج.' }
];
const REC = { anx: 'cbt', dep: 'cbt', stress: 'art', wounds: 'schema', emo: 'act', self: 'schema', sleep: 'art', child: 'art', grow: 'act' };
const recTrack = p => p.age === 'child' ? 'art' : p.age === 'teen' && ['anx', 'stress', 'emo'].includes(p.concern) ? 'act' : REC[p.concern] || 'cbt';
const prof = () => T.store.get('profile');
const daysLeft = p => p && p.trialEnd ? Math.max(0, Math.ceil((new Date(p.trialEnd) - Date.now()) / DAY)) : 0;
T.access = () => { const p = prof(); if (!p) return 'public'; return p.subscriptionTier === 'free_trial_month_1' && daysLeft(p) > 0 ? 'full' : (p.subscriptionTier || 'free'); };

/* ---------- ClientSignUpModal ---------- */
function signup(then) {
  T.modal(`<div class="supm"><div class="suhead">${T.icBox('heart', 'blue')}<div><h2 style="margin:0">افتح مساحتك العلاجية مجاناً</h2><p class="small muted" style="margin:4px 0 0">دخول فوري بصلاحية الوصول الشامل لكل البرامج والتمارين خلال شهرك الأول. بلا كود تفعيل.</p></div></div>
  <form id="suf" novalidate><div class="grid two"><label>الاسم<input class="in" id="sun" required maxlength="40" autocomplete="given-name"></label><label>البريد الإلكتروني (اختياري)<input class="in" id="sue" type="email" maxlength="120" dir="ltr" autocomplete="email"></label></div>
    <p class="f">الفئة العمرية</p><div class="brole">${AGES.map(a => `<label class="c-${a[3]}"><input type="radio" name="age" value="${a[0]}"><span>${ic(a[2])}${a[1]}</span></label>`).join('')}</div>
    <label>الاهتمام أو الصعوبة الأساسية<select class="in" id="suc"><option value="">اختر…</option>${CONCERNS.map(c => `<option value="${c[0]}">${c[1]}</option>`).join('')}</select></label>
    <label class="chk"><input type="checkbox" id="suok"><span>أفهم أن التمارين للمساعدة الذاتية ولا تعوّض الجلسة مع مختص، وأن بياناتي تُحفظ على جهازي.</span></label>
    <p class="err" id="suerr"></p><button class="btn p" type="submit">${ic('check')} ادخل مساحتي الآن</button></form></div>`, true);
  $('#suf').onsubmit = e => {
    e.preventDefault(); const n = $('#sun').value.trim(), em = $('#sue').value.trim(), age = ($('#suf input[name=age]:checked') || {}).value, c = $('#suc').value, err = $('#suerr');
    if (n.length < 2) return err.textContent = 'اكتب اسمك.'; if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return err.textContent = 'تحقّق من البريد الإلكتروني.';
    if (!age) return err.textContent = 'اختر الفئة العمرية.'; if (!c) return err.textContent = 'اختر الاهتمام الأساسي.'; if (!$('#suok').checked) return err.textContent = 'يرجى تأكيد الفقرة الأخيرة.';
    const old = prof() || {}, now = new Date();
    const p = Object.assign({}, old, { name: n, email: em || old.email || '', age, concern: c, via: old.via || 'local', at: old.at || now.toISOString(),
      subscriptionTier: old.subscriptionTier || 'free_trial_month_1', trialStart: old.trialStart || now.toISOString(), trialEnd: old.trialEnd || new Date(+now + TRIAL * DAY).toISOString() });
    T.store.set('profile', p); T.store.set('age', age === 'child' ? 'child' : age);
    T.hook('register', { kind: 'client-signup', email: p.email, name: n, age, concern: c, tier: p.subscriptionTier, trialEnd: p.trialEnd });
    T.closeModal(); T.sfx && T.sfx('unlock'); (then || (() => { location.hash = '#me'; T.route(); }))();
  };
}
T.signup = signup;

/* ---------- worksheet helpers ---------- */
const WS = () => T.store.get('ws') || [];
function saveWS(rec) { const L = WS(); rec.id = rec.id || Date.now().toString(36); rec.at = new Date().toISOString(); L.push(rec); T.store.set('ws', L.slice(-200)); T.hook('exercises', { kind: 'worksheet', track: rec.track, title: rec.title, pre: rec.pre, post: rec.post }); T.toast('حُفظ في دفترك ✓'); T.sfx && T.sfx('chime'); paintProgress(); }
const summary = r => [r.title, ...r.fields.filter(f => f[1]).map(f => `${f[0]}: ${f[1]}`), r.pre != null ? `الحالة قبل: ${r.pre}/100 · بعد: ${r.post}/100` : ''].filter(Boolean).join('\n');
const printWS = r => T.printDoc(r.title, T.sheetHead(r.title, 'دفتر التمارين · ' + (TRACKS.find(t => t.k === r.track) || {}).t) + `<table>${r.fields.map(f => `<tr><th style="width:34%">${esc(f[0])}</th><td>${esc(f[1]) || '<div class="ln"></div><div class="ln"></div>'}</td></tr>`).join('')}${r.pre != null ? `<tr><th>الحالة قبل / بعد (0–100)</th><td>${r.pre} ← ${r.post}</td></tr>` : ''}</table>`, 'worksheet');
const shareWS = r => window.open(B.whatsapp + '?text=' + encodeURIComponent('تمرين من مساحتي العلاجية — ' + (prof() || {}).name + '\n\n' + summary(r)), '_blank', 'noopener');
const prepost = id => `<div class="pp"><label>حالتي قبل التمرين: <b data-v="${id}a">50</b>/100<input type="range" min="0" max="100" step="5" value="50" data-pp="${id}a"></label><label>حالتي بعد التمرين: <b data-v="${id}b">50</b>/100<input type="range" min="0" max="100" step="5" value="50" data-pp="${id}b"></label></div>`;
const actions = id => `<div class="row wsact"><button class="btn p sm" type="button" data-save="${id}">${ic('check')} احفظ في دفتري</button><button class="btn ghost sm" type="button" data-print="${id}">${ic('print')} تصدير PDF للطباعة A4</button><button class="btn g sm" type="button" data-share="${id}">${ic('wa')} شارك مع الأخصائي</button></div>`;

/* forms: id → {title, track, fields:[[label, id, type, opts]], pp:true} */
const DIST = ['التهويل', 'الكل أو لا شيء', 'قراءة الأفكار', 'التنبؤ بالمستقبل', 'التعميم المفرط', 'التصفية الذهنية', 'عبارات «يجب»', 'التسمية', 'الشخصنة', 'الاستدلال العاطفي'];
const FORMS = {
  tr: { title: 'سجلّ الأفكار التلقائية', track: 'cbt', pp: true, f: [['الموقف', 'trs', 'ta'], ['الفكرة التلقائية', 'trt', 'in'], ['الانفعال وشدّته', 'tre', 'in'], ['التشوّه المعرفي', 'trd', 'sel', DIST], ['أدلة مع الفكرة', 'trf', 'ta'], ['أدلة ضدّ الفكرة', 'trg', 'ta'], ['الفكرة المتوازنة', 'trb', 'ta']] },
  df: { title: 'تمرين فكّ الاندماج', track: 'act', pp: true, f: [['الفكرة المزعجة كما هي', 'dfa', 'in'], ['«أنا ألاحظ أن لدي فكرة أن…»', 'dfb', 'in', null, 'auto'], ['ماذا تفعل لي هذه الفكرة؟ هل تقرّبني من قيمي؟', 'dfc', 'ta'], ['خطوة صغيرة نحو ما يهمّني رغم وجود الفكرة', 'dfd', 'in']] },
  ha: { title: 'رسالة الراشد السليم', track: 'schema', pp: true, f: [['الموقف الذي أيقظ الجرح', 'has', 'ta'], ['الجرح / المخطط', 'haw', 'sel', 'SCH'], ['ما الذي يحتاجه الطفل الذي فيّ الآن؟', 'han', 'ta'], ['رسالة من الراشد السليم إليه (بلطف وحزم)', 'ham', 'ta'], ['تصرّف صحي واحد سأقوم به', 'haa', 'in']] },
  ar: { title: 'تأمّل ما بعد الرسم', track: 'art', pp: true, f: [['ماذا رسمت؟', 'ara', 'in'], ['ما الشعور الذي يحمله الرسم؟', 'arb', 'in'], ['لو تكلّم الرسم، ماذا سيقول؟', 'arc', 'ta']] }
};
const field = f => { const [l, id, type, opts] = f; const o = opts === 'SCH' ? (T.SCHEMA ? T.SCHEMA.MAP.map(m => 'جرح ' + m.w + ' · ' + m.sch[0]) : []) : opts;
  return `<label>${l}${type === 'ta' ? `<textarea class="in" id="${id}" rows="2" maxlength="600"></textarea>` : type === 'sel' ? `<select class="in" id="${id}"><option value="">اختر…</option>${o.map(x => `<option>${esc(x)}</option>`).join('')}</select>` : `<input class="in" id="${id}" maxlength="200">`}</label>`; };
const formHTML = k => { const F = FORMS[k]; return `<div class="card wsf" data-form="${k}"><h3>${ic('doc')} ${F.title}</h3>${F.f.map(field).join('')}${F.pp ? prepost(k) : ''}${actions(k)}</div>`; };
const readForm = k => { const F = FORMS[k]; return { track: F.track, title: F.title, fields: F.f.map(f => [f[0], ($('#' + f[1]) || {}).value ? $('#' + f[1]).value.trim() : '']), pre: F.pp ? +$(`[data-pp="${k}a"]`).value : null, post: F.pp ? +$(`[data-pp="${k}b"]`).value : null }; };

/* ---------- track panels ---------- */
const VALUES = ['الأسرة', 'العلاقات الحميمة', 'الصداقة', 'العمل / الدراسة', 'التعلّم والنمو', 'الصحة والجسد', 'الروحانية والمعنى', 'المساهمة في المجتمع'];
const PMR = [['اليدين والذراعين', 'اقبض يديك بقوة'], ['الكتفين', 'ارفع كتفيك نحو أذنيك'], ['الوجه', 'اضغط عينيك وشفتيك'], ['العنق', 'اضغط رأسك بلطف إلى الخلف'], ['البطن', 'شدّ عضلات البطن'], ['الفخذين', 'اضغط ركبتيك معاً'], ['القدمين', 'اثنِ أصابع قدميك نحو الأسفل']];
const panel = {
  cbt: () => `${formHTML('tr')}<div class="card"><h3>${ic('pulse')} مراقبة المزاج اليومي</h3><label>مزاجي اليوم: <b id="mdv">50</b>/100<input type="range" id="md" min="0" max="100" step="5" value="50"></label><input class="in" id="mdn" maxlength="120" placeholder="كلمة عن يومك (اختياري)"><div class="row"><button class="btn p sm" id="mdsave" type="button">${ic('check')} سجّل مزاج اليوم</button></div><svg id="mdsv" viewBox="0 0 300 90" class="mdsv" aria-label="مزاج آخر 14 يوماً"></svg></div>`,
  act: () => `<div class="card"><h3>${ic('compass')} بوصلة القيم</h3><p class="small muted">لكل مجال: ما أهميته لك؟ وإلى أيّ حدّ عشت وفقه هذا الأسبوع؟ (0–10)</p><div class="vcgrid">${VALUES.map((v, i) => `<div class="vcrow"><b>${v}</b><label class="small">الأهمية <input type="range" min="0" max="10" value="5" data-vi="${i}"></label><label class="small">العيش وفقه <input type="range" min="0" max="10" value="5" data-vl="${i}"></label></div>`).join('')}</div><svg id="vcsv" viewBox="-130 -130 260 260" class="vcsv" aria-label="بوصلة القيم"></svg><div class="row"><button class="btn p sm" id="vcsave" type="button">${ic('check')} احفظ البوصلة</button><button class="btn ghost sm" id="vcprint" type="button">${ic('print')} طباعة A4</button></div></div>
    ${formHTML('df')}
    <div class="card mtimer"><h3>${ic('wind')} تأمّل واعٍ: لاحظ وتنفّس</h3><div class="mring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="mbg"/><circle cx="60" cy="60" r="52" class="mfg" id="mfg" pathLength="1"/></svg><span id="mtt">03:00</span></div><div class="row" style="justify-content:center">${[1, 3, 5].map(m => `<button class="btn ghost sm" type="button" data-min="${m}">${m} د</button>`).join('')}<button class="btn g sm" id="mgo" type="button">ابدأ</button></div><p class="small muted center" id="mtip">اجلس مستقيماً، ولاحظ أنفاسك دون أن تغيّرها.</p></div>`,
  schema: () => `<div class="smap">${(T.SCHEMA ? T.SCHEMA.MAP : []).map((m, i) => `<div class="smc c-${m.c}" style="--n:${i}"><div class="smh"><b>جرح ${m.w}</b><span>قناع ${m.mask}</span></div><div class="tags">${m.sch.map(s => `<span class="tag c c-${m.c}">${s}</span>`).join('')}</div><p class="small"><b>أسلوب التكيّف:</b> ${m.cope}</p></div>`).join('')}</div>
    <div class="card"><h3>${ic('layers')} بطاقات الأنماط: من يتكلّم فيك الآن؟</h3><div class="modecards">${(T.SCHEMA ? T.SCHEMA.MODES : []).flatMap(g => g[2].map(x => [g[1], x])).map((x, i) => `<button type="button" class="modec c-${x[0]}" style="--n:${i}">${esc(x[1])}</button>`).join('')}</div><p class="small muted" id="modetip">اضغط على البطاقة التي تشبه حالتك الآن.</p></div>
    ${formHTML('ha')}<a class="btn ghost sm" href="#schema">صفحة العلاج بالمخططات الكاملة ←</a>`,
  art: () => `<div class="card"><h3>${ic('eye')} لوحة التعبير الحرّ</h3><div class="pcv"><canvas id="pcv" aria-label="لوحة رسم"></canvas></div><div class="row pcvtools">${['#1B5E91', '#F39200', '#5B9E38', '#6D2077', '#D64545', '#E0A800', '#173B5C'].map((c, i) => `<button type="button" class="pcol${i ? '' : ' on'}" data-col="${c}" style="background:${c}" aria-label="لون"></button>`).join('')}<label class="small">السُّمك<input type="range" id="pcw" min="2" max="30" value="8"></label><button class="btn ghost sm" type="button" id="pcer">ممحاة</button><button class="btn ghost sm" type="button" id="pcclr">مسح</button><button class="btn p sm" type="button" id="pcsave">${ic('check')} احفظ الرسم</button></div><a class="small" href="#art">الأدوات الكاملة في صفحة العلاج بالفن ←</a></div>
    ${formHTML('ar')}
    <div class="card"><h3>${ic('wind')} التنفّس البطني</h3><div class="belly"><div class="bl" id="bl"></div><span id="blt">اضغط ابدأ</span></div><div class="row" style="justify-content:center"><button class="btn g sm" id="blgo" type="button">ابدأ دقيقتين</button></div><p class="small muted center">ضع يدك على بطنك: شهيق 4 ثوانٍ يرتفع فيه البطن، زفير 6 ثوانٍ ينخفض فيه.</p></div>
    <div class="card"><h3>${ic('pulse')} الاسترخاء العضلي المتدرّج (جاكوبسون)</h3><ol class="pmr" id="pmr">${PMR.map((p, i) => `<li data-i="${i}"><b>${p[0]}</b><span>${p[1]}</span><i></i></li>`).join('')}</ol><div class="row"><button class="btn g sm" id="pmrgo" type="button">ابدأ الجولة الموجّهة</button><span class="small muted" id="pmrt"></span></div><p class="small muted">لكل مجموعة: شدّ 5 ثوانٍ، ثم أرخِ 10 ثوانٍ ولاحظ الفرق. تجنّب شدّ أيّ منطقة مصابة أو مؤلمة.</p></div>`
};
const kidsCorner = () => `<div class="card kids"><h3>${ic('heart')} ركن الصغار</h3><div class="kgrid"><a href="#art" class="kbox c-orange">${ic('eye')}<b>ارسم مشاعرك</b></a><a href="#waiting" class="kbox c-green">${ic('bulb')}<b>ألعاب الانتباه</b></a><a href="#breathe" class="kbox c-blue">${ic('wind')}<b>تنفّس البالون</b></a><a href="#wounds" class="kbox c-purple">${ic('book')}<b>قصص مصوّرة</b></a></div>
  <details class="parent"><summary><b>${ic('shield')} مساحة وليّ الأمر</b></summary><ul class="small"><li>اجلس مع طفلك أثناء الأنشطة وشجّعه على الجهد لا النتيجة.</li><li>الرسم ليس اختباراً: اسأله «احكِ لي عن رسمتك» بدل التفسير.</li><li>جلسات قصيرة (10–15 دقيقة) أفضل من جلسة طويلة.</li><li>إذا لاحظت تغيّراً مستمراً في النوم أو الأكل أو اللعب أو المدرسة، <a href="#services">احجز استشارة</a>.</li></ul></details></div>`;

/* ---------- progress ---------- */
function paintProgress() {
  const box = $('#mepro'); if (!box) return; const L = WS();
  const by = TRACKS.map(t => [t, L.filter(x => x.track === t.k)]);
  const withPP = L.filter(x => x.pre != null), avg = withPP.length ? Math.round(withPP.reduce((s, x) => s + (x.post - x.pre), 0) / withPP.length) : 0;
  box.innerHTML = `<div class="metiles">${by.map(([t, l], i) => `<button type="button" class="metile c-${t.c}" data-tab="${t.k}" style="--n:${i}">${ic(t.i)}<b>${l.length}</b><span>${t.s}</span></button>`).join('')}<div class="metile c-green">${ic('pulse')}<b dir="ltr">${avg > 0 ? '+' : ''}${avg}</b><span>متوسط التحسّن بعد التمارين</span></div></div>
  ${L.length ? `<div class="table-wrap" style="margin-top:12px"><table class="tbl"><tr><th>التمرين</th><th>المسار</th><th>قبل ← بعد</th><th>التاريخ</th><th></th></tr>${L.slice(-10).reverse().map(r => `<tr><td>${esc(r.title)}</td><td>${esc((TRACKS.find(t => t.k === r.track) || {}).s || '')}</td><td>${r.pre != null ? `${r.pre} ← <b style="color:${r.post < r.pre ? HEX.orange : HEX.green}">${r.post}</b>` : '—'}</td><td>${new Date(r.at).toLocaleDateString('ar-DZ')}</td><td class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn ghost sm" type="button" data-rp="${r.id}" aria-label="طباعة">${ic('print')}</button><button class="btn ghost sm" type="button" data-rs="${r.id}" aria-label="مشاركة">${ic('wa')}</button></td></tr>`).join('')}</table></div>` : '<p class="small muted">لم تحفظ أيّ تمرين بعد. ابدأ بالمسار الموصى به لك.</p>'}`;
}

/* ---------- dashboard ---------- */
const landing = () => T.head('مساحتي العلاجية', 'مساحتي', 'افتح حسابك مجاناً واحصل على وصول شامل لكل البرامج والتمارين خلال شهرك الأول.') + `
<section class="band" style="padding-top:20px"><div class="wrap"><div class="card mehero"><div class="mhv" aria-hidden="true"><span></span><span></span><span></span>${T.icBox('heart', 'blue')}</div><div><h2 style="margin:0 0 6px">مساحة شخصية تتطوّر معك</h2><ul class="dsm small"><li>مسار موصى به حسب عمرك واهتمامك، وكل المسارات مفتوحة للتصفّح.</li><li>أوراق عمل تملؤها وتحفظها وتطبعها A4 وتشاركها مع الأخصائي.</li><li>تتبّع حالتك قبل التمرين وبعده (0–100).</li><li>شهرك الأول: وصول شامل مجاني، بلا كود تفعيل.</li></ul><div class="row"><button class="btn o" type="button" id="meopen">${ic('lock')} افتح حسابك مجاناً</button></div></div></div>${T.planBlock ? T.planBlock() : ''}</div></section>`;
V.me = () => {
  const p = prof(); if (!p || !p.age) return landing();
  const rk = recTrack(p), tr = TRACKS.find(t => t.k === rk), left = daysLeft(p), full = T.access() === 'full', tab = T.store.get('me_tab') || rk;
  return `<section class="mewel age-${p.age}"><div class="wrap"><div class="mewrow"><div><span class="kicker">مساحتي العلاجية</span><h1>أهلاً ${esc(p.name.split(' ')[0])} ${p.age === 'child' ? '🌈' : ''}</h1></div><button class="btn ghost sm" type="button" id="meedit">${ic('compass')} تعديل ملفي</button></div>
    ${full ? `<div class="mebadge">${ic('check')}<span>أهلاً بك! حسابك مفعّل بصلاحية الوصول الشامل لجميع البرامج والتمارين خلال شهرك الأول.</span><small>${left} يوماً متبقياً</small></div>` : `<div class="mebadge off">${ic('lock')}<span>انتهى شهرك الأول المجاني. ما زالت مساحتك وتمارينك المحفوظة متاحة لك.</span></div>`}</div></section>
<section class="band" style="padding-top:16px"><div class="wrap">
  <a class="card merec c-${tr.c}" href="#me" data-tab="${rk}">${T.icBox(tr.i, tr.c)}<div><span class="kicker">مسارك الموصى به</span><h2 style="margin:2px 0">${tr.t} <small>(${tr.s})</small></h2><p class="small muted" style="margin:0">${tr.d} · مقترح حسب عمرك واهتمامك: ${esc((CONCERNS.find(c => c[0] === p.concern) || [, ''])[1])}</p></div><span class="btn p sm">ابدأ</span></a>
  ${p.age === 'child' ? kidsCorner() : ''}
  ${T.apptBlock ? T.apptBlock() : ''}
  ${T.store.get('plan') ? T.planBlock() : `<div class="card mewait"><div class="mwi">${ic('layers')}</div><div><h3 style="margin:0 0 4px">برنامجك العلاجي من الأخصائي</h3><p class="small muted" style="margin:0 0 10px">احجز موعدك وتواصل مع ${esc(B.person)}. بعد الجلسة يجهّز لك برنامجك (تمارين ومقاييس ومتابعة) ويرسل لك رابطاً، فتجده هنا جاهزاً تمارسه مباشرة من المنصة.</p><div class="row"><a class="btn o sm" href="#services">${ic('chat')} احجز موعدك</a><input class="in" id="mecode2" placeholder="أو الصق رابط برنامجك هنا" dir="ltr" style="flex:1;min-width:170px"><button class="btn p sm" type="button" id="meok2">تفعيل</button></div></div></div>`}
  <h2 style="margin-top:22px">كل المسارات مفتوحة لك</h2>
  <div class="fqtabs metabs" role="tablist">${TRACKS.map(t => `<button type="button" role="tab" data-tab="${t.k}" class="${t.k === tab ? 'on' : ''}" style="--c:${HEX[t.c]}">${ic(t.i)}<span>${t.t}</span>${t.k === rk ? '<em>موصى به</em>' : ''}</button>`).join('')}</div>
  <div id="mepanel" class="mepanel">${panel[tab]()}</div>
  <h2 style="margin-top:26px">${ic('pulse')} تقدّمي ودفتر تماريني</h2><div id="mepro"></div>
  <p class="small muted" style="margin-top:16px">بياناتك محفوظة على هذا الجهاز. مشاركة التمرين مع الأخصائي تتمّ فقط عندما تضغط زر المشاركة. هذه التمارين للمساعدة الذاتية ولا تعوّض الجلسة مع مختص.</p>
</div></section>`;
};

let timers = [];
const clearTimers = () => { timers.forEach(t => { clearInterval(t); clearTimeout(t); }); timers = []; };
function wirePanel(k) {
  clearTimers(); const P = $('#mepanel');
  $$('[data-pp]', P).forEach(r => r.oninput = () => { $(`[data-v="${r.dataset.pp}"]`, P).textContent = r.value; });
  P.onclick = e => { const b = e.target.closest('[data-save],[data-print],[data-share]'); if (!b) return; const k2 = b.dataset.save || b.dataset.print || b.dataset.share, r = readForm(k2);
    if (b.dataset.save) { if (!r.fields.some(f => f[1])) return T.toast('املأ خانة واحدة على الأقل'); saveWS(r); } else if (b.dataset.print) printWS(r); else shareWS(r); };
  const dfa = $('#dfa'); if (dfa) dfa.oninput = () => { $('#dfb').value = dfa.value ? 'أنا ألاحظ أن لدي فكرة أن ' + dfa.value : ''; };
  if (k === 'cbt') { const M = () => T.store.get('mood') || {}; const draw = () => { const m = M(), days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * DAY).toISOString().slice(0, 10); return [d, m[d] ? m[d].v : null]; }); const pts = days.map((d, i) => d[1] == null ? null : [10 + i * 20.7, 80 - d[1] * .7]).filter(Boolean);
      $('#mdsv').innerHTML = `<line x1="10" x2="290" y1="45" y2="45" stroke="#E3ECF6" stroke-dasharray="3 3"/>${pts.length > 1 ? `<path d="M${pts.map(p => p.join(' ')).join(' L')}" fill="none" stroke="${HEX.blue}" stroke-width="2.5" stroke-linejoin="round" class="tline" pathLength="1"/>` : ''}${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${HEX.orange}"/>`).join('')}${pts.length ? '' : '<text x="150" y="50" text-anchor="middle" font-size="11" fill="#8A9BB0">سجّل مزاجك يومياً لترى المنحنى</text>'}`; };
    $('#md').oninput = e => { $('#mdv').textContent = e.target.value; };
    $('#mdsave').onclick = () => { const m = M(); m[new Date().toISOString().slice(0, 10)] = { v: +$('#md').value, n: $('#mdn').value.trim() }; T.store.set('mood', m); T.hook('exercises', { kind: 'mood', value: +$('#md').value }); draw(); T.toast('سُجّل مزاج اليوم ✓'); T.sfx && T.sfx('pop'); };
    draw(); }
  if (k === 'act') {
    const V0 = T.store.get('values') || {}; $$('[data-vi]').forEach(r => { if (V0.i) r.value = V0.i[+r.dataset.vi]; }); $$('[data-vl]').forEach(r => { if (V0.l) r.value = V0.l[+r.dataset.vl]; });
    const read = () => ({ i: $$('[data-vi]').map(r => +r.value), l: $$('[data-vl]').map(r => +r.value) });
    const draw = () => { const v = read(), n = VALUES.length, pt = (val, j) => { const a = -Math.PI / 2 + j * 2 * Math.PI / n, r = val * 10; return [Math.cos(a) * r, Math.sin(a) * r]; };
      const poly = arr => arr.map((x, j) => pt(x, j).map(z => z.toFixed(1)).join(',')).join(' ');
      $('#vcsv').innerHTML = [2, 4, 6, 8, 10].map(r => `<circle r="${r * 10}" fill="none" stroke="#E3ECF6"/>`).join('') + VALUES.map((t, j) => { const [x, y] = pt(11.8, j); return `<text x="${x}" y="${y}" font-size="8.5" text-anchor="middle" dominant-baseline="middle" fill="#5B6B80">${t}</text>`; }).join('') + `<polygon points="${poly(v.i)}" fill="${HEX.green}" fill-opacity=".18" stroke="${HEX.green}" stroke-width="2"/><polygon points="${poly(v.l)}" fill="${HEX.blue}" fill-opacity=".18" stroke="${HEX.blue}" stroke-width="2" stroke-dasharray="4 3"/>`; };
    $$('[data-vi],[data-vl]').forEach(r => r.oninput = draw); draw();
    $('#vcsave').onclick = () => { const v = read(); T.store.set('values', v); const gaps = VALUES.map((t, j) => [t, v.i[j] - v.l[j]]).sort((a, b) => b[1] - a[1]); saveWS({ track: 'act', title: 'بوصلة القيم', fields: VALUES.map((t, j) => [t, `الأهمية ${v.i[j]}/10 · العيش وفقها ${v.l[j]}/10`]).concat([['أكبر فجوة', gaps[0][0]]]), pre: null, post: null }); };
    $('#vcprint').onclick = () => { const v = read(); T.printDoc('بوصلة القيم', T.sheetHead('بوصلة القيم (ACT)', 'الأهمية والعيش وفق القيمة 0–10') + `<table><tr><th>المجال</th><th>الأهمية</th><th>العيش وفقها</th><th>الفجوة</th></tr>${VALUES.map((t, j) => `<tr><td>${t}</td><td class="c">${v.i[j]}</td><td class="c">${v.l[j]}</td><td class="c">${v.i[j] - v.l[j]}</td></tr>`).join('')}</table><h2>خطوة صغيرة هذا الأسبوع نحو المجال ذي الفجوة الأكبر</h2><div class="ln"></div><div class="ln"></div>`, 'values-compass'); };
    let secs = 180, left = 180, iv = 0; const show = () => { $('#mtt').textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); $('#mfg').style.strokeDashoffset = 1 - (secs - left) / secs; };
    const TIPS = ['اجلس مستقيماً، ولاحظ أنفاسك دون أن تغيّرها.', 'إذا شرد ذهنك، فهذا طبيعي. لاحظ أين ذهب، وعُد بلطف إلى النفس.', 'لاحظ الأصوات من حولك دون أن تحكم عليها.', 'لاحظ أفكارك كأنها سحب تمرّ في السماء.', 'لاحظ إحساس جسدك على الكرسي.'];
    $$('[data-min]').forEach(b => b.onclick = () => { clearInterval(iv); secs = left = +b.dataset.min * 60; show(); $('#mgo').textContent = 'ابدأ'; });
    $('#mgo').onclick = () => { if (iv) { clearInterval(iv); iv = 0; $('#mgo').textContent = 'تابع'; return; } $('#mgo').textContent = 'إيقاف مؤقت'; T.sfx && T.sfx('soft');
      iv = setInterval(() => { left--; show(); if (left % 30 === 0) $('#mtip').textContent = TIPS[Math.floor((secs - left) / 30) % TIPS.length]; if (left <= 0) { clearInterval(iv); iv = 0; T.sfx && T.sfx('chime'); $('#mgo').textContent = 'ابدأ'; T.hook('exercises', { kind: 'mindfulness', minutes: secs / 60 }); T.toast('أحسنت، انتهى التأمّل'); } }, 1000); timers.push(iv); };
    show();
  }
  if (k === 'schema') $$('.modec').forEach(b => b.onclick = () => { $$('.modec').forEach(x => x.classList.toggle('on', x === b)); $('#modetip').textContent = /الراشد/.test(b.textContent) ? 'رائع: الراشد السليم حاضر. ماذا سيختار الآن؟' : `لاحظت «${b.textContent}». ماذا يحتاج الطفل الذي فيك الآن؟ جرّب رسالة الراشد السليم أدناه.`; T.sfx && T.sfx('pop'); });
  if (k === 'art') {
    const cv = $('#pcv'), ctx = cv.getContext('2d'); let col = '#1B5E91', erase = false, draw = false, last = null;
    const fit = () => { const r = cv.parentElement.getBoundingClientRect(), d = devicePixelRatio || 1, img = cv.width ? ctx.getImageData(0, 0, cv.width, cv.height) : null; cv.width = r.width * d; cv.height = r.width * .62 * d; cv.style.height = r.width * .62 + 'px'; ctx.setTransform(d, 0, 0, d, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); const saved = T.store.get('me_art'); if (saved) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0, r.width, r.width * .62); im.src = saved; } };
    fit();
    const P2 = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { draw = true; last = P2(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!draw) return; const p = P2(e); ctx.strokeStyle = erase ? '#fff' : col; ctx.lineWidth = +$('#pcw').value * (erase ? 2 : 1); ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last = p; };
    cv.onpointerup = cv.onpointercancel = () => { draw = false; };
    $$('.pcol').forEach(b => b.onclick = () => { col = b.dataset.col; erase = false; $$('.pcol').forEach(x => x.classList.toggle('on', x === b)); $('#pcer').classList.remove('on'); });
    $('#pcer').onclick = () => { erase = !erase; $('#pcer').classList.toggle('on', erase); };
    $('#pcclr').onclick = () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); T.store.set('me_art', null); };
    $('#pcsave').onclick = () => { try { T.store.set('me_art', cv.toDataURL('image/jpeg', .7)); } catch (e) { } T.toast('حُفظ رسمك في مساحتك ✓'); T.hook('exercises', { kind: 'art-drawing' }); T.sfx && T.sfx('chime');
      cv.toBlob(async blob => { const name = 'my-drawing-' + new Date().toISOString().slice(0, 10) + '.png'; if (T.dl) { try { await T.dl.save({ filename: name, data: blob }); return; } catch (e) { } } try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { } }); };
    let bi = 0; $('#blgo').onclick = () => { clearInterval(bi); let t = 0, ph = 'in'; const bl = $('#bl'); const step = () => { ph = ph === 'in' ? 'out' : 'in'; bl.className = 'bl ' + ph; $('#blt').textContent = ph === 'in' ? 'شهيق… البطن يرتفع' : 'زفير… البطن ينخفض'; };
      ph = 'out'; step(); let next = 4000; const loop = () => { t += next; if (t >= 120000) { bl.className = 'bl'; $('#blt').textContent = 'أحسنت 🌿'; T.sfx && T.sfx('chime'); return; } step(); next = ph === 'in' ? 4000 : 6000; bi = setTimeout(loop, next); timers.push(bi); }; bi = setTimeout(loop, 4000); timers.push(bi); T.sfx && T.sfx('soft'); };
    $('#pmrgo').onclick = () => { clearTimers2(); const items = $$('#pmr li'); let i = 0, phase = 'tense', n = 5; const tick = () => { items.forEach((li, j) => { li.classList.toggle('on', j === i); li.classList.toggle('done', j < i); });
        if (i >= items.length) { $('#pmrt').textContent = 'انتهت الجولة. لاحظ الهدوء في جسدك.'; T.sfx && T.sfx('chime'); T.hook('exercises', { kind: 'pmr' }); return; }
        $('#pmrt').textContent = (phase === 'tense' ? 'شُدّ… ' : 'أرخِ ولاحظ… ') + n; $('i', items[i]).style.setProperty('--p', phase === 'tense' ? (5 - n) / 5 : 1 - (10 - n) / 10);
        if (--n < 0) { if (phase === 'tense') { phase = 'relax'; n = 10; T.sfx && T.sfx('fall'); } else { phase = 'tense'; n = 5; i++; T.sfx && T.sfx('rise'); } }
        pm = setTimeout(tick, 1000); timers.push(pm); }; tick(); };
  }
}
let pm = 0; const clearTimers2 = () => clearTimeout(pm);

after.me = (prev => () => {
  const p = prof();
  if (!p || !p.age) { prev && prev(); const o = $('#meopen'); if (o) o.onclick = () => signup(); return; }
  $('#meedit').onclick = () => signup(() => T.route());
  const go = k => { T.store.set('me_tab', k); $$('.metabs [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === k)); const P = $('#mepanel'); P.innerHTML = panel[k](); P.classList.remove('grow'); void P.offsetWidth; P.classList.add('grow'); wirePanel(k); T.sfx && T.sfx('whoosh'); };
  T._meGo = k => { go(k); $('.metabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('#mepro') && $('#mepro').addEventListener('click', e => { const a = e.target.closest('[data-rp],[data-rs]'); if (!a) return; const r = WS().find(x => x.id === (a.dataset.rp || a.dataset.rs)); if (!r) return; a.dataset.rp ? printWS(r) : shareWS(r); });
  wirePanel(T.store.get('me_tab') || recTrack(p)); paintProgress();
  const ok2 = $('#meok2'); if (ok2) ok2.onclick = () => { const v = $('#mecode2').value.trim().replace(/^.*#plan-/, ''); if (v && T.takePlan && T.takePlan(v)) { T.route(); T.toast('تمّ تفعيل برنامجك ✓'); T.sfx && T.sfx('unlock'); } };
  addEventListener('hashchange', () => { clearTimers(); clearTimers2(); }, { once: true });
})(after.me);

document.addEventListener('click', e => { if (location.hash !== '#me' || !T._meGo) return; const b = e.target.closest('[data-tab]'); if (!b || !b.closest('#main')) return; e.preventDefault(); T._meGo(b.dataset.tab); });

/* ---------- header button «مساحتي العلاجية / افتح حسابك مجاناً» ---------- */
const ob = T.boot2; T.boot2 = () => {
  ob(); const h = $('.hbar'); if (!h || $('.mebtn')) return;
  const a = document.createElement('a'); a.className = 'mebtn'; a.href = T.store.get('profile') ? '#me' : '#account';
  const paint = () => { const p = prof(); a.innerHTML = ic(p && p.age ? 'heart' : 'lock') + `<span>${p && p.age ? 'مساحتي العلاجية' : 'افتح حسابك مجاناً'}</span>`; a.setAttribute('aria-label', a.textContent); };
  paint(); addEventListener('hashchange', paint);
  a.onclick = e => {
    /* compte sécurisé (serveur) en priorité : sans connexion → #account */
    if (window.TWC && T.cloudMe && !T.cloudMe()) { e.preventDefault(); location.hash = '#account'; return; }
    const p = prof(); if (!p || !p.age) { e.preventDefault(); signup(); }
  };
  const ref = $('#hcta', h); ref ? h.insertBefore(a, ref) : h.appendChild(a);
};
})();
