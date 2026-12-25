/* Tabti Psy Wellness ← «تابتي وليد · منصة نفسية» merge: topic hubs (per-topic funnel), digital library of all books, webinars & programs,
   first psychological aid guide for families (MHFA). Data: walid-data.js (window.WALID), icons: walid-icons.js (ICON). */
{
const T = window.TW, W = window.WALID, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, head = T.head;
if (W) {
const DI = (n, h = 'blue') => { try { return typeof ICON === 'function' ? ICON(n, h) : ic('grid'); } catch (e) { return ic('grid'); } };
const HUE = { blue: 'blue', green: 'green', orange: 'orange', purple: 'purple' };
const C = h => 'c-' + (HUE[h] || 'blue');
const topic = id => W.topics.find(t => t.id === id);
const route = t => t.id === 'childhood-wounds' ? '#wounds' : '#t-' + t.id;
/* links into the programmes that already exist on Tabti Psy Wellness */
const DEEP = {
  'attachment': [['#scale-ecr-s', 'مقياس أنماط التعلّق ECR-S', 'link'], ['#schema', 'العلاج بالمخططات', 'mask']],
  'addictions': [['#pr', 'برنامج التعافي من الإباحية والعادة السرية', 'cycle'], ['#sub', 'برنامج التعافي من المخدّرات', 'shield'], ['#recovery', 'مسار التعافي للشخص والعائلة', 'people']],
  'depression': [['#ba', 'التنشيط السلوكي: خطّتك خطوة بخطوة', 'arrow'], ['#scale-phq-9', 'مقياس الاكتئاب PHQ-9', 'search'], ['#scale-ces-d', 'مقياس CES-D', 'search']],
  'anxiety': [['#anx', 'برنامج الهلع والقلق الكامل', 'shield'], ['#scale-gad-7', 'مقياس القلق GAD-7', 'search']],
  'panic': [['#anx', 'برنامج الهلع والقلق: التدريب خطوة بخطوة', 'shield'], ['#scale-gad-7', 'مقياس القلق GAD-7', 'search']],
  'self-esteem': [['#scale-rses', 'مقياس روزنبرغ لتقدير الذات', 'star'], ['#wounds', 'جروح الطفولة', 'mask']],
  'ocd': [['#scale-y-bocs', 'مقياس الوسواس Y-BOCS', 'lock'], ['#cbt', 'العلاج المعرفي السلوكي', 'brain']]
};
const STATUS = { available: ['متاح للشراء', 'green'], soon: ['قريباً', 'orange'], in_progress: ['قيد الإعداد', 'purple'], unavailable: ['غير متاح مؤقتاً', 'blue'], open: ['التسجيل مفتوح', 'green'], closed: ['مغلق', 'blue'] };
const badge = s => { const x = STATUS[s] || STATUS.soon; return `<span class="tag c ${C(x[1])}">${x[0]}</span>`; };
const fmt = v => (+v).toLocaleString('fr-DZ').replace(/\s/g, ',') + ' دج';
const prodsOf = id => W.products.filter(p => p.topic === id || (p.alsoTopics || []).includes(id));
const servsOf = id => W.services.filter(s => s.kind !== 'individual' && (s.topic === id || (s.topics || []).includes(id)));
const contents = p => Array.isArray(p.contents) ? p.contents : (W.contentsTemplates || {})[p.contents] || [];

/* ---------- cards ---------- */
const topicCard = (t, i) => `<a class="card hov rv wtc ${C(t.hue)}" style="--i:${i}" href="${route(t)}"><span class="wti">${DI(t.icon, t.hue)}</span><b>${esc(t.name)}</b><small class="muted">${esc(t.hook || '')}</small><span class="small" style="color:var(--c);font-weight:700">${t.id === 'childhood-wounds' ? 'المنصة الكاملة' : 'افتح المحور'} ←</span></a>`;
const prodCard = p => {
  const t = topic(p.topic), cw = p.series === 'cw', price = p.price === 'single' ? W.prices.single : null;
  const act = p.status === 'available' && cw
    ? `<button class="btn p sm" type="button" data-word="${p.id}">${ic('check')} اطلب الكتيّب</button>`
    : `<button class="btn ghost sm" type="button" data-notify="${esc(p.title)}">${ic('bulb')} أعلمني عند صدوره</button>`;
  return `<article class="card wpc ${C(t ? t.hue : 'blue')}">
    <div class="wcov">${p.cover ? `<img src="${esc(p.cover)}" alt="غلاف ${esc(p.title)}" loading="lazy">` : `<div class="wph">${DI(t ? t.icon : 'book', t ? t.hue : 'blue')}<span>${p.working ? 'عنوان عمل' : 'الغلاف قريباً'}</span></div>`}</div>
    <div class="wpb"><div class="row" style="gap:6px">${badge(p.status)}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}${p.interactive ? '<span class="tag c c-green">نسخة تفاعلية دون إنترنت</span>' : ''}</div>
    <h3>${esc(p.title)}</h3>${p.subtitle && p.subtitle !== 'عنوان عمل' ? `<p class="small muted" style="margin:0">${esc(p.subtitle)}</p>` : ''}
    <p class="small">${esc(p.desc || '')}</p>
    ${p.audience ? `<p class="small muted"><b>لمن؟</b> ${esc(p.audience)}</p>` : ''}
    ${contents(p).length ? `<details class="small"><summary>المحتوى (${contents(p).length} وحدات)</summary><ol>${contents(p).map(c => `<li>${esc(c)}</li>`).join('')}</ol></details>` : ''}
    ${price && p.status === 'available' ? `<p class="wpr">${W.launchOffer && W.launchOffer.active ? `<s>${fmt(price.regular)}</s> <b>${fmt(price.offer)}</b> <span class="tag c c-orange">خصم 50%</span>` : `<b>${fmt(price.regular)}</b>`}${p.pages ? ` · <span class="small muted">${p.pages} صفحة</span>` : ''}</p>` : (p.status !== 'available' ? '<p class="small muted">السعر يُعلن قريباً</p>' : '')}
    ${act}</div></article>`;
};
const servCard = s => {
  const t = s.topic ? topic(s.topic) : null, open = s.status === 'open' && (s.startDate || s.date);
  const facts = [s.free ? 'مجاني' : null, s.date ? 'التاريخ: ' + s.date : null, s.time ? 'الساعة: ' + s.time : null, s.platform, s.sessions ? s.sessions + ' لقاءات' : null, s.duration, s.startDate ? 'البداية: ' + s.startDate : null].filter(Boolean);
  const kind = { webinar: 'ويبينار', program: 'برنامج', group_online: 'مجموعة أونلاين', group_oran: 'مجموعة حضورية · وهران' }[s.kind] || '';
  return `<article class="card ${C(s.hue)}" style="border-top:5px solid var(--c)"><div class="row" style="gap:6px"><span class="tag">${kind}</span>${badge(open ? 'open' : 'soon')}</div>
    <h3 style="margin:10px 0 6px">${esc(s.title)}</h3><p class="small">${esc(s.desc || '')}</p>
    ${(s.points || []).length ? `<ul class="small wck">${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${facts.length ? `<p class="small muted">${facts.map(esc).join(' · ')}</p>` : '<p class="small muted">الموعد والتفاصيل تُعلن قريباً. يُفتح التسجيل فقط بعد تأكيد الموعد.</p>'}
    ${open ? `<button class="btn p sm" type="button" data-wreg="${esc(s.title)}">${ic('check')} سجّل الآن</button>` : `<button class="btn ghost sm" type="button" data-notify="${esc(s.title)}">${ic('bulb')} أعلمني عند فتح التسجيل</button>`}
    ${s.register === 'telegram' && W.telegram ? `<a class="btn g sm" href="${esc(W.telegram)}" target="_blank" rel="noopener" style="margin-inline-start:6px">انضم لمجتمع تيليغرام</a>` : ''}</article>`;
};
const helpBox = t => t.helpOther ? `<div class="card wfa"><span class="wti">${DI('hands', 'green')}</span><div><h3 style="margin:0 0 6px">${esc(t.helpOther.title)}</h3><ul class="small wck">${t.helpOther.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><a class="small" href="#firstaid" style="font-weight:700">دليل المساعدة النفسية الأولية كاملاً ←</a></div></div>` : '';
const options = name => `<section class="band"><div class="wrap"><h2 style="text-align:center">اختر ما يناسبك، دون أي التزام</h2><div class="grid two" style="margin-top:14px">
  <a class="card hov c-purple" href="#shelf"><b>${ic('book')} هل تريد التعمّق أكثر؟</b><p class="small muted">اكتشف كتبنا وكتيّباتنا حول ${esc(name)}.</p></a>
  <a class="card hov c-blue" href="#events"><b>${ic('layers')} هل تفضّل التعلّم ضمن مجموعة؟</b><p class="small muted">اكتشف البرامج والمجموعات النفسية.</p></a>
  <a class="card hov c-green" href="#services"><b>${ic('chat')} هل ترغب في مناقشة تجربتك بشكل فردي؟</b><p class="small muted">اطلب جلسة نفسية أونلاين.</p></a>
  <a class="card hov c-orange" href="#events"><b>${ic('globe')} هل تفضّل التعلّم المباشر؟</b><p class="small muted">اكتشف الويبنارات القادمة.</p></a></div></div></section>`;

/* ---------- #topics : all hubs ---------- */
V.topics = () => {
  const main = W.topics.filter(t => !t.group), grp = W.groups || [];
  return head('المحاور النفسية', 'المحاور', 'افهم ما تمرّ به، خطوة بخطوة: لكل محور شرح مبسّط، تمرين مجاني، كتب، برامج، وطريق نحو المرافقة حين تحتاجها.') +
    `<section class="band"><div class="wrap"><div class="grid three">${main.map(topicCard).join('')}</div>
    ${grp.map(g => `<h2 style="margin:28px 0 12px">${esc(g.name)}</h2><div class="grid three">${g.topics.map(topic).filter(Boolean).map(topicCard).join('')}</div>`).join('')}
    <div class="grid two" style="margin-top:28px"><a class="card hov c-green" href="#firstaid"><span class="wti">${DI('hands', 'green')}</span><h3>كيف تساعد شخصاً تحبّه حين يتألّم نفسياً؟</h3><p class="small muted">دليل المساعدة النفسية الأولية للعائلة والأصدقاء.</p></a>
    <a class="card hov c-purple" href="#shelf"><span class="wti">${DI('book', 'purple')}</span><h3>المكتبة الرقمية</h3><p class="small muted">كل الكتب والكتيّبات مرتّبة حسب المحور.</p></a></div></div></section>`;
};

/* ---------- #t-<id> : topic hub ---------- */
W.topics.filter(t => t.id !== 'childhood-wounds').forEach(t => {
  V['t-' + t.id] = () => {
    const P = prodsOf(t.id), Sv = servsOf(t.id), G = t.guide, f = t.free || {};
    return head(esc(t.name), `<a href="#topics">المحاور</a> / ${esc(t.name)}`, esc(t.lead || '')) +
      `<section class="band"><div class="wrap"><div class="whero card ${C(t.hue)}"><span class="wti big">${DI(t.icon, t.hue)}</span><div><span class="kicker">${esc(t.name)}</span><h2 style="margin:4px 0">${esc(t.hook || '')}</h2>
        ${(DEEP[t.id] || []).length ? `<div class="row" style="margin-top:10px">${DEEP[t.id].map(([h, l]) => `<a class="btn sm ${t.id === 'panic' && h === '#anx' ? 'o' : 'ghost'}" href="${h}">${esc(l)}</a>`).join('')}</div>` : ''}</div></div>
      ${(t.learn || []).length ? `<h2 style="margin:26px 0 10px">ماذا يحدث؟</h2><div class="grid three">${t.learn.map((x, i) => `<div class="card rv" style="--i:${i}"><span class="wnum">${i + 1}</span><p style="margin:0">${esc(x)}</p></div>`).join('')}</div>` : ''}
      ${(t.cards || []).length ? `<div class="grid four" style="margin-top:16px">${t.cards.map(c => `<div class="card ${C(c.hue)}" style="border-top:5px solid var(--c)"><span class="wti">${DI(c.icon, c.hue)}</span><h3 style="margin:6px 0">${esc(c.t)}</h3><p class="small muted" style="margin:0">${esc(c.d)}</p></div>`).join('')}</div>` : ''}
      ${G ? `<h2 style="margin:28px 0 6px">${esc(G.title)}</h2><p class="muted small">${esc(G.intro || '')}</p>${G.sections.map((s, i) => `<details class="card wgd ${C(s.hue)}"${i ? '' : ' open'}><summary><span class="wti sm">${DI(s.icon, s.hue)}</span>${esc(s.t)}</summary><div class="wgb">${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.alt || '')}" loading="lazy">` : ''}<div>${s.p ? `<p>${esc(s.p)}</p>` : ''}${(s.items || []).length ? `<ul class="wck">${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${(s.groups || []).map(g => `<b>${esc(g.t)}</b><ul class="wck">${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}</div></div></details>`).join('')}${G.source ? `<p class="small muted">${esc(G.source)}</p>` : ''}` : ''}
      ${f.title ? `<div class="card wfree" style="margin-top:22px"><span class="kicker">مجاناً · جرّبه الآن</span><h2 style="margin:6px 0 10px">${esc(f.title)}</h2><div class="wfg">${f.img ? `<img src="${esc(f.img)}" alt="" loading="lazy">` : ''}${f.video ? `<video controls preload="none" poster="${esc(f.poster || '')}" src="${esc(f.video)}" style="width:100%;border-radius:12px"></video>` : ''}${(f.steps || []).length ? `<ol class="wsteps">${f.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}</div></div>` : ''}
      ${helpBox(t)}
      ${P.length ? `<h2 style="margin:30px 0 12px">كتب وكتيّبات ${esc(t.name)}</h2><div class="grid two">${P.map(prodCard).join('')}</div>` : ''}
      ${Sv.length ? `<h2 style="margin:30px 0 12px">برامج ومجموعات حول ${esc(t.name)}</h2><div class="grid two">${Sv.map(servCard).join('')}</div>` : ''}
      <p class="small muted" style="margin-top:20px">محتوى تثقيفي، وليس تشخيصاً ولا بديلاً عن العلاج. في حالة طوارئ، اتصل بأقرب أخصائي نفسي حولك.</p>
      </div></section>` + options(t.name);
  };
  after['t-' + t.id] = wire;
});

/* ---------- #shelf : digital library ---------- */
V.shelf = () => {
  const byT = W.topics.map(t => [t, W.products.filter(p => p.topic === t.id)]).filter(x => x[1].length);
  return head('المكتبة الرقمية', 'المكتبة', 'كتب وكتيّبات عملية مرتبطة بكل محور نفسي. المتاح يُطلب برسالة جاهزة، وما هو قيد الإعداد يمكنك طلب إشعار عند صدوره.') +
    `<section class="band"><div class="wrap"><a class="card hov c-orange" href="#booklets" style="display:block;border-top:5px solid var(--c);margin-bottom:18px;text-decoration:none"><span class="tag c c-orange">جديد</span><h3 style="margin:8px 0 4px">مخطّطات التعافي العملية: 17 مخطّطاً، 6 جلسات قابلة للملء في كل واحد</h3><p class="small muted" style="margin:0">الاكتئاب، القلق، الوسواس، الصدمة، جروح الطفولة، اضطرابات الشخصية… اكتشف العرض ←</p></a><div class="row" style="margin-bottom:12px">${byT.map(([t]) => `<a class="btn ghost sm" href="#shelf" data-jump="sh-${t.id}">${esc(t.name)}</a>`).join('')}</div>
    ${byT.map(([t, ps]) => `<h2 id="sh-${t.id}" style="margin:26px 0 12px"><span class="wti sm">${DI(t.icon, t.hue)}</span> ${esc(t.name)}</h2><div class="grid two">${ps.map(prodCard).join('')}</div>`).join('')}
    <div class="card" style="margin-top:24px"><h3>${ic('check')} من الاختيار إلى استلام الكتيّبات</h3><ol class="small wsteps"><li>اختر الكتيّب واضغط «اطلب».</li><li>املأ الاسم والبلد ووسيلة الدفع (${(W.payments || []).map(p => esc(p.name)).join('، ')}).</li><li>أرسل الرسالة الجاهزة، فتصلك تفاصيل الدفع.</li><li>أرسل وصل الدفع، وبعد التحقق تستلم الكتيّبات.</li></ol><p class="small muted">الضغط على «اطلب» لا يعني الدفع. لا نطلب منك أبداً كلمة سر أو رمز تحقق.</p></div></div></section>`;
};
after.shelf = wire;

/* ---------- #events : webinars, programmes, groups ---------- */
V.events = () => head('البرامج والويبنارات والمجموعات', 'البرامج', 'تعلّم واعمل على نفسك ضمن مجموعة، أو احضر لقاءً مباشراً حول موضوع محدّد.') +
  `<section class="band"><div class="wrap"><div class="grid two">${W.services.filter(s => s.kind !== 'individual').map(servCard).join('')}</div>
  <div class="grid two" style="margin-top:20px"><a class="card hov c-blue" href="#groups"><h3>${ic('layers')} الجلسات الجماعية الحالية</h3><p class="small muted">بروتوكولات BAC/BEM ومجموعة الأولياء.</p></a>
  <a class="card hov c-green" href="#services"><h3>${ic('chat')} هل ترغب في العمل على تجربتك الشخصية؟</h3><p class="small muted">الجلسات الفردية أونلاين.</p></a></div>
  ${W.telegram ? `<div class="card wfa" style="margin-top:20px"><span class="wti">${DI('people', 'blue')}</span><div><h3 style="margin:0">انضم إلى مجتمعنا النفسي</h3><p class="small muted">إعلانات الويبنارات والبرامج أولاً بأول، ومحتوى تثقيفي.</p><a class="btn p sm" href="${esc(W.telegram)}" target="_blank" rel="noopener">مجتمع تيليغرام</a></div></div>` : ''}</div></section>`;
after.events = wire;

/* ---------- #firstaid : MHFA family guide ---------- */
const FA = W.firstAid;
if (FA) {
  V.firstaid = () => head('كيف تساعد شخصاً تحبّه حين يتألّم نفسياً؟', '<a href="#topics">المحاور</a> / المساعدة النفسية الأولية', esc(FA.what || '')) +
    `<section class="band"><div class="wrap">
    <h2>لأن أول من يلاحظ… غالباً شخص قريب</h2><div class="grid four" style="margin-top:12px">${(FA.why || []).map(([i, h, t, d]) => `<div class="card ${C(h)}"><span class="wti">${DI(i, h)}</span><h3 style="margin:6px 0">${esc(t)}</h3><p class="small muted" style="margin:0">${esc(d)}</p></div>`).join('')}</div>
    ${(FA.goals || []).length ? `<div class="card" style="margin-top:16px"><h3>أهداف المساعدة النفسية الأولية</h3><ul class="wck">${FA.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>` : ''}
    <h2 style="margin:28px 0 12px">خمس خطوات للمساندة</h2><div class="wsteps5">${(FA.steps || []).map((s, i) => `<div class="card ${C(s.hue)} rv" style="--i:${i}"><span class="wk">${esc(s.k)}</span><span class="wti">${DI(s.icon, s.hue)}</span><h3 style="margin:6px 0">${esc(s.t)}</h3><p class="small" style="margin:0">${esc(s.d)}</p></div>`).join('')}</div>
    <h2 style="margin:28px 0 12px">الإصغاء دون إصدار أحكام</h2><div class="grid three">${(FA.attitudes || []).map(([i, h, t, d]) => `<div class="card ${C(h)}"><span class="wti">${DI(i, h)}</span><h3 style="margin:6px 0">${esc(t)}</h3><p class="small muted" style="margin:0">${esc(d)}</p></div>`).join('')}</div>
    <div class="grid two" style="margin-top:16px"><div class="card c-green" style="border-top:5px solid var(--c)"><h3>${ic('check')} جمل تساعد</h3><ul class="wck">${(FA.say || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="card c-orange" style="border-top:5px solid var(--c)"><h3>✕ تجنّب</h3><ul class="wck no">${(FA.avoid || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
    <h2 style="margin:28px 0 12px">ماذا أفعل في هذه المواقف؟</h2>${(FA.crises || []).map(c => `<details class="card wgd ${C(c.hue)}"><summary><span class="wti sm">${DI(c.icon, c.hue)}</span>${esc(c.t)}</summary><div class="grid three" style="margin-top:10px"><div><b>علامات</b><ul class="wck">${(c.signs || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><b>افعل</b><ul class="wck">${(c.do || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><b>لا تفعل</b><ul class="wck no">${(c.dont || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></details>`).join('')}
    <p class="note">في حالة خطر على الحياة: لا تتركه وحده، واتصل بأقرب أخصائي نفسي حولك.</p>
    <h2 style="margin:28px 0 12px">أفكار شائعة… وما تقوله المعرفة</h2><div class="grid two">${(FA.myths || []).map(([m, f]) => `<div class="card wmy"><p class="small" style="margin:0;color:var(--orange,#E07F00)"><b>✕ ${esc(m)}</b></p><p class="small" style="margin:6px 0 0"><b style="color:#5B9E38">✓</b> ${esc(f)}</p></div>`).join('')}</div>
    <div class="grid three" style="margin-top:20px">${FA.recovery ? `<div class="card c-green"><h3>التعافي</h3><p class="small">${esc(FA.recovery)}</p></div>` : ''}${(FA.culture || []).length ? `<div class="card c-blue"><h3>احترام الثقافة</h3><ul class="small wck">${FA.culture.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}${FA.selfcare ? `<div class="card c-purple"><h3>اعتنِ بنفسك أيضاً</h3><p class="small">${esc(FA.selfcare)}</p></div>` : ''}</div>
    <p class="small muted" style="margin-top:16px">${esc(FA.source || '')}</p>
    <div class="row" style="margin-top:12px"><button class="btn ghost sm" type="button" id="faprint">${ic('print')} طباعة الدليل A4</button><a class="btn p sm" href="#services">${ic('chat')} اطلب استشارة لعائلتك</a></div></div></section>`;
  after.firstaid = () => { wire(); const b = $('#faprint'); if (b) b.onclick = () => T.printDoc('المساعدة النفسية الأولية', T.sheetHead('كيف تساعد شخصاً تحبّه حين يتألّم نفسياً؟', ['دليل العائلة', 'المساعدة النفسية الأولية']) + `<p>${esc(FA.what)}</p><h2>خمس خطوات للمساندة</h2><ol>${FA.steps.map(s => `<li><b>${esc(s.t)}:</b> ${esc(s.d)}</li>`).join('')}</ol><h2>جمل تساعد</h2><ul>${FA.say.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h2>تجنّب</h2><ul>${FA.avoid.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${FA.crises.map(c => `<h2>${esc(c.t)}</h2><p><b>افعل:</b></p><ul>${c.do.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p><b>لا تفعل:</b></p><ul>${c.dont.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}<p class="cite">${esc(FA.source)}</p>`, 'first-aid'); };
}

/* ---------- shared wiring ---------- */
function wire() {
  $$('[data-word]').forEach(b => b.onclick = () => T.orderDialog ? T.orderDialog(b.dataset.word) : (location.hash = '#wounds'));
  $$('[data-notify]').forEach(b => b.onclick = () => { T.contact(`مرحباً، أرجو إعلامي عند صدور / فتح التسجيل في:\n«${b.dataset.notify}»\n\nالاسم: …`, 'أعلمني عند الصدور'); T.hook('leads', { kind: 'notify', item: b.dataset.notify }); });
  $$('[data-wreg]').forEach(b => b.onclick = () => T.contact(`مرحباً، أريد التسجيل في:\n«${b.dataset.wreg}»\n\nالاسم: …\nالبلد: …`, 'التسجيل'));
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const el = document.getElementById(a.dataset.jump); el && el.scrollIntoView({ behavior: 'smooth' }); });
}

/* ---------- home band + search ---------- */
const oh = V.home; V.home = () => { const h = oh(); const band = `<section class="band" id="whub"><div class="wrap"><div class="row" style="justify-content:space-between;align-items:end"><div><span class="kicker">منصة تابتي وليد</span><h2 style="margin:4px 0">المحاور النفسية: من أين تريد أن تبدأ؟</h2></div><a class="btn ghost sm" href="#topics">كل المحاور ←</a></div>
  <div class="wstrip">${W.topics.map((t, i) => `<a class="wchip ${C(t.hue)}" href="${route(t)}"><span class="wti sm">${DI(t.icon, t.hue)}</span>${esc(t.name)}</a>`).join('')}<a class="wchip c-green" href="#firstaid"><span class="wti sm">${DI('hands', 'green')}</span>ساعد شخصاً تحبّه</a><a class="wchip c-purple" href="#shelf"><span class="wti sm">${DI('book', 'purple')}</span>المكتبة الرقمية</a></div></div></section>`;
  const k = h.indexOf('id="axhub"'); if (k > -1) { const s = h.lastIndexOf('<section', k); return h.slice(0, s) + band + h.slice(s); } return h + band; };
T.WALID_INDEX = () => W.topics.map(t => ({ t: t.name, d: t.hook || '', h: route(t), i: 'compass', c: t.hue })).concat([{ t: 'المساعدة النفسية الأولية للعائلة', d: 'كيف تساعد شخصاً تحبّه', h: '#firstaid', i: 'heart', c: 'green' }, { t: 'المكتبة الرقمية', d: 'كل الكتب والكتيّبات', h: '#shelf', i: 'book', c: 'purple' }, { t: 'البرامج والويبنارات', d: 'برامج ومجموعات ولقاءات مباشرة', h: '#events', i: 'layers', c: 'blue' }]);
}
}
