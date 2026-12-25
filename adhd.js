/* Program: ADHD / TDAH — «فرط الحركة وتشتّت الانتباه» (all presentations: inattentive, hyperactive-impulsive, combined).
   Same structure as the anxiety program: understand → measure → tools → protocol → references.
   Measures for every age, repeated before / during / after (T0 → T4) with a progress chart:
   SNAP-IV-26 (public domain) for parents & teachers (4–17), ASRS-v1.1 18 items (WHO, free) for teens & adults (self + close person),
   an in-house functional-impact index, personal goals (GBO), and strengths first. Data stays on the device. */
(function () {
const T = window.TW, { S, $, $$, esc, ic, V, after, HEX } = T;
const st = k => T.store.get('adhd_' + k), put = (k, v) => T.store.set('adhd_' + k, v);

/* ---------- instruments ---------- */
const SNAP = [ /* SNAP-IV-26 (Swanson et al., MTA) — public domain; Arabic wording by the platform */
  'لا ينتبه جيداً للتفاصيل أو يرتكب أخطاء بسبب السهو في الواجبات أو المهام',
  'يجد صعوبة في الإبقاء على انتباهه أثناء المهام أو اللعب',
  'يبدو وكأنه لا يسمع عندما نكلّمه مباشرة',
  'لا يتّبع التعليمات إلى آخرها ولا يُنهي الواجبات أو المهام',
  'يجد صعوبة في تنظيم مهامه وأنشطته',
  'يتجنّب أو يكره المهام التي تتطلّب جهداً ذهنياً متواصلاً',
  'يُضيّع الأشياء اللازمة لأنشطته (أدوات، كراريس، ألعاب)',
  'يتشتّت انتباهه بسهولة بسبب ما يحدث حوله',
  'كثير النسيان في أنشطته اليومية',
  'يحرّك يديه أو رجليه كثيراً أو يتململ في مقعده',
  'يترك مقعده في القسم أو في مواقف يُنتظر فيها أن يبقى جالساً',
  'يجري أو يتسلّق بإفراط في مواقف لا يناسبها ذلك',
  'يجد صعوبة في اللعب أو ممارسة أنشطة الفراغ بهدوء',
  'دائم الحركة، يتصرّف وكأنّ «محرّكاً» يدفعه',
  'يتكلّم كثيراً',
  'يُسرع بالإجابة قبل أن يكتمل السؤال',
  'يجد صعوبة في انتظار دوره',
  'يقاطع الآخرين أو يتدخّل في كلامهم وألعابهم',
  'يفقد أعصابه',
  'يجادل الكبار',
  'يتحدّى أو يرفض طلبات الكبار وقواعدهم',
  'يتعمّد إزعاج الآخرين',
  'يلوم غيره على أخطائه أو سوء سلوكه',
  'سريع الانزعاج من الآخرين',
  'غاضب وممتعض',
  'حقود أو يميل إلى الانتقام'];
const SNAP_OPT = ['أبداً', 'قليلاً', 'كثيراً', 'كثيراً جداً'];
/* Swanson SNAP-IV cut-offs (mean item score) */
const CUT = { parent: { ia: 1.78, hi: 1.44, odd: 1.88 }, teacher: { ia: 2.56, hi: 1.78, odd: 1.38 } };

const ASRS18 = [ /* ASRS-v1.1 symptom checklist (Kessler et al., 2005; WHO) — Part A = 1–6 */
  'كم مرة تجد صعوبة في إنهاء التفاصيل الأخيرة لمشروع بعد إنجاز الأجزاء الصعبة منه؟',
  'كم مرة تجد صعوبة في ترتيب الأمور عندما تتطلّب مهمة ما تنظيماً؟',
  'كم مرة تواجه مشكلات في تذكّر المواعيد أو الالتزامات؟',
  'عندما تكون لديك مهمة تتطلّب تفكيراً كثيراً، كم مرة تتجنّبها أو تؤجّل البدء فيها؟',
  'كم مرة تتململ أو تحرّك يديك أو قدميك عندما تجلس مدة طويلة؟',
  'كم مرة تشعر بنشاط مفرط وبأنك مدفوع لفعل الأشياء وكأن محرّكاً يدفعك؟',
  'كم مرة ترتكب أخطاء بسبب السهو عندما تعمل على مشروع ممل أو صعب؟',
  'كم مرة تجد صعوبة في الإبقاء على انتباهك عندما تقوم بعمل ممل أو متكرّر؟',
  'كم مرة تجد صعوبة في التركيز على ما يقوله الآخرون لك، حتى عندما يكلّمونك مباشرة؟',
  'كم مرة تضع الأشياء في غير مكانها أو تجد صعوبة في إيجادها في البيت أو العمل؟',
  'كم مرة يتشتّت انتباهك بسبب الحركة أو الضجيج من حولك؟',
  'كم مرة تترك مقعدك في الاجتماعات أو مواقف أخرى يُنتظر فيها أن تبقى جالساً؟',
  'كم مرة تشعر بعدم الارتياح أو بالتململ؟',
  'كم مرة تجد صعوبة في الاسترخاء والهدوء عندما يكون لديك وقت لنفسك؟',
  'كم مرة تجد نفسك تتكلّم كثيراً في المواقف الاجتماعية؟',
  'أثناء الحديث، كم مرة تُكمل جمل الآخرين قبل أن يُنهوها بأنفسهم؟',
  'كم مرة تجد صعوبة في انتظار دورك في المواقف التي تتطلّب ذلك؟',
  'كم مرة تقاطع الآخرين وهم منشغلون؟'];
const ASRS_OPT = ['أبداً', 'نادراً', 'أحياناً', 'غالباً', 'غالباً جداً'];
const ASRS_SOME = [0, 1, 2, 8, 11, 15, 17]; /* shaded from «أحياناً»; the rest from «غالباً» */
const ASRS_IA = [0, 1, 2, 3, 6, 7, 8, 9, 10], ASRS_HI = [4, 5, 11, 12, 13, 14, 15, 16, 17];
const asrsHit = (i, v) => v >= (ASRS_SOME.includes(i) ? 2 : 3);
/* «close person» version of ASRS: same items, about the person */
const asrsOther = s => s.replace('كم مرة تجد', 'كم مرة يجد').replace('كم مرة تواجه', 'كم مرة يواجه').replace('كم مرة تتجنّبها', 'كم مرة يتجنّبها').replace('لديك', 'لديه').replace('تتململ أو تحرّك يديك أو قدميك عندما تجلس', 'يتململ أو يحرّك يديه أو قدميه عندما يجلس').replace('تشعر بنشاط مفرط وبأنك مدفوع', 'يبدو بنشاط مفرط وكأنه مدفوع').replace('ترتكب', 'يرتكب').replace('تعمل', 'يعمل').replace('انتباهك', 'انتباهه').replace('تقوم', 'يقوم').replace('لك، حتى عندما يكلّمونك', 'له، حتى عندما يكلّمونه').replace('تضع', 'يضع').replace('إيجادها', 'إيجادها').replace('تترك مقعدك', 'يترك مقعده').replace('أن تبقى', 'أن يبقى').replace('تشعر بعدم', 'يبدو عليه عدم').replace('تجد نفسك تتكلّم', 'يتكلّم').replace('تُكمل', 'يُكمل').replace('يُنهوها', 'يُنهوها').replace('دورك', 'دوره').replace('تقاطع', 'يقاطع').replace('لنفسك', 'لنفسه');

/* who answers, by age */
const BANDS = [
  ['pre', 'طفل ما قبل المدرسة (4–5 سنوات)', [['parent', 'الوالدان']], 'snap'],
  ['child', 'طفل (6–12 سنة)', [['parent', 'الوالدان'], ['teacher', 'المعلّم(ة)']], 'snap'],
  ['teen', 'مراهق (13–17 سنة)', [['parent', 'الوالدان'], ['teacher', 'الأستاذ(ة)'], ['self', 'المراهق نفسه']], 'snap'],
  ['adult', 'بالغ (18 سنة فأكثر)', [['self', 'أنا (تقييم ذاتي)'], ['close', 'شخص قريب (زوج، أحد الوالدين…)']], 'asrs']];
const TP = [['t0', 'قبل', 'قبل البداية: خط الأساس'], ['t1', 'أثناء', 'أثناء: الأسبوع 4'], ['t2', 'أثناء', 'أثناء: الأسبوع 8'], ['t3', 'بعد', 'بعد: نهاية البرنامج (الأسبوع 12)'], ['t4', 'متابعة', 'متابعة: بعد 3 أشهر']];
const IMPACT = ['الحياة في البيت والعلاقات الأسرية', 'المدرسة أو الدراسة أو العمل', 'الأصدقاء والعلاقات الاجتماعية', 'صورة الذات والثقة بالنفس', 'الروتين اليومي (النوم، الوجبات، الواجبات، المواعيد)', 'السلامة والمخاطر (حوادث، اندفاع، الطريق، تصرّفات متهوّرة)'];
const IMP_OPT = ['لا مشكلة', 'قليلاً', 'كثيراً', 'كثيراً جداً'];
const STRENGTHS = ['فضول وحبّ الاستكشاف', 'طاقة وحيوية', 'إبداع وأفكار جديدة', 'تركيز عميق فيما يحبّه', 'شجاعة وعفوية', 'روح الدعابة', 'تعاطف وحسّ إنساني', 'سرعة البديهة', 'مهارة رياضية أو يدوية أو فنية', 'مثابرة عندما يهتمّ بشيء'];

const head = () => T.head('فرط الحركة وتشتّت الانتباه (ADHD): المسار العلاجي', 'فرط الحركة وتشتّت الانتباه', 'مسار شامل لكل الأعمار، مع نقص الانتباه أو بدونه: افهم الاضطراب، قِسه قبل البرنامج وأثناءه وبعده، وتعلّم أدوات مبنية على الأدلة للبيت والمدرسة والعمل.');
const AGE = () => st('age');
const PROG = { pre: ['kids', 'برنامج الطفل الصغير', 'heart'], child: ['kids', 'برنامج الطفل: البيت والمدرسة', 'heart'], teen: ['teen', 'برنامج المراهق', 'compass'], adult: ['adult', 'برنامج البالغ', 'compass'] };
const TABS_ = () => [['learn', 'افهم الاضطراب', 'bulb'], ['measure', 'القياس: قبل · أثناء · بعد', 'scale'], ['progress', 'تطوّري', 'pulse'], PROG[AGE() || 'child'], ['plan', 'خطة الأسابيع', 'grid'], ['refs', 'المراجع العلمية', 'book']];
/* what the path looks like at each age (adaptive content) */
const AGEINFO = {
  pre: ['ما قبل المدرسة (4–5 سنوات)', 'الحركة الكثيرة طبيعية في هذا السن؛ ما يلفت الانتباه هو شدّتها مقارنة بالأقران، والحوادث المتكرّرة، وصعوبة الروضة.', ['حركة واندفاع أكبر بكثير من الأطفال في سنّه', 'صعوبة في البقاء في النشاط حتى لدقائق قليلة', 'حوادث وسقوط متكرّر', 'نوبات غضب قوية عند الانتظار أو المنع'], 'البرنامج هنا موجّه للأولياء أساساً: الطفل يتغيّر عندما تتغيّر طريقة تعامل الكبار معه. التشخيص في هذا السن يتمّ بحذر شديد.'],
  child: ['الطفل (6–12 سنة)', 'تظهر الصعوبات بوضوح مع المدرسة: الانتباه في القسم، الواجبات، والعلاقة مع الأقران.', ['شرود في القسم، أخطاء سهو، كراريس غير مكتملة', 'نسيان الأدوات والواجبات', 'صعوبة في البقاء جالساً وانتظار الدور', 'صراعات حول الواجبات في البيت'], 'البرنامج ثلاثي: الأولياء (إدارة السلوك)، المعلّم (بطاقة السلوك اليومية)، والطفل (مهارات صغيرة يتعلّمها باللعب).'],
  teen: ['المراهق (13–17 سنة)', 'تقلّ الحركة الظاهرة ويبقى التشتّت والتأجيل والاندفاع، مع ضغط الدراسة والهاتف والرغبة في الاستقلال.', ['تأجيل المراجعة حتى آخر لحظة', 'فوضى في الكراريس والمواعيد', 'اندفاع: الطريق، الهاتف، المخاطر', 'صراع مع الأهل وتراجع الثقة بالنفس'], 'البرنامج يجعل المراهق شريكاً: مهارات تنظيم وتخطيط، علاج معرفي سلوكي، وعقد أسري يخفّف الصراع.'],
  adult: ['البالغ (18 سنة فأكثر)', 'كثير من البالغين لم يُشخَّصوا في الطفولة؛ يتحوّل فرط الحركة إلى تململ داخلي، وتبرز صعوبات الوقت والتنظيم والعمل.', ['تأخّر في المواعيد، مهام غير منتهية', 'تأجيل مزمن رغم الرغبة في الإنجاز', 'تململ داخلي وصعوبة في الاسترخاء', 'اندفاع في الكلام أو المال أو القرارات'], 'البرنامج علاج معرفي سلوكي منظّم (نحو 12 جلسة)، مع أنظمة خارجية بدل الاعتماد على الذاكرة والإرادة.']};
const ageCard = () => { const a = AGE(); return `<div class="card adage"><h2 style="margin-top:0">${ic('compass')} لمن هذا المسار؟</h2><p class="small muted" style="margin-top:0">اختر الفئة العمرية: يتكيّف كل المسار معها (الشرح، المقاييس، البرنامج، وخطة الأسابيع).</p><div class="adtrack">${BANDS.map(b => `<button type="button" data-adage="${b[0]}" class="${b[0] === a ? 'on' : ''}">${b[1]}</button>`).join('')}</div></div>`; };

const CSS = `<style id="adhd-css">
.adtop{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:12px}
.adpres{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px;margin:12px 0}
.adpres div{border-radius:16px;padding:14px;background:color-mix(in srgb,var(--c) 10%,#fff);border:1px solid color-mix(in srgb,var(--c) 30%,#fff)}
.adpres b{display:block;font:800 16px var(--disp);color:var(--c);margin-bottom:4px}
.adfact{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:10px;margin:12px 0}
.adfact div{text-align:center;border:1px solid var(--line);border-radius:16px;padding:12px;background:#fff}.adfact b{display:block;font:800 24px var(--disp);color:var(--blue)}
.admyth{display:grid;gap:8px}.admyth div{display:grid;grid-template-columns:1fr 1fr;gap:8px}.admyth p{margin:0;padding:10px 12px;border-radius:12px;font-size:14.5px}
.admyth p:first-child{background:#FDECEC}.admyth p:last-child{background:#EAF7EE}
@media(max-width:600px){.admyth div{grid-template-columns:1fr}}
.adstep{border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:12px;background:#fff}
.adstep>h3{margin:0 0 8px;display:flex;gap:8px;align-items:center}.adstep>h3 i{font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:#fff;font:800 14px var(--disp)}
.adtp{display:flex;flex-wrap:wrap;gap:6px}.adtp label{display:block}.adtp input{position:absolute;opacity:0}
.adtp span{display:inline-flex;flex-direction:column;border:1.5px solid var(--line);border-radius:12px;padding:8px 12px;cursor:pointer;font-size:13.5px}.adtp span b{font:800 14px var(--disp)}
.adtp input:checked+span{border-color:var(--blue);background:var(--sky2)}.adtp .done{opacity:.6}.adtp .done b:after{content:' ✓'}
.adsub{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px;margin:10px 0}
.adsub div{border-radius:14px;padding:12px;border:1px solid var(--line)}.adsub b{font:800 22px var(--disp)}.adsub .hi{background:#FFF4E5;border-color:#F3C27A}.adsub .ok{background:#EAF7EE;border-color:#9BD3AE}
.adbar{height:8px;border-radius:8px;background:#EEF1F7;overflow:hidden;margin-top:6px}.adbar i{display:block;height:100%;border-radius:8px}
.adchart{width:100%;height:auto;background:#fff;border:1px solid var(--line);border-radius:14px}
.adleg{display:flex;flex-wrap:wrap;gap:12px;font-size:13px;margin:6px 0}.adleg span{display:inline-flex;gap:6px;align-items:center}.adleg i{width:14px;height:4px;border-radius:2px;display:inline-block}
.adgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px}
.adtip h3{margin:0 0 6px;display:flex;gap:8px;align-items:center}.adtip h3 svg{width:22px;height:22px;color:var(--c,#1B5E91)}.adtip ul{margin:0;padding-inline-start:18px}.adtip li{margin:3px 0}
.drc{width:100%;border-collapse:collapse;font-size:14px}.drc th,.drc td{border:1px solid var(--line);padding:6px;text-align:center}.drc td:first-child,.drc th:first-child{text-align:start}
.drc button{min-width:38px;min-height:34px;border-radius:10px;border:1px solid var(--line);background:#fff;cursor:pointer;font-weight:800}.drc button.y{background:#DDF3E4;border-color:#5B9E38;color:#2E6B1E}.drc button.n{background:#FDECEC;border-color:#E08A8A;color:#A33}
.adfocus{text-align:center}.adfocus .clock{font:800 54px var(--disp);color:var(--blue);margin:6px 0}
.adtrack{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:10px 0}
.adtrack button{border:1.5px solid var(--line);border-radius:14px;padding:10px;background:#fff;cursor:pointer;font:700 14px var(--disp)}.adtrack button.on{border-color:var(--blue);background:var(--sky2);color:var(--blue)}
.adweek{list-style:none;padding:0;margin:0;display:grid;gap:6px}.adweek li{display:grid;grid-template-columns:92px 1fr;gap:10px;align-items:start;padding:10px;border-radius:12px;background:var(--sky)}
.adweek svg,.adtp svg{width:16px;height:16px;vertical-align:-3px;display:inline-block}
.adweek li b{font:800 13.5px var(--disp);color:var(--blue)}.adweek li.m{background:#FFF4E5}.adweek li.m b{color:#B86A00}
.adage{border:2px solid var(--blue)}
.adrefs li{margin:6px 0;font-size:14px;line-height:1.6}
html[data-theme=dark] .adstep,html[data-theme=dark] .adfact div,html[data-theme=dark] .adchart,html[data-theme=dark] .drc button,html[data-theme=dark] .adtrack button{background:#1b2240;color:#fff}
</style>`;

/* ---------- profiles & results ---------- */
const profiles = () => st('profiles') || {};
const saveProfiles = p => put('profiles', p);
const pid = (alias, band, who) => (alias || 'بدون اسم').trim() + '|' + band + '|' + who;
const nextTp = list => { const done = new Set((list || []).map(r => r.tp)); return (TP.find(t => !done.has(t[0])) || TP[TP.length - 1])[0]; };

function score(d, band, who) {
  const B = BANDS.find(b => b[0] === band), inst = (band === 'adult' || (band === 'teen' && who === 'self')) ? 'asrs' : 'snap';
  const r = { at: new Date().toISOString(), band, who, inst, tp: d.get('tp'), strengths: d.getAll('str') };
  if (inst === 'snap') {
    const n = band === 'pre' || d.get('odd') ? 26 : 18, v = [];
    for (let i = 0; i < n; i++) { const x = d.get('s' + i); if (x == null) return { err: 'أجب عن كل بنود المقياس (' + n + ' بنداً).' }; v.push(+x); }
    const mean = (a, b) => v.slice(a, b).reduce((s, x) => s + x, 0) / (b - a), cnt = (a, b) => v.slice(a, b).filter(x => x >= 2).length;
    Object.assign(r, { v, ia: +mean(0, 9).toFixed(2), hi: +mean(9, 18).toFixed(2), iac: cnt(0, 9), hic: cnt(9, 18), max: 3 });
    if (n === 26) Object.assign(r, { odd: +mean(18, 26).toFixed(2), oddc: cnt(18, 26) });
  } else {
    const v = [];
    for (let i = 0; i < 18; i++) { const x = d.get('a' + i); if (x == null) return { err: 'أجب عن البنود الـ18.' }; v.push(+x); }
    const m = idx => idx.reduce((s, i) => s + v[i], 0) / idx.length;
    Object.assign(r, { v, ia: +m(ASRS_IA).toFixed(2), hi: +m(ASRS_HI).toFixed(2), iac: ASRS_IA.filter(i => asrsHit(i, v[i])).length, hic: ASRS_HI.filter(i => asrsHit(i, v[i])).length, partA: [0, 1, 2, 3, 4, 5].filter(i => asrsHit(i, v[i])).length, max: 4 });
  }
  const imp = IMPACT.map((_, i) => d.get('imp' + i)); if (imp.some(x => x == null)) return { err: 'أجب عن أسئلة الأثر الوظيفي الستة.' };
  r.imp = imp.map(Number); r.impPct = Math.round(r.imp.reduce((a, b) => a + b, 0) / 18 * 100);
  r.goals = [0, 1, 2].map(i => ({ t: (d.get('gt' + i) || '').trim(), v: +d.get('gv' + i) })).filter(g => g.t);
  const thr = band === 'adult' || band === 'teen' && d.get('age17') ? 5 : 6; r.thr = thr;
  r.pres = r.iac >= thr && r.hic >= thr ? 'الصورة المركّبة' : r.iac >= thr ? 'الصورة الغالب عليها نقص الانتباه' : r.hic >= thr ? 'الصورة الغالب عليها فرط الحركة والاندفاعية' : '';
  r.symPct = Math.round((r.ia + r.hi) / 2 / r.max * 100);
  return r;
}
const pct = (x, m) => Math.round(x / m * 100);
function resultCard(r, base) {
  const cut = r.inst === 'snap' && r.band !== 'pre' && CUT[r.who], sub = [['ia', 'نقص الانتباه', r.iac], ['hi', 'فرط الحركة والاندفاعية', r.hic]].concat(r.odd != null ? [['odd', 'التحدّي والمعارضة', r.oddc]] : []);
  const ch = base && base !== r ? Math.round((base.symPct - r.symPct) / Math.max(base.symPct, 1) * 100) : null;
  const tpL = (TP.find(t => t[0] === r.tp) || TP[0])[2];
  return `<div class="card prres c-blue"><span class="kicker">نتيجتك الاستكشافية · ${esc(tpL)}</span>
  ${r.strengths.length ? `<div class="card c-green" style="border-top:4px solid var(--c);margin:8px 0"><h3 style="margin:0 0 6px">${ic('heart')} نقاط القوة أولاً</h3><p style="margin:0">${r.strengths.map(esc).join(' · ')}</p><p class="small muted" style="margin:6px 0 0">هذه الموارد هي التي سنبني عليها الخطة: نستعملها في المكافآت، في اختيار الأنشطة، وفي حماية الثقة بالنفس.</p></div>` : ''}
  <h2 style="margin:6px 0">${r.pres ? 'مؤشرات ' + r.pres : 'الأعراض لا تبلغ عتبة DSM-5-TR في هذا القياس'}</h2>
  <div class="adsub">${sub.map(([k, l, c]) => { const m = r[k], hi = cut ? m >= cut[k] : c >= (k === 'odd' ? 4 : r.thr); return `<div class="${hi ? 'hi' : 'ok'}"><small>${l}</small><br><b>${m.toFixed(2)}</b><small> / ${r.max}</small><div class="adbar"><i style="width:${pct(m, r.max)}%;background:${hi ? HEX.orange : HEX.green}"></i></div><small>${c} ${k === 'odd' ? 'من 8' : 'من 9'} أعراض بدرجة عالية${cut ? ` · العتبة ${cut[k]}` : ''}</small></div>`; }).join('')}
  <div><small>الأثر الوظيفي</small><br><b>${r.impPct}%</b><div class="adbar"><i style="width:${r.impPct}%;background:${r.impPct >= 50 ? HEX.orange : HEX.blue}"></i></div><small>${r.impPct >= 50 ? 'أثر واضح في الحياة اليومية' : r.impPct >= 25 ? 'أثر متوسط' : 'أثر خفيف'}</small></div></div>
  <ul class="dsm">${[
    r.inst === 'asrs' && r.partA != null ? `الجزء (أ) من ASRS: ${r.partA}/6 إجابات في المنطقة المظلّلة${r.partA >= 4 ? ' — مؤشر قوي يستدعي تقييماً مع مختص.' : '.'}` : '',
    cut ? `حسب عتبات SNAP-IV لـ${r.who === 'teacher' ? 'المعلّم' : 'الوالدين'} (Swanson): المتوسط فوق العتبة يعني أعراضاً أعلى بوضوح من أغلب الأطفال في نفس السن.` : '',
    r.band === 'pre' ? 'قبل 6 سنوات تكثر الحركة طبيعياً، والعتبات غير مقنّنة لهذا السن: النتيجة للتوجيه فقط، وتدريب الوالدين هو العلاج الأول الموصى به.' : '',
    r.odd != null && r.oddc >= 4 ? 'تظهر مؤشرات تحدٍّ ومعارضة (4 أعراض أو أكثر): كثيراً ما ترافق ADHD، ويستجيب هذا الجانب جيداً لبرامج تدريب الوالدين.' : '',
    r.who === 'self' && r.band === 'teen' ? 'التقييم الذاتي عند المراهق مفيد لكنه يقلّل الأعراض أحياناً: يُكمَّل بتقييم الوالدين أو الأستاذ.' : '',
    ch != null ? `مقارنة بخط الأساس: الأعراض ${ch >= 0 ? 'انخفضت' : 'ارتفعت'} بنسبة ${Math.abs(ch)}%${ch >= 30 ? ' — تحسّن ملموس (في الدراسات يُعدّ انخفاض 25–30% أو أكثر استجابة للعلاج).' : ch >= 10 ? ' — تحسّن جزئي، نواصل.' : '.'}` : '',
    'التشخيص يتطلّب مقابلة مع مختص، ظهور أعراض قبل 12 سنة، وجودها في سياقين على الأقل (البيت، المدرسة، العمل)، واستبعاد أسباب أخرى.'].filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>
  <div class="row"><a class="btn o sm" href="#services">${ic('chat')} احجز جلسة تقييم أو متابعة</a><button class="btn ghost sm" type="button" data-adprint>${ic('print')} طباعة النتيجة</button><button class="btn ghost sm" type="button" data-adtab="progress">${ic('pulse')} شاهد تطوّري</button></div>
  <p class="small muted">تقييم استكشافي ذاتي، وليس تشخيصاً.</p></div>`;
}

/* ---------- views ---------- */
const views = {
  learn: () => { const A = AGEINFO[AGE() || 'child']; return `<div class="card c-orange" style="border-top:4px solid var(--c)"><span class="kicker">مسارك: ${A[0]}</span><h2 style="margin:4px 0">كيف يظهر في هذا العمر؟</h2><p>${A[1]}</p><ul>${A[2].map(x => `<li>${x}</li>`).join('')}</ul><p style="margin-bottom:0"><b>ما الذي يساعد؟</b> ${A[3]}</p><div class="row"><button class="btn p sm" type="button" data-adtab="measure">${ic('scale')} ابدأ بقياس «قبل»</button><button class="btn ghost sm" type="button" data-adtab="${PROG[AGE() || 'child'][0]}">افتح ${PROG[AGE() || 'child'][1]}</button></div></div>
    <div class="card"><h2 style="margin-top:0">ما هو اضطراب فرط الحركة وتشتّت الانتباه؟</h2>
    <p>اضطراب <b>نمائي عصبي</b> يبدأ في الطفولة (DSM-5-TR): نمط مستمر من <b>نقص الانتباه</b> و/أو <b>فرط الحركة والاندفاعية</b>، أقوى مما يُنتظر في نفس السن، ويؤثّر في الحياة اليومية. ليس كسلاً، ولا «قلّة تربية»، ولا ضعفاً في الذكاء.</p>
    <div class="adpres"><div style="--c:#1B5E91"><b>الصورة الغالب عليها نقص الانتباه</b>شرود، نسيان، تضييع الأشياء، صعوبة في التنظيم وإنهاء المهام. قد يمرّ دون أن يُلاحظ، خاصة عند البنات.</div><div style="--c:#F39200"><b>الصورة الغالب عليها فرط الحركة والاندفاعية</b>حركة دائمة، كلام كثير، مقاطعة، صعوبة في الانتظار، تصرّف قبل التفكير. أي فرط حركة <b>بدون</b> نقص انتباه واضح.</div><div style="--c:#6D2077"><b>الصورة المركّبة</b>تجتمع فيها الصورتان، وهي الأكثر شيوعاً في العيادة عند الأطفال.</div></div>
    <div class="adfact"><div><b>~5–7%</b><small>من الأطفال في العالم</small></div><div><b>~2.5%</b><small>من البالغين تستمرّ عندهم الأعراض</small></div><div><b>~74%</b><small>نسبة الوراثة التقديرية</small></div><div><b>2 + سياقان</b><small>البيت والمدرسة أو العمل على الأقل</small></div></div>
    <p class="small muted">Polanczyk et al., 2014 · Thomas et al., 2015 · Song et al., 2021 · Faraone & Larsson, 2019</p></div>

    <div class="grid two"><div class="card"><h3>${ic('bulb')} ماذا يحدث في الدماغ؟</h3><ul class="small"><li><b>الوظائف التنفيذية</b> (الكفّ، الذاكرة العاملة، التخطيط، تنظيم الوقت والانفعال) تعمل بصعوبة أكبر (Barkley, 1997).</li><li>نضج بعض مناطق القشرة الجبهية يتأخّر في المتوسط نحو 3 سنوات، دون أن يعني ذلك «تلفاً» (Shaw et al., 2007).</li><li>حساسية أكبر للمكافأة الفورية ونفور من الانتظار (Sonuga-Barke, 2003): لهذا تنجح المكافآت السريعة والواضحة.</li></ul></div>
    <div class="card"><h3>${ic('layers')} عبر مراحل العمر</h3><ul class="small"><li><b>ما قبل المدرسة:</b> حركة واندفاع أكبر بكثير من الأقران، حوادث متكرّرة.</li><li><b>الطفولة:</b> صعوبات في القسم، الواجبات، والعلاقات مع الأقران.</li><li><b>المراهقة:</b> تقلّ الحركة الظاهرة ويبقى التشتّت والتأجيل والاندفاع (الطريق، المخاطر).</li><li><b>البلوغ:</b> يتحوّل فرط الحركة إلى <b>تململ داخلي</b>، مع صعوبة في التنظيم والوقت والعمل.</li></ul></div></div>

    <div class="card"><h3>${ic('shield')} خرافات وحقائق</h3><div class="admyth">${[
      ['«السكر هو السبب»', 'لم تُثبت الدراسات المضبوطة أن السكر يسبّب ADHD.'],
      ['«سببه سوء التربية»', 'الاضطراب نمائي عصبي ووراثي في جزء كبير منه، لكن أسلوب التربية يستطيع أن يخفّف الصعوبات كثيراً.'],
      ['«الشاشات تسبّبه»', 'هناك ارتباط بين كثرة الشاشات والتشتّت، ولم يثبت أنها سبب الاضطراب؛ تنظيمها يبقى مفيداً للنوم والانتباه.'],
      ['«يزول مع البلوغ»', 'عند كثيرين تخفّ الحركة، لكن جزءاً مهمّاً تستمرّ عنده الأعراض في الكبر.'],
      ['«هو يركّز ساعات في ألعاب الفيديو، إذن لا يعاني»', 'ما يحبّه ويكافئه فوراً يجذبه؛ الصعوبة تظهر في المهام المملّة أو المؤجّلة المكافأة.']].map(m => `<div><p><b>خرافة:</b> ${m[0]}</p><p><b>حقيقة:</b> ${m[1]}</p></div>`).join('')}</div></div>

    <div class="grid two"><div class="card c-orange" style="border-top:4px solid var(--c)"><h3>اضطرابات قد ترافقه</h3><ul class="small"><li>التحدّي والمعارضة، صعوبات التعلّم (القراءة، الكتابة، الحساب)</li><li>القلق والاكتئاب، اضطرابات النوم</li><li>طيف التوحّد، العرّات (Tics)</li><li>عند المراهق والبالغ: استعمال المواد والسلوكيات الإدمانية</li></ul></div>
    <div class="card c-blue" style="border-top:4px solid var(--c)"><h3>قبل أن نقول «ADHD»: نستبعد</h3><ul class="small"><li>مشكلات السمع أو البصر، الغدّة الدرقية، فقر الدم</li><li>قلّة النوم أو انقطاع النفس أثناء النوم</li><li>نوبات الغياب (صرع)، آثار بعض الأدوية</li><li>القلق، الصدمة، الضغوط الأسرية، صعوبات التعلّم وحدها</li></ul></div></div>

    <div class="card"><h3>${ic('flask')} ما الذي يُثبت فعاليته؟ وما الضعيف الأدلة؟</h3><div class="grid two"><div><b style="color:#2E6B1E">أدلة قوية</b><ul class="small"><li>تثقيف الأسرة والمعني بالاضطراب</li><li>تدريب الوالدين على إدارة السلوك (العلاج الأول قبل 6 سنوات)</li><li>تدخّلات القسم: بطاقة السلوك اليومية، تعديل البيئة</li><li>تدريب المراهق على التنظيم والتخطيط</li><li>العلاج المعرفي السلوكي للبالغين</li><li>الدواء عند الحاجة، يقرّره الطبيب المختص (طبيب الأعصاب للأطفال أو الطبيب النفسي)</li></ul></div>
    <div><b style="color:#B86A00">أدلة محدودة أو ضعيفة</b><ul class="small"><li>الحميات الإقصائية: نتائج غير ثابتة، ولا تُجرّب دون متابعة مختص</li><li>أوميغا 3: أثر صغير جداً</li><li>تدريب الذاكرة بالحاسوب والتغذية الراجعة العصبية (Neurofeedback): لا يظهر تحسّن واضح عندما لا يعرف المقيّم نوع العلاج</li><li>النشاط البدني: مفيد للمزاج والانتباه، لكنه مكمّل وليس بديلاً</li></ul></div></div>
    <p class="small muted">Sonuga-Barke et al., 2013 · Cortese et al., 2015, 2016 · Daley et al., 2014 · Cortese et al., 2018 · Faraone et al., 2021</p>
    <p class="safety small" style="margin:8px 0 0">الأخصائي النفساني لا يصف الأدوية. قرار الدواء وجرعته ومتابعته عند الطبيب المختص؛ ويعمل البرنامج النفسي والتربوي معه أو بدونه.</p></div>`; },

  measure: () => {
    const draft = st('draft') || {}, band = draft.band || AGE() || 'child', B = BANDS.find(b => b[0] === band), who = draft.who && B[2].some(w => w[0] === draft.who) ? draft.who : B[2][0][0];
    const alias = draft.alias || '', P = profiles()[pid(alias, band, who)] || { list: [] }, tp = draft.tp || nextTp(P.list);
    const inst = band === 'adult' || (band === 'teen' && who === 'self') ? 'asrs' : 'snap';
    const items = inst === 'asrs' ? (who === 'close' ? ASRS18.map(asrsOther) : ASRS18) : SNAP;
    const goals = (P.goals || []);
    return `<form id="adf" class="card"><p class="small muted" style="margin-top:0">${ic('lock')} النتائج تُحفظ على جهازك فقط. أعد نفس القياس في كل محطة (قبل · أثناء · بعد) لترى التطوّر بالأرقام.</p>
    <div class="adstep"><h3><i>1</i> من نقيس؟</h3>
      <div class="adtrack">${BANDS.map(b => `<button type="button" data-adband="${b[0]}" class="${b[0] === band ? 'on' : ''}">${b[1]}</button>`).join('')}</div>
      <p class="f">من يجيب؟</p><div class="adtrack">${B[2].map(w => `<button type="button" data-adwho="${w[0]}" class="${w[0] === who ? 'on' : ''}">${w[1]}</button>`).join('')}</div>
      <label>اسم مستعار أو حرف (لتمييز الملف، مثلاً: «ي» أو «أنا»)<input class="in" name="alias" maxlength="24" value="${esc(alias)}" placeholder="اختياري"></label>
      ${band === 'teen' ? `<label class="chk"><input type="checkbox" name="age17"><span>العمر 17 سنة (عتبة DSM تصبح 5 أعراض)</span></label>` : ''}</div>
    <div class="adstep"><h3><i>2</i> أي محطة قياس؟</h3><div class="adtp">${TP.map(t => { const done = P.list.some(r => r.tp === t[0]); return `<label><input type="radio" name="tp" value="${t[0]}" ${t[0] === tp ? 'checked' : ''}><span class="${done ? 'done' : ''}"><b>${t[1]}</b>${t[2].split(': ')[1] || t[2]}</span></label>`; }).join('')}</div>
      ${P.list.length ? `<p class="small muted" style="margin:6px 0 0">هذا الملف فيه ${P.list.length} ${P.list.length === 1 ? 'قياس' : 'قياسات'} سابقة. المحطة المقترحة الآن محدّدة تلقائياً.</p>` : ''}</div>
    <div class="adstep"><h3><i>3</i> نقاط القوة أولاً</h3><p class="small muted" style="margin-top:0">اختر ما ينطبق ${who === 'self' ? 'عليك' : 'عليه/عليها'}:</p><div class="bneeds">${STRENGTHS.map((x, i) => `<label style="--n:${i}"><input type="checkbox" name="str" value="${esc(x)}"><span>${x}</span></label>`).join('')}</div></div>
    <div class="adstep"><h3><i>4</i> ${inst === 'asrs' ? 'مقياس ASRS-v1.1 (منظمة الصحة العالمية) — خلال الأشهر الستة الماضية' : `مقياس SNAP-IV — خلال الشهر الماضي، ${who === 'teacher' ? 'في القسم' : 'في البيت'}`}</h3>
      ${inst === 'snap' && band !== 'pre' ? `<label class="chk"><input type="checkbox" name="odd" ${draft.odd !== false ? 'checked' : ''}><span>أضف بنود التحدّي والمعارضة (8 بنود إضافية)</span></label>` : ''}
      ${items.map((it, i) => `<fieldset class="prq" style="--n:${i % 9}" ${inst === 'snap' && i >= 18 ? 'data-oddq' : ''}><legend>${i + 1}. ${esc(it)}</legend><div class="prs">${(inst === 'asrs' ? ASRS_OPT : SNAP_OPT).map((a, v) => `<label><input type="radio" name="${inst === 'asrs' ? 'a' : 's'}${i}" value="${v}"><span>${a}</span></label>`).join('')}</div></fieldset>`).join('')}</div>
    <div class="adstep"><h3><i>5</i> الأثر في الحياة اليومية</h3><p class="small muted" style="margin-top:0">إلى أي حدّ تسبّب هذه الصعوبات مشكلات في… (مؤشر متابعة داخلي، غير مقنّن)</p>${IMPACT.map((x, i) => `<fieldset class="prq" style="--n:${i}"><legend>${x}</legend><div class="prs">${IMP_OPT.map((a, v) => `<label><input type="radio" name="imp${i}" value="${v}"><span>${a}</span></label>`).join('')}</div></fieldset>`).join('')}</div>
    <div class="adstep"><h3><i>6</i> أهدافك الشخصية (حتى 3)</h3><p class="small muted" style="margin-top:0">${goals.length ? 'هذه أهدافك من القياس الأول: قيّم أين وصلت اليوم من 0 (لم يتحقّق) إلى 10 (تحقّق تماماً).' : 'اكتب ما تريد أن يتغيّر، بكلمات بسيطة. مثال: «يُنهي واجباته قبل 8 مساءً»، «أصل إلى العمل في الوقت».'}</p>
      ${[0, 1, 2].map(i => `<div class="grid two" style="align-items:end"><label>الهدف ${i + 1}<input class="in" name="gt${i}" maxlength="120" value="${esc((goals[i] || {}).t || '')}" ${goals[i] ? 'readonly' : ''}></label><label>أين نحن الآن؟ <b data-gvv="${i}">3</b>/10<input type="range" name="gv${i}" min="0" max="10" value="3"></label></div>`).join('')}</div>
    <p class="err" id="aderr"></p><button class="btn p" type="submit">${ic('check')} احسب النتيجة واحفظها</button></form><div id="adres"></div>`;
  },

  progress: () => {
    const P = profiles(), keys = Object.keys(P).filter(k => P[k].list.length);
    if (!keys.length) return `<div class="card"><h2 style="margin-top:0">${ic('pulse')} تطوّري</h2><p>لا توجد قياسات بعد. ابدأ بقياس «قبل» (خط الأساس)، ثم أعده في الأسبوع 4 و8 و12، وبعد 3 أشهر.</p><button class="btn p" type="button" data-adtab="measure">${ic('scale')} ابدأ القياس الأول</button></div>`;
    const sel = st('psel') && P[st('psel')] ? st('psel') : keys[keys.length - 1], L = P[sel].list.slice().sort((a, b) => TP.findIndex(t => t[0] === a.tp) - TP.findIndex(t => t[0] === b.tp)), base = L.find(r => r.tp === 't0') || L[0];
    const lab = k => { const [a, b, w] = k.split('|'); return `${a} · ${(BANDS.find(x => x[0] === b) || [])[1] || ''} · ${(BANDS.find(x => x[0] === b)[2].find(x => x[0] === w) || [])[1] || ''}`; };
    const series = [['نقص الانتباه', r => pct(r.ia, r.max), HEX.blue], ['فرط الحركة والاندفاعية', r => pct(r.hi, r.max), HEX.orange], ['الأثر الوظيفي', r => r.impPct, HEX.purple], ['الأهداف (مقلوبة: 100 = لم تتحقّق)', r => r.goals.length ? Math.round(100 - r.goals.reduce((a, g) => a + g.v, 0) / r.goals.length * 10) : null, HEX.green]];
    if (L.some(r => r.odd != null)) series.splice(2, 0, ['التحدّي والمعارضة', r => r.odd != null ? pct(r.odd, 3) : null, '#C0392B']);
    const W = 600, H = 300, x = i => W - 70 - i * ((W - 110) / Math.max(TP.length - 1, 1)), y = v => 20 + (100 - v) / 100 * (H - 80);
    const tpi = r => TP.findIndex(t => t[0] === r.tp);
    const svg = `<svg class="adchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="منحنى تطوّر الأعراض"><g font-size="17" fill="#556">${[0, 25, 50, 75, 100].map(v => `<line x1="20" x2="${W - 55}" y1="${y(v)}" y2="${y(v)}" stroke="#E6EAF2"/><text x="${W - 8}" y="${y(v) + 6}" text-anchor="end" direction="ltr">${v}%</text>`).join('')}${TP.map((t, i) => `<text x="${x(i)}" y="${H - 30}" text-anchor="middle" font-weight="700">${t[1]}</text><text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="14">${['البداية', 'أسبوع 4', 'أسبوع 8', 'أسبوع 12', '+3 أشهر'][i]}</text>`).join('')}</g>
      ${series.map(([n, f, c]) => { const pts = L.map(r => [tpi(r), f(r)]).filter(p => p[1] != null); return `<polyline fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" points="${pts.map(p => x(p[0]) + ',' + y(p[1])).join(' ')}"/>${pts.map(p => `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="6" fill="#fff" stroke="${c}" stroke-width="3"/>`).join('')}`; }).join('')}</svg>`;
    const last = L[L.length - 1], ch = L.length > 1 ? Math.round((base.symPct - last.symPct) / Math.max(base.symPct, 1) * 100) : null;
    return `<div class="card"><h2 style="margin-top:0">${ic('pulse')} تطوّري: قبل · أثناء · بعد</h2>
      ${keys.length > 1 ? `<label>الملف<select class="in" id="adpsel">${keys.map(k => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(lab(k))}</option>`).join('')}</select></label>` : `<p class="small muted">${esc(lab(sel))}</p>`}
      ${svg}<div class="adleg">${series.map(s => `<span><i style="background:${s[2]}"></i>${s[0]}</span>`).join('')}</div>
      <p class="small muted">كلّما نزلت الخطوط كان ذلك أفضل. النسب هي شدّة الأعراض مقارنة بأعلى درجة في المقياس.</p>
      ${ch != null ? `<div class="card ${ch >= 30 ? 'c-green' : ch >= 10 ? 'c-blue' : 'c-orange'}" style="border-top:4px solid var(--c)"><b>منذ خط الأساس: ${ch >= 0 ? 'انخفاض' : 'ارتفاع'} الأعراض ${Math.abs(ch)}%</b><p class="small" style="margin:4px 0 0">${ch >= 30 ? 'تحسّن ملموس. حافظ على ما نجح، وحضّر خطة الوقاية للمرحلة القادمة.' : ch >= 10 ? 'تحسّن جزئي. راجع مع الأخصائي ما يحتاج تعديلاً: الأهداف، المكافآت، أو التنظيم.' : 'لم يظهر تحسّن واضح بعد. هذا معلومة مهمّة وليس فشلاً: ناقش مع الأخصائي تعديل الخطة، وتقييم الحاجة إلى رأي طبي.'}</p></div>` : '<p>أعد القياس في المحطة القادمة لترى المقارنة.</p>'}
      <div class="table-wrap"><table class="tbl"><tr><th>المحطة</th><th>التاريخ</th><th>نقص الانتباه</th><th>فرط الحركة</th>${L.some(r => r.odd != null) ? '<th>المعارضة</th>' : ''}<th>الأثر</th><th>الأهداف</th></tr>${L.map(r => `<tr><td>${(TP.find(t => t[0] === r.tp) || TP[0])[2]}</td><td>${new Date(r.at).toLocaleDateString('ar-DZ')}</td><td>${r.ia.toFixed(2)}</td><td>${r.hi.toFixed(2)}</td>${L.some(q => q.odd != null) ? `<td>${r.odd != null ? r.odd.toFixed(2) : '—'}</td>` : ''}<td>${r.impPct}%</td><td>${r.goals.map(g => g.v).join(' · ') || '—'}</td></tr>`).join('')}</table></div>
      <div class="row"><button class="btn p sm" type="button" data-adtab="measure">${ic('scale')} قياس جديد</button><button class="btn ghost sm" type="button" id="adpprint">${ic('print')} طباعة تقرير التطوّر للأخصائي</button><button class="btn ghost sm" type="button" id="adpdel">حذف هذا الملف</button></div></div>`;
  },

  kids: () => { const D = st('drc') || { goals: ['', '', ''], days: {} }, days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
    return `<div class="card"><h2 style="margin-top:0">${ic('heart')} ${AGE() === 'pre' ? 'برنامج الطفل الصغير: للأولياء والمربّين' : 'برنامج الطفل: للأولياء والمعلّمين'}</h2><p>أقوى ما يُثبت فعاليته عند الطفل هو أن يتعلّم الكبار من حوله طريقة مختلفة في التعامل: <b>انتباه إيجابي أكثر، تعليمات أوضح، روتين ثابت، ونتائج فورية ومتّسقة</b> (Barkley, 2013؛ Evans et al., 2018).</p></div>
    <div class="adgrid">${[
      ['heart', '#6D2077', 'وقت خاص يومي', ['10–15 دقيقة يومياً يختار فيها الطفل اللعب', 'بلا أسئلة ولا أوامر ولا تصحيح', 'صِف ما يفعله واثنِ عليه: «بنيت برجاً عالياً!»', 'هذا يبني العلاقة التي تُنجح باقي الخطّة']],
      ['check', '#5B9E38', 'المدح المحدّد', ['امدح السلوك وليس الشخص فقط: «جلست حتى أنهيت التمرين، برافو»', 'امدح فوراً، وبنسبة أكبر بكثير من الملاحظات', 'اصطده وهو يتصرّف جيداً']],
      ['chat', '#1B5E91', 'تعليمات فعّالة', ['اقترب، انطق اسمه، وانظر في عينيه', 'تعليمة واحدة، قصيرة، بصيغة إيجابية: «ضع الحذاء في مكانه»', 'اطلب منه أن يعيدها', 'انتظر 5 ثوانٍ قبل التكرار']],
      ['grid', '#F39200', 'روتين مرئي', ['لوحة صور للصباح والمساء', 'نفس الترتيب كل يوم', 'مؤقّت ظاهر للوقت', 'جهّز الحقيبة والملابس من الليل']],
      ['scale', '#C0392B', 'نتائج هادئة ومتّسقة', ['تجاهل مخطّط للسلوكيات البسيطة المزعجة', 'نتيجة قصيرة وفورية للسلوك الخطير أو المتكرّر', 'بلا صراخ ولا ضرب: الهدوء يعلّم أكثر', 'نفس القاعدة عند الأبوين']],
      ['doc', '#2E8C8A', 'الواجبات المنزلية', ['مكان ثابت بلا شاشة', 'فترات قصيرة (10–20 دقيقة) مع استراحة حركة', 'ابدأ بالأسهل لكسر المقاومة', 'نقاط على الإنجاز وليس على الكمال']],
      ['book', '#1B5E91', 'في القسم (للمعلّم)', ['مقعد قريب من المعلّم وبعيد عن النافذة', 'تعليمات مقسّمة ومكتوبة على السبورة', 'مهام قصيرة واستراحات حركة مسموحة', 'بطاقة السلوك اليومية بالتنسيق مع البيت']],
      ['leaf', '#5B9E38', 'النوم والشاشات والحركة', ['ساعة نوم ثابتة، ولا شاشة قبل النوم بساعة', 'نشاط بدني يومي (لعب في الخارج، رياضة)', 'وقت شاشة محدّد ومتّفق عليه', 'وجبات منتظمة']]].map(([i, c, t, L]) => `<div class="card adtip" style="--c:${c}"><h3>${ic(i)} ${t}</h3><ul class="small">${L.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>

    <div class="card"><h2 style="margin-top:0">${ic('doc')} بطاقة السلوك اليومية (DRC)</h2><p class="small">أداة مدرسية مدعومة بالأدلة (Pelham & Fabiano, 2008؛ Fabiano et al., 2010): 2–4 أهداف واضحة، يعلّم عليها المعلّم كل يوم بنعم/لا، والطفل يربح نقاطاً تُستبدل في البيت بمكافأة صغيرة متّفق عليها.</p>
      <div class="grid two">${[0, 1, 2].map(i => `<label>الهدف ${i + 1}<input class="in" data-drcg="${i}" maxlength="80" value="${esc(D.goals[i] || '')}" placeholder="${['يبقى في مقعده حتى نهاية التمرين (مع تذكير واحد على الأكثر)', 'يكتب الواجب في الكراس', 'يرفع يده قبل الكلام'][i]}"></label>`).join('')}<label>المكافأة في البيت عند بلوغ الهدف اليومي<input class="in" data-drcr maxlength="80" value="${esc(D.reward || '')}" placeholder="مثال: 20 دقيقة لعب مع أبي"></label></div>
      <div class="table-wrap"><table class="drc"><tr><th>الهدف</th>${days.map(d => `<th>${d}</th>`).join('')}</tr>${[0, 1, 2].map(g => `<tr><td>${esc(D.goals[g] || 'الهدف ' + (g + 1))}</td>${days.map((_, d) => { const v = (D.days[d] || [])[g]; return `<td><button type="button" data-drc="${d}-${g}" class="${v === 1 ? 'y' : v === 0 ? 'n' : ''}">${v === 1 ? 'نعم' : v === 0 ? 'لا' : '·'}</button></td>`; }).join('')}</tr>`).join('')}
      <tr><th>النقاط</th>${days.map((_, d) => `<th>${(D.days[d] || []).filter(v => v === 1).length}/3</th>`).join('')}</tr></table></div>
      <p class="small muted">ابدأ بعتبة سهلة (مثلاً 2 من 3) ليختبر الطفل النجاح، ثم ارفعها تدريجياً.</p>
      <div class="row"><button class="btn ghost sm" type="button" id="drcprint">${ic('print')} طباعة البطاقة للمعلّم</button><button class="btn ghost sm" type="button" id="drcnew">أسبوع جديد</button></div></div>

    <div class="card"><h2 style="margin-top:0">${ic('grid')} لوحة الروتين المرئي</h2><p class="small">اختر الخطوات، ثم اطبعها وعلّقها في البيت.</p>
      <div class="grid two"><div><b>الصباح</b><div class="bneeds" id="rtm">${['أستيقظ', 'أغسل وجهي وأسناني', 'ألبس ملابسي', 'أتناول فطوري', 'أحمل حقيبتي', 'أصلّي'].map(x => `<label><input type="checkbox" value="${x}" checked><span>${x}</span></label>`).join('')}</div></div>
      <div><b>المساء</b><div class="bneeds" id="rte">${['واجباتي', 'أجهّز حقيبتي للغد', 'أجهّز ملابسي', 'أطفئ الشاشة', 'حمام وأسنان', 'قصّة ثم نوم'].map(x => `<label><input type="checkbox" value="${x}" checked><span>${x}</span></label>`).join('')}</div></div></div>
      <button class="btn ghost sm" type="button" id="rtprint">${ic('print')} طباعة اللوحة</button></div>`; },

  adult: () => { const B = st('break') || [], F = st('focus') || { min: 15, n: 0 };
    return `<div class="card"><h2 style="margin-top:0">${ic('compass')} أدوات المراهق والبالغ</h2><p>مبنية على العلاج المعرفي السلوكي لـADHD عند البالغين (Safren et al., 2005, 2010) والعلاج ما وراء المعرفي (Solanto et al., 2010)، وبرامج التنظيم والتخطيط للمراهقين (Langberg et al., 2012). الفكرة الأساسية: <b>لا نعتمد على الذاكرة والإرادة، بل نبني أنظمة خارجية</b>.</p></div>
    <div class="adgrid">${[
      ['doc', 'نظام واحد للتنظيم', ['مفكّرة أو تطبيق واحد فقط للمواعيد', 'قائمة مهام واحدة، تراجعها كل صباح', 'رتّب المهام: (أ) ضروري اليوم، (ب) هذا الأسبوع، (ج) لاحقاً', 'مكان ثابت للمفاتيح والهاتف والأوراق']],
      ['layers', 'قسّم المهام الكبيرة', ['كل خطوة لا تتجاوز 15 دقيقة', 'الخطوة الأولى صغيرة جداً لدرجة يصعب رفضها', 'استعمل الأداة أسفله']],
      ['eye', 'تحكّم في المشتّتات', ['الهاتف في غرفة أخرى أثناء العمل', 'اكتب المشتّت وأجّله بدل أن تلحقه', 'مكان عمل بسيط ونظيف']],
      ['bulb', 'أفكار التأجيل', ['«سأبدأ عندما أكون في المزاج»', '«يجب أن يكون كاملاً»', 'جواب واقعي: «أبدأ 10 دقائق فقط ثم أقرّر»']],
      ['wind', 'تنظيم الانفعال والاندفاع', ['توقّف · تنفّس · سمِّ ما تشعر به · ثم قرّر', 'قاعدة الـ24 ساعة قبل المشتريات أو القرارات الكبيرة', 'السياقة: لا هاتف، ونوم كافٍ قبل الطريق']],
      ['leaf', 'الجسد يساعد الدماغ', ['نوم منتظم أولاً', 'حركة يومية 30 دقيقة', 'انتبه للقهوة ومشروبات الطاقة والمواد: تزيد الصعوبات على المدى البعيد']]].map(([i, t, L]) => `<div class="card adtip"><h3>${ic(i)} ${t}</h3><ul class="small">${L.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>

    <div class="card adfocus"><h2 style="margin-top:0">${ic('pulse')} مؤقّت التركيز مع «تأجيل المشتّت»</h2><p class="small">اختر مدّة تعرف أنك تستطيع التركيز فيها فعلاً (ابدأ صغيراً)، ثم زِدها تدريجياً. كل فكرة أو رغبة تشتّتك: اكتبها هنا وعُد للعمل، ثم ارجع إليها في الاستراحة.</p>
      <div class="row" style="justify-content:center">${[5, 10, 15, 20, 25].map(m => `<button type="button" class="chipb ${F.min === m ? 'on' : ''}" data-fmin="${m}">${m} د</button>`).join('')}</div>
      <div class="clock" id="fclock">${String(F.min).padStart(2, '0')}:00</div><div class="row" style="justify-content:center"><button class="btn p" type="button" id="fgo">ابدأ</button><button class="btn ghost" type="button" id="fstop">توقّف</button></div>
      <form id="fdist" class="row" style="justify-content:center;margin-top:10px"><input class="in" name="d" maxlength="100" placeholder="مشتّت؟ اكتبه هنا وعُد للعمل" style="max-width:360px"><button class="btn ghost sm" type="submit">أجّله</button></form>
      <ul class="small" id="fdl" style="text-align:start;max-width:420px;margin:8px auto">${(st('dist') || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="small muted">جلسات تركيز مكتملة: <b>${F.n}</b></p></div>

    <div class="card"><h2 style="margin-top:0">${ic('layers')} مقسّم المهام</h2><form id="tbf" class="row"><input class="in" name="t" maxlength="100" placeholder="المهمة الكبيرة: مثال «تحضير ملف التسجيل»" style="flex:1;min-width:200px"><button class="btn p sm" type="submit">أضف</button></form>
      ${B.map((t, ti) => `<div class="adstep"><h3 style="justify-content:space-between"><span>${esc(t.t)}</span><button type="button" class="btn ghost sm" data-tbdel="${ti}">حذف</button></h3>${t.s.map((s, si) => `<label class="chk"><input type="checkbox" data-tbc="${ti}-${si}" ${s.d ? 'checked' : ''}><span>${esc(s.t)}</span></label>`).join('')}<form class="row" data-tbadd="${ti}"><input class="in" name="s" maxlength="100" placeholder="خطوة لا تتجاوز 15 دقيقة" style="flex:1;min-width:180px"><button class="btn ghost sm" type="submit">+ خطوة</button></form><div class="adbar"><i style="width:${t.s.length ? Math.round(t.s.filter(s => s.d).length / t.s.length * 100) : 0}%;background:${HEX.green}"></i></div></div>`).join('')}</div>

    <form id="ptf" class="card"><h2 style="margin-top:0">${ic('bulb')} سجلّ أفكار التأجيل</h2>
      <label>المهمة التي أؤجّلها<input class="in" name="task" maxlength="120"></label>
      <label>الفكرة التي تجعلني أؤجّل<input class="in" name="th" maxlength="160" placeholder="مثال: لن أنجح فيها، سأبدأ غداً عندما أرتاح"></label>
      <label>جواب أكثر واقعية<input class="in" name="alt" maxlength="200" placeholder="مثال: لا يلزمني أن أنهيها، فقط أفتح الملف 10 دقائق"></label>
      <label>الخطوة الأولى الصغيرة ومتى<input class="in" name="step" maxlength="120" placeholder="مثال: اليوم 17:00، أكتب العنوان فقط"></label>
      <button class="btn p" type="submit">${ic('check')} احفظ</button>${(st('pt') || []).slice(-4).reverse().map(x => `<div class="prgoal"><b>${esc(x.task)}</b><small>${esc(x.step)}</small></div>`).join('')}</form>`; },

  teen: () => views.adult().replace('أدوات المراهق والبالغ', 'برنامج المراهق') + `<div class="card"><h2 style="margin-top:0">${ic('heart')} للأولياء: العقد الأسري</h2><p class="small">مع المراهق يتراجع أسلوب العقاب ويصبح الاتفاق أنجع: امتيازات واضحة مقابل التزامات واضحة، مكتوبة ومراجعة كل أسبوع.</p>
    <div class="adgrid">${[['ما نطلبه (التزامات)', ['المراجعة 45 دقيقة يومياً قبل الهاتف', 'الهاتف خارج الغرفة بعد 23:00', 'إخبارنا بمكان الخروج والعودة في الوقت']], ['ما يربحه (امتيازات)', ['وقت هاتف أو ألعاب إضافي في نهاية الأسبوع', 'خروج مع الأصدقاء', 'مصروف أو نشاط يختاره']], ['قواعد الحوار', ['جلسة أسبوعية قصيرة وهادئة', 'نتكلّم عن السلوك لا عن الشخص', 'نحتفل بالتقدّم الصغير']]].map(([t, L]) => `<div class="card adtip"><h3>${t}</h3><ul class="small">${L.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <button class="btn ghost sm" type="button" id="ctprint">${ic('print')} طباعة نموذج العقد</button></div>`,
  plan: () => { const tr = st('track') || AGE() || 'child';
    const P = {
      pre: ['طفل ما قبل المدرسة (4–5 سنوات)', 'العلاج الأول الموصى به هو برنامج تدريب الوالدين على إدارة السلوك (AAP, 2019؛ NICE NG87). لا يُلجأ إلى الدواء إلا إذا بقيت الصعوبات شديدة رغم البرنامج، وبقرار طبيب مختص.', [
        ['الأسبوع 0', 'قياس «قبل» (الوالدان + المربّية إن أمكن)، فحص السمع والبصر والنوم', 1], ['الأسبوع 1', 'تثقيف: ما هو ADHD وما ليس هو', 0, 'learn'], ['الأسبوع 2–3', 'الوقت الخاص اليومي والمدح المحدّد', 0, 'kids'], ['الأسبوع 4', 'قياس «أثناء» + تعليمات فعّالة', 1], ['الأسبوع 5–6', 'الروتين المرئي ونظام النقاط', 0, 'kids'], ['الأسبوع 7–8', 'التجاهل المخطّط والنتائج الهادئة', 0, 'kids'], ['الأسبوع 8', 'قياس «أثناء»', 1], ['الأسبوع 9–11', 'التنسيق مع الروضة، والمواقف الصعبة خارج البيت', 0], ['الأسبوع 12', 'قياس «بعد» + خطة الاستمرار', 1], ['+3 أشهر', 'قياس المتابعة', 1]]],
      child: ['طفل (6–12 سنة)', 'خطة متعدّدة الأطراف: تدريب الوالدين، تدخّلات القسم (بطاقة السلوك اليومية)، تنمية مهارات الطفل، وتقييم طبي لإمكانية الدواء حسب الشدّة (AAP, 2019؛ MTA, 1999).', [
        ['الأسبوع 0', 'قياس «قبل» من الوالدين والمعلّم، وتقييم صعوبات التعلّم المصاحبة', 1], ['الأسبوع 1', 'تثقيف الأسرة والطفل بلغة بسيطة', 0, 'learn'], ['الأسبوع 2–3', 'الوقت الخاص، المدح، التعليمات الفعّالة', 0, 'kids'], ['الأسبوع 3', 'إطلاق بطاقة السلوك اليومية مع المعلّم', 0, 'kids'], ['الأسبوع 4', 'قياس «أثناء» (الوالدان + المعلّم)', 1], ['الأسبوع 5–7', 'نظام النقاط في البيت، الواجبات المنزلية، النتائج الهادئة', 0, 'kids'], ['الأسبوع 8', 'قياس «أثناء»، ومراجعة الأهداف', 1], ['الأسبوع 9–11', 'مهارات اجتماعية وتنظيم الانفعال عند الطفل، العلاقة مع الإخوة', 0], ['الأسبوع 12', 'قياس «بعد» + الوقاية من الانتكاس عند الدخول المدرسي', 1], ['+3 أشهر', 'قياس المتابعة', 1]]],
      teen: ['مراهق (13–17 سنة)', 'المراهق شريك في الخطّة: تدريب على التنظيم والتخطيط والواجبات (Langberg et al., 2012)، علاج معرفي سلوكي، تخفيف الصراع الأسري، وحماية من مخاطر الطريق والمواد، مع تقييم طبي عند الحاجة.', [
        ['الأسبوع 0', 'قياس «قبل»: المراهق + الوالدان + الأستاذ', 1], ['الأسبوع 1', 'تثقيف وفهم ذاتي بلا وصم', 0, 'learn'], ['الأسبوع 2–3', 'نظام تنظيم واحد: المفكّرة، الحقيبة، الكراريس', 0, 'adult'], ['الأسبوع 4', 'قياس «أثناء»', 1], ['الأسبوع 5–6', 'مؤقّت التركيز وتقسيم المهام والمراجعة', 0, 'adult'], ['الأسبوع 7', 'أفكار التأجيل والدافعية', 0, 'adult'], ['الأسبوع 8', 'قياس «أثناء» + عقد سلوكي أسري (امتيازات مقابل التزامات)', 1], ['الأسبوع 9–11', 'تنظيم الانفعال، الهاتف والنوم، السلامة على الطريق والمواد', 0], ['الأسبوع 12', 'قياس «بعد» + خطة الامتحانات', 1], ['+3 أشهر', 'قياس المتابعة', 1]]],
      adult: ['بالغ (18 سنة فأكثر)', 'علاج معرفي سلوكي من نحو 12 جلسة (Safren et al., 2010)، مع علاج الاضطرابات المصاحبة (القلق، الاكتئاب، الإدمان)، وتوجيه للطبيب النفسي لتقييم الدواء عند الحاجة.', [
        ['الجلسة 0', 'قياس «قبل»: تقييم ذاتي + شخص قريب، وتاريخ الطفولة', 1], ['الجلسة 1', 'تثقيف وفهم نمط الصعوبات', 0, 'learn'], ['الجلسة 2–3', 'التنظيم والتخطيط: نظام واحد وأولويات', 0, 'adult'], ['الجلسة 4', 'قياس «أثناء» + تقسيم المهام', 1, 'adult'], ['الجلسة 5–6', 'التشتّت: مؤقّت التركيز وتأجيل المشتّت، وتعديل البيئة', 0, 'adult'], ['الجلسة 7–8', 'التفكير التكيّفي وأفكار التأجيل', 0, 'adult'], ['الجلسة 8', 'قياس «أثناء»', 1], ['الجلسة 9–11', 'العمل والعلاقات، المال، الاندفاع والانفعال', 0], ['الجلسة 12', 'قياس «بعد» + الوقاية من الانتكاس', 1], ['+3 أشهر', 'قياس المتابعة', 1]]]};
    const [t, intro, W] = P[tr];
    return `<div class="card"><h2 style="margin-top:0">${ic('grid')} المسار العلاجي حسب العمر</h2><div class="adtrack">${Object.keys(P).map(k => `<button type="button" data-adtrack="${k}" class="${k === tr ? 'on' : ''}">${P[k][0]}</button>`).join('')}</div>
      <h3>${t}</h3><p>${intro}</p><ul class="adweek">${W.map(w => `<li class="${w[2] ? 'm' : ''}"><b>${w[0]}</b><span>${w[2] ? ic('scale') + ' ' : ''}${w[1]}${w[3] ? ` · <a href="#adhd" data-adtab="${w[3]}">افتح الأداة</a>` : w[2] ? ` · <a href="#adhd" data-adtab="measure">قِس الآن</a>` : ''}</span></li>`).join('')}</ul>
      <p class="small muted">المحطات البرتقالية هي محطات القياس: نفس المقاييس، ونفس المجيبين، لنقارن بالأرقام.</p>
      <div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلسة لبدء المسار</a><a class="btn ghost" href="#groups">الجلسات الجماعية للأولياء</a><a class="btn ghost" href="#me">مساحتي العلاجية</a></div></div>
    <div class="grid two"><div class="card"><h3>${ic('heart')} مسار الأولياء</h3><p class="small">إن كان ابنك يعاني: ابدأ بالقياس، ثم أدوات «الأولياء والمدرسة» أسبوعاً بأسبوع، وشارك المعلّم بطاقة السلوك. ليس ذنبك، وأنت أهمّ جزء في العلاج.</p><button class="btn ghost sm" type="button" data-adtab="kids">أدوات الأولياء</button></div>
    <div class="card"><h3>${ic('book')} مسار المعلّم</h3><p class="small">اطبع بطاقة السلوك اليومية، طبّق تعديلات القسم، وأجب عن صورة المعلّم من SNAP-IV في كل محطة قياس: رأيك أساسي لأن الأعراض يجب أن تظهر في أكثر من سياق.</p><button class="btn ghost sm" type="button" data-adtab="measure" data-adwhoset="teacher">قياس المعلّم</button></div></div>
    <p class="safety small">${esc(S.emergency || 'في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.')}</p>`; },

  refs: () => `<div class="card"><h2 style="margin-top:0">${ic('book')} المراجع العلمية</h2><ol class="adrefs">${[
    'American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.; DSM-5-TR).',
    'Faraone, S. V., Banaschewski, T., Coghill, D., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 evidence-based conclusions about the disorder. <i>Neuroscience & Biobehavioral Reviews, 128</i>, 789–818.',
    'Wolraich, M. L., Hagan, J. F., Allan, C., et al. (2019). Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics, 144</i>(4), e20192528.',
    'National Institute for Health and Care Excellence. (2018, updated 2019). <i>Attention deficit hyperactivity disorder: Diagnosis and management</i> (NICE guideline NG87).',
    'Polanczyk, G. V., Willcutt, E. G., Salum, G. A., Kieling, C., & Rohde, L. A. (2014). ADHD prevalence estimates across three decades: An updated systematic review and meta-regression analysis. <i>International Journal of Epidemiology, 43</i>(2), 434–442.',
    'Thomas, R., Sanders, S., Doust, J., Beller, E., & Glasziou, P. (2015). Prevalence of attention-deficit/hyperactivity disorder: A systematic review and meta-analysis. <i>Pediatrics, 135</i>(4), e994–e1001.',
    'Song, P., Zha, M., Yang, Q., Zhang, Y., Li, X., & Rudan, I. (2021). The prevalence of adult attention-deficit hyperactivity disorder: A global systematic review and meta-analysis. <i>Journal of Global Health, 11</i>, 04009.',
    'Faraone, S. V., & Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <i>Molecular Psychiatry, 24</i>(4), 562–575.',
    'Barkley, R. A. (1997). Behavioral inhibition, sustained attention, and executive functions: Constructing a unifying theory of ADHD. <i>Psychological Bulletin, 121</i>(1), 65–94.',
    'Shaw, P., Eckstrand, K., Sharp, W., et al. (2007). Attention-deficit/hyperactivity disorder is characterized by a delay in cortical maturation. <i>Proceedings of the National Academy of Sciences, 104</i>(49), 19649–19654.',
    'Sonuga-Barke, E. J. S. (2003). The dual pathway model of AD/HD: An elaboration of neuro-developmental characteristics. <i>Neuroscience & Biobehavioral Reviews, 27</i>(7), 593–604.',
    'MTA Cooperative Group. (1999). A 14-month randomized clinical trial of treatment strategies for attention-deficit/hyperactivity disorder. <i>Archives of General Psychiatry, 56</i>(12), 1073–1086.',
    'Cortese, S., Adamo, N., Del Giovane, C., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: A systematic review and network meta-analysis. <i>The Lancet Psychiatry, 5</i>(9), 727–738.',
    'Daley, D., van der Oord, S., Ferrin, M., et al. (2014). Behavioral interventions in attention-deficit/hyperactivity disorder: A meta-analysis of randomized controlled trials across multiple outcome domains. <i>Journal of the American Academy of Child & Adolescent Psychiatry, 53</i>(8), 835–847.',
    'Sonuga-Barke, E. J. S., Brandeis, D., Cortese, S., et al. (2013). Nonpharmacological interventions for ADHD: Systematic review and meta-analyses of randomized controlled trials of dietary and psychological treatments. <i>American Journal of Psychiatry, 170</i>(3), 275–289.',
    'Cortese, S., Ferrin, M., Brandeis, D., et al. (2015). Cognitive training for attention-deficit/hyperactivity disorder: Meta-analysis of clinical and neuropsychological outcomes from randomized controlled trials. <i>Journal of the American Academy of Child & Adolescent Psychiatry, 54</i>(3), 164–174.',
    'Cortese, S., Ferrin, M., Brandeis, D., et al. (2016). Neurofeedback for attention-deficit/hyperactivity disorder: Meta-analysis of clinical and neuropsychological outcomes from randomized controlled trials. <i>Journal of the American Academy of Child & Adolescent Psychiatry, 55</i>(6), 444–455.',
    'Pelham, W. E., & Fabiano, G. A. (2008). Evidence-based psychosocial treatments for attention-deficit/hyperactivity disorder. <i>Journal of Clinical Child & Adolescent Psychology, 37</i>(1), 184–214.',
    'Evans, S. W., Owens, J. S., Wymbs, B. T., & Ray, A. R. (2018). Evidence-based psychosocial treatments for children and adolescents with attention deficit/hyperactivity disorder. <i>Journal of Clinical Child & Adolescent Psychology, 47</i>(2), 157–198.',
    'Fabiano, G. A., Vujnovic, R. K., Pelham, W. E., et al. (2010). Enhancing the effectiveness of special education programming for children with attention deficit hyperactivity disorder using a daily report card. <i>School Psychology Review, 39</i>(2), 219–239.',
    'Barkley, R. A. (2013). <i>Defiant children: A clinician\'s manual for assessment and parent training</i> (3rd ed.). Guilford Press.',
    'Langberg, J. M., Epstein, J. N., Becker, S. P., Girio-Herrera, E., & Vaughn, A. J. (2012). Evaluation of the Homework, Organization, and Planning Skills (HOPS) intervention for middle school students with ADHD as implemented by school mental health providers. <i>School Psychology Review, 41</i>(3), 342–364.',
    'Safren, S. A., Perlman, C. A., Sprich, S., & Otto, M. W. (2005). <i>Mastering your adult ADHD: A cognitive-behavioral treatment program</i>. Oxford University Press.',
    'Safren, S. A., Sprich, S., Mimiaga, M. J., et al. (2010). Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD and persistent symptoms: A randomized controlled trial. <i>JAMA, 304</i>(8), 875–880.',
    'Solanto, M. V., Marks, D. J., Wasserstein, J., et al. (2010). Efficacy of meta-cognitive therapy for adult ADHD. <i>American Journal of Psychiatry, 167</i>(8), 958–968.',
    'Cerrillo-Urbina, A. J., García-Hermoso, A., Sánchez-López, M., et al. (2015). The effects of physical exercise in children with attention deficit hyperactivity disorder: A systematic review and meta-analysis of randomized control trials. <i>Child: Care, Health and Development, 41</i>(6), 779–788.',
    'Chang, Z., Lichtenstein, P., D\'Onofrio, B. M., Sjölander, A., & Larsson, H. (2014). Serious transport accidents in adults with attention-deficit/hyperactivity disorder and the effect of medication. <i>JAMA Psychiatry, 71</i>(3), 319–325.',
    '<b>المقاييس:</b> Kessler, R. C., Adler, L., Ames, M., et al. (2005). The World Health Organization Adult ADHD Self-Report Scale (ASRS). <i>Psychological Medicine, 35</i>(2), 245–256.',
    'Sonnby, K., Skordas, K., Olofsdotter, S., et al. (2015). Validation of the World Health Organization Adult ADHD Self-Report Scale for adolescents. <i>Nordic Journal of Psychiatry, 69</i>(3), 216–223.',
    'Swanson, J. M., Kraemer, H. C., Hinshaw, S. P., et al. (2001). Clinical relevance of the primary findings of the MTA: Success rates based on severity of ADHD and ODD symptoms at the end of treatment. <i>Journal of the American Academy of Child & Adolescent Psychiatry, 40</i>(2), 168–179.',
    'Bussing, R., Fernandez, M., Harwood, M., et al. (2008). Parent and teacher SNAP-IV ratings of attention deficit hyperactivity disorder symptoms: Psychometric properties and normative ratings from a school district sample. <i>Assessment, 15</i>(3), 317–328.',
    'Law, D., & Jacob, J. (2015). <i>Goals and goal based outcomes (GBOs): Some useful information</i> (3rd ed.). CAMHS Press.'].map(x => `<li dir="ltr" style="text-align:left">${x}</li>`).join('')}</ol>
    <p class="small muted">مقاييس أخرى في المكتبة: <a href="#scale-nichq-vanderbilt">فاندربيلت</a> (محمي، نسخته الرسمية عند الأخصائي) · <a href="#scale-sdq">SDQ</a> · <a href="#scale-asrs">ASRS الجزء أ</a> · <a href="#scale-snap-iv">SNAP-IV</a>. مؤشر الأثر الوظيفي في هذا المسار أداة متابعة داخلية غير مقنّنة.</p></div>`
};

/* ---------- page & wiring ---------- */
V.adhd = () => head() + `<section class="band" id="adroot" style="padding-top:16px"><div class="wrap"><div class="adtop"><p class="small muted" style="margin:0">${ic('lock')} بياناتك تبقى على جهازك.</p><div class="row">${AGE() ? `<span class="chipb on">${esc(AGEINFO[AGE()][0])}</span><button class="btn ghost sm" type="button" id="adagechg">تغيير الفئة العمرية</button>` : ''}<button class="btn p sm" type="button" data-adtab="measure">${ic('scale')} قِس الآن</button></div></div>
  <div id="adagebox">${AGE() ? '' : ageCard()}</div><div class="prtabs fqtabs" id="adtabs" ${AGE() ? '' : 'hidden'}>${TABS_().map(t => `<button type="button" data-adtab="${t[0]}" class="${t[0] === (st('tab') || 'learn') ? 'on' : ''}">${ic(t[2])}<span>${t[1]}</span></button>`).join('')}</div><div id="adview" class="prview"></div></div></section>`;

let timer = null; const cur = () => st('tab') || 'learn';
function show(tab) {
  clearInterval(timer); timer = null; put('tab', tab);
  $$('#adtabs button').forEach(b => b.classList.toggle('on', b.dataset.adtab === tab)); const v = $('#adview'); if (!v) return; v.innerHTML = views[tab](); v.classList.remove('grow'); void v.offsetWidth; v.classList.add('grow');
  (wire[tab] || (() => {}))(v);
}
const draft = () => st('draft') || {};
const wire = {
  measure(v) {
    const f = $('#adf');
    v.querySelectorAll('[data-adband]').forEach(b => b.onclick = () => { put('draft', Object.assign(draft(), { band: b.dataset.adband, who: null, tp: null, alias: $('[name=alias]', f).value })); show('measure'); });
    v.querySelectorAll('[data-adwho]').forEach(b => b.onclick = () => { put('draft', Object.assign(draft(), { who: b.dataset.adwho, tp: null, alias: $('[name=alias]', f).value })); show('measure'); });
    $('[name=alias]', f).onchange = e => { put('draft', Object.assign(draft(), { alias: e.target.value, tp: null })); show('measure'); };
    const odd = $('[name=odd]', f), oddSync = () => $$('[data-oddq]', f).forEach(q => q.hidden = odd && !odd.checked);
    if (odd) { odd.onchange = () => { put('draft', Object.assign(draft(), { odd: odd.checked })); oddSync(); }; oddSync(); }
    $$('[name^=gv]', f).forEach(r => r.oninput = () => { $(`[data-gvv="${r.name.slice(2)}"]`, f).textContent = r.value; });
    f.onsubmit = e => {
      e.preventDefault(); const dr = draft(), band = dr.band || AGE() || 'child', B = BANDS.find(b => b[0] === band), who = dr.who && B[2].some(w => w[0] === dr.who) ? dr.who : B[2][0][0];
      const r = score(new FormData(f), band, who); if (r.err) { $('#aderr').textContent = r.err; return; }
      const alias = $('[name=alias]', f).value.trim(), k = pid(alias, band, who), P = profiles(), p = P[k] || { list: [] };
      p.list = p.list.filter(x => x.tp !== r.tp).concat([r]); if (!p.goals && r.goals.length) p.goals = r.goals.map(g => ({ t: g.t })); P[k] = p; saveProfiles(P);
      put('psel', k); put('draft', Object.assign(dr, { alias, tp: null }));
      T.hook('results', { scale: 'ADHD-' + r.inst.toUpperCase(), band, informant: who, timepoint: r.tp, inattention: r.ia, hyperactivity: r.hi, odd: r.odd, impact: r.impPct, presentation: r.pres || 'subthreshold' });
      T.sfx && T.sfx('chime');
      const base = p.list.find(x => x.tp === 't0');
      $('#adres').innerHTML = resultCard(r, base); $('#aderr').textContent = '';
      const pb = $('#adres [data-adprint]'); if (pb) pb.onclick = () => printResult(r);
      setTimeout(() => $('#adres .prres').scrollIntoView({ behavior: 'smooth' }), 120);
    };
  },
  progress(v) {
    const s = $('#adpsel'); if (s) s.onchange = () => { put('psel', s.value); show('progress'); };
    const pp = $('#adpprint'); if (pp) pp.onclick = () => { const P = profiles(), k = st('psel') && P[st('psel')] ? st('psel') : Object.keys(P).pop(); printProgress(k, P[k]); };
    const pd = $('#adpdel'); if (pd) pd.onclick = () => { const P = profiles(), k = st('psel') && P[st('psel')] ? st('psel') : Object.keys(P).pop(); if (!confirmDel()) return; delete P[k]; saveProfiles(P); put('psel', null); show('progress'); };
  },
  kids(v) {
    const D = st('drc') || { goals: ['', '', ''], days: {} }, save = () => put('drc', D);
    $$('[data-drcg]', v).forEach(i => i.onchange = () => { D.goals[+i.dataset.drcg] = i.value.trim(); save(); show('kids'); });
    const rw = $('[data-drcr]', v); rw.onchange = () => { D.reward = rw.value.trim(); save(); };
    $$('[data-drc]', v).forEach(b => b.onclick = () => { const [d, g] = b.dataset.drc.split('-').map(Number), row = D.days[d] = D.days[d] || [], cur = row[g]; row[g] = cur === 1 ? 0 : cur === 0 ? null : 1; save(); T.sfx && T.sfx('pop'); show('kids'); });
    $('#drcnew').onclick = () => { D.days = {}; save(); show('kids'); };
    $('#drcprint').onclick = () => T.printDoc('بطاقة السلوك اليومية', T.sheetHead('بطاقة السلوك اليومية (DRC)', 'للتنسيق بين البيت والمدرسة') + `<p>الاسم: ............................ · الأسبوع: ....................</p><table><tr><th>الهدف</th>${['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'].map(d => `<th>${d}<br>نعم / لا</th>`).join('')}</tr>${[0, 1, 2].map(g => `<tr><td>${esc(D.goals[g] || '')}<div class="ln"></div></td>${'<td></td>'.repeat(5)}</tr>`).join('')}<tr><th>توقيع المعلّم(ة)</th>${'<td></td>'.repeat(5)}</tr></table><p>المكافأة في البيت: ${esc(D.reward || '..............................')}</p>`, 'daily-report-card');
    $('#rtprint').onclick = () => { const L = id => $$('#' + id + ' input:checked').map(i => i.value); T.printDoc('لوحة الروتين', T.sheetHead('لوحة الروتين اليومي', 'علّقها في مكان ظاهر') + ['rtm', 'rte'].map((id, i) => `<h2>${i ? 'المساء' : 'الصباح'}</h2><table>${L(id).map((x, n) => `<tr><td style="width:40px;text-align:center">${n + 1}</td><td style="font-size:20px">${esc(x)}</td><td style="width:60px">☐</td></tr>`).join('')}</table>`).join(''), 'routine'); };
  },
  adult(v) {
    const F = st('focus') || { min: 15, n: 0 };
    $$('[data-fmin]', v).forEach(b => b.onclick = () => { F.min = +b.dataset.fmin; put('focus', F); show(cur()); });
    $('#fgo').onclick = () => { clearInterval(timer); let s = F.min * 60; const c = $('#fclock'); T.sfx && T.sfx('rise');
      timer = setInterval(() => { s--; c.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); if (s <= 0) { clearInterval(timer); timer = null; F.n++; put('focus', F); T.sfx && T.sfx('chime'); T.toast('أحسنت! استراحة 5 دقائق، ثم راجع قائمة المشتّتات.'); T.hook('exercises', { kind: 'adhd-focus', minutes: F.min }); show(cur()); } }, 1000); };
    $('#fstop').onclick = () => { clearInterval(timer); timer = null; show(cur()); };
    $('#fdist').onsubmit = e => { e.preventDefault(); const i = e.target.d, x = i.value.trim(); if (!x) return; const L = st('dist') || []; L.push(x); put('dist', L.slice(-20)); i.value = ''; $('#fdl').insertAdjacentHTML('beforeend', `<li>${esc(x)}</li>`); };
    const B = st('break') || [], save = () => put('break', B);
    $('#tbf').onsubmit = e => { e.preventDefault(); const t = e.target.t.value.trim(); if (!t) return; B.push({ t, s: [] }); save(); show(cur()); };
    $$('[data-tbadd]', v).forEach(f => f.onsubmit = e => { e.preventDefault(); const s = f.s.value.trim(); if (!s) return; B[+f.dataset.tbadd].s.push({ t: s, d: false }); save(); show(cur()); });
    $$('[data-tbc]', v).forEach(c => c.onchange = () => { const [a, b] = c.dataset.tbc.split('-').map(Number); B[a].s[b].d = c.checked; save(); if (c.checked) { T.sfx && T.sfx('pop'); } show(cur()); });
    $$('[data-tbdel]', v).forEach(b => b.onclick = () => { B.splice(+b.dataset.tbdel, 1); save(); show(cur()); });
    $('#ptf').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target), x = { task: (d.get('task') || '').trim(), th: (d.get('th') || '').trim(), alt: (d.get('alt') || '').trim(), step: (d.get('step') || '').trim(), at: new Date().toISOString() }; if (!x.task) return T.toast('اكتب المهمة'); const L = st('pt') || []; L.push(x); put('pt', L.slice(-30)); T.hook('exercises', { kind: 'adhd-procrastination' }); T.toast('حُفظ ✓'); show(cur()); };
  },
  teen(v) { wire.adult(v); $('#ctprint').onclick = () => T.printDoc('العقد الأسري', T.sheetHead('العقد الأسري', 'اتفاق بين المراهق ووالديه') + `<table><tr><th>ألتزم بـ</th><th>أربح مقابله</th></tr>${'<tr><td><div class="ln"></div></td><td><div class="ln"></div></td></tr>'.repeat(4)}</table><p>نراجع العقد يوم: ................ · توقيع المراهق: ................ · توقيع الوالدين: ................</p>`, 'family-contract'); },
  plan(v) { $$('[data-adtrack]', v).forEach(b => b.onclick = () => { put('track', b.dataset.adtrack); show('plan'); }); }
};
const confirmDel = () => { try { return window.confirm('حذف كل قياسات هذا الملف من جهازك؟'); } catch (e) { return true; } };
function printResult(r) {
  const tpL = (TP.find(t => t[0] === r.tp) || TP[0])[2], items = r.inst === 'asrs' ? ASRS18 : SNAP, opts = r.inst === 'asrs' ? ASRS_OPT : SNAP_OPT;
  T.printDoc('نتيجة قياس ADHD', T.sheetHead('قياس فرط الحركة وتشتّت الانتباه', tpL + ' · ' + (r.inst === 'asrs' ? 'ASRS-v1.1' : 'SNAP-IV')) + `<p>نقاط القوة: ${r.strengths.map(esc).join('، ') || '—'}</p>
    <table><tr><th>البعد</th><th>المتوسط</th><th>عدد الأعراض العالية</th></tr><tr><td>نقص الانتباه</td><td>${r.ia}</td><td>${r.iac}/9</td></tr><tr><td>فرط الحركة والاندفاعية</td><td>${r.hi}</td><td>${r.hic}/9</td></tr>${r.odd != null ? `<tr><td>التحدّي والمعارضة</td><td>${r.odd}</td><td>${r.oddc}/8</td></tr>` : ''}<tr><td>الأثر الوظيفي</td><td colspan="2">${r.impPct}%</td></tr></table>
    <h3>الإجابات</h3><table>${r.v.map((x, i) => `<tr><td>${i + 1}. ${esc(items[i])}</td><td>${opts[x]}</td></tr>`).join('')}</table>
    ${r.goals.length ? `<h3>الأهداف</h3><table>${r.goals.map(g => `<tr><td>${esc(g.t)}</td><td>${g.v}/10</td></tr>`).join('')}</table>` : ''}<p class="small">تقييم استكشافي ذاتي، وليس تشخيصاً.</p>`, 'adhd-result');
}
function printProgress(k, p) {
  if (!p) return; const L = p.list;
  T.printDoc('تقرير تطوّر ADHD', T.sheetHead('تقرير التطوّر: قبل · أثناء · بعد', k.split('|')[0]) + `<table><tr><th>المحطة</th><th>التاريخ</th><th>المقياس</th><th>نقص الانتباه</th><th>فرط الحركة</th><th>المعارضة</th><th>الأثر</th><th>الأهداف</th></tr>${L.map(r => `<tr><td>${(TP.find(t => t[0] === r.tp) || TP[0])[2]}</td><td>${new Date(r.at).toLocaleDateString('ar-DZ')}</td><td>${r.inst === 'asrs' ? 'ASRS' : 'SNAP-IV'}</td><td>${r.ia}</td><td>${r.hi}</td><td>${r.odd != null ? r.odd : '—'}</td><td>${r.impPct}%</td><td>${r.goals.map(g => esc(g.t) + ': ' + g.v).join('<br>') || '—'}</td></tr>`).join('')}</table><p class="small">تقييم استكشافي ذاتي، وليس تشخيصاً.</p>`, 'adhd-progress');
}

after.adhd = () => {
  if (!$('#adhd-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const root = $('#adroot');
  root.addEventListener('click', e => { const b = e.target.closest('[data-adtab]'); if (!b || !$('#adview')) return; e.preventDefault(); if (b.dataset.adwhoset) put('draft', Object.assign(draft(), { who: b.dataset.adwhoset, band: draft().band === 'adult' || draft().band === 'pre' ? 'child' : draft().band || 'child', tp: null })); show(b.dataset.adtab); T.sfx && T.sfx('whoosh'); window.scrollTo({ top: $('#adtabs').getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' }); });
  const setAge = a => { put('age', a); put('track', null); const d = draft(); d.band = a; d.who = null; d.tp = null; put('draft', d); const t = st('tab'); if (['kids', 'teen', 'adult'].includes(t)) put('tab', PROG[a][0]); T.route(); };
  root.addEventListener('click', e => { const b = e.target.closest('[data-adage]'); if (b) setAge(b.dataset.adage); });
  const chg = $('#adagechg'); if (chg) chg.onclick = () => { $('#adagebox').innerHTML = ageCard(); $('#adagebox').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  if (!AGE()) return;
  let t = st('tab') || 'learn'; if (!TABS_().some(x => x[0] === t)) t = 'learn';
  show(t);
};
document.addEventListener('click', e => { const a = e.target.closest('[data-adgo]'); if (a) put('tab', a.dataset.adgo); });

/* services card, next to the anxiety program */
const psv = V.services; if (psv) V.services = () => { const h = psv(), card = `<a class="card rv recsv" href="#adhd" data-adgo="learn" style="background:linear-gradient(135deg,#FFF4E5,#fff)">${T.icBox('pulse', 'orange')}<div><h3 style="margin:0">برنامج فرط الحركة وتشتّت الانتباه (ADHD)</h3><p class="small muted" style="margin:4px 0 0">لكل الأعمار: قياس قبل وأثناء وبعد، أدوات للأولياء والمعلّمين، وعلاج معرفي سلوكي للمراهق والبالغ.</p></div></a>`;
  return h.includes('<a class="card rv recsv grpsv" href="#groups">') ? h.replace('<a class="card rv recsv grpsv" href="#groups">', card + '<a class="card rv recsv grpsv" href="#groups">') : h; };
})();
