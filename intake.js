/* Tabti Psy Wellness — smart welcome triage: client (session request) vs. interested visitor vs. professional */
{
const T = window.TW, S = T.S, B = T.B, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, HEX = T.HEX;
const KEY = 'visitor';
const wa = msg => B.whatsapp + '?text=' + encodeURIComponent(msg);

const WHO = [
  ['client', 'أبحث عن جلسة نفسية', 'لي أنا، أو لشخص قريب مني', 'heart', 'orange'],
  ['recovery', 'مسار التعافي من الإدمان', 'دليل خاص للمعني بالأمر أو لأحد أفراد أسرته', 'shield', 'green'],
  ['play', 'ألعاب وتدريبات معرفية واسترخاء', 'للأطفال والمراهقين والبالغين', 'bulb', 'blue'],
  ['learn', 'مهتم بعلم النفس / طالب علم نفس', 'أتعلّم، أتدرّب، أو أبحث عن أدوات مهنية', 'book', 'purple'],
  ['account', 'لدي حساب سابق', 'دخول مباشر إلى مساحتي دون إعادة التقييم', 'lock', 'blue']
];
const LEARN = [['public', 'مهتم بعلم النفس', 'أريد أن أتعلّم وأفهم نفسي', 'bulb', 'blue'], ['student', 'طالب علم النفس', 'مقاييس، صياغة حالات، مسرد، أدلة', 'book', 'green'], ['pro', 'أخصائي نفسي', 'أدوات إكلينيكية، إشراف، تعاون', 'flask', 'purple']];
const AGES = [['child', 'طفل (6–11 سنة)', 'ألعاب أبطأ وتعليمات مصوّرة', 'heart', 'orange'], ['teen', 'مراهق (12–17 سنة)', 'سرعة متوسطة وتحدّيات', 'bulb', 'green'], ['adult', 'بالغ (18+)', 'المستوى الكامل', 'pulse', 'blue']];
const REC = [['pr', 'الإباحية أو العادة السرية', 'برنامج سرّي: تقييم، خطة 90 يوماً، وزر النجدة', 'lock', 'purple'], ['sub', 'المخدّرات أو الكحول أو الأدوية', 'الحشيش، البريغابالين، المهدّئات: بروتوكول 90 يوماً', 'shield', 'green'], ['self', 'دليل عام للمعني بالأمر', 'أريد أن أفهم وأبدأ خطوة نحو التعافي', 'heart', 'blue'], ['family', 'أحد أفراد أسرتي', 'أنا أمّ، أب، أخ أو أخت وأريد أن أساعد', 'shield', 'purple']];
const OFFERS = {
  public: { title: 'عرضك كمهتم بعلم النفس', lead: 'ابدأ مجاناً، وتعمّق حين تريد.', route: 'for-public', items: [
    ['quiz', 'layers', 'purple', 'مجاني', 'اختبار القناع والقيم', 'اكتشف نقاط قوّتك وقيمك والأقنعة التي تظهر أحياناً.'],
    ['wounds', 'book', 'orange', 'عرض الإطلاق', 'كتيّبات جروح الطفولة', 'الكتيّب بـ 2,500 دج بدل 5,000 دج.'],
    ['games', 'bulb', 'green', 'مجاني', 'ألعاب ومسابقات نفسية', 'تعلّم واجمع النقاط والشارات.']] },
  student: { title: 'عرضك كطالب علم النفس', lead: 'أدوات تدريب مجانية، ودليل ميداني حين تحتاجه.', route: 'for-students', items: [
    ['lab', 'flask', 'green', 'مجاني', 'مختبر صياغة الحالة', '3 حالات تدريبية مع تشخيص فارقي وصياغة نموذجية.'],
    ['library', 'scale', 'blue', 'مجاني', 'مكتبة المقاييس', `${S.scales.length} مقياساً مع معايير DSM-5 ومراجع APA 7 وطباعة A4.`],
    ['guide-2026', 'book', 'purple', 'للطلبة والمتربّصين', 'الدليل التطبيقي للأخصائي النفساني 2026', '14 جزءاً، حالات سريرية، ونماذج تقارير جاهزة.']] },
  pro: { title: 'عرضك كأخصائي نفسي', lead: 'أدوات إكلينيكية، إشراف، وتعاون مهني.', route: 'for-pros', items: [
    ['guide-2026', 'book', 'purple', 'دليل مهني', 'الدليل التطبيقي 2026', 'MSE، 12 موقفاً حرجاً، 13 نموذج تقرير، ومرجعية الممارسة في الجزائر.'],
    ['collab', 'shield', 'green', 'إشراف وتكوين', 'الإشراف الإكلينيكي والورشات', 'مناقشة حالات، تشخيص فارقي، وخطط تكفّل.'],
    ['apps', 'compass', 'blue', 'وصول مهني', 'مساعد التشخيص «شخّصني»', 'دعم قرار وفق DSM-5-TR وICD-11.']] }
};
const FOR = [['me', 'لي أنا'], ['couple', 'لي ولشريكي (علاج زوجي)'], ['child', 'لابني أو ابنتي (طفل / مراهق)'], ['family', 'لفرد من عائلتي (مثلاً إدمان)']];
const TOPICS = [
  ['panic-now', 'أعيش نوبة هلع الآن', 'urgent'], ['anxiety', 'قلق، توتر، نوبات هلع'], ['depression', 'حزن، اكتئاب، فقدان الطاقة'], ['relations', 'علاقات، زواج، خلافات'],
  ['trauma', 'صدمة أو ذكرى مؤلمة'], ['ocd', 'وساوس وأفكار متكرّرة'], ['addiction', 'إدمان (مخدرات، سلوك، شاشات)'], ['child', 'صعوبات طفل أو مراهق (سلوك، دراسة، انتباه)'],
  ['self', 'تقدير الذات وجروح الطفولة'], ['other', 'موضوع آخر / لا أعرف بالضبط']
];
const TYPES = [
  ['eval', 'جلسة تقييم أولية', 'لفهم الحالة واقتراح الخطة المناسبة'], ['individual', 'جلسة علاجية فردية', 'TCC / EMDR — أونلاين أو حسب الاتفاق'],
  ['inperson', 'جلسة حضورية', 'بوهران، بعد عيد الفطر · حجز مسبق'], ['group', 'مجموعة علاجية', 'أونلاين أو حضورية، عند فتح التسجيل'],
  ['couple', 'علاج زوجي', 'جلسات للشريكين معاً'], ['parents', 'استشارة للأهل', 'كيف أساعد ابني أو قريبي؟'], ['help', 'لا أعرف — ساعدني في الاختيار', '']
];

function open(force) {
  const st = { step: 0, who: null, for: null, topic: null, type: null };
  const m = T.modal(`<div class="intake"><div class="ihead">${B.logo ? `<img src="${esc(B.logo)}" alt="">` : ''}<div><b>مرحباً بك</b><small>${esc(B.person)} — ${esc(B.title)}</small></div></div><div class="isteps"></div><div class="ibody"></div></div>`, true);
  const body = $('.ibody', m), steps = $('.isteps', m);
  const opt = (k, t, sub, icn, col) => `<button class="iopt${col ? ' c-' + col : ''}" data-k="${esc(k)}" type="button">${icn ? `<span class="ic c-${col}" style="width:44px;height:44px;margin:0">${ic(icn)}</span>` : ''}<span><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>`;
  const paint = () => {
    const total = st.who === 'client' ? 5 : 1;
    steps.innerHTML = st.who === 'client' ? Array.from({ length: total }, (_, i) => `<i class="${i <= st.step ? 'on' : ''}"></i>`).join('') : '';
    let h = '';
    if (st.step === 0) h = `<h2>ما الهدف من تصفّحك موقعنا؟</h2><p class="muted">كيف يمكننا خدمتك؟ اختر إجابة واحدة.</p><div class="iopts">${WHO.map(w => opt(...w)).join('')}</div><button class="ilater" data-later type="button">أتصفّح فقط الآن</button>`;
    else if (st.step === 1) h = `<h2>لمن الجلسة؟</h2><div class="iopts">${FOR.map(f => opt(f[0], f[1])).join('')}</div>`;
    else if (st.step === 2) h = `<h2>في أيّ موضوع تبحث عن مساعدة؟</h2><div class="iopts">${TOPICS.filter(t => st.for !== 'child' || !['addiction', 'relations'].includes(t[0])).map(t => opt(t[0], t[1], t[2] === 'urgent' ? 'نبدأ بتهدئتك أولاً' : '')).join('')}</div>`;
    else if (st.step === 3) h = `<h2>ما نوع الجلسة الذي يناسبك؟</h2><div class="iopts">${TYPES.filter(t => (t[0] !== 'couple' || st.for === 'couple') && (t[0] !== 'parents' || ['child', 'family'].includes(st.for))).map(t => opt(t[0], t[1], t[2])).join('')}</div>`;
    else if (st.step === 4) h = form();
    else if (st.step === 9) h = panicNow();
    else if (st.step === 5) h = `<h2>ما الذي يصفك أكثر؟</h2><div class="iopts">${LEARN.map(w => opt(...w)).join('')}</div>`;
    else if (st.step === 6) h = `<h2>مسار التعافي من الإدمان</h2><p class="muted">دليل هادئ ومتعاطف، بلا لوم ولا أحكام. لمن هذا المسار؟</p><div class="iopts">${REC.map(w => opt(...w)).join('')}</div>`;
    else if (st.step === 7) h = `<h2>قاعة التدريب والاسترخاء</h2><p class="muted">اختر الفئة العمرية لنضبط سرعة الألعاب وصعوبتها.</p><div class="iopts">${AGES.map(w => opt(...w)).join('')}</div>`;
    else if (st.step === 8) { const o = OFFERS[st.who]; h = `<span class="tag c c-green">غير مراجع · ${esc((LEARN.concat(WHO).find(w => w[0] === st.who) || [, ""])[1])}</span><h2 style="margin-top:10px">${esc(o.title)}</h2><p class="muted">${esc(o.lead)}</p>
      <div class="ioffers">${o.items.map(it => `<a class="card c-${it[2]}" href="#${it[0]}" data-x style="border-top:4px solid var(--c)"><div class="row" style="justify-content:space-between">${T.icBox(it[1], it[2])}<span class="tag c c-${it[2]}">${esc(it[3])}</span></div><h3>${esc(it[4])}</h3><p class="small muted">${esc(it[5])}</p></a>`).join('')}</div>
      <div class="row" style="margin-top:14px"><a class="btn p" href="#${o.route}" data-x>مساحتك الكاملة ←</a><button class="btn ghost sm" data-switch type="button">في الحقيقة أبحث عن جلسة نفسية</button></div>`; }
    body.innerHTML = `<div class="nslide">${h}</div>${st.step > 0 && st.step !== 8 ? `<button class="btn ghost sm" data-back type="button" style="margin-top:14px">${ic('arrow')} رجوع</button>` : ''}`;
    if (st.step === 4) wireForm();
  };
  const label = (arr, k) => (arr.find(x => x[0] === k) || [])[1] || '';
  function suggest() {
    if (st.type === 'help' || st.type === 'eval') return 'جلسة تقييم أولية، ثم نقترح الخطة المناسبة معاً.';
    if (st.type === 'group') return 'المجموعات تُفتح عند تأكيد الموعد؛ سنعلمك بالمجموعة المناسبة.';
    if (['trauma', 'ocd', 'addiction'].includes(st.topic)) return 'غالباً تحتاج هذه المواضيع مساراً منتظماً: باقة 10 جلسات أو 5 جلسات بعد التقييم.';
    return 'نبدأ بجلسة أولى لتحديد الأهداف، ثم باقة 5 جلسات إن احتجت متابعة.';
  }
  function form() {
    return `<h2>${ic('check')} طلبك شبه جاهز</h2>
      <div class="isum"><span>${esc(label(FOR, st.for))}</span><span>${esc(label(TOPICS, st.topic))}</span><span>${esc(label(TYPES, st.type))}</span></div>
      <p class="note">${esc(suggest())}</p>
      <form id="iform" novalidate><div class="grid two" style="gap:0 12px"><div><label class="f" for="in">الاسم</label><input class="in" id="in" autocomplete="name" required></div>
      <div><label class="f" for="ip">رقم واتساب الخاص بك</label><input class="in" id="ip" type="tel" dir="ltr" autocomplete="tel" placeholder="0X XX XX XX XX" required></div></div>
      <label class="f" for="ie">البريد الإلكتروني</label><input class="in" id="ie" type="email" dir="ltr" autocomplete="email" placeholder="name@example.com" required>
      <div class="grid two" style="gap:0 12px"><div><label class="f" for="ia">${st.for === 'me' || st.for === 'couple' ? 'العمر' : 'عمر الشخص المعني'}</label><input class="in" id="ia" type="number" min="3" max="99"></div>
      <div><label class="f" for="it">الوقت المناسب</label><select class="in" id="it"><option>صباحاً</option><option>بعد الظهر</option><option>مساءً</option><option>مرن</option></select></div></div>
      <label class="f" for="iw">كلمة عن الحالة (اختياري)</label><textarea class="in" id="iw" rows="2" placeholder="باختصار، دون تفاصيل حسّاسة"></textarea>
      <p class="err" id="ierr"></p><button class="btn o" type="submit">${ic('wa')} أرسل طلب الجلسة</button></form>
      <p class="small muted" style="margin-top:10px">نستعمل بياناتك فقط للردّ على طلبك. الطلب لا يعني الدفع؛ نؤكّد الموعد ونرسل التفاصيل.</p>`;
  }
  function wireForm() {
    $('#iform', m).addEventListener('submit', e => {
      e.preventDefault(); const name = $('#in', m).value.trim(), phone = $('#ip', m).value.replace(/[^\d+]/g, '');
      if (name.length < 2) return $('#ierr', m).textContent = 'يرجى كتابة الاسم.';
      if (phone.replace('+', '').length < 9) return $('#ierr', m).textContent = 'رقم واتساب غير صحيح.';
      const email = $('#ie', m).value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return $('#ierr', m).textContent = 'البريد الإلكتروني غير صحيح.';
      const req = { name, email, phone, for: label(FOR, st.for), topic: label(TOPICS, st.topic), type: label(TYPES, st.type), age: $('#ia', m).value, time: $('#it', m).value, note: $('#iw', m).value.trim(), at: new Date().toISOString() };
      T.store.set('lead', { name, email, phone, pkg: req.type, at: req.at }); T.store.set(KEY, { who: 'client', at: req.at, req: { for: st.for, topic: st.topic, type: st.type } });
      T.hook('bookings', Object.assign({ type: 'session-request' }, req)); T.sfx('chime');
      const msg = `مرحباً، أرغب في طلب جلسة نفسية.\n\nالاسم: ${name}\nالبريد: ${email}\nالهاتف: ${phone}\nالجلسة: ${req.for}\nالموضوع: ${req.topic}\nنوع الجلسة: ${req.type}${req.age ? '\nالعمر: ' + req.age : ''}\nالوقت المناسب: ${req.time}${req.note ? '\nملاحظة: ' + req.note : ''}\n\nأرجو تأكيد الموعد والتفاصيل.`;
      body.innerHTML = `<div class="nslide center"><div class="okb">${ic('check')}</div><h2>شكراً ${esc(name)}، طلبك جاهز</h2><p>اضغط لإرساله، وسنتواصل معك لتأكيد الموعد.</p>
        <div class="row" style="justify-content:center"><a class="btn o" href="${wa(msg)}" target="_blank" rel="noopener">${ic('wa')} إرسال الطلب عبر واتساب</a><a class="btn ghost" href="#services" data-x>الباقات والأسعار</a></div>
        <p class="small muted" style="margin-top:14px">في انتظار الموعد: <a href="#prep" data-x>جهّز نفسك للجلسة</a> · <a href="#breathe" data-x>تمرين تهدئة</a></p></div>`;
    });
  }
  function panicNow() {
    return `<div class="safety" style="margin:0"><h2>${ic('shield')} أنت في أمان، والنوبة ستمرّ</h2>
      <p>نوبة الهلع مزعجة جداً لكنها ليست خطيرة، وتهدأ عادةً خلال دقائق.</p>
      <ol class="steps"><li>تنفّس ببطء: شهيق 4 ثوانٍ… زفير 6 ثوانٍ، خمس مرات.</li><li>ثبّت قدميك على الأرض، وسمِّ 5 أشياء تراها حولك.</li><li>لا تقاوم الموجة؛ دعها ترتفع ثم تنخفض.</li></ol>
      <p class="small">${esc(S.emergency)}</p>
      <div class="row"><a class="btn g" href="#breathe" data-x>${ic('wind')} افتح تمرين التنفّس</a><button class="btn ghost" data-cont type="button">هدأت قليلاً — أكمل طلب الجلسة</button></div></div>`;
  }
  body.addEventListener('click', e => {
    if (e.target.closest('[data-back]')) { st.step = st.step === 9 ? 2 : [5, 6, 7].includes(st.step) ? 0 : Math.max(0, st.step - 1); return paint(); }
    if (e.target.closest('[data-later]')) { T.store.set(KEY, { who: 'browse', at: new Date().toISOString() }); T.hook('leads', { kind: 'visitor', who: 'browse' }); return T.closeModal(); }
    if (e.target.closest('[data-cont]')) { st.step = 3; return paint(); }
    if (e.target.closest('[data-switch]')) { st.who = 'client'; st.step = 1; return paint(); }
    const b = e.target.closest('.iopt'); if (!b) return; const k = b.dataset.k; T.sfx('pop');
    const go = (route, mark) => { T.store.set(KEY, Object.assign({ who: st.who, client: false, at: new Date().toISOString() }, mark)); T.hook('leads', Object.assign({ kind: 'visitor', who: st.who }, mark)); T.closeModal(); location.hash = '#' + route; };
    if (st.step === 0 && ['recovery', 'play', 'learn', 'account'].includes(k)) {
      st.who = k;
      if (k === 'account') return go('me', {});
      st.step = { recovery: 6, play: 7, learn: 5 }[k]; return paint();
    }
    if (st.step === 6) { if (k === 'pr' || k === 'sub') return go(k, { rec: k }); T.store.set('rec_who', k); return go('recovery', { rec: k }); }
    if (st.step === 7) { T.store.set('age', k); return go('waiting', { age: k }); }
    if (st.step === 5) { st.who = k; T.store.set(KEY, { who: k, client: false, at: new Date().toISOString() }); T.hook('leads', { kind: 'visitor', who: k, client: false }); st.step = 8; return paint(); }
    if (st.step === 0) {
      st.who = k;
      if (k !== 'client') { /* not a client: mark, then show this visitor type's own offer */
        T.store.set(KEY, { who: k, client: false, at: new Date().toISOString() }); T.hook('leads', { kind: 'visitor', who: k, client: false });
        st.step = 8; return paint();
      }
      st.step = 1;
    } else if (st.step === 1) { st.for = k; st.step = 2; }
    else if (st.step === 2) { st.topic = k; if (k === 'panic-now') { st.step = 9; T.sfx('soft'); } else st.step = 3; }
    else if (st.step === 3) { st.type = k; st.step = 4; }
    paint();
  });
  paint();
}

/* professionals' hub (psychologists) */
T.V['for-pros'] = () => T.head('مساحة الأخصائي النفسي', 'المسارات', 'أدوات إكلينيكية، مراجع، إشراف وتعاون مهني.') + `<section class="band"><div class="wrap"><div class="grid">${[['guide-2026', 'book', 'purple', 'الدليل التطبيقي للأخصائي النفساني 2026'], ['library', 'scale', 'blue', 'مكتبة المقاييس مع معايير DSM-5'], ['lab', 'flask', 'green', 'مختبر صياغة الحالة'], ['mmpi', 'pulse', 'orange', 'راسم بروفايل MMPI-2'], ['scale-asrs', 'compass', 'blue', 'أداة معايير ADHD'], ['worksheets', 'doc', 'orange', 'أوراق العمل A4'], ['collab', 'chat', 'purple', 'الإشراف الإكلينيكي والتعاون'], ['mind-body', 'pulse', 'green', 'الدماغ والجسد: محاكاة للتثقيف النفسي']].map(l => `<a class="card rv c-${l[2]}" href="#${l[0]}">${T.icBox(l[1], l[2])}<h3>${esc(l[3])}</h3><span class="small" style="color:var(--blue)">افتح ←</span></a>`).join('')}</div></div></section>`;

/* entry: show on first visit; header button reopens it */
T.openIntake = open;
const ob = T.boot2; T.boot2 = () => {
  ob();
  const h = $('.hbar'), b = document.createElement('button'); b.className = 'btn ghost sm istart'; b.type = 'button'; b.innerHTML = `${ic('compass')} ابدأ هنا`; b.onclick = () => open(true); h.insertBefore(b, $('.sbtn'));
  const v = T.store.get(KEY), hsh = (location.hash || '').slice(1);
  /* Dec 2026: no longer opens by itself; «ابدأ هنا» (menu + home tile) opens it */ void v; void hsh;
};
}
