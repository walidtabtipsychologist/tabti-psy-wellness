/* CBT extras: evidence levels on techniques, graded exposure ladder, session-by-session tracker (PHQ-9 / GAD-7) */
(function () {
const T = window.TW, { S, $, $$, esc, ic, V, after, HEX } = T;
const LV = { s: ['دعم قوي', 'green'], m: ['دعم متوسط', 'orange'], l: ['دعم محدود', 'purple'] };
const EVI = {
  'سجل الأفكار': ['s', 'مكوّن أساسي في بروتوكولات CBT للاكتئاب والقلق ذات الدعم القوي'],
  'الحوار السقراطي': ['m', 'ارتبط بتحسّن الأعراض من جلسة لأخرى (Braun et al., 2015)'],
  'السهم النازل': ['l', 'إجماع إكلينيكي؛ دراسات التفكيك قليلة'],
  'التجارب السلوكية': ['m', 'أظهرت أثراً أكبر من التحدّي اللفظي وحده في تغيير المعتقد (McManus et al., 2012)'],
  'التنشيط السلوكي': ['s', 'فعّال للاكتئاب بمستوى العلاج المعرفي الكامل (Ekers et al., 2014)'],
  'التعرّض المتدرّج': ['s', 'العنصر الأكثر دعماً في علاج اضطرابات القلق (Carpenter et al., 2018)'],
  'التعرّض ومنع الاستجابة': ['s', 'علاج الخط الأول للوسواس القهري (NICE CG31؛ Öst et al., 2015)'],
  'حلّ المشكلات': ['s', 'علاج حلّ المشكلات فعّال للاكتئاب (Cuijpers et al., 2018)'],
  'الاسترخاء والتنفّس': ['m', 'الاسترخاء التطبيقي مفيد في القلق المعمّم؛ التنفّس وحده أدلّته أضعف'],
  'بطاقات المواجهة': ['l', 'أداة مساعدة ضمن البروتوكولات؛ لم تُختبر منفردة بشكل كافٍ'],
  'وقت القلق': ['m', 'يقلّل الاجترار والقلق في دراسات محدودة (McGowan & Behar, 2013)'],
  'العمل على المعتقد الجوهري': ['l', 'مكوّن في العلاج المعرفي والعلاج بالمخططات؛ قليل من الأدلّة على أثره المنفرد']
};

/* ---------- exposure ladder ---------- */
const TPL = {
  social: ['أن أسأل بائعاً عن سعر منتج', 'أن أبدأ حديثاً قصيراً مع زميل', 'أن أطرح سؤالاً في اجتماع', 'أن أعبّر عن رأي مخالف أمام مجموعة', 'أن أقدّم عرضاً قصيراً أمام أشخاص'],
  ocd: ['أن ألمس مقبض الباب دون غسل لمدة 10 دقائق', 'أن ألمس أشياء مشتركة في البيت دون غسل', 'أن أستعمل حمّاماً عمومياً دون طقوس إضافية', 'أن أصافح دون غسل اليدين بعدها لمدة ساعة'],
  panic: ['أن أتنفّس بسرعة 30 ثانية لملاحظة الدوخة', 'أن أصعد الدرج بسرعة لملاحظة تسارع القلب', 'أن أبقى في مكان مزدحم 10 دقائق', 'أن أركب الحافلة لمسافة محطّتين']
};
const ladderHTML = () => `<div id="cx" class="csec"><span class="kicker">6-ب. سلّم التعرّض المتدرّج</span><h2>اصعد درجة بعد درجة… بإيقاعك</h2>
  <div class="grid two" style="align-items:start"><div class="card">
    <p class="small muted" style="margin-top:0">اكتب المواقف التي تتجنّبها وقيّم القلق المتوقّع (SUDS من 0 إلى 100). نرتّبها لك من الأسهل إلى الأصعب.</p>
    <div class="exin"><input id="exs" maxlength="120" placeholder="موقف أتجنّبه…"><label class="small">القلق المتوقّع <b id="exv">40</b><input id="exr" type="range" min="0" max="100" step="5" value="40"></label><button class="btn o sm" id="exadd" type="button">${ic('check')} أضف درجة</button></div>
    <div class="row small" style="margin-top:8px"><span class="muted">أمثلة توضيحية:</span>${[['social', 'القلق الاجتماعي'], ['ocd', 'وسواس التلوّث'], ['panic', 'الهلع']].map(t => `<button class="chipb" type="button" data-tpl="${t[0]}">${t[1]}</button>`).join('')}</div>
    <ul class="exlist" id="exl"></ul>
    <div class="row"><button class="btn ghost sm" id="exp" type="button">${ic('print')} طباعة السلّم</button><button class="btn ghost sm" id="exc" type="button">مسح</button></div></div>
    <div class="card exviz"><svg id="exsvg" viewBox="0 0 300 240" aria-label="سلّم التعرّض"></svg><p class="small muted" style="margin:6px 0 0">ابدأ عادة بدرجة قلقها 30–40، وابقَ في الموقف حتى ينخفض القلق أو تكتمل المدّة المتّفق عليها، دون سلوكيات أمان. في الحالات الشديدة يتمّ التعرّض بمرافقة مختص.</p></div></div></div>`;
function ladder() {
  let L = T.store.get('cbt_ladder') || [];
  const save = () => T.store.set('cbt_ladder', L);
  const paint = () => {
    L.sort((a, b) => a.s - b.s);
    $('#exl').innerHTML = L.length ? L.map((x, i) => `<li class="${x.done ? 'ok' : ''}" style="--n:${i}"><b class="exn" style="--c:${x.s < 40 ? HEX.green : x.s < 70 ? HEX.orange : HEX.purple}">${x.s}</b><span>${esc(x.t)}</span><button type="button" data-done="${i}" aria-label="تمّ">${ic('check')}</button><button type="button" data-del="${i}" aria-label="حذف">×</button></li>`).join('') : '<li class="muted small">لا درجات بعد.</li>';
    const n = L.length, svg = $('#exsvg');
    if (!n) { svg.innerHTML = `<text x="150" y="125" text-anchor="middle" fill="#8A9BB0" font-size="13">أضف درجات لبناء السلّم</text>`; return; }
    const w = 260 / n, top = L.reduce((m, x, i) => x.done ? i : m, -1);
    let g = L.map((x, i) => { const h = 20 + (i + 1) * (180 / n), xx = 20 + i * w; return `<rect class="exst" style="--n:${i}" x="${xx}" y="${220 - h}" width="${w - 4}" height="${h}" rx="6" fill="${x.done ? (x.s < 40 ? HEX.green : x.s < 70 ? HEX.orange : HEX.purple) : '#E3ECF6'}"/><text x="${xx + (w - 4) / 2}" y="${214}" text-anchor="middle" font-size="11" font-weight="800" fill="${x.done ? '#fff' : '#5B6B80'}">${x.s}</text>`; }).join('');
    const px = top < 0 ? 10 : 20 + top * w + (w - 4) / 2, py = top < 0 ? 205 : 220 - (20 + (top + 1) * (180 / n)) - 2;
    g += `<g class="exme" style="transform:translate(${px}px,${py}px)"><circle cx="0" cy="-30" r="7" fill="#F39200"/><path d="M0 -23v13M0 -18l-7 5M0 -18l7 5M0 -10l-5 10M0 -10l5 10" stroke="#173B5C" stroke-width="2.5" stroke-linecap="round"/></g>`;
    if (top === n - 1) g += `<text x="150" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="${HEX.green}">وصلت القمّة 🌱</text>`;
    svg.innerHTML = g;
  };
  const add = (t, s) => { if (!t) return; L.push({ t, s: +s, done: false }); save(); paint(); T.sfx('pop'); };
  $('#exr').oninput = e => { $('#exv').textContent = e.target.value; };
  $('#exadd').onclick = () => { add($('#exs').value.trim(), $('#exr').value); $('#exs').value = ''; $('#exs').focus(); };
  $('#exs').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#exadd').click(); } };
  $$('[data-tpl]').forEach(b => b.onclick = () => { const a = TPL[b.dataset.tpl]; L = a.map((t, i) => ({ t, s: 30 + Math.round(i * 60 / (a.length - 1) / 5) * 5, done: false })); save(); paint(); T.sfx('rise'); });
  $('#exl').onclick = e => { const d = e.target.closest('[data-done]'), x = e.target.closest('[data-del]'); if (d) { const it = L[+d.dataset.done]; it.done = !it.done; save(); paint(); T.sfx(it.done ? 'chime' : 'fall'); } if (x) { L.splice(+x.dataset.del, 1); save(); paint(); } };
  $('#exc').onclick = () => { L = []; save(); paint(); };
  $('#exp').onclick = () => T.printDoc('سلّم التعرّض المتدرّج', T.sheetHead('سلّم التعرّض المتدرّج', 'SUDS 0–100') + `<table><tr><th>#</th><th>الموقف</th><th>القلق المتوقّع</th><th>القلق قبل</th><th>القلق بعد</th><th>التاريخ</th></tr>${L.map((x, i) => `<tr><td class="c">${i + 1}</td><td>${esc(x.t)}</td><td class="c">${x.s}</td><td></td><td></td><td></td></tr>`).join('')}</table><p>تذكير: ابقَ في الموقف دون سلوكيات أمان حتى ينخفض القلق أو تكتمل المدّة المتّفق عليها.</p>`, 'exposure-ladder');
  paint();
}

/* ---------- session tracker ---------- */
const CUT = { phq: { case: 10, rc: 6, max: 27, c: 'blue', n: 'PHQ-9' }, gad: { case: 8, rc: 4, max: 21, c: 'orange', n: 'GAD-7' } };
const trackHTML = () => `<div id="ct" class="csec"><span class="kicker">8-ب. المتابعة من جلسة إلى جلسة</span><h2>هل يتحسّن المسترشد فعلاً؟ الأرقام تجيب</h2>
  <div class="grid two" style="align-items:start"><div class="card">
    <p class="small muted" style="margin-top:0">أدخل درجات PHQ-9 (الاكتئاب) وGAD-7 (القلق) في كل جلسة. البيانات تُحفظ على جهازك فقط.</p>
    <div class="trin"><label>الجلسة<input id="tsn" type="number" min="1" max="60"></label><label>PHQ-9<input id="tph" type="number" min="0" max="27" placeholder="0–27"></label><label>GAD-7<input id="tga" type="number" min="0" max="21" placeholder="0–21"></label><button class="btn o sm" id="tadd" type="button">${ic('check')} أضف</button></div>
    <div class="row small" style="margin-top:6px"><a href="#test-phq-9">اختبار PHQ-9 أونلاين</a> · <a href="#test-gad-7">اختبار GAD-7 أونلاين</a></div>
    <div id="tsum" class="tsum"></div>
    <div class="row"><button class="btn ghost sm" id="tdemo" type="button">مثال توضيحي</button><button class="btn ghost sm" id="tcl" type="button">مسح</button></div></div>
    <div class="card"><svg id="tsvg" viewBox="0 0 320 210" aria-label="منحنى الدرجات عبر الجلسات"></svg><div class="tleg"><span style="--c:${HEX.blue}">PHQ-9</span><span style="--c:${HEX.orange}">GAD-7</span><span class="dash">عتبة الحالة الإكلينيكية</span></div></div></div>
  <p class="small muted">التعريفات المستعملة في برنامج NHS Talking Therapies: الحالة الإكلينيكية PHQ-9 ≥ 10 وGAD-7 ≥ 8؛ التغيّر الموثوق: انخفاض 6 نقاط في PHQ-9 أو 4 في GAD-7؛ التعافي: الانتقال إلى ما دون العتبة. هذه مؤشرات تُناقش مع المختص وليست حكماً نهائياً.</p></div>`;
function tracker() {
  let D = T.store.get('cbt_track') || [];
  const save = () => T.store.set('cbt_track', D);
  const status = k => {
    const v = D.filter(x => x[k] != null); if (v.length < 2) return null;
    const a = v[0][k], b = v[v.length - 1][k], c = CUT[k], d = a - b;
    const rel = Math.abs(d) >= c.rc, rec = a >= c.case && b < c.case;
    return { a, b, d, t: d >= c.rc ? (rec ? ['تعافٍ موثوق', 'green'] : ['تحسّن موثوق', 'green']) : d <= -c.rc ? ['تدهور موثوق، راجع الخطة', 'orange'] : ['لا تغيّر موثوق بعد', 'blue'], rel };
  };
  const paint = () => {
    D.sort((a, b) => a.s - b.s);
    const svg = $('#tsvg'), X0 = 34, X1 = 306, Y0 = 186, Y1 = 14;
    const xs = i => D.length < 2 ? (X0 + X1) / 2 : X0 + i * (X1 - X0) / (D.length - 1);
    const ys = (k, v) => Y0 - v / CUT[k].max * (Y0 - Y1);
    let g = [0, .25, .5, .75, 1].map(f => `<line x1="${X0}" x2="${X1}" y1="${Y0 - f * (Y0 - Y1)}" y2="${Y0 - f * (Y0 - Y1)}" stroke="#EEF3F9"/>`).join('');
    g += ['phq', 'gad'].map(k => `<line x1="${X0}" x2="${X1}" y1="${ys(k, CUT[k].case)}" y2="${ys(k, CUT[k].case)}" stroke="${HEX[CUT[k].c]}" stroke-dasharray="4 4" opacity=".5"/>`).join('');
    if (!D.length) g += `<text x="170" y="105" text-anchor="middle" fill="#8A9BB0" font-size="13">أضف درجات الجلسة الأولى</text>`;
    ['phq', 'gad'].forEach(k => {
      const p = D.map((x, i) => x[k] != null ? [xs(i), ys(k, x[k]), x[k]] : null).filter(Boolean); if (!p.length) return;
      g += `<path class="tline" pathLength="1" d="M${p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L')}" fill="none" stroke="${HEX[CUT[k].c]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += p.map((q, i) => `<circle class="tdot" style="--n:${i}" cx="${q[0]}" cy="${q[1]}" r="5" fill="#fff" stroke="${HEX[CUT[k].c]}" stroke-width="2.5"><title>${CUT[k].n}: ${q[2]}</title></circle>`).join('');
    });
    g += D.map((x, i) => `<text x="${xs(i)}" y="202" text-anchor="middle" font-size="10" fill="#5B6B80">ج${x.s}</text>`).join('');
    svg.innerHTML = g;
    $('#tsum').innerHTML = ['phq', 'gad'].map(k => { const s = status(k); return s ? `<div class="tst c-${s.t[1]}"><b>${CUT[k].n}</b><span>${s.a} ← ${s.b} (${s.d > 0 ? '−' : '+'}${Math.abs(s.d)})</span><em>${s.t[0]}</em></div>` : ''; }).join('') || '<p class="small muted">تحتاج جلستين على الأقل لحساب التغيّر.</p>';
  };
  const num = (el, max) => { const v = el.value.trim(); if (v === '') return null; const n = Math.round(+v); return n >= 0 && n <= max ? n : NaN; };
  $('#tsn').value = (D.length ? Math.max(...D.map(x => x.s)) + 1 : 1);
  $('#tadd').onclick = () => {
    const s = Math.round(+$('#tsn').value), ph = num($('#tph'), 27), ga = num($('#tga'), 21);
    if (!(s >= 1) || Number.isNaN(ph) || Number.isNaN(ga) || (ph == null && ga == null)) { T.toast('تحقّق من الأرقام: PHQ-9 من 0 إلى 27 وGAD-7 من 0 إلى 21'); return; }
    D = D.filter(x => x.s !== s); D.push({ s, phq: ph, gad: ga }); save(); paint(); T.sfx('pop');
    $('#tsn').value = s + 1; $('#tph').value = ''; $('#tga').value = '';
  };
  $('#tdemo').onclick = () => { D = [[1, 18, 15], [2, 17, 14], [3, 15, 12], [4, 13, 10], [5, 11, 8], [6, 9, 7], [7, 8, 6]].map(a => ({ s: a[0], phq: a[1], gad: a[2] })); save(); paint(); T.sfx('rise'); };
  $('#tcl').onclick = () => { D = []; save(); paint(); };
  paint();
}

const pv = V.cbt;
V.cbt = () => pv().replace('<div id="c7"', ladderHTML() + '<div id="c7"').replace('<div id="c9"', trackHTML() + '<div id="c9"');
const pa = after.cbt;
after.cbt = () => {
  if (pa) pa();
  $$('#tgrid .tcard').forEach(c => { const n = $('h3', c).textContent.trim(), e = EVI[n]; if (!e) return; const l = LV[e[0]]; const d = document.createElement('div'); d.className = 'evi c-' + l[1]; d.innerHTML = `<b>${l[0]}</b><small>${esc(e[1])}</small>`; $('h3', c).after(d); });
  const h = $('#c6 h2'); if (h && !$('.evlegend')) h.insertAdjacentHTML('afterend', `<div class="evlegend small">${Object.values(LV).map(l => `<span class="evi c-${l[1]}"><b>${l[0]}</b></span>`).join('')}<span class="muted">مستوى الدليل العلمي لكل تقنية (تقدير مبني على المراجعات المنهجية وإرشادات NICE).</span></div>`);
  if ($('#cx')) ladder(); if ($('#ct')) tracker();
};
})();
