/* Tabti Psy Wellness — interactive animated avatar of Tabti Walid (official reference image, layered rig: body / head / raised hand)
   States: welcome (hand wave), idle (breathing, micro head motion, natural blinking), talking (amplitude-driven lip-sync + gestures, audio only when provided),
   interaction (looks toward hovered CTA + presenting gesture + contextual bubble). Respects prefers-reduced-motion, pauses off-screen, static fallback.
   Voice: NO synthetic voice. Add real recordings in data.js → SITE.avatar.voice = { welcome: 'assets/voice/welcome.mp3', services: '…' } */
{
const T = window.TW, S = window.SITE || {}, $ = T.$, $$ = T.$$, esc = T.esc, after = T.after, B = T.B;
const CFG = Object.assign({ enabled: true, base: 'assets/avatar/', voice: {}, cues: {} }, S.avatar || {});
if (CFG.enabled) {
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const HEAD = [655, 520], HAND = [195, 835], EYES = [[578, 303], [713, 292]];
const TIPS = { '#services': 'هنا تحجز جلستك، أونلاين أو في العيادة 🤝', '#library': 'المقاييس مجانية… ابدأ بالتي تشبهك', '#breathe': 'لنأخذ نفساً هادئاً معاً', '#relax': 'مساحة الاسترخاء بانتظارك 🌿', '#art': 'لوّن وارسم… فالفن يقول ما تعجز عنه الكلمات', '#topics': 'اختر المحور الذي يشبه ما تمرّ به', '#me': 'مساحتك العلاجية الخاصة، بأمان', '#start': 'لا تعرف من أين تبدأ؟ سأوجّهك', '#ba': 'خطوة صغيرة اليوم… تصنع فرقاً', '#wounds': 'رحلة فهم جروح الطفولة تبدأ من هنا' };

const stage = () => `<div class="avs" id="avs" role="img" aria-label="${esc(B.person)} يرحّب بك">
  <div class="avbg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>
  <svg class="avsvg" viewBox="0 0 1186 1326" aria-hidden="true"><defs>
    <linearGradient id="avlid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A5C4B"/><stop offset=".7" stop-color="#B8735C"/><stop offset="1" stop-color="#A9654F"/></linearGradient>
    <clipPath id="avcl"><ellipse cx="${EYES[0][0]}" cy="${EYES[0][1]}" rx="27" ry="17"/><ellipse cx="${EYES[1][0]}" cy="${EYES[1][1]}" rx="27" ry="17"/></clipPath></defs>
    <g id="avAll"><g id="avBody"><image href="${CFG.base}body.webp" width="1186" height="1326"/></g>
      <g id="avHand"><image href="${CFG.base}hand.webp" width="1186" height="1326"/></g>
      <g id="avHead"><image href="${CFG.base}head.webp" width="1186" height="1326"/>
        <g clip-path="url(#avcl)">${EYES.map(([x, y], i) => `<g class="avlid" id="avl${i}"><rect x="${x - 30}" y="${y - 20}" width="60" height="40" fill="url(#avlid)"/><path d="M${x - 26} ${y + 18}Q${x} ${y + 24} ${x + 26} ${y + 18}" stroke="#2b1a16" stroke-width="3" fill="none"/></g>`).join('')}</g>
        <ellipse id="avMouth" cx="657" cy="436" rx="26" ry="0" fill="#4a1f1c" opacity=".88"/></g></g></svg>
  <img class="avstatic" src="${CFG.base}full.webp" alt="" hidden>
  <div class="avbub" id="avbub" aria-live="polite"></div>
  <div class="avctl" id="avctl" hidden><button type="button" id="avplay" aria-label="استمع لرسالة الترحيب">▶ استمع</button><button type="button" id="avstop" aria-label="إيقاف">■</button></div>
</div>`;

/* ---------- animation engine ---------- */
let raf = 0, t0 = 0, visible = true, wave = null, look = 0, lookT = 0, present = null, blinkAt = 0, blinkPh = -1, talk = { on: false, amp: 0, an: null, el: null, data: null }, bubT = 0;
const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
const tf = (el, s) => el && el.setAttribute('transform', s);
function waveSeq(t) { /* welcome: hand comes up from a lowered pose, waves twice, settles */
  const K = [[0, -16], [.55, 0], [.85, -8], [1.15, 5], [1.45, -7], [1.75, 3], [2.15, 0]]; if (t >= K[K.length - 1][0]) return null;
  for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], u = ease((t - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * u; } return 0;
}
function frame(now) {
  raf = 0; if (!visible || document.hidden) return; if (!t0) t0 = now; const t = (now - t0) / 1000;
  const br = Math.sin(t * 2 * Math.PI / 4.6); /* breathing ~13/min */
  tf($('#avAll'), `translate(593 1326) scale(${1 + br * .0015} ${1 + br * .0042}) translate(-593 -1326)`);
  /* head: idle micro-motion + look target + talk nod */
  lookT += (look - lookT) * .06; const nod = talk.on ? talk.amp * 2.2 * Math.sin(t * 9) : 0;
  const hr = Math.sin(t * .7) * .55 + Math.sin(t * .31) * .35 + lookT + nod;
  tf($('#avHead'), `rotate(${hr.toFixed(3)} ${HEAD[0]} ${HEAD[1]})`);
  /* hand */
  let ha = Math.sin(t * .9) * .6;
  if (wave) { const w = waveSeq(t - wave); if (w == null) wave = null; else ha = w; }
  if (present) { const u = t - present; if (u > 1.4) present = null; else ha += -7 * Math.sin(Math.min(1, u / 1.4) * Math.PI); }
  if (talk.on) ha += Math.sin(t * 2.4) * 2.2 * Math.min(1, talk.amp * 3);
  tf($('#avHand'), `rotate(${ha.toFixed(2)} ${HAND[0]} ${HAND[1]})`);
  /* blink: natural, random 2.5–6 s, sometimes double */
  if (t > blinkAt && blinkPh < 0) { blinkPh = t; blinkAt = t + 2.5 + Math.random() * 3.5; if (Math.random() < .18) blinkAt = t + .35; }
  let lid = 0; if (blinkPh >= 0) { const u = (t - blinkPh) / .16; if (u >= 1) blinkPh = -1; else lid = Math.sin(u * Math.PI); }
  $$('.avlid').forEach((g, i) => tf(g, `translate(0 ${(-42 + lid * 42).toFixed(1)})`));
  /* lip-sync */
  if (talk.on && talk.an) { talk.an.getByteTimeDomainData(talk.data); let s = 0; for (let i = 0; i < talk.data.length; i++) { const v = (talk.data[i] - 128) / 128; s += v * v; } const rms = Math.sqrt(s / talk.data.length); talk.amp += (Math.min(1, rms * 4.5) - talk.amp) * .45; }
  else talk.amp *= .8;
  const mouth = $('#avMouth'); if (!mouth) { raf = 0; return; } /* avatar left the page: stop the loop */
  mouth.setAttribute('ry', (talk.amp * 9).toFixed(2));
  raf = requestAnimationFrame(frame);
}
const play = () => { if (!raf && !RM.matches) raf = requestAnimationFrame(frame); };

/* ---------- public API (ready for real voice recordings) ---------- */
function bubble(txt, ms = 3800) { const b = $('#avbub'); if (!b) return; b.textContent = txt; b.classList.add('on'); clearTimeout(bubT); bubT = setTimeout(() => b.classList.remove('on'), ms); }
function doWave() { wave = t0 ? (performance.now() - t0) / 1000 : 0; play(); }
function point(el) { const s = $('#avs'); if (!s || !el) return; const a = s.getBoundingClientRect(), r = el.getBoundingClientRect(); look = Math.max(-3, Math.min(3, ((r.left + r.width / 2) - (a.left + a.width / 2)) / 160)); present = t0 ? (performance.now() - t0) / 1000 : 0; play(); setTimeout(() => look = 0, 2200); }
let actx = null, audio = null;
async function say(keyOrUrl) {
  const url = CFG.voice[keyOrUrl] || (/\.(mp3|m4a|ogg|wav|webm)$/i.test(keyOrUrl || '') ? keyOrUrl : ''); if (!url) return false;
  stop(); audio = new Audio(url); audio.crossOrigin = 'anonymous';
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const src = actx.createMediaElementSource(audio), an = actx.createAnalyser(); an.fftSize = 512; src.connect(an); an.connect(actx.destination); talk.an = an; talk.data = new Uint8Array(an.fftSize); } catch (e) { talk.an = null; }
  talk.on = true; play(); const cues = CFG.cues[keyOrUrl] || []; cues.forEach(c => setTimeout(() => { if (!talk.on) return; if (c.g === 'wave') doWave(); if (c.g === 'present') present = (performance.now() - t0) / 1000; if (c.text) bubble(c.text); }, c.t * 1000));
  audio.onended = () => { talk.on = false; ctl(); }; ctl(true);
  try { await audio.play(); return true; } catch (e) { talk.on = false; ctl(); return false; }
}
function stop() { if (audio) { audio.pause(); audio = null; } talk.on = false; ctl(); }
const ctl = playing => { const c = $('#avctl'); if (!c) return; c.hidden = !Object.keys(CFG.voice).length; const p = $('#avplay'); if (p) p.textContent = playing ? '… يتحدّث' : '▶ استمع'; };
T.avatar = { wave: doWave, point, bubble, say, stop, config: CFG };

/* ---------- mount in the home hero ---------- */
const oa = after.home; after.home = () => {
  oa && oa(); const st = $('.hero .orbit') || $('.hero .stack'); if (!st || $('#avs')) return;
  st.outerHTML = stage(); const s = $('#avs');
  const imgs = $$('image', s); let bad = false; const fb = () => { if (bad) return; bad = true; $('.avsvg', s).style.display = 'none'; const im = $('.avstatic', s); im.hidden = false; };
  imgs.forEach(im => im.addEventListener('error', fb));
  if (RM.matches) { $('.avsvg', s).style.display = 'none'; $('.avstatic', s).hidden = false; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) play(); }, { threshold: .15 }).observe(s);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
  /* welcome once per visit */
  const first = !sessionStorage.getItem('tw_av_hi'); sessionStorage.setItem('tw_av_hi', 1);
  setTimeout(() => { doWave(); bubble(first ? `مرحباً بك 👋 أنا ${B.person}، سعيد بزيارتك` : 'أهلاً بعودتك 🌿', 4200); }, first ? 700 : 400);
  play(); ctl();
  s.addEventListener('click', e => { if (e.target.closest('.avctl')) return; doWave(); bubble(`أنا هنا لأرافقك خطوة بخطوة. من أين تحبّ أن نبدأ؟`); });
  const pb = $('#avplay'); if (pb) pb.onclick = () => say('welcome'); const sb = $('#avstop'); if (sb) sb.onclick = stop;
  /* interaction: look/point toward hovered or focused CTA */
  let lastEl = null; const near = e => { const a = e.target.closest && e.target.closest('.hero a.btn, .hero button.btn, .hcta, [data-book], #whub a, .tree a'); if (!a || a === lastEl) return; lastEl = a; point(a); const h = a.getAttribute('href'); const tip = h && TIPS[h.split('?')[0]]; if (tip) bubble(tip, 3000); setTimeout(() => lastEl = null, 2500); };
  document.addEventListener('pointerover', near); document.addEventListener('focusin', near);
  window.addEventListener('hashchange', () => { stop(); document.removeEventListener('pointerover', near); document.removeEventListener('focusin', near); }, { once: true });
};
}
}
