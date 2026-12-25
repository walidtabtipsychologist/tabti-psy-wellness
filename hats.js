/* Tabti Psy Wellness — قبعات التفكير الست (de Bono, 1985) inside art therapy: guided hat tour with art prompts, family "draw a hat" game, local save, A4 print */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;
const HATS = [
  { k: 'blue', n: 'الأزرق', role: 'التنظيم والقيادة', c: '#1B5E91', t: '#fff',
    a: ['ما الموقف أو القرار الذي أريد أن أفكّر فيه؟', 'ما الذي أريد أن أخرج به في النهاية؟'], k2: ['على ماذا نريد أن نفكّر اليوم؟'],
    art: 'ارسم خريطة صغيرة: الموقف في الوسط، وستّ طرق تخرج منه.' },
  { k: 'white', n: 'الأبيض', role: 'الحقائق والمعلومات', c: '#F4F7FB', t: '#13263A',
    a: ['ماذا أعرف بالضبط؟ (حقائق، لا آراء)', 'ما المعلومة التي تنقصني، وكيف أحصل عليها؟'], k2: ['ماذا حدث بالضبط؟'],
    art: 'ارسم الموقف كما تلتقطه كاميرا: ما يُرى فقط، بلا تعليق.' },
  { k: 'red', n: 'الأحمر', role: 'المشاعر والحدس', c: '#E2574C', t: '#fff',
    a: ['بماذا أشعر الآن تجاه هذا الموقف؟ (كلمة أو كلمتان)', 'أين أحسّ بهذا الشعور في جسدي؟'], k2: ['بماذا تشعر؟ هل أنت حزين، غاضب، خائف، فرحان؟'],
    art: 'ارسم شعورك بلون وشكل فقط، دون كلمات. لا يحتاج أن يكون جميلاً.' },
  { k: 'yellow', n: 'الأصفر', role: 'الإيجابيات والفرص', c: '#F6C93E', t: '#13263A',
    a: ['ما الشيء الجيد أو الممكن في هذا الموقف؟', 'ما الذي قد أتعلّمه أو أكسبه؟'], k2: ['ما الشيء الجميل أو المفيد هنا؟'],
    art: 'ارسم شمساً صغيرة، واكتب في أشعّتها الأشياء التي قد تنجح.' },
  { k: 'black', n: 'الأسود', role: 'الحذر الواقعي', c: '#2A3042', t: '#fff',
    a: ['ما الذي قد لا ينجح؟ ما المخاطر الحقيقية؟', 'كيف أستعدّ لها أو أقلّل منها؟'], k2: ['ما الذي يجب أن ننتبه له؟'],
    art: 'ارسم مظلّة: تحتها الأخطار الواقعية، وعلى قماشها ما يحميك منها.',
    note: 'القبعة السوداء حذر واقعي، وليست «تهويلاً». إن وجدت نفسك تتوقّع الأسوأ دائماً، فهذا فخّ تفكير نعمل عليه في العلاج المعرفي السلوكي.' },
  { k: 'green', n: 'الأخضر', role: 'الإبداع والبدائل', c: '#5B9E38', t: '#fff',
    a: ['ما ثلاث أفكار جديدة، حتى لو بدت غريبة؟', 'لو كان صديقي في موقفي، ماذا كنت سأقترح عليه؟'], k2: ['ما أفكارك الجديدة؟ حتى الأفكار المضحكة مقبولة!'],
    art: 'ارسم شجرة: كل غصن فكرة جديدة. لا تحذف أيّ غصن الآن.' },
  { k: 'blue2', n: 'الأزرق (الخاتمة)', role: 'القرار والخطوة التالية', c: '#1B5E91', t: '#fff',
    a: ['ماذا تعلّمت من القبعات الخمس؟', 'ما خطوتي التالية الصغيرة، ومتى سأقوم بها؟'], k2: ['ماذا سنفعل الآن؟'],
    art: 'ارسم سهماً كبيراً، واكتب عليه خطوتك القادمة.' }
];
const GAME = ['صديقك لم يدعُك إلى عيد ميلاده', 'حصلت على علامة أقل مما توقّعت', 'العائلة تريد الانتقال إلى مدينة جديدة', 'أخوك أخذ لعبتك دون إذن', 'عُرض عليك عمل جديد بعيد عن البيت', 'نسيت موعداً مهماً', 'تريد أن تقول «لا» لطلب شخص تحبّه', 'تخاف من الكلام أمام القسم', 'هاتفك ضاع', 'تريد أن تبدأ هواية جديدة'];
const hatSvg = (c, s = 56, on) => `<svg viewBox="0 0 100 70" width="${s}" height="${s * .7}" aria-hidden="true"><path d="M24 50Q25 10 50 6Q75 10 76 50Z" fill="${c}" stroke="#2A3042" stroke-width="3"/><path d="M25 42H75V50H25Z" fill="#fff" opacity=".55"/><path d="M6 52Q50 70 94 52Q50 44 6 52Z" fill="${c}" stroke="#2A3042" stroke-width="3"/>${on ? '<circle cx="84" cy="14" r="11" fill="#5B9E38" stroke="#fff" stroke-width="3"/><path d="M79 14l4 4 7-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' : ''}</svg>`;
const KEY = 'hats_tour';
let S = store.get(KEY) || { sit: '', kids: false, a: {} }, cur = 0;
const save = () => store.set(KEY, S);
const done = h => (S.a[h.k] || []).some(x => (x || '').trim());

const section = () => `<section class="band" id="hats"><div class="wrap">
  <span class="kicker">العلاج بالفن · قبعات التفكير الست</span>
  <h2 style="margin:6px 0">ستّ قبعات… ستّ طرق لرؤية الموقف نفسه</h2>
  <p class="muted">أداة تفكير ابتكرها إدوارد دي بونو (1985): نلبس «قبعة» واحدة في كل مرة، فننظر إلى الموقف من زاوية واحدة واضحة. هنا نمزجها بالرسم والتلوين: لكل قبعة سؤال ونشاط فنّي صغير. مفيدة للقرارات، والخلافات العائلية، والمواقف التي «تدور» في الرأس.</p>
  <div class="hrow" role="tablist" aria-label="القبعات">${HATS.map((h, i) => `<button type="button" class="hbtn" data-hat="${i}" role="tab" style="--hc:${h.c}">${hatSvg(h.c, 52, done(h))}<b>${esc(h.n)}</b><small>${esc(h.role)}</small></button>`).join('<span class="harr">←</span>')}</div>
  <div class="grid two" style="align-items:start;margin-top:12px">
    <div class="card"><label class="f" for="hsit"><b>الموقف أو القرار الذي أفكّر فيه</b></label><textarea class="in" id="hsit" rows="2" maxlength="200" placeholder="مثال: هل أغيّر تخصّصي؟ / خلاف مع أخي / أخاف من مقابلة العمل">${esc(S.sit)}</textarea>
      <label class="chk"><input type="checkbox" id="hkids"${S.kids ? ' checked' : ''}><span>نسخة الأطفال (أسئلة أبسط، مع أحد الوالدين)</span></label>
      <div id="hpanel"></div></div>
    <div class="card"><h3 style="margin-top:0">${ic('layers')} خلاصة جولتي</h3><div id="hsum"></div>
      <div class="row" style="margin-top:10px"><button class="btn ghost sm" type="button" id="hprint">${ic('print')} طباعة A4</button><button class="btn ghost sm" type="button" id="hsheet">${ic('heart')} ورقة تلوين القبعات</button><button class="btn ghost sm" type="button" id="hreset">جولة جديدة</button><button class="btn o sm" type="button" data-pfadd="hats">📁 أضف لملفّي</button></div></div>
  </div>
  <div class="card hgame" style="margin-top:16px"><div><span class="kicker">لعبة عائلية · من 6 سنوات</span><h3 style="margin:4px 0">اسحب قبعة!</h3><p class="small muted" style="margin:0">اسحب موقفاً وقبعة، وأجب بلسان تلك القبعة، أو ارسم جوابك في لوحة الرسم. ثم مرّروا الدور.</p></div>
    <div class="hdraw" id="hdraw" aria-live="polite"><span class="muted small">اضغط «اسحب»</span></div><button class="btn p" type="button" id="hgo">🎩 اسحب</button></div>
  <p class="small muted" style="margin-top:12px">قبعات التفكير أداة تنظيم للتفكير وتنمية للمرونة، وليست علاجاً قائماً بذاته ولا تشخيصاً. في العلاج المعرفي السلوكي نستعملها لتوسيع زوايا النظر، ولموازنة القبعة السوداء بالصفراء والخضراء.</p>
</div></section>`;

function panel() {
  const h = HATS[cur], qs = S.kids ? h.k2 : h.a, ans = S.a[h.k] || [];
  $$('.hbtn').forEach((b, i) => { b.classList.toggle('on', i === cur); b.querySelector('svg').outerHTML = hatSvg(HATS[i].c, 52, done(HATS[i])); });
  $('#hpanel').innerHTML = `<div class="hpan" style="--hc:${h.c};--ht:${h.t}"><div class="hhead">${hatSvg(h.c, 70)}<div><b>القبعة ${esc(h.n)}</b><div class="small">${esc(h.role)} · ${cur + 1} من ${HATS.length}</div></div></div>
    ${qs.map((q, i) => `<label class="f" for="hq${i}">${esc(q)}</label><textarea class="in" id="hq${i}" data-hq="${i}" rows="2" maxlength="300">${esc(ans[i] || '')}</textarea>`).join('')}
    <p class="hart small">🎨 <b>نشاط فنّي:</b> ${esc(h.art)} <a href="#art" data-artgo="1">افتح لوحة الرسم</a></p>
    ${h.note ? `<p class="note small">${esc(h.note)}</p>` : ''}
    <div class="row"><button class="btn ghost sm" type="button" id="hprev"${cur ? '' : ' disabled'}>→ السابقة</button><button class="btn p sm" type="button" id="hnext">${cur < HATS.length - 1 ? 'القبعة التالية ←' : 'أنهيت الجولة ✓'}</button></div></div>`;
  $$('[data-hq]').forEach(t => t.addEventListener('input', () => { (S.a[h.k] = S.a[h.k] || [])[+t.dataset.hq] = t.value; save(); summary(); }));
  $('#hprev').onclick = () => { cur = Math.max(0, cur - 1); panel(); };
  $('#hnext').onclick = () => { if (cur < HATS.length - 1) { cur++; panel(); T.sfx && T.sfx('pop'); } else { T.toast('أحسنت! جولة القبعات اكتملت 🎩'); T.sfx && T.sfx('chime'); } };
  $$('[data-artgo]').forEach(a => a.onclick = e => { e.preventDefault(); const c = document.getElementById('acw'); c && c.scrollIntoView({ behavior: 'smooth', block: 'center' }); const pt = document.getElementById('aptxt'); if (pt) pt.textContent = h.art; });
}
function summary() {
  const rows = HATS.filter(done);
  $('#hsum').innerHTML = (S.sit ? `<p class="small"><b>الموقف:</b> ${esc(S.sit)}</p>` : '') + (rows.length ? rows.map(h => `<div class="hsr" style="--hc:${h.c}"><b>${esc(h.n)}</b><span>${(S.a[h.k] || []).filter(x => x && x.trim()).map(esc).join(' · ')}</span></div>`).join('') : '<p class="small muted">ستظهر إجاباتك هنا قبعة بعد قبعة.</p>')
    + `<div class="bar" style="margin-top:8px"><i style="width:${Math.round(rows.length / HATS.length * 100)}%"></i></div><p class="small muted">${rows.length} من ${HATS.length} قبعات</p>`;
}
const ov = V.art; V.art = () => ov() + section();
const oa = after.art; after.art = () => {
  oa && oa(); if (!$('#hats')) return;
  cur = 0; panel(); summary();
  $$('[data-hat]').forEach(b => b.onclick = () => { cur = +b.dataset.hat; panel(); });
  $('#hsit').addEventListener('input', e => { S.sit = e.target.value; save(); summary(); });
  $('#hkids').onchange = e => { S.kids = e.target.checked; save(); panel(); };
  $('#hreset').onclick = () => { S = { sit: '', kids: S.kids, a: {} }; save(); $('#hsit').value = ''; cur = 0; panel(); summary(); };
  $('#hsheet').onclick = () => { const b = document.querySelector('[data-cs="hats"]'); if (b) { b.click(); } };
  $('#hprint').onclick = () => T.printDoc('قبعات التفكير الست', T.sheetHead('قبعات التفكير الست', ['العلاج بالفن', 'جولة تفكير']) + `<p><b>الموقف:</b> ${esc(S.sit || '……………………………………')}</p>` + HATS.map(h => `<h2 style="border-color:${h.c}">القبعة ${esc(h.n)} · ${esc(h.role)}</h2>${(S.kids ? h.k2 : h.a).map((q, i) => `<p><b>${esc(q)}</b><br>${esc((S.a[h.k] || [])[i] || '……………………………………………………………………')}</p>`).join('')}<p style="font-size:11px">🎨 ${esc(h.art)}</p>`).join('') + '<p class="cite">de Bono, E. (1985). Six thinking hats. Little, Brown and Company.</p>', 'six-hats');
  $('#hgo').onclick = () => { const h = HATS[Math.floor(Math.random() * 6)], s = GAME[Math.floor(Math.random() * GAME.length)]; const d = $('#hdraw');
    d.innerHTML = `<div class="hcard" style="--hc:${h.c}">${hatSvg(h.c, 60)}<div><b>${esc(s)}</b><div class="small">أجب بالقبعة <b>${esc(h.n)}</b>: ${esc(h.k2[0])}</div></div></div>`; d.firstChild.animate && d.firstChild.animate([{ transform: 'rotateY(90deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'ease-out' }); T.sfx && T.sfx('pop'); };
};
T.HATS = HATS;
}
