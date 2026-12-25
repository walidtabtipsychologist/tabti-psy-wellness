/* «ابنِ معنا»: constructive feedback space. No star rating: every remark comes with its reason and a suggestion. */
(function () {
const T = window.TW, { S, B, $, $$, esc, ic, V, after, HEX } = T;
S.webhooks = S.webhooks || {}; if (!('feedback' in S.webhooks)) S.webhooks.feedback = '';
const ROLES = [['client', 'مراجع / عميل', 'heart', 'orange'], ['pro', 'أخصائي نفسي', 'shield', 'purple'], ['student', 'طالب علم النفس', 'book', 'green'], ['public', 'مهتم بعلم النفس', 'bulb', 'blue']];
const NEEDS = ['جلسات جماعية أونلاين', 'ويبنارات ولقاءات مباشرة', 'تكوين وإشراف للمختصين', 'مقاييس واختبارات إضافية', 'كتب وكتيّبات جديدة', 'محتوى للأطفال والمراهقين', 'دروس فيديو قصيرة', 'تطبيق هاتف', 'محتوى بالفرنسية', 'لقاءات حضورية في وهران', 'برامج للأزواج', 'محتوى عن الإدمان'];
const BRICKS = 6;
const wall = () => `<svg class="bwall" viewBox="0 0 240 190" aria-hidden="true"><path d="M10 180H230" stroke="#C9DCEE" stroke-width="4" stroke-linecap="round"/>${[[20, 148], [90, 148], [160, 148], [55, 116], [125, 116], [90, 84]].map((p, i) => `<rect class="brk" data-i="${i}" x="${p[0]}" y="${p[1]}" width="62" height="28" rx="6" fill="${HEX[['blue', 'orange', 'green', 'purple', 'blue', 'orange'][i]]}"/>`).join('')}<g class="broof"><path d="M70 78 L121 40 L172 78" fill="none" stroke="#6D2077" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="121" cy="28" r="9" fill="#F39200"/></g></svg>`;

V.build = () => T.head('ابنِ معنا', 'ابنِ معنا', 'شاركنا ملاحظتك واقتراحك لنرفع جودة المنصة معاً.') + `
<section class="band bhero"><div class="wrap hgrid">
  <div class="rv"><span class="kicker">شريك لا ناقد</span><h2>كن بانياً معنا</h2>
    <p class="lead">حين نكتفي بذكر المشكلة نبقى عندها، وحين نقترح حلاً نصبح جزءاً من تجاوزها.</p>
    <p>رأيك يهمّنا، بما فيه الملاحظات الصعبة. نطلب منك فقط أن تُرفق كل ملاحظة بسببها واقتراحك لتحسينها، حتى نعمل عليها فعلاً. هكذا نبني معاً منصة بخدمات وجودة أعلى.</p>
    <div class="bsteps">${[['eye', 'لاحظ', 'ما الذي أفادك؟ ما الذي ينقص؟'], ['bulb', 'فسّر', 'لماذا؟ ما السبب؟'], ['layers', 'اقترح', 'كيف نحسّنه؟']].map((x, i) => `<div style="--n:${i}">${ic(x[0])}<b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div></div>
  <figure class="rv bfig">${wall()}<figcaption><b id="bpct">0%</b> من البناء… كل جزء تكتبه يضيف لبنة.</figcaption></figure>
</div></section>
<section class="band"><div class="wrap"><form id="bf" class="card bform" novalidate>
  <h3>1. من أنت؟</h3><div class="brole">${ROLES.map(r => `<label class="c-${r[3]}"><input type="radio" name="role" value="${r[0]}"><span>${ic(r[2])}${r[1]}</span></label>`).join('')}</div>
  <div class="grid two"><label>الاسم (اختياري)<input name="name" maxlength="60"></label><label>بريدك الإلكتروني<input name="email" type="email" maxlength="120" placeholder="name@example.com" dir="ltr"></label></div>
  <label class="bchk"><input type="checkbox" name="news"> أوافق على أن تراسلوني بالبريد عند إضافة خدمات جديدة (يمكنني إلغاء ذلك متى شئت).</label>
  <h3>2. ما الذي أفادك في المنصة؟</h3><textarea name="good" rows="2" maxlength="600" placeholder="مثال: صفحة التنفّس ساعدتني قبل النوم…"></textarea>
  <h3>3. ملاحظة تريد أن نحسّنها <small class="muted">(اختياري، لكن إن كتبتها أكمل السبب والاقتراح)</small></h3>
  <div class="btrio"><label><span>${ic('eye')} ما الذي لاحظته؟</span><textarea name="issue" rows="2" maxlength="500" placeholder="مثال: صعب أن أجد المقاييس من الهاتف"></textarea></label>
  <label><span>${ic('bulb')} لماذا يزعجك؟ ما السبب؟</span><textarea name="why" rows="2" maxlength="500" placeholder="مثال: القائمة طويلة والأزرار صغيرة"></textarea></label>
  <label><span>${ic('layers')} اقتراحك للحل</span><textarea name="fix" rows="2" maxlength="500" placeholder="مثال: زر بحث كبير في أعلى الصفحة"></textarea></label></div>
  <p class="berr" id="btrio-err" hidden>الملاحظة وحدها لا تكفي: أضف السبب واقتراحك للحل حتى نستطيع العمل عليها 🌱</p>
  <h3>4. ما الذي تحتاجه منا مستقبلاً؟ <small class="muted">(اختر ما يناسبك)</small></h3>
  <div class="bneeds">${NEEDS.map((n, i) => `<label style="--n:${i}"><input type="checkbox" name="needs" value="${esc(n)}"><span>${esc(n)}</span></label>`).join('')}</div>
  <h3>5. كيف تتخيّل خدماتنا بعد سنة؟</h3><textarea name="future" rows="3" maxlength="800" placeholder="صف المنصة أو الخدمة التي تتمنّى أن تجدها عندنا…"></textarea>
  <p class="berr" id="bf-err" hidden></p>
  <div class="row"><button class="btn o" type="submit">${ic('layers')} أضف لبنتك</button><span class="small muted">لا نشارك بريدك مع أي جهة.</span></div>
</form><div id="bdone" hidden></div></div></section>`;

after.build = () => {
  const f = $('#bf'); if (!f) return;
  const parts = () => { const d = new FormData(f); return [d.get('role'), (d.get('good') || '').trim(), (d.get('issue') || '').trim() && (d.get('fix') || '').trim(), d.getAll('needs').length, (d.get('future') || '').trim(), (d.get('email') || '').trim()].filter(Boolean).length; };
  let last = 0;
  const paint = () => {
    const n = Math.min(BRICKS, parts());
    $$('.brk').forEach(b => b.classList.toggle('on', +b.dataset.i < n));
    $('.broof').classList.toggle('on', n >= BRICKS);
    $('#bpct').textContent = Math.round(n / BRICKS * 100) + '%';
    if (n > last) T.sfx && T.sfx(n >= BRICKS ? 'chime' : 'pop');
    last = n;
  };
  f.addEventListener('input', paint); f.addEventListener('change', paint); paint();
  f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f), g = k => (d.get(k) || '').trim();
    const err = $('#bf-err'), te = $('#btrio-err'); err.hidden = true; te.hidden = true;
    const trio = [g('issue'), g('why'), g('fix')];
    if (trio.some(Boolean) && !trio.every(Boolean)) { te.hidden = false; te.scrollIntoView({ behavior: 'smooth', block: 'center' }); T.sfx && T.sfx('soft'); return; }
    if (!d.get('role')) { err.textContent = 'اختر من أنت (مراجع، أخصائي، طالب، مهتم).'; err.hidden = false; return; }
    if (!g('good') && !trio[0] && !d.getAll('needs').length && !g('future')) { err.textContent = 'اكتب ولو فكرة واحدة أو اختر حاجة من القائمة.'; err.hidden = false; return; }
    const em = g('email'); if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { err.textContent = 'تحقّق من البريد الإلكتروني.'; err.hidden = false; return; }
    if (d.get('news') && !em) { err.textContent = 'لكي نراسلك، أضف بريدك الإلكتروني.'; err.hidden = false; return; }
    const role = (ROLES.find(r => r[0] === d.get('role')) || [])[1];
    const rec = { role, name: g('name'), email: em, news: !!d.get('news'), good: g('good'), issue: trio[0], why: trio[1], fix: trio[2], needs: d.getAll('needs'), future: g('future'), at: new Date().toISOString() };
    const all = T.store.get('build') || []; all.push(rec); T.store.set('build', all.slice(-20));
    T.hook('feedback', rec);
    const txt = ['اقتراح لتطوير منصة Tabti Psy Wellness', 'الصفة: ' + role, rec.name && 'الاسم: ' + rec.name, rec.email && 'البريد: ' + rec.email + (rec.news ? ' (يوافق على المراسلة)' : ''), rec.good && 'ما أفادني: ' + rec.good, rec.issue && 'ملاحظة: ' + rec.issue, rec.why && 'السبب: ' + rec.why, rec.fix && 'اقتراحي: ' + rec.fix, rec.needs.length && 'أحتاج: ' + rec.needs.join('، '), rec.future && 'كيف أتخيّل خدماتكم: ' + rec.future].filter(Boolean).join('\n');
    f.hidden = true; const done = $('#bdone'); done.hidden = false;
    done.innerHTML = `<div class="card bthanks"><div class="bbadge">${ic('layers')}</div><h2>شكراً يا شريكنا في البناء</h2><p>${S.webhooks.feedback ? 'وصلتنا اقتراحاتك.' : 'حُفظت اقتراحاتك. أرسلها لنا برسالة على إنستغرام لتصلنا مباشرة:'} سنعمل عليها ونعلمك عند إضافة ما طلبته.</p>
      <pre class="btxt" dir="rtl">${esc(txt)}</pre>
      <div class="row" style="justify-content:center"><button class="btn o" type="button" id="bsend">${ic('ig')} انسخ وأرسل عبر إنستغرام</button><a class="btn ghost" href="#tree" data-home>${ic('arrow')} عُد إلى خريطة المنصة</a></div></div>`;
    $('#bsend').onclick = () => { T.copyText(txt); setTimeout(() => window.open(T.IG_DM, '_blank', 'noopener'), 400); };
    $('[data-home]').onclick = e2 => { e2.preventDefault(); location.hash = '#home'; setTimeout(() => { const t = $('#tree'); t && t.scrollIntoView({ behavior: 'smooth' }); }, 400); };
    T.sfx && T.sfx('unlock'); done.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
};

/* entry points: home closing band + footer link */
const ph = V.home;
V.home = () => ph().replace('<section class="band tend">', `<section class="band bband"><div class="wrap card rv bcall"><div class="bmini">${wall()}</div><div><span class="kicker">ابنِ معنا</span><h2 style="margin:4px 0">لا تكن ناقداً فقط… كن شريكاً في البناء</h2><p class="muted" style="margin:0 0 12px">شاركنا ما أفادك، ما ينقصك، واقتراحك لتحسينه، لنبني معاً منصة بخدمات وجودة أعلى.</p><a class="btn pu" href="#build">${ic('layers')} شاركنا اقتراحك</a></div></div></section><section class="band tend">`);
})();
