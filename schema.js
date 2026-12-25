/* Schema Therapy: theory, wounds↔schemas map, interactive pre/post worksheet with A4 print, technique library with evidence levels */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const REF = {
  young: 'Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema therapy: A practitioner’s guide. Guilford Press.',
  lockwood: 'Lockwood, G., & Perris, P. (2012). A new look at core emotional needs. In M. van Vreeswijk, J. Broersen, & M. Nadort (Eds.), The Wiley-Blackwell handbook of schema therapy (pp. 41–66). Wiley-Blackwell.',
  giesen: 'Giesen-Bloo, J., van Dyck, R., Spinhoven, P., et al. (2006). Outpatient psychotherapy for borderline personality disorder: Randomized trial of schema-focused therapy vs transference-focused psychotherapy. Archives of General Psychiatry, 63(6), 649–658.',
  arntz: 'Arntz, A., Jacob, G. A., Lee, C. W., et al. (2022). Effectiveness of predominantly group schema therapy and combined individual and group schema therapy for borderline personality disorder: A randomized clinical trial. JAMA Psychiatry, 79(4), 287–299.',
  bamelis: 'Bamelis, L. L. M., Evers, S. M. A. A., Spinhoven, P., & Arntz, A. (2014). Results of a multicenter randomized controlled trial of the clinical effectiveness of schema therapy for personality disorders. American Journal of Psychiatry, 171(3), 305–322.',
  morina: 'Morina, N., Lancee, J., & Arntz, A. (2017). Imagery rescripting as a clinical intervention for aversive memories: A meta-analysis. Journal of Behavior Therapy and Experimental Psychiatry, 55, 6–15.',
  bach: 'Bach, B., Lockwood, G., & Young, J. E. (2018). A new look at the schema therapy model: Organization and role of early maladaptive schemas. Cognitive Behaviour Therapy, 47(4), 328–349.',
  bourbeau: 'Bourbeau, L. (2000). Les 5 blessures qui empêchent d’être soi-même. Éditions E.T.C.'
};
const NEEDS = [['الارتباط الآمن', 'الأمان، الاستقرار، الرعاية، والقبول', 'heart', 'blue'], ['الاستقلالية والكفاءة', 'الإحساس بالهوية والقدرة', 'compass', 'green'], ['حرية التعبير', 'التعبير عن الحاجات والمشاعر بأمان', 'chat', 'orange'], ['التلقائية واللعب', 'المرح والعفوية', 'bulb', 'purple'], ['الحدود الواقعية', 'ضبط الذات والإحساس بالآخر', 'shield', 'blue']];
const DOMAINS = [
  ['الانفصال والرفض', ['الهجر / عدم الاستقرار', 'عدم الثقة / الإساءة', 'الحرمان العاطفي', 'العيب / الخجل', 'العزلة الاجتماعية']],
  ['ضعف الاستقلالية والأداء', ['الاعتمادية / العجز', 'القابلية للأذى أو المرض', 'التشابك / الذات غير النامية', 'الفشل']],
  ['ضعف الحدود', ['الاستحقاق / العظمة', 'نقص ضبط الذات']],
  ['التوجّه نحو الآخرين', ['الخضوع', 'التضحية بالذات', 'البحث عن الاستحسان']],
  ['اليقظة المفرطة والكبت', ['السلبية / التشاؤم', 'الكبت الانفعالي', 'المعايير الصارمة', 'العقابية']]
];
const MAP = [
  { k: 'rej', w: 'الرفض', mask: 'الهارب', c: 'purple', sch: ['العيب / الخجل', 'العزلة الاجتماعية', 'الحرمان العاطفي'], cope: 'التجنّب (الحامي المنفصل)', th: ['«لا مكان لي هنا»', '«إذا عرفوني على حقيقتي سيرفضونني»'] },
  { k: 'aba', w: 'الهجر', mask: 'المتعلّق', c: 'green', sch: ['الهجر / عدم الاستقرار', 'الاعتمادية / العجز', 'الحرمان العاطفي'], cope: 'الاستسلام (التعلّق والإرضاء)', th: ['«سيتركونني في النهاية»', '«لا أستطيع وحدي»'] },
  { k: 'hum', w: 'الإذلال', mask: 'المضحّي', c: 'orange', sch: ['العيب / الخجل', 'الخضوع', 'التضحية بالذات'], cope: 'الاستسلام (الخضوع المذعن)', th: ['«حاجاتي ليست مهمة»', '«أستحق اللوم»'] },
  { k: 'bet', w: 'الخيانة', mask: 'المسيطر', c: 'blue', sch: ['عدم الثقة / الإساءة', 'الاستحقاق / العظمة', 'الكبت الانفعالي'], cope: 'التعويض المفرط (السيطرة)', th: ['«سيستغلّونني إن لم أسيطر»', '«لا أثق إلا بنفسي»'] },
  { k: 'inj', w: 'الظلم', mask: 'الصارم', c: 'orange', sch: ['المعايير الصارمة', 'الكبت الانفعالي', 'العقابية'], cope: 'التعويض المفرط (الكمال)', th: ['«يجب أن أكون كاملاً»', '«الخطأ لا يُغتفر»'] }
];
const MODES = [
  ['أنماط الطفل', 'blue', ['الطفل الضعيف (حزين، خائف، وحيد)', 'الطفل الغاضب', 'الطفل الاندفاعي / غير المنضبط', 'الطفل السعيد']],
  ['أنماط التكيّف غير المفيد', 'orange', ['المستسلم المذعن', 'الحامي المنفصل (التبلّد والتجنّب)', 'المعوِّض المفرط (السيطرة، التعالي)']],
  ['أنماط الوالد الداخلي المختلّ', 'purple', ['الوالد العقابي', 'الوالد المتطلّب']],
  ['النمط الصحي', 'green', ['الراشد السليم: يرعى الطفل، يضع الحدود، ويختار بحكمة']]
];
const TECH = [
  ['cog', 'معرفية', 'blue', [
    ['مراجعة الأدلة على المخطط', 'نفحص الأدلة مع المخطط وضدّه عبر حياة المسترشد.', 'm'],
    ['حوار المخطط والجانب الصحي', 'كتابة حوار بين صوت المخطط وصوت الراشد السليم.', 'm'],
    ['بطاقات المخطط (Flashcards)', 'بطاقة تذكّر بالمخطط ومصدره والردّ الصحي عليه.', 'l'],
    ['تحليل مزايا وعيوب أسلوب التكيّف', 'ماذا يحميني التجنّب أو السيطرة منه؟ وكم يكلّفني؟', 'l']]],
  ['exp', 'عاطفية / تجريبية', 'purple', [
    ['إعادة كتابة الصور الذهنية (Imagery Rescripting)', 'نعود في الخيال إلى ذكرى مؤلمة ويدخل الراشد السليم أو المعالج لتلبية حاجة الطفل.', 's'],
    ['الحوار التخيّلي / عمل الكراسي', 'حوار بين الأنماط (الوالد العقابي، الطفل الضعيف، الراشد السليم) على كراسٍ مختلفة.', 'm'],
    ['إعادة الأبوّة المحدودة', 'علاقة علاجية دافئة تلبّي جزئياً، وضمن حدود مهنية، حاجات لم تُلبَّ في الطفولة.', 'm'],
    ['رسائل غير مُرسلة', 'رسالة إلى شخص مؤذٍ في الماضي للتعبير عن الغضب والحاجة، دون إرسالها.', 'l']]],
  ['beh', 'سلوكية', 'green', [
    ['كسر الأنماط السلوكية', 'تحديد سلوك يغذّي المخطط واستبداله بسلوك صحي تدريجياً.', 'm'],
    ['لعب الأدوار والتدرّب', 'التدرّب في الجلسة على التعبير عن الحاجات ووضع الحدود.', 'm'],
    ['الواجبات المتدرّجة', 'تجارب صغيرة بين الجلسات تعاكس المخطط، مع تسجيل النتائج.', 'm']]]
];
const LV = { s: ['دعم قوي', 'green'], m: ['دعم متوسط', 'orange'], l: ['دعم محدود', 'purple'] };
const allSchemas = DOMAINS.flatMap(d => d[1]);
T.SCHEMA = { MAP, MODES, allSchemas };

V.schema = () => T.head('العلاج بالمخططات (Schema Therapy)', '<a href="#cbt">المدارس العلاجية</a> / العلاج بالمخططات', 'من حاجات الطفولة غير الملبّاة إلى المخططات العميقة وأنماطها، وكيف نعيد بناءها. مرتبط مباشرة بمحور جروح الطفولة الخمسة.') + `
<section class="band" style="padding-top:18px"><div class="wrap">
  <nav class="cbtnav scroll" aria-label="أقسام الصفحة">${[['s1', 'الأساس النظري'], ['s2', 'الجروح والمخططات'], ['s3', 'الأنماط'], ['s4', 'أداة العمل'], ['s5', 'التقنيات'], ['s6', 'الفعالية والمراجع']].map(x => `<a href="#schema" data-sec="${x[0]}">${x[1]}</a>`).join('')}</nav>

  <div id="s1" class="csec"><span class="kicker">1. الأساس النظري</span><h2>حين لا تُلبّى حاجات الطفولة، تتكوّن «مخططات»</h2>
    <p>طوّر جيفري يونغ العلاج بالمخططات لمساعدة من لم يستفيدوا بما يكفي من العلاج المعرفي السلوكي، خاصة في الصعوبات المزمنة واضطرابات الشخصية. يجمع بين المقاربة المعرفية السلوكية ونظرية التعلّق والعمل الانفعالي التجريبي.</p>
    <div class="snneeds">${NEEDS.map((n, i) => `<div class="c-${n[3]}" style="--n:${i}">${ic(n[2])}<b>${n[0]}</b><small>${n[1]}</small></div>`).join('')}</div>
    <div class="sflow">${[['حاجة عاطفية لم تُلبَّ', 'heart'], ['مخطط مبكر غير تكيّفي', 'layers'], ['أسلوب تكيّف', 'shield'], ['نمط مُفعَّل اليوم', 'pulse']].map((x, i) => `<div style="--n:${i}">${ic(x[1])}<span>${x[0]}</span></div>`).join(`<i>${ic('arrow')}</i>`)}</div>
    <div class="grid two"><div class="card"><h3>المخطط المبكر غير التكيّفي</h3><p class="small">نمط واسع وعميق من الذكريات والمشاعر والأفكار والأحاسيس الجسدية عن الذات والعلاقات، يتكوّن في الطفولة أو المراهقة، ويتكرّر عبر الحياة بشكل مؤلم. حدّد يونغ 18 مخططاً في خمسة مجالات.</p>
      <div class="sdom">${DOMAINS.map(d => `<details><summary>${d[0]} <span>${d[1].length}</span></summary><ul>${d[1].map(s => `<li>${s}</li>`).join('')}</ul></details>`).join('')}</div></div>
      <div class="card"><h3>أساليب التكيّف الثلاثة</h3>${[['الاستسلام', 'نعيش كأن المخطط حقيقة ونكرّره: نختار مثلاً شركاء يرفضوننا.', 'blue'], ['التجنّب', 'نبتعد عن كل ما يوقظ المخطط: مشاعر، علاقات، مواقف.', 'orange'], ['التعويض المفرط', 'نفعل العكس بقوة: سيطرة، كمال، تعالٍ، لنثبت أن المخطط خاطئ.', 'purple']].map(x => `<div class="scope c-${x[2]}"><b>${x[0]}</b><p class="small">${x[1]}</p></div>`).join('')}</div></div></div>

  <div id="s2" class="csec"><span class="kicker">2. خريطة الجروح والمخططات</span><h2>الجروح الخمسة بلغة المخططات</h2>
    <p class="small muted">الجروح الخمسة (بوربو) لغة وصفية مفيدة للفهم الذاتي. الربط أدناه تقريب إكلينيكي يساعد على الانتقال إلى نموذج علمي مدروس، وليس تكافؤاً مثبتاً تجريبياً.</p>
    <div class="smap">${MAP.map((m, i) => `<div class="smc c-${m.c}" style="--n:${i}"><div class="smh"><b>جرح ${m.w}</b><span>قناع ${m.mask}</span></div><div class="small"><b>المخططات القريبة:</b></div><div class="tags">${m.sch.map(s => `<span class="tag c c-${m.c}">${s}</span>`).join('')}</div><p class="small"><b>أسلوب التكيّف الغالب:</b> ${m.cope}</p><p class="small"><b>أفكار نمطية عميقة:</b> ${m.th.join(' · ')}</p><a class="small" href="#wound-${m.k}">صفحة جرح ${m.w} ←</a></div>`).join('')}</div></div>

  <div id="s3" class="csec"><span class="kicker">3. أنماط المخطط (Schema Modes)</span><h2>من «يتكلّم» فيك الآن؟</h2>
    <p>النمط هو الحالة الانفعالية والسلوكية النشطة في لحظة ما. الهدف تقوية «الراشد السليم» الذي يرعى الطفل الضعيف ويضع حدوداً للوالد العقابي.</p>
    <div class="smodes">${MODES.map((m, i) => `<div class="card c-${m[1]}" style="border-top:4px solid var(--c)"><h3>${m[0]}</h3><ul class="small">${m[2].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>

  <div id="s4" class="csec"><span class="kicker">4. أداة العمل على المخطط</span><h2>من الموقف إلى ردّ الراشد السليم: قياس قبلي وبعدي</h2>
    <form id="swf" class="card swf" novalidate>
      <label>1. الموقف<textarea id="sw1" rows="2" maxlength="400" placeholder="ماذا حدث؟ أين؟ مع من؟"></textarea></label>
      <div class="grid two"><label>2. الجرح المُفعَّل<select id="sw2"><option value="">اختر…</option>${MAP.map(m => `<option value="${m.k}">${m.w}</option>`).join('')}</select></label>
      <label>المخطط المُفعَّل<select id="sw3"><option value="">اختر…</option>${allSchemas.map(s => `<option>${s}</option>`).join('')}</select></label></div>
      <label>الفكرة التلقائية / صوت المخطط<input id="sw4" maxlength="200" placeholder="مثال: سيتركونني في النهاية"></label>
      <div class="grid two"><label>الانفعال<input id="sw5" maxlength="60" placeholder="خوف، حزن، غضب، خجل…"></label><label>3. شدّة الانفعال قبل: <b id="swpv">70</b>/100<input id="swpre" type="range" min="0" max="100" step="5" value="70"></label></div>
      <label>4. التفنيد: ما الذي يؤكّد هذه الفكرة؟ وما الذي ينفيها؟<textarea id="sw6" rows="2" maxlength="500"></textarea></label>
      <label>إعادة البناء: ماذا يقول الراشد السليم للطفل الذي فيك؟<textarea id="sw7" rows="2" maxlength="500" placeholder="بلطف وحزم، كما تقول لشخص تحبّه"></textarea></label>
      <label>سلوك صحي صغير سأقوم به بدل أسلوب التكيّف المعتاد<input id="sw8" maxlength="200"></label>
      <label>5. شدّة الانفعال بعد: <b id="swqv">40</b>/100<input id="swpost" type="range" min="0" max="100" step="5" value="40"></label>
      <div class="swmeter"><div><span>قبل</span><i id="swbp" style="--w:70%"></i></div><div><span>بعد</span><i id="swbq" style="--w:40%"></i></div><b id="swd">−30 نقطة</b></div>
      <div class="row"><button class="btn p" type="button" id="swsave">${ic('check')} احفظ</button><button class="btn o" type="button" id="swprint">${ic('print')} طباعة A4</button><button class="btn ghost sm" type="button" id="swclr">ورقة جديدة</button></div>
      <p class="small muted" style="margin:0">تُحفظ أوراقك على جهازك. الأداة تدريب ومساعدة بين الجلسات، والعمل العميق على المخططات يتمّ مع مختص.</p>
    </form><div id="swhist"></div></div>

  <div id="s5" class="csec"><span class="kicker">5. مكتبة التقنيات</span><h2>ثلاث عائلات من التقنيات</h2>
    <div class="evlegend small">${Object.values(LV).map(l => `<span class="evi c-${l[1]}"><b>${l[0]}</b></span>`).join('')}</div>
    ${TECH.map(g => `<h3 class="c-${g[2]}" style="color:var(--c)">${g[1]}</h3><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">${g[3].map(t => `<div class="card c-${g[2]}" style="border-top:4px solid var(--c)"><h3 style="margin:0 0 6px;font-size:17px">${t[0]}</h3><p class="small">${t[1]}</p><span class="evi c-${LV[t[2]][1]}"><b>${LV[t[2]][0]}</b></span></div>`).join('')}</div>`).join('')}
    <p class="small muted">مستوى الدعم تقدير عام: إعادة كتابة الصور الذهنية مدعومة بتحليل بعدي (Morina et al., 2017)، وبقية التقنيات مدعومة أساساً كجزء من البروتوكول الكامل.</p></div>

  <div id="s6" class="csec"><span class="kicker">6. الفعالية والمراجع</span><h2>ماذا يقول البحث؟</h2>
    <ul class="dsm"><li>اضطراب الشخصية الحدّية: فعالية مثبتة في تجارب عشوائية، فردياً وجماعياً (Giesen-Bloo et al., 2006؛ Arntz et al., 2022).</li><li>اضطرابات الشخصية من الفئة C وغيرها: أفضل من العلاج المعتاد (Bamelis et al., 2014).</li><li>الاكتئاب المزمن والصعوبات المزمنة: نتائج واعدة تحتاج مزيداً من الدراسات.</li></ul>
    <div class="practitioner card"><b>${esc(B.person)}</b> — ${esc(B.title)}<p class="small" style="margin:6px 0">ندمج مفاهيم المخططات ضمن مرافقة جروح الطفولة والعلاج المعرفي السلوكي. الجلسات متاحة أونلاين حالياً.</p><div class="row"><a class="btn o sm" href="#services">${ic('chat')} احجز جلسة</a><a class="btn ghost sm" href="#wounds">منصة جروح الطفولة</a></div></div>
    ${Object.values(REF).map(r => `<p class="cite">${esc(r)}</p>`).join('')}</div>
</div></section>`;

after.schema = () => {
  const pre = $('#swpre'), post = $('#swpost');
  const paint = () => { const a = +pre.value, b = +post.value, d = b - a; $('#swpv').textContent = a; $('#swqv').textContent = b; $('#swbp').style.setProperty('--w', a + '%'); $('#swbq').style.setProperty('--w', b + '%'); $('#swd').textContent = (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) + ' نقطة'; $('#swd').style.color = d < 0 ? HEX.green : d > 0 ? HEX.orange : ''; };
  pre.oninput = post.oninput = paint; paint();
  $('#sw2').onchange = e => { const m = MAP.find(x => x.k === e.target.value); if (m && !$('#sw3').value) $('#sw3').value = m.sch[0]; };
  const read = () => ({ sit: $('#sw1').value.trim(), wound: (MAP.find(m => m.k === $('#sw2').value) || {}).w || '', schema: $('#sw3').value, thought: $('#sw4').value.trim(), emo: $('#sw5').value.trim(), pre: +pre.value, dispute: $('#sw6').value.trim(), healthy: $('#sw7').value.trim(), act: $('#sw8').value.trim(), post: +post.value, at: new Date().toISOString() });
  const hist = () => { const H = T.store.get('schema_ws') || []; $('#swhist').innerHTML = H.length ? `<h3>أوراقي السابقة</h3><div class="table-wrap"><table class="tbl"><tr><th>التاريخ</th><th>الجرح / المخطط</th><th>قبل</th><th>بعد</th></tr>${H.slice(-8).reverse().map(h => `<tr><td>${new Date(h.at).toLocaleDateString('ar-DZ')}</td><td>${esc(h.wound)} · ${esc(h.schema)}</td><td>${h.pre}</td><td>${h.post}</td></tr>`).join('')}</table></div>` : ''; };
  $('#swsave').onclick = () => { const r = read(); if (!r.sit) return T.toast('اكتب الموقف أولاً'); const H = T.store.get('schema_ws') || []; H.push(r); T.store.set('schema_ws', H.slice(-40)); T.hook('exercises', { kind: 'schema-worksheet', wound: r.wound, schema: r.schema, pre: r.pre, post: r.post }); T.toast('حُفظت الورقة ✓'); T.sfx && T.sfx('chime'); hist(); };
  $('#swclr').onclick = () => { $('#swf').reset(); paint(); };
  $('#swprint').onclick = () => { const r = read(); const row = (k, v) => `<tr><th style="width:32%">${k}</th><td>${esc(v) || '<div class="ln"></div>'}</td></tr>`;
    T.printDoc('ورقة العمل على المخطط', T.sheetHead('ورقة العمل على المخطط (Schema Therapy)', 'قياس قبلي وبعدي لشدّة الانفعال 0–100') + `<table>${row('الموقف', r.sit)}${row('الجرح المُفعَّل', r.wound)}${row('المخطط المُفعَّل', r.schema)}${row('الفكرة / صوت المخطط', r.thought)}${row('الانفعال', r.emo)}${row('الشدّة قبل (0–100)', r.sit ? String(r.pre) : '')}${row('التفنيد: أدلة مع / ضد', r.dispute)}${row('ردّ الراشد السليم', r.healthy)}${row('السلوك الصحي البديل', r.act)}${row('الشدّة بعد (0–100)', r.sit ? String(r.post) : '')}</table><p class="cite">${esc(REF.young)}</p>`, 'schema-worksheet'); };
  hist();
};

/* links: CBT/ACT pages, wounds hub */
const pw = V.wounds; if (pw) V.wounds = () => pw().replace('<section class="band sky">', `<section class="band"><div class="wrap"><a class="card rv scall" href="#schema">${T.icBox('layers', 'purple')}<div><h3 style="margin:0">العلاج بالمخططات: الأساس العلمي للجروح الخمسة</h3><p class="small muted" style="margin:4px 0 0">المخططات المبكرة، أساليب التكيّف، الأنماط، وأداة عمل بقياس قبلي وبعدي.</p></div></a></div></section><section class="band sky">`);
})();
