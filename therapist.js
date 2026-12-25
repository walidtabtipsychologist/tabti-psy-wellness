/* Tabti Psy Wellness — لوحة المعالج (#therapist), réservée au compte thérapeute.
   Cloche + fil d'activité en temps réel (nouveaux comptes, exercices envoyés),
   المراجعين المسجلين / المتصفحين المسجلين, réponses complètes, relecture + note, PDF. */
(function () {
  'use strict';
  const T = window.TW, C = window.TWC, X = window.TW_EX;
  if (!T || !C || !X) return;
  const { $, $$, esc, ic, V, after, head, modal, closeModal, toast } = T;
  const fdt = iso => iso ? new Date(iso).toLocaleString('ar-DZ', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
  const ago = iso => { if (!iso) return 'لم يُسجَّل'; const m = (Date.now() - new Date(iso)) / 6e4; return m < 5 ? 'نشط الآن' : m < 60 ? 'منذ ' + Math.round(m) + ' د' : m < 1440 ? 'منذ ' + Math.round(m / 60) + ' س' : 'منذ ' + Math.round(m / 1440) + ' يوم'; };
  const ST = { submitted: 'بانتظار المراجعة', reviewed: 'تمّت المراجعة', draft: 'مسودة' };
  const AGE = { teen: 'مراهق', adult: 'بالغ', senior: 'كبير السن' };
  let tab = 'feed', unread = 0, notif = [], unsub = null, sel = null;

  /* cloche globale (visible sur toutes les pages pour le thérapeute) */
  function bell() {
    let b = $('#twbell');
    const me = T.cloudMe && T.cloudMe();
    if (!me || me.role !== 'therapist') { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('a'); b.id = 'twbell'; b.href = '#therapist'; b.className = 'twbell'; document.body.appendChild(b); }
    b.innerHTML = ic('bell') + (unread ? `<b>${unread > 99 ? '99+' : unread}</b>` : '');
    b.setAttribute('aria-label', 'الإشعارات: ' + unread + ' غير مقروءة');
  }
  async function loadNotif() { try { notif = await C.notifications(); unread = notif.filter(n => !n.read_at).length; } catch (e) { } bell(); }
  function live() {
    if (unsub) return;
    unsub = C.subscribe(n => {
      notif.unshift(n); unread++; bell();
      toast((n.kind === 'submission' ? '📩 ' : n.kind === 'appointment' ? '📅 ' : n.kind === 'group_request' ? '👥 ' : '👤 ') + n.title);
      try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = .05; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + .15); } catch (e) { }
      if (location.hash === '#therapist') draw();
    });
    // filet de sécurité si le temps réel est coupé : rafraîchissement toutes les 60 s
    setInterval(() => { if (document.visibilityState === 'visible') loadNotif().then(() => { if (location.hash === '#therapist' && tab === 'feed') draw(); }); }, 60000);
  }
  async function boot() {
    await C.ready;
    const me = T.cloudMe ? T.cloudMe() : null;
    if (me && me.role === 'therapist') { await loadNotif(); live(); } else bell();
  }
  T.therapistBell = () => { const me = T.cloudMe && T.cloudMe(); if (me && me.role === 'therapist') { loadNotif(); live(); } else { unread = 0; bell(); } };
  setTimeout(boot, 800);
  C.onAuth(() => setTimeout(boot, 400));

  V.therapist = () => head('لوحة المعالج', 'لوحة المعالج', 'الإشعارات الحيّة، المسجّلون، والتمارين المرسلة.') + `<section class="band"><div class="wrap" id="thbox"><p class="muted">…</p></div></section>`;
  after.therapist = async () => {
    await C.ready; const me = await C.me();
    const box = $('#thbox'); if (!box) return;
    if (!me || me.role !== 'therapist') { box.innerHTML = `<div class="card" style="text-align:center"><h3>هذه الصفحة خاصة بالمعالج</h3><p class="muted">سجّل الدخول بحساب المعالج.</p><a class="btn p" href="#account">تسجيل الدخول</a></div>`; return; }
    await loadNotif(); live(); draw();
  };

  let cacheUsers = null, cacheInbox = null;
  T.therapistTab = t => { tab = t; sel = null; }; /* used by the control panel (admin.js) */
  async function draw() {
    const box = $('#thbox'); if (!box) return;
    const TABS = [['feed', 'الإشعارات', unread], ...(C.mode === 'live' && window.TWB ? [['appts', 'المواعيد', null]] : []), ['inbox', 'التمارين المرسلة', null], ['clients', 'المراجعين المسجلين', null], ['browsers', 'المتصفحين المسجلين', null], ['stats', 'إحصائيات الموقع', null]].filter(t => !(C.accountsOnly && C.mode === 'live' && t[0] === 'inbox'));
    let body = '<p class="muted">…</p>';
    box.innerHTML = (C.mode === 'local' ? `<p class="small" style="background:#fff7e6;border-radius:12px;padding:10px 12px">${C.offline ? 'معاينة دون اتصال بالخادم: ' : 'وضع المعاينة: '}البيانات المعروضة من هذا الجهاز فقط.</p>` : '') +
      `<div class="row" role="tablist" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${TABS.map(t => `<button class="btn ${tab === t[0] ? 'p' : 'ghost'}" data-tab="${t[0]}" role="tab" aria-selected="${tab === t[0]}">${t[1]}${t[2] ? ` <span class="tag" style="background:#b42318;color:#fff">${t[2]}</span>` : ''}</button>`).join('')}<button class="btn ghost" id="threfresh" style="margin-inline-start:auto">تحديث</button></div><div id="thbody">${body}</div>`;
    $$('[data-tab]', box).forEach(b => b.onclick = () => { tab = b.dataset.tab; sel = null; draw(); });
    $('#threfresh').onclick = () => { cacheUsers = cacheInbox = null; loadNotif().then(draw); };
    const el = $('#thbody');
    try {
      if (tab === 'feed') el.innerHTML = feed();
      else if (tab === 'inbox') { cacheInbox = await C.inbox(); el.innerHTML = inbox(cacheInbox); }
      else if (tab === 'appts') el.innerHTML = appts(await window.TWB.list());
      else if (tab === 'stats') el.innerHTML = stats(await C.stats(days));
      else { cacheUsers = await C.users(); el.innerHTML = sel ? await userDetail(sel) : users(cacheUsers.filter(u => u.kind === (tab === 'clients' ? 'client' : 'browser'))); }
    } catch (e) { el.innerHTML = `<p style="color:#b42318">${esc(e.message)}</p>`; }
    wire(el);
  }
  function feed() {
    return `<div class="row" style="justify-content:space-between;margin-bottom:10px"><b>${unread} غير مقروءة</b>${unread ? '<button class="btn ghost" id="markall" style="min-height:36px">تعليم الكل كمقروء</button>' : ''}</div>` +
      (notif.length ? `<ul style="list-style:none;padding:0;margin:0">${notif.map(n => `<li class="card" style="margin-bottom:8px;padding:14px;${n.read_at ? 'opacity:.7' : 'border-color:var(--blue)'}"><div class="row" style="gap:10px;justify-content:space-between;flex-wrap:wrap"><span>${ic(n.kind === 'submission' ? 'doc' : n.kind === 'appointment' ? 'compass' : n.kind === 'group_request' ? 'layers' : 'user')} <b>${esc(n.title)}</b></span><span class="small muted">${fdt(n.created_at)}</span></div><div class="row" style="gap:6px;margin-top:8px">${n.entry_id ? `<button class="btn p" data-entry="${esc(n.entry_id)}" data-nid="${esc(n.id)}" style="min-height:36px">فتح التمرين</button>` : ''}${n.kind === 'appointment' ? `<button class="btn p" data-goto="appts" data-nid="${esc(n.id)}" style="min-height:36px">فتح المواعيد</button>` : n.kind === 'group_request' ? `<button class="btn p" data-goto="groups" data-nid="${esc(n.id)}" style="min-height:36px">فتح طلبات المجموعات</button>` : ''}${n.user_id ? `<button class="btn ghost" data-user="${esc(n.user_id)}" data-nid="${esc(n.id)}" style="min-height:36px">الملف</button>` : ''}</div></li>`).join('')}</ul>` : '<p class="muted">لا إشعارات بعد.</p>');
  }
  /* individual appointment requests (database) */
  const AS = { requested: ['بانتظار التأكيد', '#B86A00'], confirmed: ['مؤكَّد', '#2E7D32'], declined: ['غير متاح', '#B42318'], cancelled: ['ملغى', '#7A8296'], completed: ['منجز', '#1B5E91'] };
  const aday = iso => new Date(iso).toLocaleString('ar-DZ', { timeZone: 'Africa/Algiers', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const waNum = p => { let d = String(p || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '213' + d.slice(1); return d; };
  const awa = a => { const w = aday(a.starts_at) + ' (بتوقيت الجزائر)', m = a.status === 'confirmed' ? `مرحباً ${a.full_name}،\nتمّ تأكيد موعدك يوم ${w}، ${a.kind === 'online' ? 'أونلاين' : 'حضورياً بالعيادة'}.` : a.status === 'declined' ? `مرحباً ${a.full_name}،\nالموعد الذي اخترته (${w}) غير متاح. هل يناسبك وقت آخر؟` : `مرحباً ${a.full_name}،\nبخصوص طلب موعدك يوم ${w}.`; return `https://wa.me/${waNum(a.phone)}?text=${encodeURIComponent(m + '\n\nتابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي')}`; };
  function appts(rows) {
    const now = Date.now() - 36e5, act = (a, s, l, c) => `<button class="btn ${c || 'ghost'}" type="button" data-ap="${esc(a.id)}" data-aps="${s}" style="min-height:36px">${l}</button>`;
    const card = a => `<div class="card" style="margin-bottom:8px;padding:14px"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(a.full_name)}</b><span class="tag" style="color:${AS[a.status][1]}">${AS[a.status][0]}</span></div>
      <p style="margin:6px 0"><b>${esc(aday(a.starts_at))}</b> · ${a.kind === 'online' ? 'أونلاين' : 'حضوري'}${a.package ? ' · ' + esc(a.package) : ''}</p>
      <p class="small muted" style="margin:0 0 6px"><span dir="ltr">${esc(a.phone)}</span>${a.email ? ' · <span dir="ltr">' + esc(a.email) + '</span>' : ''} · أُرسل ${fdt(a.created_at)}</p>${a.note ? `<p class="small" style="margin:0 0 6px">ملاحظة: ${esc(a.note)}</p>` : ''}
      <div class="row" style="gap:6px;flex-wrap:wrap">${a.status === 'requested' ? act(a, 'confirmed', 'تأكيد', 'p') + act(a, 'declined', 'غير متاح') : a.status === 'confirmed' ? act(a, 'completed', 'تمّت الجلسة') + act(a, 'cancelled', 'إلغاء') : act(a, 'requested', 'إعادة للمراجعة')}${a.phone ? `<a class="btn g" style="min-height:36px" href="${esc(awa(a))}" target="_blank" rel="noopener">${ic('wa')} واتساب</a>` : ''}</div></div>`;
    const by = (x, y) => x.starts_at < y.starts_at ? -1 : 1, wait = rows.filter(a => a.status === 'requested').sort(by), next = rows.filter(a => a.status === 'confirmed' && new Date(a.starts_at) > now).sort(by), old = rows.filter(a => !wait.includes(a) && !next.includes(a));
    return `<h3>بانتظار التأكيد (${wait.length})</h3>${wait.map(card).join('') || '<p class="muted">لا طلبات جديدة.</p>'}<h3 style="margin-top:22px">المواعيد القادمة (${next.length})</h3>${next.map(card).join('') || '<p class="muted">لا مواعيد مؤكَّدة قادمة.</p>'}${old.length ? `<details style="margin-top:22px"><summary><b>السابقة والملغاة (${old.length})</b></summary><div style="margin-top:10px">${old.map(card).join('')}</div></details>` : ''}<p class="small muted">كل الأوقات بتوقيت الجزائر. بعد التأكيد أو الاعتذار، أرسل رسالة واتساب ليعلم صاحب الطلب.</p>`;
  }
  function inbox(rows) {
    const wait = rows.filter(r => r.status === 'submitted'), done = rows.filter(r => r.status === 'reviewed');
    const row = r => `<div class="card" style="margin-bottom:8px;padding:14px"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(r.title)}</b><span class="tag">${ST[r.status]}</span></div><p class="small muted" style="margin:6px 0">${esc(nameOf(r.user_id))} · أُرسل ${fdt(r.submitted_at)}</p><button class="btn ${r.status === 'submitted' ? 'p' : 'ghost'}" data-entry="${esc(r.id)}" style="min-height:36px">فتح</button></div>`;
    return `<h3>بانتظار المراجعة (${wait.length})</h3>${wait.map(row).join('') || '<p class="muted">لا شيء بانتظار المراجعة.</p>'}<h3 style="margin-top:22px">تمّت مراجعتها (${done.length})</h3>${done.map(row).join('') || '<p class="muted">—</p>'}`;
  }
  const nameOf = id => { const u = (cacheUsers || []).find(x => x.id === id); return u ? (u.full_name || u.email) : 'مستخدم'; };
  function users(list) {
    if (!list.length) return '<p class="muted">لا يوجد مسجّلون في هذه الفئة بعد.</p>';
    return `<p class="small muted">${list.length} حساب</p><div class="scroll"><table class="tbl" style="width:100%;border-collapse:collapse;min-width:720px"><thead><tr><th>الاسم</th><th>البريد</th><th>الفئة العمرية</th><th>التسجيل</th><th>النشاط</th><th>مسودات</th><th>مرسلة</th><th>مُراجَعة</th><th></th></tr></thead><tbody>${list.map(u => `<tr><td><b>${esc(u.full_name || '—')}</b>${u.phone ? `<br><span class="small muted" dir="ltr">${esc(u.phone)}</span>` : ''}</td><td dir="ltr" class="small">${esc(u.email)}</td><td>${AGE[u.age_group] || '—'}</td><td class="small">${fdt(u.created_at)}</td><td class="small">${ago(u.last_seen_at || u.last_activity)}</td><td>${+u.drafts}</td><td><b>${+u.submitted}</b></td><td>${+u.reviewed}</td><td><button class="btn ghost" data-user="${esc(u.id)}" style="min-height:34px">الملف</button></td></tr>`).join('')}</tbody></table></div>`;
  }
  let dtab = 'sum', days = 30;
  const docName = d => ((T.digital || {})[d] || {}).t || d;
  const pageName = p => { if (p === 'home') return 'الرئيسية'; const x = (T.digital || {})[p]; if (x) return x.t; const a = document.querySelector('#nav a[data-r="' + p + '"]'); return a ? a.textContent : p; };
  function stats(s) {
    if (!s) return '<p class="muted">الإحصائيات تعمل على الموقع المنشور في نطاقك، بعد تسجيل الدخول بحساب المعالج.</p>';
    const kpi = (n, l) => `<div class="card" style="text-align:center;padding:14px"><b style="font:800 28px var(--disp)">${+n}</b><br><span class="small muted">${l}</span></div>`;
    return `<div class="row" style="gap:8px;margin-bottom:12px">${[7, 30, 90].map(d => `<button class="btn ${days === d ? 'p' : 'ghost'} sm" data-days="${d}">آخر ${d} يوماً</button>`).join('')}</div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px">${kpi(s.accounts, 'كل الحسابات')}${kpi(s.new_accounts, 'حسابات جديدة')}${kpi(s.visits, 'زيارات')}${kpi(s.views, 'صفحات مفتوحة')}</div>
      <h3 style="margin-top:22px">الأوراق الأكثر استعمالاً</h3>${s.docs.length ? `<div class="scroll"><table class="tbl" style="width:100%;border-collapse:collapse;min-width:480px"><thead><tr><th>الورقة</th><th>طباعة</th><th>PDF</th><th>طلب HTML</th><th>أشخاص</th></tr></thead><tbody>${s.docs.map(d => `<tr><td><b>${esc(docName(d.doc))}</b></td><td>${+d.print}</td><td>${+d.pdf}</td><td>${+d.orders}</td><td>${+d.people}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">لا يوجد استعمال بعد.</p>'}
      <h3 style="margin-top:22px">الصفحات الأكثر زيارة</h3>${s.pages.length ? `<div class="scroll"><table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>الصفحة</th><th>مرات الفتح</th><th>زيارات</th></tr></thead><tbody>${s.pages.map(p => `<tr><td>${esc(pageName(p.page))}</td><td>${+p.views}</td><td>${+p.visits}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">لا زيارات مسجّلة بعد.</p>'}
      <p class="small muted">الزيارات مجهولة الهوية، وتُحسب فقط لمن وافق على القياس.</p>`;
  }
  const docsOf = u => (u.docs || []).length ? `<div class="card"><h3 style="margin-top:0">الأوراق التي استعملها</h3><ul style="margin:0">${u.docs.map(d => `<li>${esc(docName(d.doc))} · ${+d.n}</li>`).join('')}</ul></div>` : '';
  async function userDetail(id) {
    const u = (cacheUsers || []).find(x => x.id === id); if (!u) return '<p>غير موجود</p>';
    const DT = [['sum', 'نظرة عامة'], ['intake', 'الملف والاحتياجات'], ['tracks', 'الخطة الاستراتيجية'], ['plan', 'ما يناسبه / لا يناسبه'], ['sent', 'التمارين المرسلة']];
    let body = '';
    if (dtab === 'sum') {
      const act = await C.activity(id).catch(() => []);
      body = `<h3>ما بدأه في المنصة (${act.length})</h3><p class="small muted">عناوين التمارين وتقدّمها. محتوى المسودات يبقى خاصاً بالمراجع حتى يرسله.</p>` + (act.length ? `<div class="scroll"><table class="tbl" style="width:100%;border-collapse:collapse;min-width:560px"><thead><tr><th>التمرين</th><th>المسار</th><th>الحالة</th><th>حقول مملوءة</th><th>بدأ</th><th>آخر نشاط</th><th></th></tr></thead><tbody>${act.map(a => { const ex = X.byKey(a.exercise_key); const tot = ex ? ex.steps.reduce((n, s) => n + s.f.filter(f => f.t !== 'timer').length, 0) : 0; return `<tr><td><b>${esc(a.title)}</b></td><td>${esc((X.MODULES[a.module] || {}).s || '')}</td><td>${ST[a.status]}</td><td>${a.filled}${tot ? ' / ' + tot : ''}</td><td class="small">${fdt(a.created_at)}</td><td class="small">${fdt(a.updated_at)}</td><td>${a.status !== 'draft' ? `<button class="btn ghost" data-entry="${esc(a.id)}" style="min-height:34px">قراءة</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="muted">لم يبدأ أي تمرين بعد.</p>');
    } else if (dtab === 'intake') {
      const it = await C.intake(id).catch(() => null), info = (it && it.info) || {};
      body = it ? `<div class="card">${(T.PLAN_INTAKE || []).map(([k, l]) => `<p style="margin:0 0 10px"><b>${esc(l)}</b><br><span style="white-space:pre-line">${esc(info[k] || '—')}</span></p>`).join('')}<p class="small muted" style="margin:0">آخر تحديث ${fdt(it.updated_at)}</p></div>` : '<p class="muted">لم يملأ المراجع ملفه بعد (صفحة «خطتي العلاجية»).</p>';
    } else if (dtab === 'tracks') {
      const tr = await C.tracks(id).catch(() => []), used = tr.map(t => t.modality), free = Object.keys(X.MODALITIES).filter(m => !used.includes(m));
      body = `<p class="small muted">المراجع يرى هذه الخطة ويعدّلها من «خطتي العلاجية». يمكنك ضبط المستوى الحالي والمستهدف والمراحل.</p><div id="thtrk">${tr.map(t => T.trackForm(t, { noDelete: true })).join('') || '<p class="muted">لا مسارات بعد.</p>'}</div>` +
        (free.length ? `<div class="card row" style="gap:8px;flex-wrap:wrap;align-items:end"><label class="f" style="flex:1;margin:0">إضافة مسار لهذا المراجع<select class="in" id="thnewmod">${free.map(m => `<option value="${m}">${esc(X.MODALITIES[m])}</option>`).join('')}</select></label><button class="btn p" id="thaddtrk">+ إضافة</button></div>` : '');
    } else if (dtab === 'plan') {
      const [p, pr] = await Promise.all([C.plan(id).catch(() => null), C.privateNote(id).catch(() => null)]), pl = p || {};
      const opts = (name, sel) => `<div class="grid" style="gap:6px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">${X.CATALOG.map(c => `<label class="card" style="padding:8px 10px;display:flex;gap:8px;align-items:flex-start;cursor:pointer"><input type="checkbox" name="${name}" value="${esc(c.id)}" ${(sel || []).includes(c.id) ? 'checked' : ''}><span>${esc(c.label)}<br><span class="small muted">${esc(c.kind)}</span></span></label>`).join('')}</div>`;
      body = `<form id="thplan"><div class="card"><label class="f">احتياجات المراجع (يراها)<textarea class="in" name="needs" rows="3" maxlength="3000">${esc(pl.needs || '')}</textarea></label>
        <label class="f">أهداف العلاج (يراها)<textarea class="in" name="goals" rows="3" maxlength="3000">${esc(pl.goals || '')}</textarea></label>
        <label class="f">رسالة للمراجع<textarea class="in" name="message" rows="2" maxlength="3000">${esc(pl.message || '')}</textarea></label></div>
        <h3 style="color:var(--green)">✓ ما يناسبه الآن</h3>${opts('recommended', pl.recommended)}
        <h3 style="color:#b54708;margin-top:18px">⏸ ما لا يناسبه حالياً</h3>${opts('avoid', pl.avoid)}
        <div class="card" style="margin-top:18px;border-color:#b42318"><label class="f">ملاحظات سريرية خاصة (لا يراها المراجع أبداً)<textarea class="in" name="private" rows="4" maxlength="10000">${esc((pr && pr.notes) || '')}</textarea></label></div>
        <button class="btn p" style="margin-top:12px">${ic('doc')} حفظ الخطة والتوصيات</button>${pl.updated_at ? ` <span class="small muted">آخر تحديث ${fdt(pl.updated_at)}</span>` : ''}</form>`;
    } else {
      const rows = await C.userEntries(id);
      body = `<h3>التمارين المرسلة (${rows.length})</h3>${rows.map(r => `<div class="card" style="margin-bottom:8px;padding:14px"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(r.title)}</b><span class="tag">${ST[r.status]}</span></div><p class="small muted" style="margin:6px 0">أُرسل ${fdt(r.submitted_at)}${r.reviewed_at ? ' · رُوجع ' + fdt(r.reviewed_at) : ''}</p><button class="btn p" data-entry="${esc(r.id)}" style="min-height:36px">قراءة الإجابات</button></div>`).join('') || '<p class="muted">لم يرسل أي تمرين بعد.</p>'}${rows.length ? `<button class="btn ghost" data-pdfall="${esc(u.id)}" style="min-height:36px">${ic('print')} تصدير ملفه PDF</button>` : ''}`;
    }
    return `<button class="btn ghost" data-back style="min-height:36px;margin-bottom:12px">← القائمة</button><div class="card"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><h2 style="margin:0">${esc(u.full_name || u.email)}</h2><span class="tag">${u.kind === 'client' ? 'مراجع' : 'متصفّح'}</span></div>
      <dl class="small" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:12px 0 0"><div><dt class="muted">البريد</dt><dd dir="ltr" style="margin:0">${esc(u.email)}</dd></div><div><dt class="muted">الهاتف</dt><dd dir="ltr" style="margin:0">${esc(u.phone || '—')}</dd></div><div><dt class="muted">الفئة العمرية</dt><dd style="margin:0">${AGE[u.age_group] || '—'}</dd></div><div><dt class="muted">التسجيل</dt><dd style="margin:0">${fdt(u.created_at)}</dd></div><div><dt class="muted">آخر نشاط</dt><dd style="margin:0">${ago(u.last_seen_at || u.last_activity)}</dd></div><div><dt class="muted">التمارين</dt><dd style="margin:0">${+u.drafts} مسودة · ${+u.submitted} مرسلة · ${+u.reviewed} مُراجَعة</dd></div></dl>
      <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn ghost" data-kind="${u.kind === 'client' ? 'browser' : 'client'}" data-uid="${esc(u.id)}" style="min-height:36px">نقل إلى ${u.kind === 'client' ? 'المتصفحين' : 'المراجعين'}</button></div></div>
      <div class="row" role="tablist" style="gap:6px;flex-wrap:wrap;margin:16px 0">${docsOf(u)}</div><div class="row" role="tablist" style="gap:6px;flex-wrap:wrap;margin:16px 0">${DT.map(t => `<button class="btn ${dtab === t[0] ? 'p' : 'ghost'}" data-dtab="${t[0]}" style="min-height:38px">${t[1]}</button>`).join('')}</div>${body}`;
  }
  async function openEntry(id) {
    const r = await C.entry(id); if (!r) return toast('غير متاح (ربما حُذف)');
    const ex = X.byKey(r.exercise_key);
    const m = modal(`<h2 style="margin-top:0">${esc(r.title)}</h2><p class="small muted">${esc(nameOf(r.user_id))} · أُرسل ${fdt(r.submitted_at)} · <b>${ST[r.status]}</b></p>
      <div style="max-height:52vh;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:12px">${T.exAnswerHtml(ex, r.data || {})}</div>
      <label class="f">ملاحظتك للمسترشد (يراها في «أعمالي»)<textarea class="in" rows="3" id="thnote" maxlength="4000">${esc(r.therapist_note || '')}</textarea></label>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">${r.status === 'submitted' ? '<button class="btn p" id="threv">تمّت المراجعة ✓</button>' : '<button class="btn p" id="thsave">حفظ الملاحظة</button>'}<button class="btn ghost" id="thpdf">${ic('print')} PDF</button><button class="btn ghost" data-x>إغلاق</button></div>`, true);
    const done = async fn => { try { await fn(); closeModal(); toast('حُفظ ✓'); cacheInbox = null; draw(); } catch (x) { toast(x.message); } };
    if ($('#threv', m)) $('#threv', m).onclick = () => done(() => C.review(r.id, $('#thnote', m).value.trim()));
    if ($('#thsave', m)) $('#thsave', m).onclick = () => done(() => C.note(r.id, $('#thnote', m).value.trim()));
    $('#thpdf', m).onclick = () => T.exExportPdf([Object.assign({ ex }, r)], r.title + ' — ' + nameOf(r.user_id));
  }
  function wire(el) {
    const markOne = id => { if (!id) return; const n = notif.find(x => String(x.id) === String(id)); if (n && !n.read_at) { n.read_at = new Date().toISOString(); unread = Math.max(0, unread - 1); bell(); C.markRead([n.id]).catch(() => {}); } };
    $$('[data-entry]', el).forEach(b => b.onclick = async () => { markOne(b.dataset.nid); if (!cacheUsers) cacheUsers = await C.users().catch(() => []); openEntry(b.dataset.entry); });
    $$('[data-user]', el).forEach(b => b.onclick = async () => { markOne(b.dataset.nid); if (!cacheUsers) cacheUsers = await C.users(); const u = cacheUsers.find(x => x.id === b.dataset.user); tab = u && u.kind === 'client' ? 'clients' : 'browsers'; sel = b.dataset.user; dtab = 'sum'; draw(); });
    $$('[data-days]', el).forEach(b => b.onclick = () => { days = +b.dataset.days; draw(); });
    $$('[data-ap]', el).forEach(b => b.onclick = async () => { b.disabled = true; try { await window.TWB.decide(b.dataset.ap, b.dataset.aps); toast('تمّ التحديث ✓'); draw(); } catch (x) { toast(x.message); b.disabled = false; } });
    $$('[data-goto]', el).forEach(b => b.onclick = () => { markOne(b.dataset.nid); if (b.dataset.goto === 'appts') { tab = 'appts'; draw(); } else location.hash = '#groups-admin'; });
    const back = $('[data-back]', el); if (back) back.onclick = () => { sel = null; draw(); };
    $$('[data-dtab]', el).forEach(b => b.onclick = () => { dtab = b.dataset.dtab; draw(); });
    const pf = $('#thplan', el);
    if (pf) pf.onsubmit = async e => { e.preventDefault(); const fd = new FormData(pf), b = $('button.p', pf); b.disabled = true;
      try { await C.savePlan(sel, { needs: fd.get('needs').trim() || null, goals: fd.get('goals').trim() || null, message: fd.get('message').trim() || null, recommended: fd.getAll('recommended'), avoid: fd.getAll('avoid') }); await C.savePrivate(sel, fd.get('private').trim() || null); toast('حُفظت الخطة ✓'); draw(); }
      catch (x) { toast(x.message); b.disabled = false; } };
    if ($('#thtrk', el) && T.wireTrackForms) T.wireTrackForms(el, t => C.saveTrack(t, sel), async () => { });
    const at = $('#thaddtrk', el); if (at) at.onclick = async () => { try { await C.saveTrack({ modality: $('#thnewmod', el).value, current_level: 0, target_level: 8 }, sel); draw(); } catch (x) { toast(x.message); } };
    const ma = $('#markall', el); if (ma) ma.onclick = async () => { await C.markRead('all'); notif.forEach(n => n.read_at = n.read_at || new Date().toISOString()); unread = 0; bell(); draw(); };
    $$('[data-kind]', el).forEach(b => b.onclick = async () => { try { await C.setKind(b.dataset.uid, b.dataset.kind); toast('تمّ النقل'); tab = b.dataset.kind === 'client' ? 'clients' : 'browsers'; draw(); } catch (x) { toast(x.message); } });
    $$('[data-pdfall]', el).forEach(b => b.onclick = async () => { const rows = await C.userEntries(b.dataset.pdfall); T.exExportPdf(rows.map(r => Object.assign({ ex: X.byKey(r.exercise_key) }, r)), 'ملف ' + nameOf(b.dataset.pdfall)); });
  }
})();
