/* Tabti Psy Wellness — interactive therapeutic activities engine.
   Routes: #activities (hub) · #do-<id> (one activity) · #my-acts (my log, stored on this device only).
   Also adds an «activities» strip to the wounds page, every topic hub, tools and breathing pages.
   Data: activities-data.js (window.ACTS). Needs app.js (window.TW) and walid-icons.js (ICON). */
{
const T = window.TW, D = window.ACTS;
if (T && D) {
const { $, $$, esc, ic, V, after, store, head } = T;
const L = D.list, byId = id => L.find(a => a.id === id);
const HEX = { blue: '#1B5E91', green: '#5B9E38', orange: '#F39200', purple: '#6D2077' };
const DI = (n, h = 'blue') => { try { return typeof ICON === 'function' ? ICON(n, h) : ic('grid'); } catch (e) { return ic('grid'); } };
const TYPE = { pick: 'اختيار وتأمّل', sort: 'فرز تفاعلي', ladder: 'سلّم خطوات', letter: 'كتابة موجَّهة', reframe: 'سجلّ أفكار', steps: 'تمرين موجَّه', feel: 'خريطة المشاعر', myth: 'صحيح أم خطأ', urge: 'ركوب الموجة', breath: 'تنفّس موجَّه', ground: 'تأريض حسّي', arrow: 'السهم النازل' };
const SAFE = 'في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.';
const log = () => store.get('acts') || {};
const doneN = id => (log()[id] || []).length;
const sfx = n => { try { T.sfx && T.sfx(n); } catch (e) { } };
const woundName = k => (D.wounds.find(w => w[0] === k) || [])[1];
const forTag = tag => L.filter(a => a.tags.includes(tag));

/* ---------- styles ---------- */
if (!document.getElementById('acts-css')) {
  const s = document.createElement('style'); s.id = 'acts-css';
  s.textContent = `
.acard{display:flex;flex-direction:column;gap:6px;border-top:5px solid var(--c)}
.acard .am{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--muted,#606779)}
.acard .done{background:#EFF7EB;color:#3F7F2E;border-radius:99px;padding:2px 10px;font-weight:700;font-size:12.5px}
.astrip{margin-top:28px}
.astrip .grid{gap:12px}
.achips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.achip{all:unset;cursor:pointer;padding:8px 14px;border-radius:99px;background:#F4F6FA;font-weight:600;font-size:14px;border:1.5px solid transparent}
.achip[aria-pressed=true]{background:var(--c,#1B5E91);color:#fff}
.abox{max-width:820px;margin:0 auto;display:grid;gap:14px}
.ameta{display:grid;gap:8px}
.ameta .why{font-size:14px;background:#F7F8FB;border-radius:12px;padding:10px 14px;color:#4a5263}
.arate{display:grid;gap:6px}
.arate input[type=range]{width:100%;accent-color:var(--c,#1B5E91)}
.arate .rv0{display:flex;justify-content:space-between;font-size:12.5px;color:#7a8191}
.arate b.big{font:800 28px 'Alexandria',sans-serif;color:var(--c,#1B5E91)}
.astep{display:grid;gap:8px;border-inline-start:4px solid var(--c);padding:14px 16px;border-radius:14px;background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line);border-inline-end:1px solid var(--line)}
.astep h4{margin:0;display:flex;gap:10px;align-items:center}
.astep h4 span{width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:14px;flex:none}
.atimer{display:flex;gap:10px;align-items:center}
.atimer b{font:700 18px 'Alexandria',sans-serif;min-width:56px}
textarea.in{min-height:90px;resize:vertical;line-height:1.7}
.aopt{display:flex;flex-wrap:wrap;gap:8px}
.aopt button{all:unset;cursor:pointer;padding:10px 14px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:14.5px}
.aopt button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}
.asort{display:grid;gap:8px}
.asort .it{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px}
.asort .it .bb{display:flex;gap:6px;flex-wrap:wrap}
.asort .it .bb button{all:unset;cursor:pointer;font-size:13px;font-weight:700;padding:6px 10px;border-radius:10px;background:#F4F6FA}
.asort .it .bb button[aria-pressed=true]{background:var(--c);color:#fff}
.asort .fb{grid-column:1/-1;font-size:13px}
.abins{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.abins>div{border-radius:14px;padding:12px;background:#F7F8FB;min-height:70px}
.abins h4{margin:0 0 6px;font-size:15px}
.abins ul{margin:0;padding-inline-start:18px;font-size:14px;line-height:1.8}
.alad .row2{display:grid;grid-template-columns:auto 1fr 70px auto;gap:8px;align-items:center}
.alad .row2 input[type=number]{text-align:center}
.alad .row2 button{all:unset;cursor:pointer;color:#a33;font-weight:800;padding:4px 8px}
.alad .row2.ok input[type=text]{text-decoration:line-through;color:#7a8191}
.abreath{display:grid;place-items:center;gap:14px;padding:10px 0}
.abreath .ball{width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,var(--c));opacity:.9;transform:scale(.55);display:grid;place-items:center;transition-property:transform;transition-timing-function:ease-in-out}
.abreath .ball b{font:800 22px 'Alexandria',sans-serif;color:#173B5C}
.amyth .q{display:grid;gap:8px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.amyth .q .fb{font-size:14px;border-radius:10px;padding:8px 12px;display:none}
.amyth .q.ans .fb{display:block}
.amyth .q .fb.y{background:#EFF7EB}.amyth .q .fb.n{background:#FEF4E8}
.aurge svg{width:100%;height:140px;background:#F7F8FB;border-radius:14px}
.aarrow .lvl{display:grid;gap:6px;padding:10px 0;border-bottom:1px dashed var(--line)}
.aarrow .down{text-align:center;color:var(--c);font-size:22px;line-height:1}
.aend{display:grid;gap:10px;background:linear-gradient(135deg,#F6EFF9,#EEF2FB);border-radius:18px;padding:18px}
.adelta{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-weight:700}
.adelta span{font:800 30px 'Alexandria',sans-serif}
.asafe{font-size:14px;background:#FEF4E8;border-radius:12px;padding:10px 14px}
.alog details{margin-bottom:8px}
.alog dl{display:grid;grid-template-columns:minmax(120px,30%) 1fr;gap:6px 12px;margin:8px 0;font-size:14.5px}
.alog dt{color:#606779;font-weight:700}
@media(max-width:640px){.abins{grid-template-columns:1fr}.alad .row2{grid-template-columns:auto 1fr 56px auto}.asort .it{grid-template-columns:1fr}}
`;
  document.head.appendChild(s);
}

/* ---------- cards & strips ---------- */
const card = (a, i = 0) => `<a class="card hov rv acard c-${a.hue}" style="--i:${i}" href="#do-${a.id}"><span class="wti">${DI(a.icon, a.hue)}</span><b>${esc(a.t)}</b><small class="muted">${esc(a.goal)}</small><span class="am"><span>${TYPE[a.type]}</span> · <span>${a.min} د</span>${doneN(a.id) ? ` <span class="done">✓ ${doneN(a.id)}</span>` : ''}</span></a>`;
const strip = (title, list, sub = '') => list.length ? `<div class="astrip"><h2 style="margin:0 0 6px">${esc(title)}</h2>${sub ? `<p class="muted small" style="margin:0 0 12px">${esc(sub)}</p>` : ''}<div class="grid three">${list.map(card).join('')}</div><p class="small" style="margin-top:10px"><a href="#activities">كل الأنشطة التفاعلية ←</a></p></div>` : '';
T.actsStrip = (tag, title) => strip(title || 'أنشطة تفاعلية', forTag(tag), 'تمارين قصيرة تجرّبها الآن. تُحفظ نتائجك على جهازك فقط.');

/* ---------- hub ---------- */
let F = { cat: 'all', sub: '' };
V.activities = () => head('الأنشطة التفاعلية العلاجية', '<a href="#tools">تمرّن</a> / الأنشطة التفاعلية', 'لكل جرح، ولكل محور، ولكل تمرين: نشاط قصير تجرّبه الآن، تقيس فيه شدّة انزعاجك قبل وبعد، وتحتفظ بنتائجك على جهازك فقط.') +
  `<section class="band"><div class="wrap">
  <div class="card c-green" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:16px"><span class="wti">${DI('star', 'green')}</span><div style="flex:1;min-width:220px"><b>ابدأ من نقاط قوّتك</b><p class="small muted" style="margin:4px 0 0">قبل العمل على الجروح، تعرّف على ما يحملك.</p></div><a class="btn sm" style="background:var(--green);color:#fff" href="#do-strengths">ابدأ</a><a class="btn ghost sm" href="#my-acts">سجلّي (${Object.values(log()).reduce((n, x) => n + x.length, 0)})</a></div>
  <div class="achips" id="acat">${[['all', 'الكل', 'blue'], ...D.cats.map(c => [c[0], c[1], c[2]])].map(([k, l, h]) => `<button class="achip c-${h}" data-k="${k}" aria-pressed="${F.cat === k}">${esc(l)}</button>`).join('')}</div>
  <div class="achips" id="asub"></div>
  <div class="grid three" id="agrid"></div>
  <p class="small muted" style="margin-top:18px">هذه الأنشطة تثقيفية وللمساعدة الذاتية، وليست تشخيصاً ولا بديلاً عن العلاج. ${SAFE}</p></div></section>`;
after.activities = () => {
  const draw = () => {
    const subs = F.cat === 'wound' ? D.wounds.map(w => [w[0], `${w[1]} · ${w[2]}`, w[3]]) : F.cat === 'topic' ? D.topics.map(t => [t[0], t[1], 'blue']) : [];
    $('#asub').innerHTML = subs.length ? [['', 'الكل', 'blue'], ...subs].map(([k, l, h]) => `<button class="achip c-${h}" data-s="${k}" aria-pressed="${F.sub === k}">${esc(l)}</button>`).join('') : '';
    const list = L.filter(a => (F.cat === 'all' || a.cat === F.cat || (F.cat === 'wound' && a.tags.some(t => ['rej', 'aba', 'hum', 'bet', 'inj'].includes(t))) || (F.cat === 'topic' && a.tags.some(t => D.topics.some(x => x[0] === t)))) && (!F.sub || a.tags.includes(F.sub)));
    $('#agrid').innerHTML = list.map(card).join('') || '<p class="muted">لا توجد أنشطة هنا بعد.</p>';
    $$('#agrid .rv').forEach(e => e.classList.add('in'));
  };
  $('#acat').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; F = { cat: b.dataset.k, sub: '' }; $$('#acat .achip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  $('#asub').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; F.sub = b.dataset.s; $$('#asub .achip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  draw();
};

/* ---------- shared bits ---------- */
const rate = (id, label, v = 5) => `<div class="arate"><label class="f" for="${id}">${label}</label><div style="display:flex;gap:14px;align-items:center"><input type="range" id="${id}" min="0" max="10" value="${v}" data-live-out><b class="big">${v}</b></div><div class="rv0"><span>0 هادئ تماماً</span><span>10 أقصى انزعاج</span></div></div>`;
const ta = (k, ph = '', rows = 3) => `<textarea class="in" data-k="${esc(k)}" rows="${rows}" placeholder="${esc(ph)}"></textarea>`;
let ST = {}, TIMERS = [];
const clearTimers = () => { TIMERS.forEach(t => { clearInterval(t); clearTimeout(t); }); TIMERS = []; };
const fmtS = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const timerBtn = (sec, i) => `<div class="atimer"><button type="button" class="btn ghost sm" data-timer="${sec}" data-i="${i}">ابدأ ${sec >= 60 ? fmtS(sec) : sec + ' ث'}</button><b id="tm${i}"></b></div>`;
const wireTimers = () => $$('[data-timer]').forEach(b => b.onclick = () => {
  let s = +b.dataset.timer; const o = $('#tm' + b.dataset.i); b.disabled = true; o.textContent = fmtS(s);
  const t = setInterval(() => { s--; o.textContent = s > 0 ? fmtS(s) : '✓'; if (s <= 0) { clearInterval(t); b.disabled = false; sfx('pop'); } }, 1000); TIMERS.push(t);
});

/* ---------- activity types: html(a) · wire(a) · collect(a) → [[label, value]] ---------- */
const kv = () => $$('#ab [data-k]').map(e => [e.dataset.k, e.value.trim()]).filter(x => x[1]);
const R = {
  steps: {
    html: a => `<div style="display:grid;gap:10px">${a.steps.map((s, i) => `<div class="astep"><h4><span>${i + 1}</span>${esc(s.t)}</h4><p style="margin:0">${esc(s.d)}</p>${s.sec ? timerBtn(s.sec, i) : ''}${s.input ? ta(s.t, s.input, 2) : ''}</div>`).join('')}</div>`,
    wire: () => wireTimers(), collect: kv
  },
  pick: {
    html: a => `<p style="margin:0;font-weight:700">${esc(a.prompt)}</p><div class="aopt" id="aopt">${a.options.map(o => `<button type="button" aria-pressed="false">${esc(o)}</button>`).join('')}</div><p class="small muted" id="acnt">اخترت 0 من ${a.max}</p><label class="f">${esc(a.follow)}</label>${ta(a.follow, '', 3)}`,
    wire: a => { ST.pick = []; $('#aopt').onclick = e => { const b = e.target.closest('button'); if (!b) return; const v = b.textContent, on = b.getAttribute('aria-pressed') === 'true';
      if (on) { ST.pick = ST.pick.filter(x => x !== v); b.setAttribute('aria-pressed', 'false'); } else { if (ST.pick.length >= a.max) return T.toast(`يمكنك اختيار ${a.max} فقط`); ST.pick.push(v); b.setAttribute('aria-pressed', 'true'); sfx('pop'); }
      $('#acnt').textContent = `اخترت ${ST.pick.length} من ${a.max}`; }; },
    collect: () => [['اختياراتي', (ST.pick || []).join('، ')], ...kv()]
  },
  sort: {
    html: a => `<p class="small muted" style="margin:0">ضع كل عبارة في المكان الذي تراه مناسباً.</p><div class="asort" id="asort">${a.items.map((it, i) => `<div class="it" data-i="${i}"><span>${esc(it[0])}</span><div class="bb">${a.bins.map((b, j) => `<button type="button" data-j="${j}" aria-pressed="false">${esc(b)}</button>`).join('')}</div><div class="fb"></div></div>`).join('')}</div>
      ${a.custom ? `<div style="display:flex;gap:8px"><input class="in" id="anew" placeholder="أضف شيئاً من حياتك…"><button class="btn ghost sm" type="button" id="aadd">أضف</button></div>` : ''}
      <div class="abins">${a.bins.map((b, j) => `<div><h4>${esc(b)}</h4><ul id="bin${j}"></ul></div>`).join('')}</div><p class="asafe" id="aexp" hidden>${esc(a.explain || '')}</p>`,
    wire: a => {
      ST.items = a.items.map(x => ({ t: x[0], c: x[1], b: null }));
      const draw = () => { a.bins.forEach((_, j) => $('#bin' + j).innerHTML = ST.items.filter(x => x.b === j).map(x => `<li>${esc(x.t)}</li>`).join('')); if (ST.items.every(x => x.b !== null)) $('#aexp').hidden = false; };
      const row = (it, i) => `<div class="it" data-i="${i}"><span>${esc(it.t)}</span><div class="bb">${a.bins.map((b, j) => `<button type="button" data-j="${j}" aria-pressed="false">${esc(b)}</button>`).join('')}</div><div class="fb"></div></div>`;
      $('#asort').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; const r = b.closest('.it'), it = ST.items[+r.dataset.i]; it.b = +b.dataset.j;
        $$('button', r).forEach(x => x.setAttribute('aria-pressed', x === b)); sfx('pop');
        const fb = $('.fb', r); fb.textContent = it.c === null || it.c === undefined ? '' : it.c === it.b ? '✓ نعم.' : 'فكّر فيها مرة أخرى… ' + (a.bins[it.c] ? `غالباً تكون «${a.bins[it.c]}».` : ''); fb.style.color = it.c === it.b ? '#3F7F2E' : '#B26B00'; draw(); };
      const add = $('#aadd'); if (add) add.onclick = () => { const v = $('#anew').value.trim(); if (!v) return; ST.items.push({ t: v, c: null, b: null }); $('#asort').insertAdjacentHTML('beforeend', row(ST.items[ST.items.length - 1], ST.items.length - 1)); $('#anew').value = ''; $('#aexp').hidden = true; };
    },
    collect: a => a.bins.map((b, j) => [b, ST.items.filter(x => x.b === j).map(x => x.t).join('، ')])
  },
  ladder: {
    html: a => `<p class="small muted" style="margin:0">اكتب خطواتك، وقيّم كل خطوة. يمكنك تعديل الأمثلة أو حذفها. ثم رتّبها وابدأ من الأسهل.</p><div class="alad" id="alad" style="display:grid;gap:8px"></div><div class="row"><button class="btn ghost sm" type="button" id="ladd">+ خطوة</button><button class="btn ghost sm" type="button" id="lsort">رتّب</button></div><p class="small muted" style="margin:0">✓ = أنجزتها · الرقم: ${esc(a.label)}</p>`,
    wire: a => {
      const row = (t = '', n = '') => `<div class="row2"><input type="checkbox" aria-label="أنجزتها"><input class="in" type="text" value="${esc(t)}" placeholder="خطوة…"><input class="in" type="number" min="0" max="10" value="${n}" aria-label="${esc(a.label)}"><button type="button" aria-label="حذف">×</button></div>`;
      $('#alad').innerHTML = a.seed.map(s => row(s)).join('');
      $('#ladd').onclick = () => $('#alad').insertAdjacentHTML('beforeend', row());
      $('#alad').onclick = e => { if (e.target.matches('.row2 button')) e.target.closest('.row2').remove(); if (e.target.matches('[type=checkbox]')) { e.target.closest('.row2').classList.toggle('ok', e.target.checked); if (e.target.checked) sfx('pop'); } };
      $('#lsort').onclick = () => { const rows = $$('#alad .row2').sort((x, y) => { const p = +$('[type=number]', x).value || 0, q = +$('[type=number]', y).value || 0; return a.asc === false ? q - p : p - q; }); rows.forEach(r => $('#alad').appendChild(r)); };
    },
    collect: () => $$('#alad .row2').map(r => [($('[type=checkbox]', r).checked ? '✓ ' : '○ ') + $('[type=text]', r).value.trim(), $('[type=number]', r).value || '—']).filter(x => x[0].length > 2)
  },
  letter: {
    html: a => `<p style="margin:0;font-weight:700">${esc(a.prompt)}</p><div class="aopt" id="ast">${a.starters.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div><textarea class="in" id="altr" data-k="رسالتي" rows="9" placeholder="اكتب بهدوء، لا أحد سيقرأ هذا غيرك…"></textarea><p class="small muted" id="alc" style="margin:0">0 كلمة</p>`,
    wire: () => { const t = $('#altr'); $('#ast').onclick = e => { const b = e.target.closest('button'); if (!b) return; t.value += (t.value && !t.value.endsWith('\n') ? '\n' : '') + b.textContent.replace('…', ' '); t.focus(); };
      t.oninput = () => $('#alc').textContent = (t.value.trim().split(/\s+/).filter(Boolean).length) + ' كلمة'; },
    collect: kv
  },
  reframe: {
    html: a => `<div class="astep"><h4><span>1</span>الموقف</h4>${ta('الموقف', a.situation, 2)}</div>
      <div class="astep"><h4><span>2</span>الفكرة التلقائية</h4>${ta('الفكرة التلقائية', 'ما الذي مرّ في ذهنك؟', 2)}${rate('rb1', 'إلى أي حدّ تصدّقها الآن؟ (0–10)', 7)}</div>
      <div class="astep"><h4><span>3</span>الشعور</h4><div class="aopt" id="aemo">${['حزن', 'قلق', 'خوف', 'غضب', 'خجل', 'ذنب', 'وحدة', 'غيرة'].map(e => `<button type="button" aria-pressed="false">${e}</button>`).join('')}</div></div>
      <div class="astep"><h4><span>4</span>هل تلاحظ أحد هذه الأخطاء الفكرية؟</h4><div class="aopt" id="adis">${D.distortions.map(e => `<button type="button" aria-pressed="false">${esc(e)}</button>`).join('')}</div></div>
      <div class="astep"><h4><span>5</span>الأدلة</h4><label class="f">ما الذي يدعم الفكرة؟</label>${ta('أدلة مع الفكرة', '', 2)}<label class="f">ما الذي لا يدعمها؟</label>${ta('أدلة ضدّ الفكرة', 'ماذا كنت ستقول لصديق؟ هل حدث عكسها من قبل؟', 2)}</div>
      <div class="astep"><h4><span>6</span>فكرة أكثر توازناً</h4>${ta('الفكرة المتوازنة', 'جملة واقعية تجمع الأدلة كلّها…', 2)}${rate('rb2', 'كم تصدّق الفكرة الأولى الآن؟ (0–10)', 5)}</div>`,
    wire: () => { ST.emo = []; ST.dis = []; [['#aemo', 'emo'], ['#adis', 'dis']].forEach(([s, k]) => $(s).onclick = e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); ST[k] = on ? [...ST[k], b.textContent] : ST[k].filter(x => x !== b.textContent); }); },
    collect: () => { const k = kv(); return [...k.slice(0, 2), ['تصديق الفكرة', `${$('#rb1').value} ← ${$('#rb2').value}`], ['الشعور', ST.emo.join('، ')], ['الأخطاء الفكرية', ST.dis.join('، ')], ...k.slice(2)]; }
  },
  feel: {
    html: () => `<div class="astep"><h4><span>1</span>ماذا أشعر الآن؟</h4><div class="aopt" id="fe">${['حزن', 'قلق', 'خوف', 'غضب', 'خجل', 'ذنب', 'وحدة', 'إحباط', 'ارتباك', 'تعب', 'طمأنينة', 'امتنان', 'أمل', 'فرح'].map(e => `<button type="button" aria-pressed="false">${e}</button>`).join('')}</div></div>
      <div class="astep"><h4><span>2</span>أين أشعر به في جسدي؟</h4><div class="aopt" id="fb">${['الرأس', 'الحلق', 'الصدر', 'البطن', 'الكتفان', 'اليدان', 'الساقان', 'لا أعرف بعد'].map(e => `<button type="button" aria-pressed="false">${e}</button>`).join('')}</div></div>
      <div class="astep"><h4><span>3</span>ما شدّته؟</h4>${rate('fi', 'الشدّة (0–10)', 5)}</div>
      <div class="astep"><h4><span>4</span>ماذا يحتاج هذا الشعور منّي؟</h4><p class="small muted" style="margin:0">كل شعور رسالة: الحزن قد يطلب الراحة أو المواساة، الغضب قد يطلب حدّاً، الخوف قد يطلب الأمان.</p>${ta('ما يحتاجه الشعور', 'ربما يحتاج…', 2)}</div>`,
    wire: () => { ST.fe = []; ST.fb = []; ['fe', 'fb'].forEach(k => $('#' + k).onclick = e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); ST[k] = on ? [...ST[k], b.textContent] : ST[k].filter(x => x !== b.textContent); }); },
    collect: () => [['المشاعر', ST.fe.join('، ')], ['في الجسد', ST.fb.join('، ')], ['الشدّة', $('#fi').value], ...kv()]
  },
  myth: {
    html: a => `<div class="amyth" style="display:grid;gap:10px">${a.items.map((q, i) => `<div class="q" data-i="${i}"><b>${esc(q[0])}</b><div class="row"><button class="btn ghost sm" type="button" data-a="1">صحيح</button><button class="btn ghost sm" type="button" data-a="0">خطأ</button></div><div class="fb"></div></div>`).join('')}</div><p class="small muted" id="msc"></p>`,
    wire: a => { ST.ok = 0; ST.n = 0; $('.amyth').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const q = b.closest('.q'); if (q.classList.contains('ans')) return; const it = a.items[+q.dataset.i], ok = +b.dataset.a === it[1];
      q.classList.add('ans'); ST.n++; if (ok) ST.ok++; const fb = $('.fb', q); fb.className = 'fb ' + (ok ? 'y' : 'n'); fb.textContent = (ok ? '✓ صحيح. ' : 'ليس تماماً. ') + it[2]; sfx('pop');
      $('#msc').textContent = `${ST.ok} من ${ST.n}`; }; },
    collect: a => [['النتيجة', `${ST.ok || 0} من ${a.items.length}`]]
  },
  breath: {
    html: a => `<div class="abreath"><div class="ball" id="bb"><b id="bt">جاهز؟</b></div><p class="muted" id="bc" style="margin:0">${a.cycles} دورات · <span dir="ltr">${a.pattern.filter(Boolean).join('-')}</span></p><div class="row"><button class="btn p" type="button" id="bgo">ابدأ</button><button class="btn ghost" type="button" id="bst">توقّف</button></div><p class="small muted" style="margin:0">إن شعرت بدوخة، عُد إلى تنفّسك العادي.</p></div>`,
    wire: a => {
      const ph = [['شهيق', 1], ['احبس', 1], ['زفير', .55], ['احبس', .55]], ball = $('#bb'), tx = $('#bt');
      const stop = () => { clearTimers(); tx.textContent = 'أحسنت'; ball.style.transitionDuration = '1s'; ball.style.transform = 'scale(.55)'; };
      $('#bst').onclick = stop;
      $('#bgo').onclick = () => { clearTimers(); let c = 0, p = 0; ST.cycles = 0;
        const next = () => { while (!a.pattern[p]) { p = (p + 1) % 4; } const d = a.pattern[p]; tx.textContent = `${ph[p][0]} ${d}`; ball.style.transitionDuration = d + 's'; ball.style.transform = `scale(${ph[p][1]})`;
          let s = d; const iv = setInterval(() => { s--; if (s > 0) tx.textContent = `${ph[p][0]} ${s}`; }, 1000); TIMERS.push(iv);
          TIMERS.push(setTimeout(() => { clearInterval(iv); p = (p + 1) % 4; if (p === 0) { c++; ST.cycles = c; $('#bc').textContent = `الدورة ${c} من ${a.cycles}`; } if (c >= a.cycles) { stop(); sfx('pop'); } else next(); }, d * 1000)); };
        next(); };
    },
    collect: () => [['الدورات المكتملة', String(ST.cycles || 0)]]
  },
  ground: {
    html: () => `<div style="display:grid;gap:10px">${[[5, 'أشياء تراها', 'eye'], [4, 'أشياء تلمسها', 'hands'], [3, 'أصوات تسمعها', 'sit'], [2, 'روائح تشمّها', 'leaf'], [1, 'شيء تتذوّقه أو شعور طيّب', 'heart']].map(([n, l], i) => `<div class="astep" data-n="${n}"><h4><span>${n}</span>${l}</h4><div style="display:flex;gap:8px"><input class="in" placeholder="اكتب واضغط أضف" data-g="${i}"><button class="btn ghost sm" type="button" data-ga="${i}">أضف</button></div><div class="aopt" id="gl${i}"></div><div class="small muted" id="gc${i}">0 / ${n}</div></div>`).join('')}</div>`,
    wire: () => { ST.g = [[], [], [], [], []]; const N = [5, 4, 3, 2, 1];
      const add = i => { const inp = $(`[data-g="${i}"]`), v = inp.value.trim(); if (!v) return; ST.g[i].push(v); inp.value = ''; $('#gl' + i).innerHTML = ST.g[i].map(x => `<button type="button" aria-pressed="true">${esc(x)}</button>`).join(''); $('#gc' + i).textContent = `${Math.min(ST.g[i].length, N[i])} / ${N[i]}${ST.g[i].length >= N[i] ? ' ✓' : ''}`; sfx('pop'); };
      $$('[data-ga]').forEach(b => b.onclick = () => add(+b.dataset.ga)); $$('[data-g]').forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(+inp.dataset.g); } }); },
    collect: () => ['أرى', 'ألمس', 'أسمع', 'أشمّ', 'أتذوّق'].map((l, i) => [l, (ST.g || [])[i] ? ST.g[i].join('، ') : ''])
  },
  urge: {
    html: a => `<p style="margin:0">الرغبة مثل موجة: ترتفع، تبلغ قمّتها، ثم تنخفض. لا تقاومها ولا تنفّذها، فقط راقبها. كل 30 ثانية سجّل شدّتها.</p>
      ${rate('ur', 'شدّة الرغبة الآن (0–10)', 6)}<div class="row"><button class="btn p" type="button" id="ugo">ابدأ ${fmtS(a.sec)}</button><button class="btn ghost" type="button" id="urec">سجّل الشدّة</button><b id="ut" style="font:700 20px Alexandria,sans-serif"></b></div>
      <div class="aurge"><svg viewBox="0 0 300 100" preserveAspectRatio="none" id="usvg"><polyline fill="none" stroke="${HEX[a.hue]}" stroke-width="3" points=""/></svg></div><p class="small muted" id="utip" style="margin:0">لاحظ أين تشعر بالرغبة في جسدك، وتنفّس معها.</p>`,
    wire: a => { ST.u = []; const tips = ['لاحظ أين تشعر بالرغبة في جسدك، وتنفّس معها.', 'سمّها: «هذه رغبة، وهي ستمرّ».', 'لاحظ كيف تتغيّر الشدّة، ولو قليلاً.', 'تذكّر لماذا اخترت ألّا تنفّذها: قيمك.', 'أنت تراقب الموجة، ولست الموجة.'];
      const plot = () => { const n = ST.u.length; $('#usvg polyline').setAttribute('points', ST.u.map((v, i) => `${n < 2 ? 150 : i * 300 / (n - 1)},${100 - v * 9.5}`).join(' ')); };
      const rec = () => { ST.u.push(+$('#ur').value); plot(); $('#utip').textContent = tips[ST.u.length % tips.length]; sfx('pop'); };
      $('#urec').onclick = rec;
      $('#ugo').onclick = () => { clearTimers(); ST.u = []; rec(); let s = a.sec; $('#ut').textContent = fmtS(s);
        const iv = setInterval(() => { s--; $('#ut').textContent = fmtS(s); if (s % 30 === 0 && s > 0) { $('#utip').textContent = 'حان وقت التسجيل: حرّك المؤشّر ثم اضغط «سجّل الشدّة».'; sfx('pop'); } if (s <= 0) { clearInterval(iv); rec(); $('#ut').textContent = '✓'; } }, 1000); TIMERS.push(iv); }; },
    collect: () => [['مسار الشدّة', (ST.u || []).join(' ← ')]]
  },
  arrow: {
    html: () => `<p style="margin:0">ابدأ بفكرة مزعجة، ثم اسأل نفسك في كل مرة: «لو كان هذا صحيحاً، ماذا يعني ذلك عنّي أو عن حياتي؟». توقّف متى أردت.</p>
      <div class="aarrow" id="aar"><div class="lvl"><label class="f">الفكرة الأولى</label>${ta('الفكرة 1', 'مثال: صديقي لم يدعُني إلى العشاء', 2)}</div></div>
      <div class="row"><button class="btn ghost sm" type="button" id="adn">↓ ولو كان هذا صحيحاً؟</button></div>
      <div class="astep" id="acore" hidden><h4><span>★</span>القناعة العميقة المحتملة</h4><p class="small muted" style="margin:0">ما وصلت إليه قد يكون قناعة قديمة تشكّلت في الطفولة. هي ليست حقيقة، بل طريقة تعلّمت أن ترى بها نفسك.</p>${ta('القناعة العميقة', 'مثال: أنا غير مرغوب فيّ', 2)}<label class="f">ماذا يقول الجزء الحكيم والرحيم فيك؟</label>${ta('صوت رحيم بديل', 'مثال: قيمتي لا تتوقّف على دعوة واحدة…', 2)}</div>`,
    wire: () => { let n = 1; $('#adn').onclick = () => { if (n >= 5) { $('#acore').hidden = false; $('#adn').disabled = true; return; } n++; $('#aar').insertAdjacentHTML('beforeend', `<div class="down">↓</div><div class="lvl"><label class="f">لو كان هذا صحيحاً، ماذا يعني ذلك عنّي؟</label>${ta('الفكرة ' + n, '', 2)}</div>`); if (n >= 3) $('#acore').hidden = false; if (n >= 5) $('#adn').disabled = true; }; },
    collect: kv
  }
};

/* ---------- one activity page ---------- */
const related = a => L.filter(x => x.id !== a.id && x.tags.some(t => a.tags.includes(t))).slice(0, 3);
const tagLinks = a => a.tags.map(t => woundName(t) ? `<a class="tag c c-${(D.wounds.find(w => w[0] === t) || [])[3]}" href="#wounds">جرح ${esc(woundName(t))}</a>` : (D.topics.find(x => x[0] === t) ? `<a class="tag c c-blue" href="#t-${t}">${esc(D.topics.find(x => x[0] === t)[1])}</a>` : '')).join(' ');
L.forEach(a => {
  V['do-' + a.id] = () => head(esc(a.t), `<a href="#activities">الأنشطة التفاعلية</a> / ${esc(a.t)}`, esc(a.goal)) +
    `<section class="band"><div class="wrap"><div class="abox c-${a.hue}" style="--c:${HEX[a.hue]}">
      <div class="card ameta"><div class="row" style="gap:8px;align-items:center"><span class="wti">${DI(a.icon, a.hue)}</span><span class="tag c c-${a.hue}">${TYPE[a.type]}</span><span class="small muted">${a.min} دقائق تقريباً</span></div>
        <div class="row" style="gap:6px">${tagLinks(a)}</div><p class="why" style="margin:0"><b>لماذا هذا النشاط؟</b> ${esc(a.why)}</p></div>
      <div class="card">${rate('apre', 'قبل أن تبدأ: ما شدّة انزعاجك الآن؟', 5)}</div>
      <div class="card" id="ab" style="display:grid;gap:12px">${R[a.type].html(a)}</div>
      <div class="card" id="afin"><button class="btn p" type="button" id="adone" style="width:100%">أنهيت النشاط</button>
        <div id="apost" hidden style="display:grid;gap:12px;margin-top:12px">${rate('apo', 'والآن: ما شدّة انزعاجك؟', 5)}<button class="btn" style="background:var(--green);color:#fff" type="button" id="asave">احفظ في سجلّي</button></div></div>
      <div id="aend"></div>
      ${a.heavy ? `<p class="asafe">${SAFE} إن أثار النشاط مشاعر قوية، توقّف وارجع إلى <a href="#do-ground">التأريض</a> أو <a href="#do-breath46">التنفّس</a>.</p>` : ''}
      <p class="small muted">نشاط تثقيفي وللمساعدة الذاتية، وليس تشخيصاً ولا بديلاً عن العلاج. تُحفظ إجاباتك على هذا الجهاز فقط.</p>
    </div></div></section>`;
  after['do-' + a.id] = () => {
    clearTimers(); ST = {}; R[a.type].wire && R[a.type].wire(a);
    $('#adone').onclick = () => { $('#apost').hidden = false; $('#apo').value = $('#apre').value; $('#apo').nextElementSibling.textContent = $('#apre').value; $('#adone').hidden = true; clearTimers(); $('#apost').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    $('#asave').onclick = () => {
      const pre = +$('#apre').value, post = +$('#apo').value, data = R[a.type].collect(a).filter(x => x[1]);
      const all = log(); (all[a.id] = all[a.id] || []).push({ at: new Date().toISOString(), pre, post, data }); store.set('acts', all); sfx('pop');
      const d = pre - post;
      $('#afin').hidden = true;
      $('#aend').innerHTML = `<div class="aend"><h3 style="margin:0">${ic('check')} حُفظ في سجلّك</h3>
        <div class="adelta">قبل <span style="color:${HEX.orange}">${pre}</span> ← بعد <span style="color:${HEX.green}">${post}</span></div>
        <p style="margin:0">${d > 0 ? 'لاحظت انخفاضاً في الانزعاج. تذكّر ما ساعدك هنا لترجع إليه.' : d < 0 ? 'ارتفع الانزعاج قليلاً، وهذا يحدث حين نقترب من شيء مهمّ. خذ دقيقة للتنفّس، ولا تتردّد في مناقشة ذلك مع مختص.' : 'لم تتغيّر الشدّة، وهذا طبيعي. التكرار والوقت جزء من التعلّم.'}</p>
        <div class="row"><button class="btn ghost sm" type="button" id="aprint">${ic('print')} طباعة</button><a class="btn ghost sm" href="#my-acts">سجلّي</a><a class="btn ghost sm" href="#services">ناقش هذا في جلسة</a></div>
        ${related(a).length ? `<h4 style="margin:6px 0 0">أنشطة قريبة</h4><div class="grid three">${related(a).map(card).join('')}</div>` : ''}</div>`;
      $$('#aend .rv').forEach(e => e.classList.add('in'));
      $('#aprint').onclick = () => printEntry(a, all[a.id][all[a.id].length - 1]);
      T.toast('حُفظ ✓');
    };
  };
});

/* ---------- my log ---------- */
const printEntry = (a, e) => T.printDoc(a.t, T.sheetHead(a.t, [TYPE[a.type], new Date(e.at).toLocaleDateString('ar-DZ')]) +
  `<p><b>الانزعاج:</b> قبل ${e.pre} ← بعد ${e.post}</p><table style="width:100%;border-collapse:collapse">${e.data.map(([k, v]) => `<tr><th style="text-align:right;vertical-align:top;padding:6px;border-bottom:1px solid #ddd;width:30%">${esc(k)}</th><td style="padding:6px;border-bottom:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>`, 'activity-' + a.id);
V['my-acts'] = () => { const all = log(), ids = Object.keys(all).filter(id => byId(id) && all[id].length);
  return head('سجلّ أنشطتي', '<a href="#activities">الأنشطة التفاعلية</a> / سجلّي', 'كل ما أنجزته من أنشطة، محفوظ على هذا الجهاز فقط. يمكنك طباعته وإحضاره معك إلى الجلسة.') +
  `<section class="band"><div class="wrap alog" style="max-width:860px">${ids.length ? ids.map(id => { const a = byId(id); return `<div class="card" style="margin-bottom:12px;border-inline-start:5px solid ${HEX[a.hue]}"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">${esc(a.t)}</h3><a class="btn ghost sm" href="#do-${a.id}">أعد النشاط</a></div>
    ${all[id].slice().reverse().map((e, j) => `<details><summary>${new Date(e.at).toLocaleDateString('ar-DZ')} · الانزعاج ${e.pre} ← ${e.post}</summary><dl>${e.data.map(([k, v]) => `<dt>${esc(k)}</dt><dd style="margin:0;white-space:pre-wrap">${esc(v)}</dd>`).join('')}</dl><button class="btn ghost sm" type="button" data-p="${id}|${all[id].length - 1 - j}">${ic('print')} طباعة</button></details>`).join('')}</div>`; }).join('')
    + `<button class="btn ghost sm" type="button" id="aclr">مسح السجلّ من هذا الجهاز</button>` : `<div class="card"><p>لم تحفظ أي نشاط بعد.</p><a class="btn p" href="#activities">ابدأ نشاطاً</a></div>`}</div></section>`; };
after['my-acts'] = () => {
  $$('[data-p]').forEach(b => b.onclick = () => { const [id, i] = b.dataset.p.split('|'); printEntry(byId(id), log()[id][+i]); });
  const c = $('#aclr'); if (c) c.onclick = () => { if (c.dataset.ok) { store.set('acts', {}); T.toast('تم المسح'); T.route(); } else { c.dataset.ok = 1; c.textContent = 'اضغط مرة أخرى للتأكيد'; } };
};

/* ---------- strips inside existing pages ---------- */
const END = '<p class="small muted" style="margin-top:20px">محتوى تثقيفي';
D.topics.forEach(([id, name]) => { const k = 't-' + id, o = V[k]; if (!o) return;
  V[k] = () => { const h = o(), s = T.actsStrip(id, `أنشطة تفاعلية: ${name}`); return h.includes(END) ? h.replace(END, s + END) : h + `<section class="band"><div class="wrap">${s}</div></section>`; }; });
const ow = V.wounds; if (ow) V.wounds = () => ow() + `<section class="band" id="wacts"><div class="wrap"><h2 style="margin:0 0 6px">أنشطة تفاعلية لكل جرح</h2><p class="muted small" style="margin:0 0 6px">ابدأ بنقاط قوّتك، ثم اختر الجرح الذي يشبهك أكثر. كل نشاط يقيس شدّة انزعاجك قبل وبعد.</p>
  <div class="grid three" style="margin:12px 0 8px">${card(byId('strengths'))}${card(byId('inner-child'))}${card(byId('arrow'))}</div>
  ${D.wounds.map(([k, n, m, h]) => `<details class="card c-${h}" style="margin-top:10px;border-inline-start:5px solid ${HEX[h]}"><summary style="font-weight:700;cursor:pointer">جرح ${esc(n)} · قناع ${esc(m)} <span class="small muted">(${forTag(k).length} أنشطة)</span></summary><div class="grid three" style="margin-top:12px">${forTag(k).map(card).join('')}</div></details>`).join('')}
  <p class="small" style="margin-top:12px"><a href="#activities">كل الأنشطة التفاعلية ←</a></p></div></section>`;
const tl = V.tools; if (tl) V.tools = () => tl().replace('</div></section>', `<a class="card rv" href="#activities">${T.icBox('heart', 'purple')}<h3>الأنشطة التفاعلية العلاجية</h3><p class="small muted">${L.length} نشاطاً لكل جرح ومحور وتمرين، مع قياس قبل وبعد.</p></a></div></section>`);
const br = V.breathe; if (br) V.breathe = () => { const h = br(), s = `<section class="band"><div class="wrap">${strip('جرّبها تفاعلياً', ['breath46', 'box', 'ground', 'pmr', 'safe-place', 'compassion-break'].map(byId))}</div></section>`; const i = h.lastIndexOf('</section>'); return i > -1 ? h.slice(0, i + 10) + s + h.slice(i + 10) : h + s; };
const ax = V.anx; if (ax) V.anx = () => ax() + `<section class="band"><div class="wrap">${strip('أنشطة تفاعلية للهلع والقلق', L.filter(a => a.tags.includes('panic') || a.tags.includes('anxiety')).slice(0, 9))}</div></section>`;
const hm = V.home; if (hm) V.home = () => { const h = hm(), s = `<section class="band"><div class="wrap">${strip('جرّب الآن: أنشطة تفاعلية علاجية', ['strengths', 'breath46', 'ground', 'rej-fact', 'thought-record', 'inner-child'].map(byId))}</div></section>`; const i = h.indexOf('</section>'); return i > -1 ? h.slice(0, i + 10) + s + h.slice(i + 10) : h + s; };
window.addEventListener('hashchange', clearTimers);
}
}
