/* Tabti Psy Wellness — «العلاج الجدلي السلوكي DBT» : صفحة معمّقة (#dbt)
   النظرية، البنية، الوحدات الأربع ومهاراتها، مُرشد المهارات، مُنظّم التنفّس، التمارين القابلة للحفظ، الأدلة والمراجع. */
(function () {
  'use strict';
  const T = window.TW, X = window.TW_EX;
  if (!T) return;
  const { $, $$, esc, ic, V, after, head, icBox } = T;

  const MODS = [
    { k: 'mind', t: 'اليقظة الذهنية', s: 'Core Mindfulness', c: 'green', i: 'leaf', d: 'أساس كل المهارات: أن أكون حاضراً هنا والآن، دون أحكام، وأن أصل إلى «العقل الحكيم».',
      skills: [
        ['العقل الحكيم', 'Wise Mind', 'التقاء العقل العاطفي والعقل المنطقي: معرفة داخلية هادئة تحترم المشاعر والوقائع معاً.', 'dbt-wisemind'],
        ['مهارات «ماذا»', 'Observe · Describe · Participate', 'لاحظ (دون كلمات)، صِف (ضع كلمات للوقائع فقط)، شارك (انغمس كلياً في النشاط).', ''],
        ['مهارات «كيف»', 'Non-judgmentally · One-mindfully · Effectively', 'بلا أحكام، شيء واحد في كل مرة، وافعل ما ينجح فعلاً لا ما «يجب» أن يكون.', ''],
        ['الطريق الوسط', 'Walking the Middle Path', 'للمراهقين والعائلات: الجدلية، المصادقة، وتغيير السلوك بالتعزيز بدل العقاب.', '']
      ] },
    { k: 'dt', t: 'تحمّل الضيق', s: 'Distress Tolerance', c: 'orange', i: 'wind', d: 'النجاة من الأزمة دون أن نزيدها سوءاً، وقبول الواقع حين لا يمكن تغييره الآن.',
      skills: [
        ['STOP', 'Stop · Take a step back · Observe · Proceed mindfully', 'توقّف، خذ خطوة للخلف، لاحظ، ثم تقدّم بوعي. أول ما نفعله عند الاندفاع.', 'dbt-tipp'],
        ['TIPP', 'Temperature · Intense exercise · Paced breathing · Paired muscle relaxation', 'تغيير سريع لكيمياء الجسد حين تكون الشدّة عالية جداً (مع احتياطات طبية).', 'dbt-tipp'],
        ['الإيجابيات والسلبيات', 'Pros & Cons', 'جدول رباعي: إيجابيات وسلبيات الاستسلام للاندفاع مقابل مقاومته.', ''],
        ['ACCEPTS', 'Activities · Contributing · Comparisons · Emotions · Pushing away · Thoughts · Sensations', 'تشتيت مؤقت ومقصود حتى تنخفض الشدّة، لا هروباً دائماً.', ''],
        ['تهدئة الذات بالحواس', 'Self-Soothe', 'البصر، السمع، الشم، الذوق، اللمس: أشياء لطيفة تهدّئ الجهاز العصبي.', ''],
        ['IMPROVE', 'Imagery · Meaning · Prayer · Relaxation · One thing · Vacation · Encouragement', 'تحسين اللحظة: صور ذهنية، معنى، دعاء أو تأمّل، استرخاء، تركيز، استراحة قصيرة، تشجيع ذاتي.', ''],
        ['القبول الجذري', 'Radical Acceptance · Turning the Mind · Willingness', 'التوقّف عن محاربة ما لا يمكن تغييره، والعودة إلى القبول كلما ابتعدنا عنه.', 'dbt-radical']
      ] },
    { k: 'er', t: 'تنظيم الانفعالات', s: 'Emotion Regulation', c: 'blue', i: 'pulse', d: 'فهم المشاعر وتسميتها، تغيير ما يمكن تغييره منها، وتقليل الهشاشة الانفعالية.',
      skills: [
        ['نموذج العاطفة', 'Model of Emotions', 'حدث ← تفسير ← إحساس جسدي ← اندفاع ← تعبير ← آثار لاحقة. كل حلقة فرصة للتدخّل.', ''],
        ['فحص الوقائع', 'Check the Facts', 'هل العاطفة وشدّتها تناسبان الوقائع، أم تفسيراتي؟', 'dbt-checkfacts'],
        ['الفعل المعاكس', 'Opposite Action', 'حين لا تناسب العاطفة الوقائع: افعل عكس اندفاعها بالكامل.', 'dbt-opposite'],
        ['حلّ المشكلات', 'Problem Solving', 'حين تناسب العاطفة الوقائع: غيّر الموقف نفسه خطوة بخطوة.', ''],
        ['ABC PLEASE', 'Accumulate · Build mastery · Cope ahead · PLEASE', 'تراكم الإيجابي، الإتقان، التحضير المسبق، والعناية بالجسد (نوم، أكل، حركة…).', 'dbt-please']
      ] },
    { k: 'ie', t: 'الفعالية بين الأشخاص', s: 'Interpersonal Effectiveness', c: 'purple', i: 'chat', d: 'أن أطلب وأرفض بفعالية، مع الحفاظ على العلاقة واحترام ذاتي.',
      skills: [
        ['DEAR MAN', 'Describe · Express · Assert · Reinforce · Mindful · Appear confident · Negotiate', 'تحقيق الهدف: طلب أو رفض واضح وفعّال.', 'dbt-dearman'],
        ['GIVE', 'Gentle · Interested · Validate · Easy manner', 'الحفاظ على العلاقة أثناء الطلب.', 'dbt-give-fast'],
        ['FAST', 'Fair · no Apologies · Stick to values · Truthful', 'الحفاظ على احترام الذات.', 'dbt-give-fast'],
        ['المصادقة', 'Validation', 'الاعتراف بأن مشاعر الآخر (وأنا) مفهومة في سياقها، دون الموافقة بالضرورة.', '']
      ] }
  ];

  const FINDER = [
    ['crisis', 'الشدّة عالية جداً الآن (8–10) وأخاف أن أفعل شيئاً أندم عليه', ['dbt-tipp'], 'ابدأ بـ STOP ثم TIPP. حين تنخفض الشدّة، انتقل إلى ACCEPTS أو تهدئة الذات. إن كان هناك خطر، اتصل بأقرب أخصائي نفسي حولك.'],
    ['fit', 'عاطفة قوية ولا أعرف إن كانت «مبرّرة»', ['dbt-checkfacts', 'dbt-opposite'], 'افحص الوقائع. إن لم تناسب العاطفة الوقائع: الفعل المعاكس. إن ناسبتها: حلّ المشكلة.'],
    ['decide', 'عليّ اتخاذ قرار وأنا مشتّت بين ما أشعر به وما أعرفه', ['dbt-wisemind'], 'تمرين العقل الحكيم: اسمع الصوتين ثم اسأل ما يعرفه عقلك الحكيم.'],
    ['accept', 'شيء حدث ولا يمكنني تغييره، وأظل أحاربه', ['dbt-radical'], 'القبول الجذري واستدارة العقل، مع وضعية الاستعداد.'],
    ['ask', 'أحتاج أن أطلب شيئاً أو أرفض دون أن أخسر العلاقة', ['dbt-dearman', 'dbt-give-fast'], 'حضّر DEAR MAN للهدف، وGIVE للعلاقة، وFAST لاحترام ذاتك.'],
    ['fragile', 'أنفعل بسرعة هذه الأيام (تعب، قلة نوم، ضغوط)', ['dbt-please', 'dbt-diary'], 'ABC PLEASE لتقليل الهشاشة، وبطاقة اليوميات لرصد الأنماط.'],
    ['pattern', 'سلوك يتكرّر وأريد أن أفهم كيف يحدث', ['dbt-chain', 'dbt-diary'], 'تحليل السلسلة السلوكية لإيجاد نقاط التدخّل.']
  ];

  const exCard = k => { const e = X && X.byKey(k); return e ? `<a class="card rv c-orange" href="#ex-${e.key}">${icBox('doc', 'orange')}<h3>${esc(e.title)}</h3><p class="small muted">${e.steps.length} خطوات · ${e.min} د · يُحفظ ويُرسل للأخصائي</p></a>` : ''; };

  V.dbt = () => head('العلاج الجدلي السلوكي (DBT)', '<a href="#exercises">التمارين</a> / DBT', 'علاج طوّرته مارشا لينهان يجمع بين التغيير (تقنيات العلاج المعرفي السلوكي) والقبول (اليقظة الذهنية)، لمساعدة من يعيشون مشاعر شديدة ومتقلّبة على بناء «حياة تستحق أن تُعاش».') +
  `<section class="band"><div class="wrap">
    <nav class="row scroll" aria-label="محتويات الصفحة" style="gap:8px;flex-wrap:wrap;margin-bottom:18px">${[['d-what', 'ما هو DBT'], ['d-theory', 'النظرية'], ['d-struct', 'بنية العلاج'], ['d-skills', 'المهارات'], ['d-finder', 'أيّ مهارة الآن؟'], ['d-breath', 'منظّم التنفّس'], ['d-ex', 'التمارين'], ['d-evidence', 'الأدلة'], ['d-refs', 'المراجع']].map(x => `<a class="tag" href="#dbt" data-jump="${x[0]}">${x[1]}</a>`).join('')}</nav>

    <div class="grid" id="d-what">
      <div class="card">${icBox('pulse', 'orange')}<h3>لمن؟</h3><p>صُمّم أصلاً لاضطراب الشخصية الحدّية والسلوك الانتحاري وإيذاء النفس المتكرّر، ثم امتدّ إلى صعوبات تنظيم الانفعال عموماً: الاندفاعية، نوبات الغضب، اضطرابات الأكل، الإدمان، والصدمة (DBT-PE)، والمراهقين (DBT-A).</p></div>
      <div class="card">${icBox('layers', 'blue')}<h3>«الجدلي» يعني…</h3><p>أن نحمل حقيقتين متعاكستين في الوقت نفسه: «أنا أتقبّل نفسي كما أنا» <b>و</b>«أحتاج أن أتغيّر». الجدلية تبحث عن التوليف بدل «إمّا… أو…».</p></div>
      <div class="card">${icBox('heart', 'green')}<h3>الهدف</h3><p>ليس فقط إيقاف السلوكيات المؤذية، بل بناء حياة ذات معنى وقيم، يصبح فيها السلوك المؤذي غير ضروري.</p></div>
    </div>

    <h2 id="d-theory" style="margin-top:34px">النظرية البيولوجية-الاجتماعية</h2>
    <div class="grid">
      <div class="card"><h3>الهشاشة البيولوجية</h3><p>حساسية انفعالية عالية (نستجيب بسرعة)، شدّة قوية في الاستجابة، وبطء في العودة إلى الهدوء.</p></div>
      <div class="card"><h3>البيئة غير المُصادِقة</h3><p>بيئة تتجاهل المشاعر أو تعاقبها أو تبسّطها («أنت تبالغ»)، فلا يتعلّم الطفل تسمية مشاعره ولا الثقة بها ولا تنظيمها.</p></div>
      <div class="card"><h3>التفاعل بينهما</h3><p>مع الوقت يتشكّل نمط من التقلّب الانفعالي والتصرّفات الاندفاعية كمحاولات للنجاة، لا كعيب في الشخصية. لذلك يبدأ العلاج بالمصادقة ثم تعليم المهارات.</p></div>
    </div>

    <h2 id="d-struct" style="margin-top:34px">بنية العلاج الكامل</h2>
    <div class="grid">${[['user', 'العلاج الفردي', 'أسبوعي، يعتمد على بطاقة اليوميات وتحليل السلسلة.'], ['layers', 'مجموعة المهارات', 'حصص تعليمية للوحدات الأربع (عادة 6 أشهر للدورة).'], ['chat', 'التدريب الهاتفي', 'دعم قصير بين الجلسات لتطبيق المهارات في اللحظة.'], ['compass', 'فريق الاستشارة', 'المعالجون أنفسهم يتلقّون دعماً للحفاظ على جودة العلاج.']].map(x => `<div class="card">${icBox(x[0], 'blue')}<h3>${x[1]}</h3><p class="small">${x[2]}</p></div>`).join('')}</div>
    <div class="grid" style="margin-top:14px">
      <div class="card"><h3>مراحل العلاج</h3><ol style="margin:0;padding-inline-start:20px"><li><b>المرحلة 1:</b> من فقدان السيطرة إلى السيطرة السلوكية.</li><li><b>المرحلة 2:</b> من المعاناة الصامتة إلى التجربة الانفعالية الكاملة (معالجة الصدمة).</li><li><b>المرحلة 3:</b> حلّ مشكلات الحياة اليومية وبناء السعادة العادية.</li><li><b>المرحلة 4:</b> من الشعور بالنقص إلى الإحساس بالاكتمال والمعنى.</li></ol></div>
      <div class="card"><h3>ترتيب الأولويات في الجلسة</h3><ol style="margin:0;padding-inline-start:20px"><li>السلوكيات المهدّدة للحياة.</li><li>السلوكيات التي تعيق العلاج (الغياب، عدم إنجاز الواجبات…).</li><li>ما يؤثّر على جودة الحياة.</li><li>اكتساب المهارات.</li></ol></div>
    </div>

    <h2 id="d-skills" style="margin-top:34px">الوحدات الأربع ومهاراتها</h2>
    <div class="row" role="tablist" style="gap:8px;flex-wrap:wrap;margin-bottom:14px">${MODS.map((m, i) => `<button class="btn ${i ? 'ghost' : 'p'}" role="tab" aria-selected="${!i}" data-dmod="${m.k}">${esc(m.t)}</button>`).join('')}</div>
    <div id="dmodbox"></div>

    <h2 id="d-finder" style="margin-top:34px">أيّ مهارة أحتاج الآن؟</h2>
    <div class="card"><p class="muted" style="margin-top:0">اختر ما يشبه حالتك:</p><div class="grid" style="gap:8px">${FINDER.map(f => `<button class="card" data-find="${f[0]}" style="text-align:start;cursor:pointer;padding:12px 14px">${esc(f[1])}</button>`).join('')}</div><div id="findout" aria-live="polite" style="margin-top:14px"></div></div>

    <h2 id="d-breath" style="margin-top:34px">منظّم التنفّس (P في TIPP)</h2>
    <div class="card" style="text-align:center"><p class="muted">شهيق 4 ثوانٍ، زفير 6 ثوانٍ. الزفير الأطول يهدّئ الجهاز العصبي. دقيقتان كافيتان غالباً.</p>
      <div class="dbtb" id="dbtb" aria-hidden="true"><span></span></div><p id="dbtbt" style="font-weight:800;font-size:20px;min-height:1.4em" aria-live="polite"></p>
      <button class="btn p" id="dbtgo">${ic('wind')} ابدأ دقيقتين</button></div>

    <h2 id="d-ex" style="margin-top:34px">تمارين DBT القابلة للحفظ والإرسال</h2><p class="muted">املأها من حسابك؛ تُحفظ تلقائياً ويمكنك إرسالها إلى الأخصائي وتصديرها PDF.</p>
    <div class="grid">${X ? X.EX.filter(e => e.module === 'dbt').map(e => exCard(e.key)).join('') : ''}</div>

    <h2 id="d-evidence" style="margin-top:34px">ماذا تقول الأبحاث؟</h2>
    <div class="grid">
      <div class="card"><p>أظهرت تجارب عشوائية محكمة انخفاض السلوك الانتحاري وإيذاء النفس ومرّات الاستشفاء لدى البالغين المصابين باضطراب الشخصية الحدّية (Linehan 1991؛ 2006).</p></div>
      <div class="card"><p>لدى المراهقين ذوي السلوك الانتحاري وإيذاء النفس المتكرّر، أظهر DBT-A نتائج أفضل من الرعاية المعتادة (Mehlum 2014؛ McCauley 2018).</p></div>
      <div class="card"><p>مراجعة كوكرين (2020) تعتبر DBT من أكثر العلاجات النفسية دراسةً لاضطراب الشخصية الحدّية، مع تحسّن في شدّة الأعراض وإيذاء النفس، رغم أن جودة الأدلة متوسطة إلى منخفضة.</p></div>
    </div>
    <div class="card" style="margin-top:14px;border-color:#f3d9a4"><h3 style="margin-top:0">تنبيه مهني</h3><p style="margin:0">هذه الصفحة تعليمية وتمارينها أدوات مساعدة. DBT الكامل يقدّمه معالج مدرّب ضمن بنية علاجية. المهارات لا تُغني عن التقييم والمتابعة. في حالة أزمة أو خطر، اتصل بأقرب أخصائي نفسي حولك.</p></div>

    <h2 id="d-refs" style="margin-top:34px">المراجع العلمية</h2>
    <ul class="small">${['Linehan, M. M. (1993). Cognitive-Behavioral Treatment of Borderline Personality Disorder. Guilford Press.', 'Linehan, M. M. (2015). DBT Skills Training Manual (2nd ed.). Guilford Press.', 'Linehan, M. M., Armstrong, H. E., Suarez, A., Allmon, D., & Heard, H. L. (1991). Cognitive-behavioral treatment of chronically parasuicidal borderline patients. Archives of General Psychiatry, 48(12), 1060–1064.', 'Linehan, M. M., Comtois, K. A., Murray, A. M., et al. (2006). Two-year randomized controlled trial and follow-up of dialectical behavior therapy vs therapy by experts. Archives of General Psychiatry, 63(7), 757–766.', 'Mehlum, L., Tørmoen, A. J., Ramberg, M., et al. (2014). Dialectical behavior therapy for adolescents with repeated suicidal and self-harming behavior: a randomized trial. JAACAP, 53(10), 1082–1091.', 'McCauley, E., Berk, M. S., Asarnow, J. R., et al. (2018). Efficacy of dialectical behavior therapy for adolescents at high risk for suicide. JAMA Psychiatry, 75(8), 777–785.', 'Storebø, O. J., Stoffers-Winterling, J. M., Völlm, B. A., et al. (2020). Psychological therapies for people with borderline personality disorder. Cochrane Database of Systematic Reviews, 5, CD012955.', 'Rathus, J. H., & Miller, A. L. (2015). DBT Skills Manual for Adolescents. Guilford Press.'].map(r => `<li>${esc(r)}</li>`).join('')}</ul>
  </div></section>`;

  after.dbt = () => {
    const box = $('#dmodbox');
    const draw = k => {
      const m = MODS.find(x => x.k === k);
      box.innerHTML = `<div class="card" style="margin-bottom:12px">${icBox(m.i, m.c)}<h3>${esc(m.t)} <span class="muted small">${esc(m.s)}</span></h3><p style="margin:0">${esc(m.d)}</p></div><div class="grid">${m.skills.map(s => `<div class="card"><h3 style="margin-top:0">${esc(s[0])}</h3><p class="small muted" dir="ltr" style="text-align:right">${esc(s[1])}</p><p>${esc(s[2])}</p>${s[3] ? `<a class="btn ghost" href="#ex-${s[3]}" style="min-height:36px">${ic('doc')} التمرين</a>` : ''}</div>`).join('')}</div>`;
      $$('[data-dmod]').forEach(b => { const on = b.dataset.dmod === k; b.className = 'btn ' + (on ? 'p' : 'ghost'); b.setAttribute('aria-selected', on); });
    };
    $$('[data-dmod]').forEach(b => b.onclick = () => draw(b.dataset.dmod)); draw('mind');
    $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = document.getElementById(a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
    $$('[data-find]').forEach(b => b.onclick = () => { const f = FINDER.find(x => x[0] === b.dataset.find); $('#findout').innerHTML = `<div class="card" style="border-color:var(--orange)"><p style="margin-top:0"><b>${esc(f[3])}</b></p><div class="grid">${f[2].map(exCard).join('')}</div></div>`; });
    let iv = null; const go = $('#dbtgo'), ball = $('#dbtb'), txt = $('#dbtbt');
    go.onclick = () => {
      if (iv) { clearInterval(iv); iv = null; ball.className = 'dbtb'; txt.textContent = ''; go.textContent = 'ابدأ دقيقتين'; return; }
      let t = 0; go.textContent = 'إيقاف';
      const tick = () => { const c = t % 10; if (c === 0) { ball.className = 'dbtb in'; txt.textContent = 'شهيق…'; } if (c === 4) { ball.className = 'dbtb out'; txt.textContent = 'زفير بطيء…'; } t++; if (t > 120) { clearInterval(iv); iv = null; txt.textContent = 'أحسنت ✓ لاحظ جسدك الآن'; ball.className = 'dbtb'; go.textContent = 'ابدأ دقيقتين'; } };
      tick(); iv = setInterval(tick, 1000);
    };
    addEventListener('hashchange', () => { if (iv) { clearInterval(iv); iv = null; } }, { once: true });
  };
})();
