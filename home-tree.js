/* Home as an interactive site tree: everything reachable from the home page, organised by category and by DSM-5-TR chapter */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const L = (t, d, r, i, sec) => ({ t, d, r, i, sec });

/* DSM-5-TR chapters (order of the manual) → our scales */
const DSM = [
  ['1', 'اضطرابات النمو العصبي', 'فرط الحركة وتشتّت الانتباه، طيف التوحّد، صعوبات التعلّم', ['asrs', 'snap-iv', 'nichq-vanderbilt']],
  ['4', 'الاضطرابات الاكتئابية', 'الاكتئاب الجسيم، الاكتئاب المستمر، الاكتئاب المحيط بالولادة', ['phq-9', 'ces-d', 'epds', 'gds-15']],
  ['5', 'اضطرابات القلق', 'القلق المعمّم، الرهاب الاجتماعي، الهلع، قلق الانفصال', ['gad-7', 'ham-a', 'lsas', 'scared']],
  ['6', 'الوسواس القهري والاضطرابات المرتبطة به', 'الأفكار الوسواسية والأفعال القهرية', ['y-bocs']],
  ['7', 'الاضطرابات المرتبطة بالصدمة والضغوط', 'كرب ما بعد الصدمة، اضطرابات التكيّف', ['pcl-5', 'ies-r', 'ace']],
  ['9', 'الأعراض الجسدية والاضطرابات المرتبطة بها', 'أعراض جسدية مع انشغال وقلق مفرط بالصحة', ['phq-15']],
  ['12', 'اضطرابات النوم واليقظة', 'الأرق وصعوبات النوم', ['isi']],
  ['16', 'الاضطرابات المرتبطة بالمواد والإدمان', 'الكحول، المواد، والسلوكيات الإدمانية', ['audit']],
  ['17', 'الاضطرابات العصبية المعرفية', 'التدهور المعرفي والخرف', ['mini-cog']],
  ['18', 'اضطرابات الشخصية', 'النموذج البديل: السمات المرضية للشخصية', ['pid-5']],
  ['—', 'حالات أخرى محلّ اهتمام إكلينيكي', 'السلوك الانتحاري (تقييم الخطر)، الضغط المهني', ['c-ssrs', 'cbi']],
  ['+', 'أبعاد عابرة للتشخيص (ليست اضطرابات)', 'الضغط العام، تقدير الذات، التعلّق، التنظيم الانفعالي، الصمود، جودة الحياة، السمات', ['dass-21', 'ders-18', 'ecr-s', 'rses', 'gses', 'brs', 'whoqol-bref', 'sdq', 'ipip-big-five-50', 'hexaco-60', 'oejts']]
];

const BR = [
  { k: 'help', c: 'orange', i: 'heart', t: 'أحتاج مساعدة', s: 'جلسات ودعم فوري', leaves: [
    L('ابدأ هنا', 'سؤال واحد نوجّهك به إلى ما يناسبك', '#start', 'compass'),
    L('مسار التعافي من الإدمان', 'للمعني ولأسرته: قبل العلاج وأثناءه وبعده', 'recovery', 'shield'),
    L('برنامج التعافي من الاستعمال الإشكالي للإباحية', 'تقييم سرّي، 90 يوماً، SOS، مختبر التخطيط', 'pr', 'shield'),
    L('برنامج التعافي من المخدّرات', 'الحشيش، البريغابالين، الكحول، المهدّئات', 'sub', 'shield'),
    L('القلق ونوبات الهلع', 'تقييم DSM-5-TR، يوميات، تعرّض داخلي', 'anx', 'pulse'),
    L('الكتيّبات التفاعلية', 'تملؤها على هاتفك أو تحمّلها PDF قابلاً للملء', 'ib', 'book'),
    L('فرط الحركة وتشتّت الانتباه (ADHD)', 'لكل الأعمار: قياس قبل وأثناء وبعد، الأولياء والمدرسة', 'adhd', 'pulse'),
    L('مساحتي', 'مساري العلاجي وما أنجزته', 'me', 'lock'),
    L('الجلسات النفسية أونلاين', 'فردية، زوجية، للأطفال والمراهقين، الإدمان', 'services', 'chat'),
    L('Nature & Psychology', 'خرجات نفسية في الطبيعة: كل خرجة تجربة مختلفة', 'nature', 'leaf'),
    L('الجلسات الجماعية', 'BAC / BEM، الأولياء، ومجموعات PSY SORTIE', 'groups', 'layers'),
    L('الملّاح الذكي', 'أربع أسئلة… وخريطة طريق شخصية', 'navigator', 'compass'),
    L('التحضير للجلسة', 'جهّز ما تريد قوله وأرسله قبل الموعد', 'prep', 'doc'),
    L('بطاقات الإسعاف النفسي', 'خطوات قصيرة للحظات الصعبة', 'cards', 'shield'),
    L('الأسئلة الشائعة', 'السرّية، الأسعار، الأونلاين، الأدوية…', 'faq', 'chat')] },
  { k: 'dsm', c: 'blue', i: 'scale', t: 'الاضطرابات حسب DSM-5-TR', s: 'افهم ما تعيشه وقِسه', dsm: true },
  { k: 'tests', c: 'purple', i: 'flask', t: 'المقاييس والاختبارات', s: S.scales.length + ' مقياساً علمياً', leaves: [
    L('مكتبة المقاييس', 'كل المقاييس مع معايير DSM-5 والطباعة', 'library', 'scale'),
    L('اختبار القناع والقيم', 'نقاط قوّتك، قيمك، وأقنعتك', 'quiz', 'layers'),
    L('اختبارات ACT', 'المرونة النفسية، الاندماج المعرفي، الحضور في اللحظة', 'act', 'leaf', 'a-test'),
    L('راسم MMPI-2', 'رسم البروفايل للمختصين', 'mmpi', 'pulse'),
    L('البيانات المفتوحة', 'ملفات JSON للباحثين', 'open-data', 'globe')] },
  { k: 'therapy', c: 'green', i: 'bulb', t: 'العلاجات والمقاربات', s: 'كيف نعمل؟', leaves: [
    L('العلاج المعرفي السلوكي TCC', 'المنهجية الكاملة بلغة بسيطة', 'cbt', 'bulb'),
    L('النموذج الخماسي التفاعلي', 'فكّك موقفاً: فكرة، شعور، جسد، سلوك', 'cbt', 'grid', 'c2'),
    L('سلّم التعرّض المتدرّج', 'رتّب مخاوفك واصعد درجة درجة', 'cbt', 'layers', 'cx'),
    L('متابعة PHQ-9 وGAD-7 جلسة بجلسة', 'منحنى التحسّن والتغيّر الموثوق', 'cbt', 'pulse', 'ct'),
    L('العلاج بالقبول والالتزام ACT', 'المرونة النفسية والقيم', 'act', 'leaf'),
    L('العلاج بالمخططات', 'المخططات والأنماط وورقة عمل قبلي/بعدي', 'schema', 'layers'),
    L('EMDR والتنبيه الثنائي', 'الشرح والمحاكي البصري والسمعي', 'emdr', 'eye'),
    L('جروح الطفولة', 'الجروح الخمسة وأقنعتها', 'wounds', 'layers'),
    L('العلاج بالفن', 'ارسم وعبّر حين تعجز الكلمات', 'art', 'eye'),
    L('المحاور النفسية', 'الاكتئاب، القلق، الوسواس، تقدير الذات، التعلّق…', 'topics', 'compass'),
    L('ساعد شخصاً تحبّه', 'دليل المساعدة النفسية الأولية للعائلة', 'firstaid', 'heart'),
    L('المكتبة الرقمية', 'كل الكتب والكتيّبات حسب المحور', 'shelf', 'book'),
    L('البرامج والويبنارات', 'برامج ومجموعات ولقاءات مباشرة', 'events', 'layers'),
    L('التنشيط السلوكي', 'للاكتئاب: راقب، اختر، خطّط، افعل', 'ba', 'arrow'),
    L('مساحة الاسترخاء', 'العضلي، التنفّس، التخيّل، التدريب الذاتي، قياس النبض', 'relax', 'wind'),
    L('عجلة الحياة', 'لوّن رضاك في 8 مجالات وشاهد عجلتك تدور', 'art', 'compass', 'wheel'),
    L('قبعات التفكير الست', 'ستّ زوايا للموقف نفسه، مع الرسم', 'art', 'bulb', 'hats'),
    L('أوراق تلوين علاجية', 'لوّن واكتب: الامتنان، الأمان، دائرة السيطرة…', 'art', 'heart', 'coloring'),
    L('السفرولوجيا والرفلكسولوجي', 'ما يقوله البحث بصدق', 'mind-body', 'wind', 'sophro')] },
  { k: 'body', c: 'green', i: 'wind', t: 'الجسد والاسترخاء', s: 'تنفّس، محاكاة، تأريض', leaves: [
    L('قاعة الانتظار الرقمية', 'استرخاء وألعاب الوظائف التنفيذية حسب العمر', 'waiting', 'bulb'),
    L('أداة التنفّس', 'تنفّس موجّه بالإيقاع والصوت', 'breathe', 'wind'),
    L('محاكاة التنفّس ونبض القلب', 'شاهد كيف يهدّئ التنفّس البطيء القلب', 'mind-body', 'pulse', 'sim-hrv'),
    L('محاكاة الإنذار في الدماغ', 'اللوزة الدماغية والقشرة الجبهية', 'mind-body', 'bulb', 'sim-amyg'),
    L('ماذا يحدث في جسدك أثناء الضغط؟', 'محاكاة استجابة الضغط', 'mind-body', 'pulse', 'sim-stress'),
    L('الهرمونات والنواقل العصبية', 'الكورتيزول، السيروتونين، الدوبامين…', 'mind-body', 'flask', 'chem'),
    L('التمارين الصوتية الموجّهة', 'استرخاء خطوة بخطوة بصوت أنثوي أو ذكوري', 'audio', 'wind')] },
  { k: 'learn', c: 'blue', i: 'book', t: 'التعلّم والمعرفة', s: 'اقرأ، العب، تعلّم', leaves: [
    L('الموسوعة النفسية', 'مقالات علمية مبسّطة', 'articles', 'book'),
    L('المسرد بثلاث لغات', 'عربي، فرنسي، إنجليزي', 'glossary', 'globe'),
    L('أوراق العمل', 'نماذج جاهزة للطباعة', 'worksheets', 'doc'),
    L('الألعاب والمسابقات', 'صيّاد التشوّهات، الذاكرة، الأسئلة', 'games', 'grid'),
    L('أدوات المساعدة الذاتية', 'كل الأدوات في مكان واحد', 'tools', 'grid'),
    L('ابنِ معنا', 'اقتراحاتك لتطوير المنصة وخدماتنا', 'build', 'layers')] },
  { k: 'pro', c: 'purple', i: 'shield', t: 'للمختصين والطلبة', s: 'تكوين وأدوات إكلينيكية', leaves: [
    L('فضاء المختصين', 'كل ما يخصّ الممارسة', 'for-pros', 'shield'),
    L('الدليل التطبيقي 2026', 'من الاستقبال إلى التقرير', 'guide-2026', 'book'),
    L('مختبر صياغة الحالة', 'تدرّب على الصياغة المعرفية', 'lab', 'flask'),
    L('التعاون الأكاديمي', 'إشراف، بحث، تكوين', 'collab', 'chat'),
    L('أعمالي ومشاريعي', 'كل ما أنجزناه', 'works', 'layers')] },
  { k: 'apps', c: 'orange', i: 'grid', t: 'تطبيقاتنا', s: 'منصات رقمية مكمّلة', leaves: [
    L('كل التطبيقات', 'الخرجات العلاجية، EMDR، الفحص…', 'apps', 'grid'),
    L('منصة جروح الطفولة', 'البرنامج الكامل والكتيّبات', 'wounds', 'layers'),
    L('الكتيّبات العملية', 'ستّ كتيّبات: الشامل + كتيّب لكل جرح', 'wounds', 'book', 'wound-books')] }
];

const valid = l => l.r === '#start' || V[l.r];
const href = l => l.r === '#start' ? '#home' : '#' + l.r;
const leaf = (l, n) => `<a class="tleaf" style="--n:${n}" href="${href(l)}"${l.sec ? ` data-sec="${l.sec}"` : ''}${l.r === '#start' ? ' data-start' : ''}><span class="tli">${ic(l.i)}</span><span><b>${esc(l.t)}</b><small>${esc(l.d)}</small></span></a>`;
const dsmPanel = () => `<div class="dsmlist">${DSM.map((d, n) => { const sc = d[3].map(T.scaleBy).filter(Boolean); return `<details class="dsmch" style="--n:${n}"><summary><span class="dno">${d[0]}</span><span><b>${esc(d[1])}</b><small>${esc(d[2])}</small></span><span class="dcnt">${sc.length}</span></summary><div class="dsc">${sc.map(s => `<a href="#scale-${s.slug}" class="dpill"><b>${esc(s.code)}</b><small>${esc(T.ageShort ? T.ageShort(s.age) : '')}</small></a>`).join('')}</div></details>`; }).join('')}<p class="small muted" style="margin:10px 0 0">الترتيب حسب فصول الدليل التشخيصي والإحصائي DSM-5-TR (APA, 2022). المقاييس أدوات استكشافية وليست تشخيصاً؛ التشخيص يتمّ في جلسة مع مختص.</p></div>`;
const panel = b => b.dsm ? dsmPanel() : `<div class="tleaves">${b.leaves.filter(valid).map(leaf).join('')}</div>`;
const allLeaves = () => BR.flatMap(b => b.dsm ? DSM.flatMap(d => d[3].map(T.scaleBy).filter(Boolean).map(s => ({ b, l: L(s.code + ' — ' + s.name, d[1], 'scale-' + s.slug, 'scale') }))) : b.leaves.filter(valid).map(l => ({ b, l })));

const treeHTML = () => `<section class="band ttree" id="tree"><div class="wrap">
  <div class="thead rv"><span class="kicker">خريطة المنصة</span><h2>كل ما في المنصة… في شجرة واحدة</h2><p class="muted">اختر غصناً لتنفتح أوراقه، أو ابحث مباشرة عمّا تريد.</p>
  <label class="tsearch">${ic('search')}<input id="tq" type="search" placeholder="ابحث: تنفّس، رسم، اكتئاب، PHQ-9، ACT…" autocomplete="off"></label><div id="tres" class="tleaves" hidden></div></div>
  <div class="troot rv" aria-hidden="true"><svg viewBox="0 0 600 120" preserveAspectRatio="none"><path class="tr0" d="M300 0V50"/>${[60, 180, 300, 420, 540].map((x, i) => `<path class="tr1" style="--d:${i}" d="M300 50 C300 90 ${x} 70 ${x} 120"/>`).join('')}</svg><img src="${esc(B.logo)}" alt=""></div>
  <div class="tbranches" role="tablist">${BR.map((b, n) => `<button class="tbr c-${b.c}" style="--n:${n};--c:${HEX[b.c]}" role="tab" aria-expanded="false" data-b="${b.k}" type="button"><span class="tbi">${ic(b.i)}</span><b>${esc(b.t)}</b><small>${esc(b.s)}</small><span class="tcount">${b.dsm ? DSM.length + ' فصلاً' : b.leaves.filter(valid).length + ' أقسام'}</span></button>`).join('')}</div>
  <div class="tpanel" id="tpanel" hidden></div>
</div></section>`;

/* new home: hero + stats, tree, about, wounds band, closing */
const prevHome = V.home;
V.home = () => {
  const h = prevHome();
  const cut = h.indexOf('<div class="marq"');
  const top = cut > 0 ? h.slice(0, cut) : h;
  const about = (h.match(/<section class="band about">[\s\S]*?<\/section>/) || [''])[0];
  const topNoAbout = top.replace(about, '');
  const wound = (h.match(/<section class="band woundband">[\s\S]*?<\/section>/) || [''])[0];
  const marq = (h.match(/<div class="marq"[\s\S]*?<\/div><\/div>/) || [''])[0];
  return topNoAbout + marq + treeHTML() + about + wound +
    `<section class="band tend"><div class="wrap card rv"><div><h2 style="margin:0">لم تجد ما تبحث عنه؟</h2><p class="muted" style="margin:6px 0 0">أخبرنا بهدفك ونوجّهك إلى المكان المناسب.</p></div><div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلسة</a><button class="btn ghost" type="button" data-start>${ic('compass')} ابدأ هنا</button><a class="btn ghost" href="#faq">${ic('chat')} الأسئلة الشائعة</a></div></div></section>`;
};

function open(box, k) {
  const b = BR.find(x => x.k === k), p = $('#tpanel', box);
  $$('.tbr', box).forEach(x => { const on = x.dataset.b === k && x.getAttribute('aria-expanded') !== 'true'; x.setAttribute('aria-expanded', on); x.classList.toggle('on', on); });
  const isOn = $(`.tbr[data-b="${k}"]`, box).classList.contains('on');
  if (!isOn) { p.hidden = true; T.sfx && T.sfx('fall'); return; }
  p.style.setProperty('--c', HEX[b.c]);
  p.innerHTML = `<div class="tpath">${ic('leaf')} <span>الرئيسية</span> ‹ <b>${esc(b.t)}</b></div>${panel(b)}`;
  p.hidden = false; p.classList.remove('grow'); void p.offsetWidth; p.classList.add('grow');
  T.sfx && T.sfx('rise');
  if (innerWidth < 760) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
const prevAfter = after.home;
after.home = () => {
  if (prevAfter) prevAfter();
  const box = $('#tree'); if (!box) return;
  box.addEventListener('click', e => { const b = e.target.closest('.tbr'); if (b) open(box, b.dataset.b); });
  box.addEventListener('toggle', e => { if (e.target.matches('.dsmch') && e.target.open) T.sfx && T.sfx('pop'); }, true);
  const q = $('#tq', box), res = $('#tres', box), all = allLeaves();
  const norm = s => s.toLowerCase().replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  q.addEventListener('input', () => {
    const v = norm(q.value.trim());
    if (!v) { res.hidden = true; return; }
    const hit = all.filter(x => norm(x.l.t + ' ' + x.l.d + ' ' + x.b.t).includes(v)).slice(0, 12);
    res.hidden = false;
    res.innerHTML = hit.length ? hit.map((x, n) => leaf(x.l, n)).join('') : `<p class="muted">لا نتيجة. جرّب كلمة أخرى أو <a href="#services">اسألنا مباشرة</a>.</p>`;
    T.sfx && T.sfx('tick');
  });
};

/* global search (loupe in the header of every page) */
const PAGES = [['home', 'الرئيسية']];
function index() {
  const out = allLeaves().map(x => ({ t: x.l.t, d: x.b.t + ' · ' + x.l.d, h: href(x.l), sec: x.l.sec, i: x.l.i, c: x.b.c }));
  PAGES.forEach(p => V[p[0]] && out.push({ t: p[1], d: 'صفحة', h: '#' + p[0], i: 'compass', c: 'blue' }));
  (S.articles || []).forEach(a => out.push({ t: a.title, d: 'الموسوعة · ' + a.cat, h: '#articles', i: 'book', c: a.color || 'green' }));
  (S.glossary || []).forEach(g => out.push({ t: g[0] + ' — ' + g[1], d: 'المسرد · ' + (g[2] || ''), h: '#glossary', i: 'globe', c: 'blue' }));
  (T.WALID_INDEX ? T.WALID_INDEX() : []).forEach(x => out.push(x));
  (T.BA_REF ? [{ t: 'التنشيط السلوكي (BA)', d: 'الاكتئاب · مراقبة الأنشطة، بنك الأنشطة، الجدول الأسبوعي، TRAP/TRAC', h: '#ba', i: 'arrow', c: 'green' }] : []).forEach(x => out.push(x));
  (T.RELAX ? T.RELAX.map(x => ({ t: x[1], d: 'مساحة الاسترخاء · ' + x[3], h: '#relax', i: 'wind', c: 'green' })) : []).forEach(x => out.push(x));
  (T.WHEEL ? [{ t: 'عجلة الحياة', d: 'تقييم وتلوين 8 مجالات، كتابة ورسم على ملء الشاشة', h: '#art', sec: 'wheel', i: 'compass', c: 'green' }] : []).forEach(x => out.push(x));
  (T.HATS ? [{ t: 'قبعات التفكير الست', d: 'دي بونو · جولة تفكير ورسم ولعبة عائلية', h: '#art', sec: 'hats', i: 'bulb', c: 'blue' }] : []).forEach(x => out.push(x));
  (T.COLOR_SHEETS || []).forEach(x => out.push({ t: 'ورقة تلوين: ' + x.t, d: 'العلاج بالفن · ' + x.s, h: '#art', sec: 'coloring', i: 'heart', c: 'purple' }));
  (T.FAQ || []).forEach(c => c.q.forEach((x, i) => out.push({ t: x[0], d: 'الأسئلة الشائعة · ' + c.t, h: '#faq', sec: 'faq-' + c.k + '-' + i, i: 'chat', c: c.c })));
  (S.wounds || []).forEach(w => V['wound-' + w.k] && out.push({ t: 'جرح ' + w.name.replace(/^جرح\s*/, '') + ' — ' + w.mask, d: 'جروح الطفولة', h: '#wound-' + w.k, i: 'layers', c: w.color }));
  const seen = new Set(); return out.filter(x => { const k = x.t + x.h + (x.sec || ''); if (seen.has(k)) return false; seen.add(k); return true; });
}
const norm = s => (s || '').toLowerCase().replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const SUG = ['تنفّس', 'رسم', 'اكتئاب', 'قلق', 'PHQ-9', 'ACT', 'جروح الطفولة', 'جلسة', 'سرّية', 'سعر'];
function openSearch(q0) {
  const IDX = index();
  T.modal(`<div class="gsr"><label class="tsearch gsin">${ic('search')}<input id="gq" type="search" placeholder="ابحث في كل المنصة…" autocomplete="off" aria-label="بحث"></label>
    <div class="gsug">${SUG.map(s => `<button type="button" class="chipb" data-q="${esc(s)}">${esc(s)}</button>`).join('')}</div><div id="gres" class="gres" role="listbox"></div></div>`, true);
  const q = $('#gq'), res = $('#gres');
  const run = () => {
    const v = norm(q.value.trim());
    if (!v) { res.innerHTML = `<p class="muted small">اكتب كلمة أو اختر اقتراحاً. ${IDX.length} عنصراً قابلاً للبحث.</p>`; return; }
    const words = v.split(/\s+/);
    const hit = IDX.map(x => { const s = norm(x.t + ' ' + x.d); const ok = words.every(w => s.includes(w)); return ok ? { x, r: norm(x.t).startsWith(words[0]) ? 0 : norm(x.t).includes(words[0]) ? 1 : 2 } : null; }).filter(Boolean).sort((a, b) => a.r - b.r).slice(0, 30);
    res.innerHTML = hit.length ? hit.map((h, n) => `<a class="tleaf gsi" style="--n:${n};--c:${HEX[h.x.c] || HEX.blue}" href="${h.x.h}"${h.x.sec ? ` data-sec="${h.x.sec}"` : ''}${h.x.h === '#home' && h.x.t === 'ابدأ هنا' ? ' data-start' : ''}><span class="tli">${ic(h.x.i)}</span><span><b>${esc(h.x.t)}</b><small>${esc(h.x.d)}</small></span></a>`).join('') : `<p class="muted">لا نتيجة لـ «${esc(q.value)}». جرّب كلمة أخرى، أو <a href="#build">اقترح علينا إضافتها</a>.</p>`;
  };
  q.addEventListener('input', () => { run(); T.sfx && T.sfx('tick'); });
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = $('.gsi', res); if (a) a.click(); } });
  $('.gsug').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; q.value = b.dataset.q; run(); q.focus(); });
  res.addEventListener('click', e => { if (e.target.closest('a')) setTimeout(T.closeModal, 0); });
  if (q0) q.value = q0; run(); setTimeout(() => q.focus(), 60);
  T.sfx && T.sfx('whoosh');
}
T.openSearch = openSearch;
const ob = T.boot2; T.boot2 = () => {
  ob();
  const h = $('.hbar'); if (!h || $('.qbtn')) return;
  const b = document.createElement('button'); b.className = 'qbtn'; b.type = 'button'; b.setAttribute('aria-label', 'بحث في المنصة'); b.title = 'بحث (/)'; b.innerHTML = ic('search') + '<span>بحث</span>'; b.onclick = () => openSearch();
  const ref = $('.sbtn', h); ref ? h.insertBefore(b, ref) : h.appendChild(b);
};
document.addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !$('#mb')) { e.preventDefault(); openSearch(); } });

/* jump to a section inside a page */
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-sec]'); if (!a) return;
  const id = a.dataset.sec;
  setTimeout(() => { const el = document.getElementById(id); if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('tflash'); setTimeout(() => el.classList.remove('tflash'), 2200); } }, 450);
});
/* "ابدأ هنا" opens the welcome triage */
document.addEventListener('click', e => {
  const s = e.target.closest('[data-start]'); if (!s) return;
  e.preventDefault(); const btn = document.querySelector('.istart'); if (btn) btn.click();
});
})();
