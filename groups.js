/* Group therapy (Thérapie de groupe) + PSY SORTIE link + two ready protocols (BAC/BEM students, parents); games age filter */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const sortie = (S.apps || []).find(a => /SORTIE/i.test(a.name || '')) || {};
const emdrApp = (S.apps || []).find(a => /EMDR/i.test(a.name || '')); if (emdrApp && !emdrApp.url) emdrApp.url = '#emdr';
const PROTO = [
  { k: 'exam', t: 'برنامج طلبة الامتحانات النهائية (BAC / BEM)', c: 'blue', i: 'book', who: 'طلبة الرابعة متوسط والثالثة ثانوي · 8–10 مشاركين', fmt: '6 لقاءات × 90 دقيقة · أسبوعياً · أونلاين أو في الطبيعة مع PSY SORTIE',
    goals: ['فهم قلق الامتحان والتمييز بين القلق المفيد والمعطِّل', 'تعلّم أدوات تهدئة الجسد قبل المراجعة وأثناء الامتحان', 'تعديل الأفكار الكارثية حول الفشل والنتيجة', 'تنظيم الوقت والمراجعة والنوم', 'استراتيجيات تركيز وحفظ مدعومة علمياً'],
    s: [
      ['1', 'أفهم قلقي', 'منحنى القلق والأداء، دائرة القلق (فكرة، جسد، سلوك)، قياس قبلي (GAD-7 ومقياس قلق الامتحان)', 'كسر الجليد «بطاقة هويتي الدراسية»، رسم دائرة القلق الشخصية', 'سجلّ مواقف القلق الدراسي لأسبوع'],
      ['2', 'جسدي يهدأ', 'التنفّس البطيء، الاسترخاء العضلي المتدرّج، التأريض 5-4-3-2-1', 'تدريب جماعي موجّه + محفّز طاقة حركي', 'تمرين تنفّس 5 دقائق يومياً قبل المراجعة'],
      ['3', 'أفكاري ليست حقائق', 'التشوّهات المعرفية في الامتحان (التهويل، قراءة الأفكار، الكل أو لا شيء)، الحوار السقراطي', 'لعبة «محكمة الأفكار» في مجموعات صغيرة', 'سجلّ أفكار لموقفين'],
      ['4', 'وقتي بيدي', 'التخطيط الأسبوعي، تقنية بومودورو، التسويف وأسبابه، النوم المنتظم', 'بناء جدول مراجعة واقعي في ثنائيات', 'تطبيق الجدول وتقييم الالتزام'],
      ['5', 'أركّز وأتذكّر', 'الاسترجاع النشط، التكرار المتباعد، التعلّم المتداخل، إدارة المشتّتات الرقمية', 'تحدّي «علّم زميلك في 3 دقائق»', 'جلستا مراجعة بالاسترجاع النشط'],
      ['6', 'يوم الامتحان', 'التعرّض التخيّلي ليوم الامتحان، خطة الطوارئ داخل القاعة، قياس بعدي وتقييم البرنامج', 'محاكاة امتحان قصير مع تطبيق الأدوات، رسالة لنفسي يوم الامتحان', 'بطاقة إسعاف شخصية تُحمل يوم الامتحان']] },
  { k: 'parents', t: 'برنامج أولياء طلبة الامتحانات', c: 'green', i: 'heart', who: 'آباء وأمهات طلبة BAC وBEM · 10–12 مشاركاً', fmt: '4 لقاءات × 90 دقيقة · أسبوعياً · أونلاين',
    goals: ['الانتقال من دور الضاغط إلى دور المحفّز والداعم', 'فهم ضغط الامتحان من وجهة نظر الابن', 'تواصل مشجّع بدل المقارنة والتهديد', 'تنظيم بيئة منزلية تساعد على المراجعة والنوم', 'إدارة قلق الوالد نفسه'],
    s: [
      ['1', 'من الضغط إلى الدعم', 'كيف يتحوّل حرص الأهل إلى ضغط؟ أثر التوقّعات العالية على الأداء، أنماط الدعم', 'نشاط «ماذا كنت أحتاج أنا في امتحاني؟»', 'ملاحظة جمل الضغط اليومية دون حكم'],
      ['2', 'كلمات تبني', 'الإصغاء الفعّال، التشجيع على الجهد لا النتيجة فقط، تجنّب المقارنة، عبارات بديلة', 'لعب أدوار: حوار ليلة الامتحان', 'حوار قصير يومي بلا نصائح (10 دقائق)'],
      ['3', 'بيت يساعد على النجاح', 'النوم والتغذية والشاشات، ركن المراجعة، توزيع المسؤوليات، قلق الوالد وكيف لا ينتقل للابن', 'خطة أسرية لأسابيع المراجعة', 'تطبيق الخطة + تمرين تنفّس للوالد'],
      ['4', 'أيام الامتحان والنتيجة', 'دعم الابن صباح الامتحان، التعامل مع النتيجة في الحالتين، علامات تستدعي استشارة مختص', 'كتابة رسالة دعم للابن، تقييم البرنامج', 'رسالة الدعم تُسلَّم قبل الامتحان']] }
];

V.groups = () => T.head('الجلسات الجماعية (Thérapie de groupe)', '<a href="#services">الجلسات</a> / الجماعية', 'التعلّم مع آخرين يعيشون نفس التحدّي: مجموعات صغيرة منظّمة ببروتوكول علمي، أونلاين أو في الطبيعة مع PSY SORTIE.') + `
<section class="band" style="padding-top:18px"><div class="wrap">
  <div class="grid two" style="align-items:center"><div><h2 style="margin-top:0">لماذا المجموعة؟</h2><ul class="dsm"><li>تكتشف أنك لست وحدك، وهذا وحده يخفّف كثيراً.</li><li>تتعلّم من تجارب الآخرين وتتدرّب على المهارات في مكان آمن.</li><li>العلاج المعرفي السلوكي الجماعي فعّال في القلق والاكتئاب وغيرهما.</li><li>تكلفة أقل من الجلسات الفردية.</li></ul>
    <p class="small muted">كل مشارك يمرّ بمقابلة قصيرة للتأكّد من ملاءمة المجموعة له. قواعد السرّية متّفق عليها بين جميع الأعضاء.</p></div>
    <a class="card sortiec" ${sortie.url ? `href="${esc(sortie.url)}" target="_blank" rel="noopener"` : 'href="#apps"'}>${T.icBox('leaf', 'sage')}<div><span class="kicker" style="color:#5B7F5A">PSY SORTIE</span><h3 style="margin:2px 0">مجموعات علاجية في الطبيعة</h3><p class="small muted" style="margin:0">خرجات علاجية في وهران: تنفّس، مشي واعٍ، وتمارين جماعية، مع تقييم أولي للملاءمة وترتيبات الخصوصية.</p><span class="small" style="color:#5B7F5A;font-weight:700">اكتشف PSY SORTIE ←</span></div></a></div>
  ${PROTO.map(p => `<div class="gproto c-${p.c}" id="g-${p.k}"><div class="gph">${T.icBox(p.i, p.c)}<div><h2 style="margin:0">${p.t}</h2><p class="small muted" style="margin:4px 0 0">${p.who} · ${p.fmt}</p></div><span class="tag c c-orange">التسجيل يُفتح عند تحديد الموعد</span></div>
    <h3>الأهداف</h3><ul class="dsm">${p.goals.map(g => `<li>${g}</li>`).join('')}</ul>
    <h3>خطة اللقاءات</h3><div class="table-wrap"><table class="tbl gtbl"><tr><th>اللقاء</th><th>الموضوع</th><th>المحتوى</th><th>النشاط</th><th>المهمة المنزلية</th></tr>${p.s.map(r => `<tr><td class="c"><b>${r[0]}</b></td><td><b>${r[1]}</b></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</table></div>
    <div class="row" style="margin-top:12px"><button class="btn o" type="button" data-gjoin="${p.k}">${ic('chat')} سجّل اهتمامك</button><button class="btn ghost" type="button" data-gprint="${p.k}">${ic('print')} طباعة البروتوكول</button></div></div>`).join('')}
  <p class="small muted">البرامج مبنية على مبادئ العلاج المعرفي السلوكي الجماعي ومهارات الدراسة المدعومة بالبحث (الاسترجاع النشط والتكرار المتباعد: Dunlosky et al., 2013). ${esc(B.person)} — ${esc(B.title)}</p>
</div></section>`;
after.groups = () => {
  $$('[data-gjoin]').forEach(b => b.onclick = () => { const p = PROTO.find(x => x.k === b.dataset.gjoin); T.hook('bookings', { type: 'group-interest', program: p.t }); T.contact(`مرحباً، أرغب في التسجيل في: ${p.t}.\n\nالاسم: \nالصفة (طالب / وليّ): \nالمستوى الدراسي: \nالولاية: \n\nأرجو إعلامي عند فتح التسجيل وتحديد الموعد.`, 'التسجيل في ' + p.t); });
  $$('[data-gprint]').forEach(b => b.onclick = () => { const p = PROTO.find(x => x.k === b.dataset.gprint); T.printDoc(p.t, T.sheetHead(p.t, p.fmt) + `<p><b>الفئة:</b> ${p.who}</p><h2>الأهداف</h2><ul>${p.goals.map(g => `<li>${g}</li>`).join('')}</ul><h2>خطة اللقاءات</h2><table><tr><th>#</th><th>الموضوع</th><th>المحتوى</th><th>النشاط</th><th>المهمة</th></tr>${p.s.map(r => `<tr><td class="c">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</table>`, 'group-' + p.k); });
};
const ps = V.services; V.services = () => ps().replace('<a class="card rv recsv" href="#recovery">', `<a class="card rv recsv grpsv" href="#groups">${T.icBox('layers', 'blue')}<div><h3 style="margin:0">الجلسات الجماعية</h3><p class="small muted" style="margin:4px 0 0">برنامج طلبة BAC / BEM، برنامج الأولياء، ومجموعات في الطبيعة مع PSY SORTIE.</p></div></a><a class="card rv recsv" href="#recovery">`);

/* ---------- games: age filter at entry ---------- */
const AG = [['child', 'أطفال', 'heart'], ['teen', 'مراهقون', 'bulb'], ['adult', 'بالغون', 'pulse']];
const FIT = { gquiz: ['teen', 'adult'], gdist: ['teen', 'adult'], gmem: ['child', 'teen', 'adult'] };
const pg = V.games; V.games = () => { const a = T.store.get('age'); return pg().replace('<div class="card" id="xpbox"></div>', `<div class="card gage"><b>${ic('compass')} لمن هذه الألعاب؟</b><div class="agesel">${AG.map(x => `<button type="button" data-gage="${x[0]}" class="${a === x[0] ? 'on' : ''}">${ic(x[2])} ${x[1]}</button>`).join('')}</div>${a ? `<p class="small muted" style="margin:0">نعرض لك ما يناسب فئة «${AG.find(x => x[0] === a)[1]}». ألعاب الوظائف التنفيذية مضبوطة على نفس الفئة في <a href="#waiting">قاعة الانتظار</a>.</p>` : '<p class="small muted" style="margin:0">اختر الفئة العمرية لنوجّهك إلى التمارين المناسبة.</p>'}</div><div class="card" id="xpbox"></div>`); };
const pa = after.games; after.games = () => {
  pa && pa(); const a = T.store.get('age');
  $$('[data-gage]').forEach(b => b.onclick = () => { T.store.set('age', b.dataset.gage); T.sfx && T.sfx('pop'); T.route(); });
  if (a) $$('[data-game]').forEach(b => { const ok = (FIT[b.dataset.game] || ['child', 'teen', 'adult']).includes(a); const card = b.closest('.card') || b; card.style.display = ok ? '' : 'none'; });
  if (a && !$('.efpromo')) { const g = $('[data-game]'); const grid = g && g.closest('.grid'); if (grid) grid.insertAdjacentHTML('beforeend', `<a class="card efpromo c-blue" href="#waiting" style="border-top:4px solid var(--c)">${T.icBox('bulb', 'blue')}<h3>ألعاب الوظائف التنفيذية</h3><p class="small muted">ستروب، انطلق/توقّف، الذاكرة العاملة، المرونة، والانتباه، بسرعة تناسب العمر.</p></a>`); }
};
})();
