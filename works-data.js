/* «كل مشاريعي» (#works) — editable list (Dec 2026). works.js renders the page from here.
   Each project: t title · d one line · i icon · c colour · img cover (optional) · for: audience tag (optional)
   Where it leads, one of:
     route : a page of this site            → «اكتشف»
     url   : a page that is PUBLIC          → «افتح» (never put the link of a private page or of a full paid version here)
     ask   : ready but delivered on request → «اطلب معاينة» (opens a ready message)
     soon  : true, still being prepared     → «قيد الإعداد» + Telegram
   No dates or prices here: they live with each product. */
window.TW_WORKS = [
  { k: 'apps', n: 'منصات وتطبيقات', L: [
    { t: 'منصة جروح الطفولة', d: 'الجروح الخمسة وأقنعتها: خريطة تفاعلية، تمارين ومسار تعليمي.', i: 'layers', c: 'purple', img: 'assets/fx/hero.webp', route: 'wounds' },
    { t: 'اختبار قناعك الخفي', d: '12 موقفاً في حوالي 4 دقائق، بلا اسم ولا بريد. استكشافي ذاتي، وليس تشخيصاً.', i: 'eye', c: 'orange', url: 'https://claude.ai/artifact/LLDnD4kQ3mTWMCvZ42sKXJ' },
    { t: 'رحلة التعافي: من أنا؟ وإلى أين؟', d: 'تطبيق تفاعلي من 25 فصلاً: تقرأ صفحة قصيرة، ترى مشهداً، ثم تجيب عن أسئلة تخصّك.', i: 'compass', c: 'green', ask: 1 },
    { t: 'أساس ASAS: متجر الأدوات العلاجية', d: 'دفاتر تفاعلية، مخطّطات تعافٍ وبروتوكولات، للعامة والطلبة والمختصين.', i: 'grid', c: 'blue', url: 'https://claude.ai/artifact/6BE3RtS7xc36TgLkHpmWVy' },
    { t: 'مكتبة المقاييس والاختبارات', d: 'مقاييس نفسية مع الفئة العمرية والمرجع العلمي ونسخة للطباعة.', i: 'scale', c: 'blue', route: 'library' },
    { t: 'EMDR والتحفيز الثنائي', d: 'صفحة تعريفية بعلاج الصدمة، ويُطبَّق مع معالج مؤهّل فقط.', i: 'eye', c: 'purple', route: 'emdr' },
    { t: 'وصال Wellness Connect', d: 'منصة لربط المسترشدين بأخصائيين نفسانيين أونلاين.', i: 'chat', c: 'green', soon: true },
    { t: 'مساحة المشتركين: جروح الطفولة', d: 'فضاء المتابعة الخاص بالمشتركين في البرنامج.', i: 'lock', c: 'orange', soon: true },
    { t: 'PsyDraw AI: ملاحظة رسومات الأطفال', d: 'فضاء عيادي بالعربية والفرنسية لتنظيم ملاحظة الرسم وكتابة التقرير. لا يُصدر تشخيصاً.', i: 'flask', c: 'purple', for: 'للمختصين', soon: true }
  ] },
  { k: 'books', n: 'كتب وكتيّبات', L: [
    { t: 'سلسلة رحلة تعافي جروح الطفولة', d: 'الكتيّب الشامل وخمسة كتيّبات: الرفض، الهجر، الإذلال، الخيانة، الظلم.', i: 'book', c: 'purple', img: 'assets/cover-full.jpg', route: 'shelf' },
    { t: 'النسخة التفاعلية لجروح الطفولة', d: 'تعرّف على السلسلة وجرّب النسخة التفاعلية مجاناً.', i: 'book', c: 'orange', url: 'https://claude.ai/artifact/8wJvLATbg1HEpYwemqKTqX' },
    { t: 'دليل المتعالج مع الوسواس القهري', d: 'قياس ومتابعة، فهم الدائرة، سلّم التعرّض، وأداة للحظات الصعبة.', i: 'shield', c: 'blue', url: 'https://claude.ai/artifact/7c6u56iU7dvYLdhevNfQQ3' },
    { t: 'دفتر التعافي من الوسواس القهري', d: 'برنامج عملي من 10 جلسات، مكمّل للعمل مع مختص.', i: 'doc', c: 'blue', route: 'wb-ocd' },
    { t: 'الدفاتر والبروتوكولات', d: 'دفاتر تمارين للمسترشد، وبروتوكولات CBT وDBT وACT والمخططات للمختص.', i: 'doc', c: 'green', route: 'workbooks' },
    { t: 'مخطّطات التعافي العملية', d: 'مخطّط لكل موضوع، بجلسة أولى تفاعلية مجانية.', i: 'check', c: 'orange', route: 'booklets' },
    { t: 'الكتيّبات التفاعلية', d: 'فرط الحركة، القلق، والتعافي: تُملأ على جهازك أو تُطبع.', i: 'doc', c: 'purple', route: 'ib' },
    { t: 'الدليل التطبيقي للأخصائي النفساني 2026', d: 'من استقبال الحالة إلى كتابة التقرير.', i: 'book', c: 'blue', for: 'للمختصين', route: 'guide-2026' },
    { t: 'دفتر كسر دائرة التعلّق', d: 'عشر وحدات و24 ورقة عمل لفهم التعلّق والتصالح مع الذات.', i: 'heart', c: 'purple', soon: true },
    { t: 'دليل التعافي من الاستخدام القهري للإباحية', d: 'عشر وحدات في أربع مراحل، بلغة تحترمك ولا تحكم عليك.', i: 'shield', c: 'green', soon: true },
    { t: 'جروح الطفولة: الكتاب الرقمي التفاعلي', d: '16 فصلاً و25 مخططاً علمياً، مع أدوات عملية ومتابعة أسبوعية.', i: 'layers', c: 'orange', soon: true },
    { t: 'الأطلس العلمي لجروح الطفولة', d: 'الجزء الأول من موسوعة تجمع العلم والتطبيق.', i: 'globe', c: 'blue', soon: true },
    { t: 'المحكمة التي لا يراها أحد', d: 'قصة مصوّرة ومتحركة من تسعة فصول عن الناقد الداخلي. الشخصيات خيالية.', i: 'book', c: 'purple', soon: true },
    { t: 'تغلّب على الاكتئاب', d: 'دليل عملي بالعلاج المعرفي السلوكي.', i: 'bulb', c: 'green', soon: true },
    { t: 'تغلّب على القلق والضغط والتوتر', d: 'دليل عملي بالعلاج المعرفي السلوكي.', i: 'wind', c: 'blue', soon: true }
  ] },
  { k: 'progs', n: 'برامج وورشات', L: [
    { t: 'خرجات نفسية في الطبيعة', d: 'مجموعات صغيرة، مشي وأنشطة نفسية خفيفة. لا تُغني عن المتابعة العلاجية.', i: 'leaf', c: 'green', img: 'assets/nature/hero.webp', route: 'nature' },
    { t: 'التحضير النفسي للباك والبيام', d: 'تنظيم، تهدئة وثقة قبل الامتحان، للتلميذ وللولي.', i: 'bulb', c: 'orange', img: 'assets/cards/exam-students-800.webp', route: 'bac' },
    { t: 'برنامج القلق ونوبات الهلع', d: 'فهم دورة الهلع، يوميات النوبات وتمارين متدرّجة.', i: 'pulse', c: 'blue', route: 'anx' },
    { t: 'برنامج فرط الحركة وتشتّت الانتباه', d: 'أدوات للأولياء والمعلّمين والبالغين.', i: 'compass', c: 'orange', route: 'adhd' },
    { t: 'التعافي من الإباحية', d: 'صفحة تفاعلية بأدوات CBT وACT ومنع الانتكاس.', i: 'shield', c: 'purple', route: 'pr' },
    { t: 'التعافي من المخدّرات', d: 'فهم ودعم للشخص ولعائلته.', i: 'heart', c: 'green', route: 'sub' },
    { t: 'ورشات «من أنا؟ ماذا أريد؟»', d: 'رحلة اكتشاف الذات في سبع محطات: في العيادة، في الطبيعة أو أونلاين.', i: 'compass', c: 'purple', soon: true },
    { t: 'غرفة الرحلة', d: 'عرض تفاعلي للورشات: شاشة للميسّر وواجهة هاتف لكل مشارك.', i: 'chat', c: 'blue', soon: true },
    { t: 'ويبنار جروح الطفولة الخمسة', d: 'من الفهم إلى التعافي، لقاء مباشر أونلاين.', i: 'globe', c: 'orange', soon: true }
  ] }
];
