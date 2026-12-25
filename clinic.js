/* Tabti Psy Wellness — «عيادتي»: clinic management, encrypted on this device only (AES-GCM + PBKDF2) */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, B = T.B;
const KEY = 'tw_clinic';
let db = null, key = null, salt = null, tab = 'today', idle = null, sel = null;
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u))), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function derive(pass, s) { const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: s, iterations: 210000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
async function seal(obj) { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(obj))); return { v: 1, salt: b64(salt), iv: b64(iv), ct: b64(ct) }; }
async function open(pkg, pass) { const s = unb64(pkg.salt), k = await derive(pass, s); const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(pkg.iv) }, k, unb64(pkg.ct)); return { data: JSON.parse(dec.decode(pt)), k, s }; }
const stored = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
async function save() { try { localStorage.setItem(KEY, JSON.stringify(await seal(db))); } catch (e) { T.toast('تعذّر الحفظ على هذا الجهاز'); } }
const uid = () => Math.random().toString(36).slice(2, 10);
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
T.clinic = { open: () => !!key, db: () => db, save: () => save() };
const lock = () => { db = null; key = null; sel = null; clearTimeout(idle); if (location.hash === '#clinic') T.route(); };
const touch = () => { clearTimeout(idle); idle = setTimeout(() => { lock(); T.toast('قُفلت العيادة تلقائياً بعد 15 دقيقة'); }, 15 * 60000); };
const pName = id => { const p = db.patients.find(x => x.id === id); return p ? p.name : '—'; };
const money = n => (+n || 0).toLocaleString('fr-DZ').replace(/ | /g, ',') + ' دج';

V.clinic = () => T.head('عيادتي — برنامج تسيير العيادة', 'عيادتي', 'مساحة خاصة بالأخصائي: المرضى، المواعيد، ملاحظات الجلسات، والمدفوعات. البيانات مشفّرة وتبقى على هذا الجهاز فقط.') + `<section class="band" style="padding-top:22px"><div class="wrap" id="clin"></div></section>`;
after.clinic = () => { if (!window.crypto || !crypto.subtle) { $('#clin').innerHTML = '<div class="safety">التشفير غير متاح في هذا المتصفح؛ افتح المنصة عبر رابط آمن (https).</div>'; return; } db ? render() : gate(); };

function gate() {
  const has = stored();
  $('#clin').innerHTML = `<div class="card" style="max-width:560px;margin:auto"><div class="row">${icBox('lock', 'navy')}<h2 style="margin:0">${has ? 'افتح العيادة' : 'إنشاء عيادتك المشفّرة'}</h2></div>
    <form id="cg" novalidate><label class="f" for="pw">كلمة المرور</label><input class="in" id="pw" type="password" autocomplete="${has ? 'current-password' : 'new-password'}" required>
    ${has ? '' : '<label class="f" for="pw2">تأكيد كلمة المرور</label><input class="in" id="pw2" type="password" autocomplete="new-password" required><p class="note">لا يمكن استرجاع كلمة المرور. إذا نسيتها تضيع البيانات؛ احتفظ بنسخة احتياطية دورياً.</p>'}
    <p class="err" id="cgerr"></p><button class="btn p" type="submit">${ic('lock')} ${has ? 'فتح' : 'إنشاء'}</button></form>
    <p class="small muted" style="margin-top:12px">البيانات لا تُرسل إلى أي خادم. استعمل جهازاً شخصياً مقفلاً بكلمة سر، ولا تفتح العيادة على جهاز مشترك.</p>
    ${has ? '<button class="btn ghost sm" id="cimp" type="button">استيراد نسخة احتياطية</button>' : '<button class="btn ghost sm" id="cimp" type="button">لدي نسخة احتياطية</button>'}<input type="file" id="cfile" accept=".json,application/json" hidden></div>`;
  $('#cg').addEventListener('submit', async e => {
    e.preventDefault(); const pw = $('#pw').value, err = $('#cgerr');
    try {
      if (has) { const r = await open(has, pw); db = r.data; key = r.k; salt = r.s; }
      else { if (pw.length < 8) return err.textContent = 'كلمة المرور 8 أحرف على الأقل.'; if (pw !== $('#pw2').value) return err.textContent = 'كلمتا المرور غير متطابقتين.'; salt = crypto.getRandomValues(new Uint8Array(16)); key = await derive(pw, salt); db = { patients: [], appts: [], sessions: [], payments: [], created: today() }; await save(); }
      T.sfx('unlock'); touch(); render();
    } catch (x) { err.textContent = 'كلمة المرور غير صحيحة.'; T.sfx('soft'); }
  });
  $('#cimp').onclick = () => $('#cfile').click();
  $('#cfile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const pkg = JSON.parse(await f.text()); if (!pkg.ct || !pkg.salt) throw 0; localStorage.setItem(KEY, JSON.stringify(pkg)); T.toast('تم الاستيراد — أدخل كلمة مرور النسخة'); gate(); } catch (x) { T.toast('ملف غير صالح'); } };
}

function render() {
  touch();
  const tabs = [['today', 'اليوم', 'grid'], ['patients', 'المرضى', 'heart'], ['appts', 'المواعيد', 'chat'], ['pay', 'المدفوعات', 'scale'], ['backup', 'النسخ والأمان', 'shield'], ['private', 'ملفات العمل', 'doc']];
  $('#clin').innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:14px"><div class="tabs row">${tabs.map(t => `<button class="btn sm ${tab === t[0] ? 'p' : 'ghost'}" data-tab="${t[0]}" type="button">${ic(t[2])} ${t[1]}</button>`).join('')}</div><button class="btn ghost sm" id="clock" type="button">${ic('lock')} قفل</button></div><div id="cv"></div>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; sel = null; render(); });
  $('#clock').onclick = lock;
  ({ today: vToday, patients: vPatients, appts: vAppts, pay: vPay, backup: vBackup, private: vPrivate })[tab]();
  $('#cv').addEventListener('input', touch);
}
const cv = h => { $('#cv').innerHTML = h; };

function vToday() {
  const t = today(), ap = db.appts.filter(a => a.date === t).sort((a, b) => a.time.localeCompare(b.time));
  const up = db.appts.filter(a => a.date > t && a.status !== 'ملغى').length, due = db.payments.filter(p => !p.paid).reduce((s, p) => s + (+p.amount || 0), 0);
  const month = t.slice(0, 7), inc = db.payments.filter(p => p.paid && (p.date || '').startsWith(month)).reduce((s, p) => s + (+p.amount || 0), 0);
  cv(`<div class="stats" style="padding:0;margin-bottom:16px">${[[ap.length, 'مواعيد اليوم', 'blue'], [db.patients.length, 'ملفاً', 'green'], [up, 'موعداً قادماً', 'orange'], [money(inc), 'دخل هذا الشهر', 'purple']].map(x => `<div class="stat c-${x[2]}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
    <div class="grid two" style="align-items:start"><div class="card"><h3>جدول اليوم (${t})</h3>${ap.length ? ap.map(apRow).join('') : '<p class="muted">لا مواعيد اليوم.</p>'}<button class="btn p sm" data-new="appt" type="button">+ موعد</button></div>
    <div class="card"><h3>مستحقات غير مدفوعة</h3><p class="big" style="font-size:34px">${money(due)}</p><button class="btn ghost sm" data-tab2="pay" type="button">عرض المدفوعات</button><hr style="border:0;border-top:1px dashed var(--line);margin:14px 0"><button class="btn g sm" data-new="patient" type="button">+ ملف مريض جديد</button></div></div>`);
  wireCommon();
}
function apRow(a) {
  const msg = `مرحباً ${pName(a.pid)}، نذكّرك بموعد جلستك يوم ${a.date} على الساعة ${a.time} (${a.mode}). — ${B.person}`;
  const p = db.patients.find(x => x.id === a.pid), ph = p && p.phone ? p.phone.replace(/\D/g, '').replace(/^0/, '213') : '';
  return `<div class="aprow"><b dir="ltr">${esc(a.time)}</b><span>${esc(pName(a.pid))}<small> · ${esc(a.mode)} · ${esc(a.dur)} د</small></span><span class="tag ${a.status === 'تمّ' ? 'c c-green' : a.status === 'ملغى' ? 'c c-orange' : ''}">${esc(a.status)}</span>
    <div class="row">${ph ? `<a class="btn sm ghost" href="https://wa.me/${ph}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic('wa')} تذكير</a>` : ''}<button class="btn sm ghost" data-edit-appt="${a.id}" type="button">تعديل</button></div></div>`;
}
function vPatients() {
  if (sel) return vFile(sel);
  cv(`<div class="row" style="margin-bottom:12px"><input class="in" id="pq" placeholder="ابحث بالاسم أو الهاتف" style="max-width:360px"><button class="btn g" data-new="patient" type="button">+ ملف جديد</button></div><div class="grid" id="plist"></div>`);
  const draw = () => { const q = $('#pq').value.trim(); $('#plist').innerHTML = db.patients.filter(p => !q || (p.name + ' ' + (p.phone || '')).includes(q)).map(p => { const n = db.sessions.filter(s => s.pid === p.id).length; return `<button class="card" data-open="${p.id}" type="button" style="text-align:right;font:inherit;cursor:pointer"><h3>${esc(p.name)}</h3><p class="small muted" style="margin:0">${esc(p.reason || '')}</p><div class="tags"><span class="tag">${n} جلسة</span>${p.phone ? `<span class="tag" dir="ltr">${esc(p.phone)}</span>` : ''}</div></button>`; }).join('') || '<p class="muted">لا ملفات بعد.</p>'; $$('[data-open]').forEach(b => b.onclick = () => { sel = b.dataset.open; vFile(sel); }); };
  $('#pq').addEventListener('input', draw); draw(); wireCommon();
}
function vFile(id) {
  const p = db.patients.find(x => x.id === id); if (!p) { sel = null; return vPatients(); }
  const ss = db.sessions.filter(s => s.pid === id).sort((a, b) => b.date.localeCompare(a.date)), pays = db.payments.filter(x => x.pid === id);
  cv(`<button class="btn ghost sm" id="back" type="button">${ic('arrow')} كل الملفات</button>
    <div class="grid two" style="align-items:start;margin-top:12px"><div class="card"><h2>${esc(p.name)}</h2><p class="small"><b>الهاتف:</b> <span dir="ltr">${esc(p.phone || '—')}</span> · <b>سنة الميلاد:</b> ${esc(p.birth || '—')}</p><p><b>سبب الاستشارة:</b> ${esc(p.reason || '—')}</p><p class="small" style="white-space:pre-wrap">${esc(p.notes || '')}</p>
      <div class="row"><button class="btn ghost sm" data-edit-pat="${p.id}" type="button">تعديل الملف</button><button class="btn ghost sm" data-new="appt" data-pid="${p.id}" type="button">+ موعد</button><button class="btn ghost sm" id="pprint" type="button">${ic('print')} طباعة الملف</button></div></div>
    <div class="card"><h3>المدفوعات</h3>${pays.map(x => `<div class="aprow"><span>${esc(x.date)}</span><b>${money(x.amount)}</b><span class="tag ${x.paid ? 'c c-green' : 'c c-orange'}">${x.paid ? 'مدفوع' : 'غير مدفوع'}</span><button class="btn sm ghost" data-toggle-pay="${x.id}" type="button">${x.paid ? 'إلغاء' : 'تأكيد الدفع'}</button></div>`).join('') || '<p class="muted small">لا مدفوعات.</p>'}<button class="btn ghost sm" data-new="pay" data-pid="${p.id}" type="button">+ دفعة</button></div></div>
    <div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">ملاحظات الجلسات (SOAP)</h3><button class="btn p sm" data-new="session" data-pid="${p.id}" type="button">+ جلسة</button></div>
    ${ss.map(s => `<details class="part"><summary><span>${esc(s.date)} · ${esc(s.type || 'جلسة')}</span><b>${s.scales ? esc(s.scales) : ''}</b></summary><div style="padding:12px 16px">${[['S', 'ما قاله المسترشد', s.s], ['O', 'الملاحظة', s.o], ['A', 'التقييم', s.a], ['P', 'الخطة / الواجب', s.p]].map(r => `<p><b>${r[0]} — ${r[1]}:</b> <span style="white-space:pre-wrap">${esc(r[2] || '')}</span></p>`).join('')}<button class="btn sm ghost" data-edit-ses="${s.id}" type="button">تعديل</button></div></details>`).join('') || '<p class="muted small">لا جلسات مسجّلة.</p>'}</div>`);
  $('#back').onclick = () => { sel = null; vPatients(); };
  $('#pprint').onclick = () => T.printDoc('ملف ' + p.name, T.sheetHead('ملف المسترشد: ' + p.name, ['سرّي', 'TCC', ss.length + ' جلسة', today()]) + `<p><b>الهاتف:</b> ${esc(p.phone || '—')} · <b>سنة الميلاد:</b> ${esc(p.birth || '—')}</p><p><b>سبب الاستشارة:</b> ${esc(p.reason || '')}</p>` + ss.map(s => `<h2>${esc(s.date)} · ${esc(s.type || '')}</h2><p><b>S:</b> ${esc(s.s || '')}<br><b>O:</b> ${esc(s.o || '')}<br><b>A:</b> ${esc(s.a || '')}<br><b>P:</b> ${esc(s.p || '')}</p>`).join(''), 'patient-file');
  wireCommon();
}
function vAppts() {
  const t = today(), list = db.appts.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), fut = list.filter(a => a.date >= t), past = list.filter(a => a.date < t).reverse().slice(0, 20);
  cv(`<button class="btn p" data-new="appt" type="button">+ موعد جديد</button><div class="card" style="margin-top:14px"><h3>القادمة</h3>${fut.map(a => `<div><small class="muted">${esc(a.date)}</small>${apRow(a)}</div>`).join('') || '<p class="muted">لا مواعيد قادمة.</p>'}</div><div class="card" style="margin-top:14px"><h3>السابقة (آخر 20)</h3>${past.map(a => `<div><small class="muted">${esc(a.date)}</small>${apRow(a)}</div>`).join('') || '<p class="muted">—</p>'}</div>`); wireCommon();
}
function vPay() {
  const by = {}; db.payments.filter(p => p.paid).forEach(p => { const m = (p.date || '').slice(0, 7); by[m] = (by[m] || 0) + (+p.amount || 0); });
  cv(`<button class="btn p" data-new="pay" type="button">+ دفعة</button><div class="grid two" style="margin-top:14px;align-items:start"><div class="card"><h3>الدخل الشهري</h3><table><thead><tr><th>الشهر</th><th>المبلغ</th></tr></thead><tbody>${Object.keys(by).sort().reverse().map(m => `<tr><td>${m}</td><td>${money(by[m])}</td></tr>`).join('') || '<tr><td colspan="2">—</td></tr>'}</tbody></table></div>
    <div class="card"><h3>كل الدفعات</h3>${db.payments.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(x => `<div class="aprow"><span>${esc(x.date)} · ${esc(pName(x.pid))}<small> · ${esc(x.method || '')}</small></span><b>${money(x.amount)}</b><button class="btn sm ghost" data-toggle-pay="${x.id}" type="button">${x.paid ? 'مدفوع ✓' : 'تأكيد'}</button></div>`).join('') || '<p class="muted">—</p>'}</div></div>`); wireCommon();
}
function vBackup() {
  cv(`<div class="grid two"><div class="card"><h3>${ic('shield')} نسخة احتياطية مشفّرة</h3><p class="small">الملف مشفّر بكلمة مرورك نفسها، ولا يُقرأ بدونها. احفظه في مكان آمن (مثلاً قرص خارجي).</p><button class="btn p" id="bexp" type="button">تنزيل النسخة الاحتياطية</button></div>
    <div class="card"><h3>الأمان</h3><ul class="dsm small"><li>القفل التلقائي بعد 15 دقيقة من عدم النشاط</li><li>لا شيء يُرسل إلى الإنترنت</li><li>مسح بيانات المتصفح يحذف العيادة: احتفظ بنسخة احتياطية</li></ul><button class="btn ghost sm" id="bwipe" type="button">حذف العيادة من هذا الجهاز</button></div></div>`);
  $('#bexp').onclick = async () => { const pkg = JSON.stringify(await seal(db)), name = 'tabti-clinic-' + today() + '.json'; if (T.dl) { try { await T.dl.save({ filename: name, data: new Blob([pkg], { type: 'application/json' }) }); return T.toast('تم الحفظ ✓'); } catch (e) { } } try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([pkg], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { T.copyText(pkg); } };
  $('#bwipe').onclick = () => { const m = T.modal(`<h2>حذف العيادة؟</h2><p>اكتب <b>احذف</b> للتأكيد. لا يمكن التراجع.</p><input class="in" id="wconf"><button class="btn o" id="wgo" type="button" style="margin-top:10px">حذف نهائي</button>`); $('#wgo', m).onclick = () => { if ($('#wconf', m).value.trim() !== 'احذف') return; localStorage.removeItem(KEY); T.closeModal(); lock(); }; };
}
function vPrivate() {
  cv(`<div class="card"><h3>ملفات العمل الخاصة (لا تظهر للزوار)</h3><div class="grid">${(T.privateWorks || []).map(w => `<a class="card" href="${esc(w[1])}" target="_blank" rel="noopener">${icBox('doc', 'navy')}<h3>${esc(w[0])}</h3><span class="small" style="color:var(--blue)">افتح ↗</span></a>`).join('')}</div></div>`);
}

/* ---------- forms ---------- */
function wireCommon() {
  $$('[data-new]').forEach(b => b.onclick = () => form(b.dataset.new, null, b.dataset.pid));
  $$('[data-edit-appt]').forEach(b => b.onclick = () => form('appt', db.appts.find(x => x.id === b.dataset.editAppt)));
  $$('[data-edit-pat]').forEach(b => b.onclick = () => form('patient', db.patients.find(x => x.id === b.dataset.editPat)));
  $$('[data-edit-ses]').forEach(b => b.onclick = () => form('session', db.sessions.find(x => x.id === b.dataset.editSes)));
  $$('[data-toggle-pay]').forEach(b => b.onclick = async () => { const p = db.payments.find(x => x.id === b.dataset.togglePay); p.paid = !p.paid; await save(); render(); });
  $$('[data-tab2]').forEach(b => b.onclick = () => { tab = b.dataset.tab2; render(); });
}
const F = {
  patient: { title: 'ملف مريض', list: 'patients', fields: [['name', 'الاسم واللقب', 'text', 1], ['phone', 'الهاتف', 'tel'], ['birth', 'سنة الميلاد', 'number'], ['reason', 'سبب الاستشارة', 'text'], ['notes', 'ملاحظات عامة', 'area']] },
  appt: { title: 'موعد', list: 'appts', fields: [['pid', 'المريض', 'pat', 1], ['date', 'التاريخ', 'date', 1], ['time', 'الساعة', 'time', 1], ['dur', 'المدة (دقيقة)', 'number'], ['mode', 'الصيغة', ['أونلاين', 'حضوري']], ['status', 'الحالة', ['مؤكّد', 'تمّ', 'ملغى', 'لم يحضر']]] },
  session: { title: 'ملاحظة جلسة (SOAP)', list: 'sessions', fields: [['pid', 'المريض', 'pat', 1], ['date', 'التاريخ', 'date', 1], ['type', 'نوع الجلسة', ['تقييم أولي', 'جلسة TCC', 'جلسة EMDR', 'متابعة', 'تقييم نهائي']], ['scales', 'نتائج المقاييس (مثال: PHQ-9 = 12)', 'text'], ['s', 'S — ما قاله المسترشد', 'area'], ['o', 'O — الملاحظة الإكلينيكية', 'area'], ['a', 'A — التقييم', 'area'], ['p', 'P — الخطة / الواجب المنزلي', 'area']] },
  pay: { title: 'دفعة', list: 'payments', fields: [['pid', 'المريض', 'pat', 1], ['date', 'التاريخ', 'date', 1], ['amount', 'المبلغ (دج)', 'number', 1], ['method', 'الوسيلة', ['نقداً', 'BaridiMob', 'RedotPay', 'ValuFi', 'أخرى']], ['paid', 'مدفوع', 'check']] }
};
function form(kind, rec, pid) {
  const f = F[kind], r = rec || { id: uid(), pid: pid || '', date: today(), time: '10:00', dur: 60, mode: 'أونلاين', status: 'مؤكّد', paid: true };
  if (kind !== 'patient' && !db.patients.length) return T.toast('أنشئ ملف مريض أولاً');
  const inp = ([k, l, t, req]) => { const v = r[k] == null ? '' : r[k], id = 'ff-' + k;
    if (t === 'area') return `<label class="f" for="${id}">${l}</label><textarea class="in" id="${id}" rows="3">${esc(v)}</textarea>`;
    if (t === 'check') return `<label class="chk"><input type="checkbox" id="${id}" ${v ? 'checked' : ''}><span>${l}</span></label>`;
    if (t === 'pat') return `<label class="f" for="${id}">${l}</label><select class="in" id="${id}">${db.patients.map(p => `<option value="${p.id}" ${p.id === v ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>`;
    if (Array.isArray(t)) return `<label class="f" for="${id}">${l}</label><select class="in" id="${id}">${t.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
    return `<label class="f" for="${id}">${l}${req ? ' *' : ''}</label><input class="in" id="${id}" type="${t}" value="${esc(v)}" ${t === 'tel' ? 'dir="ltr"' : ''}>`; };
  const m = T.modal(`<h2>${rec ? 'تعديل' : 'إضافة'} ${f.title}</h2><form id="cform" novalidate>${f.fields.map(inp).join('')}<p class="err" id="ferr"></p><div class="row"><button class="btn p" type="submit">حفظ</button>${rec ? '<button class="btn ghost" id="fdel" type="button">حذف</button>' : ''}</div></form>`, true);
  $('#cform', m).addEventListener('submit', async e => {
    e.preventDefault();
    for (const [k, l, t, req] of f.fields) { const el = $('#ff-' + k, m); const v = t === 'check' ? el.checked : el.value.trim(); if (req && !v) return $('#ferr', m).textContent = 'الحقل «' + l + '» مطلوب.'; r[k] = v; }
    if (!rec) db[f.list].push(r); await save(); T.sfx('chime'); T.closeModal(); render(); T.toast('تم الحفظ ✓');
  });
  const del = $('#fdel', m); if (del) del.onclick = async () => { if (kind === 'patient') { ['appts', 'sessions', 'payments'].forEach(l => db[l] = db[l].filter(x => x.pid !== r.id)); sel = null; } db[f.list] = db[f.list].filter(x => x.id !== r.id); await save(); T.closeModal(); render(); };
}
}
