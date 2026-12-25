/* Tabti Psy Wellness — sound, motion graphics, wounds platform, navigator, lab, coping cards, prep, collab, audio, mind-body, works */
{
const T = window.TW, S = T.S, B = T.B, $ = T.$, $$ = T.$$, esc = T.esc, wa = T.wa, ic = T.ic, icBox = T.icBox, V = T.V, after = T.after, COLORS = T.COLORS, HEX = T.HEX;
const P = S.prices, fmt = n => n.toLocaleString('fr-DZ').replace(/ | /g, ',') + ' ' + P.currency;
const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= SOUND ================= */
let AC = null, soundOn = T.store.get('sound'); if (soundOn == null) soundOn = true;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, t0, d, type, g, f2) { const a = ac(); if (!a) return; const o = a.createOscillator(), v = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, a.currentTime + t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + t0 + d); v.gain.setValueAtTime(0, a.currentTime + t0); v.gain.linearRampToValueAtTime(g, a.currentTime + t0 + .012); v.gain.exponentialRampToValueAtTime(.0001, a.currentTime + t0 + d); o.connect(v).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + d + .02); }
function noise(d, g, from, to) { const a = ac(); if (!a) return; const n = a.createBufferSource(), b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; n.buffer = b; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(from, a.currentTime); f.frequency.exponentialRampToValueAtTime(to, a.currentTime + d); const v = a.createGain(); v.gain.setValueAtTime(0, a.currentTime); v.gain.linearRampToValueAtTime(g, a.currentTime + d * .35); v.gain.exponentialRampToValueAtTime(.0001, a.currentTime + d); n.connect(f).connect(v).connect(a.destination); n.start(); }
const SFX = {
  pop: () => tone(660, 0, .09, 'sine', .07, 990),
  tick: () => tone(1200, 0, .04, 'triangle', .04),
  whoosh: () => noise(.32, .06, 400, 2600),
  chime: () => { tone(784, 0, .5, 'sine', .07); tone(1175, .09, .6, 'sine', .05); },
  unlock: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .08, .35, 'sine', .06)); },
  soft: () => tone(440, 0, .25, 'sine', .04, 520),
  rise: () => tone(330, 0, 1.6, 'sine', .05, 520),
  fall: () => tone(520, 0, 2.2, 'sine', .05, 300)
};
T.sfx = k => { if (!soundOn || !SFX[k]) return; try { SFX[k](); } catch (e) { } };
function soundBtn() {
  const b = document.createElement('button'); b.className = 'sbtn'; b.type = 'button';
  const paint = () => { b.innerHTML = soundOn ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'; b.setAttribute('aria-label', soundOn ? 'إيقاف الأصوات' : 'تشغيل الأصوات'); b.title = b.getAttribute('aria-label'); };
  b.onclick = () => { soundOn = !soundOn; T.store.set('sound', soundOn); paint(); if (soundOn) T.sfx('chime'); };
  paint(); return b;
}
document.addEventListener('click', e => {
  const t = e.target.closest('.btn,.opt,a.card,button.card,[data-c],[data-m]'); if (!t) return;
  if (t.classList.contains('opt')) T.sfx('tick'); else T.sfx('pop');
}, true);

/* ================= VOICE (device speech synthesis) — the visitor chooses a woman's or a man's voice.
   The old male voice (Piper ar_JO-kareem) is banned and never selected. ================= */
const FEMALE = ['amina', 'salma', 'zariyah', 'fatima', 'laila', 'layla', 'mouna', 'iman', 'sana', 'rana', 'noura', 'aisha', 'amal', 'reem', 'maryam', 'mariam', 'hoda', 'hala', 'lana', 'amira', 'yasmin'];
const MALE = ['maged', 'ismael', 'hamed', 'shakir', 'naayf', 'majed', 'tarik', 'bassel', 'hamdan', 'rami', 'omar', 'taim', 'moaz', 'jamal', 'ali', 'saleh', 'hedi', 'zaid', 'fahed'];
const BANNED = /kareem|karim/i;
const gender = () => T.store.get('voiceGender') === 'm' ? 'm' : 'f';
const arVoices = () => { try { return speechSynthesis.getVoices().filter(v => /^ar([-_]|$)/i.test(v.lang) && !BANNED.test(v.name)); } catch (e) { return []; } };
const vGender = v => { const n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase(); if (FEMALE.some(f => n.includes(f)) || /smtf\d|(^|[^a-z])f\d{2}|female|-arc-|-arz-|-ard-/.test(n)) return 'f'; if (MALE.some(m => n.includes(m)) || /smtm\d|(^|[^a-z])m\d{2}|(^|[^e])male|-are-|-arb-/.test(n)) return 'm'; return '?'; };
/* strict pick: a voice whose gender we can tell */
function pickVoice(g) {
  if (!('speechSynthesis' in window)) return null;
  const want = g || gender(), list = want === 'm' ? MALE : FEMALE;
  const score = v => { const n = v.name.toLowerCase(), i = list.findIndex(f => n.includes(f)); return (i > -1 ? 100 - i : 60) + (/dz/i.test(v.lang) ? 50 : 0) + (v.localService ? 0 : 5); };
  const best = arVoices().filter(v => vGender(v) === want).map(v => [score(v), v]).sort((a, b) => b[0] - a[0])[0];
  return best ? best[1] : null;
}
/* any Arabic voice on the device (gender unknown), used when the wanted gender is missing */
const anyArabic = () => arVoices()[0] || null;
const VOX = { v: null };
function loadVoice() { VOX.v = pickVoice() || anyArabic(); }
if ('speechSynthesis' in window) { loadVoice(); speechSynthesis.onvoiceschanged = loadVoice; }
let helped = 0;
function voiceHelp() { if (Date.now() - helped < 20000) return; helped = Date.now(); const ios = /iphone|ipad/i.test(navigator.userAgent);
  T.modal(`<h2>تفعيل الصوت العربي</h2><p>هاتفك لم يشغّل الصوت العربي بعد. فعّله مرة واحدة وسيعمل في كل المنصة:</p>${ios ? '<ol><li>الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات.</li><li>اختر «العربية» وحمّل صوتاً (مثل ماجد أو ليلى).</li><li>ارجع إلى المنصة واضغط «استمع» من جديد.</li></ol>' : '<ol><li>الإعدادات ← الإدارة العامة (أو النظام) ← اللغة ← تحويل النص إلى كلام.</li><li>اختر محرّك «خدمات Google للكلام»، ثم «تثبيت بيانات الصوت» ← العربية، وحمّلها.</li><li>ارجع إلى المنصة واضغط «استمع» من جديد.</li></ol>'}<p class="small muted">في انتظار ذلك، النص معروض أمامك والتمارين تعمل بالنغمات.</p>`); }
T.voice = {
  ok: () => 'speechSynthesis' in window,
  has: g => !!pickVoice(g) || !!anyArabic() || ('speechSynthesis' in window && !arVoices().length),
  name: () => { const v = VOX.v || pickVoice(); return v ? v.name.replace(/Microsoft |Online|\(Natural\)| - .*$/g, '').trim() : ''; },
  speak: (text, rate) => new Promise(res => {
    if (!('speechSynthesis' in window) || T.store.get('voiceOn') === false) return res(false);
    const v = pickVoice() || VOX.v || anyArabic();
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'ar-SA'; /* no listed voice: let the phone's TTS engine use its Arabic voice */
      u.rate = rate || .9; u.pitch = gender() === 'f' ? 1.05 : .98; let started = false;
      u.onstart = () => { started = true; }; u.onend = () => res(true); u.onerror = () => { if (!started) voiceHelp(); res(false); };
      speechSynthesis.speak(u); setTimeout(() => { if (!started && !speechSynthesis.speaking) { voiceHelp(); res(false); } }, 2500);
    } catch (e) { voiceHelp(); res(false); } }),
  stop: () => { try { speechSynthesis.cancel(); } catch (e) { } }
};
function voiceToggle() {
  const on = T.store.get('voiceOn') !== false, g = gender(), hf = T.voice.has('f'), hm = T.voice.has('m');
  if (!('speechSynthesis' in window)) return `<p class="note vtog">هذا المتصفّح لا يدعم القراءة الصوتية؛ التمارين تعمل بالنص والنغمات.</p>`;
  return `<div class="vtog card"><label class="chk" style="margin:0 0 8px"><input type="checkbox" data-voice ${on ? 'checked' : ''}><span>الإرشاد الصوتي</span></label>
    <div class="row" role="radiogroup" aria-label="اختيار الصوت"><button type="button" class="btn sm ${g === 'f' ? 'pu' : 'ghost'}" data-gender="f" ${hf ? '' : 'disabled'}>${ic('chat')} صوت امرأة</button><button type="button" class="btn sm ${g === 'm' ? 'p' : 'ghost'}" data-gender="m" ${hm ? '' : 'disabled'}>${ic('chat')} صوت رجل</button>
    <span class="small muted" id="vname">${esc(T.voice.name())}</span></div>${!pickVoice('f') || !pickVoice('m') ? `<p class="small muted" style="margin:6px 0 0">${!pickVoice('f') && !pickVoice('m') ? 'سيُستعمل الصوت العربي المثبّت في هاتفك.' : !pickVoice('f') ? 'الصوت النسائي غير مثبّت في هاتفك؛ سيُستعمل الصوت العربي المتاح.' : 'الصوت الرجالي غير مثبّت في هاتفك؛ سيُستعمل الصوت العربي المتاح.'}</p>` : ''}</div>`;
}
T.voiceToggle = voiceToggle;
document.addEventListener('change', e => { if (e.target.matches('[data-voice]')) { T.store.set('voiceOn', e.target.checked); if (!e.target.checked) T.voice.stop(); } });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-gender]'); if (g) { T.voice.stop(); T.store.set('voiceGender', g.dataset.gender); loadVoice(); $$('[data-gender]').forEach(b => b.className = 'btn sm ' + (b.dataset.gender === g.dataset.gender ? (g.dataset.gender === 'f' ? 'pu' : 'p') : 'ghost')); const n = $('#vname'); if (n) n.textContent = T.voice.name(); T.voice.speak(g.dataset.gender === 'f' ? 'مرحباً، أنا صوت الإرشاد.' : 'مرحباً، أنا صوت الإرشاد.'); return; }
  const r = e.target.closest('[data-read]'); if (r) { e.preventDefault(); const src = r.dataset.read ? document.querySelector(r.dataset.read) : null; const txt = (src ? src.innerText : r.dataset.text || '').trim(); if (!T.voice.ok()) return T.toast('هذا المتصفّح لا يدعم القراءة الصوتية'); if (r.classList.contains('reading')) { T.voice.stop(); r.classList.remove('reading'); return; } $$('.reading').forEach(x => x.classList.remove('reading')); r.classList.add('reading'); T.voice.speak(txt, .92).then(() => r.classList.remove('reading')); }
});
T.readBtn = sel => `<button class="btn ghost sm readbtn" type="button" data-read="${sel}">${ic('wind')} استمع</button>`;

/* ================= MOTION ================= */
const prog = document.createElement('div'); prog.className = 'sprog'; prog.innerHTML = '<i></i>'; document.body.appendChild(prog);
const onScroll = () => { const h = document.documentElement, m = h.scrollHeight - h.clientHeight; prog.firstChild.style.transform = `scaleX(${m > 0 ? h.scrollTop / m : 0})`; };
window.addEventListener('scroll', onScroll, { passive: true });
function counters(root) {
  $$('[data-count]', root || document).forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suf || '';
    if (reduced()) { el.textContent = end + suf; return; }
    const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    io.observe(el);
  });
}
T.onRoute = () => { if (T.voice) T.voice.stop(); setTimeout(() => { counters(); onScroll(); }, 30); };

/* ================= HOME (hero + navigator + wounds) ================= */
const origHome = V.home;
const scalesOnline = S.scales.filter(T.hasItems).length;
V.home = () => {
  const rest = origHome().replace(/^<section class="hero">[\s\S]*?<\/section>/, '');
  return `<section class="hero hero2">${mgHero()}<div class="wrap hgrid">
    <div class="rv"><span class="kicker">منصة نفسية متكاملة · وهران، الجزائر</span>
      <h1>Tabti Psy Wellness: علاج، قياس، ووعي نفسي في مكان واحد</h1>
      <p class="lead">جلسات معرفية سلوكية وEMDR، منصة جروح الطفولة، مكتبة مقاييس علمية مجانية، أدوات صوتية تفاعلية، وتطبيقات رقمية متخصّصة.</p>
      <div class="who">${B.logo ? `<img src="${esc(B.logo)}" alt="" style="width:48px;height:48px;object-fit:contain">` : icBox('shield', 'blue')}<div><b>${esc(B.person)}</b><div class="small muted">${esc(B.title)}</div><div class="small" style="color:var(--blue);font-weight:600">${esc(B.experience)}</div></div></div>
      <div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلستك</a><a class="btn pu" href="#wounds">${ic('layers')} منصة جروح الطفولة</a><a class="btn ghost" href="#navigator">${ic('compass')} من أين أبدأ؟</a></div></div>
    <div class="orbit rv" aria-hidden="true">
      <div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>
      <div class="face">${B.photo ? `<img src="${esc(B.photo)}" alt="">` : ''}</div>
      ${B.logo ? `<img class="badge" src="${esc(B.logo)}" alt="">` : ''}
      ${[['PHQ-9', 'blue', 0], ['EMDR', 'purple', 1], ['TCC', 'orange', 2], ['PSY SORTIE', 'green', 3], ['ACT', 'blue', 4]].map(c => `<span class="chip c-${c[1]}" style="--d:${c[2]}">${c[0]}</span>`).join('')}
    </div></div></section>
  <section class="stats"><div class="wrap">${[[S.scales.length, 'مقياساً علمياً', 'blue'], [scalesOnline, 'اختباراً أونلاين', 'orange'], [S.apps.length, 'تطبيقات رقمية', 'green'], [5, 'سنوات خبرة', 'purple', '+']].map(x => `<div class="stat c-${x[2]}"><b data-count="${x[0]}" data-suf="${x[3] || ''}">0</b><span>${x[1]}</span></div>`).join('')}</div></section>
  <div class="marq" aria-hidden="true"><div>${Array(2).fill(['العلاج المعرفي السلوكي', 'جروح الطفولة الخمسة', 'EMDR', 'نظرية التعلّق', 'القبول والالتزام', 'التنظيم الانفعالي', 'DSM-5-TR', 'المرونة النفسية', 'الوعي بالجسد'].map((t, i) => `<span style="--c:${HEX[COLORS[i % 4]]}">${t}</span>`).join('')).join('')}</div></div>
  <section class="band sky" id="nav-home"><div class="wrap"><div class="row" style="justify-content:space-between"><div><span class="kicker">الملّاح الذكي</span><h2 class="rv">أربع خطوات… وخريطة طريق شخصية</h2><p class="muted rv">أجب عن أربعة أسئلة قصيرة لتحصل على المقياس والمقال والتمرين والتطبيق المناسب لك.</p></div></div>${navWidget()}</div></section>
  <section class="band woundband"><div class="wrap hgrid">
    <div class="rv">${maskSVG()}</div>
    <div class="rv"><span class="kicker" style="color:var(--purple)">منصة جروح الطفولة</span><h2>${esc(S.woundsHub.hook)}</h2><p class="muted">${esc(S.woundsHub.lead)}</p>
      <div class="wchips">${S.wounds.map(w => `<a href="#wound-${w.k}" class="wchip c-${w.color}"><img src="${esc(S.woundExtra[w.k].img)}" alt=""><span>${esc(w.name)}<small>${esc(w.mask)}</small></span></a>`).join('')}</div>
      <div class="row" style="margin-top:16px"><a class="btn pu" href="#wounds">ادخل المنصة</a><a class="btn ghost" href="#quiz">اختبر جرحك الأقرب</a></div></div></div></section>` + rest;
};
const origHomeAfter = after.home;
after.home = () => { if (origHomeAfter) origHomeAfter(); wireNav($('#navw')); };
function mgHero() { return `<div class="mg big" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>`; }
function maskSVG() {
  return `<figure class="stage"><svg viewBox="0 0 440 420" role="img" aria-label="قناع يتشقّق ثم تتباعد أجزاؤه ويظهر رمز للوعي والتصالح مع الذات"><defs><radialGradient id="halo"><stop offset="0" stop-color="#FFF6E9"/><stop offset=".6" stop-color="#EEF2FB"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient><linearGradient id="mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7EBF5"/></linearGradient><linearGradient id="hg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1B5E91"/><stop offset="1" stop-color="#6D2077"/></linearGradient></defs>
<circle cx="220" cy="205" r="190" fill="url(#halo)"/><g class="m-float"><g class="m-whole"><path d="M120 120 Q220 80 320 120 Q336 230 284 300 Q220 352 156 300 Q104 230 120 120Z" fill="url(#mk)" stroke="#8F9AB8" stroke-width="4"/><path d="M156 178 Q178 166 200 180 M240 180 Q262 166 284 178" stroke="#5B6480" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M190 262 Q220 246 250 262" stroke="#5B6480" stroke-width="5" fill="none" stroke-linecap="round"/><path class="m-crack" pathLength="1" d="M232 96 L214 150 L234 186 L208 232 L226 270 L214 320" stroke="#6D2077" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="m-crack" pathLength="1" d="M214 150 L176 156 M208 232 L262 238" stroke="#6D2077" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
<path class="m-shard sh1" d="M120 120 Q170 100 232 96 L214 150 L176 156 L208 232 L226 270 L214 320 Q190 326 156 300 Q104 230 120 120Z" fill="url(#mk)" stroke="#AEB8D0" stroke-width="4" opacity="0"/><path class="m-shard sh2" d="M232 96 Q280 100 320 120 Q336 230 284 300 L262 238 L208 232 L234 186 L214 150Z" fill="url(#mk)" stroke="#AEB8D0" stroke-width="4" opacity="0"/><path class="m-shard sh3" d="M208 232 L262 238 L284 300 Q252 330 214 320 L226 270Z" fill="url(#mk)" stroke="#AEB8D0" stroke-width="4" opacity="0"/>
<g class="m-after"><g class="m-ray" stroke-linecap="round" stroke-width="5"><path d="M220 95v-22" stroke="#F39200"/><path d="M220 315v22" stroke="#5B9E38"/><path d="M110 205h-22" stroke="#1B5E91"/><path d="M330 205h22" stroke="#6D2077"/><path d="M142 127l-15-15" stroke="#5B9E38"/><path d="M298 283l15 15" stroke="#F39200"/><path d="M298 127l15-15" stroke="#1B5E91"/><path d="M142 283l-15 15" stroke="#6D2077"/></g><circle cx="220" cy="205" r="84" fill="#fff" stroke="url(#hg)" stroke-width="5"/><path d="M220 252S180 228 180 198a20 20 0 0 1 40-6 20 20 0 0 1 40 6c0 30-40 54-40 54Z" fill="url(#hg)"/><path d="M220 232v-34" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M220 206c-4-12-15-15-23-13 1 9 9 16 23 13Z" fill="#5B9E38"/></g></g></svg><figcaption>القناع يحمينا… ثم يضيّق حياتنا. الوعي يفتح طريق التصالح.</figcaption></figure>`;
}

/* ================= NAVIGATOR ================= */
const N = S.navigator;
function navWidget() {
  return `<div class="navw card" id="navw"><div class="nsteps">${[1, 2, 3, 4].map(i => `<i data-s="${i}"><b>${i}</b></i>`).join('')}</div><div class="nbody"></div></div>`;
}
function wireNav(box) {
  if (!box) return;
  const st = { step: 1, role: null, need: null, level: null, fmt: null };
  const body = $('.nbody', box);
  const opt = (k, label, extra = '') => `<button class="nopt" data-k="${esc(k)}" type="button">${extra}<span>${esc(label)}</span></button>`;
  const paint = () => {
    $$('.nsteps i', box).forEach(i => i.classList.toggle('on', +i.dataset.s <= st.step));
    let h = '';
    if (st.step === 1) h = `<h3>كيف يمكننا خدمتك؟</h3><div class="nopts">${N.roles.map(r => opt(r.k, r.label, `<span class="ic c-${r.color}" style="width:40px;height:40px;margin:0">${ic(r.icon)}</span>`)).join('')}</div>`;
    else if (st.step === 2) h = `<h3>${st.role === 'patient' ? 'في أيّ موضوع تبحث عن مساعدة؟' : st.role === 'self' ? 'ما الذي تريد أن تفهمه أو تطوّره؟' : 'ما الذي تبحث عنه؟'}</h3><div class="nopts">${N.needs[st.role].map(n => opt(n.k, n.label)).join('')}</div>`;
    else if (st.step === 3) { const L = ['patient', 'self'].includes(st.role) ? N.level.care : N.level.study; h = `<h3>${['patient', 'self'].includes(st.role) ? 'ما مدى تأثيره عليك؟' : 'ما مستواك؟'}</h3><div class="nopts">${L.map(l => opt(l[0], l[1])).join('')}</div>`; }
    else if (st.step === 4) h = `<h3>كيف تفضّل أن تتقدّم؟</h3><div class="nopts">${N.formats.map(f => opt(f[0], f[1])).join('')}</div>`;
    else h = roadmap(st);
    body.innerHTML = `<div class="nslide">${h}</div>${st.step > 1 && st.step < 6 ? `<button class="btn ghost sm" data-back type="button" style="margin-top:12px">${ic('arrow')} رجوع</button>` : ''}`;
  };
  body.addEventListener('click', e => {
    if (e.target.closest('[data-back]')) { st.step = Math.max(1, st.step - 1); return paint(); }
    if (e.target.closest('[data-reset]')) { Object.assign(st, { step: 1, role: null, need: null, level: null, fmt: null }); return paint(); }
    const b = e.target.closest('.nopt'); if (!b) return;
    const k = b.dataset.k;
    if (st.step === 1) st.role = k; else if (st.step === 2) { st.need = k; const n = N.needs[st.role].find(x => x.k === k); if (n.risk) { st.step = 6; T.sfx('soft'); return paint(); } } else if (st.step === 3) st.level = k; else if (st.step === 4) st.fmt = k;
    st.step++; if (st.step === 5) T.sfx('chime'); paint();
  });
  paint();
}
function roadmap(st) {
  const need = N.needs[st.role].find(x => x.k === st.need);
  if (need && need.risk) return `<div class="safety" role="alert"><h3>${ic('shield')} سلامتك أولاً</h3><p>${esc(S.emergency)}</p><div class="row"><a class="btn o" href="#services">اطلب جلسة نفسية</a><a class="btn ghost" href="#breathe">تمرين تهدئة الآن</a></div></div><button class="btn ghost sm" data-reset type="button">ابدأ من جديد</button>`;
  const items = need.links.map(l => ({ r: l[0], t: l[1], k: l[2] }));
  const care = ['patient', 'self'].includes(st.role);
  if (st.fmt === 'practice') items.push({ r: 'prep', t: 'مسار التحضير للجلسة (مستويات متدرّجة)', k: 'تمرين' }, { r: 'audio', t: 'تمارين موجّهة خطوة بخطوة', k: 'تمرين' });
  if (st.fmt === 'read') items.push({ r: 'articles', t: 'الموسوعة النفسية', k: 'مقال' }, { r: 'mind-body', t: 'الدماغ والجسد: الجانب العصبي والهرموني', k: 'مقال' });
  if (st.fmt === 'digital') items.push({ r: 'apps', t: st.role === 'patient' && st.need === 'trauma' ? 'تطبيق EMDR (ضمن جلسة)' : 'خرجات PSY SORTIE العلاجية في الطبيعة', k: 'تطبيق' });
  if (st.fmt === 'guided') items.push(care ? { r: 'services', t: 'جلسة فردية مع ' + B.person, k: 'جلسة' } : { r: 'collab', t: 'إشراف وتأطير إكلينيكي', k: 'تأطير' });
  if (care) { const pk = st.level === 'high' ? S.packages[2] : st.level === 'mid' ? S.packages[1] : S.packages[0]; items.push({ r: 'services', t: 'الباقة المقترحة: ' + pk.name, k: 'باقة' }); }
  else if (st.level === 'doc') items.push({ r: 'guide-2026', t: 'الدليل التطبيقي للأخصائي النفساني 2026', k: 'دليل' });
  const seen = new Set(), list = items.filter(i => { const key = i.r + i.t; if (seen.has(key)) return false; seen.add(key); return true; }).slice(0, 6);
  const msg = 'مرحباً، هذه خريطة الطريق التي اقترحتها منصة Tabti Psy Wellness عليّ:\n' + list.map((i, n) => `${n + 1}. ${i.t}`).join('\n') + '\nأرغب في الاستفسار.';
  return `<h3>${ic('compass')} خريطة طريقك الشخصية</h3><ol class="road">${list.map((i, n) => `<li style="--i:${n}"><a href="#${esc(i.r)}"><span class="tag">${esc(i.k)}</span> ${esc(i.t)}</a></li>`).join('')}</ol>
    ${care ? `<p class="small muted">اقتراحات استكشافية وليست تشخيصاً.</p>` : ''}<div class="row"><button class="btn g sm" type="button" data-contact="${esc(msg)}" data-title="خطّتي من Tabti Psy Wellness">${ic('chat')} أرسل خطّتي</button><button class="btn ghost sm" data-reset type="button">ابدأ من جديد</button></div>`;
}
V.navigator = () => T.head('الملّاح الذكي: من أين أبدأ؟', 'الملّاح', 'أربعة أسئلة قصيرة تصنع لك خريطة طريق شخصية داخل المنصة.') + `<section class="band" style="padding-top:22px"><div class="wrap" style="max-width:900px">${navWidget()}</div></section>`;
after.navigator = () => wireNav($('#navw'));

/* ================= CHILDHOOD WOUNDS PLATFORM ================= */
const H = S.woundsHub, bookOf = k => S.books.find(b => b.k === k), woundOf = k => S.wounds.find(w => w.k === k);
function priceBox(kind) {
  const p = P[kind]; return `<div class="pbox"><s>${fmt(p.regular)}</s><b>${fmt(p.offer)}</b><span class="tag c c-orange">${kind === 'single' ? 'خصم 50% · ' : ''}${esc(P.offerLabel)}</span></div>`;
}
function bookCard(b) {
  return `<article class="bk rv"><button class="cov" data-book="${b.id}" type="button" aria-label="${esc(b.title)}"><img src="${esc(b.cover)}" alt="غلاف ${esc(b.title)}" loading="lazy"></button>
    <div><span class="tag">${esc(b.badge)} · ${b.pages} صفحة</span><h3>${esc(b.title)}</h3><p class="small muted">${esc(b.subtitle)}</p>${priceBox('single')}
    <div class="row"><button class="btn pu sm" data-order="${b.id}" type="button">اطلب الكتيّب</button>${b.k ? `<a class="btn ghost sm" href="#wound-${b.k}">صفحة الجرح</a>` : ''}</div></div></article>`;
}
V.wounds = () => `<section class="whero">${mgHero()}<div class="wrap hgrid">
    <div class="rv"><span class="kicker" style="color:var(--purple)">منصة جروح الطفولة · ${esc(B.person)}</span><h1>${esc(H.hook)}</h1><p class="lead">${esc(H.lead)}</p>
      <div class="row"><a class="btn pu" href="#quiz">اكتشف جرحك الأقرب</a><a class="btn ghost" href="#wound-books">الكتيّبات العملية</a></div>
      <p class="small muted" style="margin-top:14px">الجروح الخمسة لغة وصفية لفهم الذات، مدعومة بـ: ${H.science.map(esc).join('، ')}. ليست تشخيصاً.</p></div>
    <div class="rv">${maskSVG()}</div></div></section>
  <section class="band"><div class="wrap"><h2 class="rv">الجروح الخمسة وأقنعتها</h2><div class="wgrid">${S.wounds.map((w, i) => { const x = S.woundExtra[w.k]; return `<a class="wcard rv c-${w.color}" href="#wound-${w.k}" style="--i:${i}"><div class="wimg"><img src="${esc(x.img)}" alt="" loading="lazy"></div><span class="tag c c-${w.color}">قناع ${esc(w.mask)}</span><h3>جرح ${esc(w.name)}</h3><p class="small muted">${esc(w.line)}</p><span class="small" style="color:var(--c);font-weight:700">صفحة الجرح ←</span></a>`; }).join('')}</div></div></section>
  <section class="band sky"><div class="wrap grid two" style="align-items:center"><div class="rv"><span class="kicker">فيديو مجاني</span><h2>${esc(H.video.title)}</h2><p class="muted">مدخل قصير يشرح كيف تتكرّر بعض الأنماط في حياتنا، وما الذي يمكن فعله.</p></div>
    <div class="rv vid"><video controls preload="none" playsinline poster="${esc(H.video.poster)}" src="${esc(H.video.src)}"></video></div></div></section>
  <section class="band" id="wound-books"><div class="wrap"><span class="kicker">سلسلة «رحلة تعافي جروح الطفولة»</span><h2 class="rv">ستّ كتيّبات عملية: الشامل + كتيّب لكل جرح</h2>
    <p class="muted rv">برنامج من 8 أسابيع بأدوات TCC وACT، خطة أمان، ونحو 23 أداة عملية. الطلب عبر واتساب، ويُرسل الكتيّب بعد التحقق من الوصل.</p>
    <div class="duo rv"><div><b>الثنائي:</b> الكتيّب الشامل + كتيّب جرح واحد</div>${priceBox('duo')}<button class="btn o sm" data-order="duo" type="button">اطلب الثنائي</button></div>
    <div class="books">${S.books.map(bookCard).join('')}</div>
    <h3 style="margin-top:26px">محتوى كل كتيّب (8 أسابيع)</h3><ol class="weeks">${H.contents.map((c, i) => `<li class="rv" style="--i:${i}"><b>${i + 1}</b>${esc(c)}</li>`).join('')}</ol></div></section>
  <section class="band sky2"><div class="wrap"><h2 class="rv">تطبيقات ومنصات البرنامج</h2><div class="grid">${H.apps.map(a => `<a class="card rv c-${a.color}" href="${esc(a.url)}" target="_blank" rel="noopener">${icBox(a.icon, a.color)}<h3>${esc(a.title)}</h3><p class="small muted">${esc(a.desc)}</p><span class="small" style="color:var(--blue)">افتح ↗</span></a>`).join('')}
    <a class="card rv c-blue" href="#quiz">${icBox('pulse', 'blue')}<h3>اختبار جروح الطفولة السريع</h3><p class="small muted">10 أسئلة بثلاث صيغ علمية مع نتيجة مجانية.</p></a>
    <a class="card rv c-green" href="#audio">${icBox('wind', 'green')}<h3>التمارين الموجّهة</h3><p class="small muted">تنفّس ومسح جسدي خطوة بخطوة.</p></a></div></div></section>
  <section class="band"><div class="wrap grid two"><div class="card rv"><span class="tag c c-purple">ويبينار مجاني · يُعلن الموعد قريباً</span><h3 style="margin-top:10px">${esc(H.webinar.title)}</h3><ul class="dsm">${H.webinar.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn ghost sm" href="${esc(H.webinar.telegram)}" target="_blank" rel="noopener">أعلمني عند تحديد الموعد (تيليغرام)</a></div>
    <div class="safety rv" style="margin:0"><h3>إذا كان المحتوى ثقيلاً عليك</h3><p>${esc(S.emergency)}</p><a class="btn ghost sm" href="#breathe">تمرين تهدئة</a></div></div></section>`;
function woundPage(k) {
  const w = woundOf(k), x = S.woundExtra[k], b = bookOf(k), idx = S.wounds.indexOf(w);
  return `<section class="whero c-${w.color}">${mgHero()}<div class="wrap hgrid">
    <div class="rv"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="#wounds">جروح الطفولة</a> / ${esc(w.name)}</div>
      <span class="kicker" style="color:var(--c)">الجرح ${idx + 1} من 5 · قناع ${esc(w.mask)}</span><h1>جرح ${esc(w.name)}</h1><p class="lead">${esc(w.line)}</p>
      <blockquote class="qt" id="wq">«${esc(b.quote)}»</blockquote>
      <div class="row"><button class="btn pu" data-order="${b.id}" type="button">اطلب كتيّب ${esc(w.name)}</button><a class="btn ghost" href="#quiz">اختبر نفسك</a></div></div>
    <div class="rv wfig"><div class="halo"></div><img src="${esc(x.img)}" alt="رسم توضيحي لجرح ${esc(w.name)}"></div></div></section>
  <section class="band"><div class="wrap grid two">
    <div class="card rv" id="wsigns"><div class="row" style="justify-content:space-between"><h3 style="margin:0">كيف يظهر هذا الجرح اليوم؟</h3>${T.readBtn('#wsigns')}</div><ul class="dsm">${x.signs.map(s => `<li>${esc(s)}</li>`).join('')}</ul><p style="margin:12px 0 0"><b>الحاجة غير المُشبعة:</b> ${esc(x.need)}</p><p class="small muted" style="margin:8px 0 0">قناع ${esc(w.mask)} كان طريقة ذكية للحماية في الطفولة؛ الهدف ليس نزعه بالقوة بل فهمه واختيار ما يخدمك اليوم.</p></div>
    <div class="card rv" id="wex"><div class="row" style="justify-content:space-between"><h3 style="margin:0">تمرين قصير الآن</h3>${T.readBtn('#wex ol')}</div><ol class="steps">${['لاحظ آخر موقف شعرت فيه بهذا الجرح.', 'سمِّ الشعور بكلمة واحدة، وقدّر شدّته من 0 إلى 10.', `ماذا أراد قناع ${w.mask} أن يحميك منه؟`, 'ما الفعل الصغير الذي يعبّر عن حاجتك الحقيقية اليوم؟'].map(s => `<li>${esc(s)}</li>`).join('')}</ol><a class="btn ghost sm" href="#cards">بطاقات الإسعاف النفسي</a></div></div></section>
  <section class="band sky"><div class="wrap bk big rv"><button class="cov" data-book="${b.id}" type="button"><img src="${esc(b.cover)}" alt="غلاف ${esc(b.title)}"></button>
    <div><span class="tag">${esc(b.badge)} · ${b.pages} صفحة</span><h2>${esc(b.title)}</h2><p class="lead muted">${esc(b.subtitle)}</p><p>${esc(b.desc)}</p><p><b>ما ستجده:</b> ${esc(b.benefit)}</p><p><b>لمن؟</b> ${esc(b.audience)}</p>${priceBox('single')}
      <div class="row"><button class="btn pu" data-order="${b.id}" type="button">اطلب الكتيّب</button><button class="btn ghost" data-order="duo" type="button">الثنائي مع الشامل (${fmt(P.duo.offer)})</button></div></div></div></section>
  <section class="band"><div class="wrap"><h2>الجروح الأخرى</h2><div class="wchips">${S.wounds.filter(o => o.k !== k).map(o => `<a href="#wound-${o.k}" class="wchip c-${o.color}"><img src="${esc(S.woundExtra[o.k].img)}" alt=""><span>${esc(o.name)}<small>${esc(o.mask)}</small></span></a>`).join('')}</div></div></section>`;
}
S.wounds.forEach(w => { V['wound-' + w.k] = () => woundPage(w.k); after['wound-' + w.k] = wireOrders; });
after.wounds = wireOrders;
function wireOrders() {
  $$('[data-order]').forEach(b => b.onclick = () => orderDialog(b.dataset.order));
  $$('[data-book]').forEach(b => b.onclick = () => { const bk = S.books.find(x => x.id === b.dataset.book); T.modal(`<img src="${esc(bk.cover)}" alt="غلاف ${esc(bk.title)}" style="width:100%;border-radius:12px"><h3 style="margin-top:12px">${esc(bk.title)}</h3>`, false); });
}
T.orderDialog = id => orderDialog(id);
function orderDialog(id) {
  const duo = id === 'duo', bk = S.books.find(x => x.id === id);
  const m = T.modal(`<h2>طلب ${duo ? 'الثنائي' : 'كتيّب'}</h2><p class="muted">${duo ? 'الكتيّب الشامل + كتيّب جرح واحد تختاره' : esc(bk.title)} — ${fmt(duo ? P.duo.offer : P.single.offer)}</p>
    <form id="of" novalidate>${duo ? `<label class="f" for="ow">كتيّب الجرح</label><select class="in" id="ow">${S.books.filter(b => b.k).map(b => `<option>${esc(b.title)}</option>`).join('')}</select>` : ''}
    <label class="f" for="on">الاسم</label><input class="in" id="on" required autocomplete="name"><label class="f" for="oc">البلد</label><input class="in" id="oc" value="الجزائر">
    <label class="f" for="op">وسيلة الدفع</label><select class="in" id="op">${S.payMethods.map(p => `<option>${p}</option>`).join('')}</select>
    <p class="note">نجهّز لك رسالة الطلب لترسلها في رسالة خاصة على إنستغرام. الطلب لا يعني الدفع؛ تُرسل تفاصيل الدفع ثم يُرسل الكتيّب بعد التحقق من الوصل. لا نطلب أبداً كلمات السر أو رموز OTP.</p><p class="err" id="oerr"></p>
    <button class="btn g" type="submit">${ic('check')} جهّز الطلب</button></form>`);
  $('#of', m).addEventListener('submit', e => {
    e.preventDefault(); const name = $('#on', m).value.trim(); if (name.length < 2) return $('#oerr', m).textContent = 'يرجى كتابة الاسم.';
    const prod = duo ? 'الكتيّب الشامل + ' + $('#ow', m).value : bk.title;
    const msg = `مرحباً، أريد اقتناء منتجات جروح الطفولة.\n\nالاسم: ${name}\nالبلد: ${$('#oc', m).value.trim()}\nالمنتج المختار: ${prod}\nعدد الكتيبات: ${duo ? 2 : 1}\nالسعر: ${fmt(duo ? P.duo.offer : P.single.offer)}\nوسيلة الدفع: ${$('#op', m).value}\n\nأرجو تزويدي بتفاصيل الدفع وإجراءات تأكيد الطلب.\n\nسأرسل وصل الدفع بعد إتمام العملية.`;
    T.hook('leads', { kind: 'order', name, product: prod }); T.sfx('chime');
    T.closeModal(); T.contact(msg, 'طلب الكتيّب');
  });
}

/* ================= CBT CASE FORMULATION LAB ================= */
const GRID = [['situation', 'الموقف'], ['thought', 'الفكرة التلقائية'], ['emotion', 'الانفعال وشدّته'], ['behavior', 'السلوك'], ['physio', 'الاستجابة الجسدية']];
V.lab = () => T.head('مختبر صياغة الحالة المعرفية', '<a href="#tools">الأدوات</a> / المختبر', 'للطلبة والمتربّصين: اقرأ الحالة، املأ شبكة التحليل الوظيفي، اختر فرضيات التشخيص الفارقي وفق DSM-5-TR، ثم افتح الصياغة النموذجية.') +
  `<section class="band" style="padding-top:20px"><div class="wrap"><div class="tabs" role="tablist">${S.lab.map((c, i) => `<button class="btn sm ${i ? 'ghost' : 'p'}" data-case="${c.id}" role="tab">${esc(c.name)}</button>`).join('')}</div><div id="labc"></div></div></section>`;
after.lab = () => {
  const show = id => {
    const c = S.lab.find(x => x.id === id), d = T.store.get('lab_' + id) || {};
    $$('[data-case]').forEach(b => b.className = 'btn sm ' + (b.dataset.case === id ? 'p' : 'ghost'));
    $('#labc').innerHTML = `<div class="grid two" style="margin-top:16px;align-items:start"><div class="card c-${c.color}" style="border-top:5px solid var(--c)"><span class="tag c c-${c.color}">حالة تدريبية</span><h2 style="margin-top:8px">${esc(c.name)}</h2><p class="small muted">${esc(c.meta)}</p><p style="font-size:17px;line-height:1.9">${esc(c.story)}</p></div>
      <form class="card" id="lf2"><h3>1. شبكة التحليل الوظيفي</h3><div class="flow">${GRID.map((g, i) => `<label class="fbox" style="--i:${i}"><b>${g[1]}</b><textarea class="in" rows="2" data-g="${g[0]}">${esc(d[g[0]] || '')}</textarea></label>`).join('<span class="arr">↓</span>')}</div>
      <h3 style="margin-top:18px">2. فرضيات التشخيص الفارقي (DSM-5-TR)</h3><p class="small muted">علّم الفرضيات التي تُبقيها أو تحتاج فحصاً.</p>${c.hyps.map((h, i) => `<label class="chk"><input type="checkbox" data-h="${i}" ${(d.h || []).includes(i) ? 'checked' : ''}><span>${esc(h[0])}</span></label>`).join('')}
      <h3 style="margin-top:12px">3. صياغتك المختصرة</h3><textarea class="in" rows="4" data-g="form">${esc(d.form || '')}</textarea>
      <p class="err" id="lerr2"></p><div class="row"><button class="btn pu" type="submit">${ic('lock')} افتح الصياغة النموذجية</button><button class="btn ghost sm" type="button" id="lprint">${ic('print')} طباعة A4</button></div></form></div><div id="lres"></div>`;
    const f = $('#lf2'), save = () => { const o = {}; $$('[data-g]', f).forEach(t => o[t.dataset.g] = t.value); o.h = $$('[data-h]:checked', f).map(x => +x.dataset.h); T.store.set('lab_' + id, o); return o; };
    f.addEventListener('input', save);
    f.addEventListener('submit', e => {
      e.preventDefault(); const o = save();
      if (GRID.some(g => (o[g[0]] || '').trim().length < 3)) return $('#lerr2').textContent = 'املأ خانات الشبكة الخمس أولاً.';
      if (!o.h.length) return $('#lerr2').textContent = 'اختر فرضية واحدة على الأقل.';
      $('#lerr2').textContent = '';
      T.requireUser(() => {
        T.sfx('unlock');
        $('#lres').innerHTML = `<div class="result rv in" style="margin-top:18px"><span class="kicker">الصياغة النموذجية · بإشراف ${esc(B.person)}</span>
          <div class="scroll"><table class="stack2"><thead><tr><th>البعد</th><th>إجابتك</th><th>النموذج</th></tr></thead><tbody>${GRID.map(g => `<tr><td data-l="البعد"><b>${g[1]}</b></td><td data-l="إجابتك">${esc(o[g[0]])}</td><td data-l="النموذج">${esc(c.model[g[0]])}</td></tr>`).join('')}</tbody></table></div>
          <h3 style="margin-top:16px">التشخيص الفارقي</h3>${c.hyps.map((h, i) => { const picked = o.h.includes(i), ok = picked === h[1]; return `<div class="hyp ${ok ? 'ok' : 'no'}"><b>${ok ? '✓' : '✗'} ${esc(h[0])}</b> <span class="tag">${h[1] ? 'تُبقى / تُفحص' : 'تُستبعد'}</span><p class="small" style="margin:4px 0 0">${esc(h[2])}</p></div>`; }).join('')}
          <h3 style="margin-top:16px">الصياغة والخطة</h3><p>${esc(c.model.formulation)}</p><p class="small muted">حالة خيالية للتدريب. الصياغة نموذج تعليمي يُناقش في الإشراف ولا يُعمَّم على حالات حقيقية دون تقييم.</p></div>`;
        $('#lres').scrollIntoView({ behavior: 'smooth' });
      }, 'سجّل حساباً مجانياً لفتح الصياغة النموذجية.');
    });
    $('#lprint').onclick = () => { const o = save(); T.printDoc('مختبر صياغة الحالة', T.sheetHead('صياغة الحالة المعرفية: ' + c.name, ['تدريب', 'TCC', 'DSM-5-TR', 'حالة خيالية']) + `<p>${esc(c.story)}</p><table><tr><th>البعد</th><th>إجابة المتدرّب</th></tr>${GRID.map(g => `<tr><td><b>${g[1]}</b></td><td>${esc(o[g[0]] || '')}</td></tr>`).join('')}</table><h2>الفرضيات المختارة</h2><ul>${o.h.map(i => `<li>${esc(c.hyps[i][0])}</li>`).join('') || '<li>—</li>'}</ul><h2>الصياغة</h2><p>${esc(o.form || '')}</p>`, 'lab-' + id); };
  };
  $$('[data-case]').forEach(b => b.onclick = () => show(b.dataset.case)); show(S.lab[0].id);
};

/* ================= POCKET COPING CARDS ================= */
V.cards = () => T.head('بطاقات الإسعاف النفسي', '<a href="#tools">الأدوات</a> / بطاقات الإسعاف', 'بطاقات واضحة للّحظات الصعبة. استمع إليها، احفظها على هاتفك، أو اطبعها في ورقة A4.') +
  `<section class="band" style="padding-top:22px"><div class="wrap">${voiceToggle()}<div class="row" style="margin-bottom:16px"><button class="btn p" id="cprint">${ic('print')} طباعة البطاقات الأربع A4</button></div>
  <div class="ccards">${S.copingCards.map((c, i) => `<article class="ccard rv c-${c.color}" style="--i:${i}" id="cc-${c.id}"><div class="cbar">${COLORS.map(k => `<i style="background:${HEX[k]}"></i>`).join('')}</div><div class="chd">${B.logo ? `<img src="${esc(B.logo)}" alt="">` : ''}<span>Tabti Psy Wellness</span></div><h3>${esc(c.title)}</h3><p class="anc">${esc(c.anchor)}</p><ol>${c.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="cft">${esc(B.person)} · <span dir="ltr">${esc(B.instagram.handle)}</span><br>طوارئ: أقرب أخصائي نفسي أو مصلحة استعجالات</p><div class="row">${T.readBtn('#cc-' + c.id)}<button class="btn sm ghost" data-png="${c.id}" type="button">${ic('doc')} حفظ كصورة للهاتف</button></div></article>`).join('')}</div></div></section>`;
after.cards = () => {
  $('#cprint').onclick = () => T.printDoc('بطاقات الإسعاف النفسي', T.sheetHead('بطاقات الإسعاف النفسي', ['نوبة الهلع', 'الاجترار الليلي', 'جرح الرفض', 'الفيض الانفعالي']) + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8mm">${S.copingCards.map((c, i) => `<div style="border:2px solid ${HEX[COLORS[i]]};border-radius:12px;padding:10px;break-inside:avoid"><h2 style="margin-top:0;color:${HEX[COLORS[i]]}">${esc(c.title)}</h2><p style="background:#F0F7FF;padding:6px;border-radius:8px"><b>${esc(c.anchor)}</b></p><ol>${c.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p style="font-size:10.5px">طوارئ: أقرب أخصائي نفسي أو أقرب مصلحة استعجالات</p></div>`).join('')}</div>`, 'coping-cards');
  $$('[data-png]').forEach(b => b.onclick = () => cardPNG(S.copingCards.find(c => c.id === b.dataset.png)));
};
function wrapLines(ctx, text, w) { const words = text.split(' '), out = []; let line = ''; words.forEach(wd => { const t = line ? line + ' ' + wd : wd; if (ctx.measureText(t).width > w && line) { out.push(line); line = wd; } else line = t; }); if (line) out.push(line); return out; }
async function cardPNG(c) {
  try { await document.fonts.ready; } catch (e) { }
  const W = 1080, Hh = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const x = cv.getContext('2d');
  const col = HEX[c.color] || HEX.blue; x.fillStyle = '#fff'; x.fillRect(0, 0, W, Hh); x.fillStyle = '#F0F7FF'; x.fillRect(0, 0, W, 420);
  COLORS.forEach((k, i) => { x.fillStyle = HEX[k]; x.fillRect(i * W / 4, 0, W / 4, 18); });
  x.globalAlpha = .12; x.fillStyle = col; x.beginPath(); x.arc(W - 60, 330, 260, 0, 7); x.fill(); x.globalAlpha = 1;
  if (B.logo) { await new Promise(r => { const im = new Image(); im.onload = () => { x.drawImage(im, W / 2 - 90, 70, 180, 180); r(); }; im.onerror = r; im.src = B.logo; }); }
  x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#173B5C'; x.font = '700 44px Alexandria, sans-serif'; x.fillText('Tabti Psy Wellness', W / 2, 310);
  x.fillStyle = col; x.font = '800 86px Alexandria, sans-serif'; x.fillText(c.title, W / 2, 540);
  x.fillStyle = '#F0F7FF'; const ay = 600; x.beginPath(); x.roundRect ? x.roundRect(80, ay, W - 160, 260, 36) : x.rect(80, ay, W - 160, 260); x.fill();
  x.fillStyle = '#13263A'; x.font = '600 46px "IBM Plex Sans Arabic", sans-serif'; wrapLines(x, c.anchor, W - 240).forEach((l, i) => x.fillText(l, W / 2, ay + 100 + i * 64));
  x.textAlign = 'right'; let y = 980;
  c.steps.forEach((s, i) => { x.fillStyle = col; x.beginPath(); x.arc(W - 120, y - 16, 38, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '800 40px Alexandria, sans-serif'; x.textAlign = 'center'; x.fillText(String(i + 1), W - 120, y - 2); x.textAlign = 'right'; x.fillStyle = '#13263A'; x.font = '500 42px "IBM Plex Sans Arabic", sans-serif'; const ls = wrapLines(x, s, W - 300); ls.forEach((l, j) => x.fillText(l, W - 190, y + j * 58)); y += Math.max(1, ls.length) * 58 + 70; });
  x.fillStyle = '#173B5C'; x.fillRect(0, Hh - 230, W, 230); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 40px Alexandria, sans-serif'; x.fillText(B.person, W / 2, Hh - 150);
  x.font = '500 34px "IBM Plex Sans Arabic", sans-serif'; x.fillText('Instagram ' + B.instagram.handle, W / 2, Hh - 90);
  cv.toBlob(async blob => {
    const name = 'tabti-card-' + c.id + '.png';
    if (T.dl) { try { await T.dl.save({ filename: name, data: blob }); return T.toast('تم الحفظ ✓'); } catch (e) { } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); T.toast('تم التحضير ✓'); }
    catch (e) { T.modal(`<p>اضغط مطوّلاً على الصورة لحفظها:</p><img src="${URL.createObjectURL(blob)}" style="width:100%;border-radius:12px" alt="${esc(c.title)}">`); }
  }, 'image/png');
}

/* ================= SESSION PREP (progressive levels) ================= */
V.prep = () => T.head('جهّز نفسك للجلسة', '<a href="#tools">الأدوات</a> / التحضير للجلسة', 'أربعة مستويات متدرّجة: كل مستوى يُفتح بعد إكمال السابق. في النهاية ترسل ملخّصاً منظّماً إلى الأخصائي عبر واتساب قبل جلستك.') +
  `<section class="band" style="padding-top:22px"><div class="wrap" style="max-width:900px"><div class="lvbar" id="lvbar"></div><div id="lvs"></div>
  <div class="card" id="lvsum" style="margin-top:18px"></div><p class="note" style="margin-top:12px">إجاباتك محفوظة على جهازك فقط حتى ترسلها بنفسك. تجنّب كتابة تفاصيل حسّاسة جداً في واتساب؛ يمكنك قولها في الجلسة.</p>
  <button class="btn ghost sm" id="lvclr" type="button">مسح إجاباتي من هذا الجهاز</button></div></section>`;
after.prep = () => {
  const L = S.prep, d = T.store.get('prep') || {};
  const done = lv => lv.fields.every(f => (d[f[0]] || '').trim().length >= 2);
  const paint = () => {
    let open = 0; while (open < L.length && done(L[open])) open++;
    $('#lvbar').innerHTML = L.map((l, i) => `<i class="${i < open ? 'ok' : i === open ? 'cur' : ''}" style="--c:${HEX[l.color]}"><b>${i < open ? '✓' : i + 1}</b></i>`).join('<span></span>');
    $('#lvs').innerHTML = L.map((l, i) => { const lock = i > open; return `<div class="lv card c-${l.color}${lock ? ' lockd' : ''}" style="border-inline-start:5px solid var(--c)"><h3>${lock ? ic('lock') + ' ' : ''}${esc(l.title)}</h3>${lock ? '<p class="small muted" style="margin:0">يُفتح بعد إكمال المستوى السابق.</p>' : l.fields.map(f => `<label class="f">${esc(f[1])}</label><textarea class="in" rows="2" data-p="${f[0]}">${esc(d[f[0]] || '')}</textarea>`).join('')}</div>`; }).join('');
    const all = open >= L.length;
    $('#lvsum').innerHTML = all ? `<h3>${ic('check')} ملخّصك جاهز</h3><pre class="cite" style="direction:rtl;text-align:right;white-space:pre-wrap">${esc(summary())}</pre><div class="row">${T.store.get('lead') ? `<a class="btn g" href="${wa(summary())}" target="_blank" rel="noopener">${ic('wa')} أرسل الملخّص مع طلب جلستك</a>` : `<a class="btn g" href="#services">اطلب جلسة لإرسال الملخّص</a>`}<button class="btn ghost" id="lvcp" type="button">${ic('copy')} نسخ</button></div><p class="small muted">يُرسل الملخّص إلى الأخصائي ضمن طلب الجلسة فقط.</p>` : `<p class="muted" style="margin:0">أكمل المستويات الأربعة لتصدير الملخّص.</p>`;
    $$('[data-p]').forEach(t => t.addEventListener('input', () => { const before = open; d[t.dataset.p] = t.value; T.store.set('prep', d); let o2 = 0; while (o2 < L.length && done(L[o2])) o2++; if (o2 > before) { T.sfx('unlock'); T.toast(o2 >= L.length ? 'اكتمل التحضير ✓' : 'فُتح المستوى ' + (o2 + 1)); paint(); const nx = $$('#lvs .lv')[o2]; if (nx) nx.scrollIntoView({ behavior: 'smooth', block: 'center' }); } else if (all !== (o2 >= L.length)) paint(); }));
    const cp = $('#lvcp'); if (cp) cp.onclick = () => T.copyText(summary());
  };
  const summary = () => 'ملخّص التحضير للجلسة — Tabti Psy Wellness\n\n' + L.map(l => '• ' + l.title + '\n' + l.fields.map(f => '- ' + f[1] + ': ' + (d[f[0]] || '').trim()).join('\n')).join('\n\n');
  $('#lvclr').onclick = () => { Object.keys(d).forEach(k => delete d[k]); T.store.set('prep', {}); paint(); T.toast('تم المسح'); };
  paint();
};

/* ================= ACADEMIC & WORKSHOP COLLABORATION ================= */
const C = S.collab;
V.collab = () => T.head('التعاون الأكاديمي والورشات', 'التعاون', `للجامعات ومخابر البحث والمؤسسات: ورشات، محاضرات، إشراف إكلينيكي، وتعاون بحثي مع ${esc(B.person)} — ${esc(B.title)}.`) +
  `<section class="band" style="padding-top:22px"><div class="wrap"><div class="grid">${C.offers.map(o => `<div class="card rv c-${o.color}" style="border-top:4px solid var(--c)">${icBox(o.icon, o.color)}<h3>${esc(o.title)}</h3><p class="small muted">${esc(o.desc)}</p></div>`).join('')}</div>
  <div class="tags" style="margin:18px 0">${C.audiences.map((a, i) => `<span class="tag c c-${COLORS[i % 4]}">${esc(a)}</span>`).join('')}</div>
  <div class="grid two" style="align-items:start"><form class="card" id="cf" novalidate><h3>طلب تعاون رسمي</h3>
    <label class="f" for="ci">المؤسسة</label><input class="in" id="ci" required>
    <label class="f" for="ct">نوع الطلب</label><select class="in" id="ct">${C.types.map(t => `<option>${esc(t)}</option>`).join('')}</select>
    <div class="grid two" style="gap:0 12px"><div><label class="f" for="cn">اسم المسؤول</label><input class="in" id="cn" required></div><div><label class="f" for="cr">الصفة</label><input class="in" id="cr"></div></div>
    <div class="grid two" style="gap:0 12px"><div><label class="f" for="ce">البريد الإلكتروني</label><input class="in" id="ce" type="email" dir="ltr" required></div><div><label class="f" for="cp">الهاتف</label><input class="in" id="cp" type="tel" dir="ltr"></div></div>
    <div class="grid two" style="gap:0 12px"><div><label class="f" for="cfmt">الصيغة</label><select class="in" id="cfmt"><option>أونلاين</option><option>حضوري (وهران)</option><option>حضوري (ولاية أخرى)</option><option>حسب الاتفاق</option></select></div><div><label class="f" for="cdt">التاريخ المقترح</label><input class="in" id="cdt" type="date"></div></div>
    <label class="f" for="cs">عدد المشاركين التقريبي</label><input class="in" id="cs" type="number" min="1">
    <label class="f" for="cm">الموضوع والأهداف</label><textarea class="in" id="cm" rows="4" required></textarea>
    <p class="err" id="cerr"></p><button class="btn p" type="submit">${ic('check')} جهّز الطلب</button></form>
  <div class="card"><h3>معلومات التواصل الرسمية</h3><p><b>${esc(B.person)}</b><br>${esc(B.title)}</p><p dir="ltr" style="text-align:right">Instagram ${esc(B.instagram.handle)} · TikTok ${esc(B.tiktok.handle)}${B.facebook ? ' · Facebook ' + esc(B.facebook.handle) : ''}</p><p dir="ltr" style="text-align:right">${esc(B.city)}</p>
    <p class="note">نرسل مقترحاً مفصّلاً (المحتوى، المدة، الصيغة) بعد دراسة الطلب.</p><a class="btn ghost sm" href="#guide-2026">الدليل التطبيقي للأخصائي النفساني</a></div></div></div></section>`;
after.collab = () => $('#cf').addEventListener('submit', e => {
  e.preventDefault(); const v = id => $('#' + id).value.trim();
  if (!v('ci') || !v('cn') || !v('cm')) return $('#cerr').textContent = 'املأ المؤسسة واسم المسؤول والموضوع.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('ce'))) return $('#cerr').textContent = 'البريد الإلكتروني غير صحيح.';
  const o = { institution: v('ci'), type: v('ct'), contact: v('cn'), role: v('cr'), email: v('ce'), phone: v('cp'), format: v('cfmt'), date: v('cdt'), size: v('cs'), topic: v('cm') };
  T.hook('leads', Object.assign({ kind: 'collab' }, o)); T.sfx('chime');
  const msg = `طلب تعاون أكاديمي — Tabti Psy Wellness\n\nالمؤسسة: ${o.institution}\nنوع الطلب: ${o.type}\nالمسؤول: ${o.contact}${o.role ? ' (' + o.role + ')' : ''}\nالبريد: ${o.email}\nالهاتف: ${o.phone || '—'}\nالصيغة: ${o.format}\nالتاريخ المقترح: ${o.date || '—'}\nعدد المشاركين: ${o.size || '—'}\n\nالموضوع والأهداف:\n${o.topic}`;
  $('#cerr').textContent = ''; T.contact(msg, 'طلب تعاون أكاديمي');
});

/* ================= AUDIO LIBRARY + GUIDED PLAYER ================= */
const A = S.audio;
V.audio = () => T.head('التمارين والشروحات الصوتية', '<a href="#tools">الأدوات</a> / الصوت', 'تمارين وشروحات بصوت نسائي هادئ، مع النص على الشاشة دائماً.') +
  `<section class="band" style="padding-top:22px"><div class="wrap">${voiceToggle()}<h2>تمارين موجّهة</h2><div class="grid two">${A.guided.map(g => `<div class="card gx c-${g.color}" data-gx="${g.id}"><div class="row" style="justify-content:space-between">${icBox(g.icon, g.color)}<span class="tag">${g.steps.length} خطوة</span></div><h3>${esc(g.title)}</h3>
    <div class="gviz"><div class="gorb"></div><p class="gline">اضغط «ابدأ» واجلس براحة.</p></div><div class="bar"><i class="gp"></i></div><div class="row" style="margin-top:12px"><button class="btn g gplay" type="button">ابدأ</button><button class="btn ghost sm gstop" type="button">إيقاف</button></div></div>`).join('')}</div>
  <h2 style="margin-top:34px">شروحات صوتية قصيرة</h2><div class="grid">${A.memos.map(m => `<div class="card memo c-${m[3]}">${icBox(m[2], m[3])}<h3>${esc(m[1])}</h3><p class="small">${esc(m[4])}</p><button class="btn ghost sm" data-memo="${m[0]}" type="button">${ic('wind')} استمع</button></div>`).join('')}</div>
  <p class="note" style="margin-top:16px">${esc(A.note)}</p></div></section>`;
let gTimer = null;
function stopGuided() { clearTimeout(gTimer); T.voice.stop(); $$('.gx').forEach(c => { c.classList.remove('run'); const o = $('.gorb', c); if (o) o.className = 'gorb'; }); }
const tIn = () => T.sfx('rise'), tOut = () => T.sfx('fall');
after.audio = () => {
  $$('[data-memo]').forEach(b => b.onclick = async () => {
    const m = A.memos.find(x => x[0] === b.dataset.memo); stopGuided();
    if (!T.voice.ok()) return T.toast('هذا المتصفّح لا يدعم القراءة الصوتية — النص معروض أعلاه');
    if (T.store.get('voiceOn') === false) return T.toast('فعّل «إرشاد بصوت نسائي» أعلى الصفحة');
    $$('[data-memo]').forEach(x => x.classList.remove('p')); b.classList.add('p'); await T.voice.speak(m[1] + '. ' + m[4], .9); b.classList.remove('p');
  });
  $$('.gx').forEach(card => {
    const g = A.guided.find(x => x.id === card.dataset.gx), line = $('.gline', card), orb = $('.gorb', card), pb = $('.gp', card);
    $('.gstop', card).onclick = () => { stopGuided(); line.textContent = 'توقّف التمرين.'; pb.style.width = '0'; };
    $('.gplay', card).onclick = () => {
      stopGuided(); card.classList.add('run'); let i = 0;
      const next = () => {
        if (!document.body.contains(card)) return;
        if (i >= g.steps.length) { line.textContent = 'انتهى التمرين. لاحظ كيف تشعر الآن.'; T.sfx('chime'); card.classList.remove('run'); orb.className = 'gorb'; return; }
        const [, txt, pause, ph] = g.steps[i]; line.textContent = txt; pb.style.width = ((i + 1) / g.steps.length * 100) + '%';
        orb.className = 'gorb' + (ph ? ' ' + ph : ''); orb.style.transitionDuration = (pause || 4) + 's';
        if (ph === 'in') tIn(); else if (ph === 'out') tOut(); else T.sfx('soft');
        i++;
        const useV = T.voice.ok() && T.store.get('voiceOn') !== false;
        if (useV) T.voice.speak(txt, ph ? .8 : .88).then(spoke => { if (!card.classList.contains('run')) return; gTimer = setTimeout(next, ((spoke ? 0 : Math.max(3, Math.round(txt.length / 14))) + (pause || 2)) * 1000); });
        else gTimer = setTimeout(next, ((ph ? 0 : Math.max(3, Math.round(txt.length / 14))) + (pause || 2)) * 1000);
      };
      next();
    };
  });
};
/* voice cues on the breathing pacer */
const origBreathe = after.breathe;
after.breathe = () => {
  origBreathe();
  const card = $('.pacer').closest('.card'); const row = document.createElement('label'); row.className = 'chk'; row.style.justifyContent = 'center';
  row.innerHTML = `<input type="checkbox" id="vcue" ${T.store.get('vcue') === false ? '' : 'checked'}><span>إرشاد صوتي (شهيق / زفير)${T.voice.ok() ? '' : ' بنغمات ناعمة'}</span>`; card.appendChild(row); if (T.voice.ok()) card.insertAdjacentHTML('beforeend', voiceToggle());
  $('#vcue').onchange = e => T.store.set('vcue', e.target.checked);
  let last = ''; const t = $('#pt');
  new MutationObserver(() => { const w = t.textContent.split(' ')[0]; if (w === last) return; last = w; if (!$('#vcue') || !$('#vcue').checked) return; const fem = T.voice.ok() && T.store.get('voiceOn') !== false && $('#vcue') && $('#vcue').checked; if (w === 'شهيق') fem ? T.voice.speak('شهيق', .8) : T.sfx('rise'); else if (w === 'زفير') fem ? T.voice.speak('زفير', .8) : T.sfx('fall'); else if (w === 'احبس') fem ? T.voice.speak('احبس', .8) : T.sfx('soft'); }).observe(t, { childList: true, characterData: true, subtree: true });
};

/* ================= MIND–BODY: neuro, hormones, sophrology, reflexology ================= */
const REFS = {
  mcewen: 'McEwen, B. S. (1998). Protective and damaging effects of stress mediators. New England Journal of Medicine, 338(3), 171–179.',
  ledoux: 'LeDoux, J. E. (2000). Emotion circuits in the brain. Annual Review of Neuroscience, 23, 155–184.',
  lieberman: 'Lieberman, M. D., Eisenberger, N. I., Crockett, M. J., Tom, S. M., Pfeifer, J. H., & Way, B. M. (2007). Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli. Psychological Science, 18(5), 421–428.',
  lehrer: 'Lehrer, P. M., & Gevirtz, R. (2014). Heart rate variability biofeedback: How and why does it work? Frontiers in Psychology, 5, 756.',
  zaccaro: 'Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., & Gemignani, A. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353.',
  manzoni: 'Manzoni, G. M., Pagnini, F., Castelnuovo, G., & Molinari, E. (2008). Relaxation training for anxiety: A ten-years systematic review with meta-analysis. BMC Psychiatry, 8, 41.',
  jacobson: 'Jacobson, E. (1938). Progressive relaxation (2nd ed.). University of Chicago Press.',
  ernst: 'Ernst, E., Posadzki, P., & Lee, M. S. (2011). Reflexology: An update of a systematic review of randomised clinical trials. Maturitas, 68(2), 116–120.',
  moncrieff: 'Moncrieff, J., Cooper, R. E., Stockmann, T., Amendola, S., Hengartner, M. P., & Horowitz, M. A. (2023). The serotonin theory of depression: A systematic umbrella review of the evidence. Molecular Psychiatry, 28, 3243–3256.',
  heinrichs: 'Heinrichs, M., Baumgartner, T., Kirschbaum, C., & Ehlert, U. (2003). Social support and oxytocin interact to suppress cortisol and subjective responses to psychosocial stress. Biological Psychiatry, 54(12), 1389–1398.'
};
const ref = k => `<p class="cite small" style="margin-top:8px">${esc(REFS[k])}</p>`;
const CHEM = [
  ['الكورتيزول', 'هرمون', 'blue', 'يفرزه قشر الكظر عبر محور HPA. يرتفع صباحاً بشكل طبيعي ويساعد على تعبئة الطاقة. ارتفاعه المزمن مرتبط باضطراب النوم والذاكرة والمناعة.', 'mcewen'],
  ['الأدرينالين والنورأدرينالين', 'هرمون / ناقل', 'orange', 'استجابة سريعة خلال ثوانٍ (المحور الودّي–الكظري): تسارع القلب والتنفس واستعداد للمواجهة أو الهروب. هذا ما تشعر به في نوبة الهلع.', 'mcewen'],
  ['الأوكسيتوسين', 'هرمون', 'green', 'يرتبط بالتعلّق والثقة. في دراسة مخبرية، خفّف الأوكسيتوسين مع الدعم الاجتماعي ارتفاع الكورتيزول أثناء الضغط.', 'heinrichs'],
  ['السيروتونين', 'ناقل عصبي', 'purple', 'يشارك في تنظيم المزاج والنوم والشهية. فكرة «الاكتئاب = نقص سيروتونين» تبسيط لا تدعمه الأدلة الحالية؛ الاكتئاب متعدّد العوامل.', 'moncrieff'],
  ['الدوبامين', 'ناقل عصبي', 'orange', 'يرتبط بالدافعية والتوقّع والتعلّم بالمكافأة أكثر من «المتعة» وحدها. لهذا يفيد التنشيط السلوكي: الفعل يسبق الرغبة أحياناً.', null],
  ['GABA', 'ناقل عصبي', 'blue', 'الناقل المثبّط الرئيسي في الدماغ؛ يساعد على تهدئة النشاط العصبي.', null]
];
V['mind-body'] = () => T.head('الدماغ والجسد: علم النفس العصبي والهرموني', 'الدماغ والجسد', 'شروحات توعوية علمية بمصادرها، ومحاكاة تفاعلية لما يحدث في الجسد والدماغ أثناء الضغط والانفعال والتنفّس.') +
  `<section class="band" style="padding-top:22px"><div class="wrap">
  <div class="tabs scroll" style="display:flex;gap:8px;margin-bottom:18px">${[['sim-stress', 'محاكاة الضغط'], ['sim-amyg', 'الإنذار والتفكير'], ['sim-hrv', 'التنفّس والقلب'], ['chem', 'الهرمونات والنواقل'], ['sophro', 'السفرولوجيا'], ['reflexo', 'الرفلكسولوجي']].map(t => `<a class="btn ghost sm" href="#mind-body" data-jump="${t[0]}">${t[1]}</a>`).join('')}</div>

  <div class="card sim" id="sim-stress"><span class="kicker">محاكاة 1</span><h2>ماذا يحدث في جسدك أثناء الضغط؟</h2><p class="muted">محوران: الاستجابة السريعة (الأدرينالين، ثوانٍ) والاستجابة الهرمونية الأبطأ (الكورتيزول، تبلغ ذروتها بعد نحو 20–30 دقيقة). حرّك المؤشرات وشاهد المنحنيات (تمثيل تعليمي مبسّط، ليس قياساً حقيقياً).</p>
    <div class="grid two"><div><label class="f">شدّة الموقف الضاغط: <b id="sv1">6</b>/10</label><input type="range" min="0" max="10" value="6" id="si1" class="rng">
      <label class="f">مدّة الضغط: <b id="sv2">10</b> دقيقة</label><input type="range" min="1" max="60" value="10" id="si2" class="rng">
      <label class="chk"><input type="checkbox" id="si3"><span>بعد الموقف: تنفّس بطيء + دعم اجتماعي (تعافٍ أسرع)</span></label>
      <div class="hpa"><span style="--c:#1B5E91">الوطاء (CRH)</span>→<span style="--c:#6D2077">النخامية (ACTH)</span>→<span style="--c:#F39200">الكظر (كورتيزول)</span></div></div>
      <div class="fig" style="min-height:280px"><svg id="ssv" style="direction:ltr"></svg></div></div>${ref('mcewen')}</div>

  <div class="card sim" id="sim-amyg"><span class="kicker">محاكاة 2</span><h2>اللوزة الدماغية والقشرة الجبهية: الإنذار والتفكير</h2><p class="muted">اللوزة تكتشف الخطر بسرعة، والقشرة الجبهية تساعد على تقييم الموقف وتنظيم الانفعال. جرّب الأدوات وشاهد مستوى الإنذار.</p>
    <div class="grid two" style="align-items:center"><div class="brain"><svg viewBox="0 0 320 220" aria-label="رسم مبسّط للدماغ"><path d="M60 140 C30 120 30 60 80 45 C110 15 190 15 220 40 C270 45 295 90 280 130 C270 165 230 180 200 175 C185 195 120 195 105 175 C80 175 65 160 60 140Z" fill="#F0F7FF" stroke="#1B5E91" stroke-width="3"/><circle id="pfc" cx="235" cy="85" r="30" fill="#5B9E38" opacity=".35"/><text x="235" y="90" text-anchor="middle" font-size="12" fill="#173B5C" font-weight="700">القشرة الجبهية</text><circle id="amy" cx="150" cy="130" r="18" fill="#B3261E" opacity=".7"/><text x="150" y="165" text-anchor="middle" font-size="12" fill="#173B5C" font-weight="700">اللوزة</text></svg></div>
      <div><div class="lbl" style="display:flex;justify-content:space-between;font-weight:700"><span>مستوى الإنذار</span><span id="alv">80%</span></div><div class="bar" style="height:16px"><i id="alb" style="width:80%;background:#B3261E"></i></div>
        <div class="row" style="margin-top:14px"><button class="btn ghost sm" data-a="label" type="button">سمِّ الشعور</button><button class="btn ghost sm" data-a="breath" type="button">تنفّس بطيء</button><button class="btn ghost sm" data-a="reapp" type="button">إعادة تقييم الفكرة</button><button class="btn ghost sm" data-a="trig" type="button">مثير جديد</button></div>
        <p class="small" id="amsg" style="margin-top:10px">مثير مخيف: اللوزة نشطة جداً.</p></div></div>${ref('ledoux')}${ref('lieberman')}</div>

  <div class="card sim" id="sim-hrv"><span class="kicker">محاكاة 3</span><h2>التنفّس البطيء وتقلّب نبض القلب</h2><p class="muted">مع الشهيق يتسارع القلب قليلاً ومع الزفير يتباطأ. عند التنفّس البطيء (نحو 6 أنفاس في الدقيقة) يكبر هذا التقلّب، وهو مؤشر يرتبط بالتنظيم الذاتي. (منحنى تعليمي مبسّط.)</p>
    <label class="f">معدّل التنفّس: <b id="hv">6</b> أنفاس/دقيقة</label><input type="range" min="4" max="20" value="6" id="hr" class="rng">
    <div class="fig" style="min-height:220px"><canvas id="hcv" style="position:absolute;inset:0;width:100%;height:100%"></canvas></div><p class="small" id="hmsg"></p>${ref('lehrer')}${ref('zaccaro')}</div>

  <div id="chem"><h2 style="margin-top:30px">الهرمونات والنواقل العصبية: بلا تبسيط مضلِّل</h2><div class="grid">${CHEM.map(c => `<div class="card rv c-${c[2]}" style="border-top:4px solid var(--c)"><span class="tag c c-${c[2]}">${c[1]}</span><h3 style="margin-top:8px">${c[0]}</h3><p class="small">${c[3]}</p>${c[4] ? ref(c[4]) : ''}</div>`).join('')}</div></div>

  <div class="card sim" id="sophro" style="margin-top:26px"><span class="kicker">تقنية جسدية–ذهنية</span><h2>السفرولوجيا (Sophrologie)</h2>
    <div class="grid two"><div><p>طوّرها الطبيب النفسي ألفونسو كايسيدو في ستينيات القرن العشرين، وتجمع بين الاسترخاء، التنفّس، الوعي بالجسد، والتخيّل الإيجابي («الاسترخاء الديناميكي»).</p>
      <p><b>ماذا تقول الأدلة؟</b> الأبحاث الخاصة بالسفرولوجيا تحديداً قليلة ومعظمها دراسات صغيرة. لكن مكوّناتها (التدريب على الاسترخاء والتنفّس) لها أدلة جيدة في خفض القلق.</p>
      <p class="note">نستعملها في المنصة كأدوات استرخاء ضمن إطار TCC، لا كعلاج قائم بذاته للاضطرابات.</p></div>
      <div><h3>جلسة محاكاة: الاسترخاء الديناميكي</h3><div class="sophro"><div class="fig2"><svg viewBox="0 0 120 200"><circle cx="60" cy="30" r="18" fill="#E0F2FE" stroke="#1B5E91" stroke-width="3"/><path id="sb" d="M60 50 L60 120 M60 65 L28 100 M60 65 L92 100 M60 120 L40 185 M60 120 L80 185" stroke="#1B5E91" stroke-width="6" stroke-linecap="round" fill="none"/></svg><div class="glow" id="sgl"></div></div>
        <p class="gline" id="sline">اضغط «ابدأ» لجلسة من 6 مراحل (نحو دقيقتين).</p><div class="row"><button class="btn g sm" id="sgo" type="button">ابدأ</button><a class="btn ghost sm" href="#audio">المسح الجسدي الموجّه</a></div></div></div></div>
    ${ref('manzoni')}${ref('jacobson')}</div>

  <div class="card sim" id="reflexo" style="margin-top:26px"><span class="kicker">تقييم نقدي</span><h2>الرفلكسولوجي (Réflexologie)</h2>
    <div class="grid two"><div><p><b>الادّعاء:</b> أن نقاطاً في القدم أو اليد «تقابل» أعضاء الجسم، وأن الضغط عليها يعالج تلك الأعضاء.</p>
      <p><b>ماذا تقول الأدلة؟</b> مراجعة منهجية للتجارب العشوائية خلصت إلى عدم وجود دليل مقنع على فعالية الرفلكسولوجي لأي حالة طبية. لا يوجد أساس تشريحي أو عصبي معروف لـ«خرائط» القدم.</p>
      <p><b>ما قد يفيد فعلاً:</b> اللمس اللطيف والتدليك قد يمنحان إحساساً مؤقتاً بالراحة والاسترخاء، مثل أي تجربة هادئة ومريحة.</p>
      <p class="note">البديل المدعوم علمياً للتوتر والقلق: الاسترخاء العضلي التدريجي، التنفّس البطيء، والعلاج المعرفي السلوكي.</p></div>
      <div><h3>محاكاة: لمس واسترخاء (دون ادّعاءات علاجية)</h3><div class="foot"><svg viewBox="0 0 160 260" id="fsv"><path d="M80 20 C120 20 135 70 128 120 C122 170 135 215 108 240 C88 258 52 252 44 225 C36 195 52 170 46 130 C38 80 42 20 80 20Z" fill="#FFF6EC" stroke="#F39200" stroke-width="3"/></svg></div>
        <p class="small" id="fmsg">المس القدم لتحريك موجة استرخاء، ثم خذ زفيراً طويلاً.</p></div></div>${ref('ernst')}</div>
  </div></section>`;
after['mind-body'] = () => {
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = $('#' + a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
  /* stress curves */
  const sv = $('#ssv'); const drawS = () => {
    if (!document.body.contains(sv)) return ro.disconnect();
    const W = sv.clientWidth, Hh = sv.clientHeight, I = +$('#si1').value, D = +$('#si2').value, rec = $('#si3').checked; $('#sv1').textContent = I; $('#sv2').textContent = D;
    sv.setAttribute('viewBox', `0 0 ${W} ${Hh}`); const T0 = 120, px = t => 30 + t / T0 * (W - 40), py = v => Hh - 28 - v * (Hh - 50);
    const adr = t => t < D ? I / 10 * (1 - Math.exp(-t / .5)) * (.75 + .25 * Math.exp(-t / 8)) : I / 10 * .8 * Math.exp(-(t - D) / (rec ? 2 : 4));
    const cor = t => { const k = rec ? 25 : 45; const up = I / 10 * (1 - Math.exp(-t / 12)) * Math.min(1, .4 + D / 30); return t < D + 20 ? up : up * Math.exp(-(t - D - 20) / k); };
    const path = f => Array.from({ length: 121 }, (_, i) => (i ? 'L' : 'M') + px(i).toFixed(1) + ' ' + py(Math.min(1, f(i))).toFixed(1)).join('');
    sv.innerHTML = `<rect x="${px(0)}" y="18" width="${px(D) - px(0)}" height="${Hh - 46}" fill="#FFF6E8"/><text x="${px(D / 2)}" y="34" font-size="11" text-anchor="middle" fill="#8A4B00">الموقف</text>
      <line x1="30" x2="${W - 10}" y1="${Hh - 28}" y2="${Hh - 28}" stroke="#D6E6F5"/>${[0, 30, 60, 90, 120].map(t => `<text x="${px(t)}" y="${Hh - 10}" font-size="11" fill="#4A5B6E" text-anchor="middle">${t}د</text>`).join('')}
      <path d="${path(adr)}" fill="none" stroke="#F39200" stroke-width="3"/><path d="${path(cor)}" fill="none" stroke="#1B5E91" stroke-width="3"/>
      <text x="${W - 14}" y="26" font-size="12" text-anchor="end" fill="#F39200" font-weight="700">الأدرينالين (سريع)</text><text x="${W - 14}" y="44" font-size="12" text-anchor="end" fill="#1B5E91" font-weight="700">الكورتيزول (أبطأ)</text>`;
  };
  const ro = new ResizeObserver(drawS); ro.observe(sv); ['si1', 'si2', 'si3'].forEach(id => $('#' + id).addEventListener('input', drawS));
  /* amygdala */
  let al = 80; const setA = (v, m) => { al = Math.max(5, Math.min(100, v)); $('#alv').textContent = al + '%'; $('#alb').style.width = al + '%'; $('#alb').style.background = al > 60 ? '#B3261E' : al > 30 ? '#F39200' : '#5B9E38'; $('#amy').setAttribute('r', 10 + al / 8); $('#amy').setAttribute('opacity', .3 + al / 150); $('#pfc').setAttribute('opacity', .25 + (100 - al) / 140); $('#amsg').textContent = m; };
  $$('[data-a]').forEach(b => b.onclick = () => ({ label: () => setA(al - 18, 'تسمية الشعور بالكلمات ارتبطت بانخفاض نشاط اللوزة في الدراسات التصويرية.'), breath: () => setA(al - 14, 'الزفير الطويل ينشّط الجهاز اللاودّي ويخفّف الاستثارة الجسدية.'), reapp: () => setA(al - 20, 'إعادة التقييم المعرفي تستدعي القشرة الجبهية لتنظيم الاستجابة.'), trig: () => { T.sfx('soft'); setA(85, 'مثير جديد: اللوزة تستجيب بسرعة قبل التفكير الواعي.'); } })[b.dataset.a]());
  /* HRV */
  const cv = $('#hcv'); let raf, t0 = performance.now();
  const loop = now => { if (!document.body.contains(cv)) return cancelAnimationFrame(raf); const W = cv.clientWidth, Hh = cv.clientHeight; if (cv.width !== W * 2) { cv.width = W * 2; cv.height = Hh * 2; } const x = cv.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, W, Hh);
    const br = +$('#hr').value, amp = 4 + 14 * Math.exp(-Math.pow((br - 6) / 3.2, 2)), t = (now - t0) / 1000;
    x.strokeStyle = '#D6E6F5'; x.beginPath(); x.moveTo(0, Hh / 2); x.lineTo(W, Hh / 2); x.stroke();
    x.strokeStyle = '#5B9E38'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= W; i += 3) { const tt = t - (W - i) / 60, br2 = Math.sin(2 * Math.PI * br / 60 * tt); x.lineTo(i, Hh * .3 - br2 * 22); } x.stroke();
    x.strokeStyle = '#B3261E'; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i <= W; i += 3) { const tt = t - (W - i) / 60, hrv = 70 + amp * Math.sin(2 * Math.PI * br / 60 * tt); x.lineTo(i, Hh * .95 - (hrv - 45) * (Hh * .55 / 50)); } x.stroke();
    x.fillStyle = '#5B9E38'; x.font = '600 12px IBM Plex Sans Arabic'; x.textAlign = 'right'; x.fillText('التنفّس', W - 6, 16); x.fillStyle = '#B3261E'; x.fillText('نبض القلب', W - 6, Hh - 8);
    raf = requestAnimationFrame(loop); };
  const hm = () => { const b = +$('#hr').value; $('#hv').textContent = b; $('#hmsg').textContent = b >= 5 && b <= 7 ? 'منطقة الرنين: أكبر تقلّب في نبض القلب مع كل نفس.' : b > 12 ? 'تنفّس سريع: تقلّب صغير؛ يشبه ما يحدث أثناء التوتر.' : 'جرّب الاقتراب من 6 أنفاس في الدقيقة.'; };
  $('#hr').addEventListener('input', hm); hm(); if (!reduced()) raf = requestAnimationFrame(loop); else loop(performance.now());
  /* sophrology */
  const SPH = [['اجلس منتصباً بارتياح، وأغمض عينيك أو ثبّت نظرك.', 'h'], ['شهيق، ارفع كتفيك قليلاً واحبس النفس ثانيتين…', 'up'], ['زفير طويل: أنزل كتفيك ودع التوتر ينساب.', 'down'], ['لاحظ الإحساس في كتفيك وذراعيك الآن.', 'h'], ['تخيّل مكاناً هادئاً: ألوانه، أصواته، حرارته.', 'glow'], ['خذ نفساً عميقاً، حرّك أصابعك، وعد إلى المكان.', 'h']];
  let si = 0, st = null; $('#sgo').onclick = () => { clearTimeout(st); si = 0; const nx = () => { if (si >= SPH.length || !document.body.contains($('#sline'))) { if ($('#sline')) $('#sline').textContent = 'انتهت الجلسة.'; T.sfx('chime'); return; } const [t, a] = SPH[si++]; $('#sline').textContent = t; const sb = $('#sb'); sb.style.transform = a === 'up' ? 'translateY(-6px)' : 'none'; $('#sgl').className = 'glow' + (a === 'glow' ? ' on' : ''); T.sfx('soft'); st = setTimeout(nx, 9000); }; nx(); };
  /* reflexology touch */
  $('#fsv').addEventListener('pointerdown', e => { const s = $('#fsv'), r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 160, y = (e.clientY - r.top) / r.height * 260; const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 6); c.setAttribute('class', 'ripple'); s.appendChild(c); setTimeout(() => c.remove(), 1600); T.sfx('soft'); $('#fmsg').textContent = 'لاحظ الإحساس… ثم زفير طويل. الراحة هنا من اللمس والانتباه، لا من «خريطة أعضاء».'; });
};

/* ================= MY WORKS (all Claude projects) ================= */
const WORKS = [
  ['منصات وتطبيقات', [['منصة جروح الطفولة (داخل هذه المنصة)', '#wounds', 'layers'], ['مساحة المشتركين: برنامج جروح الطفولة', 'https://claude.ai/artifact/ALC1LkH6twpXSZDuJXesxv', 'layers'], ['اختبار قناعك الخفي', 'https://claude.ai/artifact/LLDnD4kQ3mTWMCvZ42sKXJ', 'eye'], ['PSY SORTIE — الخرجات العلاجية', 'https://claude.ai/artifact/HNfFBGb1ge7MWAx2nYMNo9', 'leaf'], ['تطبيق فحص الاكتئاب', 'https://claude.ai/artifact/8t6REcSwiuXFCDaVQ4TZZt', 'pulse'], ['متجر الكتيّبات', 'https://claude.ai/artifact/KE1feC7BoALbtnQnkCZ2hf', 'book'], ['المنصة الأولى: تابتي وليد', 'https://claude.ai/artifact/8baqAj9bChmo7bxtcSkHff', 'globe'], ['TABTI WALID — المنصة (نسخة سابقة)', 'https://claude.ai/artifact/GnmQMFhwhg9zKewEFWLvb2', 'globe']]],
  ['أدلة وكتيّبات', [['تغلّب على الاكتئاب: دليل عملي بالعلاج المعرفي السلوكي', 'https://claude.ai/artifact/SsB9BW9zVqx3GstLVLpDjv', 'doc'], ['تغلّب على القلق والضغط والتوتر: دليل عملي بـ TCC', 'https://claude.ai/artifact/Xk2pNJrojtArqTfcfogVoh', 'doc'], ['فصل ثابت لكتيّبات جروح الطفولة', 'https://claude.ai/artifact/69QskBhmyFTxX6j6dw1F8a', 'doc'], ['الدليل التطبيقي للأخصائي النفساني 2026', '#guide-2026', 'book']]],
  ['عروض وتصاميم', [['عرض: جروح الطفولة من الفهم إلى التعافي', 'https://claude.ai/artifact/Vf1BFD8SfEwAWuczCu9CZL', 'grid'], ['تصميم ترويج كتاب جروح الطفولة و5 كتيبات', 'https://claude.ai/artifact/TgouLddGmmTbNdKkhBFnRP', 'grid'], ['منشور إنستغرام: جروح الطفولة الخمسة', 'https://claude.ai/artifact/3CEnNRvUZF33aowshDAfW9', 'grid']]]
];
V.works = () => T.head('أعمالي', 'أعمالي', `كل مشاريع ${esc(B.person)} الرقمية في مكان واحد: منصات، تطبيقات، أدلة، عروض وتصاميم.`) +
  `<section class="band" style="padding-top:22px"><div class="wrap">${WORKS.map((g, gi) => `<h2 class="rv">${esc(g[0])}</h2><div class="grid" style="margin-bottom:26px">${g[1].map((w, i) => { const ext = w[1].startsWith('http'); return `<a class="card rv c-${COLORS[(gi + i) % 4]}" href="${esc(w[1])}"${ext ? ' target="_blank" rel="noopener"' : ''}>${icBox(w[2], COLORS[(gi + i) % 4])}<h3>${esc(w[0])}</h3><span class="small" style="color:var(--blue)">${ext ? 'افتح ↗' : 'داخل المنصة ←'}</span></a>`; }).join('')}</div>`).join('')}
  <p class="note">روابط claude.ai تفتح لصاحب الحساب، وتصبح متاحة للزوار بعد مشاركتها من صفحة كل عمل.</p></div></section>`;
T.privateWorks = [['خطة تسويق جروح الطفولة', 'https://claude.ai/artifact/R7hZhQBJYaC37Us73QWosh'], ['استراتيجية مونتاج المحتوى', 'https://claude.ai/artifact/6zYsUKkQyXudknMnJoDWMG'], ['تقييم حساب @tabtiwalid.psy واستراتيجية المحتوى', 'https://claude.ai/artifact/YJC7p2fZNHC2Pxcw8Gt8dr'], ['سلسلة جروح الطفولة — دليل الإنتاج والحلقة الأولى', 'https://claude.ai/artifact/2D1ahXMdqHjKkwnkm4ozsJ'], ['خطة تطبيق الاكتئاب (Whiteboard)', 'https://claude.ai/artifact/TdcP4Y5eRZG2C91njyKeW7']];

/* ================= tools + personas get the new modules ================= */
const origTools = V.tools;
V.tools = () => origTools().replace('</div></section>', [['navigator', 'compass', 'blue', 'الملّاح الذكي', 'خريطة طريق شخصية في 4 خطوات'], ['lab', 'flask', 'green', 'مختبر صياغة الحالة', '3 حالات تدريبية + DSM-5-TR'], ['cards', 'shield', 'orange', 'بطاقات الإسعاف النفسي', 'صورة للهاتف أو A4'], ['prep', 'check', 'purple', 'التحضير للجلسة', 'مستويات متدرّجة + واتساب'], ['audio', 'wind', 'green', 'التمارين الموجّهة', 'تنفّس ومسح جسدي خطوة بخطوة'], ['mind-body', 'pulse', 'blue', 'الدماغ والجسد', 'محاكاة عصبية وهرمونية'], ['works', 'grid', 'purple', 'أعمالي', 'كل المشاريع']].map(t => `<a class="card rv" href="#${t[0]}">${icBox(t[1], t[2])}<h3>${t[3]}</h3><p class="small muted">${t[4]}</p></a>`).join('') + '</div></section>');
const addLinks = { 'for-clients': [['navigator', 'الملّاح الذكي: من أين أبدأ؟'], ['cards', 'بطاقات الإسعاف النفسي'], ['prep', 'جهّز نفسك للجلسة'], ['audio', 'التمارين الموجّهة']], 'for-public': [['wounds', 'منصة جروح الطفولة'], ['mind-body', 'الدماغ والجسد: محاكاة تفاعلية']], 'for-students': [['lab', 'مختبر صياغة الحالة المعرفية']], 'for-researchers': [['collab', 'التعاون الأكاديمي والورشات']] };
S.personas.forEach(p => { (addLinks[p.id] || []).forEach(l => p.links.push(l)); });

/* ================= boot additions ================= */
T.boot2 = () => { const h = $('.hbar'); if (h) h.insertBefore(soundBtn(), $('#hcta')); };
}
