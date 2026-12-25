/* Tabti Psy Wellness — grouped main menu (5 doors instead of 18 links) + informed consent page (#consent) */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;
const G = [
  ['افهم', [['topics', 'المحاور النفسية'], ['wounds', 'جروح الطفولة'], ['wounds-science', 'مقالات الجروح العلمية'], ['articles', 'الموسوعة'], ['mind-body', 'الدماغ والجسد'], ['guide-2026', 'الدليل التطبيقي'], ['firstaid', 'ساعد شخصاً تحبّه'], ['dz-corner', 'الركن الجزائري']]],
  ['قيّم نفسك', [['library', 'المقاييس والاختبارات'], ['apps', 'تطبيقاتنا']]],
  ['تمرّن', [['exercises', 'التمارين العلاجية (حفظ وإرسال)'], ['my-work', 'أعمالي'], ['my-plan', 'خطتي العلاجية'], ['dbt', 'DBT العلاج الجدلي السلوكي'], ['relax', 'مساحة الاسترخاء'], ['activities', 'الأنشطة التفاعلية'], ['art', 'العلاج بالفن'], ['tools', 'الأدوات'], ['cbt', 'TCC'], ['ba', 'التنشيط السلوكي'], ['act', 'ACT'], ['emdr', 'EMDR'], ['schema', 'المخططات'], ['games', 'الألعاب']]],
  ['التعافي', [['anx', 'الهلع والقلق'], ['adhd', 'فرط الحركة وتشتّت الانتباه'], ['pr', 'التعافي من الإباحية'], ['sub', 'التعافي من المخدّرات'], ['recovery', 'مسار التعافي والعائلة']]],
  ['المكتبة والبرامج', [['offers', 'كل منتجاتنا: الجاهز والقادم'], ['digital', 'اطلب منتجك الرقمي'], ['works', 'كل مشاريعي'], ['bac', 'الباك والبيام: سنة ناجحة'], ['booklets', 'مخطّطات التعافي (عرض)'], ['workbooks', 'الدفاتر والبروتوكولات'], ['shelf', 'المكتبة الرقمية'], ['events', 'البرامج والويبنارات'], ['groups', 'الجلسات الجماعية'], ['collab', 'التعاون'], ['faq', 'الأسئلة الشائعة']]]
];
function build() {
  const nav = $('#nav'); if (!nav || nav.dataset.g) return; nav.dataset.g = 1;
  nav.innerHTML = `<a href="#home" data-r="home">الرئيسية</a>` + G.map(([t, L], i) => `<div class="ng" data-ng="${i}"><button type="button" class="ngb" aria-expanded="false" aria-haspopup="true">${esc(t)} <span aria-hidden="true">▾</span></button><div class="nd" role="menu">${L.filter(([h]) => V[h]).map(([h, l]) => `<a href="#${h}" data-r="${h}" role="menuitem">${esc(l)}</a>`).join('')}</div></div>`).join('');
  const close = () => $$('.ng.open').forEach(g => { g.classList.remove('open'); g.querySelector('.ngb').setAttribute('aria-expanded', 'false'); });
  nav.addEventListener('click', e => { const b = e.target.closest('.ngb'); if (b) { const g = b.parentElement, was = g.classList.contains('open'); close(); if (!was) { g.classList.add('open'); b.setAttribute('aria-expanded', 'true'); place(g); } e.stopPropagation(); return; } if (e.target.closest('.nd a')) close(); });
  document.addEventListener('click', e => { if (!e.target.closest('.ng')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', () => { close(); mark(); }); mark();
}
function place(g) { const d = g.querySelector('.nd'), r = g.getBoundingClientRect(), hd = (g.closest('header') || document.body).getBoundingClientRect(); d.style.top = (r.bottom - hd.top + 6) + 'px'; if (innerWidth < 860) { d.style.left = '8px'; d.style.right = '8px'; } else { d.style.right = Math.max(8, hd.right - r.right) + 'px'; d.style.left = 'auto'; } }
function mark() { const h = (location.hash || '#home').slice(1) || 'home'; $$('.ng').forEach(g => g.classList.toggle('on', [...g.querySelectorAll('a')].some(a => a.dataset.r === h || (a.dataset.r === 'library' && /^(scale|test)-/.test(h)) || (a.dataset.r === 'topics' && /^t-/.test(h))))); }
const ob = T.boot2; T.boot2 = () => { ob(); setTimeout(build, 0); };

/* ---------- informed consent ---------- */
const C = [
  ['ما هي الخدمة؟', ['جلسات نفسية فردية بالمقاربة المعرفية السلوكية (TCC) وما يكمّلها (ACT، المخططات، EMDR عند الحاجة)، يقدّمها السيد تابتي وليد، أخصائي نفساني عيادي.', 'نبدأ بتقييم واتفاق على أهداف واضحة وقابلة للقياس (SMARTER)، ونراجعها معاً بانتظام.', 'العلاج النفسي عمل مشترك: التقدّم يتطلّب مشاركتك والتمارين بين الجلسات، ولا يمكن ضمان نتيجة محدّدة.']],
  ['السرّية… وحدودها', ['كل ما تقوله في الجلسة سرّي، ولا يُشارك مع أحد دون موافقتك الكتابية.', 'حدود السرّية: وجود خطر جدّي وشيك على حياتك أو حياة غيرك، أو حماية طفل أو شخص قاصر من أذى، أو طلب صادر عن جهة قضائية مختصة.', 'قد يُناقَش ملفّك دون اسمك في إشراف مهني، بهدف تحسين جودة المرافقة.']],
  ['الجلسات أونلاين', ['اختر مكاناً هادئاً وخاصاً، واتصالاً جيداً، وسمّاعات إن أمكن.', 'يُمنع تسجيل الجلسات صوتاً أو صورة من الطرفين دون اتفاق كتابي مسبق.', 'إن انقطع الاتصال، نعيد المحاولة، ثم نتواصل عبر الرسائل لإكمال الوقت أو تعويضه.', 'الجلسة الفردية في العيادة مدّتها ساعة كحدّ أقصى، وأونلاين حسب الاتفاق.']],
  ['القاصرون', ['لمن هم دون 18 سنة: موافقة الوليّ ضرورية، ويُشرك الوليّ بالقدر الذي يخدم مصلحة الطفل، مع احترام خصوصيته.']],
  ['المواعيد والدفع', ['الموعد المحجوز من المنصة مبدئي حتى تأكيده.', 'يمكن تغيير الموعد أو إلغاؤه مجاناً قبل 24 ساعة على الأقل.', 'تفاصيل الدفع تُرسل في رسالة خاصة، ولا نطلب منك أبداً كلمة سرّ أو رمز تحقّق.']],
  ['حقوقك', ['أن تسأل عن أيّ تقنية قبل استعمالها، وأن ترفضها.', 'أن توقف العلاج في أيّ وقت، ويُستحسن أن نتحدّث عن ذلك في جلسة ختامية.', 'أن تطلب توجيهاً إلى مختص آخر (طبيب نفسي مثلاً) إن احتاج الأمر.']],
  ['حدود الخدمة', ['الجلسات أونلاين والمنصة ليست خدمة طوارئ. في حالة طوارئ، اتصل بأقرب أخصائي نفسي حولك.', 'المقاييس والتمارين على المنصة أدوات تثقيف ومتابعة، وليست تشخيصاً.']],
  ['بياناتك', ['تمارينك وأعمالك الفنية تُحفظ على جهازك. لا يُرسل شيء إلا حين تختار أنت إرساله.', 'معلومات الحجز (الاسم، البريد، الهاتف، الموعد، والملاحظة إن كتبتها) تُحفظ في قاعدة بيانات محمية (Supabase، خادم في باريس)، ولا يطّلع عليها إلا الأخصائي. تُستعمل فقط لتنظيم مواعيدك والتواصل معك.', 'يمكنك طلب حذف معلومات حجزك في أي وقت برسالة واتساب.']]
];
V.consent = () => { const ok = store.get('consent'); return T.head('الموافقة المستنيرة', 'الموافقة المستنيرة', 'قبل أول جلسة: ما الذي تتوقّعه، وما حقوقك، وكيف نحمي خصوصيتك.') +
  `<section class="band"><div class="wrap" style="max-width:860px">${C.map(([t, L], i) => `<div class="card rv" style="margin-bottom:12px;border-inline-start:5px solid ${['#1B5E91', '#6D2077', '#5B9E38', '#F39200'][i % 4]}"><h3 style="margin-top:0">${i + 1}. ${esc(t)}</h3><ul class="wck">${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
  <div class="card" id="cbox">${ok ? `<p>${ic('check')} وافقت على هذه الوثيقة بتاريخ <b>${new Date(ok.at).toLocaleDateString('ar-DZ')}</b>${ok.name ? ' باسم <b>' + esc(ok.name) + '</b>' : ''}.</p>` : `<label class="f" for="cn">الاسم الكامل</label><input class="in" id="cn" autocomplete="name"><label class="chk"><input type="checkbox" id="cok"><span>قرأت هذه الوثيقة وفهمتها، وأوافق على بدء المرافقة النفسية وفقها.</span></label><p class="err" id="cerr"></p><button class="btn p" type="button" id="cgo">${ic('check')} أوافق</button>`}
  <button class="btn ghost sm" type="button" id="cprint" style="margin-top:8px">${ic('print')} طباعة A4</button></div></div></section>`; };
after.consent = () => {
  const g = $('#cgo'); if (g) g.onclick = () => { const name = $('#cn').value.trim(); if (name.length < 3) return $('#cerr').textContent = 'اكتب اسمك الكامل.'; if (!$('#cok').checked) return $('#cerr').textContent = 'يرجى تأكيد الموافقة.';
    const rec = { name, at: new Date().toISOString(), v: '2026-12' }; store.set('consent', rec); T.hook('register', { kind: 'informed-consent', name, at: rec.at, version: rec.v }); T.toast('شكراً، تم تسجيل موافقتك ✓'); T.route(); };
  $('#cprint').onclick = () => T.printDoc('الموافقة المستنيرة', T.sheetHead('الموافقة المستنيرة على المرافقة النفسية', ['وثيقة', 'نسخة ديسمبر 2026']) + C.map(([t, L], i) => `<h2>${i + 1}. ${esc(t)}</h2><ul>${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('') + '<p style="margin-top:18px">اسم المراجع: …………………………………… التوقيع: ……………………… التاريخ: ………………</p><p>الأخصائي: السيد تابتي وليد — التوقيع: ………………………</p>', 'consent');
};
}
