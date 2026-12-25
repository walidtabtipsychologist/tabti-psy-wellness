/* Individual sessions, two kinds kept apart across the site (Dec 2026):
   #session-online : its own page, booking open (calendar from booking.js, type preset to online).
   #session-clinic : in-person; closed while TW_PROGRAMS.individual.inPerson.available === false (Walid on leave). */
(function () {
const T = window.TW; if (!T) return;
const { $, $$, esc, ic, V, after } = T;
const D = () => (window.TW_PROGRAMS && window.TW_PROGRAMS.individual) || {};
const IP = () => D().inPerson || {}, ON = () => D().online || {};
const ipOff = () => IP().available === false;
const pk = () => (T.S && T.S.packages) || [];
const pm = () => (T.S && T.S.payMethods) || ['BaridiMob', 'RedotPay', 'ValuFi'];
const CSS = `<style id="is-css">
.ishero{display:grid;gap:26px;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:center}
.ishero h1{font-size:clamp(28px,4.4vw,44px);line-height:1.25;color:#1F2F5C;margin:8px 0 12px}
.ishero img{width:100%;height:auto;max-height:520px;object-fit:cover;object-position:50% 20%;display:block;border-radius:24px;box-shadow:0 18px 40px rgba(31,47,92,.14)}
@media(max-width:860px){.ishero{grid-template-columns:1fr;gap:18px}.ishero img{max-height:380px}}
.isbadge{align-self:flex-start;display:inline-flex;gap:6px;align-items:center;border-radius:99px;padding:5px 12px;font:800 13.5px var(--disp)}
.isbadge.on{background:#EAF6EC;color:#2E7D32;border:1px solid #BFE0C0}.isbadge.off{background:#FFF3E6;color:#9A5A00;border:1px solid #F3D3A8}.isbadge svg{width:15px;height:15px}
.ispk{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
.ispk article{background:#fff;border:1px solid #E3E8F1;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:8px;border-top:4px solid #E58A00}
.ispk h3{margin:0}.ispk .pr{font:800 22px var(--disp);color:#1F2F5C}.ispk .pr s{font-size:15px;color:#8A93A6;font-weight:600;margin-inline-start:6px}.ispk ul{margin:0;padding-inline-start:18px;color:#4A5367;font-size:14.5px;line-height:1.8}.ispk .btn{margin-top:auto}
.isreq{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}.isreq div{background:#fff;border:1px solid #E3E8F1;border-radius:16px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start}.isreq svg{width:22px;height:22px;color:#1B5E91;flex:none}
.istwo{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:700px){.istwo{grid-template-columns:1fr}}
.istwo a{display:flex;flex-direction:column;gap:8px;text-decoration:none;color:inherit;background:#fff;border:1.5px solid color-mix(in srgb,var(--c) 30%,#fff);border-radius:22px;padding:18px}
.istwo a.off{border-style:dashed;background:#FBFAF7}.istwo b{font:800 19px var(--disp);color:var(--c);display:flex;gap:8px;align-items:center}.istwo b svg{width:24px;height:24px}.istwo small{color:#5A6275;line-height:1.7}.istwo .go{color:var(--c);font-weight:800}
.isoff{background:#FFF8EE;border:1.5px dashed #F0C98F;border-radius:22px;padding:20px;text-align:center}.isoff svg{width:40px;height:40px;color:#B86A00}
body.fx-ind .refs,body.fx-ind .mesec,body.fx-ind .qkbar,body.fx-ind .sbar,body.fx-ind .tgfab,body.fx-ind #tgfab{display:none!important}
body.fx-ind #wafab{bottom:18px!important}
.ispay{display:grid;gap:10px;counter-reset:p}.ispay li{list-style:none;background:#fff;border:1px solid #E3E8F1;border-radius:16px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start;counter-increment:p}
.ispay li:before{content:counter(p);flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#E58A00;color:#fff;font-weight:800}
.ispm{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.ispm span{border:1px solid #D9DFEA;border-radius:10px;padding:4px 10px;font:800 13px var(--disp);background:#FAFBFD;direction:ltr}
html[data-theme=dark] .ispay li{background:#141a30;color:#fff;border-color:#2c3560}
html[data-theme=dark] .ispk article,html[data-theme=dark] .isreq div,html[data-theme=dark] .istwo a{background:#141a30;color:#fff;border-color:#2c3560}html[data-theme=dark] .ishero h1,html[data-theme=dark] .ispk .pr{color:#fff}html[data-theme=dark] .isoff{background:#2a2316;color:#fff}
</style>`;
const css = () => { if (!$('#is-css')) document.head.insertAdjacentHTML('beforeend', CSS); };
const offBadge = () => `<span class="isbadge off">${ic('pin')} غير متاحة حالياً${IP().resume ? ' · تُستأنف ' + esc(IP().resume) : ''}</span>`;

/* the two kinds side by side (used on #services) */
const twoKinds = () => `<div class="istwo">
  <a href="#session-online" style="--c:#E58A00"><b>${ic('globe')} ${esc(ON().title || 'جلسة فردية أونلاين')}</b><span class="isbadge on">${ic('check')} متاحة الآن</span><small>${esc(ON().line || '')}</small><span class="go">احجز موعدك أونلاين ←</span></a>
  <a href="#session-clinic" style="--c:#1B5E91" class="${ipOff() ? 'off' : ''}"><b>${ic('pin')} ${esc(IP().title || 'جلسة فردية حضورية')}</b>${ipOff() ? offBadge() : `<span class="isbadge on">${ic('check')} متاحة</span>`}<small>${ipOff() ? esc(IP().notice || '') : 'في العيادة بوهران.'}</small><span class="go">${ipOff() ? 'التفاصيل ←' : 'احجز موعدك حضورياً ←'}</span></a></div>`;

/* #session-online — its own space */
V['session-online'] = () => { css(); const P = pk();
  return `<section class="phead" style="padding-bottom:14px"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="#session">جلسة نفسية فردية</a> / أونلاين</div>
  <div class="ishero"><div><span class="isbadge on">${ic('check')} متاحة الآن</span><h1>${esc(ON().title || 'جلسة فردية أونلاين')}</h1>
    <p class="lead muted">جلسة علاج معرفي سلوكي (TCC) مع الأخصائي النفسي تابتي وليد، من بيتك، عبر رابط فيديو خاص يُرسل بعد تأكيد الموعد. ساعة كحدّ أقصى.</p>
    <div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn o" type="button" data-isbook="single">${ic('compass')} اختر اليوم والساعة</button><a class="btn ghost" href="#consent">الموافقة المستنيرة</a></div></div>
    <figure style="margin:0"><img src="assets/photos/walid-chair.jpg" width="900" height="900" alt="الأخصائي النفسي تابتي وليد جالس في مكتبه يدوّن ملاحظات" decoding="async"></figure></div></div></section>
  <section class="band" style="padding-top:8px"><div class="wrap"><h2>اختر صيغتك</h2><div class="ispk">${P.map(p => `<article><h3>${esc(p.name)}</h3><div class="pr">${esc(p.price || '')}${p.old ? `<s>${Number(p.old).toLocaleString('fr-FR').replace(/ | /g, ',')} دج</s>` : ''}</div>${(p.points || []).length ? `<ul>${p.points.slice(0, 4).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<button class="btn o" type="button" data-isbook="${esc(p.id)}">${ic('compass')} احجز أونلاين</button></article>`).join('')}</div></div></section>
  <section class="band" style="padding-top:6px"><div class="wrap"><h2>كيف يتم الحجز والدفع؟</h2><ol class="ispay" style="padding:0;margin:0">
    <li><span>اختر الصيغة ثم اليوم والساعة من المواعيد المتاحة.</span></li>
    <li><span>أرسل طلب الموعد عبر واتساب برسالة جاهزة. الطلب ليس موعداً مؤكَّداً بعد.</span></li>
    <li><span>يؤكّد الأخصائي الموعد، وتصلك تفاصيل الدفع على واتساب.<span class="ispm">${pm().map(x => `<span>${esc(x)}</span>`).join('')}</span></span></li>
    <li><span>أرسل وصل الدفع، وبعد التحقق يصلك رابط الجلسة الخاص بك.</span></li></ol>
    <p class="small muted" style="margin-top:10px">${ic('lock')} لا نطلب منك أبداً كلمة سرّ أو رمز تحقّق. الضغط على زر الحجز لا يعني الدفع.</p></div></section>
  <section class="band" style="padding-top:6px"><div class="wrap"><h2>قبل الجلسة</h2><div class="isreq">
    <div>${ic('globe')}<span>اتصال إنترنت مستقر، وهاتف أو حاسوب بكاميرا.</span></div><div>${ic('lock')}<span>مكان هادئ ومغلق، لا يسمعك فيه أحد.</span></div>
    <div>${ic('chat')}<span>سماعات أذن إن أمكن، لمزيد من الخصوصية.</span></div><div>${ic('check')}<span>الطلب ليس موعداً مؤكَّداً: يصلك التأكيد والرابط من الأخصائي.</span></div></div>
    <p class="small muted" style="margin-top:14px">${ic('pin')} تبحث عن جلسة حضورية؟ <a href="#session-clinic">${ipOff() ? 'غير متاحة حالياً، التفاصيل هنا' : 'احجز حضورياً'}</a>.</p></div></section>`; };
after['session-online'] = () => $$('[data-isbook]').forEach(b => b.onclick = () => T.book && T.book(b.dataset.isbook, { type: 'أونلاين' }));

/* #session-clinic — in-person, closed during leave */
V['session-clinic'] = () => { css(); const off = ipOff();
  return `<section class="phead" style="padding-bottom:14px"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="#session">جلسة نفسية فردية</a> / حضورية</div>
  <div class="ishero"><div>${off ? offBadge() : `<span class="isbadge on">${ic('check')} متاحة</span>`}<h1>${esc(IP().title || 'جلسة فردية حضورية')}</h1>
    <p class="lead muted">جلسة في العيادة بوهران مع الأخصائي النفسي تابتي وليد، ساعة كحدّ أقصى.</p>
    ${off ? `<div class="isoff">${ic('pin')}<h3 style="margin:6px 0">${esc(IP().notice || 'الجلسات الحضورية متوقفة مؤقتاً.')}</h3><p class="muted" style="margin:0 0 12px">${IP().resume ? 'تُستأنف المواعيد الحضورية <b>' + esc(IP().resume) + '</b>. ' : ''}في الأثناء، الجلسات الفردية أونلاين متاحة.</p>
      <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap"><a class="btn o" href="#session-online">${ic('globe')} احجز جلسة أونلاين</a><a class="btn ghost" href="${T.wa ? T.wa('مرحباً، أرغب في أن تُعلموني عند استئناف الجلسات الفردية الحضورية بالعيادة.') : '#contact'}" target="_blank" rel="noopener">أعلمني عند الاستئناف</a></div></div>`
    : `<button class="btn o" type="button" id="isclinic">${ic('compass')} اختر اليوم والساعة</button>`}</div>
    <figure style="margin:0"><img src="assets/cards/individual-session-800.webp" width="800" height="533" alt="الأخصائي النفسي تابتي وليد يستمع لمسترشد خلال جلسة نفسية فردية في العيادة" decoding="async" style="object-position:76% 30%"></figure></div></div></section>`; };
after['session-clinic'] = () => { const b = $('#isclinic'); if (b) b.onclick = () => T.book && T.book('single', { type: 'حضوري بالعيادة' }); };

/* #session — the individual-session path starts here: two choices only, nothing else */
V.session = () => { css(); return `<section class="phead" style="padding-bottom:20px"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / جلسة نفسية فردية</div>
  <h1 style="margin:6px 0 8px">جلسة نفسية فردية</h1><p class="lead muted">مع الأخصائي النفسي تابتي وليد. اختر نوع الجلسة:</p>${twoKinds()}</div></section>`; };
/* focus mode: on the individual-session path, hide everything that leads elsewhere (sources, profile card with other services, quick bar, bottom bar) */
const FOCUS = /^(session|session-online|session-clinic)$/;
const focus = () => { const h = (location.hash || '').replace(/^#\/?/, '').split(/[?&]/)[0]; document.body.classList.toggle('fx-ind', FOCUS.test(h)); };
addEventListener('hashchange', focus); focus();

/* #services: the two kinds at the top, clearly separated */
const ps = V.services; if (ps) V.services = () => { css(); const h = ps(), i = h.indexOf('</section>');
  const block = `<section class="band" style="padding:18px 0 4px"><div class="wrap"><h2 style="margin-top:0">الجلسات الفردية</h2>${twoKinds()}</div></section>`;
  return i > -1 ? h.slice(0, i + 10) + block + h.slice(i + 10) : block + h; };
T.indiv = { ipOff, twoKinds };
})();
