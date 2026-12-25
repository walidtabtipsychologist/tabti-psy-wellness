/* Tabti Psy Wellness — group booking flows (Dec 2026), on top of groups-api.js (window.TWG).
   Routes: #clinic-groups (in-clinic groups) · #group-online (online group funnel) · #groups-admin (authorized staff).
   Also: PSY SORTIE venue block on #nature (editable by staff), BAC/BEM tracks on #bac, the three group choices on #groups.
   Participation requests collect name + contact only. Clinical intake stays separate (done later, by the clinician).
   A request is not a booking: staff review it, then confirm when a place is assigned. */
(function () {
const T = window.TW, G = window.TWG; if (!T || !G) return;
const { $, $$, esc, ic, V, after } = T;
const AR_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const SOON = 'يُعلن قريباً';
const RECEIVED = 'تم استلام طلب المشاركة. سنتواصل معك بعد مراجعته';
const ST = { pending_review: ['قيد المراجعة', '#B86A00'], confirmed: ['مؤكَّد', '#2E7D32'], waitlisted: ['قائمة الانتظار', '#1B5E91'], cancelled: ['ملغى', '#7A8296'], declined: ['غير مقبول', '#B42318'] };
const SST = { scheduled: 'مبرمجة', postponed: 'مؤجَّلة', cancelled: 'ملغاة', completed: 'تمّت' };
const alg = iso => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Algiers', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).forEach(x => p[x.type] = x.value); return p; };
const WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const fdt = iso => { if (!iso) return ''; const p = alg(iso); return `${AR_DAYS[WD[p.weekday]]} ${+p.day} ${AR_MONTHS[+p.month - 1]} ${p.year} · ${p.hour}:${p.minute}`; };
const fdate = d => { if (!d) return ''; const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number); return `${dd} ${AR_MONTHS[m - 1]} ${y}`; };
const intl = p => { let d = String(p || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '213' + d.slice(1); return d; };
const chip = s => { const x = ST[s] || [s, '#555']; return `<span class="gbchip" style="--k:${x[1]}">${x[0]}</span>`; };

const CSS = `<style id="gb-css">
.gbgrid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
.gbcard{background:#fff;border:1px solid #E3E8F1;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:8px;border-top:4px solid var(--c,#1B5E91)}
.gbcard h3{margin:0;font-size:19px}.gbcard .meta{display:grid;gap:4px;font-size:14.5px;color:#4A5367}.gbcard .meta span{display:flex;gap:6px;align-items:flex-start}.gbcard .meta svg{width:17px;height:17px;flex:none;margin-top:3px;color:var(--c,#1B5E91)}
.gbchip{display:inline-flex;align-items:center;gap:5px;border-radius:99px;padding:3px 11px;font:700 12.5px var(--disp);color:var(--k);background:color-mix(in srgb,var(--k) 11%,#fff);border:1px solid color-mix(in srgb,var(--k) 30%,#fff);width:max-content}
.gbcard .acts{margin-top:auto;display:flex;gap:8px;flex-wrap:wrap}
.gbempty{text-align:center;padding:28px 16px;border:2px dashed #D3DCEA;border-radius:22px;background:#FAFBFD}.gbempty svg{width:40px;height:40px;color:#1B5E91}
.gbform{background:#F7F9FC;border:1px solid #E3E8F1;border-radius:18px;padding:16px;display:grid;gap:10px;margin-top:6px}
.gbform label{display:grid;gap:4px;font-weight:700;font-size:14.5px}.gbform input,.gbform select,.gbform textarea{font:inherit;padding:11px 12px;border:1.5px solid #D3DCEA;border-radius:12px;background:#fff;min-height:44px;box-sizing:border-box;width:100%}
.gbform .two{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.gbform .chk{display:flex;gap:8px;align-items:flex-start;font-weight:400}.gbform .chk input{width:20px;min-height:20px;margin-top:3px;flex:none}
.gbform .err{color:#B42318;min-height:1em;margin:0;font-weight:700}
.gbok{background:#EEF7EE;border:1px solid #BFE0C0;border-radius:18px;padding:16px;font-weight:700;color:#1F5A22}.gbok p{margin:6px 0 0;font-weight:400;color:#2F4F31}
.gbnote{font-size:13.5px;color:#5A6275;background:#F6F7FA;border-radius:12px;padding:10px 12px}
.gbhero{display:grid;gap:26px;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);align-items:center}
.gbhero h1{font-size:clamp(28px,4.6vw,44px);line-height:1.2;color:#1F2F5C;margin:8px 0 10px}
.gbhero figure{margin:0}.gbhero img{width:100%;height:auto;display:block;border-radius:22px;box-shadow:0 18px 40px rgba(31,47,92,.14)}
@media(max-width:860px){.gbhero{grid-template-columns:1fr;gap:18px}}
.gbsteps{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));counter-reset:s}
.gbsteps div{background:#fff;border:1px solid #E3E8F1;border-radius:16px;padding:12px 14px;counter-increment:s}.gbsteps div:before{content:counter(s);display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#1B5E91;color:#fff;font-weight:800;margin-inline-end:8px}
.gbvenue{display:grid;gap:10px;grid-template-columns:auto 1fr;align-items:start;background:#fff;border:1px solid #DDE6DA;border-radius:20px;padding:16px;border-inline-start:5px solid #3E7A2A}
.gbvenue>svg{width:30px;height:30px;color:#3E7A2A}.gbvenue h3{margin:0 0 4px}.gbvenue dl{margin:0;display:grid;gap:4px}.gbvenue dt{font-size:12.5px;color:#7A8296;font-weight:700}.gbvenue dd{margin:0 0 4px}
.gbchoice{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
.gbchoice a{display:flex;gap:10px;align-items:center;text-decoration:none;color:inherit;background:#fff;border:1.5px solid color-mix(in srgb,var(--c) 30%,#fff);border-radius:16px;padding:12px 14px}
.gbchoice a svg{width:26px;height:26px;color:var(--c);flex:none}.gbchoice b{display:block;color:var(--c);font:800 16px var(--disp)}.gbchoice small{color:#5A6275}
.gbadm .tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.gbadm table{width:100%;border-collapse:collapse;font-size:14px}.gbadm td,.gbadm th{border-bottom:1px solid #E3E8F1;padding:8px 6px;text-align:start;vertical-align:top}
.gbadm .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.gbadm .btn.xs{min-height:36px;padding:5px 11px;font-size:13px}
.gbreq{background:#fff;border:1px solid #E3E8F1;border-radius:14px;padding:12px;margin-bottom:8px;display:grid;gap:6px}
.gbatt label{display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px dashed #E3E8F1}.gbatt input{width:20px;height:20px}
html[data-theme=dark] .gbcard,html[data-theme=dark] .gbvenue,html[data-theme=dark] .gbchoice a,html[data-theme=dark] .gbreq,html[data-theme=dark] .gbsteps div{background:#141a30;color:#fff;border-color:#2c3560}
html[data-theme=dark] .gbform{background:#1a2140;border-color:#2c3560}html[data-theme=dark] .gbhero h1{color:#fff}
</style>`;
const css = () => { if (!$('#gb-css')) document.head.insertAdjacentHTML('beforeend', CSS); };

/* ---------- shared request form ---------- */
const formHTML = (id, g, waitlist, x) => { x = x || {}; return `<form class="gbform" id="${id}" data-nogate novalidate data-group="${g ? esc(g.id) : ''}" data-delivery="${g ? esc(g.delivery) : esc(x.delivery || 'online')}" data-program="${esc(x.program || (g && g.program) || '')}" data-track="${esc(x.track || '')}" data-requester="${esc(x.requester || '')}">
  ${g ? `<p style="margin:0;font-weight:800">${waitlist ? 'الانضمام إلى قائمة الانتظار' : 'طلب المشاركة'}: ${esc(g.title)}</p>` : ''}
  <label>الاسم الكامل<input name="full_name" autocomplete="name" required maxlength="120"></label>
  <div class="two"><label>رقم الهاتف (واتساب)<input name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="25"></label><label>البريد الإلكتروني (اختياري)<input name="email" type="email" autocomplete="email" dir="ltr" maxlength="120"></label></div>
  <label>كيف تفضّل أن نتواصل معك؟<select name="preferred"><option value="whatsapp">واتساب</option><option value="phone">مكالمة هاتفية</option><option value="email">البريد الإلكتروني</option></select></label>
  <label class="chk"><input type="checkbox" name="consent" required><span>أوافق على استعمال هذه المعلومات للتواصل معي بخصوص طلب المشاركة فقط.</span></label>
  <p class="gbnote" style="margin:0">لا نطلب هنا أي معلومات علاجية. المقابلة الأولية للتأكّد من ملاءمة المجموعة تتم لاحقاً وبشكل منفصل.</p>
  <p class="err" role="alert"></p>
  <button class="btn o" type="submit" style="width:100%">${ic('check')} ${waitlist ? 'انضم إلى قائمة الانتظار' : 'أرسل طلب المشاركة'}</button></form>`; };
function wireForm(f, onDone) {
  /* the key is created once per form: a retry (double tap, network error) sends the same key → same request on the server */
  f.dataset.key = f.dataset.key || G.newKey();
  f.addEventListener('submit', async e => {
    e.preventDefault(); const er = $('.err', f), b = $('button[type=submit]', f); er.textContent = '';
    const d = Object.fromEntries(new FormData(f).entries());
    if (String(d.full_name || '').trim().length < 2) { er.textContent = 'أدخل اسمك الكامل.'; return f.full_name.focus(); }
    if (!G.normContact(d.phone, d.email)) { er.textContent = 'أضف رقم هاتف أو بريداً إلكترونياً للتواصل معك.'; return f.phone.focus(); }
    if (!f.consent.checked) { er.textContent = 'يرجى الموافقة على استعمال معلومات التواصل.'; return; }
    if (b.disabled) return; b.disabled = true; b.setAttribute('aria-busy', 'true');
    try {
      const r = await G.submitRequest({ group_id: f.dataset.group || null, delivery: f.dataset.delivery, full_name: d.full_name, phone: d.phone, email: d.email, preferred: d.preferred, key: f.dataset.key, program: f.dataset.program, track: f.dataset.track, requester: f.dataset.requester });
      T.hook && T.hook('bookings', { type: 'group-request', delivery: f.dataset.delivery, waitlisted: r.status === 'waitlisted' });
      const box = document.createElement('div'); box.className = 'gbok'; box.setAttribute('role', 'status'); box.tabIndex = -1;
      box.innerHTML = `${ic('check')} ${RECEIVED}${r.status === 'waitlisted' ? '<p>المجموعة مكتملة حالياً، وطلبك مسجّل في قائمة الانتظار.</p>' : ''}<p>لا يُعدّ هذا تأكيداً للمكان: يصلك تأكيد منفصل بعد المراجعة وتخصيص مكان متاح.</p>`;
      f.replaceWith(box); box.focus(); onDone && onDone(r);
    } catch (x) { er.textContent = x.message || 'تعذّر الإرسال، أعد المحاولة.'; b.disabled = false; b.removeAttribute('aria-busy'); }
  });
}

/* ---------- group cards ---------- */
const cardHTML = g => {
  const full = g.full, open = g.registration === 'open';
  const status = !open ? `<span class="gbchip" style="--k:#7A8296">التسجيل مغلق</span>` : full ? `<span class="gbchip" style="--k:#B42318">اكتملت الأماكن</span>` : `<span class="gbchip" style="--k:#2E7D32">التسجيل مفتوح</span>`;
  const when = [g.start_date ? 'ابتداءً من ' + fdate(g.start_date) : '', g.schedule_text].filter(Boolean).join(' · ') || SOON;
  let btn;
  if (!open) btn = `<button class="btn ghost" type="button" disabled>التسجيل مغلق حالياً</button>`;
  else if (full && g.waitlist_enabled) btn = `<button class="btn p" type="button" data-gbjoin="${esc(g.id)}" data-wl="1">${ic('layers')} انضم إلى قائمة الانتظار</button>`;
  else if (full) btn = `<button class="btn ghost" type="button" disabled aria-disabled="true">اكتملت الأماكن</button>`;
  else btn = `<button class="btn o" type="button" data-gbjoin="${esc(g.id)}">${ic('check')} أرسل طلب المشاركة</button>`;
  return `<article class="gbcard" style="--c:${g.delivery === 'clinic' ? '#1B5E91' : '#6D2077'}" id="gb-${esc(g.id)}"><div class="row" style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><h3>${esc(g.title)}</h3>${status}</div>
    ${g.description ? `<p class="small muted" style="margin:0">${esc(g.description)}</p>` : ''}
    <div class="meta"><span>${ic('compass')}<span><b>الموعد:</b> ${esc(when)}${g.next_session ? `<br><small>اللقاء القادم: ${fdt(g.next_session)}</small>` : ''}</span></span>
    ${g.delivery === 'clinic' ? `<span>${ic('pin')}<span><b>المكان:</b> ${esc(g.location || 'العيادة، وهران')}</span></span>` : `<span>${ic('globe')}<span><b>أونلاين:</b> يُرسل رابط اللقاء للمشاركين المؤكَّدين فقط</span></span>`}
    ${g.remaining != null ? `<span>${ic('user')}<span><b>الأماكن المتبقية:</b> ${g.remaining}</span></span>` : ''}</div>
    <div class="acts">${btn}</div><div class="gbslot"></div></article>`;
};
function wireCards(box, list, extra) {
  $$('[data-gbjoin]', box).forEach(b => b.onclick = () => {
    const g = list.find(x => x.id === b.dataset.gbjoin), slot = b.closest('.gbcard').querySelector('.gbslot');
    if (slot.firstChild) { slot.innerHTML = ''; b.setAttribute('aria-expanded', 'false'); return; }
    slot.innerHTML = formHTML('gbf-' + g.id, g, !!b.dataset.wl, typeof extra === 'function' ? extra() : extra); b.setAttribute('aria-expanded', 'true');
    const f = slot.querySelector('form'); wireForm(f); f.full_name.focus();
  });
}
const mine = async () => {
  const me = window.TWC ? await window.TWC.me().catch(() => null) : null; if (!me) return '';
  const rows = await G.myRequests().catch(() => []); if (!rows.length) return '';
  return `<h2 style="margin-top:28px">طلباتي</h2><div class="gbgrid">${rows.map(r => `<div class="gbcard"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(r.group_title || (r.delivery === 'online' ? 'مجموعة أونلاين' : 'مجموعة داخل العيادة'))}</b>${chip(r.status)}</div>
    <small class="muted">أُرسل ${fdt(r.created_at)}</small>${r.access_link ? `<a class="btn g" href="${esc(r.access_link)}" target="_blank" rel="noopener noreferrer">${ic('globe')} رابط اللقاء (خاص بك)</a>` : ''}</div>`).join('')}</div>`;
};
const preview = () => G.mode === 'local' ? `<p class="gbnote">وضع المعاينة: الطلبات والمجموعات محفوظة على هذا الجهاز فقط إلى أن يُربط الخادم المشترك.</p>` : '';

/* ---------- #clinic-groups ---------- */
V['clinic-groups'] = () => { css(); return T.head('الجلسات الجماعية داخل العيادة', '<a href="#groups">الجلسات الجماعية</a> / داخل العيادة', 'مجموعات صغيرة مؤطّرة، بأماكن محدودة، تُعقد في العيادة بوهران. أرسل طلب المشاركة، وبعد مراجعته نتواصل معك ونؤكّد مكانك.') +
  `<section class="band" style="padding-top:18px"><div class="wrap" id="gbclinic" data-nogate><p class="muted">…</p></div></section>`; };
after['clinic-groups'] = async () => {
  const box = $('#gbclinic'); if (!box) return;
  let list = []; try { list = await G.listGroups({ delivery: 'clinic' }); } catch (e) { box.innerHTML = `<p class="err">${esc(e.message)}</p>`; return; }
  const reopen = T.S && T.S.clinicReopen;
  box.innerHTML = preview() + (reopen ? `<p class="gbnote">${ic('pin')} العمل الحضوري بالعيادة يُستأنف <b>${esc(reopen)}</b>.</p>` : '') +
    (list.length ? `<div class="gbgrid">${list.map(cardHTML).join('')}</div>` :
      `<div class="gbempty">${ic('layers')}<h3>لا توجد مجموعة مفتوحة داخل العيادة حالياً</h3><p class="muted">تُنشر المجموعات هنا فور تحديد مواعيدها. يمكنك في الأثناء اختيار:</p><div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap"><a class="btn g" href="#nature">${ic('leaf')} خارج العيادة: PSY SORTIE</a><a class="btn p" href="#group-online">${ic('globe')} جلسة جماعية أونلاين</a></div></div>`) +
    await mine() + staffLink();
  wireCards(box, list); revealStaff();
};

/* ---------- #group-online (dedicated funnel) ---------- */
const ONL = { s: 'assets/cards/group-online-720.webp', l: 'assets/cards/group-online-1200.webp', alt: 'الأخصائي النفسي تابتي وليد يدير جلسة نفسية جماعية أونلاين مع أربعة مشاركين يظهرون على شاشة الحاسوب' };
V['group-online'] = () => { css(); return `<section class="phead" style="padding-bottom:10px"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="#groups">الجلسات الجماعية</a> / أونلاين</div>
  <div class="gbhero"><div><span class="kicker">مجموعات صغيرة · أماكن محدودة</span><h1>جلسة نفسية جماعية أونلاين</h1><p class="lead muted">لقاءات جماعية مؤطّرة ببروتوكول علمي، من بيتك. نراجع كل طلب قبل التأكيد، ويصل رابط اللقاء للمشاركين المؤكَّدين فقط.</p>
    <a class="btn o" href="#gbonlineform" id="gbgo">${ic('check')} أرسل طلب المشاركة</a></div>
  <figure><img src="${ONL.s}" srcset="${ONL.s} 720w, ${ONL.l} 1200w" sizes="(max-width:860px) 100vw, 55vw" width="1200" height="800" alt="${ONL.alt}" decoding="async"></figure></div></div></section>
  <section class="band" style="padding-top:10px"><div class="wrap" id="gbonline" data-nogate><p class="muted">…</p></div></section>`; };
after['group-online'] = async () => {
  const box = $('#gbonline'); if (!box) return;
  let list = []; try { list = await G.listGroups({ delivery: 'online' }); } catch (e) { list = []; }
  box.innerHTML = preview() + `<h2 style="margin-top:0">كيف يتم التسجيل؟</h2><div class="gbsteps"><div>ترسل طلب المشاركة (الاسم ووسيلة التواصل فقط).</div><div>نراجع الطلب ونتواصل معك لمقابلة قصيرة.</div><div>يصلك تأكيد منفصل عند تخصيص مكان لك.</div><div>يُرسل رابط اللقاء لك وحدك، بعد التأكيد.</div></div>` +
    (list.length ? `<h2>المجموعات المتاحة</h2><div class="gbgrid">${list.map(cardHTML).join('')}</div>` : '') +
    `<h2 id="gbonlineform" tabindex="-1">${list.length ? 'أو أرسل طلباً عاماً' : 'أرسل طلب المشاركة'}</h2><p class="muted" style="margin-top:0">${list.length ? 'إن لم تناسبك المواعيد أعلاه، نضيفك إلى أقرب مجموعة أونلاين تُفتح.' : 'لا توجد حالياً مجموعة أونلاين بموعد محدّد. أرسل طلبك وسنخبرك عند فتح المجموعة القادمة.'}</p>
    <div style="max-width:640px">${formHTML('gbonlinef', null, false)}</div>` + await mine() + staffLink();
  wireCards(box, list); wireForm($('#gbonlinef')); revealStaff();
  $('#gbgo').onclick = e => { e.preventDefault(); const h = $('#gbonlineform'); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); const f = $('#gbonlinef input[name=full_name]'); setTimeout(() => f && f.focus({ preventScroll: true }), 350); };
};

/* ---------- #groups: the three ways in ---------- */
const og = V.groups; if (og) V.groups = () => { css(); const h = og(), i = h.indexOf('</section>');
  const block = `<section class="band" style="padding:16px 0 0"><div class="wrap"><div class="gbchoice">
    <a href="#clinic-groups" style="--c:#1B5E91">${ic('layers')}<span><b>داخل العيادة</b><small>المجموعات المتاحة في العيادة بوهران</small></span></a>
    <a href="#${(T.QUICK && T.QUICK[2] && T.QUICK[2][0]) || 'nature'}" style="--c:#3E7A2A">${ic('leaf')}<span><b>خارج العيادة</b><small>خرجات PSY SORTIE في الطبيعة</small></span></a>
    <a href="#group-online" style="--c:#6D2077">${ic('globe')}<span><b>أونلاين</b><small>جلسة نفسية جماعية أونلاين</small></span></a></div></div></section>`;
  return i > -1 ? h.slice(0, i + 10) + block + h.slice(i + 10) : block + h; };

/* ---------- PSY SORTIE venue on #nature (admin-editable) ---------- */
const VKEY = 'psy_sortie_venue';
const venueHTML = v => {
  const def = (window.TW_PROGRAMS && window.TW_PROGRAMS.sortieVenueDefault) || 'وهران، قرب الواجهة البحرية';
  const ok = v && v.confirmed && v.garden;
  return `<div class="gbvenue" id="gbvenue">${ic('pin')}<div><h3>مكان الخرجة</h3>${ok ? `<dl><dt>الحديقة</dt><dd><b>${esc(v.garden)}</b></dd>${v.address ? `<dt>العنوان</dt><dd>${esc(v.address)}</dd>` : ''}${v.meeting_point ? `<dt>نقطة الالتقاء</dt><dd>${esc(v.meeting_point)}</dd>` : ''}</dl>${/^https:\/\//.test(v.map_url || '') ? `<a class="btn g" href="${esc(v.map_url)}" target="_blank" rel="noopener noreferrer">${ic('pin')} افتح الخريطة</a>` : ''}`
    : `<p style="margin:0"><b>${esc(def)}</b></p><p class="small muted" style="margin:4px 0 0">اسم الحديقة ونقطة الالتقاء يُعلنان بعد التأكيد.</p>`}<div class="gbvadm"></div></div></div>`;
};
const venueForm = v => `<form class="gbform" id="gbvf" data-nogate><b>تعديل مكان الخرجة (للفريق فقط)</b>
  <label class="chk"><input type="checkbox" name="confirmed" ${v && v.confirmed ? 'checked' : ''}><span>المكان مؤكَّد (يُعرض للزوار)</span></label>
  <label>اسم الحديقة<input name="garden" value="${esc((v && v.garden) || '')}" maxlength="120"></label>
  <label>العنوان<input name="address" value="${esc((v && v.address) || '')}" maxlength="200"></label>
  <label>نقطة الالتقاء<input name="meeting_point" value="${esc((v && v.meeting_point) || '')}" maxlength="200"></label>
  <label>رابط الخريطة (https://…)<input name="map_url" type="url" dir="ltr" value="${esc((v && v.map_url) || '')}" maxlength="500"></label>
  <p class="err" role="alert"></p><button class="btn g" type="submit">${ic('check')} حفظ</button></form>`;
async function venueMount(holder, openEdit) {
  if (!holder) return; let v = null; try { v = await G.settings(VKEY); } catch (e) { v = null; }
  holder.innerHTML = venueHTML(v);
  if (!(await G.isStaff().catch(() => false))) return;
  const a = $('.gbvadm', holder); a.innerHTML = `<button class="btn ghost xs" type="button" style="margin-top:8px">${ic('doc')} تعديل المكان</button>`;
  const edit = () => { a.innerHTML = venueForm(v); wireVenue($('#gbvf', holder), () => venueMount(holder)); };
  a.firstChild.onclick = edit; if (openEdit) edit();
}
function wireVenue(f, done) {
  f.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f).entries()), er = $('.err', f);
    if (d.map_url && !/^https:\/\//.test(d.map_url)) { er.textContent = 'رابط الخريطة يجب أن يبدأ بـ https://'; return; }
    if (f.confirmed.checked && !String(d.garden || '').trim()) { er.textContent = 'أدخل اسم الحديقة قبل تأكيد المكان.'; return; }
    try { await G.saveSettings(VKEY, { confirmed: f.confirmed.checked, garden: (d.garden || '').trim(), address: (d.address || '').trim(), meeting_point: (d.meeting_point || '').trim(), map_url: (d.map_url || '').trim() }); T.toast('تمّ حفظ مكان الخرجة'); done && done(); }
    catch (x) { er.textContent = x.message; } };
}
const an = after.nature; after.nature = () => { if (an) an(); css(); const m = $('#main'); if (!m || $('#gbvenue')) return;
  const first = m.querySelector('section'); const holder = document.createElement('section'); holder.className = 'band'; holder.style.padding = '14px 0 0'; holder.innerHTML = '<div class="wrap"></div>';
  first ? first.after(holder) : m.prepend(holder); venueMount(holder.firstChild); };

/* ---------- #bac: the two tracks (editable in programs-data.js) ---------- */
const ob = V.bac; if (ob) V.bac = () => { const P = window.TW_PROGRAMS || {}, ex = P.exam || {}; const h = ob(), i = h.indexOf('</section>'); if (!ex.tracks) return h;
  const f = (k, v) => `<dt>${k}</dt><dd>${v ? esc(v) : `<span style="color:#B86A00;font-weight:700">${SOON}</span>`}</dd>`;
  const block = `<section class="band" style="padding-top:18px"><div class="wrap"><h2>${esc(ex.title || 'برنامج التحضير النفسي للباك والبيام')}</h2><p class="muted">${esc(ex.line || '')}</p><div class="gbgrid">${ex.tracks.map((t, n) => `<article class="gbcard" style="--c:${n ? '#5DA645' : '#2B4C9B'}"><h3>${esc(t.name)}</h3><p class="small muted" style="margin:0">${esc(t.who || '')}</p><dl class="meta" style="margin:0">${f('محتوى البرنامج', t.content)}${f('المواعيد', t.dates)}${f('الصيغة', t.format)}${f('التسجيل', t.registration)}</dl></article>`).join('')}</div></div></section>`;
  css(); return i > -1 ? h.slice(0, i + 10) + block + h.slice(i + 10) : h + block; };

/* ---------- #groups-admin (authorized staff) ---------- */
const staffLink = () => `<p class="small" style="margin-top:22px" data-gbstaff hidden><a href="#groups-admin">${ic('lock')} إدارة المجموعات (الفريق)</a></p>`;
const revealStaff = async () => { if (await G.isStaff().catch(() => false)) $$('[data-gbstaff]').forEach(x => x.hidden = false); };
let tab = 'groups', selGroup = null, editing = null, lastConfirm = null;
V['groups-admin'] = () => { css(); return T.head('إدارة المجموعات', '<a href="#groups">الجلسات الجماعية</a> / الإدارة', 'المجموعات، اللقاءات، طلبات المشاركة، قائمة الانتظار والحضور. خاص بالفريق المعتمد.') + `<section class="band" style="padding-top:18px"><div class="wrap gbadm" id="gbadm" data-nogate><p class="muted">…</p></div></section>`; };
after['groups-admin'] = () => drawAdmin();
async function drawAdmin() {
  const box = $('#gbadm'); if (!box) return;
  if (!(await G.isStaff().catch(() => false))) {
    box.innerHTML = `<div class="card" style="text-align:center"><h3>هذه الصفحة خاصة بالفريق المعتمد</h3><p class="muted">سجّل الدخول بحساب المعالج أو حساب فريق العمل.</p><a class="btn p" href="#account">تسجيل الدخول</a>${G.mode === 'local' ? `<p class="gbnote" style="margin-top:14px">وضع المعاينة (بيانات هذا الجهاز فقط): <button class="btn ghost xs" type="button" id="gbprev">فعّل الإدارة للمعاينة على هذا الجهاز</button></p>` : ''}</div>`;
    const p = $('#gbprev'); if (p) p.onclick = () => { G.setStaffPreview(true).then(drawAdmin); }; return;
  }
  const TABS = [['groups', 'المجموعات'], ['requests', 'الطلبات وقائمة الانتظار'], ['sessions', 'اللقاءات والحضور'], ['venue', 'مكان PSY SORTIE']];
  box.innerHTML = preview() + `<div class="tabs" role="tablist">${TABS.map(([k, l]) => `<button class="btn ${tab === k ? 'p' : 'ghost'}" type="button" role="tab" aria-selected="${tab === k}" data-gbtab="${k}">${l}</button>`).join('')}</div><div id="gbbody"><p class="muted">…</p></div>`;
  $$('[data-gbtab]', box).forEach(b => b.onclick = () => { tab = b.dataset.gbtab; editing = null; drawAdmin(); });
  const el = $('#gbbody');
  try {
    const groups = await G.staffGroups();
    if (tab === 'groups') admGroups(el, groups);
    else if (tab === 'requests') await admRequests(el, groups);
    else if (tab === 'sessions') await admSessions(el, groups);
    else await venueMount(el, true);
  } catch (e) { el.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
}
const groupForm = g => `<form class="gbform" id="gbgf" data-nogate><b>${g && g.id ? 'تعديل المجموعة' : 'مجموعة جديدة'}</b>
  <label>العنوان<input name="title" required maxlength="160" value="${esc((g && g.title) || '')}"></label>
  <label>وصف قصير<textarea name="description" rows="2" maxlength="600">${esc((g && g.description) || '')}</textarea></label>
  <div class="two"><label>الصيغة<select name="delivery"><option value="clinic" ${g && g.delivery === 'clinic' ? 'selected' : ''}>داخل العيادة</option><option value="online" ${g && g.delivery === 'online' ? 'selected' : ''}>أونلاين</option></select></label>
  <label>عدد الأماكن<input name="capacity" type="number" min="1" max="200" required value="${esc((g && g.capacity) || 8)}"></label></div>
  <label>مكان العيادة (للمجموعات الحضورية)<input name="location" maxlength="200" value="${esc((g && g.location) || '')}"></label>
  <label>رابط اللقاء أونلاين (محمي: يظهر للفريق والمشاركين المؤكَّدين فقط)<input name="access_link" type="url" dir="ltr" maxlength="500" value="${esc((g && g.access_link) || '')}"></label>
  <div class="two"><label>تاريخ البداية (مؤكَّد فقط)<input name="start_date" type="date" value="${esc((g && g.start_date) || '')}"></label><label>الموعد بالنص<input name="schedule_text" maxlength="160" placeholder="مثال: كل سبت 14:00 · 6 لقاءات" value="${esc((g && g.schedule_text) || '')}"></label></div>
  <div class="two"><label>التسجيل<select name="registration"><option value="closed">مغلق</option><option value="open" ${g && g.registration === 'open' ? 'selected' : ''}>مفتوح</option></select></label></div>
  <label class="chk"><input type="checkbox" name="waitlist_enabled" ${g && g.waitlist_enabled ? 'checked' : ''}><span>تفعيل قائمة الانتظار عند اكتمال الأماكن</span></label>
  <label class="chk"><input type="checkbox" name="show_remaining" ${g && g.show_remaining ? 'checked' : ''}><span>إظهار عدد الأماكن المتبقية للزوار</span></label>
  <label class="chk"><input type="checkbox" name="program" value="exam" ${g && g.program === 'exam' ? 'checked' : ''}><span>ضمن برنامج التحضير النفسي للامتحانات (BAC/BEM)</span></label>
  <label class="chk"><input type="checkbox" name="published" ${g && g.published ? 'checked' : ''}><span>منشورة على الموقع والتطبيق</span></label>
  <p class="err" role="alert"></p><div class="row"><button class="btn o" type="submit">${ic('check')} حفظ</button><button class="btn ghost" type="button" data-gbcancel>إلغاء</button></div></form>`;
function admGroups(el, groups) {
  el.innerHTML = (editing ? groupForm(editing === 'new' ? null : groups.find(g => g.id === editing)) : `<button class="btn o" type="button" id="gbnew">${ic('layers')} مجموعة جديدة</button>`) +
    `<div class="table-wrap" style="margin-top:14px"><table><tr><th>المجموعة</th><th>الصيغة</th><th>المؤكَّدون / الأماكن</th><th>بانتظار المراجعة</th><th>الانتظار</th><th>الحالة</th><th></th></tr>${groups.map(g => `<tr><td><b>${esc(g.title)}</b>${g.program === 'exam' ? ' <span class="gbchip" style="--k:#6D2077">امتحانات</span>' : ''}<br><small class="muted">${esc([g.start_date ? fdate(g.start_date) : '', g.schedule_text].filter(Boolean).join(' · ') || SOON)}</small></td><td>${g.delivery === 'clinic' ? 'العيادة' : 'أونلاين'}</td><td>${g.confirmed} / ${g.capacity}</td><td>${g.pending}</td><td>${g.waitlisted}</td><td>${g.published ? 'منشورة' : 'مسودة'} · ${g.registration === 'open' ? 'مفتوح' : 'مغلق'}</td><td><button class="btn ghost xs" type="button" data-gbedit="${esc(g.id)}">تعديل</button></td></tr>`).join('') || '<tr><td colspan="7" class="muted">لا توجد مجموعات بعد.</td></tr>'}</table></div>`;
  const n = $('#gbnew'); if (n) n.onclick = () => { editing = 'new'; admGroups(el, groups); };
  $$('[data-gbedit]', el).forEach(b => b.onclick = () => { editing = b.dataset.gbedit; admGroups(el, groups); });
  const f = $('#gbgf'); if (!f) return;
  $('[data-gbcancel]', f).onclick = () => { editing = null; admGroups(el, groups); };
  f.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f).entries()), er = $('.err', f);
    if (String(d.title || '').trim().length < 2) { er.textContent = 'أدخل عنوان المجموعة.'; return; }
    if (d.access_link && !/^https:\/\//.test(d.access_link)) { er.textContent = 'رابط اللقاء يجب أن يبدأ بـ https://'; return; }
    if (d.registration === 'open' && !d.start_date && !String(d.schedule_text || '').trim()) { er.textContent = 'لا يُفتح التسجيل قبل تحديد الموعد (تاريخ البداية أو الموعد بالنص).'; return; }
    try { await G.saveGroup({ id: editing === 'new' ? undefined : editing, title: d.title.trim(), description: (d.description || '').trim(), delivery: d.delivery, capacity: +d.capacity, location: (d.location || '').trim(), access_link: (d.access_link || '').trim(),
      start_date: d.start_date || null, schedule_text: (d.schedule_text || '').trim(), registration: d.registration, program: f.program.checked ? 'exam' : '', waitlist_enabled: f.waitlist_enabled.checked, show_remaining: f.show_remaining.checked, published: f.published.checked });
      T.toast('تمّ حفظ المجموعة'); editing = null; drawAdmin(); } catch (x) { er.textContent = x.message; } };
}
const confirmMsg = (r, g) => `مرحباً ${r.full_name}،\nتمّ تأكيد مكانك في: ${g ? g.title : 'المجموعة'}.\n${g && (g.start_date || g.schedule_text) ? 'الموعد: ' + [g.start_date ? fdate(g.start_date) : '', g.schedule_text].filter(Boolean).join(' · ') + '\n' : ''}${g && g.delivery === 'clinic' && g.location ? 'المكان: ' + g.location + '\n' : ''}${g && g.delivery === 'online' ? 'سيصلك رابط اللقاء في رسالة خاصة قبل الموعد.\n' : ''}\nتابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي`;
const reach = (r, msg) => { const out = []; if (r.phone) out.push(`<a class="btn g xs" href="https://wa.me/${intl(r.phone)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">واتساب</a>`); if (r.email) out.push(`<a class="btn ghost xs" href="mailto:${esc(r.email)}?subject=${encodeURIComponent('Tabti Psy Wellness')}&body=${encodeURIComponent(msg)}">بريد</a>`); return out.join(''); };
async function admRequests(el, groups) {
  const rows = await G.requests(selGroup ? { group_id: selGroup === 'none' ? null : selGroup } : {});
  const gname = id => (groups.find(g => g.id === id) || {}).title || 'بدون مجموعة (طلب عام)';
  const order = ['pending_review', 'waitlisted', 'confirmed', 'declined', 'cancelled'];
  rows.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
  el.innerHTML = `<label style="display:grid;gap:4px;max-width:420px;font-weight:700">المجموعة<select id="gbsel"><option value="">كل الطلبات</option><option value="none" ${selGroup === 'none' ? 'selected' : ''}>الطلبات العامة (بدون مجموعة)</option>${groups.map(g => `<option value="${esc(g.id)}" ${selGroup === g.id ? 'selected' : ''}>${esc(g.title)} (${g.confirmed}/${g.capacity})</option>`).join('')}</select></label>
    <div style="margin-top:12px">${rows.map(r => { const g = groups.find(x => x.id === r.group_id);
      return `<div class="gbreq" data-rid="${esc(r.id)}"><div class="row" style="justify-content:space-between"><b>${esc(r.full_name)}</b>${chip(r.status)}</div>
      <small class="muted">${esc(gname(r.group_id))} · ${r.delivery === 'clinic' ? 'العيادة' : 'أونلاين'} · ${fdt(r.created_at)}</small>${r.program === 'exam' ? `<small><span class="gbchip" style="--k:#6D2077">امتحانات${r.track ? ' · ' + r.track.toUpperCase() : ''}${r.requester === 'guardian' ? ' · وليّ الأمر' : r.requester === 'adult' ? ' · طالب راشد' : ''}</span></small>` : ''}
      <small dir="ltr" style="text-align:right">${esc(r.phone || '')}${r.phone && r.email ? ' · ' : ''}${esc(r.email || '')} (${esc(r.preferred_contact)})</small>
      <div class="row">${!r.group_id || r.status !== 'confirmed' ? `<select data-gbassign aria-label="المجموعة"><option value="">${r.group_id ? 'نفس المجموعة' : 'اختر مجموعة…'}</option>${groups.filter(x => x.delivery === r.delivery || !r.group_id).map(x => `<option value="${esc(x.id)}">${esc(x.title)} (${x.confirmed}/${x.capacity})</option>`).join('')}</select>` : ''}
      ${r.status !== 'confirmed' ? `<button class="btn o xs" type="button" data-gbdo="confirmed">تأكيد وتخصيص مكان</button>` : ''}${r.status !== 'waitlisted' && r.status !== 'confirmed' ? `<button class="btn ghost xs" type="button" data-gbdo="waitlisted">قائمة الانتظار</button>` : ''}
      ${r.status === 'pending_review' ? `<button class="btn ghost xs" type="button" data-gbdo="declined">غير مقبول</button>` : ''}${['confirmed', 'waitlisted', 'pending_review'].includes(r.status) ? `<button class="btn ghost xs" type="button" data-gbdo="cancelled">إلغاء</button>` : ''}
      ${['declined', 'cancelled'].includes(r.status) ? `<button class="btn ghost xs" type="button" data-gbdo="pending_review">إعادة للمراجعة</button>` : ''}
      ${r.status === 'confirmed' ? `<span class="small">إرسال التأكيد:</span>${reach(r, confirmMsg(r, g))}` : ''}</div><p class="err" role="alert" style="margin:0"></p></div>`; }).join('') || '<p class="muted">لا توجد طلبات.</p>'}</div>`;
  $('#gbsel').onchange = e => { selGroup = e.target.value || null; drawAdmin(); };
  $$('[data-gbdo]', el).forEach(b => b.onclick = async () => { const card = b.closest('.gbreq'), s = $('[data-gbassign]', card), er = $('.err', card);
    b.disabled = true; try { await G.decide(card.dataset.rid, b.dataset.gbdo, s && s.value ? s.value : null); T.toast(b.dataset.gbdo === 'confirmed' ? 'تمّ التأكيد. أرسل التأكيد للمشارك.' : 'تمّ التحديث'); drawAdmin(); }
    catch (x) { er.textContent = x.message; b.disabled = false; } });
}
async function admSessions(el, groups) {
  if (!groups.length) { el.innerHTML = '<p class="muted">أنشئ مجموعة أولاً.</p>'; return; }
  if (!selGroup || selGroup === 'none' || !groups.some(g => g.id === selGroup)) selGroup = groups[0].id;
  const g = groups.find(x => x.id === selGroup), ses = await G.sessions(g.id), conf = (await G.requests({ group_id: g.id })).filter(r => r.status === 'confirmed');
  const atts = {}; for (const s of ses) atts[s.id] = await G.attendance(s.id);
  el.innerHTML = `<label style="display:grid;gap:4px;max-width:420px;font-weight:700">المجموعة<select id="gbsel">${groups.map(x => `<option value="${esc(x.id)}" ${x.id === g.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select></label>
    <form class="gbform" id="gbsf" data-nogate style="margin-top:12px"><b>لقاء جديد</b><div class="two"><label>التاريخ والساعة (توقيت الجزائر)<input name="starts_at" type="datetime-local" required></label><label>المدة (دقيقة)<input name="duration_min" type="number" min="15" max="600" value="90"></label></div><p class="err" role="alert"></p><button class="btn o" type="submit">${ic('check')} إضافة اللقاء</button></form>
    <h3>اللقاءات (${ses.length}) · المشاركون المؤكَّدون: ${conf.length}</h3>
    ${ses.map(s => { const a = atts[s.id] || [], pres = a.filter(x => x.present).length;
      return `<details class="gbreq" data-sid="${esc(s.id)}"><summary><b>${fdt(s.starts_at)}</b> · ${s.duration_min || 90} د · ${SST[s.status]} · الحضور ${pres}/${conf.length}</summary>
      <div class="row" style="margin:8px 0"><label>الحالة <select data-gbss>${Object.keys(SST).map(k => `<option value="${k}" ${s.status === k ? 'selected' : ''}>${SST[k]}</option>`).join('')}</select></label></div>
      <div class="gbatt">${conf.map(r => { const x = a.find(y => y.request_id === r.id); return `<label><input type="checkbox" data-gbatt="${esc(r.id)}" ${x && x.present ? 'checked' : ''}> ${esc(r.full_name)} ${x ? (x.present ? '' : '<small class="muted">(غائب)</small>') : '<small class="muted">(لم يُسجَّل)</small>'}</label>`; }).join('') || '<p class="muted">لا يوجد مشاركون مؤكَّدون بعد.</p>'}</div></details>`; }).join('') || '<p class="muted">لا توجد لقاءات مبرمجة.</p>'}
    <form class="gbform" id="gbnf" data-nogate style="margin-top:16px"><b>إشعار المشاركين المؤكَّدين بتغيير</b><label>الرسالة<textarea name="message" rows="3" maxlength="800" required placeholder="مثال: تأجيل لقاء السبت إلى الأحد 15:00"></textarea></label><p class="err" role="alert"></p><button class="btn p" type="submit">${ic('bell')} تسجيل الإشعار وتجهيز الرسائل</button><div id="gbrec"></div></form>`;
  $('#gbsel').onchange = e => { selGroup = e.target.value; drawAdmin(); };
  $('#gbsf').onsubmit = async e => { e.preventDefault(); const f = e.target, v = f.starts_at.value; if (!v) return; try { await G.saveSession({ group_id: g.id, starts_at: new Date(v + ':00+01:00').toISOString(), duration_min: +f.duration_min.value || 90 }); T.toast('تمّت إضافة اللقاء'); drawAdmin(); } catch (x) { $('.err', f).textContent = x.message; } };
  $$('[data-gbss]', el).forEach(s => s.onchange = async () => { try { await G.saveSession({ id: s.closest('[data-sid]').dataset.sid, status: s.value }); T.toast('تمّ تحديث حالة اللقاء. أشعر المشاركين بالتغيير أدناه.'); } catch (x) { T.toast(x.message); } });
  $$('[data-gbatt]', el).forEach(c => c.onchange = async () => { try { await G.setAttendance(c.closest('[data-sid]').dataset.sid, c.dataset.gbatt, c.checked); } catch (x) { c.checked = !c.checked; T.toast(x.message); } });
  $('#gbnf').onsubmit = async e => { e.preventDefault(); const f = e.target, m = f.message.value.trim(); if (!m) return;
    try { const rec = await G.notifyGroup(g.id, m); const msg = `${g.title}\n${m}\n\nتابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي`;
      $('#gbrec').innerHTML = `<p class="small">سُجّل الإشعار لـ ${rec.length} مشارك. أرسل الرسالة لكل واحد:</p>${rec.map(r => `<div class="row" style="margin:4px 0"><span>${esc(r.full_name)}</span>${reach(r, msg)}</div>`).join('')}`; }
    catch (x) { $('.err', f).textContent = x.message; } };
}

T.gb = { css, formHTML, wireForm, cardHTML, wireCards, preview, fdate };

/* staff entry point inside the therapist dashboard */
const ot = after.therapist; if (ot) after.therapist = async (...a) => { await ot(...a); if (await G.isStaff().catch(() => false)) { const b = $('#thbox'); if (b && !$('#gbthl')) b.insertAdjacentHTML('afterbegin', `<p id="gbthl"><a class="btn o" href="#groups-admin">${ic('layers')} إدارة المجموعات والحجوزات</a></p>`); } };
addEventListener('hashchange', () => setTimeout(revealStaff, 300)); setTimeout(revealStaff, 1200);
})();
