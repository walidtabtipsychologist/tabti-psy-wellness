/* Tabti Psy Wellness — «خطتي العلاجية» (#my-plan) : ملفي، الخطة الاستراتيجية (المستوى الحالي → المستوى المستهدف)
   لكل مسار علاجي، وتوصيات الأخصائي (ما يناسبني / ما لا يناسبني حالياً). + شارات التوصية في صفحة التمارين. */
(function () {
  'use strict';
  const T = window.TW, C = window.TWC, X = window.TW_EX;
  if (!T || !C || !X) return;
  const { $, $$, esc, ic, V, after, head, toast } = T;
  const fdt = iso => iso ? new Date(iso).toLocaleString('ar-DZ', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

  /* champs du dossier (rempli par le client, lu par le thérapeute) */
  const INTAKE = [
    ['concerns', 'ما الذي يُتعبني حالياً؟ (الصعوبات الأساسية)', 'area'],
    ['change', 'ما الذي أريد أن يتغيّر في حياتي؟', 'area'],
    ['since', 'منذ متى؟ وكيف بدأت؟', 'area'],
    ['strengths', 'نقاط قوّتي ومواردي (أشخاص، هوايات، قيم)', 'area'],
    ['helped', 'ما الذي ساعدني من قبل؟', 'area'],
    ['notsuit', 'ما الذي لا يناسبني أو يزعجني في العلاج؟', 'area'],
    ['format', 'الصيغة المفضّلة للجلسات', 'select', ['', 'أونلاين', 'حضوري', 'لا يهمّ']],
    ['availability', 'أوقات توفّري', 'text']
  ];
  T.PLAN_INTAKE = INTAKE;
  const bar = (cur, tgt) => `<div class="pbar" role="img" aria-label="المستوى ${cur} من 10، الهدف ${tgt}"><i style="width:${cur * 10}%"></i><b style="inset-inline-start:calc(${tgt * 10}% - 2px)" title="الهدف"></b></div>`;
  T.planBar = bar;
  const level = n => `${n}/10 — ${esc(X.LEVELS[n] || '')}`;
  T.planLevel = level;

  /* carte d'un parcours (réutilisée par le tableau du thérapeute) */
  T.trackForm = (t, opt) => {
    const m = t.modality, o = opt || {};
    return `<form class="card trk" data-mod="${esc(m)}" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><h3 style="margin:0">${esc(X.MODALITIES[m] || m)}</h3>${t.updated_at ? `<span class="small muted">آخر تحديث ${fdt(t.updated_at)}</span>` : ''}</div>
      ${bar(t.current_level ?? 0, t.target_level ?? 8)}
      <label class="f">المستوى الذي وصلت إليه: <output>${level(t.current_level ?? 0)}</output><input type="range" name="current_level" min="0" max="10" value="${t.current_level ?? 0}" style="width:100%"></label>
      <label class="f">المستوى المستهدف: <output>${level(t.target_level ?? 8)}</output><input type="range" name="target_level" min="0" max="10" value="${t.target_level ?? 8}" style="width:100%"></label>
      <label class="f">أهدافي في هذا المسار<textarea class="in" name="goals" rows="2" maxlength="3000">${esc(t.goals || '')}</textarea></label>
      <label class="f">المراحل (ما أنجزته وما بقي)<textarea class="in" name="milestones" rows="2" maxlength="3000" placeholder="✓ فهمت مثلث الأفكار والمشاعر والسلوك&#10;☐ سجلّ أفكار 3 مرات في الأسبوع">${esc(t.milestones || '')}</textarea></label>
      <label class="f">الخطوة التالية<input class="in" name="next_step" maxlength="1000" value="${esc(t.next_step || '')}"></label>
      <div class="row" style="gap:8px;margin-top:10px"><button class="btn p">${ic('doc')} حفظ</button>${t.id && !o.noDelete ? `<button type="button" class="btn ghost" data-deltrack="${esc(t.id)}">حذف المسار</button>` : ''}</div></form>`;
  };
  T.wireTrackForms = (root, save, onDel) => {
    $$('form.trk', root).forEach(f => {
      f.addEventListener('input', e => { if (e.target.type === 'range') { e.target.previousElementSibling.textContent = level(+e.target.value); const b = $('.pbar', f); b.outerHTML = bar(+f.current_level.value, +f.target_level.value); } });
      f.onsubmit = async e => { e.preventDefault(); const b = $('button.p', f); b.disabled = true; try { await save({ modality: f.dataset.mod, current_level: +f.current_level.value, target_level: +f.target_level.value, goals: f.goals.value.trim() || null, milestones: f.milestones.value.trim() || null, next_step: f.next_step.value.trim() || null }); toast('حُفظ ✓'); } catch (x) { toast(x.message); } finally { b.disabled = false; } };
    });
    $$('[data-deltrack]', root).forEach(b => b.onclick = async () => { if (b.dataset.ok) { await onDel(b.dataset.deltrack); } else { b.dataset.ok = 1; b.textContent = 'اضغط مرة أخرى للتأكيد'; } });
  };
  T.planItems = (ids, cls) => (ids || []).map(id => X.item(id)).filter(Boolean).map(c => `<a class="card ${cls}" href="${c.href}" style="padding:12px 14px;display:flex;gap:10px;align-items:center;text-decoration:none"><span>${esc(c.label)}</span><span class="small muted" style="margin-inline-start:auto">${esc(c.kind)}</span></a>`).join('');

  /* ───────── #my-plan ───────── */
  V['my-plan'] = () => head('خطتي العلاجية', 'خطتي العلاجية', 'ملفك، مستواك الحالي والمستوى الذي تريد بلوغه في كل مسار علاجي، وتوصيات الأخصائي الخاصة بك.') + `<section class="band"><div class="wrap" style="max-width:900px" id="mpbox"><p class="muted">…</p></div></section>`;
  after['my-plan'] = async () => {
    await C.ready; const me = await C.me(); const box = $('#mpbox'); if (!box) return;
    if (!me) { try { sessionStorage.setItem('tw_after_login', '#my-plan'); } catch (e) { } box.innerHTML = `<div class="card" style="text-align:center"><h3>سجّل الدخول لبناء خطتك</h3><a class="btn p" href="#account">تسجيل الدخول / إنشاء حساب</a></div>`; return; }
    if (me.role === 'therapist') { box.innerHTML = '<div class="card"><p>أنت مسجّل كمعالج. خطط المراجعين في <a href="#therapist">لوحة المعالج</a>.</p></div>'; return; }
    const [plan, tracks, intake] = await Promise.all([C.plan().catch(() => null), C.tracks().catch(() => []), C.intake().catch(() => null)]);
    const info = (intake && intake.info) || {};
    const used = tracks.map(t => t.modality), free = Object.keys(X.MODALITIES).filter(m => !used.includes(m));
    box.innerHTML = (C.mode === 'local' ? '<p class="small" style="background:#fff7e6;border-radius:12px;padding:10px 12px">وضع المعاينة: محفوظ على هذا الجهاز فقط.</p>' : '') +
      `<h2>${ic('chat')} توصيات الأخصائي</h2>` + (plan && (plan.message || plan.needs || (plan.recommended || []).length || (plan.avoid || []).length) ? `<div class="card" style="border-color:var(--green)">
        ${plan.message ? `<p style="white-space:pre-line;margin-top:0"><b>رسالة الأخصائي:</b> ${esc(plan.message)}</p>` : ''}
        ${plan.needs ? `<p style="white-space:pre-line"><b>احتياجاتك كما نراها:</b> ${esc(plan.needs)}</p>` : ''}
        ${plan.goals ? `<p style="white-space:pre-line"><b>أهداف العلاج:</b> ${esc(plan.goals)}</p>` : ''}
        ${(plan.recommended || []).length ? `<h3 style="color:var(--green)">✓ مناسب لك الآن</h3><div class="grid" style="gap:8px">${T.planItems(plan.recommended, 'c-green')}</div>` : ''}
        ${(plan.avoid || []).length ? `<h3 style="color:#b54708;margin-top:16px">⏸ غير مناسب لك حالياً</h3><p class="small muted">ليس ممنوعاً، لكن الأخصائي يفضّل تأجيله في مرحلتك الحالية.</p><div class="grid" style="gap:8px">${T.planItems(plan.avoid, 'c-orange')}</div>` : ''}
        <p class="small muted" style="margin-bottom:0">آخر تحديث ${fdt(plan.updated_at)}</p></div>` : '<div class="card"><p class="muted" style="margin:0">لم يضع الأخصائي توصيات بعد. املأ ملفك أدناه ليتمكّن من إعداد خطة تناسبك.</p></div>') +
      `<h2 style="margin-top:30px">${ic('compass')} خطتي الاستراتيجية</h2><p class="muted">لكل مسار: أين وصلت، وإلى أين تريد الوصول. السلّم من 0 (لم أبدأ) إلى 10 (استقلالية ووقاية من الانتكاس).</p>
      <div id="trks">${tracks.map(t => T.trackForm(t)).join('')}</div>
      ${free.length ? `<div class="card row" style="gap:8px;flex-wrap:wrap;align-items:end"><label class="f" style="flex:1;margin:0">إضافة مسار<select class="in" id="newmod">${free.map(m => `<option value="${m}">${esc(X.MODALITIES[m])}</option>`).join('')}</select></label><button class="btn p" id="addtrk">+ إضافة</button></div>` : ''}
      <h2 style="margin-top:30px">${ic('user')} ملفي</h2><p class="muted">يطّلع عليه الأخصائي فقط، ليفهم احتياجاتك ويضع ما يناسبك.</p>
      <form class="card" id="intf">${INTAKE.map(([k, l, t, o]) => t === 'area' ? `<label class="f">${esc(l)}<textarea class="in" name="${k}" rows="3" maxlength="3000">${esc(info[k] || '')}</textarea></label>` : t === 'select' ? `<label class="f">${esc(l)}<select class="in" name="${k}">${o.map(v => `<option ${v === info[k] ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>` : `<label class="f">${esc(l)}<input class="in" name="${k}" maxlength="300" value="${esc(info[k] || '')}"></label>`).join('')}
        <div class="row" style="gap:10px;margin-top:12px;align-items:center"><button class="btn p">${ic('doc')} حفظ ملفي</button><span class="small muted" id="intst">${intake ? 'آخر حفظ ' + fdt(intake.updated_at) : ''}</span></div></form>
      <p class="small muted" style="margin-top:20px">في حالة أزمة أو خطر، اتصل بأقرب أخصائي نفسي حولك.</p>`;
    T.wireTrackForms(box, t => C.saveTrack(t), async id => { await C.removeTrack(id); after['my-plan'](); });
    const add = $('#addtrk'); if (add) add.onclick = async () => { try { await C.saveTrack({ modality: $('#newmod').value, current_level: 0, target_level: 8 }); after['my-plan'](); } catch (x) { toast(x.message); } };
    // dossier : copie locale à chaque frappe, envoi au clic
    const f = $('#intf'), mk = 'tw_intake_draft:' + me.id;
    try { const d = JSON.parse(localStorage.getItem(mk)); if (d) Object.keys(d).forEach(k => { if (f.elements[k] && !f.elements[k].value) f.elements[k].value = d[k]; }); } catch (e) { }
    f.addEventListener('input', () => { try { localStorage.setItem(mk, JSON.stringify(Object.fromEntries(new FormData(f)))); } catch (e) { } $('#intst').textContent = 'تغييرات غير محفوظة…'; });
    f.onsubmit = async e => { e.preventDefault(); const o = {}; new FormData(f).forEach((v, k) => { if (String(v).trim()) o[k] = String(v).trim(); }); try { await C.saveIntake(o); localStorage.removeItem(mk); $('#intst').textContent = 'محفوظ ✓'; toast('حُفظ ملفك ✓'); } catch (x) { toast(x.message); } };
  };

  /* شارات «مناسب لك / غير مناسب حالياً» dans la page des exercices */
  after.exercises = async () => {
    await C.ready; const me = await C.me().catch(() => null); if (!me || me.role === 'therapist') return;
    const p = await C.plan().catch(() => null); if (!p) return;
    $$('a.card[href^="#ex-"]').forEach(a => {
      const id = 'e:' + a.getAttribute('href').slice(4);
      if ((p.recommended || []).includes(id)) a.insertAdjacentHTML('afterbegin', '<span class="tag" style="position:absolute;top:10px;inset-inline-end:10px;background:#e7f6ec;color:#1f7a3a">✓ موصى به لك</span>');
      if ((p.avoid || []).includes(id)) { a.insertAdjacentHTML('afterbegin', '<span class="tag" style="position:absolute;top:10px;inset-inline-end:10px;background:#fff4e5;color:#b54708">⏸ ليس الآن</span>'); a.style.opacity = '.75'; }
    });
  };
})();
