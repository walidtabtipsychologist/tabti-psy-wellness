/* Tabti Psy Wellness — «اختبار القناع والقيم»: balanced profile (ACT strengths + values + mask patterns) */
{
const T = window.TW, S = T.S, B = T.B, $ = T.$, $$ = T.$$, esc = T.esc, wa = T.wa, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, HEX = T.HEX;

/* Strength dimensions — original exploratory items written for this platform (not a validated scale). */
const STR = [
  { k: 'flex', name: 'المرونة النفسية', color: 'blue', act: 'القبول وفكّ الالتحام (ACT)', use: 'استعملها حين تشتدّ فكرة مؤلمة: لاحظها وسمّها «هذه فكرة»، ثم اختر خطوتك.',
    items: ['أستطيع أن ألاحظ فكرة مؤلمة دون أن تقودني بالكامل.', 'أترك مكاناً للمشاعر الصعبة بدل أن أحاربها أو أهرب منها.'] },
  { k: 'present', name: 'الحضور في اللحظة', color: 'green', act: 'الاتصال باللحظة الحاضرة (ACT)', use: 'دقيقة تأريض يومية تقوّي هذه القدرة وتجعلها متاحة وقت الضغط.',
    items: ['أنتبه لما أفعله الآن بدل الانشغال الدائم بالماضي أو المستقبل.', 'ألاحظ إحساسات جسدي ومشاعري دون أن أحكم عليها.'] },
  { k: 'values', name: 'وضوح القيم', color: 'purple', act: 'القيم (ACT)', use: 'قيمك بوصلة: اسأل نفسك قبل القرارات «ما الخيار الذي يقرّبني ممّا يهمّني؟».',
    items: ['أعرف ما الذي يهمّني فعلاً في حياتي.', 'قراراتي المهمة تعكس ما أؤمن به، لا ما يُرضي الآخرين فقط.'] },
  { k: 'commit', name: 'الفعل الملتزم', color: 'orange', act: 'الفعل الملتزم (ACT)', use: 'حوّل كل قيمة إلى خطوة صغيرة محدّدة هذا الأسبوع.',
    items: ['أقوم بخطوات نحو ما يهمّني حتى عندما أشعر بالخوف أو التردّد.', 'أعود إلى أهدافي بعد التعثّر بدل أن أتخلّى عنها.'] },
  { k: 'hardy', name: 'الصلابة النفسية', color: 'navy', act: 'الالتزام، التحكّم، التحدّي (Kobasa)', use: 'حين تواجه صعوبة، ابحث عن الجزء الذي يمكنك التأثير فيه، وعن الدرس الممكن.',
    items: ['أرى الصعوبات تحدّياً يمكن أن أتعلّم منه، لا تهديداً فقط.', 'أشعر أن لديّ تأثيراً حقيقياً على ما يحدث في حياتي.'] },
  { k: 'resil', name: 'القدرة على التعافي', color: 'green', act: 'المرونة بعد الشدائد', use: 'تذكّر صعوبة تجاوزتها سابقاً: ما الذي ساعدك؟ هذا مورد متاح لك اليوم.',
    items: ['أعود إلى توازني بعد الأوقات الصعبة خلال وقت معقول.', 'أطلب الدعم من الآخرين عندما أحتاجه.'] },
  { k: 'compassion', name: 'الرحمة بالذات', color: 'purple', act: 'اللطف مع الذات', use: 'حين تخطئ، تحدّث مع نفسك كما تتحدّث مع صديق عزيز.',
    items: ['عندما أخطئ أعامل نفسي بلطف كما أعامل صديقاً.', 'أتقبّل أنني لست كاملاً، وأن هذا جزء من كوني إنساناً.'] },
  { k: 'secure', name: 'القرب الآمن', color: 'blue', act: 'التعلّق الآمن والثقة المتوازنة', use: 'علاقاتك الآمنة مصدر قوة: اعتنِ بها وعبّر عن حاجاتك فيها بوضوح.',
    items: ['أستطيع أن أقترب من الآخرين وأحافظ على استقلاليتي.', 'أثق بالناس بقدر ما تُظهره أفعالهم، لا أكثر ولا أقل.'] }
];
const FREQ = ['أبداً', 'نادراً', 'أحياناً', 'غالباً', 'دائماً'];
const VALUES = ['العائلة', 'الصحة', 'الصدق', 'النمو والتعلّم', 'الحرية', 'العطاء', 'الروحانية', 'العمل والإتقان', 'الصداقة', 'الإبداع', 'العدالة', 'الحب والقرب', 'الشجاعة', 'الهدوء والسكينة', 'المسؤولية'];
const PROFILES = [
  [s => s.avg >= 75 && s.wTop < 45, 'ملف مرن ومتوازن', 'green', 'تظهر لديك موارد نفسية قوية ومتنوّعة، ولا يظهر نمط قناع مسيطر. هذا لا يعني غياب الصعوبات، بل أنك تملك أدوات جيدة للتعامل معها.'],
  [s => s.avg >= 60 && s.wTop >= 45, 'قوّة حاضرة مع قناع يظهر أحياناً', 'blue', 'لديك نقاط قوة واضحة، وفي بعض المواقف يظهر قناع قديم كان يحميك. قوّتك هي أفضل حليف لك في فهم هذا القناع.'],
  [s => s.avg >= 60, 'موارد جيدة في طور النمو', 'blue', 'لديك أساس جيد من القدرات النفسية، ويمكن تقوية بعضها بتمارين بسيطة ومنتظمة.'],
  [s => s.wTop >= 45, 'مرحلة إعادة بناء', 'orange', 'يبدو أن قناعاً قديماً يأخذ مساحة كبيرة الآن، وأن مواردك متعبة قليلاً. هذا شائع ومفهوم، ويمكن العمل عليه خطوة خطوة، ومع مختص إن رغبت.'],
  [() => true, 'بداية رحلة الوعي', 'orange', 'بعض قدراتك تحتاج دعماً الآن. الخبر الجيد: هذه القدرات قابلة للتعلّم والتقوية، والوعي بها هو الخطوة الأولى.']
];

const SECTIONS = [['الجزء 1: نقاط قوّتك', 'كم مرة تنطبق عليك العبارات التالية؟'], ['الجزء 2: أنماطك في المواقف', 'اختر الأقرب إليك؛ لا توجد إجابة صحيحة أو خاطئة.'], ['الجزء 3: قيمك', 'اختر 3 قيم هي الأهم لك الآن.']];
const sitems = STR.flatMap(d => d.items.map(t => ({ d: d.k, t })));

V.quiz = () => T.head('اختبار القناع والقيم: ملفّك النفسي المتوازن', '<a href="#tools">الأدوات</a> / اختبار القناع والقيم', 'اختبار استكشافي مستوحى من العلاج بالقبول والالتزام (ACT): يكشف نقاط قوّتك (المرونة، الصلابة، الحضور، القيم…) قبل أنماط الأقنعة. ليس تشخيصاً.') +
  `<section class="band" style="padding-top:18px"><div class="wrap" style="max-width:900px">
  <div class="prog" style="top:68px"><div class="row" style="justify-content:space-between;margin-bottom:6px"><b id="qzc">0 / ${sitems.length + S.quiz.length + 1}</b><span class="small muted">نحو 5 دقائق</span></div><div class="bar"><i id="qzb" style="width:0"></i></div></div>
  <form id="qz2" novalidate>
  <h2 style="margin-top:22px">${SECTIONS[0][0]}</h2><p class="muted">${SECTIONS[0][1]}</p>
  ${sitems.map((it, i) => `<fieldset class="q" id="sq${i}" style="margin-inline:0"><h4><span>${i + 1}.</span>${esc(it.t)}</h4><div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr))">${FREQ.map((f, k) => `<label class="opt"><input type="radio" name="s${i}" value="${k}"><span>${f}</span></label>`).join('')}</div></fieldset>`).join('')}
  <h2 style="margin-top:28px">${SECTIONS[1][0]}</h2><p class="muted">${SECTIONS[1][1]}</p>
  ${S.quiz.map((q, i) => `<fieldset class="q" id="wq${i}" style="margin-inline:0"><h4><span>${sitems.length + i + 1}.</span>${esc(q.q)} <span class="tag" style="font-size:12px">${q.type === 'fc' ? 'اختيار قسري' : q.type === 'vg' ? 'موقف' : 'سلّم سلوكي'}</span></h4><div class="opts" style="grid-template-columns:${q.type === 'bars' ? 'repeat(auto-fit,minmax(min(100%,140px),1fr))' : '1fr'}">${(q.type === 'bars' ? q.anchors.map((a, k) => [a, k]) : q.a).map((o, k) => `<label class="opt"><input type="radio" name="w${i}" value="${k}"><span>${esc(o[0])}</span></label>`).join('')}</div></fieldset>`).join('')}
  <h2 style="margin-top:28px">${SECTIONS[2][0]}</h2><p class="muted">${SECTIONS[2][1]}</p>
  <div class="vals" id="vals">${VALUES.map(v => `<label class="vchip"><input type="checkbox" value="${esc(v)}"><span>${esc(v)}</span></label>`).join('')}</div>
  <p class="err" id="qerr2"></p><button class="btn pu" type="submit" style="margin-top:14px">${ic('check')} اكتشف ملفّك</button></form>
  <div id="qres2" style="margin-top:22px"></div></div></section>`;

after.quiz = () => {
  const f = $('#qz2'), total = sitems.length + S.quiz.length + 1, t0 = Date.now(), times = [];
  const count = () => { const n = $$('input[type=radio]:checked', f).length + ($$('#vals input:checked').length === 3 ? 1 : 0); $('#qzc').textContent = n + ' / ' + total; $('#qzb').style.width = (n / total * 100) + '%'; };
  f.addEventListener('change', e => {
    if (e.target.closest('#vals')) { const on = $$('#vals input:checked'); if (on.length > 3) { e.target.checked = false; T.toast('اختر 3 قيم فقط'); } $$('#vals .vchip').forEach(l => l.classList.toggle('on', l.firstElementChild.checked)); }
    else { times.push(Date.now() - t0); const q = e.target.closest('.q'); if (q) q.classList.add('done'); }
    count();
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const sa = sitems.map((_, i) => { const r = $(`[name=s${i}]:checked`, f); return r ? +r.value : null; });
    const wa2 = S.quiz.map((_, i) => { const r = $(`[name=w${i}]:checked`, f); return r ? +r.value : null; });
    const vals = $$('#vals input:checked').map(x => x.value);
    const m1 = sa.indexOf(null), m2 = wa2.indexOf(null);
    if (m1 > -1) { $('#qerr2').textContent = 'يرجى الإجابة عن العبارة ' + (m1 + 1) + '.'; return $('#sq' + m1).scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (m2 > -1) { $('#qerr2').textContent = 'يرجى الإجابة عن السؤال ' + (sitems.length + m2 + 1) + '.'; return $('#wq' + m2).scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (vals.length !== 3) return $('#qerr2').textContent = 'اختر 3 قيم.';
    $('#qerr2').textContent = '';
    /* strengths: mean of items, 0–100 */
    const str = STR.map(d => { const ix = sitems.map((it, i) => it.d === d.k ? i : -1).filter(i => i > -1); return Object.assign({}, d, { v: Math.round(ix.reduce((a, i) => a + sa[i], 0) / (ix.length * 4) * 100) }); });
    const avg = Math.round(str.reduce((a, d) => a + d.v, 0) / str.length);
    /* masks: max possible per wound computed from the item bank, 0–100 */
    const raw = { rej: 0, aba: 0, hum: 0, bet: 0, inj: 0 }, max = { rej: 0, aba: 0, hum: 0, bet: 0, inj: 0 };
    S.quiz.forEach((q, i) => { if (q.type === 'bars') { raw[q.w] += wa2[i]; max[q.w] += 4; } else { raw[q.a[wa2[i]][1]] += 2; q.a.forEach(o => max[o[1]] = Math.max(max[o[1]], 0)); q.a.forEach(o => { }); } });
    S.quiz.forEach(q => { if (q.type !== 'bars') { const ks = [...new Set(q.a.map(o => o[1]))]; ks.forEach(k => max[k] += 2); } });
    const masks = S.wounds.map(w => ({ w, v: Math.round(raw[w.k] / Math.max(1, max[w.k]) * 100) })).sort((a, b) => b.v - a.v);
    const gaps = times.slice(1).map((t, i) => t - times[i]), fast = gaps.filter(g => g < 700).length / Math.max(1, gaps.length);
    const flat = Math.max(...[0, 1, 2, 3, 4].map(k => sa.filter(x => x === k).length)) / sa.length;
    const validity = Math.max(0, 100 - Math.round(fast * 50) - (flat >= .9 ? 25 : 0));
    const prof = PROFILES.find(p => p[0]({ avg, wTop: masks[0].v }));
    const top = str.slice().sort((a, b) => b.v - a.v), grow = top.slice(-2).reverse();
    T.store.set('profile', { avg, str: str.map(d => [d.k, d.v]), mask: masks[0].w.k, vals, at: new Date().toISOString() });
    T.sfx('chime'); T.hook && null;
    $('#qres2').innerHTML = resultHTML({ str, avg, masks, vals, prof, top, grow, validity });
    requestAnimationFrame(() => { $$('#qres2 .bar i').forEach(b => { const w = b.dataset.w; b.style.width = '0'; requestAnimationFrame(() => b.style.width = w + '%'); }); const poly = $('#qres2 .rpoly'); if (poly) poly.classList.add('in'); });
    $('#qres2').scrollIntoView({ behavior: 'smooth' }); T.wireCopy($('#qres2'));
    const pr = $('#qpr'); if (pr) pr.onclick = () => printProfile({ str, avg, masks, vals, prof, top, grow, validity });
  });
};

function radar(str, size) {
  const n = str.length, c = size / 2, R = size / 2 - 58, pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  let g = [25, 50, 75, 100].map(l => `<polygon points="${str.map((_, i) => pt(i, R * l / 100).join(',')).join(' ')}" fill="none" stroke="#D6E6F5"/>`).join('');
  g += str.map((d, i) => { const [x, y] = pt(i, R); const [lx, ly] = pt(i, R + 30); return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#E0F2FE"/><text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="700" fill="${HEX[d.color] || HEX.blue}">${esc(d.name)}</text>`; }).join('');
  g += `<polygon class="rpoly" points="${str.map((d, i) => pt(i, R * Math.max(4, d.v) / 100).join(',')).join(' ')}" fill="rgba(27,94,145,.18)" stroke="#1B5E91" stroke-width="2.5" style="transform-origin:${c}px ${c}px"/>`;
  g += str.map((d, i) => { const [x, y] = pt(i, R * Math.max(4, d.v) / 100); return `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="${HEX[d.color] || HEX.blue}" stroke-width="2.5"/>`; }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="radar" role="img" aria-label="ملف نقاط القوة">${g}</svg>`;
}
function resultHTML(r) {
  const showMask = r.masks[0].v >= 45;
  return `<div class="result rv in"><span class="kicker">ملفّك النفسي المتوازن</span>
    <h2>${esc(r.prof[1])}</h2><p>${esc(r.prof[3])}</p>
    <div class="grid two" style="align-items:center"><div>${radar(r.str, 340)}</div>
      <div><h3>${ic('shield')} أبرز نقاط قوّتك</h3>${r.top.slice(0, 3).map(d => `<div class="sc c-${d.color}"><div class="lbl" style="display:flex;justify-content:space-between;font-weight:700"><span>${esc(d.name)}</span><span>${d.v}%</span></div><div class="bar"><i data-w="${d.v}" style="width:${d.v}%;background:${HEX[d.color] || HEX.blue}"></i></div><p class="small" style="margin:6px 0 12px">${esc(d.use)} <span class="muted">· ${esc(d.act)}</span></p></div>`).join('')}</div></div>
    <h3 style="margin-top:18px">${ic('compass')} قيمك ← خطوتك القادمة</h3>
    <div class="tags">${r.vals.map((v, i) => `<span class="tag c c-${['blue', 'orange', 'green'][i]}" style="font-size:15px">${esc(v)}</span>`).join('')}</div>
    <p>اختر خطوة صغيرة هذا الأسبوع تخدم قيمة <b>«${esc(r.vals[0])}»</b>، واستعمل فيها قوّتك في <b>${esc(r.top[0].name)}</b>. هذا هو جوهر «الفعل الملتزم» في ACT.</p>
    <h3 style="margin-top:18px">${ic('bulb')} مساحات النمو</h3>
    <p>قدرتان يمكن تقويتهما: <b>${esc(r.grow[0].name)}</b> (${r.grow[0].v}%) و<b>${esc(r.grow[1].name)}</b> (${r.grow[1].v}%). ${esc(r.grow[0].use)}</p>
    ${showMask ? `<div class="card c-${r.masks[0].w.color}" style="border-inline-start:5px solid var(--c);margin-top:12px"><b>نمط قناع يظهر أحياناً: قناع ${esc(r.masks[0].w.mask)} (جرح ${esc(r.masks[0].w.name)})</b><p class="small" style="margin:6px 0 0">${esc(r.masks[0].w.line)} القناع كان طريقة ذكية للحماية، وقوّتك في ${esc(r.top[0].name)} تساعدك على فهمه.</p><a class="btn ghost sm" href="#wound-${r.masks[0].w.k}" style="margin-top:8px">اقرأ عن هذا النمط</a></div>`
      : `<p class="small">لا يظهر نمط قناع مسيطر في إجاباتك الحالية.</p>`}
    <details class="part" style="margin-top:12px"><summary><span>تفاصيل الأقنعة الخمسة</span><b>+</b></summary><div style="padding:12px 16px">${r.masks.map(m => `<div style="margin:6px 0"><div class="lbl" style="display:flex;justify-content:space-between"><span>${esc(m.w.mask)} (${esc(m.w.name)})</span><span>${m.v}%</span></div><div class="bar"><i data-w="${m.v}" style="width:${m.v}%;background:${HEX[m.w.color]}"></i></div></div>`).join('')}</div></details>
    <p class="small muted" style="margin-top:12px">مؤشر صدق الاستجابة: ${r.validity}% · اختبار استكشافي بعبارات أصلية للمنصة، ليس مقياساً مقنّناً ولا تشخيصاً. للقياس العلمي المقنّن: <a href="#scale-brs">المرونة BRS</a> · <a href="#scale-rses">تقدير الذات RSES</a> · <a href="#scale-gses">الكفاءة الذاتية GSES</a>.</p>
    <div class="row"><button class="btn p" id="qpr" type="button">${ic('print')} طباعة ملفّي A4</button><a class="btn g" href="#prep">جهّز نفسك للجلسة</a></div></div>
  <div class="card" style="margin-top:16px;border:2px solid var(--purple)"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${ic('lock')} الكرّاسة الشخصية الكاملة (12 صفحة PDF)</h3><span class="tag c c-purple">مدفوع</span></div>
    <p>تحليل مفصّل لنقاط قوّتك وقيمك، خطة «فعل ملتزم» لثمانية أسابيع، وتمارين ACT وTCC${showMask ? ' للتعامل مع قناع ' + esc(r.masks[0].w.mask) : ''}.</p>${T.payBlock()}
    <button class="btn pu" type="button" data-contact="${esc(`مرحباً، أريد الكرّاسة الشخصية الكاملة (12 صفحة) لاختبار القناع والقيم.\nملفّي: ${r.prof[1]}\nأبرز قوّتي: ${r.top[0].name}\nقيمي: ${r.vals.join('، ')}\nالاسم: …\nوسيلة الدفع: BaridiMob / RedotPay\nأرجو تزويدي بالسعر، وسأرسل وصل الدفع بعد إتمام العملية.`)}">${ic('chat')} اطلب الكرّاسة</button>
    <p class="small muted" style="margin-top:10px">السعر يُؤكَّد عبر واتساب. الضغط على الزر لا يعني إتمام الدفع. لا نطلب أبداً كلمات السر أو رموز OTP.</p></div>`;
}
function printProfile(r) {
  T.printDoc('ملفّي النفسي', T.sheetHead('اختبار القناع والقيم: ' + r.prof[1], ['ACT', 'نقاط القوة', 'القيم', 'استكشافي']) +
    `<div style="max-width:120mm;margin:auto">${radar(r.str, 340)}</div><h2>نقاط القوة</h2><table>${r.str.slice().sort((a, b) => b.v - a.v).map(d => `<tr><td>${esc(d.name)}</td><td class="c">${d.v}%</td><td>${esc(d.use)}</td></tr>`).join('')}</table>
    <h2>القيم المختارة</h2><p>${r.vals.map(esc).join(' · ')}</p><h2>الأقنعة</h2><p>${r.masks.map(m => esc(m.w.mask) + ' ' + m.v + '%').join(' · ')}</p>
    <p style="font-size:11px;color:#4A5B6E">اختبار استكشافي، ليس تشخيصاً. مؤشر صدق الاستجابة: ${r.validity}%.</p>`, 'mask-values-profile');
}
}
