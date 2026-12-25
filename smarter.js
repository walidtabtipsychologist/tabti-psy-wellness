/* SMARTER treatment planning: the therapist assigns programs and SMARTER goals
   (Specific, Measurable, Achievable/Applicable, Realistic/Relevant, Time-bound, Ethical, Recorded) from «تخصيص المسار»;
   the client finds them in «مساحتي» and records progress on each goal. */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const PROGS = [['anx', 'القلق ونوبات الهلع', 'pulse', 'blue'], ['adhd', 'فرط الحركة وتشتّت الانتباه', 'pulse', 'orange'], ['pr', 'التعافي من الإباحية والعادة السرية', 'lock', 'purple'], ['sub', 'التعافي من المخدّرات', 'shield', 'green'], ['wounds', 'جروح الطفولة', 'layers', 'purple'], ['cbt', 'العلاج المعرفي السلوكي', 'bulb', 'blue'], ['act', 'القبول والالتزام', 'leaf', 'green'], ['schema', 'العلاج بالمخططات', 'layers', 'purple'], ['emdr', 'EMDR والتنبيه الثنائي', 'eye', 'blue'], ['art', 'العلاج بالفن', 'eye', 'orange'], ['waiting', 'قاعة التدريب والاسترخاء', 'wind', 'green'], ['recovery', 'دليل التعافي للأسرة', 'heart', 'orange']];
const MEAS = [['yn', 'نعم / لا كل يوم'], ['n10', 'رقم من 0 إلى 10'], ['n100', 'نسبة من 0 إلى 100'], ['cnt', 'عدد (مرات، دقائق…)']];
const TPL = {
  anx: { s: 'أبقى في الموقف حتى تهدأ النوبة بدل الهروب', mt: 'n10', m: 'شدّة القلق القصوى في يوميات النوبات', tg: 'أقل من 4/10', a: 'التنفّس البطيء + بطاقة «هذا هلع وسيمرّ»', r: 'أريد أن أعود إلى السوق والعمل دون خوف', rec: 'يوميات النوبات + تسجيل الهدف يومياً' },
  adhd: { s: 'يُنهي الواجبات المدرسية قبل 20:00 (أو: أبدأ مهمتي المؤجّلة 15 دقيقة يومياً)', mt: 'yn', m: 'تمّ / لم يتمّ', tg: '4 أيام من 5', a: 'روتين مرئي + بطاقة السلوك اليومية + مؤقّت التركيز', r: 'هدوء في البيت وثقة أكبر بالنفس', rec: 'القياس في الأسابيع 0 و4 و8 و12 + التسجيل اليومي' },
  pr: { s: 'الهاتف خارج غرفة النوم بعد 11 ليلاً', mt: 'yn', m: 'التزمت / لم ألتزم', tg: '6 أيام من 7', a: 'منبّه تقليدي وشاحن في الصالة', r: 'صفاء الذهن واحترام الذات', rec: 'التسجيل اليومي في مساحتي' },
  sub: { s: 'لا ألتقي بأصدقاء التعاطي أيام الأسبوع', mt: 'yn', m: 'يوم دون تعاطٍ ودون لقاءهم', tg: '30 يوماً متتالية', a: 'تغيير طريق العودة وحذف الأرقام', r: 'صحتي وثقة أهلي', rec: 'التسجيل اليومي + لوحة 90 يوماً' },
  wounds: { s: 'أكتب رسالة الراشد السليم مرة في الأسبوع', mt: 'cnt', m: 'عدد الرسائل', tg: '4 رسائل في الشهر', a: 'ورقة «رسالة الراشد السليم» في مساحتي', r: 'علاقة أرحم مع نفسي', rec: 'دفتر التمارين' },
  cbt: { s: 'أملأ سجلّ الأفكار عند كل موقف مزعج', mt: 'cnt', m: 'عدد السجلات', tg: '3 سجلات في الأسبوع', a: 'سجلّ الأفكار في مساحتي', r: 'أفهم نفسي وأهدأ', rec: 'دفتر التمارين' },
  act: { s: 'خطوة صغيرة يومياً نحو قيمة مهمّة', mt: 'yn', m: 'قمت بالخطوة / لم أقم', tg: '5 أيام من 7', a: 'بوصلة القيم', r: 'حياة أقرب إلى ما يهمّني', rec: 'التسجيل اليومي' }
};
const uid = () => Math.random().toString(36).slice(2, 8);
const goalCard = (g, i) => `<div class="sgc" data-gi="${i}"><div class="row" style="justify-content:space-between"><b>الهدف ${i + 1}</b><button type="button" class="btn ghost sm" data-gdel="${i}">حذف</button></div>
  <div class="sgrid">${[['s', 'S · محدد', 'ماذا بالضبط؟ (سلوك واضح)', g.s], ['m', 'M · قابل للقياس', 'ماذا نقيس؟', g.m], ['tg', 'الهدف الرقمي', 'مثال: 5 أيام من 7', g.tg], ['a', 'A · قابل للتطبيق', 'ما الوسائل؟', g.a], ['r', 'R · واقعي وذو صلة', 'لماذا يهمّ المراجع؟', g.r], ['t', 'T · محدد بزمن', '', g.t], ['rec', 'R · مسجَّل', 'أين وكيف يُسجَّل؟', g.rec]].map(f => `<label>${f[1]}${f[0] === 't' ? `<input class="in" type="date" data-f="t" value="${esc(f[3] || '')}">` : `<input class="in" data-f="${f[0]}" maxlength="160" placeholder="${f[2]}" value="${esc(f[3] || '')}">`}</label>`).join('')}
  <label>نوع القياس<select class="in" data-f="mt">${MEAS.map(m => `<option value="${m[0]}" ${g.mt === m[0] ? 'selected' : ''}>${m[1]}</option>`).join('')}</select></label></div>
  <label class="chk sge"><input type="checkbox" data-f="e" ${g.e ? 'checked' : ''}><span><b>E · أخلاقي:</b> صيغ الهدف بالاتفاق مع المراجع، يحترم قيمه واستقلاليته وسرّيته، ولا يعرّضه لخطر.</span></label></div>`;

/* ---------- therapist side: extend «تخصيص المسار» ---------- */
const ob = T.boot2; T.boot2 = () => {
  ob();
  const pv = V['plan-builder']; if (!pv) return;
  V['plan-builder'] = () => pv().replace('<h3>المقاييس</h3>', `<h3>البرامج العلاجية المقترحة</h3><div class="bneeds">${PROGS.map((p, i) => `<label style="--n:${i}"><input type="checkbox" name="pg" value="${p[0]}"><span>${p[1]}</span></label>`).join('')}</div>
    <h3>أهداف SMARTER</h3><p class="small muted">محدد · قابل للقياس · قابل للتطبيق · واقعي · محدد بزمن · أخلاقي · مسجَّل. ابدأ من قالب البرنامج ثم عدّل حسب حالة المراجع.</p>
    <div class="row" id="sgtpl">${Object.keys(TPL).map(k => `<button type="button" class="chipb" data-tpl="${k}">+ قالب ${PROGS.find(p => p[0] === k)[1]}</button>`).join('')}<button type="button" class="chipb" data-tpl="">+ هدف فارغ</button></div><div id="sglist"></div>
    <h3>المقاييس</h3>`);
  const pa = after['plan-builder'];
  after['plan-builder'] = () => {
    pa && pa(); let goals = [];
    const read = () => { $$('#sglist .sgc').forEach(c => { const i = +c.dataset.gi; $$('[data-f]', c).forEach(el => { goals[i][el.dataset.f] = el.type === 'checkbox' ? el.checked : el.value.trim(); }); }); };
    const paint = () => { $('#sglist').innerHTML = goals.map(goalCard).join(''); };
    $('#sgtpl').onclick = e => { const b = e.target.closest('[data-tpl]'); if (!b) return; read(); const t = TPL[b.dataset.tpl] || {}; const d = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10); goals.push(Object.assign({ id: uid(), s: '', mt: 'yn', m: '', tg: '', a: '', r: '', t: d, e: false, rec: 'التسجيل في مساحتي' }, t, { id: uid(), t: d, e: false })); paint(); T.sfx && T.sfx('pop'); if (b.dataset.tpl) { const c = $(`input[name=pg][value="${b.dataset.tpl}"]`); if (c) c.checked = true; } };
    $('#sglist').onclick = e => { const b = e.target.closest('[data-gdel]'); if (!b) return; read(); goals.splice(+b.dataset.gdel, 1); paint(); };
    $('#pbf').onsubmit = e => {
      e.preventDefault(); read(); const d = new FormData(e.target);
      const bad = goals.find(g => !g.s || !g.m || !g.t); if (bad) return T.toast('أكمل في كل هدف: المحدد، القياس، والتاريخ');
      if (goals.some(g => !g.e)) return T.toast('أكّد البند الأخلاقي (E) في كل هدف');
      const p = { v: 1, id: uid(), t: (d.get('t') || '').trim(), d: (d.get('d') || '').trim(), m: (d.get('m') || '').trim(), s: d.getAll('s'), x: d.getAll('x'), pg: d.getAll('pg'), g: goals, at: new Date().toISOString() };
      if (!p.s.length && !p.x.length && !p.pg.length && !p.g.length) return T.toast('اختر برنامجاً أو هدفاً أو مقياساً واحداً على الأقل');
      const link = location.href.split('#')[0] + '#plan-' + T.enc64(p);
      $('#pbout').innerHTML = `<div class="card" style="margin-top:16px"><h3>${ic('check')} المسار جاهز</h3><p class="small">${p.pg.length} برامج · ${p.g.length} أهداف SMARTER · ${p.s.length} مقاييس · ${p.x.length} تمارين</p><div class="copy"><code style="word-break:break-all">${esc(link)}</code><button class="btn sm ghost" type="button" id="pbc">${ic('copy')} نسخ</button></div><p class="small muted">أرسله للمراجع؛ عند فتحه يجد برامجه وأهدافه في «مساحتي العلاجية» ويسجّل تقدّمه فيها. رمز المسار: <code>${p.id}</code></p></div>`;
      $('#pbc').onclick = () => T.copyText(link); T.hook('exercises', { kind: 'plan-created', plan: p.id, programs: p.pg, goals: p.g.map(g => g.s) }); T.sfx && T.sfx('chime');
    };
  };
};

/* ---------- client side: programs + goals with recording ---------- */
const REC = () => T.store.get('goal_rec') || {};
const fmtV = (g, v) => g.mt === 'yn' ? (v ? '✓' : '✗') : g.mt === 'n100' ? v + '%' : String(v);
const goalView = g => { const R = (REC()[g.id] || []), today = new Date().toISOString().slice(0, 10), done = R.find(r => r.d === today), left = g.t ? Math.ceil((new Date(g.t) - Date.now()) / 864e5) : null;
  const yes = g.mt === 'yn' ? R.filter(r => r.v).length : null, avg = g.mt !== 'yn' && R.length ? (R.reduce((a, r) => a + r.v, 0) / R.length) : null;
  return `<div class="sgv" data-goal="${g.id}"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><b>${esc(g.s)}</b><small class="muted" style="display:block">نقيس: ${esc(g.m)}${g.tg ? ' · الهدف: ' + esc(g.tg) : ''}</small></div>${left != null ? `<span class="tag c c-${left < 0 ? 'orange' : 'blue'}">${left < 0 ? 'انتهت المدة' : left + ' يوماً متبقياً'}</span>` : ''}</div>
    <div class="sgbars">${R.slice(-21).map(r => `<i title="${r.d}: ${fmtV(g, r.v)}" style="--h:${g.mt === 'yn' ? (r.v ? 100 : 12) : g.mt === 'n10' ? r.v * 10 : g.mt === 'n100' ? r.v : Math.min(100, r.v * 10)}%;--c:${g.mt === 'yn' && !r.v ? HEX.orange : HEX.green}"></i>`).join('') || '<small class="muted">لا تسجيلات بعد</small>'}</div>
    <p class="small" style="margin:4px 0">${R.length} تسجيلاً${yes != null ? ` · التزمت ${yes} يوماً` : ''}${avg != null ? ` · المتوسط ${avg.toFixed(1)}` : ''} · ${esc(g.rec || '')}</p>
    ${done ? `<p class="prdone small">${ic('check')} سجّلت اليوم: ${fmtV(g, done.v)}</p>` : `<div class="row sgin">${g.mt === 'yn' ? `<button type="button" class="btn g sm" data-grec="${g.id}" data-v="1">${ic('check')} التزمت اليوم</button><button type="button" class="btn ghost sm" data-grec="${g.id}" data-v="0">لم ألتزم</button>` : `<input class="in" type="number" min="0" ${g.mt === 'n10' ? 'max="10"' : g.mt === 'n100' ? 'max="100"' : ''} placeholder="${g.mt === 'n10' ? '0–10' : g.mt === 'n100' ? '0–100' : 'العدد'}" data-gval="${g.id}" style="width:110px"><button type="button" class="btn p sm" data-grec="${g.id}">سجّل</button>`}</div>`}
    <details class="small"><summary>تفاصيل SMARTER</summary><ul><li><b>قابل للتطبيق:</b> ${esc(g.a || '—')}</li><li><b>واقعي وذو صلة:</b> ${esc(g.r || '—')}</li><li><b>محدد بزمن:</b> ${esc(g.t || '—')}</li><li><b>أخلاقي:</b> مصاغ بالاتفاق معك ويحترم قيمك وسرّيتك</li><li><b>مسجَّل:</b> ${esc(g.rec || '—')}</li></ul></details></div>`; };
const prev = T.planBlock;
T.planBlock = () => { const base = prev ? prev() : '', p = T.store.get('plan'); if (!p) return base; const pg = (p.pg || []).map(k => PROGS.find(x => x[0] === k)).filter(Boolean);
  return base + (pg.length ? `<div class="card meplan"><span class="kicker">برامجك العلاجية</span><div class="megrid" style="margin-top:8px">${pg.map(x => `<a class="mecard" href="#${x[0]}" style="--c:${HEX[x[3]]}">${ic(x[2])}<b>${x[1]}</b></a>`).join('')}</div></div>` : '') +
    ((p.g || []).length ? `<div class="card meplan smg"><div class="row" style="justify-content:space-between"><div><span class="kicker">أهدافك SMARTER</span><p class="small muted" style="margin:2px 0 0">حدّدها معك ${esc(B.person)}. سجّل تقدّمك كل يوم.</p></div><button type="button" class="btn g sm" id="sgshare">${ic('wa')} أرسل تقدّمي</button></div>${p.g.map(goalView).join('')}</div>` : ''); };

document.addEventListener('click', e => {
  const b = e.target.closest('[data-grec]'); if (b) { const id = b.dataset.grec, p = T.store.get('plan'), g = p && (p.g || []).find(x => x.id === id); if (!g) return;
    let v = b.dataset.v != null ? +b.dataset.v : +($(`[data-gval="${id}"]`) || {}).value; if (b.dataset.v == null && (($(`[data-gval="${id}"]`) || {}).value || '') === '') return T.toast('أدخل قيمة');
    if (g.mt === 'n10') v = Math.max(0, Math.min(10, v)); if (g.mt === 'n100') v = Math.max(0, Math.min(100, v));
    const R = REC(), d = new Date().toISOString().slice(0, 10); R[id] = (R[id] || []).filter(r => r.d !== d).concat({ d, v }); T.store.set('goal_rec', R);
    T.hook('exercises', { kind: 'goal-record', plan: p.id, goal: g.s, value: v, date: d }); T.sfx && T.sfx(v ? 'chime' : 'soft');
    const el = b.closest('.sgv'); if (el) el.outerHTML = goalView(g); return; }
  if (e.target.closest('#sgshare')) { const p = T.store.get('plan'), R = REC(); const txt = 'تقدّمي في أهداف SMARTER — ' + ((T.store.get('profile') || {}).name || '') + '\n\n' + (p.g || []).map(g => { const L = R[g.id] || []; return `• ${g.s}\n  ${L.length} تسجيلاً، آخرها: ${L.length ? fmtV(g, L[L.length - 1].v) + ' (' + L[L.length - 1].d + ')' : '—'}`; }).join('\n'); window.open(B.whatsapp + '?text=' + encodeURIComponent(txt), '_blank', 'noopener'); }
});
})();
