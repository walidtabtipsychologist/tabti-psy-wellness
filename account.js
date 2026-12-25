/* «مساحتي»: personal space (profile, assigned plan, history), plan links from the therapist, optional Google Sign-In */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
S.auth = S.auth || { googleClientId: '' };

/* ---------- plan codes (therapist → client), no server needed ---------- */
const enc64 = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const dec64 = s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) { return null; } };
const EXO = [['breathe', 'أداة التنفّس', 'wind'], ['audio', 'التمارين الصوتية الموجّهة', 'wind'], ['waiting', 'قاعة التدريب (الوظائف التنفيذية)', 'bulb'], ['cards', 'بطاقات الإسعاف النفسي', 'shield'], ['cbt', 'النموذج الخماسي (TCC)', 'grid', 'c2'], ['cbt', 'سلّم التعرّض المتدرّج', 'layers', 'cx'], ['cbt', 'متابعة PHQ-9 وGAD-7', 'pulse', 'ct'], ['act', 'بطارية ACT', 'leaf', 'a-test'], ['art', 'العلاج بالفن', 'eye'], ['recovery', 'مسار التعافي من الإدمان', 'shield'], ['quiz', 'اختبار القناع والقيم', 'layers'], ['prep', 'التحضير للجلسة', 'doc'], ['worksheets', 'أوراق العمل', 'doc']];
const exKey = e => e[0] + (e[3] ? '#' + e[3] : '');
function takePlan(code) {
  const p = dec64(code);
  if (!p || p.v !== 1) { T.toast('رابط المسار غير صالح'); return false; }
  T.store.set('plan', p); T.hook('exercises', { kind: 'plan-activated', plan: p.id });
  return true;
}
T.takePlan = takePlan; T.enc64 = enc64;
const onHash = () => { const h = location.hash; if (h.startsWith('#plan-') && h !== '#plan-builder') { const ok = takePlan(h.slice(6)); location.replace('#me'); if (ok) setTimeout(() => T.toast('تمّ تفعيل مسارك العلاجي ✓'), 300); } };
window.addEventListener('hashchange', onHash); onHash();

/* ---------- Google Sign-In (active only when a client ID is configured) ---------- */
function gsiButton(box) {
  const id = S.auth.googleClientId; if (!id || !box) return;
  const go = () => {
    try {
      google.accounts.id.initialize({ client_id: id, callback: r => {
        try { const p = JSON.parse(decodeURIComponent(escape(atob(r.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))));
          T.store.set('profile', { name: p.name || '', email: p.email || '', picture: p.picture || '', via: 'google', at: new Date().toISOString() });
          T.hook('register', { kind: 'google-login', email: p.email, name: p.name }); lookupPlan(p.email); T.route(); T.toast('مرحباً ' + (p.given_name || p.name || ''));
        } catch (e) { T.toast('تعذّر تسجيل الدخول'); } } });
      google.accounts.id.renderButton(box, { theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', locale: 'ar' });
    } catch (e) { }
  };
  if (window.google && google.accounts) return go();
  const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = go; document.head.appendChild(s);
}
/* optional: the therapist's Make scenario returns the plan for this e-mail */
function lookupPlan(email) {
  const url = S.webhooks && S.webhooks.planLookup; if (!url || !email) return;
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ schema: 'tw.v1', kind: 'plan-lookup', email }) })
    .then(r => r.json()).then(j => { const code = j && (j.plan || j.code); if (code && takePlan(code)) { T.route(); T.toast('وجدنا مسارك العلاجي ✓'); } }).catch(() => { });
}

/* ---------- my space ---------- */
const fmt = d => { try { return new Date(d).toLocaleDateString('ar-DZ', { day: 'numeric', month: 'long' }); } catch (e) { return ''; } };
const PLANH = (plan, res) => `<div class="card meplan rv"><div class="row" style="justify-content:space-between"><div><span class="kicker">مسارك العلاجي المخصّص</span><h2 style="margin:4px 0">${esc(plan.t || 'خطة المتابعة')}</h2><p class="small muted" style="margin:0">من ${esc(B.person)} · ${fmt(plan.at)}${plan.d ? ' · الموعد القادم: <b>' + esc(plan.d) + '</b>' : ''}</p></div><span class="tag c c-green">${ic('check')} مفعّل</span></div>
      ${plan.m ? `<p class="menote">${esc(plan.m)}</p>` : ''}
      ${plan.s && plan.s.length ? `<h3>المقاييس المطلوبة</h3><div class="megrid">${plan.s.map(sl => { const s = T.scaleBy(sl); return s ? `<a class="mecard" href="#${T.hasItems(s) ? 'test-' : 'scale-'}${sl}" style="--c:${HEX.blue}">${ic('scale')}<b>${esc(s.code)}</b><small>${esc(s.name)}</small><span class="medone">${res.some(r => r.slug === sl && r.at > plan.at) ? ic('check') + ' أُنجز' : 'لم يُنجز بعد'}</span></a>` : ''; }).join('')}</div>` : ''}
      ${plan.x && plan.x.length ? `<h3>تمارينك</h3><div class="megrid">${plan.x.map(k => { const e = EXO.find(z => exKey(z) === k); return e ? `<a class="mecard" href="#${e[0]}"${e[3] ? ` data-sec="${e[3]}"` : ''} style="--c:${HEX.green}">${ic(e[2])}<b>${esc(e[1])}</b></a>` : ''; }).join('')}</div>` : ''}</div>`;
T.planBlock = () => { const plan = T.store.get('plan'), res = T.store.get('results') || []; return plan ? PLANH(plan, res) : ''; };
V.me = () => {
  const prof = T.store.get('profile'), plan = T.store.get('plan');
  const res = T.store.get('results') || [], act = T.store.get('act_hist') || [], trk = T.store.get('cbt_track') || [], lad = T.store.get('cbt_ladder') || [], ef = T.store.get('ef') || {}, rec = T.store.get('rec_plan');
  const name = prof && prof.name ? prof.name.split(' ')[0] : '';
  const planHTML = plan ? `<div class="card meplan rv"><div class="row" style="justify-content:space-between"><div><span class="kicker">مسارك العلاجي المخصّص</span><h2 style="margin:4px 0">${esc(plan.t || 'خطة المتابعة')}</h2><p class="small muted" style="margin:0">من ${esc(B.person)} · ${fmt(plan.at)}${plan.d ? ' · الموعد القادم: <b>' + esc(plan.d) + '</b>' : ''}</p></div><span class="tag c c-green">${ic('check')} مفعّل</span></div>
      ${plan.m ? `<p class="menote">${esc(plan.m)}</p>` : ''}
      ${plan.s && plan.s.length ? `<h3>المقاييس المطلوبة</h3><div class="megrid">${plan.s.map(sl => { const s = T.scaleBy(sl); return s ? `<a class="mecard" href="#${T.hasItems(s) ? 'test-' : 'scale-'}${sl}" style="--c:${HEX.blue}">${ic('scale')}<b>${esc(s.code)}</b><small>${esc(s.name)}</small><span class="medone">${res.some(r => r.slug === sl && r.at > plan.at) ? ic('check') + ' أُنجز' : 'لم يُنجز بعد'}</span></a>` : ''; }).join('')}</div>` : ''}
      ${plan.x && plan.x.length ? `<h3>تمارينك</h3><div class="megrid">${plan.x.map(k => { const e = EXO.find(z => exKey(z) === k); return e ? `<a class="mecard" href="#${e[0]}"${e[3] ? ` data-sec="${e[3]}"` : ''} style="--c:${HEX.green}">${ic(e[2])}<b>${esc(e[1])}</b></a>` : ''; }).join('')}</div>` : ''}</div>`
    : `<div class="card mecta rv"><div>${ic('lock')}</div><div><h3 style="margin:0 0 4px">لا يوجد مسار مخصّص بعد</h3><p class="small muted" style="margin:0 0 10px">بعد جلستك الأولى يرسل لك الأخصائي رابطاً يفعّل مسارك (المقاييس والتمارين الخاصة بك) هنا مباشرة، دون إعادة التقييم.</p><div class="row"><input class="in" id="mecode" placeholder="أو الصق رمز المسار هنا" dir="ltr" style="flex:1;min-width:180px"><button class="btn p sm" id="meok" type="button">تفعيل</button></div></div></div>`;
  const tiles = [
    [res.length, 'اختبار أنجزته', 'library', 'scale', 'blue'],
    [act.length, 'قياس ACT', 'act', 'leaf', 'green'],
    [trk.length, 'جلسة في المتابعة', 'cbt', 'pulse', 'orange', 'ct'],
    [lad.filter(x => x.done).length + '/' + lad.length, 'درجات التعرّض', 'cbt', 'layers', 'purple', 'cx'],
    [Object.keys(ef).length, 'لعبة تدريب', 'waiting', 'bulb', 'blue'],
    [rec ? 1 : 0, 'خطة وقاية من الانتكاس', 'recovery', 'shield', 'green', 'rp3']];
  return T.head(name ? 'مساحتي — مرحباً ' + esc(name) : 'مساحتي', 'مساحتي', 'كل ما أنجزته على المنصة في مكان واحد، ومسارك العلاجي حين يفعّله الأخصائي.') + `
<section class="band" style="padding-top:20px"><div class="wrap">
  <div class="card meprof rv">${prof && prof.picture ? `<img src="${esc(prof.picture)}" alt="" referrerpolicy="no-referrer">` : `<span class="meav">${ic('heart')}</span>`}<div style="flex:1;min-width:200px">${prof ? `<b>${esc(prof.name)}</b><small>${esc(prof.email || 'حساب محلي على هذا الجهاز')}</small>` : `<b>مرحباً بك</b><small>ادخل بحساب Google لتجد مساحتك على أي جهاز، أو أكمل كزائر.</small>`}</div>
    <div class="row">${prof ? `<button class="btn ghost sm" id="meout" type="button">تسجيل الخروج</button>` : (S.auth.googleClientId ? `<div id="gsi"></div>` : `<form id="melocal" class="row" style="gap:6px"><input class="in" id="mename" placeholder="اسمك" style="width:150px"><button class="btn p sm" type="submit">ادخل</button></form>`)}</div></div>
  ${planHTML}
  <h2 style="margin-top:26px">ما أنجزته</h2><div class="metiles">${tiles.map((t, i) => `<a class="metile c-${t[4]}" href="#${t[2]}"${t[5] ? ` data-sec="${t[5]}"` : ''} style="--n:${i}">${ic(t[3])}<b data-count="${parseInt(t[0]) || 0}">${t[0]}</b><span>${t[1]}</span></a>`).join('')}</div>
  ${res.length ? `<h3 style="margin-top:22px">آخر الاختبارات</h3><div class="table-wrap"><table class="tbl"><tr><th>المقياس</th><th>الدرجة</th><th>التفسير</th><th>التاريخ</th></tr>${res.slice(-8).reverse().map(r => `<tr><td><a href="#scale-${esc(r.slug)}">${esc(r.scale)}</a></td><td>${esc(String(r.total))}${r.max ? '/' + esc(String(r.max)) : ''}</td><td>${esc(r.label || '')}</td><td>${fmt(r.at)}</td></tr>`).join('')}</table></div>` : ''}
  <p class="small muted" style="margin-top:18px">بياناتك محفوظة على هذا الجهاز. لن يطّلع عليها الأخصائي إلا إذا أرسلتها أنت أو كانت المزامنة مفعّلة.</p>
</div></section>`;
};
after.me = () => {
  gsiButton($('#gsi'));
  const ok = $('#meok'); if (ok) ok.onclick = () => { let v = $('#mecode').value.trim(); v = v.replace(/^.*#plan-/, ''); if (takePlan(v)) { T.route(); T.toast('تمّ تفعيل مسارك ✓'); T.sfx && T.sfx('unlock'); } };
  const out = $('#meout'); if (out) out.onclick = () => { T.store.set('profile', null); try { google.accounts.id.disableAutoSelect(); } catch (e) { } T.route(); };
  const lf = $('#melocal'); if (lf) lf.onsubmit = e => { e.preventDefault(); const n = $('#mename').value.trim(); if (n.length < 2) return; T.store.set('profile', { name: n, email: '', via: 'local', at: new Date().toISOString() }); T.route(); };
};

/* ---------- plan builder (therapist, from «عيادتي») ---------- */
V['plan-builder'] = () => T.head('تخصيص المسار العلاجي', '<a href="#clinic">عيادتي</a> / تخصيص المسار', 'اختر المقاييس والتمارين لكل مراجع، ثم أرسل له الرابط: تُفعَّل مساحته مباشرة دون إعادة التقييم.') + `
<section class="band" style="padding-top:20px"><div class="wrap"><form id="pbf" class="card bform">
  <div class="grid two"><label>عنوان المسار<input name="t" maxlength="60" placeholder="مثال: مسار القلق — المرحلة 1"></label><label>الموعد القادم (اختياري)<input name="d" maxlength="40" placeholder="الخميس 10:00"></label></div>
  <label>رسالة للمراجع (اختياري)<textarea name="m" rows="2" maxlength="300" placeholder="مثال: املأ PHQ-9 قبل الجلسة، ومارس التنفّس مرتين يومياً."></textarea></label>
  <p class="small muted">لا تكتب اسم المراجع أو معلومات تعرّف به: الرابط قد يُفتح على أجهزة أخرى.</p>
  <h3>المقاييس</h3><div class="bneeds">${S.scales.map((s, i) => `<label style="--n:${i % 12}"><input type="checkbox" name="s" value="${s.slug}"><span>${esc(s.code)}</span></label>`).join('')}</div>
  <h3>التمارين والأدوات</h3><div class="bneeds">${EXO.map((e, i) => `<label style="--n:${i}"><input type="checkbox" name="x" value="${exKey(e)}"><span>${esc(e[1])}</span></label>`).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="btn o" type="submit">${ic('layers')} أنشئ رابط المسار</button></div></form>
  <div id="pbout"></div></div></section>`;
after['plan-builder'] = () => {
  $('#pbf').onsubmit = e => {
    e.preventDefault(); const d = new FormData(e.target);
    const p = { v: 1, id: Math.random().toString(36).slice(2, 8), t: (d.get('t') || '').trim(), d: (d.get('d') || '').trim(), m: (d.get('m') || '').trim(), s: d.getAll('s'), x: d.getAll('x'), at: new Date().toISOString() };
    if (!p.s.length && !p.x.length) return T.toast('اختر مقياساً أو تمريناً واحداً على الأقل');
    const link = location.href.split('#')[0] + '#plan-' + enc64(p);
    $('#pbout').innerHTML = `<div class="card" style="margin-top:16px"><h3>${ic('check')} الرابط جاهز</h3><div class="copy"><code style="word-break:break-all">${esc(link)}</code><button class="btn sm ghost" type="button" id="pbc">${ic('copy')} نسخ</button></div><p class="small muted">أرسله للمراجع في رسالته الخاصة. عند فتحه تُفعَّل مساحته «مساحتي» بهذه المقاييس والتمارين. رمز المسار: <code>${p.id}</code></p></div>`;
    $('#pbc').onclick = () => T.copyText(link); T.hook('exercises', { kind: 'plan-created', plan: p.id, scales: p.s, exercises: p.x }); T.sfx && T.sfx('chime');
  };
};
const ob2 = T.boot2; T.boot2 = () => { ob2(); const oc = V.clinic; if (oc) V.clinic = () => oc().replace('<section class="band" style="padding-top:22px">', `<section class="band" style="padding:14px 0 0"><div class="wrap"><a class="btn pu" href="#plan-builder">${ic('layers')} تخصيص المسار العلاجي لمراجع</a></div></section><section class="band" style="padding-top:22px">`); };
})();
