/* Addiction recovery path: warm, non-judgmental guide for the person and the family, in 3 phases */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const PH = [
  { k: 'p1', n: '1', t: 'قبل زيارة المختص', s: 'التحضير والخطوات الأولى', c: 'blue', i: 'compass',
    self: [
      ['القرار دون جلد الذات', 'التردّد طبيعي: جزء منك يريد التغيير وجزء يخاف منه. لست مطالباً بأن تكون «جاهزاً تماماً»؛ يكفي أن تكون مستعداً لخطوة صغيرة. اكتب سببين يدفعانك للتغيير وما الذي تخشى فقدانه، وخذ القائمة معك إلى الجلسة.'],
      ['فحص طبي شامل أولاً', 'قبل بدء العلاج النفسي أو الطبي، زُر طبيباً عاماً لفحص شامل وتحاليل دموية عامة: وظائف الكبد والكلى، تعداد الدم، الفيتامينات (مثل B12 وD وحمض الفوليك)، والفحص البيولوجي العام، وأيّ تحاليل أخرى يراها الطبيب مناسبة لوضعك. هذا يستبعد المضاعفات العضوية ويجعل الخطة أكثر أماناً.'],
      ['لا توقف فجأة دون استشارة', 'التوقف المفاجئ عن بعض المواد (مثل الكحول والمهدّئات من نوع البنزوديازيبين) قد يسبّب أعراض انسحاب خطيرة. أخبر الطبيب بما تتناوله وبالكمية بصدق، ليخطّط معك للتوقف بأمان.'],
      ['دوّن محفّزاتك اليومية', 'لمدة أسبوع، سجّل متى تشتدّ الرغبة: الوقت، المكان، الأشخاص، وما كنت تشعر به. هذا السجل كنز للجلسة الأولى، ويمكنك استعمال الأداة أدناه.']],
    family: [
      ['اختر الوقت المناسب للحوار', 'تحدّث في لحظة هدوء، حين لا يكون تحت تأثير المادة ولا في ذروة غضب. اختر مكاناً خاصاً ووقتاً كافياً.'],
      ['تكلّم بلغة «أنا» بدل اللوم', 'قل: «أنا قلق عليك لأني لاحظت أنك لا تنام وتغيب كثيراً» بدل «أنت مدمن وخرّبت حياتك». تجنّب الألقاب والمقارنات والتهديد؛ الهدف أن يبقى باب الكلام مفتوحاً.'],
      ['أمّن البيئة المنزلية', 'احفظ الأدوية في مكان مغلق، وانتبه للمال والأشياء القابلة للبيع، وأبعد ما قد يشكّل خطراً. هذا ليس عقاباً بل حماية للجميع.'],
      ['شجّع على طلب المساعدة دون صدام', 'اعرض المساعدة بشكل ملموس: «وجدت أخصائياً، هل تريد أن أحجز لك أو أرافقك؟». إن رفض، لا تيأس؛ أعد العرض لاحقاً بهدوء. يمكنك أنت أيضاً أن تبدأ باستشارة للأهل، فالبحث يبيّن أن تدريب الأسرة يزيد احتمال دخول الشخص في العلاج.']] },
  { k: 'p2', n: '2', t: 'أثناء رحلة العلاج', s: 'الالتزام والتدخّل السلوكي', c: 'green', i: 'leaf',
    self: [
      ['فهم الرغبة الملحّة (Craving)', 'الرغبة تأتي كموجة: ترتفع، تبلغ ذروتها، ثم تنخفض وحدها خلال دقائق إذا لم نستجب لها. في العلاج المعرفي السلوكي نتعلّم «ركوب الموجة»: نلاحظها، نسمّيها، ونتنفّس معها حتى تمرّ. جرّب أداة الموجة أدناه.'],
      ['الأفكار التي تفتح الباب', 'أفكار مثل «مرة واحدة فقط لن تضرّ» أو «أستحق هذا بعد يوم صعب» تسمّى أفكاراً مُبيحة. نتعلّم في الجلسات أن نلتقطها ونفحصها ونردّ عليها بأفكار أكثر واقعية.'],
      ['روتين يومي بديل', 'الفراغ والملل من أقوى المحفّزات. نبني معاً يوماً فيه نوم منتظم، حركة، أنشطة ممتعة، وأشخاص داعمون، ونخطّط مسبقاً للأوقات والأماكن عالية الخطورة.'],
      ['النفسي والطبي معاً', 'المتابعة النفسية تتكامل مع المتابعة الطبية. عند الحاجة نوجّهك إلى طبيب مختص في الإدمان أو مصلحة علاج الإدمان القريبة، خاصة لإدارة الانسحاب أو العلاج الدوائي المساعد.']],
    family: [
      ['دعم متوازن', 'شجّع كل خطوة إيجابية ولو صغيرة، وعبّر عن تقديرك لها. التقدير يقوّي السلوك أكثر من النقد.'],
      ['لا حماية مفرطة ولا رقابة خانقة', 'لا تغطِّ على نتائج التعاطي (كدفع ديونه أو الكذب لأجله)، ولا تحوّل البيت إلى سجن تفتيش. ضع حدوداً واضحة وهادئة واحترمها.'],
      ['اعتنِ بنفسك أيضاً', 'مرافقة شخص في التعافي متعبة. خذ وقتاً لنفسك، وتحدّث مع شخص تثق به، ولا تتردّد في طلب استشارة خاصة بك.']] },
  { k: 'p3', n: '3', t: 'بعد العلاج والوقاية من الانتكاس', s: 'المتابعة المستمرة', c: 'purple', i: 'shield',
    self: [
      ['علامات الإنذار المبكر', 'الانتكاس يبدأ عادة قبل التعاطي بأيام: عزلة، توتر، قلّة نوم، إهمال الروتين، أو التفكير المتكرّر في المادة. انتبه أيضاً لحالات «جائع، غاضب، وحيد، متعب».'],
      ['زلّة لا تعني انهياراً', 'إن حدثت زلّة، فهي معلومة نتعلّم منها لا دليل فشل. توقّف، اطلب المساعدة بسرعة، وحلّل ما حدث مع الأخصائي.'],
      ['إدارة الضغوط وشبكة الدعم', 'حدّد ثلاث طرق صحية لتخفيف الضغط، وثلاثة أشخاص يمكنك الاتصال بهم في لحظة صعبة.'],
      ['جلسات متابعة دورية', 'نتّفق معاً على جدول متابعة (مثلاً جلسة شهرية لبضعة أشهر ثم أقلّ تواتراً) للحفاظ على التعافي على المدى الطويل.']],
    family: [
      ['ثق تدريجياً', 'إعادة بناء الثقة تأخذ وقتاً. لاحظ الأفعال المستمرة، وعبّر عن ثقتك حين تراها.'],
      ['تعرّف على علامات الإنذار', 'تغيّر مفاجئ في النوم أو المزاج أو الرفقة قد يكون إشارة. تحدّث عنها بهدوء كملاحظة، لا كاتهام.'],
      ['شارك في خطة الوقاية', 'اسأله كيف يمكنك أن تساعد إذا ظهرت علامات الإنذار، واتفقا على ذلك مسبقاً.']] }
];
const who = () => T.store.get('rec_who') === 'family' ? 'family' : 'self';

const triggerTool = () => `<div class="card rtool"><h3>${ic('doc')} سجلّ المحفّزات</h3><div class="rtin"><input id="rtw" maxlength="60" placeholder="متى وأين؟"><input id="rtf" maxlength="40" placeholder="ماذا كنت أشعر؟"><label class="small">الشدّة <b id="rtv">5</b>/10<input id="rti" type="range" min="0" max="10" value="5"></label><button class="btn o sm" id="rtadd" type="button">أضف</button></div><ul class="rtl" id="rtl"></ul></div>`;
const waveTool = () => `<div class="card rtool rwave"><h3>${ic('wind')} ركوب موجة الرغبة</h3><p class="small muted">حين تأتي الرغبة: اضغط ابدأ، تنفّس مع الموجة، ولاحظ كيف ترتفع ثم تهبط.</p><svg viewBox="0 0 300 120" aria-hidden="true"><path id="rwp" d="M0 100 C60 100 90 20 150 20 S240 100 300 100" fill="none" stroke="#E3ECF6" stroke-width="10" stroke-linecap="round"/><path id="rwf" d="M0 100 C60 100 90 20 150 20 S240 100 300 100" fill="none" stroke="${HEX.blue}" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><circle id="rwd" r="9" fill="${HEX.orange}" cx="0" cy="100"/></svg><p class="rwmsg" id="rwm">الموجة تمرّ دائماً.</p><div class="row"><button class="btn g sm" id="rwgo" type="button">ابدأ (3 دقائق)</button><button class="btn ghost sm" id="rwstop" type="button">إيقاف</button></div></div>`;
const planTool = () => `<div class="card rtool" id="rp3"><h3>${ic('shield')} خطّتي للوقاية من الانتكاس</h3><div class="grid two"><label>علامات الإنذار عندي<textarea id="rpa" rows="3" placeholder="مثال: أسهر كثيراً، أبتعد عن العائلة…"></textarea></label><label>ماذا أفعل حينها؟<textarea id="rpb" rows="3" placeholder="مثال: أتصل بشخص داعم، أخرج للمشي…"></textarea></label><label>أشخاص أتصل بهم (أسماء فقط)<textarea id="rpc" rows="2"></textarea></label><label>أماكن ومواقف أتجنّبها<textarea id="rpd" rows="2"></textarea></label></div><div class="row"><button class="btn p sm" id="rpsave" type="button">${ic('check')} احفظ</button><button class="btn ghost sm" id="rpprint" type="button">${ic('print')} اطبع</button></div></div>`;

V.recovery = () => {
  const w = who();
  return T.head('مسار التعافي من الإدمان', 'مسار التعافي', 'دليل هادئ ومتعاطف للمعني بالأمر ولأسرته: خطوة بخطوة، من القرار إلى الحفاظ على التعافي.') + `
<section class="band rhero"><div class="wrap">
  <p class="rlead">الإدمان ليس ضعفاً في الأخلاق ولا عاراً، بل صعوبة يمكن علاجها. ونحن هنا لنرافقك، لا لنحكم عليك.</p>
  <div class="rwho" role="tablist"><button type="button" data-w="self" class="${w === 'self' ? 'on' : ''}">${ic('heart')} أنا المعني بالأمر</button><button type="button" data-w="family" class="${w === 'family' ? 'on' : ''}">${ic('shield')} أنا من الأسرة (أمّ، أب، أخ…)</button></div>
  <div class="rtrack">${PH.map((p, i) => `<a href="#recovery" data-sec="${p.k}" class="rstep c-${p.c}" style="--n:${i}"><span>${p.n}</span><b>${p.t}</b><small>${p.s}</small></a>`).join('')}<i class="rline"></i></div>
</div></section>
<section class="band"><div class="wrap">${PH.map(p => `<div class="rphase c-${p.c}" id="${p.k}"><div class="rph"><span class="rnum">${p.n}</span><div><span class="kicker">المرحلة ${p.n}</span><h2>${p.t}</h2><p class="muted" style="margin:0">${p.s}</p></div></div>
  <div class="rcards">${p[w].map((c, i) => `<details class="rcard" style="--n:${i}"${i === 0 ? ' open' : ''}><summary><b>${esc(c[0])}</b><span class="fqp" aria-hidden="true"></span></summary><p>${esc(c[1])}</p></details>`).join('')}</div>
  ${p.k === 'p1' && w === 'self' ? triggerTool() : ''}${p.k === 'p2' ? waveTool() : ''}${p.k === 'p3' && w === 'self' ? planTool() : ''}
  ${p.k === 'p1' ? `<div class="row" style="margin-top:12px"><a class="btn ghost sm" href="#test-audit">${ic('scale')} اختبار AUDIT (الكحول)</a><a class="btn o sm" href="#services">${ic('chat')} ${w === 'family' ? 'احجز استشارة للأهل' : 'احجز جلسة سرّية'}</a></div>` : ''}</div>`).join('')}
  <div class="safety"><h3>${ic('shield')} في حالة الخطر</h3><p style="margin:0">${esc(S.emergency)} وإذا فقد شخص وعيه أو صعب عليه التنفّس بعد التعاطي، توجّهوا فوراً إلى أقرب مصلحة استعجالات.</p></div>
  <p class="small muted">هذا الدليل للتثقيف والمرافقة ولا يعوّض التقييم الطبي والنفسي الفردي. ${esc(B.person)} — ${esc(B.title)}</p>
</div></section>`;
};
after.recovery = () => {
  $('.rwho').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; T.store.set('rec_who', b.dataset.w); T.sfx && T.sfx('pop'); T.route(); };
  /* trigger diary */
  if ($('#rtl')) {
    let L = T.store.get('rec_trig') || [];
    const paint = () => { $('#rtl').innerHTML = L.length ? L.slice().reverse().map(x => `<li><b style="--c:${x.i >= 7 ? HEX.purple : x.i >= 4 ? HEX.orange : HEX.green}">${x.i}</b><span>${esc(x.w)}${x.f ? ' · ' + esc(x.f) : ''}</span><small>${new Date(x.at).toLocaleDateString('ar-DZ')}</small></li>`).join('') : '<li class="muted small">لا تسجيلات بعد.</li>'; };
    $('#rti').oninput = e => { $('#rtv').textContent = e.target.value; };
    $('#rtadd').onclick = () => { const w = $('#rtw').value.trim(); if (!w) return; L.push({ w, f: $('#rtf').value.trim(), i: +$('#rti').value, at: new Date().toISOString() }); T.store.set('rec_trig', L.slice(-50)); $('#rtw').value = ''; $('#rtf').value = ''; paint(); T.sfx && T.sfx('pop'); };
    paint();
  }
  /* craving wave */
  if ($('#rwgo')) {
    let raf = 0, t0 = 0; const D = 180000, path = $('#rwp'), len = path.getTotalLength();
    const msgs = ['لاحظ الرغبة دون أن تطيعها.', 'سمِّها: «هذه رغبة، وستمرّ».', 'تنفّس ببطء: شهيق 4… زفير 6.', 'الموجة في ذروتها الآن… وستهبط.', 'لاحظ كيف تخفّ تدريجياً.', 'أحسنت. الموجة مرّت وأنت بقيت.'];
    const step = now => { const p = Math.min(1, (now - t0) / D), pt = path.getPointAtLength(p * len); $('#rwd').setAttribute('cx', pt.x); $('#rwd').setAttribute('cy', pt.y); $('#rwf').style.strokeDashoffset = 1 - p; const m = msgs[Math.min(msgs.length - 1, Math.floor(p * msgs.length))]; if ($('#rwm').textContent !== m) { $('#rwm').textContent = m; T.sfx && T.sfx('soft'); } if (p < 1) raf = requestAnimationFrame(step); else { T.sfx && T.sfx('chime'); T.hook('exercises', { kind: 'urge-surfing', minutes: 3 }); } };
    $('#rwgo').onclick = () => { cancelAnimationFrame(raf); t0 = performance.now(); raf = requestAnimationFrame(step); };
    $('#rwstop').onclick = () => { cancelAnimationFrame(raf); };
    window.addEventListener('hashchange', () => cancelAnimationFrame(raf), { once: true });
  }
  /* relapse-prevention plan */
  if ($('#rpsave')) {
    const P = T.store.get('rec_plan') || {}; ['a', 'b', 'c', 'd'].forEach(k => { $('#rp' + k).value = P[k] || ''; });
    const get = () => ({ a: $('#rpa').value.trim(), b: $('#rpb').value.trim(), c: $('#rpc').value.trim(), d: $('#rpd').value.trim(), at: new Date().toISOString() });
    $('#rpsave').onclick = () => { T.store.set('rec_plan', get()); T.toast('حُفظت خطّتك ✓'); T.sfx && T.sfx('chime'); };
    $('#rpprint').onclick = () => { const p = get(); T.printDoc('خطّتي للوقاية من الانتكاس', T.sheetHead('خطّتي للوقاية من الانتكاس', 'مسار التعافي') + `<h2>علامات الإنذار</h2><p>${esc(p.a)}</p><h2>ماذا أفعل حينها؟</h2><p>${esc(p.b)}</p><h2>أشخاص أتصل بهم</h2><p>${esc(p.c)}</p><h2>أماكن ومواقف أتجنّبها</h2><p>${esc(p.d)}</p><p>${esc(S.emergency)}</p>`, 'relapse-plan'); };
  }
};

/* entry points: home band + services page card */
const ph = V.home;
V.home = () => ph().replace('<section class="band bband">', `<section class="band recband"><div class="wrap card rv rcall"><div class="ric">${ic('shield')}</div><div><span class="kicker" style="color:var(--green)">مسار التعافي من الإدمان</span><h2 style="margin:4px 0">للمعني بالأمر ولأسرته: دليل خطوة بخطوة، بلا لوم</h2><p class="muted" style="margin:0 0 12px">قبل زيارة المختص، أثناء العلاج، وبعده للوقاية من الانتكاس.</p><div class="row"><a class="btn g" href="#recovery" data-rw="self">أنا المعني بالأمر</a><a class="btn ghost" href="#recovery" data-rw="family">أنا من الأسرة</a></div></div></div></section><section class="band bband">`);
document.addEventListener('click', e => { const a = e.target.closest('[data-rw]'); if (a) T.store.set('rec_who', a.dataset.rw); });
const ps = V.services;
V.services = () => ps().replace('<div class="grid two" style="margin-top:26px">', `<a class="card rv recsv" href="#recovery">${T.icBox('shield', 'green')}<div><h3 style="margin:0">مسار التعافي من الإدمان</h3><p class="small muted" style="margin:4px 0 0">دليل للمعني ولأسرته قبل الجلسة الأولى وأثناء العلاج وبعده.</p></div></a><div class="grid two" style="margin-top:26px">`);
})();
