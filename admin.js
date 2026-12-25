/* Tabti Psy Wellness — control panel (#admin), therapist account only.
   • Users: add, edit, access link, suspend, delete → Edge Function «admin-users» (the server checks the role, never this file).
   • Site settings: prices, notice bar, booking days/hours, clinic open/closed → table site_settings, key «site», readable by the site.
   • #welcome: page where an added user chooses a password (single-use link). */
(function () {
'use strict';
const T = window.TW, C = window.TWC; if (!T || !C) return;
const { S, $, $$, esc, ic, V, after, head, toast } = T;
const MSG = { AUTH_REQUIRED: 'انتهت جلستك، سجّل الدخول من جديد.', NOT_STAFF: 'هذه العملية خاصة بحساب المعالج.', BAD_EMAIL: 'البريد الإلكتروني غير صحيح.', NAME_REQUIRED: 'أدخل الاسم.', EMAIL_EXISTS: 'هذا البريد مسجّل مسبقاً.', PROTECTED: 'لا يمكن تعديل هذا الحساب من هنا.', NOT_FOUND: 'هذا الحساب غير موجود.', OFFLINE: 'تعذّر الاتصال بالخادم. أعد المحاولة.', FAILED: 'لم تنجح العملية، أعد المحاولة.' };
const fail = c => new Error(MSG[c] || MSG.FAILED);
const db = async () => { await C.ready; const sb = C.client && C.client(); if (!sb) throw fail('OFFLINE'); return sb; };
const got = r => { if (r.error) throw fail(Object.keys(MSG).find(k => String(r.error.message).includes(k))); return r.data; };
const callFn = async body => { const sb = await db(), r = await sb.functions.invoke('admin-users', { body }); if (!r.error) return r.data; let c = 'OFFLINE'; try { c = (await r.error.context.json()).error || 'FAILED'; } catch (e) { } throw fail(c); };
const nf = n => Number(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ',');
const fd = iso => iso ? new Date(iso).toLocaleDateString('ar-DZ', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

/* ───────── site settings: applied on every page load ───────── */
const LS = 'tw_site_settings', DAYS = [[6, 'السبت'], [0, 'الأحد'], [1, 'الإثنين'], [2, 'الثلاثاء'], [3, 'الأربعاء'], [4, 'الخميس'], [5, 'الجمعة']];
const IP = () => ((window.TW_PROGRAMS || {}).individual || {}).inPerson || {};
const num = (v, lo, hi) => { const n = v === '' || v == null ? NaN : Number(v); return Number.isFinite(n) && n >= lo && n <= hi ? n : null; };
const hours = a => Array.isArray(a) && num(a[0], 0, 23) != null && num(a[1], 1, 24) != null && +a[0] < +a[1] ? [+a[0], +a[1]] : null;
function apply(v) {
  if (!v || typeof v !== 'object') return;
  if (v.packages) (S.packages || []).forEach(p => { const x = v.packages[p.id]; if (!x) return; const d = num(x.dzd, 0, 1e7); if (d) { p.dzd = d; p.price = nf(d) + ' دج'; } p.old = num(x.old, 1, 1e7); if (num(x.usd, 0, 1e5)) p.usd = +x.usd; if (num(x.eur, 0, 1e5)) p.eur = +x.eur; });
  if (v.notice) S.notice = { on: v.notice.on !== false, text: String(v.notice.text || '').slice(0, 400) };
  if (v.schedule && S.schedule) { const s = v.schedule; if (Array.isArray(s.days)) S.schedule.days = s.days.map(Number).filter(d => d >= 0 && d <= 6); S.schedule.online = hours(s.online) || S.schedule.online; S.schedule.clinic = hours(s.clinic) || S.schedule.clinic; }
  if (v.clinic) { const ip = IP(); ip.available = v.clinic.open === true; if (v.clinic.notice) ip.notice = String(v.clinic.notice).slice(0, 200); if (v.clinic.resume) { ip.resume = String(v.clinic.resume).slice(0, 120); S.clinicReopen = ip.resume; } if (/^\d{4}-\d\d-\d\d$/.test(v.clinic.from || '')) S.clinicFrom = v.clinic.from; }
}
let cached = null; try { cached = JSON.parse(localStorage.getItem(LS)); } catch (e) { }
apply(cached);
const store = v => { try { localStorage.setItem(LS, JSON.stringify(v)); } catch (e) { } cached = v; };
db().then(sb => sb.from('site_settings').select('value').eq('key', 'site').maybeSingle()).then(r => {
  if (r.error || !r.data) return; const v = r.data.value; if (JSON.stringify(v) === JSON.stringify(cached)) return; store(v); apply(v);
  if (/^#?(home|services|session.*|exam-booking|clinic-groups)?$/.test(location.hash) && scrollY < 200 && !$('.mb')) T.route(); /* show the new values at once, unless the visitor is already busy */
}).catch(() => {});

/* ───────── panel ───────── */
const CSS = `<style id="ad-css">
.adtabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.adk{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(145px,1fr))}.adk .card{text-align:center;padding:14px;text-decoration:none;color:inherit}.adk b{display:block;font:800 28px var(--disp);color:var(--navy)}.adk .hot b{color:#B86A00}
.adu{padding:14px;margin-bottom:8px}.adu .hd{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.adu .ac{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.adu .ac .btn{min-height:36px;padding:5px 12px;font-size:14px}
.adform{display:grid;gap:12px}.adform label{display:grid;gap:4px;font-weight:700;font-size:14.5px}.adform .g{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr))}.adform .ck{display:flex;gap:8px;align-items:center;font-weight:600}.adform .ck input{width:20px;height:20px;flex:none}
.adform fieldset{border:1px solid var(--line);border-radius:16px;padding:14px;margin:0;display:grid;gap:10px;min-width:0}.adform legend{font:800 17px var(--disp);color:var(--navy);padding:0 6px}
.aderr{color:#B42318;font-weight:700;min-height:1.2em;margin:0}.adlink{background:#EEF7EE;border:1px solid #BFE0C0;border-radius:16px;padding:14px;margin:10px 0}.adlink input{direction:ltr;font-size:13px}
.addays{display:flex;gap:10px 16px;flex-wrap:wrap}
body.fx-adm .refs,body.fx-adm .mesec,body.fx-adm #wafab,body.fx-adm .wafab{display:none!important}
</style>`;
const link = r => location.origin + location.pathname + '#welcome-' + r.type + '-' + r.token;
const intl = p => { let d = String(p || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '213' + d.slice(1); return d; };
const linkBox = (r, u) => { const l = link(r), m = `مرحباً ${u.full_name}،\nهذا رابط الدخول إلى حسابك في منصة Tabti Psy Wellness. افتحه واختر كلمة المرور:\n${l}\n\nالرابط خاص بك، يُستعمل مرة واحدة وينتهي خلال وقت قصير.`;
  return `<div class="adlink" role="status"><b>${ic('check')} رابط الدخول جاهز</b><p class="small" style="margin:4px 0 8px">أرسله إلى ${esc(u.full_name)} وحده. يختار منه كلمة المرور بنفسه. يُستعمل مرة واحدة وينتهي خلال ساعة عادةً، ويمكنك إنشاء رابط جديد متى شئت.</p><input class="in" readonly value="${esc(l)}" aria-label="رابط الدخول"><div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="btn p sm" type="button" data-copy="${esc(l)}">${ic('copy')} نسخ</button>${u.phone ? `<a class="btn g sm" target="_blank" rel="noopener" href="https://wa.me/${intl(u.phone)}?text=${encodeURIComponent(m)}">${ic('wa')} واتساب</a>` : ''}<a class="btn ghost sm" href="mailto:${esc(u.email)}?subject=${encodeURIComponent('Tabti Psy Wellness')}&body=${encodeURIComponent(m)}">بريد</a></div></div>`; };
let tab = 'over', users = [], q = '', filter = 'all', adding = false, editing = null, box = null, note = '';

V.admin = () => { if (!$('#ad-css')) document.head.insertAdjacentHTML('beforeend', CSS); return head('لوحة التحكم', 'لوحة التحكم', 'المستخدمون، الطلبات، وإعدادات الموقع في مكان واحد.') + `<section class="band" style="padding-top:18px"><div class="wrap" id="adbox" data-nogate><p class="muted">…</p></div></section>`; };
after.admin = async () => {
  await C.ready.catch(() => {}); const me = await C.me().catch(() => null); box = $('#adbox'); if (!box) return;
  if (!me || me.role !== 'therapist' || C.mode !== 'live') return login(me);
  draw();
};
/* one simple way in: the owner's email and password */
function login(me) {
  box.innerHTML = `<form class="card adform" id="adlog" novalidate style="max-width:440px;margin:0 auto"><h3 style="margin:0">دخول صاحب الموقع</h3>
    <label>البريد الإلكتروني<input class="in" type="email" name="email" dir="ltr" autocomplete="username" required></label>
    <label>كلمة المرور<input class="in" type="password" name="pw" dir="ltr" autocomplete="current-password" required></label>
    <p class="aderr" role="alert">${C.offline ? MSG.OFFLINE : me ? 'هذا الحساب لا يملك صلاحية لوحة التحكم.' : ''}</p><button class="btn o" type="submit">دخول</button></form>`;
  const f = $('#adlog'); f.onsubmit = async e => { e.preventDefault(); const er = $('.aderr', f), b = $('[type=submit]', f); er.textContent = '';
    if (!f.email.value.trim() || !f.pw.value) return er.textContent = 'اكتب البريد وكلمة المرور.'; b.disabled = true;
    try { await C.signIn(f.email.value.trim(), f.pw.value); const m = await C.me(); if (!m || m.role !== 'therapist') { await C.signOut(); throw new Error('هذا الحساب لا يملك صلاحية لوحة التحكم.'); } draw(); }
    catch (x) { er.textContent = x.message; b.disabled = false; } };
}
async function draw() {
  if (!box || !box.isConnected) return;
  box.innerHTML = `<div class="adtabs" role="tablist">${[['over', 'نظرة عامة'], ['users', 'المستخدمون'], ['site', 'إعدادات الموقع']].map(([k, l]) => `<button class="btn ${tab === k ? 'p' : 'ghost'}" type="button" role="tab" aria-selected="${tab === k}" data-adt="${k}">${l}</button>`).join('')}</div><div id="adbody"><p class="muted">…</p></div>`;
  $$('[data-adt]', box).forEach(b => b.onclick = () => { tab = b.dataset.adt; adding = false; editing = null; note = ''; draw(); });
  const el = $('#adbody');
  try { if (tab === 'over') await over(el); else if (tab === 'users') { users = got(await (await db()).rpc('admin_users')); drawUsers(el); } else await site(el); }
  catch (e) { el.innerHTML = `<p class="aderr">${esc(e.message)}</p>`; }
}
async function over(el) {
  const sb = await db(), cnt = (t, st) => sb.from(t).select('id', { count: 'exact', head: true }).eq('status', st).then(r => r.count || 0);
  const [a, g, s] = await Promise.all([cnt('appointments', 'requested'), cnt('group_requests', 'pending_review'), C.stats(30).catch(() => null)]);
  const k = (n, l, h, hot, t) => `<a class="card ${hot && n ? 'hot' : ''}" href="${h}" ${t ? `data-tt="${t}"` : ''}><b>${+n || 0}</b><span class="small muted">${l}</span></a>`;
  el.innerHTML = `<div class="adk">${k(a, 'مواعيد بانتظار التأكيد', '#therapist', 1, 'appts')}${k(g, 'طلبات مجموعات جديدة', '#groups-admin', 1)}${s ? k(s.accounts, 'كل الحسابات', '#admin', 0, 'users') + k(s.new_accounts, 'حسابات جديدة (30 يوماً)', '#admin', 0, 'users') + k(s.visits, 'زيارات (30 يوماً)', '#therapist', 0, 'stats') : ''}</div>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:18px"><button class="btn o" type="button" id="adnew">${ic('user')} إضافة مستخدم</button><a class="btn p" href="#therapist" data-tt="appts">${ic('compass')} المواعيد</a><a class="btn p" href="#groups-admin">${ic('layers')} المجموعات</a><a class="btn ghost" href="#therapist" data-tt="feed">${ic('bell')} الإشعارات</a><button class="btn ghost" type="button" id="adset">الأسعار والإعدادات</button><button class="btn ghost" type="button" id="adout">خروج</button></div>`;
  $('#adout').onclick = async () => { await C.signOut().catch(() => {}); login(null); };
  $$('[data-tt]', el).forEach(x => x.addEventListener('click', e => { if (x.dataset.tt === 'users') { e.preventDefault(); tab = 'users'; draw(); } else if (T.therapistTab) T.therapistTab(x.dataset.tt); }));
  $('#adnew').onclick = () => { tab = 'users'; adding = true; draw(); }; $('#adset').onclick = () => { tab = 'site'; draw(); };
}

/* users */
const uform = u => `<form class="card adform" id="aduf" novalidate data-nogate><h3 style="margin:0">${u ? 'تعديل ' + esc(u.full_name || u.email) : 'مستخدم جديد'}</h3>
  <label>الاسم الكامل<input class="in" name="full_name" maxlength="120" required value="${esc(u ? u.full_name : '')}"></label>
  ${u ? '' : '<label>البريد الإلكتروني<input class="in" name="email" type="email" dir="ltr" maxlength="160" required></label>'}
  <label>الهاتف (اختياري)<input class="in" name="phone" type="tel" dir="ltr" maxlength="30" value="${esc(u ? u.phone : '')}"></label>
  <label>النوع<select class="in" name="kind"><option value="client">مراجع: يتابع جلسات معك</option><option value="browser" ${u && u.kind === 'browser' ? 'selected' : ''}>متصفّح: يستعمل المنصة فقط</option></select></label>
  <p class="aderr" role="alert"></p><div class="row" style="gap:8px"><button class="btn o" type="submit">${ic('check')} ${u ? 'حفظ' : 'إضافة وإنشاء رابط الدخول'}</button><button class="btn ghost" type="button" data-cancel>إلغاء</button></div></form>`;
function drawUsers(el) {
  const L = users.filter(u => (filter === 'all' || (filter === 'off' ? u.suspended : u.kind === filter && u.role === 'user')) && (!q || [u.full_name, u.email, u.phone].join(' ').toLowerCase().includes(q.toLowerCase())));
  const card = u => editing === u.id ? uform(u) : `<div class="card adu" data-u="${esc(u.id)}"><div class="hd"><b>${esc(u.full_name || '—')}</b><span>${u.role === 'therapist' ? '<span class="tag">صاحب الموقع</span>' : `<span class="tag">${u.kind === 'client' ? 'مراجع' : 'متصفّح'}</span>`}${u.suspended ? ' <span class="tag" style="color:#B42318">موقوف</span>' : !u.activated ? ' <span class="tag" style="color:#B86A00">لم يفعّل حسابه</span>' : ''}</span></div>
    <p class="small muted" style="margin:6px 0 0"><span dir="ltr">${esc(u.email)}</span>${u.phone ? ' · <span dir="ltr">' + esc(u.phone) + '</span>' : ''}<br>أُضيف ${fd(u.created_at)} · آخر دخول ${u.last_seen_at && u.activated ? fd(u.last_seen_at) : '—'}${u.appointments ? ' · المواعيد: ' + u.appointments : ''}</p>
    ${u.role === 'user' ? `<div class="ac"><button class="btn ghost" type="button" data-do="edit">تعديل</button><button class="btn ghost" type="button" data-do="link">رابط دخول</button><button class="btn ghost" type="button" data-do="suspend">${u.suspended ? 'إعادة تفعيل' : 'إيقاف'}</button><button class="btn ghost" type="button" data-do="delete" style="color:#B42318">حذف</button></div>` : ''}<p class="aderr" role="alert"></p><div class="sl"></div></div>`;
  el.innerHTML = note + (adding ? uform(null) : `<button class="btn o" type="button" id="adadd">${ic('user')} إضافة مستخدم</button>`) +
    `<div class="row" style="gap:8px;margin:14px 0;flex-wrap:wrap"><input class="in" id="adq" type="search" placeholder="ابحث بالاسم أو البريد أو الهاتف" value="${esc(q)}" style="flex:2;min-width:200px" aria-label="بحث"><select class="in" id="adf" style="flex:1;min-width:140px" aria-label="تصفية">${[['all', 'الكل'], ['client', 'المراجعون'], ['browser', 'المتصفّحون'], ['off', 'الموقوفون']].map(([k, l]) => `<option value="${k}" ${filter === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <p class="small muted">${L.length} حساب</p>${L.map(card).join('') || '<p class="muted">لا يوجد مستخدمون هنا.</p>'}`;
  const again = () => drawUsers(el);
  const add = $('#adadd'); if (add) add.onclick = () => { adding = true; note = ''; again(); $('#aduf').full_name.focus(); };
  $('#adq').oninput = e => { q = e.target.value.trim(); const p = e.target.selectionStart; again(); const n = $('#adq'); n.focus(); try { n.setSelectionRange(p, p); } catch (x) { } };
  $('#adf').onchange = e => { filter = e.target.value; again(); };
  wireCopy(el);
  const f = $('#aduf'); if (f) {
    $('[data-cancel]', f).onclick = () => { adding = false; editing = null; again(); };
    f.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)), er = $('.aderr', f), b = $('[type=submit]', f); er.textContent = '';
      if (String(d.full_name).trim().length < 2) return er.textContent = MSG.NAME_REQUIRED; if (!editing && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email).trim())) return er.textContent = MSG.BAD_EMAIL; b.disabled = true;
      try { if (editing) { await callFn(Object.assign({ action: 'update', user_id: editing }, d)); toast('تمّ الحفظ ✓'); note = ''; } else { const r = await callFn(Object.assign({ action: 'create' }, d)); note = linkBox(r, { full_name: d.full_name.trim(), email: d.email.trim(), phone: d.phone }); toast('تمّت إضافة المستخدم ✓'); } adding = false; editing = null; draw(); }
      catch (x) { er.textContent = x.message; b.disabled = false; } }; }
  $$('[data-do]', el).forEach(b => b.onclick = async () => { const c = b.closest('[data-u]'), u = users.find(x => x.id === c.dataset.u), er = $('.aderr', c), a = b.dataset.do; er.textContent = '';
    if (a === 'edit') { editing = u.id; adding = false; note = ''; return again(); }
    if ((a === 'delete' || (a === 'suspend' && !u.suspended)) && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = a === 'delete' ? 'تأكيد الحذف النهائي' : 'تأكيد الإيقاف'; er.textContent = a === 'delete' ? 'يُحذف الحساب وكل مواعيده وطلباته نهائياً، ولا يمكن التراجع.' : 'لن يستطيع الدخول حتى تعيد تفعيله. الجلسة المفتوحة قد تبقى حتى ساعة.'; return; }
    b.disabled = true;
    try { if (a === 'link') { const r = await callFn({ action: 'link', user_id: u.id }); $('.sl', c).innerHTML = linkBox(r, u); wireCopy(c); b.disabled = false; return; }
      await callFn(a === 'suspend' ? { action: 'suspend', user_id: u.id, on: !u.suspended } : { action: 'delete', user_id: u.id }); toast(a === 'delete' ? 'حُذف الحساب' : 'تمّ التحديث ✓'); note = ''; draw(); }
    catch (x) { er.textContent = x.message; b.disabled = false; } });
}
const wireCopy = el => $$('[data-copy]', el).forEach(b => b.onclick = () => T.copyText(b.dataset.copy));

/* site settings */
async function site(el) {
  const sb = await db(), row = got(await sb.from('site_settings').select('value').eq('key', 'site').maybeSingle()), v = (row && row.value) || {}; if (row) { store(v); apply(v); }
  const s = S.schedule, ip = IP(), n = S.notice || { on: true, text: (T.noticeText || '') };
  const hr = (name, val, end) => `<select class="in" name="${name}">${Array.from({ length: 24 }, (_, i) => i + (end ? 1 : 0)).map(h => `<option value="${h}" ${h === val ? 'selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('')}</select>`;
  el.innerHTML = `<form class="adform" id="adsf" novalidate data-nogate>
    <fieldset><legend>الأسعار</legend>${S.packages.map(p => `<div><b>${esc(p.name)}</b><div class="g" style="margin-top:6px"><label>السعر (دج)<input class="in" type="number" inputmode="numeric" min="1" name="dzd_${p.id}" value="${p.dzd}"></label><label>قبل التخفيض<input class="in" type="number" inputmode="numeric" min="0" name="old_${p.id}" value="${p.old || ''}" placeholder="بدون"></label><label>دولار $<input class="in" type="number" min="1" name="usd_${p.id}" value="${p.usd || ''}"></label><label>أورو €<input class="in" type="number" min="1" name="eur_${p.id}" value="${p.eur || ''}"></label></div></div>`).join('')}</fieldset>
    <fieldset><legend>شريط الإعلان في الصفحة الرئيسية</legend><label class="ck"><input type="checkbox" name="notice_on" ${n.on ? 'checked' : ''}> إظهار الشريط</label><label>النص<textarea class="in" name="notice_text" rows="3" maxlength="400">${esc(n.text)}</textarea></label></fieldset>
    <fieldset><legend>أيام وساعات الحجز</legend><div class="addays">${DAYS.map(([d, l]) => `<label class="ck"><input type="checkbox" name="day" value="${d}" ${s.days.includes(d) ? 'checked' : ''}> ${l}</label>`).join('')}</div>
      <div class="g"><label>أونلاين من${hr('on_a', s.online[0])}</label><label>إلى${hr('on_b', s.online[1], 1)}</label><label>العيادة من${hr('cl_a', s.clinic[0])}</label><label>إلى${hr('cl_b', s.clinic[1], 1)}</label></div></fieldset>
    <fieldset><legend>الجلسات الحضورية</legend><label class="ck"><input type="checkbox" name="open" ${ip.available !== false ? 'checked' : ''}> الحجز الحضوري مفتوح</label><label>أول يوم متاح في العيادة<input class="in" type="date" name="from" value="${esc(S.clinicFrom || '2027-02-01')}"></label><label>الرسالة عند الإغلاق<input class="in" name="cnotice" maxlength="200" value="${esc(ip.notice || '')}"></label><label>موعد الاستئناف (نص)<input class="in" name="resume" maxlength="120" value="${esc(ip.resume || '')}"></label></fieldset>
    <p class="aderr" role="alert"></p><button class="btn o" type="submit">${ic('check')} حفظ ونشر التغييرات</button><p class="small muted" style="margin:0">تظهر التغييرات للزوار عند فتح الموقع من جديد. لتعديل نصوص الصفحات أو الصور، اطلبها من Claude.</p></form>`;
  const f = $('#adsf'); f.onsubmit = async e => { e.preventDefault(); const d = new FormData(f), g = k => String(d.get(k) || '').trim(), er = $('.aderr', f), b = $('[type=submit]', f); er.textContent = '';
    const packages = {}; for (const p of S.packages) { const dz = num(g('dzd_' + p.id), 1, 1e7), od = g('old_' + p.id) ? num(g('old_' + p.id), 0, 1e7) : null; if (!dz) return er.textContent = 'أدخل سعراً صحيحاً: ' + p.name; if (od && od <= dz) return er.textContent = 'السعر قبل التخفيض يجب أن يكون أكبر من السعر: ' + p.name; packages[p.id] = { dzd: dz, old: od || null, usd: num(g('usd_' + p.id), 1, 1e5), eur: num(g('eur_' + p.id), 1, 1e5) }; }
    const days = d.getAll('day').map(Number), on = hours([+g('on_a'), +g('on_b')]), cl = hours([+g('cl_a'), +g('cl_b')]);
    if (!days.length) return er.textContent = 'اختر يوماً واحداً على الأقل.'; if (!on || !cl) return er.textContent = 'ساعة النهاية يجب أن تكون بعد ساعة البداية.';
    if (f.notice_on.checked && !g('notice_text')) return er.textContent = 'اكتب نص الإعلان أو أخفِ الشريط.';
    const value = { packages, notice: { on: f.notice_on.checked, text: g('notice_text') }, schedule: { days, online: on, clinic: cl }, clinic: { open: f.open.checked, from: g('from'), notice: g('cnotice'), resume: g('resume') } };
    b.disabled = true; try { got(await sb.from('site_settings').upsert({ key: 'site', value })); store(value); apply(value); toast('حُفظت التغييرات ونُشرت ✓'); } catch (x) { er.textContent = x.message; } b.disabled = false; };
}

/* ───────── #welcome: first password ───────── */
let tok = null, verified = false;
const grab = () => { const m = /^#welcome-([ir])-([\w-]{10,200})$/.exec(location.hash); if (!m) return false; tok = { type: m[1] === 'i' ? 'invite' : 'recovery', hash: m[2] }; verified = false; return true; };
if (grab()) history.replaceState(null, '', location.pathname + location.search + '#welcome'); /* the token never stays in the address bar */
addEventListener('hashchange', () => { if (grab()) location.replace('#welcome'); });
V.welcome = () => { if (!$('#ad-css')) document.head.insertAdjacentHTML('beforeend', CSS); return head('مرحباً بك', 'تفعيل الحساب', 'اختر كلمة مرور لحسابك في المنصة.') + `<section class="band" style="padding-top:18px"><div class="wrap" style="max-width:560px" data-nogate>${tok ? `<form class="card adform" id="wcf" novalidate>
  <label>كلمة المرور (8 أحرف على الأقل)<input class="in" type="password" name="pw" minlength="8" dir="ltr" autocomplete="new-password" required></label><label>أعد كتابتها<input class="in" type="password" name="pw2" dir="ltr" autocomplete="new-password" required></label>
  <label class="ck" style="align-items:flex-start"><input type="checkbox" name="ok"> <span>أوافق على حفظ معلومات حسابي (الاسم، البريد، الهاتف) ومواعيدي في قاعدة بيانات محمية (خادم في باريس) يطّلع عليها الأخصائي تابتي وليد لتنظيم المتابعة. يمكنني حذف حسابي متى شئت.</span></label>
  <p class="aderr" role="alert"></p><button class="btn o" type="submit">${ic('check')} تفعيل حسابي</button></form>` : `<div class="card" style="text-align:center"><h3>افتح الرابط الذي وصلك</h3><p class="muted">هذه الصفحة تعمل من الرابط الخاص الذي أرسله لك الأخصائي. إذا كان لديك كلمة مرور، سجّل الدخول.</p><a class="btn p" href="#account">تسجيل الدخول</a></div>`}</div></section>`; };
after.welcome = () => { const f = $('#wcf'); if (!f) return;
  f.onsubmit = async e => { e.preventDefault(); const er = $('.aderr', f), b = $('[type=submit]', f), p = f.pw.value; er.textContent = '';
    if (p.length < 8) return er.textContent = 'كلمة المرور قصيرة: 8 أحرف على الأقل.'; if (p !== f.pw2.value) return er.textContent = 'كلمتا المرور غير متطابقتين.'; if (!f.ok.checked) return er.textContent = 'يرجى الموافقة للمتابعة.'; b.disabled = true;
    try { const sb = await db(); if (!verified) { const r = await sb.auth.verifyOtp({ token_hash: tok.hash, type: tok.type }); if (r.error) throw new Error('هذا الرابط منتهي أو مستعمل. اطلب رابطاً جديداً من الأخصائي.'); verified = true; }
      const u = await sb.auth.updateUser({ password: p }); if (u.error) throw new Error(/weak|password/i.test(u.error.message) ? 'كلمة المرور ضعيفة أو مستعملة سابقاً، اختر غيرها.' : MSG.FAILED);
      await sb.rpc('accept_consent'); tok = null; toast('تمّ تفعيل حسابك ✓'); location.hash = '#account'; }
    catch (x) { er.textContent = x.message; b.disabled = false; } }; };

/* entry points for the owner */
const ot = after.therapist; if (ot) after.therapist = async (...a) => { await ot(...a); const me = T.cloudMe && T.cloudMe(), b = $('#thbox'); if (me && me.role === 'therapist' && b && !$('#adhl')) b.insertAdjacentHTML('beforebegin', `<div class="wrap" id="adhl" style="margin-bottom:10px"><a class="btn p" href="#admin">← لوحة التحكم: المستخدمون والإعدادات</a></div>`); };
const plain = () => document.body.classList.toggle('fx-adm', /^#(admin|welcome)$/.test(location.hash)); addEventListener('hashchange', plain); plain();
})();
