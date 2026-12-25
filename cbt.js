/* Tabti Psy Wellness — CBT methodology hub: theory → assessment & formulation → session structure → techniques → protocols → measurement → relapse prevention */
{
const T = window.TW, S = T.S, B = T.B, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, HEX = T.HEX, COLORS = T.COLORS;
const R = {
  beck79: 'Beck, A. T., Rush, A. J., Shaw, B. F., & Emery, G. (1979). Cognitive therapy of depression. Guilford Press.',
  jbeck: 'Beck, J. S. (2021). Cognitive behavior therapy: Basics and beyond (3rd ed.). Guilford Press.',
  padesky: 'Padesky, C. A., & Mooney, K. A. (1990). Clinical tip: Presenting the cognitive model to clients. International Cognitive Therapy Newsletter, 6, 13–14.',
  hofmann: 'Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. Cognitive Therapy and Research, 36(5), 427–440.',
  martell: 'Martell, C. R., Addis, M. E., & Jacobson, N. S. (2001). Depression in context: Strategies for guided action. W. W. Norton.',
  clark86: 'Clark, D. M. (1986). A cognitive approach to panic. Behaviour Research and Therapy, 24(4), 461–470.',
  clarkwells: 'Clark, D. M., & Wells, A. (1995). A cognitive model of social phobia. In R. G. Heimberg, M. R. Liebowitz, D. A. Hope, & F. R. Schneier (Eds.), Social phobia: Diagnosis, assessment, and treatment (pp. 69–93). Guilford Press.',
  dugas: 'Dugas, M. J., Gagnon, F., Ladouceur, R., & Freeston, M. H. (1998). Generalized anxiety disorder: A preliminary test of a conceptual model. Behaviour Research and Therapy, 36(2), 215–226.',
  salk: 'Salkovskis, P. M. (1985). Obsessional-compulsive problems: A cognitive-behavioural analysis. Behaviour Research and Therapy, 23(5), 571–583.',
  ehlers: 'Ehlers, A., & Clark, D. M. (2000). A cognitive model of posttraumatic stress disorder. Behaviour Research and Therapy, 38(4), 319–345.',
  resick: 'Resick, P. A., Monson, C. M., & Chard, K. M. (2017). Cognitive processing therapy for PTSD: A comprehensive manual. Guilford Press.',
  foa: 'Foa, E. B., Hembree, E. A., & Rothbaum, B. O. (2007). Prolonged exposure therapy for PTSD: Emotional processing of traumatic experiences. Oxford University Press.',
  morin: 'Morin, C. M., Bootzin, R. R., Buysse, D. J., Edinger, J. D., Espie, C. A., & Lichstein, K. L. (2006). Psychological and behavioral treatment of insomnia: Update of the recent evidence (1998–2004). Sleep, 29(11), 1398–1414.'
};
const ref = k => `<p class="cite small" style="margin-top:6px">${esc(R[k])}</p>`;

const PRINCIPLES = [
  ['صياغة متجدّدة', 'العلاج مبني على صياغة معرفية للحالة تُراجع باستمرار مع المسترشد.'],
  ['تحالف علاجي متين', 'الدفء والتعاطف والثقة شرط لنجاح التقنيات، لا مجرد إضافة.'],
  ['تعاون ومشاركة فعّالة', 'المعالج والمسترشد فريق واحد: تجريبية تعاونية (Collaborative empiricism).'],
  ['موجّه بالأهداف', 'أهداف واضحة وقابلة للقياس تُحدَّد منذ البداية.'],
  ['التركيز على الحاضر', 'نبدأ بالمشكلات الحالية، ونعود إلى الماضي حين يفيد فهم المعتقدات.'],
  ['تعليمي ووقائي', 'يتعلّم المسترشد أن يصبح معالج نفسه، ويُعدّ للوقاية من الانتكاس.'],
  ['محدود زمنياً', 'غالباً بين 6 و20 جلسة حسب المشكلة وشدّتها.'],
  ['جلسات منظّمة', 'بنية ثابتة للجلسة تزيد الفعالية وتقلّل القلق.'],
  ['الحوار السقراطي', 'نكتشف الأدلة معاً بالأسئلة بدل الإقناع المباشر.'],
  ['متابعة بالقياس', 'المقاييس المقنّنة تُطبَّق دورياً لمتابعة التغيّر واتخاذ القرار.']
];
const LEVELS = [
  ['المعتقدات الجوهرية', 'Core beliefs', 'purple', 'أفكار عميقة وشاملة عن الذات والآخرين والعالم، تتشكّل غالباً في الطفولة: «أنا غير محبوب»، «أنا عاجز».'],
  ['المعتقدات الوسيطة', 'Intermediate beliefs', 'orange', 'قواعد وافتراضات واتجاهات: «إذا أخطأت فسيرفضني الناس»، «يجب أن أكون مثالياً».'],
  ['الأفكار التلقائية', 'Automatic thoughts', 'blue', 'أفكار سريعة خاصة بالموقف تمرّ دون وعي كامل: «سأفشل في هذا العرض».']
];
const PHASES = [
  ['التقييم', '1–2', 'blue', ['مقابلة إكلينيكية وتاريخ الحالة', 'تقييم الخطر والسلامة', 'مقاييس قاعدية (Baseline)', 'تشخيص مبدئي وتشخيص فارقي']],
  ['الصياغة والتثقيف النفسي', '2–3', 'orange', ['صياغة معرفية مشتركة للحالة', 'شرح النموذج المعرفي بأمثلة المسترشد', 'تحديد الأهداف وقائمة المشكلات', 'الاتفاق على خطة العلاج']],
  ['التدخّل', '4–12', 'green', ['تقنيات معرفية: التقاط الأفكار وإعادة بنائها', 'تقنيات سلوكية: التنشيط، التعرّض، التجارب', 'العمل على المعتقدات الوسيطة ثم الجوهرية', 'قياس دوري للتقدّم']],
  ['الوقاية من الانتكاس والإنهاء', '12–16', 'purple', ['تلخيص ما تعلّمه المسترشد', 'خطة للمواقف عالية الخطورة وعلامات الإنذار', 'تباعد الجلسات تدريجياً', 'جلسات تعزيز (Booster) عند الحاجة']]
];
const SESSION = [['فحص المزاج والقياس', 5, 'مقياس قصير (مثل PHQ-9 أو GAD-7) وكيف كان الأسبوع؟'], ['الربط بالجلسة السابقة', 3, 'ما الذي بقي من الجلسة الماضية؟ ماذا تعلّمت؟'], ['وضع جدول الأعمال', 3, 'نتّفق معاً على 1–3 مواضيع لهذه الجلسة.'], ['مراجعة الواجب المنزلي', 8, 'ماذا فعلت؟ ماذا لاحظت؟ ما العوائق؟'], ['العمل على بنود الجدول', 22, 'تقنية معرفية أو سلوكية مع تعليم مهارة واضحة.'], ['الواجب المنزلي الجديد', 5, 'مهمة محدّدة ومتّفق عليها ومرتبطة بما تعلّمناه.'], ['الملخّص والتغذية الراجعة', 4, 'ما أهم ما تحمله معك؟ ما الذي ساعدك أو أزعجك اليوم؟']];
const DIST = [['كل شيء أو لا شيء', 'رؤية الأمور بلونين فقط.', '«إن لم أنجح تماماً فأنا فاشل».'], ['التعميم المفرط', 'قاعدة عامة من حدث واحد.', '«دائماً أفشل».'], ['الفلترة الذهنية', 'التركيز على تفصيل سلبي واحد.', '«العرض كان سيئاً لأن شخصاً تثاءب».'], ['تجاهل الإيجابي', 'إلغاء الخبرات الإيجابية.', '«نجحت بالصدفة فقط».'], ['قراءة الأفكار', 'افتراض ما يفكّر فيه الآخرون.', '«يظنّني غبياً».'], ['التنبّؤ السلبي', 'توقّع المستقبل كأنه مؤكّد.', '«سأفشل غداً حتماً».'], ['التهويل', 'تضخيم العواقب إلى كارثة.', '«إن تأخرت ستنهار حياتي».'], ['التفكير العاطفي', 'الشعور دليل على الحقيقة.', '«أشعر بالذنب، إذن أنا مخطئ».'], ['عبارات «يجب»', 'قواعد صارمة على الذات والآخرين.', '«يجب ألا أخطئ أبداً».'], ['التسمية', 'إطلاق حكم شامل على الذات.', '«أنا فاشل».'], ['الشخصنة', 'تحميل النفس مسؤولية ما ليس بيدها.', '«ابني رسب بسببي».']];
const SOCRATIC = ['ما الدليل الذي يدعم هذه الفكرة؟', 'ما الدليل الذي لا يدعمها؟', 'هل يوجد تفسير آخر ممكن؟', 'ما أسوأ ما قد يحدث؟ وكيف سأتعامل معه؟ وما الأكثر واقعية؟', 'ماذا كنت ستقول لصديق في الموقف نفسه؟', 'ما أثر تصديق هذه الفكرة؟ وما أثر تغييرها؟', 'ماذا ينبغي أن أفعل الآن؟'];
const TECH = [
  ['سجل الأفكار', 'cog', 'blue', 'الأفكار التلقائية والانفعالات', ['دوّن الموقف والانفعال وشدّته', 'التقط الفكرة الأكثر إثارة («الفكرة الساخنة»)', 'افحص الأدلة مع وضد', 'صُغ فكرة متوازنة وأعد تقييم الانفعال'], 'worksheets'],
  ['الحوار السقراطي', 'cog', 'blue', 'الأفكار والمعتقدات', ['اسأل بدل أن تُقنع', 'استكشف الأدلة والتفسيرات البديلة', 'لخّص ما اكتشفه المسترشد', 'اطلب منه صياغة الاستنتاج بكلماته'], null],
  ['السهم النازل', 'cog', 'purple', 'المعتقدات الوسيطة والجوهرية', ['ابدأ بفكرة تلقائية', 'اسأل: إن كان هذا صحيحاً، ماذا يعني لك؟', 'كرّر حتى تصل إلى معنى عن الذات', 'سمِّ المعتقد الجوهري وقيّم درجة تصديقه'], 'lab'],
  ['التجارب السلوكية', 'both', 'green', 'التنبّؤات والمعتقدات', ['حدّد التنبّؤ ودرجة تصديقه', 'صمّم تجربة آمنة لاختباره', 'نفّذ ولاحظ ما حدث فعلاً', 'ماذا تعلّمت؟ وكم تصدّق التنبّؤ الآن؟'], null],
  ['التنشيط السلوكي', 'beh', 'orange', 'الاكتئاب والانسحاب', ['راقب الأنشطة والمزاج أسبوعاً', 'حدّد أنشطة ممتعة ومنجزة وفق القيم', 'جدولها بخطوات صغيرة', 'قيّم المتعة والإنجاز (0–10)'], 'quiz'],
  ['التعرّض المتدرّج', 'beh', 'orange', 'القلق والرهاب والتجنّب', ['ابنِ هرماً من المواقف (0–100)', 'ابدأ بمستوى متوسط يمكن تحمّله', 'ابقَ في الموقف دون سلوكيات أمان', 'تقدّم تدريجياً وكرّر'], null],
  ['التعرّض ومنع الاستجابة', 'beh', 'purple', 'الوسواس القهري', ['هرم المثيرات الوسواسية', 'تعرّض متعمّد للمثير', 'امتنع عن الطقس والطمأنة', 'لاحظ كيف يتغيّر القلق دون طقوس'], null],
  ['حلّ المشكلات', 'both', 'green', 'الضغوط والمشكلات العملية', ['عرّف المشكلة بدقّة', 'ولّد حلولاً دون حكم', 'قيّم الإيجابيات والسلبيات واختر', 'نفّذ وراجع النتيجة'], null],
  ['الاسترخاء والتنفّس', 'beh', 'green', 'الاستثارة الجسدية', ['تنفّس بطني بطيء', 'استرخاء عضلي تدريجي', 'تدريب يومي قصير', 'استعمال المهارة في المواقف الصعبة'], 'audio'],
  ['بطاقات المواجهة', 'cog', 'blue', 'اللحظات الحرجة', ['اكتب الفكرة المعتادة', 'اكتب الرد المتوازن', 'أضف خطوة عملية واحدة', 'احملها واقرأها عند الحاجة'], 'cards'],
  ['وقت القلق', 'both', 'orange', 'القلق المعمّم والاجترار', ['حدّد 15 دقيقة يومياً للقلق', 'أجّل الهموم إلى ذلك الوقت', 'ميّز القابل للحل وغير القابل', 'طبّق حلّ المشكلات أو التقبّل'], null],
  ['العمل على المعتقد الجوهري', 'cog', 'purple', 'المعتقدات العميقة', ['حدّد المعتقد القديم والبديل الجديد', 'سجّل الأدلة اليومية للمعتقد الجديد', 'سلّم الاستمرارية بدل الحكم المطلق', 'تجارب سلوكية «كأنّ» المعتقد الجديد صحيح'], null]
];
const PROTO = [
  { k: 'dep', name: 'الاكتئاب', color: 'blue', model: 'النموذج المعرفي لبيك + التنشيط السلوكي', sessions: '12–20', scales: ['phq-9', 'ces-d', 'dass-21'], refs: ['beck79', 'martell'],
    steps: ['تقييم الشدّة والخطر الانتحاري', 'تثقيف نفسي حول حلقة الاكتئاب', 'مراقبة الأنشطة والمزاج', 'التنشيط السلوكي وجدولة الأنشطة', 'التقاط الأفكار التلقائية وسجل الأفكار', 'إعادة البناء المعرفي', 'العمل على المعتقدات الجوهرية', 'الوقاية من الانتكاس'] },
  { k: 'panic', name: 'اضطراب الهلع', color: 'orange', model: 'نموذج كلارك: التفسير الكارثي للإحساسات الجسدية', sessions: '10–12', scales: ['dass-21', 'gad-7'], refs: ['clark86'],
    steps: ['استبعاد الأسباب الطبية', 'رسم حلقة الهلع الفردية', 'تحديد التفسيرات الكارثية ودرجة تصديقها', 'إعادة البناء المعرفي', 'التعرّض الداخلي للإحساسات', 'تجارب سلوكية مع إسقاط سلوكيات الأمان', 'التعرّض للمواقف المتجنَّبة', 'الوقاية من الانتكاس'] },
  { k: 'social', name: 'القلق الاجتماعي', color: 'purple', model: 'نموذج كلارك وويلز: الانتباه المركّز على الذات وسلوكيات الأمان', sessions: '12–14', scales: ['lsas'], refs: ['clarkwells'],
    steps: ['صياغة فردية وفق النموذج', 'تجربة إسقاط سلوكيات الأمان', 'تدريب الانتباه نحو الخارج', 'تصحيح الصورة الذاتية (فيديو / تغذية راجعة)', 'تجارب سلوكية اجتماعية', 'معالجة الاجترار القبلي والبعدي', 'العمل على المعتقدات', 'الوقاية من الانتكاس'] },
  { k: 'gad', name: 'القلق المعمّم', color: 'green', model: 'نموذج عدم تحمّل الغموض (دوغا وزملاؤه)', sessions: '12–16', scales: ['gad-7', 'dass-21'], refs: ['dugas'],
    steps: ['مراقبة الهموم', 'التمييز بين الهموم القابلة للحل وغير القابلة', 'التعرّض السلوكي لعدم اليقين', 'تدريب حلّ المشكلات', 'التعرّض التخيّلي للسيناريو المقلق', 'إعادة تقييم فائدة القلق', 'الوقاية من الانتكاس'] },
  { k: 'ocd', name: 'الوسواس القهري', color: 'purple', model: 'نموذج سالكوفسكيس: تقدير المسؤولية المبالغ فيه + ERP', sessions: '12–20', scales: ['y-bocs'], refs: ['salk'],
    steps: ['تثقيف حول الأفكار الاقتحامية الطبيعية', 'صياغة الحلقة الوسواسية', 'بناء هرم التعرّض', 'تعرّض ومنع استجابة يومي', 'إيقاف الطمأنة والتحييد', 'العمل على تقديرات المسؤولية ودمج الفكرة بالفعل', 'الوقاية من الانتكاس'] },
  { k: 'ptsd', name: 'اضطراب ما بعد الصدمة', color: 'orange', model: 'نماذج إيلرز وكلارك، المعالجة المعرفية (CPT)، والتعرّض المطوّل (PE)', sessions: '8–16', scales: ['pcl-5', 'ies-r'], refs: ['ehlers', 'resick', 'foa'],
    steps: ['تقييم الخطر والاستقرار', 'تثقيف حول ردود الفعل للصدمة', 'تحديد «نقاط العالقة» والمعاني', 'معالجة الذكرى (سرد / تعرّض تخيّلي)', 'إعادة بناء المعاني (اللوم، الأمان، الثقة)', 'التعرّض الواقعي للمذكّرات', 'استعادة الحياة والوقاية من الانتكاس'] },
  { k: 'insomnia', name: 'الأرق', color: 'blue', model: 'العلاج المعرفي السلوكي للأرق (CBT-I)', sessions: '6–8', scales: ['isi'], refs: ['morin'],
    steps: ['سجل النوم أسبوعين', 'تقييد النوم', 'ضبط المثير (السرير للنوم فقط)', 'صحة النوم', 'إعادة البناء المعرفي لأفكار النوم', 'الاسترخاء', 'الوقاية من الانتكاس'] }
];
const RELAPSE = ['ما الذي تعلّمته؟ (أهم 3 مهارات)', 'ما المواقف عالية الخطورة عليّ؟', 'ما علامات الإنذار المبكّر؟', 'ماذا سأفعل إن ظهرت؟ (خطوات محدّدة)', 'من يمكنني أن أطلب منه الدعم؟', 'متى أعود إلى المختص؟'];

V.cbt = () => T.head('العلاج المعرفي السلوكي (TCC / CBT): المنهجية الشاملة', '<a href="#articles">الموسوعة</a> / CBT', 'منهجية منظّمة من الأساس النظري إلى التطبيق: النموذج، التقييم والصياغة، بنية الجلسة، التقنيات، البروتوكولات حسب الاضطراب، القياس، والوقاية من الانتكاس. أكاديمية في أساسها، تطبيقية ومرنة في استعمالها.') +
  `<section class="band" style="padding-top:20px"><div class="wrap">
  <nav class="cbtnav scroll" aria-label="أقسام المنهجية">${[['c1', '1. الأساس النظري'], ['c2', '2. النموذج التفاعلي'], ['c3', '3. مراحل العلاج'], ['c4', '4. بنية الجلسة'], ['c5', '5. التشوّهات والحوار السقراطي'], ['c6', '6. مكتبة التقنيات'], ['c7', '7. البروتوكولات'], ['c8', '8. القياس والمتابعة'], ['c9', '9. الوقاية من الانتكاس'], ['c10', '10. المراجع']].map(t => `<a class="btn ghost sm" href="#cbt" data-jump="${t[0]}">${t[1]}</a>`).join('')}</nav>

  <div id="c1" class="csec"><span class="kicker">1. الأساس النظري</span><h2>ليست المواقف وحدها ما يحدّد مشاعرنا، بل تفسيرنا لها</h2>
    <div class="grid two" style="align-items:start"><div><p>يقوم العلاج المعرفي السلوكي على أن الأفكار والمشاعر والأحاسيس الجسدية والسلوك مترابطة، وأن تعديل طريقة التفكير والسلوك يغيّر الحالة الانفعالية. طوّر آرون بيك العلاج المعرفي في الستينيات والسبعينيات، ويُعدّ اليوم من أكثر العلاجات النفسية دعماً بالأدلة.</p>
      <div class="levels">${LEVELS.map((l, i) => `<div class="lvl c-${l[2]}" style="--i:${i}"><b>${l[0]} <span dir="ltr" class="small muted">(${l[1]})</span></b><p class="small" style="margin:4px 0 0">${l[3]}</p></div>`).join('<span class="arr">↓</span>')}</div>${ref('jbeck')}</div>
      <div class="card"><h3>المبادئ العشرة للعلاج</h3><ol class="princ">${PRINCIPLES.map(p => `<li><b>${p[0]}:</b> ${p[1]}</li>`).join('')}</ol><p class="small muted">تدعم مراجعة واسعة للتحليلات البعدية فعالية CBT في اضطرابات القلق والاكتئاب والأرق وغيرها.</p>${ref('hofmann')}</div></div></div>

  <div id="c2" class="csec"><span class="kicker">2. النموذج التفاعلي (النموذج الخماسي)</span><h2>ارسم الحلقة: موقف، فكرة، انفعال، جسد، سلوك</h2>
    <p class="muted">اكتب مثالاً حقيقياً وشاهد الحلقة تتكوّن، ثم اختبر الفكرة بالأسئلة السقراطية وأعد تقييم الانفعال.</p>
    <div class="grid two" style="align-items:start"><form id="cmf" class="card"><label class="f" for="cm-s">الموقف</label><input class="in" id="cm-s" data-k="s" placeholder="مثال: لم يردّ زميلي على تحيّتي">
      <label class="f" for="cm-t">الفكرة التلقائية</label><input class="in" id="cm-t" data-k="t" placeholder="«هو غاضب مني، فعلت شيئاً خاطئاً»">
      <div class="grid two" style="gap:0 10px"><div><label class="f" for="cm-e">الانفعال</label><input class="in" id="cm-e" data-k="e" placeholder="قلق، حزن…"></div><div><label class="f" for="cm-ei">الشدّة: <b id="cm-eiv">70</b>/100</label><input type="range" class="rng" id="cm-ei" min="0" max="100" value="70"></div></div>
      <label class="f" for="cm-b">الإحساس الجسدي</label><input class="in" id="cm-b" data-k="b" placeholder="ضيق في الصدر، توتر…">
      <label class="f" for="cm-a">السلوك</label><input class="in" id="cm-a" data-k="a" placeholder="تجنّبته طوال اليوم"></form>
      <div class="cmodel" id="cmv"></div></div>
    <div class="grid two" style="margin-top:16px;align-items:start"><div class="card"><h3>${ic('bulb')} الأسئلة السقراطية</h3>${SOCRATIC.slice(0, 4).map((q, i) => `<label class="f">${q}</label><textarea class="in" rows="2" data-q="${i}"></textarea>`).join('')}</div>
      <div class="card"><h3>${ic('check')} الفكرة المتوازنة</h3><textarea class="in" rows="3" id="cm-alt" placeholder="مثال: ربما كان منشغلاً؛ لا أملك دليلاً على أنه غاضب مني"></textarea>
        <label class="f" for="cm-ei2">شدّة الانفعال الآن: <b id="cm-ei2v">40</b>/100</label><input type="range" class="rng" id="cm-ei2" min="0" max="100" value="40">
        <div class="subs" id="cm-cmp"></div><div class="row"><button class="btn p sm" id="cm-print" type="button">${ic('print')} طباعة سجل الأفكار</button><button class="btn ghost sm" id="cm-clr" type="button">مسح</button></div></div></div>${ref('padesky')}</div>

  <div id="c3" class="csec"><span class="kicker">3. مراحل العلاج</span><h2>رحلة علاجية من أربع مراحل</h2>
    <div class="phases">${PHASES.map((p, i) => `<div class="phase c-${p[2]}" style="--i:${i}"><div class="ph-n">${i + 1}</div><h3>${p[0]}</h3><span class="tag c c-${p[2]}">الجلسات ${p[1]}</span><ul class="dsm small">${p[3].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <p class="note">الأرقام تقريبية؛ تتكيّف المدة مع شدّة المشكلة وتعقيدها وتقدّم المسترشد المقاس دورياً.</p></div>

  <div id="c4" class="csec"><span class="kicker">4. بنية الجلسة (50 دقيقة)</span><h2>جلسة منظّمة: سبع محطّات</h2>
    <div class="grid two" style="align-items:start"><div class="sess">${SESSION.map((x, i) => `<label class="sstep"><input type="checkbox" data-ss="${i}"><span class="sbar" style="--w:${x[1] / 50 * 100}%"></span><b>${i + 1}. ${x[0]}</b> <span class="tag">${x[1]} د</span><small>${x[2]}</small></label>`).join('')}</div>
      <div class="card"><h3>دليل المعالج أثناء الجلسة</h3><p class="small">علّم كل محطة عند إنجازها. يساعد الالتزام بالبنية على الحفاظ على التركيز وتعليم المسترشد تنظيم مشكلاته.</p><div class="bar" style="height:14px"><i id="ssb" style="width:0;background:linear-gradient(90deg,#1B5E91,#5B9E38)"></i></div><p class="small" id="sst" style="margin-top:8px"></p><button class="btn ghost sm" id="ssr" type="button">جلسة جديدة</button>${ref('jbeck')}</div></div></div>

  <div id="c5" class="csec"><span class="kicker">5. التشوّهات المعرفية والحوار السقراطي</span><h2>أحد عشر تشوّهاً معرفياً شائعاً</h2>
    <div class="dgrid">${DIST.map((d, i) => `<button class="dcard" type="button" style="--c:${HEX[COLORS[i % 4]]}"><b>${d[0]}</b><span class="small muted">${d[1]}</span><q>${d[2]}</q></button>`).join('')}</div>
    <div class="card" style="margin-top:14px"><h3>أسئلة سقراطية للمعالج والمسترشد</h3><ol>${SOCRATIC.map(q => `<li>${q}</li>`).join('')}</ol><a class="btn ghost sm" href="#games">العب «صيّاد التشوّهات المعرفية»</a></div></div>

  <div id="c6" class="csec"><span class="kicker">6. مكتبة التقنيات</span><h2>اثنتا عشرة تقنية أساسية</h2>
    <div class="row" id="tf" style="margin-bottom:12px">${[['all', 'الكل'], ['cog', 'معرفية'], ['beh', 'سلوكية'], ['both', 'معرفية سلوكية']].map((f, i) => `<button class="btn sm ${i ? 'ghost' : 'p'}" data-tf="${f[0]}" type="button">${f[1]}</button>`).join('')}</div>
    <div class="grid" id="tgrid">${TECH.map(t => `<div class="card tcard c-${t[2]}" data-t="${t[1]}" style="border-top:4px solid var(--c)"><span class="tag c c-${t[2]}">${t[1] === 'cog' ? 'معرفية' : t[1] === 'beh' ? 'سلوكية' : 'معرفية سلوكية'}</span><h3 style="margin-top:8px">${t[0]}</h3><p class="small muted">الهدف: ${t[3]}</p><ol class="small">${t[4].map(s => `<li>${s}</li>`).join('')}</ol>${t[5] ? `<a class="small" href="#${t[5]}">أداة مرتبطة في المنصة ←</a>` : ''}</div>`).join('')}</div></div>

  <div id="c7" class="csec"><span class="kicker">7. البروتوكولات حسب الاضطراب</span><h2>اختر الاضطراب لعرض النموذج وتسلسل التدخّل</h2>
    <div class="row" id="pf">${PROTO.map((p, i) => `<button class="btn sm ${i ? 'ghost' : 'p'}" data-p="${p.k}" type="button">${p.name}</button>`).join('')}</div><div id="pview" style="margin-top:14px"></div></div>

  <div id="c8" class="csec"><span class="kicker">8. القياس والمتابعة</span><h2>علاج قائم على القياس (Measurement-based care)</h2>
    <div class="grid two"><div class="card"><ul class="dsm"><li>قياس قاعدي في الجلسة الأولى</li><li>إعادة القياس كل جلسة إلى أربع جلسات حسب المقياس</li><li>مراجعة الرسم البياني مع المسترشد</li><li>قرار مبني على البيانات: الاستمرار، التعديل، أو الإحالة</li><li>حساب التغيّر الموثوق (RCI) عند تقييم النتيجة</li></ul></div>
      <div class="card"><h3>المقاييس الأكثر استعمالاً</h3><div class="tags">${['phq-9', 'gad-7', 'dass-21', 'pcl-5', 'y-bocs', 'lsas', 'isi', 'rses'].map((sl, i) => { const s = T.scaleBy(sl); return s ? `<a class="tag c c-${COLORS[i % 4]}" href="#scale-${sl}">${esc(s.code)}</a>` : ''; }).join('')}</div><p class="small" style="margin-top:10px">حاسبة التغيّر الموثوق متاحة في <a href="#act">صفحة ACT</a>، وجدول متابعة المرضى في «عيادتي».</p></div></div></div>

  <div id="c9" class="csec"><span class="kicker">9. الوقاية من الانتكاس والإنهاء</span><h2>خطة الوقاية: المسترشد معالجُ نفسه</h2>
    <div class="grid two" style="align-items:start"><form class="card" id="rpf">${RELAPSE.map((q, i) => `<label class="f">${i + 1}. ${q}</label><textarea class="in" rows="2" data-rp="${i}"></textarea>`).join('')}<button class="btn p sm" type="button" id="rpp" style="margin-top:10px">${ic('print')} طباعة خطة الوقاية A4</button></form>
      <div class="card"><h3>معايير الإنهاء</h3><ul class="dsm small"><li>تحقّق الأهداف المتّفق عليها</li><li>انخفاض موثوق في درجات المقاييس</li><li>قدرة المسترشد على تطبيق المهارات وحده</li><li>خطة وقاية مكتوبة وواضحة</li><li>تباعد الجلسات ثم جلسات تعزيز عند الحاجة</li></ul><a class="btn ghost sm" href="#lab">تدرّب على صياغة الحالة</a> <a class="btn ghost sm" href="#guide-2026">الدليل التطبيقي 2026</a></div></div></div>

  <div id="c10" class="csec"><span class="kicker">10. المراجع (APA 7)</span>${Object.values(R).map(r => `<p class="cite">${esc(r)}</p>`).join('')}
    <p class="small muted">للمقارنة مع موجة العلاجات السياقية: <a href="#act">العلاج بالقبول والالتزام (ACT)</a>.</p></div>
  </div></section>`;

after.cbt = () => {
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = $('#' + a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
  /* interactive cognitive model */
  const st = T.store.get('cbt_model') || {};
  const fields = { s: '#cm-s', t: '#cm-t', e: '#cm-e', b: '#cm-b', a: '#cm-a' };
  Object.entries(fields).forEach(([k, q]) => { if (st[k]) $(q).value = st[k]; });
  if (st.ei != null) $('#cm-ei').value = st.ei; if (st.ei2 != null) $('#cm-ei2').value = st.ei2; if (st.alt) $('#cm-alt').value = st.alt;
  (st.q || []).forEach((v, i) => { const t = $(`[data-q="${i}"]`); if (t) t.value = v; });
  const box = (cls, title, val, col) => `<div class="cmb ${cls}" style="--c:${col}"><small>${title}</small><b>${esc(val || '…')}</b></div>`;
  const draw = () => {
    const v = k => $(fields[k]).value.trim(), ei = +$('#cm-ei').value, ei2 = +$('#cm-ei2').value;
    $('#cm-eiv').textContent = ei; $('#cm-ei2v').textContent = ei2;
    $('#cmv').innerHTML = `${box('top', 'الموقف', v('s'), HEX.navy)}<div class="cmring">${box('n', 'الفكرة', v('t'), HEX.blue)}${box('e', 'الانفعال', v('e') ? v('e') + ' (' + ei + ')' : '', HEX.purple)}${box('s2', 'الجسد', v('b'), HEX.orange)}${box('w', 'السلوك', v('a'), HEX.green)}<svg class="cmarrows" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="62" fill="none" stroke="#BCD6EC" stroke-width="2" stroke-dasharray="6 6"/><path d="M100 100 L100 52 M100 100 L148 100 M100 100 L100 148 M100 100 L52 100" stroke="#D6E6F5" stroke-width="2"/></svg></div>`;
    $('#cm-cmp').innerHTML = `<div><div class="lbl" style="display:flex;justify-content:space-between"><span>قبل</span><b>${ei}</b></div><div class="bar"><i style="width:${ei}%;background:${HEX.purple}"></i></div></div><div><div class="lbl" style="display:flex;justify-content:space-between"><span>بعد</span><b>${ei2}</b></div><div class="bar"><i style="width:${ei2}%;background:${HEX.green}"></i></div></div><p class="small" style="margin:0">${ei - ei2 > 0 ? 'انخفاض ' + (ei - ei2) + ' نقطة في شدّة الانفعال.' : 'لم تنخفض الشدّة بعد؛ جرّب تجربة سلوكية لاختبار الفكرة.'}</p>`;
    T.store.set('cbt_model', { s: v('s'), t: v('t'), e: v('e'), b: v('b'), a: v('a'), ei, ei2, alt: $('#cm-alt').value, q: $$('[data-q]').map(x => x.value) });
  };
  $('#c2').addEventListener('input', draw); draw();
  $('#cm-clr').onclick = () => { T.store.set('cbt_model', {}); $$('#c2 input.in, #c2 textarea').forEach(x => x.value = ''); draw(); };
  $('#cm-print').onclick = () => { const m = T.store.get('cbt_model'); T.printDoc('سجل الأفكار', T.sheetHead('سجل الأفكار — النموذج المعرفي', ['TCC', 'سجل الأفكار', 'سقراطي', 'خاص']) +
    `<table>${[['الموقف', m.s], ['الفكرة التلقائية', m.t], ['الانفعال وشدّته', (m.e || '') + ' (' + m.ei + '/100)'], ['الإحساس الجسدي', m.b], ['السلوك', m.a]].map(r => `<tr><th style="width:30%">${r[0]}</th><td>${esc(r[1] || '')}</td></tr>`).join('')}</table>
    <h2>الفحص السقراطي</h2><table>${SOCRATIC.slice(0, 4).map((q, i) => `<tr><th style="width:40%">${q}</th><td>${esc((m.q || [])[i] || '')}</td></tr>`).join('')}</table>
    <h2>الفكرة المتوازنة</h2><p>${esc(m.alt || '')}</p><p><b>شدّة الانفعال بعد:</b> ${m.ei2}/100</p>`, 'thought-record'); };
  /* session structure */
  const ss = () => { const c = $$('[data-ss]'), done = c.filter(x => x.checked), mins = done.reduce((a, x) => a + SESSION[+x.dataset.ss][1], 0); $('#ssb').style.width = (mins / 50 * 100) + '%'; $('#sst').textContent = `${done.length} / 7 محطّات · ${mins} من 50 دقيقة`; c.forEach(x => x.closest('.sstep').classList.toggle('done', x.checked)); };
  $$('[data-ss]').forEach(x => x.addEventListener('change', () => { ss(); if (x.checked) T.sfx('tick'); }));
  $('#ssr').onclick = () => { $$('[data-ss]').forEach(x => x.checked = false); ss(); }; ss();
  /* techniques filter */
  $$('[data-tf]').forEach(b => b.onclick = () => { $$('[data-tf]').forEach(x => x.className = 'btn sm ' + (x === b ? 'p' : 'ghost')); $$('.tcard').forEach(c => c.style.display = b.dataset.tf === 'all' || c.dataset.t === b.dataset.tf ? '' : 'none'); });
  /* protocol viewer */
  const pv = k => { const p = PROTO.find(x => x.k === k); $$('[data-p]').forEach(x => x.className = 'btn sm ' + (x.dataset.p === k ? 'p' : 'ghost'));
    $('#pview').innerHTML = `<div class="card c-${p.color}" style="border-inline-start:5px solid var(--c)"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${p.name}</h3><span class="tag c c-${p.color}">نحو ${p.sessions} جلسة</span></div><p><b>النموذج:</b> ${p.model}</p>
      <ol class="road">${p.steps.map((s, i) => `<li style="--i:${i}"><span>${s}</span></li>`).join('')}</ol>
      <p><b>المقاييس:</b> ${p.scales.map(sl => { const s = T.scaleBy(sl); return s ? `<a class="tag" href="#scale-${sl}">${esc(s.code)}</a>` : ''; }).join(' ')}</p>${p.refs.map(ref).join('')}</div>`; };
  $$('[data-p]').forEach(b => b.onclick = () => pv(b.dataset.p)); pv(PROTO[0].k);
  /* relapse plan */
  $('#rpp').onclick = () => T.printDoc('خطة الوقاية من الانتكاس', T.sheetHead('خطة الوقاية من الانتكاس', ['TCC', 'الإنهاء', 'وقاية', 'خاص']) + RELAPSE.map((q, i) => `<h2>${i + 1}. ${q}</h2><p>${esc($(`[data-rp="${i}"]`).value) || '<span style="display:block;min-height:40px;border-bottom:1px dashed #9AB6D0"></span>'}</p>`).join(''), 'relapse-plan');
};

/* surface CBT */
const oa = V.articles; V.articles = () => oa().replace('<div class="tags" id="cats"></div>', `<div class="grid two" style="margin-bottom:18px"><a class="card c-blue" href="#cbt" style="border-top:4px solid var(--c)">${icBox('doc', 'blue')}<h3>منهجية العلاج المعرفي السلوكي الشاملة</h3><p class="small muted">من النظرية إلى البروتوكولات والقياس والوقاية.</p></a><a class="card c-green" href="#act" style="border-top:4px solid var(--c)">${icBox('compass', 'green')}<h3>العلاج بالقبول والالتزام (ACT)</h3><p class="small muted">النموذج، البطارية المقنّنة، والنتائج.</p></a></div><div class="tags" id="cats"></div>`);
const ot = V.tools; V.tools = () => ot().replace('</div></section>', `<a class="card rv" href="#cbt">${icBox('doc', 'blue')}<h3>منهجية TCC الشاملة</h3><p class="small muted">نموذج تفاعلي، تقنيات، بروتوكولات</p></a></div></section>`);
['for-clients', 'for-public', 'for-students', 'for-researchers'].forEach(id => { const p = S.personas.find(x => x.id === id); if (p) p.links.push(['cbt', 'منهجية العلاج المعرفي السلوكي']); });
}

/* ---------- beginner introductions (CBT & ACT) + practitioner card ---------- */
{
const T = window.TW, B = T.B, esc = T.esc, ic = T.ic, icBox = T.icBox, V = T.V;
const practitioner = kind => `<div class="pract card"><div class="pimg">${B.photo ? `<img src="${esc(B.photo)}" alt="${esc(B.person)}">` : ''}</div>
  <div><span class="kicker">مختص ممارس</span><h3 style="margin:0 0 6px">${esc(B.person)}</h3><p class="small muted" style="margin:0 0 8px">${esc(B.title)}</p>
  <p>أمارس ${kind === 'act' ? 'العلاج بالقبول والالتزام (ACT) إلى جانب العلاج المعرفي السلوكي' : 'العلاج المعرفي السلوكي (TCC) إلى جانب ACT وEMDR'} مع البالغين والمراهقين، ${esc(B.experience.replace(/^\+?5\+? سنوات/, 'بخبرة تتجاوز 5 سنوات'))}.</p>
  <div class="avail"><span class="tag c c-green">${ic('check')} متاح الآن: جلسات أونلاين</span><span class="tag c c-orange">${ic('pin')} العيادة (حضوري): بعد عيد الفطر (بعد رمضان)</span></div>
  <div class="row" style="margin-top:12px"><a class="btn o" href="#services">${ic('chat')} احجز جلسة أونلاين</a><button class="btn ghost" type="button" data-open-intake>${ic('compass')} ساعدني في الاختيار</button></div></div></div>`;

const CBT_INTRO = `<section class="intro2"><div class="wrap">
  <span class="kicker">للمبتدئين: ما هو العلاج المعرفي السلوكي؟</span><h2>علاج عملي يعلّمك كيف تتعامل مع أفكارك ومشاعرك وسلوكك</h2>
  <div class="grid two" style="align-items:start"><div>
    <p class="lead2">العلاج المعرفي السلوكي (TCC بالفرنسية، CBT بالإنجليزية) علاج نفسي قصير ومنظّم. فكرته بسيطة: ما نشعر به لا يتحدّد بالمواقف وحدها، بل أيضاً بطريقة تفكيرنا فيها وبما نفعله بعدها. حين نتعلّم ملاحظة هذه الحلقة وتعديلها، تخفّ المعاناة تدريجياً.</p>
    <p>يشبه الأمر مدرّباً يرافقك لتتعلّم مهارات عملية تستعملها في حياتك، حتى تصبح مع الوقت قادراً على مساعدة نفسك وحدك.</p></div>
    <div class="ex card"><b>مثال بسيط: صديقك لم يردّ على رسالتك</b><div class="ex2"><div class="exa"><small>الفكرة</small>«ربما هو مشغول»<small>الشعور</small>هدوء<small>السلوك</small>تنتظر وتكمل يومك</div><div class="exb"><small>الفكرة</small>«لا يهتمّ بي»<small>الشعور</small>حزن وقلق<small>السلوك</small>تنسحب أو تلومه</div></div><p class="small muted" style="margin:8px 0 0">الموقف نفسه، لكن الفكرة مختلفة، فيختلف الشعور والسلوك.</p></div></div>
  <div class="facts">${[['كيف تجري الجلسة؟', 'doc', 'blue', 'جلسة من 45 إلى 60 دقيقة: نحدّد الأهداف معاً، نفهم ما يحدث، نتعلّم مهارة واحدة، ونتفق على تمرين صغير بين الجلستين.'], ['كم تدوم؟', 'pulse', 'orange', 'غالباً بين 6 و20 جلسة حسب المشكلة وشدّتها، مع قياس منتظم للتقدّم.'], ['لمن يفيد؟', 'heart', 'green', 'القلق ونوبات الهلع، الاكتئاب، الوسواس القهري، الصدمة، الأرق، الرهاب، تقدير الذات، والضغوط اليومية.'], ['ماذا تقول الدراسات؟', 'flask', 'purple', 'من أكثر العلاجات النفسية دراسة في العالم؛ تدعم مئات التجارب والتحليلات البعدية فعاليته، خاصة في القلق والاكتئاب والأرق، وتوصي به الإرشادات الدولية (مثل NICE في بريطانيا) كعلاج أساسي.']].map(f => `<div class="card fact c-${f[2]}">${icBox(f[1], f[2])}<h3>${f[0]}</h3><p class="small">${f[3]}</p></div>`).join('')}</div>
  <div class="myths card"><h3>${ic('bulb')} ثلاث أفكار خاطئة شائعة</h3><ul class="dsm small"><li><b>«هو مجرد تفكير إيجابي»:</b> لا، هو تفكير واقعي ومتوازن مبني على الأدلة.</li><li><b>«يتجاهل الماضي»:</b> يبدأ بالحاضر، ويعود إلى الطفولة حين يفيد فهم المعتقدات العميقة.</li><li><b>«نصائح جاهزة»:</b> العلاج مبني على صياغة خاصة بحالتك وبالتعاون معك.</li></ul></div>
  ${practitioner('cbt')}
  <p class="small muted" style="margin-top:12px">المصدر العلمي الأساسي: Hofmann et al. (2012)، مراجعة التحليلات البعدية لفعالية CBT. التفاصيل الأكاديمية والبروتوكولات في الأقسام التالية.</p></div></section>`;

const ACT_INTRO = `<section class="intro2"><div class="wrap">
  <span class="kicker">للمبتدئين: ما هو العلاج بالقبول والالتزام؟</span><h2>بدل محاربة ما تشعر به… تعلّم أن تتحرّك نحو ما يهمّك</h2>
  <div class="grid two" style="align-items:start"><div>
    <p class="lead2">العلاج بالقبول والالتزام (ACT) من «الموجة الثالثة» للعلاجات المعرفية السلوكية. لا يهدف إلى التخلّص من الأفكار والمشاعر المؤلمة، فهي جزء طبيعي من الحياة، بل إلى تغيير علاقتنا بها حتى لا تتحكّم في قراراتنا، وإلى بناء حياة غنية وفق قيمنا.</p>
    <p>الهدف هو «المرونة النفسية»: أن تكون حاضراً مع ما تعيشه، منفتحاً على مشاعرك، وتفعل ما يهمّك فعلاً.</p></div>
    <div class="ex card"><b>استعارة الحافلة</b><p class="small" style="margin:6px 0 0">تخيّل أنك سائق حافلة حياتك، والركّاب هم أفكارك ومشاعرك: بعضهم يصرخ «ارجع!» أو «ستفشل!». في ACT لا نطرد الركّاب ولا نطيعهم؛ نتركهم يتكلّمون، ونواصل القيادة نحو الوجهة التي اخترناها: قيمنا.</p></div></div>
  <div class="facts">${[['ست مهارات بسيطة', 'compass', 'green', 'تقبّل المشاعر، رؤية الأفكار كأفكار، الحضور في اللحظة، الذات الملاحِظة، توضيح القيم، والفعل الملتزم.'], ['كم يدوم؟', 'pulse', 'orange', 'غالباً بين 8 و16 جلسة، وأحياناً في مجموعات أو ورشات قصيرة.'], ['لمن يفيد؟', 'heart', 'blue', 'القلق، الاكتئاب، الألم المزمن، ضغوط العمل والاحتراق، الإدمان، والتكيّف مع الأمراض المزمنة.'], ['ماذا تقول الدراسات؟', 'flask', 'purple', 'أظهر تحليل بعدي (A-Tjak et al., 2015) أن ACT أكثر فعالية من مجموعات الضبط في القلق والاكتئاب والإدمان والمشكلات الصحية الجسدية، وأن نتائجه مقاربة للعلاجات المعتمدة مثل CBT.']].map(f => `<div class="card fact c-${f[2]}">${icBox(f[1], f[2])}<h3>${f[0]}</h3><p class="small">${f[3]}</p></div>`).join('')}</div>
  <div class="myths card"><h3>${ic('bulb')} القبول لا يعني الاستسلام</h3><p class="small" style="margin:0">القبول في ACT ليس رضا بالمعاناة ولا تخلّياً عن التغيير؛ هو التوقّف عن صراع يستنزف طاقتك، لتستعملها في خطوات حقيقية نحو حياتك.</p></div>
  ${practitioner('act')}</div></section>`;

const oc = V.cbt; V.cbt = () => oc().replace('<section class="band" style="padding-top:20px"><div class="wrap">', CBT_INTRO + '<section class="band" style="padding-top:20px"><div class="wrap"><span class="kicker">للطلبة والمختصين: المنهجية التفصيلية</span>');
const oa = V.act; V.act = () => oa().replace('<section class="band" style="padding-top:20px"><div class="wrap">', ACT_INTRO + '<section class="band" style="padding-top:20px"><div class="wrap"><span class="kicker">للتعمّق: النموذج والقياس المقنّن</span>');
}
