/* Tabti Psy Wellness — حسابي + التمارين العلاجية القابلة للحفظ والإرسال إلى المعالج.
   Routes : #account  #exercises  #ex-<key>  #my-work
   Sauvegarde : copie locale instantanée (rien ne se perd au rafraîchissement / coupure),
   puis synchronisation serveur automatique (1,5 s) + bouton « حفظ ». */
(function () {
  'use strict';
  const T = window.TW, C = window.TWC, X = window.TW_EX;
  if (!T || !C || !X) return;
  const { $, $$, esc, ic, V, after, head, modal, closeModal, toast } = T;
  const ST = { draft: ['مسودة', 'orange'], submitted: ['أُرسل للمعالج', 'blue'], reviewed: ['تمّت المراجعة', 'green'] };
  const tag = s => `<span class="tag" style="background:var(--${ST[s][1] === 'green' ? 'mint' : 'sky'},#eef);color:var(--${ST[s][1]})">${ST[s][0]}</span>`;
  const fdt = iso => iso ? new Date(iso).toLocaleString('ar-DZ', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
  let me = null;
  const st = { open: null };             // entrée ouverte depuis «أعمالي»
  T.cloudMe = () => me;

  /* ───────── session ───────── */
  async function refreshMe() { try { me = await C.me(); } catch (e) { me = null; } if (me) C.touchSeen(); paintChip(); if (T.therapistBell) T.therapistBell(); return me; }
  function paintChip() { }   // le bouton d'en-tête (portal.js) se met à jour à chaque navigation
  const modeNote = () => C.mode === 'local' ? `<p class="small" style="background:#fff7e6;border:1px solid #f3d9a4;border-radius:12px;padding:10px 12px;margin:0 0 14px">${C.offline ? '<b>معاينة دون اتصال بالخادم</b>: ' : '<b>وضع المعاينة</b>: '}الحسابات والتمارين محفوظة على هذا الجهاز فقط إلى أن تُربط المنصة بقاعدة البيانات على النطاق الرسمي.</p>` : '';

  /* ───────── #account ───────── */
  V.account = () => head('حسابي', 'حسابي', 'حساب واحد لحفظ تمارينك ومتابعتها وإرسالها إلى الأخصائي تابتي وليد.') + `<section class="band"><div class="wrap" style="max-width:640px" id="accbox"><p class="muted">…</p></div></section>`;
  after.account = async () => { await C.ready; await refreshMe(); drawAccount(); };
  function drawAccount(mode, msg) {
    const box = $('#accbox'); if (!box) return;
    if (me) {
      box.innerHTML = modeNote() + `<div class="card"><h2 style="margin-top:0">${esc(me.full_name || me.email)}</h2>
        <p class="muted small" dir="ltr" style="text-align:right">${esc(me.email)}</p>
        <p>${me.role === 'therapist' ? '<span class="tag">حساب المعالج</span>' : me.kind === 'client' ? '<span class="tag">مراجع مسجّل</span>' : '<span class="tag">متصفّح مسجّل</span>'}</p>
        <div class="row" style="gap:10px;flex-wrap:wrap;margin-top:14px">${me.role === 'therapist' ? `<a class="btn o" href="#admin">${ic('layers')} لوحة التحكم</a><a class="btn p" href="#therapist">${ic('pulse')} لوحة المعالج</a>` : ''}<a class="btn p" href="#my-work">${ic('doc')} أعمالي</a><a class="btn ghost" href="#exercises">${ic('leaf')} التمارين</a><a class="btn ghost" href="#my-plan">${ic('compass')} خطتي العلاجية</a><a class="btn ghost" href="#me">${ic('heart')} مساحتي العلاجية</a><button class="btn ghost" id="acout">خروج</button></div></div>`;
      if (C.mode === 'live') { box.insertAdjacentHTML('beforeend', '<div class="card" style="margin-top:14px"><b>حذف حسابي</b><p class="small muted" style="margin:4px 0 10px">يُحذف حسابك ومعلوماتك وقائمة أوراقك من قاعدة البيانات نهائياً.</p><button class="btn ghost sm" type="button" id="acdel">حذف الحساب</button></div>');
        let sure = false; $('#acdel').onclick = async e => { const b = e.target; if (!sure) { sure = true; b.textContent = 'اضغط مرة ثانية للتأكيد النهائي'; return; } b.disabled = true; try { await C.deleteAccount(); me = null; toast('حُذف حسابك'); drawAccount(); } catch (x) { toast(x.message); b.disabled = false; } }; }
      $('#acout').onclick = async () => { await C.signOut(); me = null; paintChip(); drawAccount(); };
      return;
    }
    mode = mode || 'in';
    box.innerHTML = modeNote() + `<div class="card"><div class="row" role="tablist" style="gap:8px;margin-bottom:6px"><button class="btn ${mode === 'in' ? 'p' : 'ghost'}" data-am="in">تسجيل الدخول</button><button class="btn ${mode === 'up' ? 'p' : 'ghost'}" data-am="up">إنشاء حساب</button></div>
      <form id="accf" novalidate>
      ${mode === 'up' ? `<label class="f">الاسم الكامل<input class="in" name="full_name" required maxlength="120" autocomplete="name"></label>
        <fieldset style="border:0;padding:0;margin:12px 0 0"><legend class="f" style="margin:0 0 6px">أنا…</legend>
        <label class="chk" style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="radio" name="kind" value="client" checked> <span><b>مراجع</b> — أتابع (أو سأتابع) جلسات مع الأخصائي تابتي وليد</span></label>
        <label class="chk" style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="radio" name="kind" value="browser"> <span><b>متصفّح</b> — أستعمل المنصة للتعلّم والتمارين الذاتية</span></label></fieldset>
        <label class="f">الفئة العمرية<select class="in" name="age_group"><option value="adult">بالغ (18+)</option><option value="teen">مراهق (15–17، بموافقة الوليّ)</option><option value="senior">كبير السن (65+)</option></select></label>
        <label class="f">الهاتف (اختياري)<input class="in" name="phone" type="tel" dir="ltr" maxlength="30" autocomplete="tel"></label>` : ''}
      <label class="f">البريد الإلكتروني<input class="in" name="email" type="email" dir="ltr" required autocomplete="username"></label>
      ${mode !== 'reset' ? `<label class="f">كلمة المرور${mode === 'up' ? ' (8 أحرف على الأقل)' : ''}<input class="in" name="pw" type="password" dir="ltr" required minlength="${mode === 'up' ? 8 : 1}" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}"></label>` : ''}
      ${mode === 'up' ? `<label class="chk" style="display:flex;gap:8px;align-items:flex-start;margin:14px 0 0;font-size:14px"><input type="checkbox" name="consent" required> <span>أوافق على حفظ معلومات حسابي (الاسم، البريد، الهاتف إن كتبته، الفئة العمرية) وقائمة الأوراق التي أطبعها أو أحمّلها، ويطّلع عليها الأخصائي تابتي وليد لتنظيم الخدمة وتحسينها. إجاباتي في التمارين تبقى على جهازي. يمكنني حذف حسابي نهائياً في أي وقت. (<a href="#consent">الموافقة المستنيرة</a>)</span></label>` : ''}
      <p class="small" role="alert" id="accerr" style="color:#b42318;min-height:1.2em;margin:10px 0 0">${esc(msg || '')}</p>
      <button class="btn p" style="width:100%;margin-top:6px">${mode === 'up' ? 'إنشاء الحساب' : mode === 'reset' ? 'إرسال رابط إعادة التعيين' : 'دخول'}</button></form>
      ${mode === 'in' ? '<p class="small" style="margin:12px 0 0"><button class="btn ghost" data-am="reset" style="min-height:36px">نسيت كلمة المرور</button></p>' : ''}</div>`;
    $$('[data-am]', box).forEach(b => b.onclick = () => drawAccount(b.dataset.am));
    $('#accf').onsubmit = async e => {
      e.preventDefault(); const f = e.target, o = Object.fromEntries(new FormData(f)), err = $('#accerr'), btn = $('button.p', f);
      err.textContent = ''; if (!f.reportValidity()) return; btn.disabled = true;
      try {
        if (mode === 'up') { const r = await C.signUp({ email: o.email.trim(), pw: o.pw, full_name: o.full_name.trim(), kind: o.kind, phone: o.phone, age_group: o.age_group, consent: !!o.consent }); if (r.needsConfirm) return drawAccount('in', 'تمّ إنشاء الحساب. افتح الرابط المرسل إلى بريدك لتأكيده ثم سجّل الدخول.'); }
        else if (mode === 'reset') { await C.resetPassword(o.email.trim()); return drawAccount('in', 'إن كان الحساب موجوداً فقد أرسلنا رابط إعادة التعيين.'); }
        else await C.signIn(o.email.trim(), o.pw);
        await refreshMe(); flushAll();
        if (me && !T.store.get('profile')) { const n = new Date(); T.store.set('profile', { name: me.full_name, email: me.email, age: me.age_group === 'teen' ? 'teen' : 'adult', concern: 'grow', via: 'account', at: n.toISOString(), subscriptionTier: 'free_trial_month_1', trialStart: n.toISOString(), trialEnd: new Date(+n + 30 * 864e5).toISOString() }); }
        const back = sessionStorage.getItem('tw_after_login'); sessionStorage.removeItem('tw_after_login');
        if (back) location.hash = back; else if (me && me.role === 'therapist') location.hash = '#admin'; else drawAccount();
      } catch (x) { err.textContent = x.message; } finally { btn.disabled = false; }
    };
  }
  const needLogin = ret => { try { sessionStorage.setItem('tw_after_login', ret); } catch (e) { } return `<div class="card" style="text-align:center"><h3>سجّل الدخول لحفظ عملك وإرساله</h3><p class="muted">حسابك يحفظ مسوداتك تلقائياً ويتيح لك إرسالها إلى الأخصائي.</p><a class="btn p" href="#account">تسجيل الدخول / إنشاء حساب</a></div>`; };

  /* ───────── #exercises ───────── */
  V.exercises = () => head('التمارين العلاجية التفاعلية', 'التمارين', 'تمارين منظّمة خطوة بخطوة من العلاج بالقبول والالتزام، المعرفي السلوكي، المخططات والجدلي السلوكي. يُحفظ عملك تلقائياً، ويمكنك إرساله إلى الأخصائي ومتابعته وتصديره PDF.') +
    `<section class="band"><div class="wrap">${Object.entries(X.MODULES).map(([m, d]) => `<h2 style="margin:28px 0 12px">${esc(d.t)} <span class="muted small">${esc(d.s)}</span>${m === 'dbt' ? ' <a class="tag" href="#dbt">الدليل الكامل لـ DBT ←</a>' : m === 'cbt' ? ' <a class="tag" href="#cbt">صفحة CBT ←</a>' : m === 'schema' ? ' <a class="tag" href="#schema">صفحة المخططات ←</a>' : m === 'act' ? ' <a class="tag" href="#act">صفحة ACT ←</a>' : ''}</h2><div class="grid">${X.EX.filter(e => e.module === m).map(e => `<a class="card rv c-${d.c}" href="#ex-${e.key}">${T.icBox(d.i, d.c)}<h3>${esc(e.title)}</h3><p class="small muted">${e.steps.length} خطوات · ${e.min} دقيقة تقريباً</p></a>`).join('')}</div>`).join('')}
    <p class="small muted" style="margin-top:26px">هذه التمارين أدوات مساعدة ضمن مسار علاجي، ولا تُغني عن التقييم والمتابعة المتخصّصة. في حالة أزمة أو خطر، اتصل بأقرب أخصائي نفسي حولك.</p></div></section>`;

  /* ───────── éditeur #ex-<key> ───────── */
  let ed = null;   // { ex, entry, data, dirty, timer, saving, ro }
  const mirrorKey = (uid, key) => 'tw_exd:' + uid + ':' + key;
  const readMirror = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const writeMirror = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch (e) { } };

  X.EX.forEach(ex => {
    V['ex-' + ex.key] = () => head(esc(ex.title), `<a href="#exercises">التمارين</a> / ${esc(X.MODULES[ex.module].s)}`, '') + `<section class="band"><div class="wrap" style="max-width:860px" id="exbox"><p class="muted">…</p></div></section>`;
    after['ex-' + ex.key] = () => openEditor(ex);
  });

  async function openEditor(ex) {
    await C.ready; await refreshMe();
    const box = $('#exbox'); if (!box) return;
    const intro = `<div class="card" style="margin-bottom:16px"><h3 style="margin-top:0">${ic('bulb')} المنهجية</h3><p style="margin:0">${esc(ex.method)}</p></div>`;
    if (!me) { box.innerHTML = modeNote() + intro + needLogin('#ex-' + ex.key) + stepsPreview(ex); return; }
    let entry = null;
    if (st.open && st.open.exercise_key === ex.key) { entry = st.open; st.open = null; }
    const mine = (await C.entries().catch(() => [])).filter(e => e.exercise_key === ex.key);
    const drafts = mine.filter(e => e.status === 'draft');
    const pending = readMirror(mirrorKey(me.id, 'new-' + ex.key));
    if (!entry && pending && pending.data && Object.keys(pending.data).length) entry = { id: null, status: 'draft', data: pending.data, title: ex.title, exercise_key: ex.key };
    if (!entry && drafts.length === 1) entry = drafts[0];
    if (!entry && drafts.length > 1) {
      box.innerHTML = modeNote() + intro + `<div class="card"><h3 style="margin-top:0">لديك مسودات محفوظة لهذا التمرين</h3>${drafts.map(d => `<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding:10px 0"><span>${fdt(d.updated_at)}</span><button class="btn ghost" data-resume="${esc(d.id)}">متابعة</button></div>`).join('')}<button class="btn p" id="exnew" style="margin-top:10px">بدء تمرين جديد</button></div>`;
      $$('[data-resume]', box).forEach(b => b.onclick = () => { renderEditor(ex, drafts.find(d => d.id === b.dataset.resume)); });
      $('#exnew').onclick = () => renderEditor(ex, null);
      return;
    }
    renderEditor(ex, entry);
  }
  const stepsPreview = ex => `<div class="card" style="margin-top:16px"><h3 style="margin-top:0">خطوات التمرين</h3><ol style="margin:0;padding-inline-start:20px">${ex.steps.map(s => `<li style="margin:6px 0"><b>${esc(s.h.replace(/^\d+\.\s*/, ''))}</b>${s.p ? ' — <span class="muted">' + esc(s.p) + '</span>' : ''}</li>`).join('')}</ol></div>`;

  function renderEditor(ex, entry) {
    const box = $('#exbox'); if (!box) return;
    const mk = entry && entry.id ? mirrorKey(me.id, entry.id) : mirrorKey(me.id, 'new-' + ex.key);
    const local = readMirror(mk);
    let data = Object.assign({}, entry ? entry.data : {});
    // la copie locale plus récente (coupure, fermeture d'onglet) gagne
    if (local && local.data && (!entry || !entry.updated_at || local.at > entry.updated_at) && (!entry || entry.status === 'draft')) data = local.data;
    const ro = !!entry && entry.status !== 'draft';
    ed = { ex, entry: entry && entry.id ? entry : null, data, mk, dirty: !!(local && (!entry || local.at > (entry.updated_at || ''))), timer: null, saving: false, ro };
    const fld = f => {
      const v = data[f.n], dis = ro ? 'disabled' : '';
      if (f.t === 'area') return `<label class="f">${esc(f.l)}<textarea class="in" rows="3" name="${f.n}" placeholder="${esc(f.ph)}" maxlength="4000" ${dis}>${esc(v || '')}</textarea></label>`;
      if (f.t === 'text') return `<label class="f">${esc(f.l)}<input class="in" name="${f.n}" value="${esc(v || '')}" placeholder="${esc(f.ph)}" maxlength="300" ${dis}></label>`;
      if (f.t === 'range') return `<label class="f">${esc(f.l)} <output style="color:var(--blue);font-weight:800" id="o-${f.n}">${v == null ? '—' : esc(v)}</output><input type="range" name="${f.n}" min="0" max="${f.max}" step="1" value="${v == null ? Math.round(f.max / 2) : esc(v)}" style="width:100%" data-touched="${v == null ? 0 : 1}" ${dis}></label>`;
      if (f.t === 'select') return `<label class="f">${esc(f.l)}<select class="in" name="${f.n}" ${dis}>${f.o.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
      if (f.t === 'checks') return `<fieldset style="border:0;padding:0;margin:12px 0 0"><legend class="f" style="margin:0 0 6px">${esc(f.l)}</legend><div class="row" style="flex-wrap:wrap;gap:6px">${f.o.map(o => `<label class="tag" style="cursor:pointer;min-height:36px"><input type="checkbox" name="${f.n}" value="${esc(o)}" ${(v || []).includes(o) ? 'checked' : ''} ${dis}> ${esc(o)}</label>`).join('')}</div></fieldset>`;
      if (f.t === 'timer') return `<div class="row" style="gap:10px;align-items:center;margin:12px 0 0"><button type="button" class="btn ghost" data-timer="${f.sec}" ${dis}>${ic('pulse')} ${esc(f.l)} (${f.sec >= 60 ? f.sec / 60 + ' د' : f.sec + ' ث'})</button><b class="tmr" aria-live="polite"></b></div>`;
      return '';
    };
    box.innerHTML = modeNote() + `<div class="card" style="margin-bottom:16px"><h3 style="margin-top:0">${ic('bulb')} المنهجية</h3><p style="margin:0">${esc(ex.method)}</p></div>
      <div class="exbar" role="region" aria-label="حالة الحفظ"><span>${entry ? tag(entry.status) : tag('draft')}</span><span id="exsave" class="small muted" aria-live="polite"></span>
        <span style="margin-inline-start:auto" class="row">${ro ? '' : `<button class="btn ghost" id="exs">${ic('doc')} حفظ</button><button class="btn p" id="exsub">${ic('chat')} إرسال إلى المعالج</button>`}<button class="btn ghost" id="expdf">${ic('print')} PDF</button></span></div>
      ${ro ? `<p class="small" style="background:var(--sky);border-radius:12px;padding:10px 12px">${entry.status === 'reviewed' ? 'راجع الأخصائي هذا التمرين.' : 'أُرسل هذا التمرين إلى الأخصائي ' + fdt(entry.submitted_at) + '، ونسختك محفوظة للقراءة.'}</p>` : ''}
      ${entry && entry.therapist_note ? `<div class="card" style="border-color:var(--green);margin-bottom:14px"><b>${ic('chat')} ملاحظة الأخصائي</b><p style="white-space:pre-line;margin:8px 0 0">${esc(entry.therapist_note)}</p></div>` : ''}
      <form id="exf" autocomplete="off">${ex.steps.map(s => `<div class="card exstep" style="margin-bottom:14px"><h3 style="margin-top:0">${esc(s.h)}</h3>${s.p ? `<p class="muted" style="margin:0 0 6px">${esc(s.p)}</p>` : ''}${s.f.map(fld).join('')}</div>`).join('')}</form>
      ${ro ? `<a class="btn ghost" href="#my-work">← أعمالي</a> <button class="btn p" id="exagain">بدء نسخة جديدة من التمرين</button>` : ''}
      <details class="card" style="margin-top:16px"><summary><b>المراجع العلمية</b></summary><ul class="small">${ex.refs.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>
      <p class="small muted">في حالة أزمة أو خطر، اتصل بأقرب أخصائي نفسي حولك.</p>`;
    const form = $('#exf');
    const collect = () => {
      const o = {};
      ex.steps.forEach(s => s.f.forEach(f => {
        if (f.t === 'timer') return;
        if (f.t === 'checks') o[f.n] = $$(`[name="${f.n}"]:checked`, form).map(c => c.value);
        else if (f.t === 'range') { const r = form.elements[f.n]; if (r.dataset.touched === '1') o[f.n] = +r.value; }
        else { const v = form.elements[f.n].value; if (v) o[f.n] = v; }
      }));
      return o;
    };
    if (!ro) {
      form.addEventListener('input', e => {
        if (e.target.type === 'range') { e.target.dataset.touched = '1'; const out = $('#o-' + e.target.name); if (out) out.textContent = e.target.value; }
        ed.data = collect(); ed.dirty = true;
        writeMirror(ed.mk, { at: new Date().toISOString(), data: ed.data });  // instantané : jamais perdu
        status('تغييرات غير محفوظة على الخادم…');
        clearTimeout(ed.timer); ed.timer = setTimeout(() => save(false), 1500);
      });
      $('#exs').onclick = () => save(true);
      $('#exsub').onclick = submit;
    } else if ($('#exagain')) $('#exagain').onclick = () => renderEditor(ex, null);
    $('#expdf').onclick = () => exportPdf([{ ex, title: ex.title, data: ed.data, status: entry ? entry.status : 'draft', updated_at: entry && entry.updated_at, submitted_at: entry && entry.submitted_at, therapist_note: entry && entry.therapist_note }], ex.title);
    $$('[data-timer]', box).forEach(b => b.onclick = () => runTimer(b, +b.dataset.timer));
    status(ed.dirty ? 'لديك تغييرات محفوظة على هذا الجهاز، جارٍ مزامنتها…' : entry && entry.updated_at ? 'محفوظ ✓ ' + fdt(entry.updated_at) : 'يُحفظ عملك تلقائياً أثناء الكتابة');
    if (ed.dirty && !ro) save(false);
  }
  function status(t) { const s = $('#exsave'); if (s) s.textContent = t; }
  function runTimer(b, sec) {
    const out = b.parentNode.querySelector('.tmr'); let left = sec; b.disabled = true; out.textContent = left + ' ث';
    const iv = setInterval(() => { left--; out.textContent = left > 0 ? left + ' ث' : 'انتهى ✓'; if (left <= 0) { clearInterval(iv); b.disabled = false; try { navigator.vibrate && navigator.vibrate(200); } catch (e) { } } }, 1000);
  }

  async function save(manual) {
    if (!ed || ed.ro || ed.saving) return;
    if (!ed.dirty && !manual) return;
    ed.saving = true; clearTimeout(ed.timer); status('جارٍ الحفظ…');
    try {
      const data = ed.data, title = ed.ex.title;
      if (!ed.entry) {
        ed.entry = await C.insert({ exercise_key: ed.ex.key, module: ed.ex.module, title, data, status: 'draft' });
        writeMirror(ed.mk, null); ed.mk = mirrorKey(me.id, ed.entry.id);
      } else ed.entry = await C.update(ed.entry.id, { data, title });
      if (ed.data === data) { ed.dirty = false; writeMirror(ed.mk, null); }
      status('محفوظ ✓ ' + fdt(ed.entry.updated_at)); if (manual) toast('تمّ الحفظ ✓');
    } catch (e) {
      status(navigator.onLine ? 'تعذّر الحفظ على الخادم — عملك محفوظ على هذا الجهاز وسنعيد المحاولة' : 'غير متصل — عملك محفوظ على هذا الجهاز وسيُزامَن عند عودة الاتصال');
      if (manual) toast('محفوظ على هذا الجهاز، سنعيد المحاولة');
    } finally { ed.saving = false; if (ed.dirty) { clearTimeout(ed.timer); ed.timer = setTimeout(() => save(false), 8000); } }
  }
  function submit() {
    const filled = Object.keys(ed.data).length;
    const m = modal(`<h2>إرسال التمرين إلى الأخصائي</h2><p>سيطّلع الأخصائي تابتي وليد على إجاباتك في «${esc(ed.ex.title)}». بعد الإرسال لا يمكن تعديل هذه النسخة، وتبقى نسخة للقراءة في «أعمالي».</p>${filled < 3 ? '<p class="small" style="color:#b54708">ملاحظة: ملأت عدداً قليلاً من الحقول.</p>' : ''}<div class="row" style="gap:10px"><button class="btn p" id="okSend">إرسال</button><button class="btn ghost" data-x>إلغاء</button></div>`);
    $('#okSend', m).onclick = async () => {
      $('#okSend', m).disabled = true;
      try {
        await save(true); if (!ed.entry) throw new Error('تعذّر الحفظ، حاول مجدداً');
        ed.entry = await C.update(ed.entry.id, { status: 'submitted' });
        closeModal(); toast('تمّ الإرسال إلى الأخصائي ✓'); renderEditor(ed.ex, ed.entry);
      } catch (x) { closeModal(); toast(navigator.onLine ? x.message : 'لا يوجد اتصال: عملك محفوظ، أعد الإرسال عند عودة الاتصال'); }
    };
  }
  /* rien ne se perd : flush à la fermeture, au retour du réseau */
  const flush = () => { if (ed && ed.dirty && !ed.ro) save(false); };
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  addEventListener('pagehide', flush);
  addEventListener('online', () => { flush(); flushAll(); });
  addEventListener('hashchange', () => { flush(); });
  async function flushAll() {   // copies locales orphelines d'un autre exercice
    if (!me) return;
    for (const k of Object.keys(localStorage).filter(k => k.startsWith('tw_exd:' + me.id + ':'))) {
      if (ed && k === ed.mk) continue;
      const v = readMirror(k), id = k.split(':')[2]; if (!v || !v.data) continue;
      try {
        if (id.startsWith('new-')) { const ex = X.byKey(id.slice(4)); if (ex) { await C.insert({ exercise_key: ex.key, module: ex.module, title: ex.title, data: v.data, status: 'draft' }); writeMirror(k, null); } }
        else { await C.update(id, { data: v.data }); writeMirror(k, null); }
      } catch (e) { /* on réessaiera */ }
    }
  }

  /* ───────── #my-work ───────── */
  V['my-work'] = () => head('أعمالي', 'أعمالي', 'كل تمارينك: المسودات، ما أرسلته إلى الأخصائي، وما تمّت مراجعته. تبقى محفوظة حتى تحذفها أنت.') + `<section class="band"><div class="wrap" id="mwbox"><p class="muted">…</p></div></section>`;
  after['my-work'] = async () => {
    await C.ready; await refreshMe(); const box = $('#mwbox'); if (!box) return;
    if (!me) { box.innerHTML = modeNote() + needLogin('#my-work'); return; }
    let rows = []; try { rows = await C.entries(); } catch (e) { box.innerHTML = `<p style="color:#b42318">${esc(e.message)}</p>`; return; }
    const pend = Object.keys(localStorage).filter(k => k.startsWith('tw_exd:' + me.id + ':')).length;
    box.innerHTML = modeNote() + `<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px"><div class="row" style="gap:8px;flex-wrap:wrap">${['draft', 'submitted', 'reviewed'].map(s => `<span class="tag">${ST[s][0]}: ${rows.filter(r => r.status === s).length}</span>`).join('')}</div><div class="row" style="gap:8px">${me.role === 'therapist' ? '<a class="btn p" href="#therapist">لوحة المعالج</a>' : ''}<a class="btn ghost" href="#my-plan">خطتي العلاجية</a><a class="btn ghost" href="#exercises">+ تمرين جديد</a><button class="btn ghost" id="mwpdf" ${rows.length ? '' : 'disabled'}>${ic('print')} تصدير الكل PDF</button></div></div>
      ${pend ? `<p class="small" style="background:#fff7e6;border-radius:12px;padding:10px">${pend} عمل محفوظ على هذا الجهاز ينتظر المزامنة. <button class="btn ghost" id="mwsync" style="min-height:34px">مزامنة الآن</button></p>` : ''}
      ${rows.length ? `<div class="grid">${rows.map(r => { const ex = X.byKey(r.exercise_key) || { title: r.title, module: r.module }; return `<div class="card"><div class="row" style="justify-content:space-between;gap:8px">${tag(r.status)}<span class="small muted">${esc((X.MODULES[r.module] || {}).s || '')}</span></div><h3>${esc(r.title || ex.title)}</h3><p class="small muted">آخر تعديل: ${fdt(r.updated_at)}${r.submitted_at ? '<br>أُرسل: ' + fdt(r.submitted_at) : ''}${r.reviewed_at ? '<br>رُوجع: ' + fdt(r.reviewed_at) : ''}</p>${r.therapist_note ? `<p class="small" style="border-inline-start:3px solid var(--green);padding-inline-start:8px">${esc(r.therapist_note).slice(0, 160)}</p>` : ''}<div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ${r.status === 'draft' ? 'p' : 'ghost'}" data-open="${esc(r.id)}">${r.status === 'draft' ? 'متابعة' : 'عرض'}</button><button class="btn ghost" data-pdf="${esc(r.id)}">PDF</button><button class="btn ghost" data-del="${esc(r.id)}" aria-label="حذف">حذف</button></div></div>`; }).join('')}</div>` : `<div class="card" style="text-align:center"><p>لا توجد أعمال بعد.</p><a class="btn p" href="#exercises">ابدأ تمريناً</a></div>`}`;
    const find = id => rows.find(r => r.id === id);
    $$('[data-open]', box).forEach(b => b.onclick = () => { const r = find(b.dataset.open); st.open = r; location.hash = '#ex-' + r.exercise_key; });
    $$('[data-pdf]', box).forEach(b => b.onclick = () => { const r = find(b.dataset.pdf); exportPdf([Object.assign({ ex: X.byKey(r.exercise_key) }, r)], r.title); });
    $$('[data-del]', box).forEach(b => b.onclick = () => {
      const r = find(b.dataset.del);
      const m = modal(`<h2>حذف «${esc(r.title)}»؟</h2><p>${r.status === 'draft' ? 'ستُحذف هذه المسودة نهائياً.' : 'سيُحذف هذا العمل نهائياً من حسابك ومن ملفك لدى الأخصائي. يمكنك تصديره PDF قبل الحذف.'}</p><div class="row" style="gap:10px"><button class="btn p" id="okDel" style="background:#b42318;border-color:#b42318">حذف نهائي</button><button class="btn ghost" data-x>إلغاء</button></div>`);
      $('#okDel', m).onclick = async () => { try { await C.remove(r.id); writeMirror(mirrorKey(me.id, r.id), null); closeModal(); toast('حُذف'); after['my-work'](); } catch (x) { toast(x.message); } };
    });
    if ($('#mwpdf')) $('#mwpdf').onclick = () => exportPdf(rows.map(r => Object.assign({ ex: X.byKey(r.exercise_key) }, r)), 'أعمالي — ' + (me.full_name || me.email));
    if ($('#mwsync')) $('#mwsync').onclick = async () => { await flushAll(); after['my-work'](); };
  };

  /* ───────── PDF (impression A4) ───────── */
  function answerHtml(ex, data) {
    if (!ex) return `<pre style="white-space:pre-wrap">${esc(JSON.stringify(data, null, 2))}</pre>`;
    return ex.steps.map(s => `<h3 style="margin:14px 0 4px;font-size:15px">${esc(s.h)}</h3>${s.f.filter(f => f.t !== 'timer').map(f => { const v = data[f.n]; const txt = Array.isArray(v) ? v.join('، ') : v == null || v === '' ? '—' : f.t === 'range' ? v + ' / ' + f.max : v; return `<p style="margin:4px 0"><b>${esc(f.l)}:</b> <span style="white-space:pre-line">${esc(txt)}</span></p>`; }).join('')}`).join('');
  }
  T.exAnswerHtml = answerHtml;
  function exportPdf(list, title) {
    const body = list.map(r => `<section style="page-break-inside:avoid;margin-bottom:22px"><h2 style="font-size:18px;margin:0">${esc(r.title || (r.ex && r.ex.title) || '')}</h2><p style="font-size:12px;color:#555;margin:2px 0 8px">${ST[r.status || 'draft'][0]} · ${r.submitted_at ? 'أُرسل ' + fdt(r.submitted_at) : 'آخر تعديل ' + fdt(r.updated_at)}</p>${answerHtml(r.ex, r.data || {})}${r.therapist_note ? `<p style="border:1px solid #9c9;padding:8px;border-radius:8px"><b>ملاحظة الأخصائي:</b> ${esc(r.therapist_note)}</p>` : ''}</section>`).join('<hr>');
    T.printDoc(title, (T.sheetHead ? T.sheetHead(title, []) : '') + body + '<p style="font-size:11px;color:#666">وثيقة شخصية سرّية — Tabti Psy Wellness</p>', 'tabti-' + new Date().toISOString().slice(0, 10));
  }
  T.exExportPdf = exportPdf;

  /* remplace les anciens gestionnaires inline (compatibles avec une CSP stricte) */
  document.addEventListener('click', e => { if (e.target.closest('[data-open-intake]') && T.openIntake) T.openIntake(true); });
  document.addEventListener('input', e => { if (e.target.matches('[data-live-out]') && e.target.nextElementSibling) e.target.nextElementSibling.textContent = e.target.value; });

  /* démarrage */
  C.ready.then(refreshMe).then(() => { if (me) flushAll(); });
  C.onAuth(ev => {
    if (ev === 'PASSWORD_RECOVERY') {
      const m = modal(`<h2>كلمة مرور جديدة</h2><form id="npf"><label class="f">كلمة المرور الجديدة (8 أحرف على الأقل)<input class="in" type="password" name="pw" minlength="8" required dir="ltr" autocomplete="new-password"></label><button class="btn p" style="margin-top:12px">حفظ</button></form>`);
      $('#npf', m).onsubmit = async e => { e.preventDefault(); try { await C.updatePassword(e.target.pw.value); closeModal(); toast('تمّ تغيير كلمة المرور ✓'); } catch (x) { toast(x.message); } };
    }
    if (ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') refreshMe();
  });
})();
