/* Tabti Psy Wellness — light educational games & quizzes with points and badges */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, HEX = T.HEX, COLORS = T.COLORS;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BADGES = [[50, 'مستكشف', 'blue'], [150, 'متعلّم نشيط', 'green'], [300, 'خبير الوعي النفسي', 'purple'], [600, 'سفير Tabti Psy Wellness', 'orange']];
const xp = () => T.store.get('xp') || 0;
function addXP(n) { const before = xp(), now = before + n; T.store.set('xp', now); const b = BADGES.find(b => before < b[0] && now >= b[0]); if (b) { T.sfx('unlock'); T.toast('شارة جديدة: ' + b[1]); } paintXP(); }
function paintXP() { const el = $('#xpbox'); if (!el) return; const v = xp(), nx = BADGES.find(b => v < b[0]); el.innerHTML = `<div class="row" style="justify-content:space-between"><b>نقاطك: <span class="big" style="font-size:30px">${v}</span></b><div class="tags">${BADGES.filter(b => v >= b[0]).map(b => `<span class="tag c c-${b[2]}">${ic('shield')} ${b[1]}</span>`).join('') || '<span class="tag">لا شارات بعد</span>'}</div></div>${nx ? `<div class="bar" style="margin-top:10px"><i style="width:${Math.round(v / nx[0] * 100)}%;background:${HEX[nx[2]]}"></i></div><p class="small muted" style="margin:6px 0 0">${nx[0] - v} نقطة حتى شارة «${nx[1]}»</p>` : ''}`; }

const QUIZ = [
  ['من صاحب نظرية التعلّق؟', ['جون بولبي', 'سيغموند فرويد', 'بي. إف. سكينر', 'جان بياجيه'], 'وصف بولبي التعلّق كحاجة أساسية للأمان، وطوّرت أينسورث تجربة «الموقف الغريب».'],
  ['ما الذي يُبقي القلق حيّاً على المدى البعيد؟', ['التجنّب', 'التعرّض التدريجي', 'التنفّس البطيء', 'تسمية الشعور'], 'التجنّب يريح لحظياً لكنه يمنع الدماغ من تعلّم أن الموقف محتمل.'],
  ['من أين يُفرز الكورتيزول؟', ['قشرة الغدة الكظرية', 'الغدة الدرقية', 'البنكرياس', 'الغدة الصنوبرية'], 'يُفرز عبر محور الوطاء–النخامية–الكظر (HPA).'],
  ['ما المدة الدنيا لنوبة الاكتئاب الجسيم في DSM-5؟', ['أسبوعان', 'ثلاثة أيام', 'ستة أشهر', 'سنتان'], 'خمسة أعراض أو أكثر لمدة أسبوعين على الأقل، مع تأثّر وظيفي.'],
  ['ما العلاج الأكثر دعماً بالأدلة للوسواس القهري؟', ['التعرّض ومنع الاستجابة (ERP)', 'تفسير الأحلام', 'الرفلكسولوجي', 'الطمأنة المتكرّرة'], 'ERP يُمارس تدريجياً مع مختص؛ الطمأنة المتكرّرة تُبقي الوسواس.'],
  ['«أخطأت مرة، إذن أنا فاشل في كل شيء» — أيّ تشوّه معرفي؟', ['التعميم المفرط', 'قراءة الأفكار', 'الشخصنة', 'التفكير العاطفي'], 'استنتاج قاعدة عامة من حدث واحد.'],
  ['ما معدّل التنفّس المرتبط بأكبر تقلّب في نبض القلب تقريباً؟', ['6 أنفاس في الدقيقة', '12 نفساً في الدقيقة', '20 نفساً في الدقيقة', '30 نفساً في الدقيقة'], 'تُسمّى منطقة الرنين، ويُستعمل فيها التدريب بالارتجاع الحيوي.'],
  ['ما هدف العلاج بالقبول والالتزام (ACT)؟', ['المرونة النفسية والتصرّف وفق القيم', 'إزالة الأفكار السلبية نهائياً', 'تحليل الطفولة فقط', 'تجنّب المشاعر المؤلمة'], 'لا يحارب الأفكار، بل يغيّر علاقتنا بها.'],
  ['ما قناع جرح الهجر في لغة جروح الطفولة؟', ['المتعلّق', 'الهارب', 'المسيطر', 'الصارم'], 'الهارب للرفض، المضحّي للإذلال، المسيطر للخيانة، الصارم للظلم.'],
  ['ما الذي ربطته دراسة ACE (1998)؟', ['تجارب الطفولة السلبية بمخاطر صحية لاحقة', 'الذكاء بترتيب الولادة', 'النوم بالذاكرة فقط', 'الشخصية بالأبراج'], 'وجدت علاقة متدرّجة بين عدد التجارب والمخاطر الصحية.'],
  ['بماذا يُقاس الاتساق الداخلي للمقياس غالباً؟', ['معامل ألفا لكرونباخ', 'الوسيط', 'المنوال', 'الانحراف المعياري وحده'], 'قيمة 0.70 فأكثر تُعدّ مقبولة غالباً.'],
  ['ما الذي يميّز EMDR؟', ['التحفيز الثنائي أثناء معالجة الذكرى', 'التنويم العميق', 'الأدوية', 'الصمت الكامل'], 'بروتوكول منظّم يُطبّق مع معالج مدرّب.']
];
const DIST = ['كل شيء أو لا شيء', 'قراءة الأفكار', 'التنبّؤ السلبي', 'التهويل', 'عبارات «يجب»', 'الشخصنة', 'التفكير العاطفي', 'التعميم المفرط'];
const THOUGHTS = [['إذا لم أحصل على العلامة الكاملة فأنا فاشل.', 0], ['أكيد يظنّني غبياً لأنه لم يبتسم لي.', 1], ['سأفشل في المقابلة غداً، أنا متأكد.', 2], ['إذا تأخرت دقيقة سيطردونني وتنهار حياتي.', 3], ['يجب أن أكون قوياً دائماً ولا أبكي أبداً.', 4], ['ابني رسب بسببي أنا وحدي.', 5], ['أشعر بالذنب، إذن أنا مخطئ حتماً.', 6], ['لن أنجح أبداً في أي علاقة.', 7], ['لم يردّ على رسالتي، إذن هو غاضب مني.', 1], ['إمّا أن يكون العرض مثالياً أو لا داعي له.', 0], ['أشعر أنني غير محبوب، إذن لا أحد يحبني.', 6], ['زميلي متجهّم اليوم، لا بد أنني فعلت شيئاً.', 5]];
const PAIRS = [['التعلّق الآمن', 'أرتاح للقرب ولا أذعر من الوحدة'], ['ERP', 'تعرّض تدريجي دون طقوس'], ['الكورتيزول', 'هرمون الضغط الأبطأ'], ['اللوزة الدماغية', 'كاشف الخطر السريع'], ['ACT', 'المرونة والتصرّف وفق القيم'], ['التنشيط السلوكي', 'الفعل يسبق الرغبة']];

V.games = () => T.head('ألعاب ومسابقات نفسية', '<a href="#tools">الأدوات</a> / الألعاب', 'تعلّم وأنت تلعب: اجمع النقاط، افتح الشارات، واختبر معلوماتك في علم النفس.') +
  `<section class="band" style="padding-top:22px"><div class="wrap"><div class="card" id="xpbox"></div>
  <div class="grid" style="margin-top:18px">${[['gquiz', 'bulb', 'blue', 'مسابقة الوعي النفسي', '8 أسئلة عشوائية مع شرح · 10 نقاط لكل إجابة'], ['gdist', 'pulse', 'orange', 'صيّاد التشوّهات المعرفية', '60 ثانية: صنّف الأفكار · 5 نقاط لكل إجابة'], ['gmem', 'grid', 'green', 'ذاكرة المفاهيم', 'طابق المصطلح بمعناه · 30 نقطة']].map(g => `<button class="card" data-game="${g[0]}" type="button" style="text-align:right;font:inherit;cursor:pointer">${icBox(g[1], g[2])}<h3>${g[3]}</h3><p class="small muted">${g[4]}</p></button>`).join('')}</div>
  <div id="gstage" style="margin-top:20px"></div><p class="note" style="margin-top:14px">النقاط والشارات محفوظة على جهازك فقط.</p></div></section>`;
after.games = () => { paintXP(); $$('[data-game]').forEach(b => b.onclick = () => ({ gquiz, gdist, gmem })[b.dataset.game]()); };

function stage(html) { const s = $('#gstage'); s.innerHTML = `<div class="card gstage">${html}</div>`; s.scrollIntoView({ behavior: 'smooth', block: 'start' }); return s; }
function gquiz() {
  const qs = shuffle(QUIZ).slice(0, 8); let i = 0, sc = 0;
  const show = () => {
    if (i >= qs.length) { addXP(sc * 10); T.sfx('chime'); stage(`<h2>النتيجة: ${sc} / ${qs.length}</h2><p>${sc >= 7 ? 'ممتاز! معرفة نفسية قوية.' : sc >= 4 ? 'جيد جداً، واصل التعلّم في الموسوعة.' : 'بداية جيدة؛ الموسوعة والدماغ والجسد في انتظارك.'}</p><div class="row"><button class="btn p" id="again" type="button">العب مجدداً</button><a class="btn ghost" href="#articles">اقرأ الموسوعة</a></div>`); $('#again').onclick = gquiz; return; }
    const [q, opts, why] = qs[i], order = shuffle(opts.map((o, k) => [o, k]));
    const s = stage(`<div class="row" style="justify-content:space-between"><span class="tag">سؤال ${i + 1} / ${qs.length}</span><span class="tag c c-green">النتيجة ${sc}</span></div><h3 style="margin-top:12px">${esc(q)}</h3><div class="opts" style="grid-template-columns:1fr">${order.map(o => `<button class="nopt" data-k="${o[1]}" type="button"><span>${esc(o[0])}</span></button>`).join('')}</div><p class="gwhy"></p>`);
    $$('.nopt', s).forEach(b => b.onclick = () => {
      const ok = b.dataset.k === '0'; if (ok) sc++; T.sfx(ok ? 'chime' : 'soft');
      $$('.nopt', s).forEach(x => { x.disabled = true; if (x.dataset.k === '0') x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      $('.gwhy', s).innerHTML = `<b>${ok ? 'صحيح!' : 'ليس تماماً.'}</b> ${esc(why)} <button class="btn sm p" id="nx" type="button" style="margin-inline-start:8px">التالي</button>`; $('#nx').onclick = () => { i++; show(); };
    });
  }; show();
}
function gdist() {
  const items = shuffle(THOUGHTS); let i = 0, sc = 0, left = 60, tm;
  const end = () => { clearInterval(tm); addXP(sc * 5); T.sfx('chime'); stage(`<h2>انتهى الوقت! صنّفت ${sc} فكرة بشكل صحيح</h2><p>التقاط التشوّه هو الخطوة الأولى في إعادة البناء المعرفي.</p><div class="row"><button class="btn o" id="again" type="button">العب مجدداً</button><a class="btn ghost" href="#worksheets">سجل الأفكار A4</a></div>`); $('#again').onclick = gdist; };
  const show = () => {
    if (i >= items.length) return end();
    const [t, k] = items[i], opts = shuffle([k].concat(shuffle(DIST.map((_, j) => j).filter(j => j !== k)).slice(0, 3)));
    const s = stage(`<div class="row" style="justify-content:space-between"><span class="tag c c-orange" id="tleft">${left} ث</span><span class="tag c c-green">${sc} نقطة</span></div><div class="bar" style="margin:10px 0"><i id="tb" style="width:${left / 60 * 100}%;background:#F39200"></i></div><blockquote class="qt">«${esc(t)}»</blockquote><div class="opts">${opts.map(o => `<button class="nopt" data-k="${o}" type="button"><span>${esc(DIST[o])}</span></button>`).join('')}</div>`);
    $$('.nopt', s).forEach(b => b.onclick = () => { const ok = +b.dataset.k === k; if (ok) sc++; T.sfx(ok ? 'pop' : 'soft'); b.classList.add(ok ? 'right' : 'wrong'); setTimeout(() => { i++; show(); }, 380); });
  };
  tm = setInterval(() => { left--; const a = $('#tleft'), b = $('#tb'); if (!a) return clearInterval(tm); a.textContent = left + ' ث'; b.style.width = (left / 60 * 100) + '%'; if (left <= 0) end(); }, 1000);
  show();
}
function gmem() {
  const cards = shuffle(PAIRS.flatMap((p, i) => [{ i, t: p[0], a: 1 }, { i, t: p[1], a: 0 }])); let open = [], found = 0, moves = 0;
  const s = stage(`<div class="row" style="justify-content:space-between"><b>طابق كل مصطلح بمعناه</b><span class="tag" id="mv">0 محاولة</span></div><div class="mem">${cards.map((c, k) => `<button class="mc" data-k="${k}" type="button" aria-label="بطاقة"><span>${esc(c.t)}</span></button>`).join('')}</div>`);
  $$('.mc', s).forEach(b => b.onclick = () => {
    if (b.classList.contains('up') || open.length === 2) return; b.classList.add('up'); T.sfx('tick'); open.push(b);
    if (open.length === 2) { moves++; $('#mv').textContent = moves + ' محاولة'; const [a, c] = open.map(x => cards[+x.dataset.k]);
      if (a.i === c.i && a.a !== c.a) { open.forEach(x => x.classList.add('ok')); open = []; found++; T.sfx('chime'); if (found === PAIRS.length) { addXP(30); setTimeout(() => { s.insertAdjacentHTML('beforeend', `<div class="result" style="margin-top:14px"><b>أحسنت! أنهيت اللعبة في ${moves} محاولة (+30 نقطة).</b> <button class="btn sm g" id="again" type="button">العب مجدداً</button></div>`); $('#again').onclick = gmem; }, 400); } }
      else setTimeout(() => { open.forEach(x => x.classList.remove('up')); open = []; }, 900); }
  });
}
/* expose games in tools */
const ot = V.tools; V.tools = () => ot().replace('</div></section>', `<a class="card rv" href="#games">${icBox('bulb', 'orange')}<h3>ألعاب ومسابقات</h3><p class="small muted">نقاط وشارات وتعلّم ممتع</p></a></div></section>`);
T.S.personas.find(p => p.id === 'for-public').links.push(['games', 'ألعاب ومسابقات نفسية']);
}
