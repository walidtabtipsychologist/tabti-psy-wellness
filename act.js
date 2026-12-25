/* Tabti Psy Wellness — ACT hub: hexaflex, validated battery (AAQ-II, CFQ, VLQ), norms, results tables, reliable change */
{
const T = window.TW, S = T.S, B = T.B, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, HEX = T.HEX;
const L7 = ['لا ينطبق أبداً', 'نادراً جداً', 'نادراً', 'أحياناً', 'كثيراً', 'كثيراً جداً', 'ينطبق دائماً'];
const REF = {
  hayes: 'Hayes, S. C., Luoma, J. B., Bond, F. W., Masuda, A., & Lillis, J. (2006). Acceptance and commitment therapy: Model, processes and outcomes. Behaviour Research and Therapy, 44(1), 1–25.',
  atjak: 'A-Tjak, J. G. L., Davis, M. L., Morina, N., Powers, M. B., Smits, J. A. J., & Emmelkamp, P. M. G. (2015). A meta-analysis of the efficacy of acceptance and commitment therapy for clinically relevant mental and physical health problems. Psychotherapy and Psychosomatics, 84(1), 30–36.',
  bond: 'Bond, F. W., Hayes, S. C., Baer, R. A., Carpenter, K. M., Guenole, N., Orcutt, H. K., Waltz, T., & Zettle, R. D. (2011). Preliminary psychometric properties of the Acceptance and Action Questionnaire–II: A revised measure of psychological inflexibility and experiential avoidance. Behavior Therapy, 42(4), 676–688.',
  cfq: 'Gillanders, D. T., Bolderston, H., Bond, F. W., Dempster, M., Flaxman, P. E., Campbell, L., Kerr, S., Tansey, L., Noel, P., Ferenbach, C., Masley, S., Roach, L., Lloyd, J., May, L., Clarke, S., & Remington, B. (2014). The development and initial validation of the Cognitive Fusion Questionnaire. Behavior Therapy, 45(1), 83–101.',
  vlq: 'Wilson, K. G., Sandoz, E. K., Kitchens, J., & Roberts, M. (2010). The Valued Living Questionnaire: Defining and measuring valued action within a behavioral framework. The Psychological Record, 60(2), 249–272.',
  maas: 'Brown, K. W., & Ryan, R. M. (2003). The benefits of being present: Mindfulness and its role in psychological well-being. Journal of Personality and Social Psychology, 84(4), 822–848.',
  jt: 'Jacobson, N. S., & Truax, P. (1991). Clinical significance: A statistical approach to defining meaningful change in psychotherapy research. Journal of Consulting and Clinical Psychology, 59(1), 12–19.'
};
const HEXA = [
  ['acc', 'القبول', 'Acceptance', 'blue', 'إفساح المجال للمشاعر والأحاسيس الصعبة بدل محاربتها أو الهروب منها.', 'AAQ-II'],
  ['def', 'فكّ الالتحام', 'Cognitive defusion', 'orange', 'رؤية الأفكار كأفكار، لا كحقائق أو أوامر يجب طاعتها.', 'CFQ'],
  ['pres', 'الحضور في اللحظة', 'Present moment', 'green', 'الانتباه المرن لما يحدث الآن داخلك وحولك.', 'MAAS'],
  ['self', 'الذات كسياق', 'Self-as-context', 'purple', 'الذات الملاحِظة الثابتة التي تشهد التجارب دون أن تذوب فيها.', null],
  ['val', 'القيم', 'Values', 'green', 'الاتجاهات التي تختار أن تعيش وفقها: ما الذي يهمّك حقاً.', 'VLQ'],
  ['com', 'الفعل الملتزم', 'Committed action', 'orange', 'خطوات فعلية متكرّرة نحو قيمك، حتى مع وجود الألم.', 'VLQ']
];
const AAQ = { key: 'aaq', code: 'AAQ-II', name: 'استبيان القبول والفعل – الإصدار الثاني', en: 'Acceptance and Action Questionnaire–II', proc: 'القبول (عدم المرونة النفسية والتجنّب التجريبي)',
  items: ['تجاربي وذكرياتي المؤلمة تجعل من الصعب عليّ أن أعيش حياة ذات قيمة بالنسبة لي.', 'أخاف من مشاعري.', 'أقلق من عدم قدرتي على التحكّم في همومي ومشاعري.', 'ذكرياتي المؤلمة تمنعني من أن أعيش حياة مُرضية.', 'المشاعر تسبّب مشكلات في حياتي.', 'يبدو لي أن معظم الناس يتعاملون مع حياتهم أفضل مني.', 'الهموم تعيق نجاحي.'],
  norms: { clin: [28.3, 9.9], gen: [18.5, 7.1] }, rtt: .81, alpha: '≈ 0.84 (0.78–0.88)', cite: REF.bond };
const CFQ = { key: 'cfq', code: 'CFQ', name: 'استبيان الالتحام المعرفي', en: 'Cognitive Fusion Questionnaire (CFQ-7)', proc: 'فكّ الالتحام (الدرجة المرتفعة = التحام أكبر بالأفكار)',
  items: ['أفكاري تسبّب لي الضيق أو الألم الانفعالي.', 'أنشغل بأفكاري إلى درجة أنني لا أستطيع القيام بالأشياء التي أريدها أكثر.', 'أُفرط في تحليل المواقف إلى حدّ لا يفيدني.', 'أصارع أفكاري.', 'أنزعج من نفسي لأنني أحمل أفكاراً معيّنة.', 'أميل إلى التورّط الشديد في أفكاري.', 'يصعب عليّ جداً أن أترك الأفكار المزعجة حتى عندما أعرف أن تركها سيفيدني.'],
  rtt: .80, alpha: '0.88–0.93', cite: REF.cfq };
const L6 = ['دائماً تقريباً', 'كثيراً جداً', 'كثيراً نوعاً ما', 'قليلاً نوعاً ما', 'نادراً جداً', 'أبداً تقريباً'];
const MAAS = { key: 'maas', code: 'MAAS', name: 'مقياس الانتباه والوعي اليقظ', en: 'Mindful Attention Awareness Scale', proc: 'الحضور في اللحظة (الدرجة الأعلى = حضور ويقظة أكبر)',
  items: ['قد أعيش شعوراً ما ولا أنتبه إليه إلا بعد مرور بعض الوقت.', 'أكسر الأشياء أو أسكبها بسبب عدم الانتباه أو لأنني أفكّر في شيء آخر.', 'أجد صعوبة في البقاء مركّزاً على ما يحدث في اللحظة الحاضرة.', 'أميل إلى المشي بسرعة نحو وجهتي دون أن أنتبه لما أعيشه في الطريق.', 'لا ألاحظ التوتر الجسدي أو الانزعاج حتى يصبح قوياً ويشدّ انتباهي.', 'أنسى اسم الشخص تقريباً بمجرد أن يُقال لي لأول مرة.', 'يبدو أنني أعمل «بشكل آلي» دون وعي كبير بما أفعله.', 'أستعجل في أداء الأنشطة دون أن أكون منتبهاً لها فعلاً.', 'أركّز على الهدف الذي أريد تحقيقه إلى درجة أنني أفقد الاتصال بما أفعله الآن للوصول إليه.', 'أقوم بالأعمال والمهام بشكل آلي دون أن أعي ما أفعله.', 'أجد نفسي أستمع إلى شخص بنصف انتباه، وأنا أفعل شيئاً آخر في الوقت نفسه.', 'أذهب إلى أماكن بشكل آلي ثم أتساءل لماذا ذهبت إليها.', 'أجد نفسي منشغلاً بالمستقبل أو بالماضي.', 'أجد نفسي أفعل أشياء دون أن أنتبه لها.', 'آكل الوجبات الخفيفة دون أن أعي أنني آكل.'],
  rtt: .81, alpha: '0.82–0.87', cite: REF.maas };
const VLQD = ['العائلة (غير الزواج والأبوّة)', 'الزواج / العلاقة العاطفية', 'الأبوّة / الأمومة', 'الأصدقاء والحياة الاجتماعية', 'العمل', 'التعليم والتكوين', 'الترفيه والمتعة', 'الروحانية', 'المواطنة وخدمة المجتمع', 'العناية بالجسد (نوم، غذاء، رياضة)'];
const PSY = [
  ['AAQ-II', '7', 'ليكرت 1–7', '7–49', AAQ.alpha, '0.81 (3 أشهر) · 0.79 (12 شهراً)', 'عامل واحد', 'يرتبط بالاكتئاب والقلق والضغط، ويتنبّأ بالصحة النفسية لاحقاً؛ متوسط العيّنات الإكلينيكية ≈ 28.3 مقابل ≈ 18.5 لغير الإكلينيكية؛ نطاق قطع مقترح 24–28', REF.bond],
  ['CFQ-7', '7', 'ليكرت 1–7', '7–49', CFQ.alpha, '0.80 (4 أسابيع)', 'عامل واحد', 'متمايز عن AAQ-II، يرتبط بالضيق النفسي، وحسّاس للتغيّر بعد التدخّلات القائمة على ACT', REF.cfq],
  ['MAAS', '15', 'ليكرت 1–6', 'المتوسط 1–6', MAAS.alpha, '0.81 (4 أسابيع)', 'عامل واحد', 'يرتبط إيجاباً بالرفاه وسلباً بالقلق والاكتئاب؛ متوسطات تقريبية ≈ 3.8 لدى الطلبة و≈ 4.2 لدى البالغين في دراسة التطوير', REF.maas],
  ['VLQ', '10 مجالات × 2', '1–10 (الأهمية والاتساق)', 'الدرجة المركّبة 1–100', '—', 'ثبات إعادة اختبار مقبول للدرجة المركّبة', 'أهمية × اتساق لكل مجال', 'يقيس الحياة وفق القيم؛ يرتبط بمؤشرات الصحة النفسية والمرونة', REF.vlq]
];

function likert(m, pre, scale) { const LL = scale || L7; return m.items.map((t, i) => `<fieldset class="q" id="${pre}${i}" style="margin-inline:0"><h4><span>${i + 1}.</span>${esc(t)}</h4><div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,96px),1fr))">${LL.map((l, k) => `<label class="opt"><input type="radio" name="${pre}${i}" value="${k + 1}"><span><b style="margin-inline-end:6px">${k + 1}</b>${l}</span></label>`).join('')}</div></fieldset>`).join(''); }
const HXI = { pres: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>', def: '<path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 11.5 3.3 3.3 0 0 0 7 18z"/><path d="M12 9v9" stroke-dasharray="2 2"/>', acc: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', self: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="9.5" r="2.6"/><path d="M7.5 17.5a5 5 0 0 1 9 0"/>', com: '<path d="M5 21V4h11l-2 4 2 4H5"/>', val: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5.5-5.5 2 2-5.5z"/>' };
const hxLegend = () => `<div class="hxleg">${['pres', 'def', 'acc', 'self', 'com', 'val'].map(k => { const h = HEXA.find(x => x[0] === k); return `<button type="button" data-hx="${k}" style="--c:${HEX[h[3]]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HXI[k]}</svg><span>${h[1]}</span></button>`; }).join('')}</div>`;
function hexSVG(vals) {
  const pts = [[150, 30], [254, 90], [254, 210], [150, 270], [46, 210], [46, 90]], order = ['pres', 'def', 'acc', 'self', 'com', 'val'];
  let g = `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#F0F7FF" stroke="#D6E6F5" stroke-width="2"/>` + pts.map(p => `<line x1="150" y1="150" x2="${p[0]}" y2="${p[1]}" stroke="#E0F2FE"/>`).join('');
  g += `<circle cx="150" cy="150" r="40" fill="#fff" stroke="#1B5E91" stroke-width="2.5"/><text x="150" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#173B5C">المرونة</text><text x="150" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#173B5C">النفسية</text>`;
  g += order.map((k, i) => { const h = HEXA.find(x => x[0] === k), [x, y] = pts[i], v = vals && vals[k] != null ? vals[k] : null, col = HEX[h[3]]; return `<g class="hx" data-hx="${k}" tabindex="0" role="button" aria-label="${h[1]}"><circle cx="${x}" cy="${y}" r="42" fill="#fff" stroke="${col}" stroke-width="3"/>${v != null ? `<circle cx="${x}" cy="${y}" r="${Math.max(4, 38 * v / 100)}" fill="${col}" opacity=".25"/>` : ''}<title>${h[1]}</title><g transform="translate(${x - 13} ${y - 27}) scale(1.1)" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${HXI[k]}</g><text x="${x}" y="${y + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="#173B5C">${v != null ? v + '%' : '—'}</text></g>`; }).join('');
  return `<svg viewBox="-28 -28 356 356" class="hexa" role="img" aria-label="سداسي المرونة النفسية">${g}</svg>`;
}

V.act = () => T.head('العلاج بالقبول والالتزام (ACT): المقاييس والنتائج', '<a href="#library">المقاييس</a> / ACT', 'صفحة شاملة للتوجّه العلاجي ومقاييسه المقنّنة: نموذج المرونة النفسية، بطارية قياس بخصائص سيكومترية منشورة، جداول النتائج، المعايير، وتتبّع التغيّر الموثوق عبر الجلسات.') +
  `<section class="band" style="padding-top:20px"><div class="wrap">
  <div class="tabs scroll" style="display:flex;gap:8px;margin-bottom:18px">${[['a-model', 'النموذج'], ['a-test', 'البطارية'], ['a-res', 'النتائج'], ['a-hist', 'المتابعة والتغيّر'], ['a-psy', 'الصدق والثبات'], ['a-refs', 'المراجع']].map(t => `<a class="btn ghost sm" href="#act" data-jump="${t[0]}">${t[1]}</a>`).join('')}</div>
  <div class="grid two" id="a-model" style="align-items:center"><div class="card">${hexSVG(T.store.get('act_last') ? T.store.get('act_last').hex : null)}${hxLegend()}<p class="small muted center" style="margin:6px 0 0">اضغط على أيقونة أو عملية لشرحها.</p></div>
    <div><span class="kicker">نموذج المرونة النفسية (Hexaflex)</span><h2>ستّ عمليات تصنع المرونة النفسية</h2><p>المرونة النفسية هي القدرة على البقاء على اتصال باللحظة الحاضرة، بكامل أفكارنا ومشاعرنا، والاستمرار في سلوك يخدم قيمنا. يعمل ACT على ست عمليات مترابطة بدل استهداف الأعراض وحدها.</p>
    <div class="card" id="hxinfo" style="background:var(--sky)"><b>القبول</b><p class="small" style="margin:4px 0 0">${esc(HEXA[0][4])}</p></div>
    <p class="small muted" style="margin-top:10px">تدعم التحليلات البعدية فعالية ACT في الاضطرابات النفسية والجسدية مقارنة بمجموعات الضبط (A-Tjak et al., 2015).</p></div></div>

  <div id="a-test" style="margin-top:34px"><span class="kicker">بطارية القياس · 39 بنداً · نحو 12 دقيقة</span><h2>طبّق البطارية</h2>
    <p class="note">ترجمة عربية للمنصة لأغراض التعليم والمتابعة الإكلينيكية؛ في البحث العلمي يُعتمد على النسخ العربية المقنّنة. الخصائص السيكومترية المعروضة من دراسات التطوير الأصلية.</p>
    <form id="actf" novalidate>
    <h3 style="margin-top:18px">1. ${AAQ.code} — ${esc(AAQ.name)}</h3><p class="muted small">قيّم مدى انطباق كل عبارة عليك.</p>${likert(AAQ, 'aa')}
    <h3 style="margin-top:22px">2. ${CFQ.code} — ${esc(CFQ.name)}</h3><p class="muted small">قيّم مدى انطباق كل عبارة عليك.</p>${likert(CFQ, 'cf')}
    <h3 style="margin-top:22px">3. ${MAAS.code} — ${esc(MAAS.name)}</h3><p class="muted small">كم مرة تعيش كل تجربة من التجارب التالية؟ أجب بما يعكس تجربتك الفعلية لا ما تعتقد أنه يجب أن يكون.</p>${likert(MAAS, 'ma', L6)}
    <h3 style="margin-top:22px">4. VLQ — استبيان الحياة وفق القيم</h3><p class="muted small">لكل مجال: ما مدى أهميته لك (1–10)؟ وما مدى انسجام أفعالك معه خلال الأسبوع الماضي (1–10)؟ إن لم يكن المجال حاضراً في حياتك الآن، قيّم أهميته فقط كما تراها.</p>
    <div class="scroll"><table class="vlq"><thead><tr><th>المجال</th><th>الأهمية</th><th>الاتساق (الأسبوع الماضي)</th></tr></thead><tbody>${VLQD.map((d, i) => `<tr><td><b>${esc(d)}</b></td><td><input type="range" min="1" max="10" value="5" data-vi="${i}" class="rng"><output>5</output></td><td><input type="range" min="1" max="10" value="5" data-vc="${i}" class="rng"><output>5</output></td></tr>`).join('')}</tbody></table></div>
    <p class="err" id="aerr"></p><button class="btn p" type="submit" style="margin-top:12px">${ic('check')} احسب النتائج</button></form></div>

  <div id="a-res" style="margin-top:30px"></div>
  <div id="a-hist" style="margin-top:30px"></div>

  <div id="a-psy" style="margin-top:34px"><h2>الصدق والثبات: الخصائص السيكومترية</h2><div class="scroll"><table class="stack2"><thead><tr><th>المقياس</th><th>البنود</th><th>الاستجابة</th><th>المدى</th><th>الاتساق الداخلي (α)</th><th>ثبات إعادة الاختبار</th><th>البنية العاملية</th><th>الصدق</th></tr></thead>
    <tbody>${PSY.map(r => `<tr>${r.slice(0, 8).map((c, i) => `<td data-l="${['المقياس', 'البنود', 'الاستجابة', 'المدى', 'α', 'إعادة الاختبار', 'البنية', 'الصدق'][i]}">${i === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="grid two" style="margin-top:16px"><div class="card"><h3>كيف تُفسَّر الدرجات؟</h3><ul class="dsm small"><li>AAQ-II وCFQ: الدرجة الأعلى تعني عدم مرونة أو التحاماً أكبر.</li><li>المقارنة بالمعايير تعتمد متوسطات وانحرافات العيّنات الأصلية؛ لا توجد بعد معايير جزائرية منشورة.</li><li>VLQ: الدرجة المركّبة = متوسط (الأهمية × الاتساق) عبر المجالات؛ الفجوة بين الأهمية والاتساق أهمّ من الرقم وحده.</li></ul></div>
    <div class="card"><h3>مؤشر التغيّر الموثوق (RCI)</h3><p class="small">RCI = (الدرجة 2 − الدرجة 1) ÷ [SD × √2 × √(1 − r)]. إذا تجاوزت القيمة المطلقة 1.96 فالتغيّر يتجاوز خطأ القياس (Jacobson & Truax, 1991).</p>
      <div class="grid two" style="gap:0 10px"><label class="f">الدرجة الأولى<input class="in" id="rc1" type="number" value="30"></label><label class="f">الدرجة الثانية<input class="in" id="rc2" type="number" value="20"></label><label class="f">الانحراف المعياري (SD)<input class="in" id="rcsd" type="number" step=".1" value="${AAQ.norms.clin[1]}"></label><label class="f">ثبات إعادة الاختبار (r)<input class="in" id="rcr" type="number" step=".01" value="${AAQ.rtt}"></label></div>
      <p id="rout" class="pill tone-g" style="margin-top:10px"></p><p class="small muted">القيم الافتراضية: AAQ-II، عيّنة إكلينيكية (Bond et al., 2011).</p></div></div></div>

  <div id="a-refs" style="margin-top:30px"><h2>المراجع (APA 7)</h2>${Object.values(REF).map(r => `<p class="cite">${esc(r)}</p>`).join('')}
    <p class="small muted">للاستكشاف الذاتي غير المقنّن: <a href="#quiz">اختبار القناع والقيم</a>. للقياس المقنّن هنا: البطارية أعلاه.</p></div>
  </div></section>`;

function rci() { const a = +$('#rc1').value, b = +$('#rc2').value, sd = +$('#rcsd').value, r = +$('#rcr').value; const se = sd * Math.SQRT2 * Math.sqrt(Math.max(0, 1 - r)); if (!se) return; const v = (b - a) / se; const el = $('#rout'); el.textContent = `RCI = ${v.toFixed(2)} · ${Math.abs(v) >= 1.96 ? (v < 0 ? 'تحسّن موثوق (انخفاض الدرجة)' : 'تدهور موثوق (ارتفاع الدرجة)') : 'تغيّر ضمن خطأ القياس'} · الحدّ الأدنى للتغيّر الموثوق ≈ ${(1.96 * se).toFixed(1)} نقطة`; el.className = 'pill ' + (Math.abs(v) >= 1.96 ? (v < 0 ? 'tone-g' : 'tone-r') : 'tone-o'); }

function compute(f) {
  const get = (pre, n) => Array.from({ length: n }, (_, i) => { const r = $(`[name=${pre}${i}]:checked`, f); return r ? +r.value : null; });
  const aa = get('aa', 7), cf = get('cf', 7), ma = get('ma', 15);
  const imp = VLQD.map((_, i) => +$(`[data-vi="${i}"]`).value), con = VLQD.map((_, i) => +$(`[data-vc="${i}"]`).value);
  return { aa, cf, ma, imp, con };
}
function scoreAll(x) {
  const A = x.aa.reduce((a, b) => a + b, 0), C = x.cf.reduce((a, b) => a + b, 0);
  const prod = x.imp.map((v, i) => v * x.con[i]), comp = Math.round(prod.reduce((a, b) => a + b, 0) / prod.length * 10) / 10;
  const mi = Math.round(x.imp.reduce((a, b) => a + b, 0) / 10 * 10) / 10, mc = Math.round(x.con.reduce((a, b) => a + b, 0) / 10 * 10) / 10;
  const zc = (A - AAQ.norms.clin[0]) / AAQ.norms.clin[1], zg = (A - AAQ.norms.gen[0]) / AAQ.norms.gen[1];
  const band = A < 24 ? ['دون نطاق القطع', 'g'] : A <= 28 ? ['ضمن نطاق القطع المقترح (24–28)', 'o'] : ['أعلى من نطاق القطع: عدم مرونة مرتفع', 'r'];
  const M = Math.round(x.ma.reduce((a, b) => a + b, 0) / 15 * 100) / 100;
  const hex = { pres: Math.round((M - 1) / 5 * 100), acc: Math.round((49 - A) / 42 * 100), def: Math.round((49 - C) / 42 * 100), val: Math.round(mi * 10), com: Math.round(mc * 10) };
  const gaps = VLQD.map((d, i) => ({ d, imp: x.imp[i], con: x.con[i], gap: x.imp[i] - x.con[i] })).sort((a, b) => b.gap - a.gap);
  return { A, C, M, comp, mi, mc, zc, zg, band, hex, gaps, at: new Date().toISOString() };
}
function results(r) {
  const bar = (v, max, col) => `<div class="bar"><i style="width:${Math.round(v / max * 100)}%;background:${col}"></i></div>`;
  return `<div class="result rv in"><span class="kicker">نتائج بطارية ACT</span><div class="grid two" style="align-items:center"><div>${hexSVG(r.hex)}${hxLegend()}<p class="small muted center">عملية «الذات كسياق» لا تقيسها هذه البطارية.</p></div>
    <div class="scroll"><table><thead><tr><th>المقياس</th><th>الدرجة</th><th>التفسير</th></tr></thead><tbody>
      <tr><td><b>AAQ-II</b><br><small class="muted">عدم المرونة النفسية</small></td><td class="num"><b class="big" style="font-size:28px">${r.A}</b>/49</td><td><span class="pill tone-${r.band[1]}">${esc(r.band[0])}</span><br><small>مقارنة بالعيّنة غير الإكلينيكية: z = ${r.zg.toFixed(2)} · بالإكلينيكية: z = ${r.zc.toFixed(2)}</small>${bar(r.A - 7, 42, HEX.blue)}</td></tr>
      <tr><td><b>CFQ</b><br><small class="muted">الالتحام المعرفي</small></td><td class="num"><b class="big" style="font-size:28px">${r.C}</b>/49</td><td>${r.C >= 35 ? 'التحام مرتفع بالأفكار' : r.C >= 21 ? 'التحام متوسط' : 'التحام منخفض: مسافة جيدة من الأفكار'}<br><small class="muted">تصنيف وصفي حسب مدى المقياس؛ لا توجد نقطة قطع إكلينيكية منشورة.</small>${bar(r.C - 7, 42, HEX.orange)}</td></tr>
      <tr><td><b>MAAS</b><br><small class="muted">الحضور في اللحظة</small></td><td class="num"><b class="big" style="font-size:28px">${r.M.toFixed(2)}</b>/6</td><td>${r.M >= 4.2 ? 'حضور ويقظة في مستوى البالغين أو أعلى' : r.M >= 3.8 ? 'حضور قريب من المتوسطات المنشورة' : 'حضور أقل من المتوسطات المنشورة: «الطيّار الآلي» حاضر كثيراً'}<br><small class="muted">مقارنة وصفية بمتوسطات دراسة التطوير (Brown & Ryan, 2003).</small>${bar(r.M - 1, 5, HEX.green)}</td></tr>
      <tr><td><b>VLQ</b><br><small class="muted">الحياة وفق القيم</small></td><td class="num"><b class="big" style="font-size:28px">${r.comp}</b>/100</td><td>متوسط الأهمية ${r.mi}/10 · متوسط الاتساق ${r.mc}/10${bar(r.comp, 100, HEX.green)}</td></tr>
    </tbody></table></div></div>
    <h3 style="margin-top:18px">جدول القيم: الأهمية مقابل الاتساق</h3><div class="scroll"><table class="stack2"><thead><tr><th>المجال</th><th>الأهمية</th><th>الاتساق</th><th>الفجوة</th></tr></thead><tbody>${r.gaps.map(g => `<tr><td data-l="المجال">${esc(g.d)}</td><td data-l="الأهمية"><div class="vbar"><i style="width:${g.imp * 10}%;background:${HEX.purple}"></i><span>${g.imp}</span></div></td><td data-l="الاتساق"><div class="vbar"><i style="width:${g.con * 10}%;background:${HEX.green}"></i><span>${g.con}</span></div></td><td data-l="الفجوة"><b style="color:${g.gap >= 4 ? HEX.orange : '#4A5B6E'}">${g.gap > 0 ? '+' : ''}${g.gap}</b></td></tr>`).join('')}</tbody></table></div>
    <div class="card" style="margin-top:14px;border-inline-start:5px solid var(--orange)"><h3>${ic('compass')} خطوتك الملتزمة القادمة</h3><p>أكبر فجوة في مجال <b>«${esc(r.gaps[0].d)}»</b> (أهمية ${r.gaps[0].imp} مقابل اتساق ${r.gaps[0].con}). اختر خطوة صغيرة محدّدة هذا الأسبوع تقرّبك منه، ولاحظ الأفكار والمشاعر التي تظهر دون أن تتركها تقرّر عنك.</p></div>
    <p class="small muted">نتائج قياس للمتابعة والتوجيه، وليست تشخيصاً. التفسير الإكلينيكي يتمّ مع مختص.</p>
    <div class="row"><button class="btn p" id="aprint" type="button">${ic('print')} طباعة التقرير A4</button><a class="btn o" href="#services">ناقش النتائج في جلسة</a></div></div>`;
}
function history() {
  const H = T.store.get('act_hist') || [];
  if (!H.length) return `<h2>المتابعة عبر الجلسات</h2><p class="muted">بعد تطبيق البطارية أكثر من مرة، يظهر هنا جدول التغيّر ومؤشر التغيّر الموثوق تلقائياً.</p>`;
  const first = H[0], last = H[H.length - 1], se = AAQ.norms.clin[1] * Math.SQRT2 * Math.sqrt(1 - AAQ.rtt), rc = (last.A - first.A) / se;
  const W = 560, Hh = 170, x = i => 30 + i * (W - 60) / Math.max(1, H.length - 1), y = v => Hh - 20 - (v - 7) / 42 * (Hh - 40);
  const line = (k, col) => `<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${H.map((h, i) => x(i) + ',' + y(h[k])).join(' ')}"/>` + H.map((h, i) => `<circle cx="${x(i)}" cy="${y(h[k])}" r="4" fill="#fff" stroke="${col}" stroke-width="2"/>`).join('');
  return `<h2>المتابعة عبر الجلسات</h2><div class="card"><svg viewBox="0 0 ${W} ${Hh}" style="width:100%;direction:ltr" role="img" aria-label="تطور الدرجات"><line x1="30" x2="${W - 30}" y1="${y(24)}" y2="${y(24)}" stroke="#F39200" stroke-dasharray="5 4"/><text x="${W - 30}" y="${y(24) - 4}" font-size="10" fill="#8A4B00" text-anchor="end">قطع AAQ-II = 24</text>${line('A', HEX.blue)}${line('C', HEX.orange)}</svg>
    <div class="tags"><span class="tag c c-blue">AAQ-II</span><span class="tag c c-orange">CFQ</span></div>
    <div class="scroll"><table><thead><tr><th>#</th><th>التاريخ</th><th>AAQ-II</th><th>CFQ</th><th>MAAS</th><th>VLQ</th></tr></thead><tbody>${H.map((h, i) => `<tr><td>${i + 1}</td><td>${esc(h.at.slice(0, 10))}</td><td class="num">${h.A}</td><td class="num">${h.C}</td><td class="num">${h.M != null ? h.M.toFixed(2) : '—'}</td><td class="num">${h.comp}</td></tr>`).join('')}</tbody></table></div>
    ${H.length > 1 ? `<p style="margin-top:10px"><b>RCI (AAQ-II، من التطبيق الأول إلى الأخير):</b> <span class="pill ${Math.abs(rc) >= 1.96 ? (rc < 0 ? 'tone-g' : 'tone-r') : 'tone-o'}">${rc.toFixed(2)} — ${Math.abs(rc) >= 1.96 ? (rc < 0 ? 'تحسّن موثوق' : 'تدهور موثوق') : 'ضمن خطأ القياس'}</span></p>` : ''}
    <button class="btn ghost sm" id="aclr" type="button">مسح السجل من هذا الجهاز</button></div>`;
}

after.act = () => {
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = $('#' + a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
  const info = k => { const h = HEXA.find(x => x[0] === k); $('#hxinfo').innerHTML = `<b style="color:${HEX[h[3]]}">${h[1]}</b> <span class="small muted" dir="ltr">(${h[2]})</span><p class="small" style="margin:4px 0 0">${esc(h[4])}</p><p class="small muted" style="margin:4px 0 0">${h[5] ? 'يُقاس في البطارية عبر ' + h[5] : 'غير مقيس في هذه البطارية'}</p>`; T.sfx('tick'); };
  document.querySelector('#a-model').addEventListener('click', e => { const g = e.target.closest('[data-hx]'); if (g) info(g.dataset.hx); });
  document.querySelector('#a-model').addEventListener('keydown', e => { const g = e.target.closest('[data-hx]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); info(g.dataset.hx); } });
  $$('#actf input[type=range]').forEach(r => r.addEventListener('input', () => r.nextElementSibling.textContent = r.value));
  ['rc1', 'rc2', 'rcsd', 'rcr'].forEach(id => $('#' + id).addEventListener('input', rci)); rci();
  const paintHist = () => { $('#a-hist').innerHTML = history(); const c = $('#aclr'); if (c) c.onclick = () => { T.store.set('act_hist', []); paintHist(); }; };
  paintHist();
  $('#actf').addEventListener('submit', e => {
    e.preventDefault(); const x = compute(e.target);
    const m1 = x.aa.indexOf(null), m2 = x.cf.indexOf(null), m3 = x.ma.indexOf(null);
    if (m1 > -1) { $('#aerr').textContent = 'أجب عن بند AAQ-II رقم ' + (m1 + 1) + '.'; return $('#aa' + m1).scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (m2 > -1) { $('#aerr').textContent = 'أجب عن بند CFQ رقم ' + (m2 + 1) + '.'; return $('#cf' + m2).scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (m3 > -1) { $('#aerr').textContent = 'أجب عن بند MAAS رقم ' + (m3 + 1) + '.'; return $('#ma' + m3).scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    $('#aerr').textContent = '';
    const r = scoreAll(x);
    T.requireUser(() => {
      const Hs = T.store.get('act_hist') || []; Hs.push({ at: r.at, A: r.A, C: r.C, M: r.M, comp: r.comp }); T.store.set('act_hist', Hs); T.store.set('act_last', { hex: r.hex, at: r.at });
      T.sfx('chime'); $('#a-res').innerHTML = results(r); paintHist(); $('#a-res').scrollIntoView({ behavior: 'smooth' });
      $('#aprint').onclick = () => T.printDoc('تقرير ACT', T.sheetHead('تقرير بطارية ACT: AAQ-II · CFQ · MAAS · VLQ', ['ACT', 'AAQ-II', 'CFQ', 'MAAS']) +
        `<div style="max-width:90mm;margin:auto">${hexSVG(r.hex)}</div><table><tr><th>المقياس</th><th>الدرجة</th><th>التفسير</th></tr><tr><td>AAQ-II</td><td class="c">${r.A}/49</td><td>${esc(r.band[0])} · z(غير إكلينيكية) = ${r.zg.toFixed(2)}</td></tr><tr><td>CFQ</td><td class="c">${r.C}/49</td><td>الدرجة الأعلى = التحام أكبر</td></tr><tr><td>MAAS</td><td class="c">${r.M.toFixed(2)}/6</td><td>الدرجة الأعلى = حضور أكبر</td></tr><tr><td>VLQ</td><td class="c">${r.comp}/100</td><td>الأهمية ${r.mi} · الاتساق ${r.mc}</td></tr></table>
        <h2>القيم</h2><table><tr><th>المجال</th><th>الأهمية</th><th>الاتساق</th><th>الفجوة</th></tr>${r.gaps.map(g => `<tr><td>${esc(g.d)}</td><td class="c">${g.imp}</td><td class="c">${g.con}</td><td class="c">${g.gap}</td></tr>`).join('')}</table>
        <h2>المراجع</h2>${[REF.bond, REF.cfq, REF.maas, REF.vlq].map(c => `<div class="cite">${esc(c)}</div>`).join('')}<p style="font-size:11px;color:#4A5B6E">نتائج قياس للمتابعة، ليست تشخيصاً.</p>`, 'act-report');
    }, 'سجّل حساباً مجانياً للاطلاع على نتائج بطارية ACT وحفظ متابعتك.');
  });
};

/* surface ACT everywhere */
const ol = V.library; V.library = () => ol().replace('<div class="card rv" style="margin-top:28px;display:flex', `<a class="card rv c-green" href="#act" style="margin-top:28px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;border-top:4px solid var(--c)">${icBox('compass', 'green')}<div style="flex:1"><h3 style="margin:0">بطارية ACT المقنّنة: AAQ-II · CFQ · MAAS · VLQ</h3><p class="small muted" style="margin:0">المرونة النفسية، الالتحام المعرفي، الحضور في اللحظة، والحياة وفق القيم، مع المعايير والتغيّر الموثوق.</p></div><span class="btn g sm">افتح</span></a><div class="card rv" style="margin-top:16px;display:flex`);
const ot = V.tools; V.tools = () => ot().replace('</div></section>', `<a class="card rv" href="#act">${icBox('compass', 'green')}<h3>ACT: المقاييس والنتائج</h3><p class="small muted">AAQ-II · CFQ · VLQ</p></a></div></section>`);
['for-public', 'for-students', 'for-researchers'].forEach(id => { const p = S.personas.find(x => x.id === id); if (p) p.links.push(['act', 'ACT: بطارية المرونة النفسية والقيم']); });
}
