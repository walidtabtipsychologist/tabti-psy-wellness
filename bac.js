/* Tabti Psy Wellness — «سنة ناجحة: الباك والبيام»: year-round psychological preparation for BAC / BEM students and their parents.
   Routes: #bac (hub) · #bac-students · #bac-parents · #bac-plan (interactive year plan, printable) · #bac-book (booking request → WhatsApp).
   Offers: individual sessions, group workshops, short courses, parents programme, family session. On request, all year.
   No invented prices or dates: they are given on request. Under-18 individual sessions need a parent's consent.
   Science: retrieval practice (Roediger & Karpicke, 2006), spacing (Cepeda et al., 2006), sleep and memory (Diekelmann & Born, 2010),
   expressive writing before exams (Ramirez & Beilock, 2011), test-anxiety interventions (von der Embse et al., 2013). */
{
const T = window.TW;
if (T) {
const { $, $$, esc, ic, V, after, store } = T;
const WA = 'https://wa.me/213770103059';
const HEX = { blue: '#2B4C9B', green: '#5DA645', orange: '#EE9B3C', purple: '#8A4FA8', navy: '#1F2F5C' };
const DI = (n, h) => { try { return typeof ICON === 'function' ? ICON(n, h) : ''; } catch (e) { return ''; } };

if (!document.getElementById('bac-css')) { const s = document.createElement('style'); s.id = 'bac-css'; s.textContent = `
.bhero{background:linear-gradient(150deg,#DCE6F2,#E6DCF0 55%,#FBF8F3);padding:clamp(28px,5vw,64px) 0}
.bhero .wrap{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));align-items:center}
.bhero h1{font-size:clamp(30px,5vw,46px);line-height:1.15;color:#1F2F5C;margin:10px 0}
.bhero svg{width:100%;max-width:500px;display:block;margin:0 auto}
.bhero .path{stroke-dasharray:900;stroke-dashoffset:900;animation:bdraw 3s ease forwards .3s}.bhero .cap{animation:bpop .6s cubic-bezier(.3,1.6,.5,1) both 2.8s;transform-origin:center;transform-box:fill-box}
@keyframes bdraw{to{stroke-dashoffset:0}}@keyframes bpop{from{transform:scale(0)}to{transform:scale(1)}}
.boffer{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.boffer .card{border-top:5px solid var(--c);display:grid;gap:8px;align-content:start}
.byear{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr))}
.byear .m{background:#fff;border-radius:16px;padding:12px 14px;border-inline-start:5px solid var(--c)}
.byear .m b{display:block;color:var(--c)}.byear .m small{display:block;color:#606779;margin-top:4px;line-height:1.7}
.bpain{display:flex;flex-wrap:wrap;gap:8px}.bpain span{background:#FEF4E8;border-radius:99px;padding:7px 14px;font-weight:600;font-size:14.5px}
.bsci{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))}
.bsci .card b{color:#2B4C9B}
.bplan{display:grid;gap:10px}.bplan .row3{display:grid;grid-template-columns:110px 1fr 1fr;gap:10px;align-items:start;background:#fff;border-radius:14px;padding:12px}
.bplan .row3 b{color:#1F2F5C}.bplan h4{margin:0 0 4px;font-size:13px;color:#606779}
@media(max-width:640px){.bplan .row3{grid-template-columns:1fr}}
`; document.head.appendChild(s); }

/* ---------- shared content ---------- */
const OFFERS = [
  ['user', 'blue', 'حصص فردية', 'للطالب: قلق الامتحان، التسويف، التركيز، النوم، الثقة بالنفس. خطة شخصية ومتابعة منتظمة.', 'individual'],
  ['layers', 'purple', 'ورشات جماعية', 'مجموعات صغيرة (8–10) ببرنامج من 6 لقاءات: أفهم قلقي، جسدي يهدأ، أفكاري ليست حقائق، وقتي بيدي، أركّز وأتذكّر، يوم الامتحان.', 'group'],
  ['book', 'green', 'دورات قصيرة', 'دورة مركّزة حسب الطلب: طرق المراجعة المدعومة علمياً، أو تهدئة قلق الامتحان، أو تنظيم الوقت.', 'course'],
  ['heart', 'orange', 'برنامج الأولياء', '4 لقاءات للأولياء: من الضغط إلى الدعم، كلمات تبني، بيت يساعد على النجاح، أيام الامتحان والنتيجة.', 'parents'],
  ['hands', 'navy', 'جلسة عائلية: خطة السنة', 'الولي والابن معاً: نتّفق على أهداف واقعية وخطة سنة كاملة يلتزم بها الطرفان.', 'family']
];
const YEAR = [
  ['سبتمبر – أكتوبر', 'blue', 'البداية الهادئة', 'نحدّد الأهداف والإيقاع، نبني روتين نوم ومراجعة، ونقيس القلق في البداية.'],
  ['نوفمبر – ديسمبر', 'purple', 'العادات', 'مراجعة بالاسترجاع النشط والتكرار المتباعد، وأول تقييم للفصل بلا جلد للذات.'],
  ['جانفي – فيفري', 'green', 'منتصف الطريق', 'نراجع الخطة، نعالج التسويف ومشتّتات الهاتف، ونقوّي الدافعية.'],
  ['مارس – أفريل', 'orange', 'التدريب', 'امتحانات تجريبية، تدريب على التهدئة داخل القاعة، وتعديل الأفكار الكارثية.'],
  ['ماي', 'blue', 'المراجعة النهائية', 'جدول واقعي، نوم ثابت، وتخفيف الضغط في البيت.'],
  ['جوان', 'purple', 'أيام الامتحان', 'بطاقة إسعاف شخصية، كتابة القلق قبل الامتحان، ودعم هادئ من الأولياء. (المواعيد حسب الرزنامة الرسمية لوزارة التربية الوطنية.)']
];
const SCI = [
  ['الاسترجاع النشط', 'اختبار النفس يثبّت المعلومات أكثر من إعادة القراءة (Roediger & Karpicke, 2006).'],
  ['التكرار المتباعد', 'توزيع المراجعة على أيام وأسابيع أنفع من الحفظ المكثّف ليلة الامتحان (Cepeda وزملاؤه، 2006).'],
  ['النوم والذاكرة', 'النوم يساعد على تثبيت ما تعلّمناه (Diekelmann & Born, 2010).'],
  ['كتابة القلق', 'كتابة المخاوف لدقائق قبل الامتحان حسّنت أداء الطلبة القلقين في تجربة منشورة (Ramirez & Beilock, 2011).'],
  ['علاج قلق الامتحان', 'التدخّلات المعرفية السلوكية والتدريب على المهارات تخفّف قلق الامتحان لدى المراهقين (von der Embse وزملاؤه، 2013).']
];
const FAQ = [
  ['متى نبدأ؟ هل البرنامج فقط قبل الامتحان؟', 'لا. التسجيل مفتوح طوال السنة، والأفضل البدء من سبتمبر أو أكتوبر لبناء العادات بهدوء. ومن ينضمّ متأخراً نكيّف له الخطة حسب الوقت المتبقّي.'],
  ['هل هذه دروس دعم في المواد؟', 'لا. نحن لا ندرّس الرياضيات أو الفيزياء. نعمل على الجانب النفسي والمنهجي: القلق، التسويف، التركيز، طرق المراجعة، النوم، والثقة بالنفس. وهو مكمّل للدروس، لا بديل عنها.'],
  ['هل يجب أن يكون ابني «مريضاً» ليستفيد؟', 'أبداً. البرنامج لكل طالب يريد سنة منظّمة وهادئة. وإذا لاحظنا صعوبة أعمق، نقترح متابعة مناسبة.'],
  ['ما الفرق بين الحصص الفردية والورشات الجماعية؟', 'الفردية مفصّلة على مقاس الطالب ووتيرته. الجماعية (8–10 طلبة) أقل تكلفة، ويكتشف فيها الطالب أنه ليس وحده. ويمكن الجمع بينهما.'],
  ['ما الفرق بين الباك والبيام في البرنامج؟', 'طلبة البيام (14–16 سنة تقريباً) يحتاجون أنشطة أقصر وأكثر لعباً ومشاركة أكبر من الأولياء. طلبة الباك نعمل معهم أكثر على الاستقلالية، ضغط التوجيه الجامعي، والمعدل.'],
  ['هل الجلسات أونلاين؟', 'نعم، حالياً أونلاين. والحضوري بالعيادة في وهران بعد عيد الفطر (بعد رمضان).'],
  ['كم مدة الحصة؟', 'الحصة الفردية ساعة كحدّ أقصى. لقاء الورشة الجماعية 90 دقيقة تقريباً.'],
  ['هل ما يقوله ابني يبقى سرّياً عن الولي؟', 'نحترم خصوصية المراهق ليثق ويتكلّم. نشارك الولي الخطوط العامة والخطة باتفاق مسبق، ونُعلمه فوراً إذا كان هناك خطر على سلامة ابنه.'],
  ['هل يلزم حضور الولي؟', 'الحصص الفردية لمن هم دون 18 سنة تتطلّب موافقة الولي. وننصح الأولياء ببرنامجهم أو بجلسة عائلية لبناء خطة السنة معاً.'],
  ['كم السعر؟', 'يُحدَّد حسب الصيغة (فردية، جماعية، دورة، عائلية) ويُعلن قبل الحجز، دون أي التزام قبل الاتفاق.'],
  ['هل تضمنون النجاح أو معدلاً معيّناً؟', 'لا نَعِد بنتيجة، فلا أحد يستطيع ذلك بصدق. ما نقدّمه أدوات مدعومة علمياً تساعد الطالب على أن يراجع ويجتاز الامتحان في أفضل حالاته.'],
  ['وماذا لو لم ينجح ابني؟', 'نرافق الطالب والعائلة بعد النتيجة أيضاً: تقبّل، فهم ما حدث، والتخطيط للخطوة التالية دون لوم.']
];
const faqBlock = () => `<h2 style="margin-top:28px">أسئلة شائعة</h2>${FAQ.map(([q, a]) => `<details class="card" style="margin-bottom:8px"><summary style="font-weight:700;cursor:pointer">${q}</summary><p style="margin:8px 0 0;line-height:1.85">${a}</p></details>`).join('')}`;
const SAFE = '<p class="small" style="background:#FEF4E8;border-radius:12px;padding:10px 14px">إذا لاحظت على ابنك حزناً مستمراً، انسحاباً، أو كلاماً عن إيذاء النفس، لا تنتظر الامتحان: تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.</p>';
const NOTE = '<p class="small muted">الحصص الفردية لمن هم دون 18 سنة تتطلّب موافقة الولي. المواعيد والأسعار تُحدَّد عند الطلب. الجلسات أونلاين حالياً، والحضوري بالعيادة بعد عيد الفطر (بعد رمضان).</p>';

const HERO = `<svg viewBox="0 0 420 300" role="img" aria-label="طريق سنة دراسية نحو النجاح">
<path d="M40 260c-14-100 60-200 180-200s190 80 168 180c-8 34-50 50-100 50H90c-30 0-48-8-50-30z" fill="#fff" opacity=".55"/>
<path class="path" d="M60 250 C 120 250, 120 200, 170 200 S 230 150, 270 150 S 330 100, 350 70" fill="none" stroke="#2B4C9B" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 10"/>
<g font-family="Alexandria,sans-serif" font-size="12" font-weight="700" fill="#1F2F5C"><circle cx="60" cy="250" r="9" fill="#5DA645"/><text x="60" y="280" text-anchor="middle">سبتمبر</text>
<circle cx="170" cy="200" r="9" fill="#8A4FA8"/><text x="170" y="228" text-anchor="middle">جانفي</text><circle cx="270" cy="150" r="9" fill="#EE9B3C"/><text x="270" y="178" text-anchor="middle">أفريل</text></g>
<g class="cap" transform="translate(350 62)"><path d="M-30 0 L0 -14 L30 0 L0 14z" fill="#1F2F5C"/><path d="M-18 6v14c10 8 26 8 36 0V6L0 14z" fill="#2B4C9B"/><path d="M26 2v18" stroke="#EE9B3C" stroke-width="3"/><circle cx="26" cy="22" r="4" fill="#EE9B3C"/></g>
<g transform="translate(95 120)"><rect x="-10" y="40" width="80" height="8" rx="4" fill="#C9B6DD"/><circle cx="30" cy="0" r="16" fill="#F6D2B8"/><path d="M14 -4c0-14 8-20 16-20s16 6 16 20c-4-8-9-11-16-11s-12 3-16 11z" fill="#3E3350"/><path d="M12 40c0-18 8-26 18-26s18 8 18 26z" fill="#8FA9C9"/><rect x="40" y="26" width="26" height="16" rx="3" fill="#fff" stroke="#2B4C9B" stroke-width="2"/></g>
<g transform="translate(40 150)"><circle cx="0" cy="0" r="13" fill="#E8B996"/><path d="M-13 -2c-2-12 6-18 13-18s15 6 13 18c-3-7-7-10-13-10s-10 3-13 10z" fill="#5A4636"/><path d="M-14 34c0-16 6-22 14-22s14 6 14 22z" fill="#9BC4B0"/><path d="M12 18 q18 -8 30 0" stroke="#E8B996" stroke-width="6" fill="none" stroke-linecap="round"/></g></svg>`;

const sign = `<p class="small muted" style="margin-top:14px">تابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي · <span dir="ltr">@tabtiwalid.psy</span></p>`;
const offerCards = (filter) => `<div class="boffer">${OFFERS.filter(o => !filter || filter.includes(o[4])).map(([i, h, t, d, k]) => `<div class="card" style="--c:${HEX[h]}"><span class="wti">${DI(i, h === 'navy' ? 'blue' : h)}</span><h3 style="margin:0">${t}</h3><p class="small" style="margin:0;line-height:1.8">${d}</p><a class="btn sm o" href="#bac-book" data-bk="${k}" style="justify-self:start">احجز حسب الطلب</a></div>`).join('')}</div>`;
const yearBlock = () => `<div class="byear">${YEAR.map(([m, h, t, d]) => `<div class="m" style="--c:${HEX[h]}"><b>${m} · ${t}</b><small>${d}</small></div>`).join('')}</div>`;
const sciBlock = () => `<div class="bsci">${SCI.map(([t, d]) => `<div class="card"><b>${t}</b><p class="small" style="margin:6px 0 0;line-height:1.8">${d}</p></div>`).join('')}</div>`;
const heroBox = (k, t, p, ctas) => `<section class="bhero"><div class="wrap"><div><span class="tag c c-blue">${k}</span><h1>${t}</h1><p style="font-size:17.5px;line-height:1.9;max-width:560px">${p}</p><div class="row" style="gap:10px;flex-wrap:wrap">${ctas}</div></div><div>${HERO}</div></div></section>`;
document.addEventListener('click', e => { const a = e.target.closest('[data-bk]'); if (a) window.__bk = a.dataset.bk; });

/* ---------- hub ---------- */
V.bac = () => heroBox('نقراو بلا ضغط · تسيير جيد ومشوار ناجح', 'سنة ناجحة في الباك والبيام: للطالب ووليّه', 'تحضير نفسي منظّم من سبتمبر إلى جوان، وليس فقط حين يقترب الامتحان: حصص فردية، ورشات جماعية، دورات قصيرة، وبرنامج للأولياء لبناء خطة سنة ناجحة معاً.',
  `<a class="btn o" href="#bac-students">أنا طالب</a><a class="btn p" href="#bac-parents">أنا وليّ</a><a class="btn ghost" href="#bac-plan">ابنِ خطة سنتك</a>`) + `
  <section class="band"><div class="wrap"><h2>ماذا نقدّم؟</h2><p class="muted">كل العروض حسب الطلب وبالحجز، طوال السنة الدراسية.</p>${offerCards()}</div></section>
  <section class="band" style="background:#FBF8F3"><div class="wrap"><h2>سنة كاملة، خطوة بخطوة</h2><p class="muted">مثال على مسار السنة. نكيّفه حسب الطالب ووقت انضمامه.</p>${yearBlock()}</div></section>
  <section class="band"><div class="wrap"><h2>ما يقوله العلم عن المراجعة والقلق</h2>${sciBlock()}<div class="grid two" style="margin-top:18px">
    <a class="card hov c-blue" href="#bac-students" style="border-top:5px solid ${HEX.blue}"><h3>${ic('book')} صفحة الطلبة</h3><p class="small muted">قلق الامتحان، التسويف، التركيز، والنوم.</p></a>
    <a class="card hov c-green" href="#bac-parents" style="border-top:5px solid ${HEX.green}"><h3>${ic('heart')} صفحة الأولياء</h3><p class="small muted">من الضغط إلى الدعم، وخطة عائلية للسنة.</p></a></div>
    ${faqBlock()}${SAFE}${NOTE}${sign}</div></section>`;

/* ---------- students landing ---------- */
V['bac-students'] = () => heroBox('طلبة الرابعة متوسط والثالثة ثانوي', 'ادرس بذكاء، واجتز الامتحان بهدوء', 'إذا كان القلق يسرق تركيزك، أو التسويف يأكل وقتك، أو تخاف أن تنسى كل شيء يوم الامتحان، فهذا البرنامج لك. نعمل معك طوال السنة بأدوات مجرّبة علمياً.',
  `<a class="btn o" href="#bac-book" data-bk="individual">احجز حصة فردية</a><a class="btn ghost" href="#bac-book" data-bk="group">سجّل في ورشة جماعية</a>`) + `
  <section class="band"><div class="wrap"><h2>هل تعيش هذا؟</h2><div class="bpain">${['أراجع وأنسى بسرعة', 'أؤجّل كل يوم', 'الهاتف يسرق وقتي', 'أسهر ولا أنام جيداً', 'يتجمّد عقلي في الامتحان', 'أخاف أن أخيّب أهلي', 'أقارن نفسي بالآخرين', 'قلبي يخفق قبل الامتحان'].map(p => `<span>${p}</span>`).join('')}</div>
  <p style="margin-top:14px">هذا شائع جداً، وليس دليلاً على ضعفك. هذه مهارات تُتعلَّم.</p></div></section>
  <section class="band" style="background:#FBF8F3"><div class="wrap"><h2>ما الذي ستتعلّمه؟</h2><div class="grid three">${[['تهدئة الجسد', 'تنفّس 4-6، استرخاء عضلي، وتأريض قبل المراجعة وداخل القاعة.', 'blue'], ['تعديل الأفكار', '«سأفشل»، «لن أتذكّر شيئاً»: نفحصها ونستبدلها بأفكار واقعية.', 'purple'], ['التنظيم', 'جدول واقعي، بومودورو، وعلاج التسويف ومشتّتات الهاتف.', 'green'], ['الحفظ الذكي', 'الاسترجاع النشط، التكرار المتباعد، والتعلّم المتداخل.', 'orange'], ['النوم والطاقة', 'روتين نوم ثابت، حركة، وأكل منتظم.', 'blue'], ['يوم الامتحان', 'بطاقة إسعاف شخصية وخطة طوارئ داخل القاعة.', 'purple']].map(([t, d, h]) => `<div class="card" style="border-inline-start:5px solid ${HEX[h]}"><b>${t}</b><p class="small muted" style="margin:6px 0 0">${d}</p></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap"><h2>اختر الصيغة التي تناسبك</h2>${offerCards(['individual', 'group', 'course'])}
  <div class="card" style="margin-top:16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="wti">${DI('pulse', 'green')}</span><div style="flex:1;min-width:220px"><b>جرّب الآن مجاناً</b><p class="small muted" style="margin:4px 0 0">قيّم قلقك بـ GAD-7، أو جرّب تمرين «وقت القلق المؤجّل».</p></div><a class="btn sm ghost" href="#scale-gad-7">GAD-7</a><a class="btn sm ghost" href="#do-anx-worry">وقت القلق المؤجّل</a></div>
  ${faqBlock()}${NOTE}${sign}</div></section>`;

/* ---------- parents landing ---------- */
V['bac-parents'] = () => heroBox('للأولياء', 'كن سنداً لابنك… لا ضغطاً إضافياً', 'تريد أن ينجح ابنك، وهذا طبيعي. لكن الحرص قد يتحوّل دون قصد إلى ضغط يرفع القلق ويضعف التركيز. نساعدك على بناء خطة سنة ناجحة لك ولابنك، بهدوء.',
  `<a class="btn o" href="#bac-book" data-bk="parents">سجّل في برنامج الأولياء</a><a class="btn ghost" href="#bac-book" data-bk="family">احجز جلسة عائلية</a>`) + `
  <section class="band"><div class="wrap"><h2>هل تعرف هذه الجمل؟</h2><div class="bpain">${['«شوف ولد الجيران»', '«إذا ما جبتش المعدل…»', '«ما تقراش، غير الهاتف»', '«احنا ضحّينا عليك»', 'سهر يومي ومشاحنات', 'قلقي ينتقل إليه'].map(p => `<span>${p}</span>`).join('')}</div>
  <p style="margin-top:14px">كلنا نقولها أحياناً بدافع الحب. سنتعلّم معاً بدائل تحفظ الحب وتخفّف الضغط.</p></div></section>
  <section class="band" style="background:#FBF8F3"><div class="wrap"><h2>ماذا ستأخذ من البرنامج؟</h2><div class="grid two">${[['من الضغط إلى الدعم', 'كيف يتحوّل الحرص إلى ضغط، وكيف نشجّع الجهد لا النتيجة فقط.'], ['كلمات تبني', 'إصغاء حقيقي، عبارات بديلة للمقارنة والتهديد، وحوار يومي قصير بلا نصائح.'], ['بيت يساعد على النجاح', 'النوم، الشاشات، ركن المراجعة، وتوزيع المسؤوليات.'], ['أيام الامتحان والنتيجة', 'دعم الصباح، والتعامل مع النتيجة في الحالتين، وعلامات تستدعي استشارة مختص.']].map(([t, d]) => `<div class="card"><b style="color:${HEX.green}">${t}</b><p class="small" style="margin:6px 0 0;line-height:1.8">${d}</p></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap"><h2>خطة السنة: لك ولابنك</h2><p class="muted">في الجلسة العائلية نتّفق على خطة مشتركة. هذا مثال لمسارها:</p>${yearBlock()}
  <div style="margin-top:16px">${offerCards(['parents', 'family'])}</div>
  <div class="card" style="margin-top:16px"><b>ابدأ الآن</b><p class="small muted" style="margin:4px 0 10px">ابنِ مسودّة خطة سنتكم في دقيقتين، واطبعها، وأحضِرها إلى الجلسة.</p><a class="btn sm p" href="#bac-plan">ابنِ خطة السنة</a></div>
  ${faqBlock()}${SAFE}${NOTE}${sign}</div></section>`;

/* ---------- interactive year plan ---------- */
const MONTHS = ['سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر', 'جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان'];
const phaseOf = i => i <= 1 ? 0 : i <= 3 ? 1 : i <= 5 ? 2 : i <= 7 ? 3 : i === 8 ? 4 : 5;
const ST = [['روتين نوم ومراجعة ثابت، وأهداف أسبوعية صغيرة.', 'استرجاع نشط لكل درس في نفس الأسبوع.', 'مراجعة الأخطاء بلا جلد للذات.', 'امتحان تجريبي كل أسبوعين وتدريب على التهدئة.', 'جدول نهائي واقعي ونوم 8 ساعات تقريباً.', 'بطاقة الإسعاف، كتابة القلق 10 دقائق قبل الامتحان.'],
  ['جلسة عائلية لتحديد الأهداف معاً.', 'حوار يومي 10 دقائق بلا نصائح.', 'تشجيع الجهد، وتجنّب المقارنة بعد النتائج.', 'تخفيف المهام المنزلية في أسابيع الامتحانات التجريبية.', 'بيت هادئ، والشاشات بعيداً عن غرفة النوم.', 'صباح هادئ، رسالة دعم، والتعامل مع النتيجة بحكمة.']];
const EXTRA = { anx: ['تمرين تنفّس 4-6 يومياً قبل المراجعة.', 'لاحظ قلق ابنك دون تهويل، واقترح الاستشارة إن زاد.'], proc: ['تقنية بومودورو (25 + 5) لأول مهمة في اليوم.', 'اتفقوا على مكان للهاتف وقت المراجعة.'], sleep: ['موعد نوم ثابت حتى في العطل.', 'لا مراجعة في السرير، ولا شاشات قبل النوم بساعة.'], focus: ['مراجعة بمادتين متداخلتين بدل مادة واحدة طويلة.', 'وفّروا ركن مراجعة هادئاً.'], conf: ['سجلّ أسبوعي لثلاثة أشياء نجحت فيها.', 'امدح الجهد المحدّد لا «الذكاء».'] };
V['bac-plan'] = () => T.head('ابنِ خطة سنة ناجحة', '<a href="#bac">الباك والبيام</a> / خطة السنة', 'أجب عن 4 أسئلة، ونقترح عليك خطة شهرية للطالب والولي. اطبعها وناقشها في الجلسة.') + `
  <section class="band"><div class="wrap" style="max-width:900px"><form class="card" id="bpf" style="display:grid;gap:10px" novalidate>
    <label class="f">الامتحان</label><div class="row" style="gap:12px"><label><input type="radio" name="ex" value="BAC" checked> الباك</label><label><input type="radio" name="ex" value="BEM"> البيام</label></div>
    <label class="f" for="bst">من أيّ شهر تبدأ؟</label><select class="in" id="bst">${MONTHS.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select>
    <label class="f">أهمّ ما تريد العمل عليه (حتى 3)</label><div class="row" style="gap:12px;flex-wrap:wrap">${[['anx', 'القلق'], ['proc', 'التسويف والهاتف'], ['sleep', 'النوم'], ['focus', 'التركيز والحفظ'], ['conf', 'الثقة بالنفس']].map(([k, l]) => `<label><input type="checkbox" name="bg" value="${k}"> ${l}</label>`).join('')}</div>
    <label class="f" for="bgoal">هدف الطالب لهذه السنة (بكلماته)</label><input class="in" id="bgoal" placeholder="مثال: أن أراجع بانتظام وأدخل الامتحان بهدوء">
    <button class="btn p" type="submit">اعرض الخطة</button></form>
    <div id="bpo" style="margin-top:16px"></div>${NOTE}</div></section>`;
after['bac-plan'] = () => {
  const saved = store.get('bacplan'); if (saved) { try { $('#bst').value = saved.st; $('#bgoal').value = saved.goal || ''; $$('[name=bg]').forEach(c => c.checked = (saved.bg || []).includes(c.value)); $$('[name=ex]').forEach(r => r.checked = r.value === saved.ex); } catch (e) { } }
  $('#bpf').onsubmit = e => { e.preventDefault(); const st = +$('#bst').value, bg = $$('[name=bg]:checked').map(c => c.value).slice(0, 3), ex = ($$('[name=ex]:checked')[0] || {}).value || 'BAC', goal = $('#bgoal').value.trim();
    store.set('bacplan', { st, bg, ex, goal });
    const rows = MONTHS.slice(st).map((m, k) => { const i = st + k, p = phaseOf(i), add = bg[k % Math.max(1, bg.length)];
      return `<div class="row3"><b>${m}</b><div><h4>الطالب</h4>${ST[0][p]}${add && EXTRA[add] ? '<br><span class="small">+ ' + EXTRA[add][0] + '</span>' : ''}</div><div><h4>الولي</h4>${ST[1][p]}${add && EXTRA[add] ? '<br><span class="small">+ ' + EXTRA[add][1] + '</span>' : ''}</div></div>`; }).join('');
    $('#bpo').innerHTML = `<div class="card"><h3 style="margin-top:0">خطة سنة ${esc(ex)}${goal ? ': «' + esc(goal) + '»' : ''}</h3><div class="bplan" id="bplan">${rows}</div>
      <div class="row" style="gap:10px;margin-top:12px;flex-wrap:wrap"><button class="btn ghost sm" type="button" id="bpp">${ic('print')} طباعة الخطة</button><a class="btn o sm" href="#bac-book" data-bk="family">ناقشها في جلسة عائلية</a></div>
      <p class="small muted" style="margin:10px 0 0">خطة مقترحة عامة، تُكيَّف في الجلسة حسب الطالب. تُحفظ على هذا الجهاز فقط.</p></div>`;
    $('#bpp').onclick = () => T.printDoc('خطة سنة ناجحة', T.sheetHead('خطة سنة ناجحة — ' + ex, ['الطالب والولي', goal || '']) + $('#bplan').outerHTML.replace(/class="row3"/g, 'style="display:grid;grid-template-columns:90px 1fr 1fr;gap:8px;border-bottom:1px solid #ddd;padding:8px 0"'), 'bac-plan');
    $('#bpo').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
};

/* ---------- booking request ---------- */
const KINDS = { individual: 'حصص فردية للطالب', group: 'ورشة جماعية للطلبة', course: 'دورة قصيرة', parents: 'برنامج الأولياء', family: 'جلسة عائلية: خطة السنة' };
V['bac-book'] = () => T.head('احجز حسب الطلب', '<a href="#bac">الباك والبيام</a> / الحجز', 'املأ الطلب، ويُرسل عبر واتساب. نتواصل معك لتحديد الموعد والسعر قبل أي التزام.') + `
  <section class="band"><div class="wrap" style="max-width:760px"><form class="card" id="bbf" style="display:grid;gap:8px" novalidate>
    <label class="f" for="bk">ما الذي تريد حجزه؟</label><select class="in" id="bk">${Object.entries(KINDS).map(([k, l]) => `<option value="${k}" ${window.__bk === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <label class="f">من يملأ الطلب؟</label><div class="row" style="gap:12px"><label><input type="radio" name="who" value="الطالب" checked> الطالب</label><label><input type="radio" name="who" value="الولي"> الولي</label></div>
    <label class="f">الامتحان</label><div class="row" style="gap:12px"><label><input type="radio" name="bex" value="الباك" checked> الباك</label><label><input type="radio" name="bex" value="البيام"> البيام</label></div>
    <label class="f" for="bn">الاسم</label><input class="in" id="bn" autocomplete="off">
    <label class="f" for="bage">سنّ الطالب</label><input class="in" id="bage" type="number" min="12" max="25">
    <label class="f" for="bbr">الشعبة (للباك)</label><input class="in" id="bbr" placeholder="مثال: علوم تجريبية">
    <label class="f" for="bw">الولاية</label><input class="in" id="bw">
    <label class="f" for="bt">الأوقات المناسبة</label><input class="in" id="bt" placeholder="مثال: السبت صباحاً، أو بعد 17:00">
    <label class="f" for="bm">ما الذي يقلقكم أكثر؟</label><textarea class="in" id="bm" rows="3"></textarea>
    <label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" id="bcons"> أنا الولي وأوافق على الحصص الفردية لابني القاصر (ضروري إذا كان الطالب دون 18 سنة)</label>
    <p class="small" id="berr" style="color:#B26B00;margin:0" hidden></p>
    <button class="btn" type="submit" style="background:#1E9E54;color:#fff">أرسل الطلب عبر واتساب</button>
    <div id="bout" hidden></div></form>${NOTE}</div></section>`;
after['bac-book'] = () => { $('#bbf').onsubmit = e => { e.preventDefault(); const v = id => ($('#' + id).value || '').trim(), k = v('bk'), age = +v('bage'), r = n => ($$('[name=' + n + ']:checked')[0] || {}).value;
  const minor = age && age < 18, needCons = minor && ['individual', 'family'].includes(k);
  const er = $('#berr'); if (!v('bn')) { er.textContent = 'اكتب الاسم من فضلك.'; er.hidden = false; return; }
  if (needCons && !$('#bcons').checked) { er.textContent = 'الطالب دون 18 سنة: نحتاج موافقة الولي على الحصص.'; er.hidden = false; return; } er.hidden = true;
  const msg = ['مرحباً، أريد الحجز في برنامج «سنة ناجحة: الباك والبيام».', '', 'نوع الحجز: ' + KINDS[k], 'يملأ الطلب: ' + r('who'), 'الامتحان: ' + r('bex'), 'الاسم: ' + v('bn'), 'سنّ الطالب: ' + (v('bage') || '—'), 'الشعبة: ' + (v('bbr') || '—'), 'الولاية: ' + (v('bw') || '—'), 'الأوقات المناسبة: ' + (v('bt') || '—'), 'ما يقلقنا: ' + (v('bm') || '—'), minor ? 'موافقة الولي: ' + ($('#bcons').checked ? 'نعم' : 'لا') : '', '', 'أرجو إعلامي بالمواعيد المتاحة والسعر.'].filter(x => x !== '').join('\n');
  const url = WA + '?text=' + encodeURIComponent(msg), o = $('#bout'); o.hidden = false;
  o.innerHTML = `<p class="small" style="margin:6px 0">إن لم تُفتح المحادثة تلقائياً، اضغط هنا:</p><a class="btn sm" style="background:#1E9E54;color:#fff" href="${url}" target="_blank" rel="noopener">فتح واتساب</a>`;
  try { window.open(url, '_blank', 'noopener'); } catch (err) { } }; };

/* ---------- entry points ---------- */
const promo = `<section class="band"><div class="wrap"><a class="card hov" href="#bac" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;background:linear-gradient(135deg,#DCE6F2,#E6DCF0);border:0;text-decoration:none">${T.icBox ? T.icBox('book', 'blue') : ''}<div style="flex:1;min-width:220px"><span class="tag c c-orange">التسجيل مفتوح طوال السنة</span><h3 style="margin:6px 0 4px">سنة ناجحة في الباك والبيام: للطالب ووليّه</h3><p class="small muted" style="margin:0">حصص فردية، ورشات، دورات، وبرنامج للأولياء… بالحجز، من الآن.</p></div><span class="btn sm o">اكتشف ←</span></a></div></section>`;
const hm = V.home; if (hm) V.home = () => { const h = hm(), i = h.indexOf('</section>'); return i > -1 ? h.slice(0, i + 10) + promo + h.slice(i + 10) : h + promo; };
const sv = V.services; if (sv) V.services = () => { const h = sv(), i = h.indexOf('</section>'); return i > -1 ? h.slice(0, i + 10) + promo + h.slice(i + 10) : h + promo; };
const gr = V.groups; if (gr) V.groups = () => gr() + promo;
}
}
