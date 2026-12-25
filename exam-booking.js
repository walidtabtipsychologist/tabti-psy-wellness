/* #exam-booking — landing page: book a session with Walid for BAC / BEM exam preparation (Dec 2026).
   Choices: exam (BAC/BEM) · format (individual / small group) · place (online / in-clinic) · who fills the form (adult student / parent).
   Individual → the existing booking calendar (booking.js, T.book) with the choices pre-filled.
   Group → published exam groups from the shared backend (TWG, program 'exam'), or a general request when none is open.
   Collects contact details only; clinical intake stays separate. Prices and dates come from data, never invented. */
(function () {
const T = window.TW, G = window.TWG; if (!T || !G || !T.gb) return;
const { $, $$, esc, ic, V, after } = T;
const P = () => (window.TW_PROGRAMS && window.TW_PROGRAMS.exam) || {};
const st = { exam: '', fmt: '', place: '', who: '' };
const reopen = () => (T.S && T.S.clinicReopen) || 'بعد عيد الفطر';
const single = () => ((T.S && T.S.packages) || []).find(p => p.id === 'single');

const CSS = `<style id="eb-css">
.ebhero{display:grid;gap:26px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center}
.ebhero h1{font-size:clamp(28px,4.4vw,44px);line-height:1.25;color:#1F2F5C;margin:8px 0 12px}
.ebhero figure{margin:0;position:relative}.ebhero img{width:100%;height:auto;display:block;border-radius:24px;box-shadow:0 18px 40px rgba(31,47,92,.14)}
.ebtags{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.ebtags span{display:inline-flex;gap:6px;align-items:center;background:#fff;border:1px solid #E3E8F1;border-radius:99px;padding:6px 12px;font-weight:700;font-size:14px}.ebtags svg{width:16px;height:16px;color:#6D2077}
@media(max-width:860px){.ebhero{grid-template-columns:1fr;gap:18px}}
.ebwhy{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.ebwhy div{background:#fff;border:1px solid #E3E8F1;border-radius:18px;padding:16px}.ebwhy .bdg{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--b);color:var(--k);margin-bottom:8px}.ebwhy svg{width:24px;height:24px}.ebwhy b{display:block;font:800 16.5px var(--disp);color:#1F2F5C;margin-bottom:4px}.ebwhy p{margin:0;color:#4A5367;font-size:14.5px;line-height:1.7}
.ebbox{background:#fff;border:1.5px solid #E1D6EA;border-radius:26px;padding:clamp(16px,3vw,28px);box-shadow:0 16px 40px rgba(109,32,119,.08)}
.ebstep{margin:0 0 18px}.ebstep>p{margin:0 0 8px;font:800 16px var(--disp);color:#1F2F5C;display:flex;gap:8px;align-items:center}.ebstep>p i{font-style:normal;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#6D2077;color:#fff;font-size:14px}
.ebopts{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr))}
.ebopt{display:flex;gap:10px;align-items:center;text-align:start;width:100%;min-height:64px;padding:10px 14px;border-radius:16px;border:1.5px solid #D9DFEA;background:#FAFBFD;font:inherit;color:inherit;cursor:pointer}
.ebopt svg{width:26px;height:26px;flex:none;color:#6D2077}.ebopt b{display:block;font:800 15.5px var(--disp)}.ebopt small{display:block;color:#5A6275;font-size:13px;line-height:1.5}
.ebopt[aria-pressed=true]{border-color:#6D2077;background:#F6EEF8;box-shadow:0 0 0 3px rgba(109,32,119,.12)}
.ebopt:disabled{opacity:.55;cursor:not-allowed;border-style:dashed}.ebopt:focus-visible{outline:3px solid #6D2077;outline-offset:2px}
.ebres{border-top:1px dashed #E1D6EA;padding-top:16px;margin-top:4px}
.ebsum{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.ebsum span{background:#F6EEF8;color:#6D2077;border-radius:99px;padding:4px 12px;font-weight:800;font-size:13.5px}
.ebind{display:grid;gap:14px;grid-template-columns:150px 1fr;align-items:center}.ebind img{width:100%;aspect-ratio:1;object-fit:cover;object-position:76% 30%;border-radius:18px}
@media(max-width:520px){.ebind{grid-template-columns:1fr}.ebind img{aspect-ratio:16/9}.ebopts{grid-template-columns:1fr}}
.ebfaq details{background:#fff;border:1px solid #E3E8F1;border-radius:14px;padding:12px 14px;margin-bottom:8px}.ebfaq summary{font-weight:800;cursor:pointer}.ebfaq p{margin:8px 0 0;color:#4A5367}
html[data-theme=dark] .ebwhy div,html[data-theme=dark] .ebbox,html[data-theme=dark] .ebfaq details,html[data-theme=dark] .ebtags span{background:#141a30;color:#fff;border-color:#2c3560}
html[data-theme=dark] .ebopt{background:#1a2140;border-color:#2c3560;color:#fff}html[data-theme=dark] .ebhero h1,html[data-theme=dark] .ebwhy b,html[data-theme=dark] .ebstep>p{color:#fff}
</style>`;

const opt = (k, v, icon, title, sub, dis) => `<button type="button" class="ebopt" data-k="${k}" data-v="${v}" aria-pressed="${st[k] === v}"${dis ? ' disabled aria-disabled="true"' : ''}>${ic(icon)}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
const WHY = [['pulse', '#F6EEF8', '#6D2077', 'قلق الامتحان', 'نفهم ما يحدث في الجسم والعقل قبل الامتحان، ونتدرّب على أدوات تهدئة تُستعمل في القسم.'],
  ['compass', '#EAF2FB', '#1B5E91', 'التركيز وتنظيم المراجعة', 'خطة مراجعة واقعية، فترات عمل وراحة، والتعامل مع التشتّت والتأجيل.'],
  ['leaf', '#EEF6EA', '#3E7A2A', 'النوم والروتين', 'روتين يومي يساعد على النوم والطاقة في أسابيع المراجعة.'],
  ['check', '#FFF3E6', '#B86A00', 'خطة يوم الامتحان', 'ماذا أفعل في الصباح، وعند ورقة صعبة، وبين المادتين.']];

V['exam-booking'] = () => {
  if (!$('#eb-css')) document.head.insertAdjacentHTML('beforeend', CSS); T.gb.css();
  const ex = P();
  return `<section class="phead" style="padding-bottom:16px"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="${esc(ex.url || '#bac')}">الباك والبيام</a> / احجز موعداً</div>
  <div class="ebhero"><div><span class="kicker">البكالوريا (BAC) · شهادة التعليم المتوسط (BEM)</span>
    <h1>احجز موعدك للتحضير النفسي للامتحانات</h1>
    <p class="lead muted">حصة فردية أو مجموعة صغيرة، أونلاين أو حضورياً في العيادة بوهران، مع الأخصائي النفسي تابتي وليد.</p>
    <div class="ebtags"><span>${ic('user')} فردي</span><span>${ic('layers')} جماعي</span><span>${ic('globe')} أونلاين</span><span>${ic('pin')} حضوري بوهران</span></div>
    <div class="row" style="gap:10px;flex-wrap:wrap"><a class="btn o" href="#ebbook" id="ebgo">${ic('compass')} احجز الآن</a><a class="btn ghost" href="${esc(ex.url || '#bac')}">اكتشف البرنامج</a></div></div>
    <figure><img src="assets/cards/exam-students-800.webp" srcset="assets/cards/exam-students-480.webp 480w, assets/cards/exam-students-800.webp 800w" sizes="(max-width:860px) 100vw, 50vw" width="800" height="800" alt="تلاميذ وطلبة جزائريون من المتوسط والثانوي يراجعون معاً حول طاولة" decoding="async"></figure></div></div></section>
  <section class="band" style="padding-top:8px"><div class="wrap"><h2>على ماذا نشتغل؟</h2>
    <div class="ebwhy">${WHY.map(w => `<div><span class="bdg" style="--b:${w[1]};--k:${w[2]}">${ic(w[0])}</span><b>${w[3]}</b><p>${w[4]}</p></div>`).join('')}</div>
    <p class="small muted" style="margin-top:10px">نشتغل بأدوات العلاج المعرفي السلوكي (CBT). الهدف علاقة أهدأ مع ضغط الامتحان، لا وعود بنتائج.</p></div></section>
  <section class="band" style="padding-top:6px"><div class="wrap" style="max-width:880px"><h2 id="ebbook" tabindex="-1">احجز في 4 خطوات</h2>
    <div class="ebbox" id="ebbox" data-nogate></div></div></section>
  <section class="band" style="padding-top:6px"><div class="wrap ebfaq" style="max-width:880px"><h2>أسئلة متكرّرة</h2>
    <details><summary>هل يُعدّ الطلب موعداً مؤكَّداً؟</summary><p>لا. نراجع كل طلب ثم نؤكّد الموعد أو المكان في المجموعة برسالة منفصلة.</p></details>
    <details><summary>التلميذ قاصر، من يحجز؟</summary><p>يملأ وليّ الأمر الطلب ويوافق على المرافقة. نتواصل معه قبل أول لقاء، ويشارك التلميذ بموافقته هو أيضاً.</p></details>
    <details><summary>كم السعر؟</summary><p>${single() ? `الحصة الفردية: ${esc(single().price || (single().dzd + ' دج'))}، ساعة كحدّ أقصى.` : 'الحصة الفردية: يُعلن قريباً.'} المجموعات: ${esc(ex.groupPrice || 'يُعلن قريباً')}.</p></details>
    <details><summary>كيف تتم الحصة أونلاين؟</summary><p>عبر رابط فيديو خاص يُرسل بعد التأكيد، لك وحدك أو للمشاركين المؤكَّدين في المجموعة.</p></details>
    <details><summary>متى يبدأ العمل الحضوري؟</summary><p>العيادة بوهران تستقبل المواعيد الحضورية ${esc(reopen())}.</p></details>
    <p class="small muted">المرافقة النفسية لا تُغني عن المتابعة الطبية عند الحاجة.</p></div></section>`;
};

async function draw() {
  const box = $('#ebbox'); if (!box) return;
  const ipOff = st.fmt === 'ind' && T.indiv && T.indiv.ipOff(); if (ipOff && st.place === 'clinic') st.place = '';
  const done = st.exam && st.fmt && st.place && st.who;
  const examN = st.exam === 'bac' ? 'BAC' : 'BEM', placeN = st.place === 'online' ? 'أونلاين' : 'حضوري بالعيادة', whoN = st.who === 'guardian' ? 'وليّ الأمر' : 'الطالب';
  box.innerHTML = `
    <div class="ebstep"><p><i>1</i> الامتحان</p><div class="ebopts">${opt('exam', 'bac', 'doc', 'البكالوريا (BAC)', 'السنة الثالثة ثانوي')}${opt('exam', 'bem', 'doc', 'شهادة التعليم المتوسط (BEM)', 'السنة الرابعة متوسط')}</div></div>
    <div class="ebstep"><p><i>2</i> نوع الحصة</p><div class="ebopts">${opt('fmt', 'ind', 'user', 'حصة فردية', 'أنت والأخصائي فقط')}${opt('fmt', 'grp', 'layers', 'مجموعة صغيرة', 'بأماكن محدودة')}</div></div>
    <div class="ebstep"><p><i>3</i> المكان</p><div class="ebopts">${opt('place', 'online', 'globe', 'أونلاين', 'من البيت، برابط خاص')}${ipOff ? opt('place', 'clinic', 'pin', 'حضوري بالعيادة', 'غير متاح حالياً حتى العودة من العطلة', true) : opt('place', 'clinic', 'pin', 'حضوري بالعيادة', 'وهران · ' + esc(reopen()))}</div></div>
    <div class="ebstep"><p><i>4</i> من يملأ الطلب؟</p><div class="ebopts">${opt('who', 'adult', 'user', 'الطالب', '18 سنة فما فوق')}${opt('who', 'guardian', 'lock', 'وليّ الأمر', 'إذا كان التلميذ قاصراً')}</div></div>
    <div class="ebres" id="ebres" aria-live="polite">${done ? `<div class="ebsum"><span>${examN}</span><span>${st.fmt === 'ind' ? 'فردي' : 'جماعي'}</span><span>${placeN}</span><span>${whoN}</span></div><div id="ebout"><p class="muted">…</p></div>` : '<p class="muted" style="margin:0">اختر في كل خطوة لتظهر طريقة الحجز المناسبة.</p>'}</div>`;
  $$('.ebopt', box).forEach(b => b.onclick = () => { st[b.dataset.k] = b.dataset.v; draw().then(() => { const n = $(`.ebopt[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`); n && n.focus({ preventScroll: true }); }); });
  if (!done) return;
  const out = $('#ebout');
  const minorNote = st.who === 'guardian' ? `<p class="gbnote">اكتب اسمك أنت (وليّ الأمر) ووسيلة تواصلك. نتواصل معك قبل أول لقاء، ويشارك التلميذ بموافقته.</p>` : '';
  if (st.fmt === 'ind') {
    const p = single();
    out.innerHTML = `<div class="ebind"><img src="assets/cards/individual-session-480.webp" alt="الأخصائي النفسي تابتي وليد يستمع لمسترشد خلال جلسة نفسية فردية" loading="lazy"><div>
      <h3 style="margin:0 0 4px">حصة فردية · ${placeN}</h3><p class="muted" style="margin:0 0 10px">${p ? esc(p.price || '') + ' · ' : ''}ساعة كحدّ أقصى · تختار اليوم والساعة من المواعيد المتاحة.</p>${minorNote}
      <button class="btn o" type="button" id="ebind">${ic('compass')} اختر اليوم والساعة</button></div></div>`;
    $('#ebind').onclick = () => T.book && T.book('single', { type: st.place === 'online' ? 'أونلاين' : 'حضوري بالعيادة', note: `تحضير نفسي لامتحان ${examN} · الطلب من: ${whoN}` });
    return;
  }
  const extra = { program: 'exam', track: st.exam, requester: st.who, delivery: st.place };
  let list = []; try { list = await G.listGroups({ delivery: st.place, program: 'exam' }); } catch (e) { list = []; }
  out.innerHTML = T.gb.preview() + minorNote + (list.length ? `<h3 style="margin-top:0">المجموعات المتاحة · ${placeN}</h3><div class="gbgrid">${list.map(T.gb.cardHTML).join('')}</div><h3>أو أرسل طلباً عاماً</h3>` :
    `<p style="margin-top:0">لا توجد حالياً مجموعة ${st.place === 'online' ? 'أونلاين' : 'حضورية'} للامتحانات بموعد محدّد. أرسل طلبك ونخبرك عند فتح المجموعة القادمة.</p>`) +
    T.gb.formHTML('ebgf', null, false, extra);
  T.gb.wireCards(out, list, extra); T.gb.wireForm($('#ebgf'));
}
after['exam-booking'] = () => { draw();
  const go = $('#ebgo'); if (go) go.onclick = e => { e.preventDefault(); const h = $('#ebbook'); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => h.focus({ preventScroll: true }), 350); }; };

/* entry points: #bac tracks block and the home exam card */
const ob = V.bac; if (ob) V.bac = () => { const h = ob(); const cta = `<p style="margin-top:14px"><a class="btn o" href="#exam-booking">${ic('compass')} احجز موعداً: فردي أو جماعي، أونلاين أو حضوري</a></p>`;
  const k = h.indexOf('<div class="gbgrid">'); if (k < 0) return h; const e = h.indexOf('</section>', k); return e > -1 ? h.slice(0, e) + `<div class="wrap">${cta}</div>` + h.slice(e) : h; };
})();
