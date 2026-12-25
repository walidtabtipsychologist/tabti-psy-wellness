/* Program 3: anxiety & panic attacks («القلق ونوبات الهلع»), with a dedicated home section and a precise panic module:
   panic cycle (Clark, 1986), DSM-5-TR assessment (GAD-7, 13 panic symptoms, panic-disorder & agoraphobia screens, CINÉ),
   panic diary, interoceptive exposure with timers, catastrophic-thought restructuring, «نوبة الآن» SOS, protocol links. */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const st = k => T.store.get('anx_' + k), put = (k, v) => T.store.set('anx_' + k, v);
const GAD = (S.scales || []).find(s => s.slug === 'gad-7');
const SYM = ['خفقان أو تسارع في القلب', 'تعرّق', 'ارتجاف أو رعشة', 'ضيق في التنفّس', 'إحساس بالاختناق', 'ألم أو انزعاج في الصدر', 'غثيان أو انزعاج في البطن', 'دوخة أو إحساس بالإغماء', 'قشعريرة أو سخونة', 'تنميل أو وخز', 'الإحساس بعدم الواقعية أو الانفصال عن الذات', 'الخوف من فقدان السيطرة أو «الجنون»', 'الخوف من الموت'];
const AGO = ['وسائل النقل (حافلة، طائرة، سيارة أجرة)', 'الأماكن المفتوحة (أسواق، مواقف)', 'الأماكن المغلقة (محلات، قاعات، مصاعد)', 'الطوابير أو الزحام', 'الخروج من البيت وحدي'];
const CINE = [['C', 'التحكّم الضعيف', 'أشعر أنني لا أتحكّم في الموقف.'], ['I', 'عدم التوقّع', 'لا أعرف ما الذي سيحدث.'], ['N', 'الجِدّة', 'الموقف جديد عليّ.'], ['E', 'تهديد الأنا', 'أخاف أن يُحكم عليّ أو تهتزّ صورتي.']];
const IE = [ /* interoceptive exposure (Craske & Barlow) */
  ['hv', 'التنفّس السريع', 'تنفّس بسرعة وعمق من الفم', 30, 'يحاكي الدوخة والتنميل', 'لا يُمارس مع الربو أو أمراض القلب أو الحمل أو الصرع دون إذن طبي.'],
  ['straw', 'التنفّس من مصّاصة', 'سدّ الأنف وتنفّس من مصّاصة رفيعة', 60, 'يحاكي ضيق التنفّس', 'توقّف إذا شعرت بدوار شديد.'],
  ['spin', 'الدوران على الكرسي', 'دُر على كرسي دوّار أو حول نفسك ببطء', 30, 'يحاكي الدوخة وعدم التوازن', 'اجلس بعدها مباشرة، وتجنّبه مع مشاكل التوازن.'],
  ['run', 'الجري في المكان', 'اجرِ في مكانك بسرعة', 60, 'يحاكي تسارع القلب والتعرّق', 'لا يُمارس مع أمراض القلب دون إذن طبي.'],
  ['hold', 'حبس النفس', 'احبس نفسك بعد زفير عادي', 30, 'يحاكي الاختناق والخفقان', 'توقّف متى احتجت.'],
  ['stare', 'التحديق', 'حدّق في نقطة أو في المرآة دون رمش', 90, 'يحاكي الإحساس بعدم الواقعية', '']];
const CYCLE = [['المحفّز', 'موقف، إحساس جسدي، أو فكرة', 'compass'], ['الإحساس الجسدي', 'خفقان، دوخة، ضيق نفس', 'pulse'], ['التفسير الكارثي', '«سأموت»، «سأفقد السيطرة»', 'bulb'], ['الخوف', 'إنذار الدماغ يشتدّ', 'shield'], ['أحاسيس أقوى', 'الأدرينالين يضخّم الأعراض', 'pulse']];

const head = () => T.head('القلق ونوبات الهلع: برنامج التعافي', 'القلق ونوبات الهلع', 'افهم ما يحدث في جسدك، قِسه بدقّة، وتعلّم أن الإحساس ليس خطراً: برنامج مبني على العلاج المعرفي السلوكي للهلع.');
const TABS = [['learn', 'افهم النوبة', 'bulb'], ['test', 'التقييم', 'compass'], ['diary', 'يوميات النوبات', 'doc'], ['ie', 'التعرّض الداخلي', 'pulse'], ['rs', 'إعادة الهيكلة', 'layers'], ['plan', 'البروتوكول', 'grid']];

const views = {
  learn: () => `<div class="card"><h2 style="margin-top:0">حلقة الهلع: كيف تتغذّى النوبة على نفسها؟</h2><p>حسب النموذج المعرفي للهلع (Clark, 1986)، النوبة لا تأتي «من لا شيء»: إحساس جسدي عادي يُفسَّر تفسيراً كارثياً، فيزيد الخوف، فتشتدّ الأحاسيس… وتدور الحلقة.</p>
    <div class="pcyc">${CYCLE.map((c, i) => `<div class="pcn" style="--i:${i}">${ic(c[2])}<b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}<svg class="pcarrow" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="78" fill="none" stroke="#E7D6EC" stroke-width="3" stroke-dasharray="6 8"/><circle r="6" fill="${HEX.orange}"><animateMotion dur="5s" repeatCount="indefinite" path="M100,22 a78,78 0 1,1 -0.1,0"/></circle></svg></div>
    <div class="grid two"><div class="card c-green" style="border-top:4px solid var(--c)"><h3>حقائق تطمئن</h3><ul class="small"><li>تبلغ النوبة ذروتها عادة خلال 10 دقائق ثم تهدأ وحدها.</li><li>الأدرينالين لا يستمرّ إلى الأبد: الجسم ينظّمه تلقائياً.</li><li>الإحساس بالاختناق في الهلع لا يعني نقص الأكسجين.</li></ul></div>
    <div class="card c-orange" style="border-top:4px solid var(--c)"><h3>متى أذهب إلى الطبيب؟</h3><ul class="small"><li>في أول نوبة، أو إذا كان الألم في الصدر جديداً أو مختلفاً: توجّه إلى الاستعجالات لاستبعاد سبب قلبي.</li><li>افحص الغدّة الدرقية، فقر الدم، والسكر مع طبيبك.</li><li>انتبه للقهوة ومشروبات الطاقة وبعض الأدوية والمواد.</li></ul></div></div>
    <p class="small muted">مراجع: Clark, D. M. (1986). A cognitive approach to panic. <i>Behaviour Research and Therapy, 24</i>, 461–470 · Craske, M. G., & Barlow, D. H. (2006). <i>Mastery of your anxiety and panic</i>. Oxford University Press.</p></div>`,
  test: () => { const r = st('res'); return `<form id="axf" class="card bform"><h3>1. خلال الأسبوعين الماضيين (GAD-7)</h3>${GAD && GAD.items ? GAD.items.map((it, i) => `<fieldset class="prq" style="--n:${i}"><legend>${esc(it.t || it)}</legend><div class="prs">${['أبداً', 'عدة أيام', 'أكثر من نصف الأيام', 'تقريباً كل يوم'].map((a, v) => `<label><input type="radio" name="g${i}" value="${v}"><span>${a}</span></label>`).join('')}</div></fieldset>`).join('') : ''}
    <h3>2. هل مرّت بك نوبة خوف أو انزعاج شديد مفاجئة بلغت ذروتها خلال دقائق؟</h3><div class="prs"><label><input type="radio" name="pa" value="1"><span>نعم</span></label><label><input type="radio" name="pa" value="0"><span>لا</span></label></div>
    <div id="axp" hidden><h3>3. الأعراض التي ظهرت خلال النوبة (اختر كل ما ينطبق) — DSM-5-TR</h3><div class="bneeds">${SYM.map((x, i) => `<label style="--n:${i}"><input type="checkbox" name="sym" value="${i}"><span>${x}</span></label>`).join('')}</div>
      <h3>4. كم نوبة خلال الشهر الماضي؟</h3><select class="in" name="freq"><option value="0">نوبة واحدة</option><option value="1">2–3 نوبات</option><option value="2">نوبة في الأسبوع تقريباً</option><option value="3">عدة نوبات في الأسبوع</option></select>
      <h3>5. هل جاءت بعض النوبات «من لا شيء» دون سبب واضح؟</h3><div class="prs"><label><input type="radio" name="unexp" value="1"><span>نعم</span></label><label><input type="radio" name="unexp" value="0"><span>لا</span></label></div>
      <h3>6. بعد النوبة، لمدة شهر أو أكثر…</h3><label class="chk"><input type="checkbox" name="worry"><span>بقيت قلقاً من تكرارها أو من عواقبها (نوبة قلبية، الجنون…)</span></label><label class="chk"><input type="checkbox" name="change"><span>غيّرت سلوكي لتجنّبها (تجنّب الرياضة، الخروج، الأماكن…)</span></label>
      <h3>7. مواقف تتجنّبها أو تتحمّلها بخوف شديد</h3><div class="bneeds">${AGO.map((x, i) => `<label style="--n:${i}"><input type="checkbox" name="ago" value="${i}"><span>${x}</span></label>`).join('')}</div></div>
    <h3>عوامل الضغط (CINÉ): ما الذي يجعل المواقف مرهقة لك؟</h3>${CINE.map((c, i) => `<fieldset class="prq" style="--n:${i}"><legend><b>${c[1]}</b> — ${c[2]}</legend><div class="prs">${['لا', 'قليلاً', 'متوسط', 'كثيراً'].map((a, v) => `<label><input type="radio" name="c${c[0]}" value="${v}"><span>${a}</span></label>`).join('')}</div></fieldset>`).join('')}
    <label class="chk"><input type="checkbox" name="med"><span>أجريت فحصاً طبياً واستُبعد سبب عضوي (قلب، غدّة درقية…)</span></label>
    <p class="err" id="axerr"></p><button class="btn p" type="submit">${ic('check')} اعرض النتيجة</button></form>${r ? card(r) : ''}`; },
  diary: () => { const L = st('diary') || []; return `<div class="card"><h2 style="margin-top:0">${ic('doc')} يوميات النوبات</h2><p class="small muted">سجّل كل نوبة بعد أن تهدأ: البيانات تكشف المحفّزات وتقيس تقدّمك.</p>
    <form id="dyf" class="dyf"><div class="grid two"><label>أين كنت؟<input class="in" name="place" maxlength="80"></label><label>المدة التقريبية (دقائق)<input class="in" name="dur" type="number" min="1" max="120" value="10"></label></div>
    <label>الشدّة القصوى: <b id="dyiv">7</b>/10<input type="range" name="peak" min="0" max="10" value="7"></label>
    <p class="f">الأعراض</p><div class="bneeds">${SYM.map((x, i) => `<label><input type="checkbox" name="sym" value="${i}"><span>${x}</span></label>`).join('')}</div>
    <label>الفكرة الكارثية<input class="in" name="th" maxlength="160" placeholder="مثال: قلبي سيتوقّف"></label><label>ماذا فعلت؟ (هروب، دواء، تنفّس، بقيت…)<input class="in" name="did" maxlength="160"></label>
    <label class="chk"><input type="checkbox" name="exp"><span>كانت متوقّعة (في موقف أعرفه)</span></label><button class="btn p" type="submit">${ic('check')} سجّل النوبة</button></form></div>
    ${L.length ? `<div class="card"><h3>آخر النوبات</h3><svg class="mdsv" viewBox="0 0 300 90">${L.slice(-14).map((d, i, a) => `<rect x="${10 + i * (280 / Math.max(a.length, 1))}" y="${80 - d.peak * 7}" width="${Math.max(8, 280 / Math.max(a.length, 1) - 6)}" height="${d.peak * 7}" rx="3" fill="${d.peak >= 7 ? HEX.purple : HEX.blue}"/>`).join('')}</svg><div class="table-wrap"><table class="tbl"><tr><th>التاريخ</th><th>المكان</th><th>الشدّة</th><th>الأعراض</th><th>الفكرة</th></tr>${L.slice(-10).reverse().map(d => `<tr><td>${new Date(d.at).toLocaleDateString('ar-DZ')}</td><td>${esc(d.place)}</td><td>${d.peak}/10</td><td>${d.sym.length}</td><td>${esc(d.th)}</td></tr>`).join('')}</table></div><button class="btn ghost sm" type="button" id="dyprint">${ic('print')} طباعة اليوميات</button></div>` : ''}`; },
  ie: () => `<div class="card"><h2 style="margin-top:0">${ic('pulse')} التعرّض الداخلي: صادِق أحاسيسك</h2><p>نُحدث عمداً أحاسيس تشبه النوبة في مكان آمن، فيتعلّم الدماغ أنها مزعجة لكنها ليست خطيرة. هذا من أقوى عناصر علاج الهلع (Craske & Barlow).</p><div class="safety small" style="margin:0">قبل البدء: إذا كان لديك مرض قلبي، ربو، صرع، حمل، أو أي مشكلة صحية، استشر طبيبك أولاً. يُفضّل البدء مع الأخصائي.</div></div>
    <div class="iegrid">${IE.map((e, i) => { const R = (st('ie') || {})[e[0]]; return `<div class="card ie" style="--n:${i}"><h3>${e[1]}</h3><p class="small">${e[2]} · <b>${e[3]} ثانية</b></p><p class="small muted">${e[4]}${e[5] ? ' · ⚠️ ' + e[5] : ''}</p><div class="iet" id="iet-${e[0]}">${e[3]}</div><button class="btn p sm" type="button" data-ie="${e[0]}">ابدأ</button>
      <div class="ier" id="ier-${e[0]}" hidden><label class="small">شدّة القلق: <b>5</b>/10<input type="range" min="0" max="10" value="5" data-iea="${e[0]}"></label><label class="small">التشابه مع النوبة: <b>5</b>/10<input type="range" min="0" max="10" value="5" data-ies="${e[0]}"></label><button class="btn ghost sm" type="button" data-iesave="${e[0]}">${ic('check')} سجّل</button></div>${R ? `<p class="small" style="margin:6px 0 0">آخر محاولة: قلق ${R.a}/10 · تشابه ${R.s}/10 · ${R.n} مرات</p>` : ''}</div>`; }).join('')}</div>
    <p class="small muted">كرّر التمرين الأكثر تشابهاً يومياً حتى ينخفض القلق إلى 2–3 من 10، ثم انتقل إلى التالي.</p>`,
  rs: () => { const L = st('rs') || []; return `<form id="rsf" class="card"><h2 style="margin-top:0">${ic('layers')} إعادة هيكلة الفكرة الكارثية</h2>
    <label>الفكرة الكارثية<input class="in" name="t" maxlength="160" placeholder="مثال: هذا الخفقان يعني أنني سأصاب بنوبة قلبية"></label>
    <label>كم أصدّقها الآن؟ <b class="rv0">80</b>%<input type="range" name="b1" min="0" max="100" step="5" value="80"></label>
    <label>كم مرة حدثت هذه الأحاسيس دون أن يتحقّق ما أخافه؟<input class="in" name="ev" maxlength="160" placeholder="مثال: أكثر من 30 نوبة ولم يحدث شيء"></label>
    <label>تفسير بديل واقعي للإحساس<input class="in" name="alt" maxlength="200" placeholder="مثال: الأدرينالين يسرّع القلب، وهذا آمن"></label>
    <label>ماذا سأفعل إن حدثت مرة أخرى؟<input class="in" name="cope" maxlength="160" placeholder="مثال: أبقى، أتنفّس ببطء، وأدع الموجة تمرّ"></label>
    <label>كم أصدّق الفكرة الكارثية بعد التمرين؟ <b class="rv1">40</b>%<input type="range" name="b2" min="0" max="100" step="5" value="40"></label>
    <div class="row"><button class="btn p" type="submit">${ic('check')} احفظ</button><button class="btn ghost" type="button" id="rsprint">${ic('print')} طباعة</button></div></form>
    ${L.length ? `<div class="card"><h3>تمارين سابقة</h3>${L.slice(-5).reverse().map(x => `<div class="prgoal"><b>${esc(x.t)}</b><div class="prbar"><i style="width:${x.b2}%;background:linear-gradient(90deg,#10B981,#2563EB)"></i></div><small>${x.b1}% ← ${x.b2}%</small></div>`).join('')}</div>` : ''}`; },
  plan: () => { const r = st('res'); return `<div class="card"><h2 style="margin-top:0">البروتوكول المقترح (8–12 أسبوعاً)</h2>${r ? `<p>مستواك: <b>${r.level}</b>.</p>` : '<p class="muted">أكمل التقييم ليتكيّف البروتوكول مع نتيجتك.</p>'}
    <ol class="pplan">${[['التثقيف وحلقة الهلع', 'افهم النوبة', 'learn'], ['التنفّس البطيء والسفرولوجيا', 'تهدئة الجسد يومياً', 'mind-body', 'sophro'], ['يوميات النوبات', 'سجّل كل نوبة لتكشف المحفّزات', 'diary'], ['إعادة الهيكلة المعرفية', 'تحدَّ التفسير الكارثي', 'rs'], ['التعرّض الداخلي', 'صادِق الأحاسيس تدريجياً', 'ie'], ['التعرّض للمواقف', 'سلّم التعرّض للأماكن المتجنَّبة', 'cbt', 'cx'], ['المشي في الطبيعة (PSY SORTIE)', 'تعرّض لطيف وحركة', 'groups'], ['الوقاية من الانتكاس', 'خطة لما بعد البرنامج', 'cbt', 'c9']].map((s, i) => `<li style="--n:${i}"><a href="#${TABS.some(t => t[0] === s[2]) ? 'anx' : s[2]}" ${TABS.some(t => t[0] === s[2]) ? `data-axtab="${s[2]}"` : s[3] ? `data-sec="${s[3]}"` : ''}><b>${s[0]}</b><small>${s[1]}</small></a></li>`).join('')}</ol>
    <div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلسة متابعة</a><a class="btn ghost" href="#me">مساحتي العلاجية</a></div></div>`; }
};
function card(r) {
  return `<div class="card prres c-${r.color}"><span class="kicker">نتيجتك الاستكشافية</span><h2 style="margin:2px 0">${r.level}</h2><p class="small muted">GAD-7: ${r.gad}/21${r.pa ? ` · أعراض النوبة: ${r.sym}/13 · ${r.freqT}` : ''} · أقوى عامل ضغط: ${esc(r.cine)}</p>
    <ul class="dsm">${r.notes.map(n => `<li>${n}</li>`).join('')}</ul>
    ${!r.med && r.pa ? `<p class="safety small" style="margin:8px 0">قبل البدء: افحص عند طبيب لاستبعاد سبب عضوي (القلب، الغدّة الدرقية…)، خاصة إذا كان الألم في الصدر جديداً.</p>` : ''}
    <p class="small muted">تقييم استكشافي وفق معايير DSM-5-TR وليس تشخيصاً؛ التشخيص يتمّ في مقابلة مع مختص.</p></div>`;
}
function score(d) {
  const g = (GAD && GAD.items || []).map((_, i) => d.get('g' + i)); if (g.some(v => v == null) || d.get('pa') == null) return null;
  const gad = g.reduce((a, b) => a + +b, 0), pa = d.get('pa') === '1', sym = d.getAll('sym').length, full = pa && sym >= 4, unexp = d.get('unexp') === '1', after1m = !!d.get('worry') || !!d.get('change'), ago = d.getAll('ago').length, freq = +d.get('freq') || 0;
  const notes = []; let level, color;
  if (full && unexp && after1m) { level = 'مؤشرات اضطراب الهلع'; color = 'purple'; notes.push('نوبات هلع كاملة (4 أعراض أو أكثر)، بعضها غير متوقّع، مع قلق أو تغيّر في السلوك لمدة شهر: هذا يطابق المعايير الأساسية لاضطراب الهلع في DSM-5-TR.'); }
  else if (full) { level = 'نوبات هلع'; color = 'purple'; notes.push('تعيش نوبات هلع كاملة. نوبات الهلع قد ترافق اضطرابات أخرى (قلق اجتماعي، رهاب…) ولا تعني بالضرورة اضطراب الهلع.'); }
  else if (pa) { level = 'نوبات محدودة الأعراض'; color = 'orange'; notes.push('نوبات بأقل من 4 أعراض: «نوبات محدودة الأعراض»، ويمكن العمل عليها بنفس الأدوات.'); }
  else { level = gad >= 15 ? 'قلق مرتفع' : gad >= 10 ? 'قلق متوسط' : gad >= 5 ? 'قلق خفيف' : 'قلق ضئيل'; color = gad >= 15 ? 'purple' : gad >= 10 ? 'orange' : gad >= 5 ? 'blue' : 'green'; }
  if (pa && gad >= 10) notes.push(`يرافقها قلق عام ${gad >= 15 ? 'مرتفع' : 'متوسط'} (GAD-7 = ${gad}).`); else if (!pa) notes.push(`GAD-7 = ${gad}: ${gad >= 10 ? 'يُنصح بتقييم مع مختص.' : 'تابع بأدوات الوقاية.'}`);
  if (ago >= 2) notes.push('تجنّب موقفين أو أكثر: قد تكون هناك مؤشرات رهاب الساح (Agoraphobia)، ويُعالج بالتعرّض المتدرّج.');
  const cine = CINE.map(c => [c[1], +d.get('c' + c[0]) || 0]).sort((a, b) => b[1] - a[1])[0];
  if (cine[1] >= 2) notes.push(`أقوى عامل ضغط لديك: «${cine[0]}». سنعمل عليه في إعادة الهيكلة وخطة التعرّض.`);
  return { at: new Date().toISOString(), gad, pa, sym, freq, freqT: ['نوبة واحدة في الشهر', '2–3 نوبات في الشهر', 'نوبة أسبوعياً', 'عدة نوبات أسبوعياً'][freq], unexp, after1m, ago, level, color, notes, cine: cine[0], med: !!d.get('med') };
}

V.anx = () => head() + `<section class="band" style="padding-top:16px"><div class="wrap"><div class="prtop"><p class="small muted" style="margin:0">${ic('lock')} بياناتك تبقى على جهازك.</p><button class="btn sos" type="button" id="axsos">نوبة الآن؟ اضغط هنا</button></div>
  <div class="prtabs fqtabs" id="axtabs">${TABS.map(t => `<button type="button" data-axtab="${t[0]}" class="${t[0] === (st('tab') || 'learn') ? 'on' : ''}">${ic(t[2])}<span>${t[1]}</span></button>`).join('')}</div><div id="axview" class="prview"></div></div></section>`;

let timers = [];
function show(tab) {
  timers.forEach(clearInterval); timers = []; put('tab', tab);
  $$('#axtabs button').forEach(b => b.classList.toggle('on', b.dataset.axtab === tab)); const v = $('#axview'); v.innerHTML = views[tab](); v.classList.remove('grow'); void v.offsetWidth; v.classList.add('grow');
  if (tab === 'test') { $$('input[name=pa]').forEach(r => r.onchange = () => { $('#axp').hidden = !(r.value === '1' && r.checked); });
    $('#axf').onsubmit = e => { e.preventDefault(); const r = score(new FormData(e.target)); if (!r) return $('#axerr').textContent = 'أجب عن أسئلة GAD-7 وسؤال النوبة.'; put('res', r); T.hook('results', { scale: 'ANX-PANIC', total: r.gad, max: 21, label: r.level, panic: r.pa, symptoms: r.sym }); T.sfx && T.sfx('chime'); show('test'); setTimeout(() => { const c = $('.prres'); c && c.scrollIntoView({ behavior: 'smooth' }); }, 150); }; }
  if (tab === 'diary') { const f = $('#dyf'); $('[name=peak]', f).oninput = e => $('#dyiv').textContent = e.target.value;
    f.onsubmit = e => { e.preventDefault(); const d = new FormData(f), L = st('diary') || []; L.push({ at: new Date().toISOString(), place: (d.get('place') || '').trim(), dur: +d.get('dur') || 0, peak: +d.get('peak'), sym: d.getAll('sym'), th: (d.get('th') || '').trim(), did: (d.get('did') || '').trim(), exp: !!d.get('exp') }); put('diary', L.slice(-200)); T.hook('exercises', { kind: 'panic-diary', peak: +d.get('peak'), symptoms: d.getAll('sym').length }); T.toast('سُجّلت النوبة ✓'); T.sfx && T.sfx('pop'); show('diary'); };
    const pr = $('#dyprint'); if (pr) pr.onclick = () => T.printDoc('يوميات النوبات', T.sheetHead('يوميات نوبات الهلع', 'للمتابعة مع الأخصائي') + `<table><tr><th>التاريخ</th><th>المكان</th><th>المدة</th><th>الشدّة</th><th>الأعراض</th><th>الفكرة الكارثية</th><th>ماذا فعلت</th></tr>${(st('diary') || []).slice(-25).map(d => `<tr><td>${new Date(d.at).toLocaleDateString('ar-DZ')}</td><td>${esc(d.place)}</td><td class="c">${d.dur} د</td><td class="c">${d.peak}/10</td><td>${d.sym.map(i => SYM[+i]).join('، ')}</td><td>${esc(d.th)}</td><td>${esc(d.did)}</td></tr>`).join('')}</table>`, 'panic-diary'); }
  if (tab === 'ie') { $$('[data-ie]').forEach(b => b.onclick = () => { const e = IE.find(x => x[0] === b.dataset.ie); let t = e[3]; const el = $('#iet-' + e[0]); b.disabled = true; el.classList.add('run'); T.sfx && T.sfx('rise');
      const iv = setInterval(() => { t--; el.textContent = t; if (t <= 0) { clearInterval(iv); el.classList.remove('run'); el.textContent = '✓'; b.disabled = false; $('#ier-' + e[0]).hidden = false; T.sfx && T.sfx('chime'); } }, 1000); timers.push(iv); });
    $$('[data-iea],[data-ies]').forEach(r => r.oninput = () => { r.previousElementSibling.textContent = r.value; });
    $$('[data-iesave]').forEach(b => b.onclick = () => { const k = b.dataset.iesave, R = st('ie') || {}, o = R[k] || { n: 0 }; R[k] = { a: +$(`[data-iea="${k}"]`).value, s: +$(`[data-ies="${k}"]`).value, n: o.n + 1, at: new Date().toISOString() }; put('ie', R); T.hook('exercises', { kind: 'interoceptive', ex: k, anxiety: R[k].a, similarity: R[k].s }); T.toast('سُجّلت المحاولة ✓'); show('ie'); }); }
  if (tab === 'rs') { const f = $('#rsf'); $('[name=b1]', f).oninput = e => $('.rv0', f).textContent = e.target.value; $('[name=b2]', f).oninput = e => $('.rv1', f).textContent = e.target.value;
    const read = () => { const d = new FormData(f); return { t: (d.get('t') || '').trim(), b1: +d.get('b1'), ev: (d.get('ev') || '').trim(), alt: (d.get('alt') || '').trim(), cope: (d.get('cope') || '').trim(), b2: +d.get('b2'), at: new Date().toISOString() }; };
    f.onsubmit = e => { e.preventDefault(); const r = read(); if (!r.t) return T.toast('اكتب الفكرة الكارثية'); const L = st('rs') || []; L.push(r); put('rs', L.slice(-50)); T.hook('exercises', { kind: 'panic-restructuring', before: r.b1, after: r.b2 }); T.sfx && T.sfx('chime'); show('rs'); };
    $('#rsprint').onclick = () => { const r = read(); T.printDoc('إعادة هيكلة الفكرة الكارثية', T.sheetHead('إعادة هيكلة الفكرة الكارثية', 'العلاج المعرفي للهلع') + `<table>${[['الفكرة الكارثية', r.t], ['التصديق قبل', r.t ? r.b1 + '%' : ''], ['الأدلة', r.ev], ['التفسير البديل', r.alt], ['ماذا سأفعل', r.cope], ['التصديق بعد', r.t ? r.b2 + '%' : '']].map(x => `<tr><th style="width:30%">${x[0]}</th><td>${esc(x[1]) || '<div class="ln"></div>'}</td></tr>`).join('')}</table>`, 'panic-restructuring'); }; }
}
function sosPanic() {
  T.modal(`<div class="sosm"><h2>${ic('shield')} هذه نوبة هلع… وستمرّ</h2><p>ما تشعر به مزعج جداً، لكنه استجابة إنذار في الجسم. تبلغ ذروتها خلال دقائق ثم تهدأ.</p><div class="bball on" id="psb" style="margin:8px auto"><span id="pst">شهيق…</span></div>
    <ol class="sossteps"><li><b>لا تهرب</b>: ابقَ حيث أنت إن كان المكان آمناً، واجلس.</li><li><b>تنفّس ببطء</b> مع الدائرة: الزفير أطول من الشهيق.</li><li><b>سمِّ</b> 5 أشياء تراها، 4 تلمسها، 3 تسمعها.</li><li><b>قل لنفسك</b>: «هذا هلع، ليس خطراً، وسيمرّ».</li></ol>
    <p class="small muted">إذا كانت هذه أول نوبة، أو الألم في الصدر جديداً أو مختلفاً، توجّه إلى أقرب مصلحة استعجالات. ${esc(S.emergency)}</p>
    <div class="row" style="justify-content:center"><button class="btn p sm" type="button" id="psok">${ic('check')} هدأت النوبة — سجّلها</button></div></div>`, true);
  const b = $('#psb'); let ex = false; const iv = setInterval(() => { if (!document.body.contains(b)) return clearInterval(iv); ex = !ex; b.classList.toggle('ex', ex); $('#pst').textContent = ex ? 'زفير…' : 'شهيق…'; }, 5000);
  $('#psok').onclick = () => { clearInterval(iv); T.closeModal(); T.hook('exercises', { kind: 'panic-sos' }); location.hash = '#anx'; setTimeout(() => show('diary'), 300); };
  T.sfx && T.sfx('soft');
}
after.anx = () => { $('#axsos').onclick = sosPanic; $('#axtabs').onclick = e => { const b = e.target.closest('[data-axtab]'); if (b) { show(b.dataset.axtab); T.sfx && T.sfx('whoosh'); } };
  $('#axview').addEventListener('click', e => { const a = e.target.closest('a[data-axtab]'); if (a) { e.preventDefault(); show(a.dataset.axtab); } }); show(st('tab') || 'learn'); if (st('sosNow')) { put('sosNow', 0); setTimeout(sosPanic, 200); } };
document.addEventListener('click', e => { const a = e.target.closest('[data-axgo]'); if (a) { put('tab', a.dataset.axgo); if (a.hasAttribute('data-axsos')) put('sosNow', 1); } });

/* dedicated home section (before the recovery hubs) + services card */
const ph = V.home; V.home = () => { const h = ph(), sec = `<section class="band axhub" id="axhub"><div class="wrap"><div class="axg">
  <div class="rv"><span class="kicker" style="color:var(--blue)">قسم خاص · القلق ونوبات الهلع</span><h2>نوبة الهلع مخيفة… لكنها ليست خطيرة</h2><p class="muted">افهم حلقة الهلع، قِس ما تعيشه بدقّة وفق DSM-5-TR، وتعلّم أن تبقى حتى تمرّ الموجة: يوميات النوبات، التعرّض الداخلي، وإعادة الهيكلة.</p>
    <div class="row"><a class="btn sos" href="#anx" data-axgo="learn" data-axsos>نوبة الآن؟</a><a class="btn p" href="#anx" data-axgo="test">${ic('compass')} قيّم قلقك ونوباتك</a></div></div>
  <div class="axcards rv">${[['bulb', 'حلقة الهلع', 'learn'], ['compass', 'تقييم DSM-5-TR', 'test'], ['doc', 'يوميات النوبات', 'diary'], ['pulse', 'التعرّض الداخلي', 'ie'], ['layers', 'إعادة الهيكلة', 'rs'], ['grid', 'البروتوكول', 'plan']].map((x, i) => `<a href="#anx" data-axgo="${x[2]}" class="axc" style="--n:${i}">${ic(x[0])}<b>${x[1]}</b></a>`).join('')}</div></div></div></section>`;
  return h.includes('<section class="band prhub"') ? h.replace('<section class="band prhub"', sec + '<section class="band prhub"') : h.replace('<section class="band ttree"', sec + '<section class="band ttree"'); };
const psv = V.services; V.services = () => psv().replace('<a class="card rv recsv grpsv" href="#groups">', `<a class="card rv recsv" href="#anx" style="background:linear-gradient(135deg,#EAF4FD,#fff)">${T.icBox('pulse', 'blue')}<div><h3 style="margin:0">برنامج القلق ونوبات الهلع</h3><p class="small muted" style="margin:4px 0 0">تقييم دقيق، يوميات النوبات، التعرّض الداخلي، وإعادة الهيكلة.</p></div></a><a class="card rv recsv grpsv" href="#groups">`);
})();
