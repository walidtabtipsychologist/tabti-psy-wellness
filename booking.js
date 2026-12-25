/* Appointment REQUEST («طلب موعد»): no account needed → pick month / day / time (always Algeria time, Africa/Algiers, UTC+1) → send.
   A request is not a confirmed appointment: only the therapist confirms it (WhatsApp).
   The request is stored in the database (window.TWB, groups-api.js) and appears in the therapist dashboard.
   It also goes to the therapist (WhatsApp + «bookings» webhook → Make → Google Agenda event with a 1-hour reminder).
   If S.booking.googleScheduleUrl is set (a Google Calendar appointment-schedule page), the live Google booking page is shown too. */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
S.schedule = S.schedule || { days: [6, 0, 1, 2, 3, 4], online: [13, 23], clinic: [13, 20], slot: 60, minHours: 3, horizon: 45 }; /* Sat–Thu · online 13:00–23:00 (last slot 22:00) · clinic 13:00–20:00 (editable) */
S.booking = S.booking || { googleScheduleUrl: '' };
const AR_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
let CLINIC_FROM = new Date('2027-02-01T00:00:00'); /* default; the control panel can change it (S.clinicFrom) */
/* «now» as a wall-clock Date in Algeria, whatever the visitor's device time zone (Algeria = UTC+1, no DST) */
const algNow = () => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Algiers', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => p[x.type] = x.value); return new Date(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute); };
const algISO = (date, time) => new Date(`${date}T${time}:00+01:00`).toISOString();
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const mine = () => T.store.get('appts') || [];
const DB = window.TWB; let busy = new Set(); /* start times already confirmed for someone (times only, no names) */
const algKey = iso => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Algiers', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).forEach(x => p[x.type] = x.value); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`; };
const loadBusy = () => DB ? DB.taken().then(L => { busy = new Set((L || []).map(algKey)); }) : Promise.reject();
const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
const taken = () => new Set(mine().filter(a => a.status !== 'cancelled').map(a => a.date + 'T' + a.time));
let curType = 'أونلاين';
function slots(day) {
  const s = S.schedule, out = [], now = +algNow(), tk = taken(), [from, to] = curType === 'أونلاين' ? s.online : s.clinic;
  for (let m = from * 60; m + s.slot <= to * 60; m += s.slot) {
    const t = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`, dt = new Date(`${ymd(day)}T${t}:00`);
    out.push({ t, ok: dt - now >= s.minHours * 36e5 && !tk.has(ymd(day) + 'T' + t) && !busy.has(ymd(day) + 'T' + t) });
  }
  return out;
}
const limit = () => curType === 'أونلاين' ? new Date(+algNow() + S.schedule.horizon * 864e5) : new Date(Math.max(+algNow(), +CLINIC_FROM) + S.schedule.horizon * 864e5);
const openDay = d => S.schedule.days.includes(d.getDay()) && d >= new Date(algNow().toDateString()) && d <= limit();
const gcalLink = a => { const st = new Date(algISO(a.date, a.time)), en = new Date(+st + 60 * 6e4), f = x => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('طلب جلسة مع ' + B.person + ' (غير مؤكَّد)') + '&dates=' + f(st) + '/' + f(en) + '&details=' + encodeURIComponent('Tabti Psy Wellness · ' + a.type + ' · ' + a.pkg + '\nطلب موعد في انتظار تأكيد الأخصائي. التوقيت: الجزائر (UTC+1).'); };

function book(pkgId, opt) { opt = opt || {}; if (S.clinicFrom) CLINIC_FROM = new Date(S.clinicFrom + 'T00:00:00');
  const prof = T.store.get('profile') || {}; /* no account needed to request an appointment */
  const pkg = (S.packages || []).find(p => p.id === pkgId) || (S.packages || [])[0] || { name: 'جلسة', dzd: 0 };
  const lead = T.store.get('lead') || {};
  let month = algNow(); month.setDate(1); let day = null, time = null, type = 'أونلاين'; curType = type;
  const m = T.modal(`<div class="bkm"><h2 style="margin-top:0">${ic('compass')} اطلب موعداً</h2><p class="small muted" style="margin-top:-4px">${esc(pkg.name)}${pkg.dzd ? ' · ' + pkg.dzd.toLocaleString('fr-FR').replace(/ | /g, ',') + ' دج' : ''} · المدة: ساعة كحدّ أقصى · كل الأوقات بتوقيت الجزائر (UTC+1)</p>
    <div class="bktype"><button type="button" data-bt="أونلاين" class="on">${ic('globe')} أونلاين</button>${(() => { const ip = ((window.TW_PROGRAMS || {}).individual || {}).inPerson || {}; return ip.available === false ? `<button type="button" disabled aria-disabled="true" title="${esc(ip.notice || '')}">${ic('pin')} حضوري: غير متاح حالياً (بعد العطلة)</button>` : `<button type="button" data-bt="حضوري بالعيادة">${ic('pin')} حضوري بالعيادة</button>`; })()}</div>
    <div class="bkcal"><div class="bkmh"><button type="button" id="bkprev" aria-label="الشهر السابق">›</button><b id="bkmon"></b><button type="button" id="bknext" aria-label="الشهر التالي">‹</button></div><div class="bkwd">${['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'].map(x => `<span>${x}</span>`).join('')}</div><div class="bkgrid" id="bkgrid"></div></div>
    <div id="bkslots" class="bkslots"><p class="small muted">اختر اليوم أولاً.</p></div>
    <label class="f" for="bkname">الاسم</label><input class="in" id="bkname" autocomplete="name" maxlength="60" value="${esc(prof.name || lead.name || '')}" placeholder="الاسم الذي نناديك به">
    <div class="grid two" style="gap:0 12px"><div><label class="f" for="bkp">رقم الهاتف (واتساب)</label><input class="in" id="bkp" type="tel" dir="ltr" value="${esc(prof.phone || lead.phone || '')}" placeholder="0770 00 00 00"></div><div><label class="f" for="bke">البريد الإلكتروني (اختياري)</label><input class="in" id="bke" type="email" dir="ltr" value="${esc(prof.email || lead.email || '')}" placeholder="name@example.com"></div></div>
    <label class="f" for="bkn">ملاحظة (اختياري)</label><input class="in" id="bkn" maxlength="160" placeholder="لا تكتب تفاصيل حسّاسة هنا">
    <label class="chk" style="margin-top:8px"><input type="checkbox" id="bkc"><span>قرأت <a href="#consent" target="_blank">الموافقة المستنيرة</a> (السرّية وحدودها، الجلسات أونلاين، منع التسجيل) وأوافق عليها.</span></label>
    <p class="small muted" style="margin:4px 0 0">${ic('compass')} هذا <b>طلب موعد</b> وليس موعداً مؤكَّداً: يؤكّده الأخصائي عبر واتساب. يمكنك تغييره أو إلغاؤه مجاناً قبل 24 ساعة على الأقل.</p>
    <p class="small muted" style="margin:4px 0 0">تُحفظ معلومات طلبك في قاعدة بيانات محمية لا يطّلع عليها إلا الأخصائي، لتنظيم موعدك فقط.</p>
    <div class="bksum" id="bksum"></div><p class="err" id="bkerr"></p>
    <button class="btn o" type="button" id="bkgo" disabled>${ic('check')} أرسل طلب الموعد</button>
    ${S.booking.googleScheduleUrl ? `<p class="small" style="margin:10px 0 0">أو <a href="${esc(S.booking.googleScheduleUrl)}" target="_blank" rel="noopener">اختر من مواعيدي المتاحة مباشرة في Google Agenda ←</a></p>` : ''}</div>`, true);
  const gridEl = $('#bkgrid', m), slotsEl = $('#bkslots', m);
  const sum = () => { $('#bksum', m).innerHTML = day && time ? `${ic('check')} <b>${AR_DAYS[day.getDay()]} ${day.getDate()} ${AR_MONTHS[day.getMonth()]} ${day.getFullYear()}</b> على الساعة <b>${time}</b> · ${esc(type)}` : ''; $('#bkgo', m).disabled = !(day && time); };
  const drawSlots = () => { if (!day) return; const L = slots(day); slotsEl.innerHTML = `<p class="small" style="margin:0 0 6px"><b>${AR_DAYS[day.getDay()]} ${day.getDate()} ${AR_MONTHS[day.getMonth()]}</b>: اختر الساعة</p><div class="bkts">${L.map(s => `<button type="button" data-t="${s.t}" ${s.ok ? '' : 'disabled'} class="${s.t === time ? 'on' : ''}">${s.t}</button>`).join('')}</div>`; };
  const drawCal = () => {
    $('#bkmon', m).textContent = AR_MONTHS[month.getMonth()] + ' ' + month.getFullYear();
    const first = new Date(month), lead0 = (first.getDay() + 1) % 7, n = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    let h = '<span></span>'.repeat(lead0);
    for (let i = 1; i <= n; i++) { const d = new Date(month.getFullYear(), month.getMonth(), i), ok = openDay(d) && (type === 'أونلاين' || d >= CLINIC_FROM) && slots(d).some(s => s.ok); h += `<button type="button" data-d="${i}" ${ok ? '' : 'disabled'} class="${day && ymd(day) === ymd(d) ? 'on' : ''}">${i}</button>`; }
    gridEl.innerHTML = h;
    const lim = limit(); $('#bknext', m).disabled = new Date(month.getFullYear(), month.getMonth() + 1, 1) > lim; $('#bkprev', m).disabled = month <= new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  };
  $('#bkprev', m).onclick = () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); drawCal(); };
  $('#bknext', m).onclick = () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); drawCal(); };
  gridEl.onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; day = new Date(month.getFullYear(), month.getMonth(), +b.dataset.d); time = null; drawCal(); drawSlots(); sum(); T.sfx && T.sfx('tick'); };
  slotsEl.onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; time = b.dataset.t; drawSlots(); sum(); T.sfx && T.sfx('pop'); };
  $$('[data-bt]', m).forEach(b => b.onclick = () => { type = curType = b.dataset.bt; time = null; drawSlots(); $$('[data-bt]', m).forEach(x => x.classList.toggle('on', x === b)); day = null; time = null; if (type !== 'أونلاين') { month = new Date(Math.max(+algNow(), +CLINIC_FROM)); month.setDate(1); slotsEl.innerHTML = '<p class="small muted">مواعيد العيادة من ' + pad(S.schedule.clinic[0]) + ':00 إلى ' + pad(S.schedule.clinic[1]) + ':00.</p>'; } else { month = new Date(); month.setDate(1); slotsEl.innerHTML = '<p class="small muted">اختر اليوم أولاً.</p>'; } drawCal(); sum(); });
  let reqKey = null, reqFor = ''; /* one key per chosen request: a retry never creates a second row */
  $('#bkgo', m).onclick = async () => {
    const phone = $('#bkp', m).value.replace(/[^\d+]/g, ''), email = $('#bke', m).value.trim(), err = $('#bkerr', m), name = $('#bkname', m).value.trim();
    if (!name) { $('#bkname', m).focus(); return err.textContent = 'يرجى كتابة الاسم.'; }
    if (phone.replace('+', '').length < 9) { $('#bkp', m).focus(); return err.textContent = 'رقم الهاتف غير صحيح (مثال: 0770 00 00 00).'; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#bke', m).focus(); return err.textContent = 'البريد الإلكتروني غير صحيح.'; }
    if (!$('#bkc', m).checked) return err.textContent = 'يرجى قراءة الموافقة المستنيرة والموافقة عليها.';
    const start = new Date(algISO(ymd(day), time)), end = new Date(+start + 60 * 6e4);
    const go = $('#bkgo', m), sig = [start.toISOString(), type, phone].join('|'); if (!reqKey || reqFor !== sig) { reqKey = DB ? DB.newKey() : Math.random().toString(36).slice(2, 9); reqFor = sig; }
    const a = { id: reqKey, date: ymd(day), time, start: start.toISOString(), end: end.toISOString(), tz: 'Africa/Algiers', type, pkg: pkg.name, price: pkg.dzd || null, note: $('#bkn', m).value.trim(), status: 'requested', consent: new Date().toISOString(), at: new Date().toISOString() };
    err.textContent = ''; go.disabled = true; go.setAttribute('aria-busy', 'true');
    let saved = false;
    try { if (DB) { await within(DB.submit({ key: a.id, start: a.start, kind: type === 'أونلاين' ? 'online' : 'clinic', pkg: a.pkg, name, phone, email, note: a.note, consent: true }), 12000); saved = true; } }
    catch (x) { if (['SLOT_TAKEN', 'BAD_TIME', 'TOO_MANY', 'NAME_REQUIRED', 'CONTACT_REQUIRED'].includes(x.code)) { go.removeAttribute('aria-busy'); if (x.code === 'SLOT_TAKEN') { time = null; await loadBusy().catch(() => {}); drawCal(); drawSlots(); } sum(); return err.textContent = x.message; } /* server unreachable: WhatsApp remains the way to send the request */ }
    a.remote = saved;
    const L = mine().filter(z => z.id !== a.id); L.push(a); T.store.set('appts', L.slice(-50));
    T.store.set('profile', Object.assign({}, prof, { name, phone, email })); T.store.set('lead', Object.assign({}, lead, { name, phone, email, pkg: pkg.name }));
    /* → Make: create the Google Agenda event (title, start, end, 60-min reminder) */
    T.hook('bookings', { type: 'appointment-request', appointment: a, name, email, phone, calendar: { summary: 'طلب موعد (غير مؤكَّد) — ' + name, start: a.start, end: a.end, timeZone: 'Africa/Algiers', reminderMinutes: 60, description: `${a.pkg} · ${a.type}\nالهاتف: ${phone}\nالبريد: ${email}${a.note ? '\nملاحظة: ' + a.note : ''}` } });
    const when = `${AR_DAYS[day.getDay()]} ${day.getDate()} ${AR_MONTHS[day.getMonth()]} ${day.getFullYear()} على الساعة ${time} (بتوقيت الجزائر)`;
    const msg = `مرحباً، أرسلت طلب موعد من المنصة.\n\nالموعد المطلوب: ${when}\nنوع الجلسة: ${type}\nالباقة: ${pkg.name}\nالاسم: ${name}${email ? '\nالبريد: ' + email : ''}\nالهاتف: ${phone}${a.note ? '\nملاحظة: ' + a.note : ''}\n\nأرجو تأكيد الموعد.`;
    m.querySelector('.bkm').innerHTML = `<div class="center"><div class="okb">${ic('check')}</div><h2 style="margin:6px 0">${saved ? 'وصل طلب موعدك' : 'جاهز للإرسال: طلب موعدك'}</h2><p><b>${when}</b><br>${esc(type)} · ${esc(pkg.name)}</p><p class="small muted">${saved ? 'سُجّل طلبك عند الأخصائي، ولم يُؤكَّد الموعد بعد. أرسل الرسالة أيضاً عبر واتساب ليصلك الردّ أسرع، ثم تصلك' : 'لم يُؤكَّد الموعد بعد. أرسل الطلب عبر واتساب، ويصلك التأكيد من الأخصائي، ثم'} تفاصيل الدفع (${(S.payMethods || []).join(' · ')}). بعد إرسال وصل الدفع يصلك رابط الجلسة.</p>
      <div class="row" style="justify-content:center"><a class="btn o" href="${T.wa(msg)}" target="_blank" rel="noopener">${ic('wa')} أرسل طلب الموعد</a><a class="btn ghost" href="${gcalLink(a)}" target="_blank" rel="noopener">${ic('pulse')} أضفه إلى تقويمي</a></div><p class="small" style="margin-top:10px"><a href="#me" data-close>طلباتي في «مساحتي» ←</a></p></div>`;
    $$('[data-close]', m).forEach(x => x.onclick = () => T.closeModal()); T.sfx && T.sfx('chime');
  };
  drawCal(); loadBusy().then(() => { drawCal(); if (time && busy.has(ymd(day) + 'T' + time)) time = null; drawSlots(); sum(); }).catch(() => {});
  /* opened from a landing page with a choice already made (e.g. #exam-booking) */
  if (opt.note) $('#bkn', m).value = String(opt.note).slice(0, 160);
  if (opt.type && opt.type !== 'أونلاين') { const b = m.querySelector(`[data-bt="${opt.type}"]`); b && b.click(); }
}
T.book = book;

/* services: package buttons open the booking calendar */
const as = after.services; after.services = () => { as && as(); $$('[data-pk]').forEach(b => { b.onclick = () => book(b.dataset.pk); b.innerHTML = `${ic('compass')} اختر يوم وساعة موعدك`; }); };

/* «مساحتي»: my appointments */
T.apptBlock = () => { const L = mine().filter(a => new Date(a.start) > Date.now() - 864e5).sort((x, y) => x.start.localeCompare(y.start));
  const ap = L.length ? `<div class="card meappt"><div class="row" style="justify-content:space-between"><span class="kicker">مواعيدي وطلباتي على هذا الجهاز</span><button type="button" class="btn o sm" data-book>${ic('compass')} موعد جديد</button></div>${L.map(a => { const d = new Date(a.date + 'T12:00:00'); return `<div class="aprow"><div class="apd"><b>${d.getDate()}</b><small>${AR_MONTHS[d.getMonth()]}</small></div><div style="flex:1"><b>${AR_DAYS[d.getDay()]} · ${a.time}</b><small class="muted" style="display:block">${esc(a.type)} · ${esc(a.pkg)}</small></div><span class="tag c c-${a.status === 'confirmed' ? 'green' : a.status === 'cancelled' || a.status === 'declined' ? 'orange' : 'blue'}">${a.status === 'confirmed' ? 'مؤكَّد' : a.status === 'cancelled' ? 'ملغى' : a.status === 'declined' ? 'غير متاح، اختر وقتاً آخر' : a.status === 'completed' ? 'منجز' : 'طلب (غير مؤكَّد)'}</span>${!['cancelled', 'declined', 'completed'].includes(a.status) ? `<button type="button" class="btn ghost sm" data-apx="${a.id}" aria-label="إلغاء">إلغاء</button>` : ''}</div>`; }).join('')}</div>` : `<div class="card meappt"><div class="row" style="justify-content:space-between;align-items:center"><div><span class="kicker">مواعيدي</span><p class="small muted" style="margin:2px 0 0">لا توجد مواعيد مؤكدة حاليًا.</p></div><button type="button" class="btn o sm" data-book>${ic('compass')} اطلب موعداً</button></div></div>`;
  return ap; };
document.addEventListener('click', e => {
  if (e.target.closest('[data-book]')) { e.preventDefault(); book((S.packages || [])[0] && S.packages[0].id); }
  const x = e.target.closest('[data-apx]'); if (x) { const L = mine(), a = L.find(z => z.id === x.dataset.apx); if (!a) return; a.status = 'cancelled'; T.store.set('appts', L); if (a.remote && DB) DB.cancel(a.id).then(done => { if (!done) throw 0; }).catch(() => T.toast('تعذّر إبلاغ الخادم بالإلغاء، أرسل رسالة واتساب.')); T.hook('bookings', { type: 'appointment-cancelled', appointment: a, name: (T.store.get('profile') || {}).name }); window.open(T.wa(`مرحباً، أرغب في إلغاء طلب موعدي يوم ${a.date} على الساعة ${a.time}.`), '_blank', 'noopener'); T.route(); }
});
/* follow my own requests: the therapist's decision shows up in «مساحتي» */
const sync = () => { const L = mine().filter(a => a.remote && ['requested', 'confirmed'].includes(a.status) && new Date(a.start) > Date.now() - 864e5); if (!DB || !L.length) return;
  DB.status(L.map(a => a.id)).then(R => { const all = mine(); let ch = false; (R || []).forEach(r => { const a = all.find(z => z.id === r.client_key); if (a && a.status !== r.status) { a.status = r.status; ch = true; } }); if (ch) { T.store.set('appts', all); if (location.hash === '#me') T.route(); } }).catch(() => {}); };
addEventListener('hashchange', () => { if (location.hash === '#me') sync(); }); setTimeout(sync, 1500);
})();
