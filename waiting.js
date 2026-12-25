/* Digital waiting room: relaxation + executive-function training games, tuned by age group */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
const AGE = { child: { n: 'أطفال (6–11)', stim: 2600, isi: 700, trials: 12, back: 1, grid: 9 }, teen: { n: 'مراهقون (12–17)', stim: 1900, isi: 550, trials: 16, back: 1, grid: 16 }, adult: { n: 'بالغون (18+)', stim: 1500, isi: 450, trials: 20, back: 2, grid: 25 } };
const age = () => AGE[T.store.get('age')] ? T.store.get('age') : 'adult';
const COL = [['أحمر', '#D64545'], ['أزرق', '#1B5E91'], ['أخضر', '#4E9A2E'], ['أصفر', '#E0A800']];
const GAMES = [
  { k: 'stroop', t: 'ستروب: لون الحبر', f: 'كفّ الاستجابة والانتباه الانتقائي', c: 'purple', i: 'eye', how: 'تظهر كلمة لون مكتوبة بلون آخر. اضغط على <b>لون الحبر</b> وليس على الكلمة المكتوبة.' },
  { k: 'gonogo', t: 'انطلق / توقّف', f: 'كفّ الاستجابة', c: 'green', i: 'pulse', how: 'اضغط بسرعة عندما تظهر الدائرة <b style="color:#4E9A2E">الخضراء</b>، ولا تضغط أبداً عند الدائرة <b style="color:#D64545">الحمراء</b>.' },
  { k: 'nback', t: 'الذاكرة العاملة (N-back)', f: 'الذاكرة العاملة', c: 'blue', i: 'layers', how: 'تظهر رموز واحداً بعد الآخر. اضغط «مطابق» إذا كان الرمز مثل الرمز الذي ظهر قبل <b id="nbn"></b>.' },
  { k: 'switch', t: 'بدّل القاعدة', f: 'المرونة المعرفية', c: 'orange', i: 'compass', how: 'إذا ظهرت كلمة <b>لون</b> فاختر حسب اللون، وإذا ظهرت كلمة <b>شكل</b> فاختر حسب الشكل. القاعدة تتغيّر!' },
  { k: 'search', t: 'جد المختلف', f: 'الانتباه الانتقائي وتحديد الأنماط', c: 'blue', i: 'search', how: 'كل الرموز متشابهة إلا واحداً. اعثر عليه واضغط عليه بأسرع ما يمكن.' }
];

V.waiting = () => {
  const a = age(), best = T.store.get('ef') || {};
  return T.head('قاعة الانتظار الرقمية: استرخِ ودرّب دماغك', 'قاعة الانتظار', 'تمارين استرخاء وألعاب قصيرة لتدريب الانتباه والذاكرة العاملة والمرونة وكفّ الاستجابة، مضبوطة حسب العمر.') + `
<section class="band" style="padding-top:18px"><div class="wrap">
  <div class="agesel" role="radiogroup" aria-label="الفئة العمرية">${Object.entries(AGE).map(([k, v]) => `<button type="button" role="radio" aria-checked="${k === a}" data-age="${k}" class="${k === a ? 'on' : ''}">${ic(k === 'child' ? 'heart' : k === 'teen' ? 'bulb' : 'pulse')} ${v.n}</button>`).join('')}</div>
  <div class="wrgrid">
    <div class="card wrrelax"><h3>${ic('wind')} استرخِ قبل أن تبدأ</h3><div class="bball" id="bball"><span id="bbt">اضغط للبدء</span></div><p class="small muted center" style="margin:6px 0 10px">شهيق 5 ثوانٍ · زفير 5 ثوانٍ</p><div class="row" style="justify-content:center"><a class="btn ghost sm" href="#breathe">${ic('wind')} أداة التنفّس</a><a class="btn ghost sm" href="#audio">التمارين الموجّهة</a></div></div>
    <div class="efgames">${GAMES.map((g, i) => `<button type="button" class="efg c-${g.c}" data-g="${g.k}" style="--n:${i};--c:${HEX[g.c]}"><span class="tbi">${ic(g.i)}</span><b>${g.t}</b><small>${g.f}</small>${best[g.k] ? `<span class="efbest">أفضل: ${best[g.k].acc}%</span>` : ''}</button>`).join('')}</div>
  </div>
  <div id="efstage" class="card efstage" hidden></div>
  <p class="small muted" style="margin-top:14px">هذه ألعاب تدريب وترفيه مفيدة في أوقات الانتظار وللمتابعة المنزلية، وليست اختبارات تشخيصية للوظائف التنفيذية.</p>
</div></section>`;
};

let run = { stop: () => { } };
function stage(g) {
  run.stop(); const a = AGE[age()], box = $('#efstage'); box.hidden = false; box.style.setProperty('--c', HEX[g.c]);
  box.innerHTML = `<div class="row" style="justify-content:space-between"><h2 style="margin:0">${ic(g.i)} ${g.t}</h2><span class="tag c c-${g.c}">${AGE[age()].n}</span></div><p class="efhow">${g.how}</p><div class="row"><button class="btn o" id="efgo" type="button">ابدأ</button><button class="btn ghost sm" id="efx" type="button">إغلاق</button></div><div id="efarea" class="efarea"></div>`;
  const nb = $('#nbn', box); if (nb) nb.textContent = a.back === 1 ? 'خطوة واحدة' : 'خطوتين';
  $('#efx').onclick = () => { run.stop(); box.hidden = true; };
  $('#efgo').onclick = () => { $('#efgo').disabled = true; ENG[g.k](a, $('#efarea'), res => finish(g, res)); };
  box.scrollIntoView({ behavior: 'smooth', block: 'start' }); T.sfx && T.sfx('whoosh');
}
function finish(g, r) {
  const acc = Math.round(r.ok / r.n * 100), rt = r.rts.length ? Math.round(r.rts.reduce((x, y) => x + y, 0) / r.rts.length) : 0;
  const best = T.store.get('ef') || {}; const prev = best[g.k]; if (!prev || acc > prev.acc || (acc === prev.acc && rt < prev.rt)) best[g.k] = { acc, rt, age: age(), at: new Date().toISOString() }; T.store.set('ef', best);
  T.hook('exercises', { kind: 'ef-game', game: g.k, age: age(), accuracy: acc, meanRT: rt, trials: r.n });
  const msg = acc >= 90 ? 'ممتاز! جرّب الفئة الأعلى إن أردت تحدّياً أكبر.' : acc >= 70 ? 'أداء جيد. التدريب المنتظم يحسّن السرعة والدقة.' : 'بداية جيدة. خذ نفساً عميقاً وأعد المحاولة بهدوء.';
  $('#efarea').innerHTML = `<div class="efres"><div><b>${acc}%</b><span>الدقّة</span></div><div><b>${rt ? rt + ' ms' : '—'}</b><span>متوسط زمن الاستجابة</span></div><div><b>${r.ok}/${r.n}</b><span>إجابات صحيحة</span></div></div><p class="center">${msg}</p>`;
  $('#efgo').disabled = false; $('#efgo').textContent = 'العب مرة أخرى'; T.sfx && T.sfx(acc >= 70 ? 'chime' : 'soft');
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
/* generic trial runner: show(i) renders a trial, returns {answer handler}; times out after stim */
function trials(a, area, n, make, done) {
  let i = 0, ok = 0, rts = [], timer = 0, live = true;
  run = { stop: () => { live = false; clearTimeout(timer); } };
  const next = () => {
    if (!live) return; if (i >= n) { run.stop(); return done({ ok, n, rts }); }
    const t0 = performance.now(); let answered = false;
    const judge = correct => { if (answered || !live) return; answered = true; clearTimeout(timer); if (correct) { ok++; rts.push(performance.now() - t0); } fb(area, correct); i++; timer = setTimeout(next, a.isi); };
    make(i, judge, () => judge(null));
    timer = setTimeout(() => tr.timeout(), a.stim);
    const tr = { timeout: () => { if (answered) return; const v = area._onTimeout ? area._onTimeout() : false; judge(v); } };
  };
  next();
}
function fb(area, ok) { area.classList.remove('good', 'bad'); void area.offsetWidth; area.classList.add(ok ? 'good' : 'bad'); T.sfx && T.sfx(ok ? 'tick' : 'fall'); }
const ENG = {
  stroop(a, area, done) {
    trials(a, area, a.trials, (i, judge) => {
      const w = pick(COL), congruent = Math.random() < .3, ink = congruent ? w : pick(COL.filter(c => c !== w));
      area._onTimeout = () => false;
      area.innerHTML = `<div class="efword" style="color:${ink[1]}">${w[0]}</div><div class="efbtns">${shuffle(COL.slice()).map(c => `<button type="button" data-c="${c[0]}" style="--b:${c[1]}">${c[0]}</button>`).join('')}</div>`;
      $$('[data-c]', area).forEach(b => b.onclick = () => judge(b.dataset.c === ink[0]));
    }, done);
  },
  gonogo(a, area, done) {
    trials(a, area, a.trials + 6, (i, judge) => {
      const go = Math.random() < .7;
      area._onTimeout = () => !go; /* withholding on red is correct */
      area.innerHTML = `<button type="button" class="efdot" style="background:${go ? '#4E9A2E' : '#D64545'}" aria-label="${go ? 'أخضر' : 'أحمر'}"></button><p class="small muted center">اضغط على الدائرة الخضراء فقط</p>`;
      $('.efdot', area).onclick = () => judge(go);
    }, done);
  },
  nback(a, area, done) {
    const SYM = a.back === 1 ? ['★', '●', '▲', '■'] : ['★', '●', '▲', '■', '◆', '♥'], seq = []; const n = a.trials + a.back;
    trials(a, area, n, (i, judge) => {
      const match = i >= a.back && Math.random() < .35, s = match ? seq[i - a.back] : pick(SYM.filter(x => i < a.back || x !== seq[i - a.back]));
      seq.push(s); const isMatch = i >= a.back && s === seq[i - a.back];
      area._onTimeout = () => !isMatch;
      area.innerHTML = `<div class="efsym">${s}</div><div class="efbtns"><button type="button" data-m="1" style="--b:${HEX.blue}">مطابق</button></div><p class="small muted center">لا تضغط إذا لم يكن مطابقاً · ${i + 1}/${n}</p>`;
      $('[data-m]', area).onclick = () => judge(isMatch);
    }, done);
  },
  switch(a, area, done) {
    const SH = [['دائرة', '●'], ['مربّع', '■']], CC = [COL[1], COL[0]];
    trials(a, area, a.trials, (i, judge) => {
      const rule = Math.random() < .5 ? 'لون' : 'شكل', sh = pick(SH), cc = pick(CC);
      area._onTimeout = () => false;
      const opts = rule === 'لون' ? CC.map(c => [c[0], c[0] === cc[0], c[1]]) : SH.map(s => [s[0], s[0] === sh[0], HEX.navy || '#173B5C']);
      area.innerHTML = `<div class="efrule">القاعدة: <b>${rule}</b></div><div class="efsym" style="color:${cc[1]}">${sh[1]}</div><div class="efbtns">${opts.map(o => `<button type="button" data-ok="${o[1] ? 1 : 0}" style="--b:${o[2]}">${o[0]}</button>`).join('')}</div>`;
      $$('[data-ok]', area).forEach(b => b.onclick = () => judge(b.dataset.ok === '1'));
    }, done);
  },
  search(a, area, done) {
    const PAIRS = [['◐', '◑'], ['▲', '▼'], ['E', 'F'], ['ب', 'ت'], ['6', '9'], ['◧', '◨']];
    trials(Object.assign({}, a, { stim: a.stim * 3 }), area, Math.round(a.trials / 2), (i, judge) => {
      const p = pick(PAIRS), k = Math.floor(Math.random() * a.grid), side = Math.sqrt(a.grid);
      area._onTimeout = () => false;
      area.innerHTML = `<div class="efsgrid" style="grid-template-columns:repeat(${side},1fr)">${Array.from({ length: a.grid }, (_, j) => `<button type="button" data-j="${j}">${j === k ? p[1] : p[0]}</button>`).join('')}</div>`;
      $$('[data-j]', area).forEach(b => b.onclick = () => judge(+b.dataset.j === k));
    }, done);
  }
};

after.waiting = () => {
  $('.agesel').onclick = e => { const b = e.target.closest('[data-age]'); if (!b) return; T.store.set('age', b.dataset.age); T.sfx && T.sfx('pop'); run.stop(); T.route(); };
  $('.efgames').onclick = e => { const b = e.target.closest('[data-g]'); if (b) stage(GAMES.find(g => g.k === b.dataset.g)); };
  let bt = 0, on = false; const ball = $('#bball');
  ball.onclick = () => {
    on = !on; clearInterval(bt); ball.classList.toggle('on', on); if (!on) { $('#bbt').textContent = 'اضغط للبدء'; return; }
    $('#bbt').textContent = 'شهيق…'; ball.classList.remove('ex'); bt = setInterval(() => { ball.classList.toggle('ex'); $('#bbt').textContent = ball.classList.contains('ex') ? 'زفير…' : 'شهيق…'; }, 5000);
  };
  window.addEventListener('hashchange', () => { run.stop(); clearInterval(bt); }, { once: true });
};
})();
