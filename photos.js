/* Tabti Psy Wellness — Walid's clinic photos (text removed) placed per page with a page-specific title */
{
const T = window.TW, B = T.B, esc = T.esc, ic = T.ic, V = T.V;
const P = { standing: 'assets/photos/walid-standing.jpg', desk: 'assets/photos/walid-session.jpg', notes: 'assets/photos/walid-standing.jpg', chair: 'assets/photos/walid-chair.jpg', session: 'assets/photos/walid-session.jpg' };
B.photo = P.chair;
const band = (img, chip, title, sub, color) => `<section class="pband"><div class="wrap pbw">
  <figure class="pbimg rv"><img src="${esc(img)}" alt="${esc(B.person)} في العيادة" loading="lazy"><figcaption class="pbchip" style="--c:${color}"><span>${esc(chip)}</span></figcaption></figure>
  <div class="pbtxt rv"><span class="kicker" style="color:${color}">${esc(chip)}</span><h2>${esc(title)}</h2><p class="muted">${esc(sub)}</p>
  <div class="pbname"><b>${esc(B.person)}</b><span>${esc(B.title)}</span></div>
  <div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلسة</a></div></div></div></section>`;
const after1 = (html, ins) => { const i = html.indexOf('</section>'); return i < 0 ? html : html.slice(0, i + 10) + ins + html.slice(i + 10); };
const wrap = (route, img, chip, title, sub, color) => { const o = V[route]; if (!o) return; V[route] = () => after1(o(), band(img, chip, title, sub, color)); };
wrap('cbt', P.notes, 'العلاج المعرفي السلوكي', 'نفهم معاً الحلقة بين أفكارك ومشاعرك وسلوكك، ونتعلّم أدوات عملية لتغييرها.', 'منهجية منظّمة وتقنيات مدعومة بالأدلة، بإيقاع يناسبك.', '#1B5E91');
wrap('act', P.chair, 'العلاج بالقبول والالتزام', 'مرونة نفسية تساعدك على التحرّك نحو ما يهمّك، حتى مع وجود الألم.', 'نتعلّم كيف نفسح مكاناً للمشاعر الصعبة ونعيش وفق قيمنا.', '#5B9E38');
wrap('services', P.session, 'الجلسات النفسية', 'مساحة آمنة وسرّية للفهم والتغيير.', 'جلسات أونلاين فقط حالياً، والحضوري بالعيادة بعد عيد الفطر (بعد رمضان).', '#F39200');
wrap('collab', P.desk, 'التعاون الأكاديمي والتكوين', 'ورشات، محاضرات، وإشراف إكلينيكي للمؤسسات والمختصين.', 'خبرة ميدانية في TCC وACT وEMDR، بمنهجية علمية تطبيقية.', '#6D2077');
wrap('for-pros', P.notes, 'مساحة الأخصائي النفسي', 'أدوات إكلينيكية ومراجع وإشراف مهني.', 'كل ما يحتاجه الممارس في مكان واحد.', '#6D2077');

/* main pages: large band */
wrap('wounds', P.standing, 'جروح الطفولة', 'نفهم الجرح، نتعرّف على القناع، ونبني علاقة أهدأ مع الذات.', 'برنامج عملي مستند إلى نظرية التعلّق والعلاج بالمخططات وأدوات TCC وACT.', '#6D2077');
wrap('guide-2026', P.desk, 'الدليل التطبيقي للأخصائي النفساني', 'من الاستقبال الأول إلى كتابة التقرير وإنهاء التكفّل.', 'خلاصة الممارسة الميدانية في دليل منظّم للطلبة والمختصين.', '#6D2077');
wrap('mind-body', P.chair, 'الدماغ والجسد', 'ما الذي يحدث في جسدك ودماغك حين تقلق أو تتوتر؟', 'شروحات علمية مبسّطة ومحاكاة تفاعلية بمصادرها.', '#1B5E91');
wrap('apps', P.desk, 'تطبيقاتنا الرقمية', 'أدوات رقمية طوّرناها لتكمّل العمل العلاجي.', 'الخرجات العلاجية، EMDR، الفحص الإكلينيكي، وبرنامج جروح الطفولة.', '#F39200');
/* tool pages: compact strip */
const strip = (img, chip, line, color) => `<section class="pstrip"><div class="wrap ps"><img src="${esc(img)}" alt="${esc(B.person)}" loading="lazy"><div><span class="chipx" style="--c:${color}">${esc(chip)}</span><p>${esc(line)}</p><small>${esc(B.person)} — ${esc(B.title)}</small></div><a class="btn ghost sm" href="#services">${ic('chat')} احجز جلسة</a></div></section>`;
const swrap = (route, img, chip, line, color) => { const o = V[route]; if (!o) return; V[route] = () => after1(o(), strip(img, chip, line, color)); };
[['library', P.notes, 'المقاييس النفسية', 'مقاييس علمية مقنّنة لفهم أدق، تُناقش نتائجها مع مختص.', '#1B5E91'],
 ['articles', P.session, 'الموسوعة النفسية', 'معرفة نفسية موثوقة بلغة بسيطة.', '#5B9E38'],
 ['tools', P.chair, 'أدوات المساعدة الذاتية', 'تمارين عملية تستعملها بين الجلسات وفي حياتك اليومية.', '#F39200'],
 ['quiz', P.standing, 'اختبار القناع والقيم', 'اكتشف نقاط قوّتك قبل أقنعتك.', '#6D2077'],
 ['lab', P.notes, 'مختبر صياغة الحالة', 'تدريب إكلينيكي بإشراف أخصائي ممارس.', '#5B9E38'],
 ['games', P.chair, 'ألعاب ومسابقات', 'تعلّم علم النفس بمتعة.', '#F39200'],
 ['art', P.standing, 'العلاج بالفن', 'التعبير بالألوان حين تعجز الكلمات.', '#6D2077'],
 ['cards', P.session, 'بطاقات الإسعاف النفسي', 'خطوات قصيرة للّحظات الصعبة.', '#1B5E91'],
 ['audio', P.chair, 'التمارين الموجّهة', 'تنفّس واسترخِ خطوة بخطوة.', '#5B9E38'],
 ['breathe', P.chair, 'التنفّس والتأريض', 'دقائق قليلة تعيد جسدك إلى الهدوء.', '#5B9E38'],
 ['prep', P.session, 'التحضير للجلسة', 'وصولك محضّراً يجعل الجلسة أكثر فائدة.', '#6D2077'],
 ['navigator', P.standing, 'الملّاح الذكي', 'نرشدك إلى ما يناسبك في المنصة.', '#1B5E91'],
 ['glossary', P.notes, 'المسرد الإكلينيكي', 'المصطلحات النفسية بثلاث لغات.', '#1B5E91'],
 ['worksheets', P.notes, 'أوراق العمل', 'نماذج إكلينيكية جاهزة للطباعة.', '#F39200'],
 ['mmpi', P.desk, 'راسم MMPI-2', 'أداة مهنية للمختصين.', '#6D2077']].forEach(a => swrap(...a));
['for-clients', 'for-public', 'for-students', 'for-researchers'].forEach((r, i) => swrap(r, [P.session, P.standing, P.notes, P.desk][i], 'مرحباً بك', 'هذه المساحة مصمّمة لك، وأنا هنا إن احتجت مرافقة مباشرة.', ['#1B5E91', '#F39200', '#5B9E38', '#6D2077'][i]));

/* home: «من أنا» section */
const oh = V.home;
V.home = () => oh().replace('<div class="marq"', `<section class="band about"><div class="wrap abw"><figure class="abimg rv"><img src="${esc(P.standing)}" alt="${esc(B.person)}"><span class="abtag">${ic('check')} جلسات أونلاين متاحة الآن</span></figure>
  <div class="rv"><span class="kicker">من أنا؟</span><h2>${esc(B.person)}</h2><p class="muted" style="margin-top:-6px">${esc(B.title)}</p>
  <p>أرافق البالغين والمراهقين في فهم ما يعيشونه وتغييره، بمقاربات علاجية مدعومة بالأدلة: العلاج المعرفي السلوكي، العلاج بالقبول والالتزام، وEMDR، مع اهتمام خاص بجروح الطفولة والتعلّق.</p>
  <div class="abgrid">${[['TCC', 'العلاج المعرفي السلوكي', 'cbt', 'blue'], ['ACT', 'القبول والالتزام', 'act', 'green'], ['EMDR', 'معالجة الصدمات', 'apps', 'purple'], ['جروح الطفولة', 'برنامج متكامل', 'wounds', 'orange']].map(x => `<a class="abk c-${x[3]}" href="#${x[2]}"><b>${x[0]}</b><span>${x[1]}</span></a>`).join('')}</div>
  <div class="avail" style="margin:14px 0"><span class="tag c c-green">${ic('check')} أونلاين: متاح الآن</span><span class="tag c c-orange">${ic('pin')} العيادة: بعد عيد الفطر (بعد رمضان)</span></div>
  <div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلستك</a><a class="btn ghost" href="#cbt">تعرّف على العلاج المعرفي السلوكي</a></div></div></div></section><div class="marq"`);

/* ---------- original animated scenes (ideas inspired by the shared videos; our own artwork) ---------- */
const SC = [
  { k: 'inner', title: 'الطفل الداخلي', cap: 'جرح الطفولة ألمٌ عشناه صغاراً ولم نجد من يحتويه معنا… فبقي يسكن فينا حتى كبرنا.',
    svg: `<svg viewBox="0 0 320 220"><g class="s-adult" fill="none" stroke="#173B5C" stroke-width="3" stroke-linecap="round"><circle cx="210" cy="52" r="18"/><path d="M210 72v70M210 88l-26 34M210 88l26 34M210 142l-18 50M210 142l18 50"/></g><circle class="s-heart" cx="210" cy="98" r="7" fill="#E2574C"/><path class="s-thread" d="M98 128 C140 118 170 104 203 98" fill="none" stroke="#F39200" stroke-width="2.5" stroke-dasharray="5 6" pathLength="100"/><g class="s-child"><circle cx="88" cy="104" r="34" fill="url(#cg)"/><g fill="none" stroke="#F39200" stroke-width="2.5" stroke-linecap="round"><circle cx="88" cy="96" r="9"/><path d="M88 106v26M88 112l-12 14M88 112l12 14M88 132l-8 22M88 132l8 22"/></g></g><defs><radialGradient id="cg"><stop offset="0" stop-color="#FFE7B3"/><stop offset="1" stop-color="#FFE7B3" stop-opacity="0"/></radialGradient></defs></svg>` },
  { k: 'mask', title: 'القناع', cap: 'نبتسم أحياناً لنخفي ما نشعر به… والوعي بالقناع أول خطوة نحو الصدق مع الذات.',
    svg: `<svg viewBox="0 0 320 220"><g fill="none" stroke="#173B5C" stroke-width="3" stroke-linecap="round"><circle cx="160" cy="105" r="62" fill="#FFF8EC"/><path d="M138 98h0M182 98h0" stroke-width="7"/><path d="M140 132q20-10 40 0"/></g><circle cx="150" cy="122" r="4" fill="#4FA3D9" class="s-tear"/><g class="s-mask"><ellipse cx="160" cy="105" rx="60" ry="64" fill="#fff" stroke="#6D2077" stroke-width="3"/><path d="M134 96q8-8 16 0M170 96q8-8 16 0" fill="none" stroke="#6D2077" stroke-width="3" stroke-linecap="round"/><path d="M132 124q28 26 56 0" fill="none" stroke="#6D2077" stroke-width="3.5" stroke-linecap="round"/><path d="M160 172v22" stroke="#6D2077" stroke-width="3"/><circle cx="160" cy="198" r="5" fill="#6D2077"/></g></svg>` },
  { k: 'threads', title: 'خيوط التعلّق', cap: 'التعلّق الآمن خيوطٌ تمنح الأمان… لا قيوداً تمنع الحركة.',
    svg: `<svg viewBox="0 0 320 220"><g fill="none" stroke="#173B5C" stroke-width="3" stroke-linecap="round"><circle cx="90" cy="60" r="16"/><path d="M90 78v66M90 94l-22 30M90 94l22 30M90 144l-14 48M90 144l14 48"/></g><g class="s-run"><g fill="none" stroke="#5B9E38" stroke-width="2.5" stroke-linecap="round"><circle cx="230" cy="112" r="10"/><path d="M230 124v30M230 132l-16 8M230 132l16-10M230 154l-12 24M230 154l14 22"/></g></g><g class="s-th" fill="none" stroke="#F39200" stroke-width="1.6" stroke-linecap="round"><path d="M110 112 Q170 80 216 128"/><path d="M110 118 Q170 120 216 134"/><path d="M110 124 Q170 156 216 140"/></g></svg>` },
  { k: 'burden', title: 'العبء', cap: 'يحمل بعضنا منذ الطفولة أعباءً ليست له… ومن حقّك أن تضع بعضها جانباً.',
    svg: `<svg viewBox="0 0 320 220"><g class="s-bend"><g fill="none" stroke="#173B5C" stroke-width="3" stroke-linecap="round"><circle cx="160" cy="60" r="16"/><path d="M160 78v64M160 94l-30 34M160 94l30 34M160 142l-16 48M160 142l16 48"/></g></g><g class="s-bagL"><rect x="104" y="128" width="34" height="40" rx="6" fill="#E9DCC3" stroke="#8B5E3C" stroke-width="2.5"/></g><g class="s-bagR"><rect x="182" y="128" width="34" height="40" rx="6" fill="#E9DCC3" stroke="#8B5E3C" stroke-width="2.5"/></g><circle class="s-sun" cx="262" cy="46" r="16" fill="#F7C948"/></svg>` }
];
const ow = V.wounds;
V.wounds = () => ow().replace('<section class="band sky"><div class="wrap grid two" style="align-items:center"><div class="rv"><span class="kicker">فيديو مجاني</span>', `<section class="band"><div class="wrap"><span class="kicker">مشاهد قصيرة</span><h2 class="rv">أربع صور تختصر الحكاية</h2><div class="scenes">${SC.map((x, i) => `<figure class="scene rv sc-${x.k}" style="--i:${i}">${x.svg}<figcaption><b>${x.title}</b><span>${x.cap}</span></figcaption><button class="btn ghost sm readbtn" type="button" data-read="" data-text="${esc(x.title + '. ' + x.cap)}">${ic('wind')} استمع</button></figure>`).join('')}</div></div></section><section class="band sky"><div class="wrap grid two" style="align-items:center"><div class="rv"><span class="kicker">فيديو مجاني</span>`);
}
