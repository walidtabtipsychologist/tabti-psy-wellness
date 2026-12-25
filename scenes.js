/* «مسرح الجروح» — wordless mime scenes (motion graphics + synthesized sounds) showing how a childhood wound can form
   with a caregiver, then the mask it leaves, then a repair beat, then a loop back to the start.
   Mount: <div id="wound-theatre"></div> + this script. Self-contained: CSS, SVG, Web Audio. No external requests. */
(function () {
'use strict';
const RM = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- sounds (synthesized, never autoplay before a tap) ---------------- */
let AC = null, SOUND = true;
const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } return AC; };
const tone = (f, d, type = 'sine', g = .12, at = 0, f2) => { const a = ac(); if (!a || !SOUND) return; const o = a.createOscillator(), v = a.createGain(), t = a.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .02); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(a.destination); o.start(t); o.stop(t + d + .02); };
const noise = (d, g = .2, at = 0, lp = 600) => { const a = ac(); if (!a || !SOUND) return; const n = a.createBuffer(1, a.sampleRate * d, a.sampleRate), c = n.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), v = a.createGain(); f.type = 'lowpass'; f.frequency.value = lp; v.gain.value = g; s.buffer = n; s.connect(f).connect(v).connect(a.destination); s.start(a.currentTime + at); };
const SFX = {
  pop: () => tone(520, .12, 'sine', .1, 0, 880),
  happy: () => [523, 659, 784].forEach((f, i) => tone(f, .18, 'triangle', .08, i * .09)),
  sad: () => [392, 349, 311].forEach((f, i) => tone(f, .35, 'sine', .08, i * .22)),
  door: () => { noise(.25, .35, 0, 300); tone(90, .2, 'sine', .15); },
  tick: () => [0, .5, 1, 1.5].forEach(t => tone(1800, .03, 'square', .03, t)),
  laugh: () => [0, .12, .24, .36, .48].forEach((t, i) => tone(600 + (i % 2) * 120, .08, 'sawtooth', .04, t)),
  crack: () => { noise(.15, .3, 0, 2400); tone(200, .2, 'triangle', .06, 0, 80); },
  whoosh: () => noise(.5, .12, 0, 1200),
  cold: () => tone(180, .6, 'sine', .07, 0, 140),
  chime: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, .5, 'sine', .07, i * .12)),
  splash: () => { noise(.3, .25, 0, 1800); tone(700, .15, 'sine', .05, 0, 300); },
  clap: () => [0, .15, .3].forEach(t => noise(.06, .3, t, 3000)),
};

/* ---------------- styles ---------------- */
const css = document.createElement('style');
css.textContent = `
.wt{--wt1:#6D2077;--wt2:#1B5E91;max-width:980px;margin:0 auto;font-family:inherit}
.wt-head{text-align:center;margin:0 0 10px}.wt-head h2{margin:0;font-size:clamp(22px,3.4vw,32px)}.wt-head p{margin:4px 0 0;opacity:.75;font-size:.95em}
.wt-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.wt-tabs button{border:2px solid var(--c);background:#fff;color:var(--c);border-radius:99px;padding:6px 14px;font:700 .9em inherit;cursor:pointer;transition:all .25s;display:inline-flex;gap:6px;align-items:center}
.wt-tabs button[aria-pressed=true]{background:var(--c);color:#fff;transform:translateY(-2px);box-shadow:0 6px 14px rgba(0,0,0,.12)}
.wt-stage{position:relative;border-radius:26px;overflow:hidden;box-shadow:0 18px 44px rgba(31,47,92,.16);background:#FBF7F0}
.wt-stage svg{display:block;width:100%;height:auto}
.wt-stage .g{transition:transform 1.1s cubic-bezier(.4,.1,.2,1),opacity .8s}
.wt-stage .fade{transition:opacity .7s}
.wt-ctrl{display:flex;justify-content:center;align-items:center;gap:8px;margin:10px 0 0;flex-wrap:wrap}
.wt-ctrl button{width:44px;height:44px;border-radius:50%;border:0;background:var(--wt1);color:#fff;font-size:18px;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 12px rgba(109,32,119,.3)}
.wt-ctrl button.s{background:#fff;color:var(--wt1);border:2px solid var(--wt1);box-shadow:none;width:40px;height:40px;font-size:16px}
.wt-dots{display:flex;gap:5px;align-items:center;margin:0 6px}.wt-dots i{width:9px;height:9px;border-radius:50%;background:#D9CFE3;transition:all .3s}.wt-dots i.on{background:var(--wt1);width:22px;border-radius:9px}
.wt-cap{min-height:1.6em;text-align:center;margin:8px auto 0;max-width:46em;font-size:.95em;opacity:.85}.wt-cap[hidden]{display:block;visibility:hidden}
.wt-note{text-align:center;font-size:.8em;opacity:.6;margin:6px 0 0}
.wt-curtain{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#7a1f2b 0 50%,#7a1f2b 50% 100%);transform-origin:center;transition:opacity .9s;opacity:0}
.wt-curtain.on{opacity:.92}
@keyframes wtBob{50%{transform:translateY(-3px)}}@keyframes wtShake{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
@keyframes wtTear{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(16px);opacity:0}}
@keyframes wtFloat{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-26px);opacity:0}}
@keyframes wtSpin{to{transform:rotate(360deg)}}@keyframes wtPulse{50%{transform:scale(1.15)}}
.wt .bob{animation:wtBob 2.4s ease-in-out infinite;transform-box:fill-box}
.wt .shake{animation:wtShake .4s linear 3}
.wt .tear{animation:wtTear 1.6s ease-in infinite;transform-box:fill-box}
.wt .float{animation:wtFloat 2.2s ease-out infinite;transform-box:fill-box}
.wt .spin{animation:wtSpin 1.2s linear infinite;transform-box:fill-box;transform-origin:center}
.wt .pulse{animation:wtPulse 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@media(prefers-reduced-motion:reduce){.wt *{animation:none!important;transition:none!important}}
`;
if (!document.getElementById('wt-css')) { css.id = 'wt-css'; document.head.appendChild(css); }

/* ---------------- SVG stage ---------------- */
const SK = '#F6D2B8', SK2 = '#E9B996';
const child = `<g id="wt-ch" class="g" style="transform:translate(130px,214px)">
  <g id="wt-chb" class="bob">
    <ellipse cx="0" cy="2" rx="22" ry="5" fill="#000" opacity=".08"/>
    <rect x="-11" y="-14" width="9" height="14" rx="4" fill="#3A4466"/><rect x="2" y="-14" width="9" height="14" rx="4" fill="#3A4466"/>
    <rect id="wt-chshirt" x="-17" y="-52" width="34" height="42" rx="13" fill="#F39200"/>
    <rect id="wt-charmL" x="-25" y="-48" width="9" height="28" rx="4.5" fill="#F39200" style="transform-origin:-20px -46px" class="g"/>
    <rect id="wt-charmR" x="16" y="-48" width="9" height="28" rx="4.5" fill="#F39200" style="transform-origin:20px -46px" class="g"/>
    <circle cx="0" cy="-72" r="21" fill="${SK}"/><path d="M-21 -76 Q-18 -98 2 -95 Q20 -96 21 -76 Q12 -86 -2 -84 Q-14 -86 -21 -76z" fill="#4A2E22"/>
    <g id="wt-cheyes"><circle cx="-7" cy="-72" r="2.8" fill="#2A3042"/><circle cx="7" cy="-72" r="2.8" fill="#2A3042"/></g>
    <circle id="wt-chbl1" cx="-12" cy="-64" r="4" fill="#F08A8A" opacity="0" class="fade"/><circle id="wt-chbl2" cx="12" cy="-64" r="4" fill="#F08A8A" opacity="0" class="fade"/>
    <path id="wt-chmouth" d="M-6 -62 Q0 -56 6 -62" stroke="#2A3042" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path id="wt-tear" d="M-8 -66 q-2 4 0 6 q2 -2 0 -6z" fill="#7FB7E6" opacity="0" class="tear"/>
    <g id="wt-hold" class="fade" opacity="0"></g>
  </g>
  <g id="wt-heart" class="g" style="transform:translate(0px,-120px)"><path d="M0 8 C-14 -2 -12 -14 -5 -14 C-2 -14 0 -11 0 -9 C0 -11 2 -14 5 -14 C12 -14 14 -2 0 8z" fill="#E5484D" class="pulse"/>
    <path id="wt-crack" d="M0 -10 L-3 -4 L2 -1 L-2 5" stroke="#fff" stroke-width="1.8" fill="none" opacity="0" class="fade"/></g>
</g>`;
const adult = `<g id="wt-ad" class="g" style="transform:translate(275px,214px)">
  <ellipse cx="0" cy="2" rx="30" ry="6" fill="#000" opacity=".08"/>
  <rect x="-15" y="-34" width="12" height="34" rx="5" fill="#2E3A5C"/><rect x="3" y="-34" width="12" height="34" rx="5" fill="#2E3A5C"/>
  <rect id="wt-adshirt" x="-24" y="-96" width="48" height="66" rx="18" fill="#1B5E91"/>
  <rect x="18" y="-90" width="12" height="44" rx="6" fill="#1B5E91"/>
  <g id="wt-adarm" class="g" style="transform-origin:-24px -88px"><rect x="-30" y="-90" width="12" height="44" rx="6" fill="#1B5E91"/><circle cx="-24" cy="-46" r="6" fill="${SK}"/>
    <g id="wt-phone" class="fade" opacity="0"><rect x="-31" y="-62" width="14" height="22" rx="3" fill="#2A3042"/><rect x="-29" y="-59" width="10" height="14" rx="1.5" fill="#7FD3FF"/></g></g>
  <circle cx="0" cy="-118" r="25" fill="${SK}"/><path d="M-26 -120 Q-24 -150 0 -147 Q25 -149 26 -118 Q24 -140 0 -138 Q-20 -140 -26 -120z" fill="#3B2A22"/>
  <g id="wt-adface"><circle cx="-8" cy="-118" r="3" fill="#2A3042"/><circle cx="8" cy="-118" r="3" fill="#2A3042"/>
  <path id="wt-admouth" d="M-7 -106 Q0 -101 7 -106" stroke="#2A3042" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
  <path id="wt-adbrow" d="M-13 -127 L-3 -124 M13 -127 L3 -124" stroke="#2A3042" stroke-width="2.4" opacity="0" class="fade"/>
</g>`;
const bubble = id => `<g id="${id}" class="fade" opacity="0"><ellipse rx="26" ry="20" fill="#fff" stroke="#E3DAEA" stroke-width="2"/><path d="M-6 17 L-12 30 L4 18z" fill="#fff"/><text id="${id}t" y="9" text-anchor="middle" font-size="24"></text></g>`;
const props = `
<g id="p-door" class="fade" opacity="0"><rect x="330" y="70" width="54" height="146" rx="4" fill="#B98A5E"/><rect x="336" y="78" width="42" height="132" rx="3" fill="#C99C6E"/><circle cx="372" cy="146" r="3.5" fill="#6B4A2E"/></g>
<g id="p-window" class="fade" opacity="0"><rect x="40" y="36" width="92" height="74" rx="8" fill="#BFE3F7" stroke="#fff" stroke-width="6"/><path d="M86 36 V110 M40 73 H132" stroke="#fff" stroke-width="5"/><circle cx="62" cy="58" r="10" fill="#FFF3B0"><animate attributeName="cy" values="58;100;58" dur="6s" repeatCount="indefinite"/></circle></g>
<g id="p-clock" class="fade" opacity="0" transform="translate(210,52)"><circle r="20" fill="#fff" stroke="#6D2077" stroke-width="3"/><line x1="0" y1="0" x2="0" y2="-13" stroke="#2A3042" stroke-width="3" stroke-linecap="round" class="spin" style="transform-origin:0 0"/><line x1="0" y1="0" x2="9" y2="0" stroke="#2A3042" stroke-width="2.4" stroke-linecap="round"/></g>
<g id="p-suitcase" class="fade" opacity="0"><rect x="300" y="176" width="40" height="34" rx="6" fill="#8A4FA8"/><rect x="313" y="168" width="14" height="10" rx="3" fill="none" stroke="#8A4FA8" stroke-width="3"/></g>
<g id="p-guests" class="fade" opacity="0">${[352, 388].map((x, i) => `<g transform="translate(${x},214)"><rect x="-13" y="-58" width="26" height="46" rx="11" fill="${i ? '#5B9E38' : '#DD8A2E'}"/><circle cy="-70" r="14" fill="${SK2}"/><path d="M-6 -66 Q0 -60 6 -66" stroke="#2A3042" stroke-width="2" fill="none"/><text y="-90" text-anchor="middle" font-size="16" class="float">😂</text></g>`).join('')}</g>
<g id="p-spill" class="fade" opacity="0"><ellipse cx="170" cy="214" rx="26" ry="6" fill="#fff" stroke="#E6EEF6" stroke-width="2"/><rect x="186" y="198" width="14" height="16" rx="3" fill="#BFE3F7" transform="rotate(70 193 206)"/></g>
<g id="p-stage" class="fade" opacity="0"><rect x="40" y="150" width="190" height="14" rx="4" fill="#B98A5E"/><path d="M40 30 Q70 90 40 150 M230 30 Q200 90 230 150" stroke="#B3261E" stroke-width="16" fill="none" opacity=".85"/></g>
<g id="p-chairs" class="fade" opacity="0">${[262, 300, 338].map((x, i) => `<g transform="translate(${x},214)"><rect x="-12" y="-30" width="24" height="6" rx="2" fill="#6B4A2E"/><rect x="-12" y="-52" width="4" height="52" fill="#6B4A2E"/><rect x="8" y="-24" width="4" height="24" fill="#6B4A2E"/><rect x="-10" y="-24" width="4" height="24" fill="#6B4A2E"/>${i === 1 ? '' : `<circle cy="-62" r="11" fill="${SK2}"/><rect x="-10" y="-50" width="20" height="22" rx="8" fill="#9AA3B8"/>`}</g>`).join('')}<text x="300" y="158" text-anchor="middle" font-size="18" class="pulse">❔</text></g>
<g id="p-sib" class="fade" opacity="0" transform="translate(205,214)"><rect x="-12" y="-44" width="24" height="34" rx="10" fill="#5B9E38"/><circle cy="-56" r="14" fill="${SK}"/><path d="M-5 -52 Q0 -47 5 -52" stroke="#2A3042" stroke-width="2" fill="none"/><text y="-78" text-anchor="middle" font-size="18" class="float">⭐</text></g>
<g id="p-cal" class="fade" opacity="0" transform="translate(200,40)"><rect x="-22" y="-16" width="44" height="40" rx="6" fill="#fff" stroke="#6D2077" stroke-width="2.5"/><rect x="-22" y="-16" width="44" height="11" rx="5" fill="#6D2077"/><text id="p-calt" y="17" text-anchor="middle" font-size="16" font-weight="800" fill="#6D2077">1</text></g>`;
const grown = `<g id="wt-gr" class="g" opacity="0" style="transform:translate(200px,214px)">
  <ellipse cx="0" cy="2" rx="28" ry="6" fill="#000" opacity=".08"/>
  <rect x="-14" y="-32" width="11" height="32" rx="5" fill="#3A4466"/><rect x="3" y="-32" width="11" height="32" rx="5" fill="#3A4466"/>
  <rect id="wt-grshirt" x="-22" y="-92" width="44" height="62" rx="17" fill="#F39200"/>
  <circle cx="0" cy="-112" r="23" fill="${SK}"/><path d="M-23 -116 Q-20 -140 2 -137 Q22 -138 23 -116 Q12 -128 -2 -126 Q-15 -128 -23 -116z" fill="#4A2E22"/>
  <path id="wt-mask" d="M-27 -124 Q0 -140 27 -124 L25 -108 Q0 -118 -25 -108z" fill="#6D2077"/><circle cx="-9" cy="-116" r="4" fill="#fff"/><circle cx="9" cy="-116" r="4" fill="#fff"/>
  <path d="M-7 -100 H7" stroke="#2A3042" stroke-width="2.4" stroke-linecap="round"/>
  <text id="wt-grsym" x="0" y="-150" text-anchor="middle" font-size="26" class="bob"></text>
</g>`;
const svg = `<svg viewBox="0 0 420 240" role="img" aria-labelledby="wt-title">
  <title id="wt-title">مشهد متحرك صامت يوضّح كيف يمكن أن يتكوّن جرح طفولة</title>
  <defs><linearGradient id="wt-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF3E6"/><stop offset="1" stop-color="#F3E6D3"/></linearGradient>
  <radialGradient id="wt-glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>
  <rect id="wt-bg" width="420" height="240" fill="url(#wt-wall)"/><rect y="214" width="420" height="26" fill="#E2CFB4"/>
  <rect id="wt-dim" width="420" height="240" fill="#1F2F5C" opacity="0" class="fade"/>
  <circle id="wt-glowc" cx="200" cy="150" r="150" fill="url(#wt-glow)" opacity="0" class="fade"/>
  ${props}${adult}${child}${grown}
  <g id="wt-bA" transform="translate(300,62)">${bubble('wt-bAx')}</g><g id="wt-bC" transform="translate(150,96)">${bubble('wt-bCx')}</g>
  <g id="wt-think" class="fade" opacity="0" transform="translate(200,40)"><rect x="-58" y="-24" width="116" height="44" rx="22" fill="#fff" stroke="#6D2077" stroke-width="2.5"/><text id="wt-thinkt" y="9" text-anchor="middle" font-size="24"></text></g>
</svg>`;

/* ---------------- scenes (wordless: emoji symbols only) ---------------- */
const C = { gen: '#2B4C9B', rej: '#8A4FA8', aba: '#4F9A3A', hum: '#DD8A2E', bet: '#1B5E91', inj: '#C96B2C' };
/* beat: d ms, cap (optional caption, hidden by default), child{x,mood,shrink,op,arm,blush,tear,hold}, adult{x,face,arm,phone,op,brow}, props[], bA, bC, heart('ok'|'crack'|'small'|'off'), think, sfx, dim, cal, grown{sym,color,x}, glow */
const S = {
  gen: { t: 'مشهد عام', i: '🎭', mask: '#2B4C9B', beats: [
    { d: 2600, cap: 'طفل فرح يركض ليُري رسمته.', child: { x: 110, mood: 'joy', arm: 'up', hold: '🎨' }, adult: { x: 280, face: 'neutral', phone: 1 }, bC: '🎨', heart: 'ok', sfx: 'happy' },
    { d: 2600, cap: 'الكبير منشغل ومتعب، لا يرفع عينيه.', child: { x: 205, mood: 'joy', arm: 'up', hold: '🎨' }, adult: { x: 280, face: 'busy', phone: 1, arm: 'up' }, bA: '📱', heart: 'ok', sfx: 'pop' },
    { d: 2600, cap: 'يد ترفع «ليس الآن».', child: { x: 205, mood: 'flat', hold: '🎨' }, adult: { x: 280, face: 'busy', phone: 1, arm: 'stop' }, bA: '✋', heart: 'crack', sfx: 'crack' },
    { d: 3200, cap: 'ويتكرّر الموقف يوماً بعد يوم.', child: { x: 140, mood: 'sad', tear: 1 }, adult: { x: 290, face: 'busy', phone: 1 }, cal: 1, heart: 'small', sfx: 'tick' },
    { d: 3000, cap: 'يتعلّم الطفل في داخله: ما أشعر به لا يهمّ.', child: { x: 140, mood: 'sad', shrink: .85 }, adult: { x: 290, face: 'busy', phone: 1, op: .35 }, think: '🙊💭', dim: .25, heart: 'small', sfx: 'sad' },
    { d: 3400, cap: 'يكبر، ويضع قناعاً يحميه.', child: { op: 0 }, adult: { op: 0 }, grown: { sym: '🎭', color: '#2B4C9B' }, sfx: 'whoosh' },
    { d: 3600, cap: 'الراشد الذي صاره يعود ليحتضن الطفل الذي كانه. الجرح لا يُمحى، لكن العلاقة معه تهدأ.', child: { x: 150, mood: 'joy', arm: 'up' }, adult: { op: 0 }, grown: { x: 240, sym: '🤗', color: '#2B4C9B', unmask: 1 }, heart: 'ok', glow: 1, sfx: 'chime' }] },
  rej: { t: 'الرفض', i: '🚪', mask: '#8A4FA8', beats: [
    { d: 2600, cap: 'الطفل يركض فاتحاً ذراعيه للعناق.', child: { x: 110, mood: 'joy', arm: 'up' }, adult: { x: 280, face: 'neutral' }, bC: '🤗', heart: 'ok', sfx: 'happy' },
    { d: 2600, cap: 'الكبير يدير ظهره ويُبعده بيده.', child: { x: 210, mood: 'joy', arm: 'up' }, adult: { x: 300, face: 'cold', arm: 'stop', brow: 1 }, bA: '✖️', heart: 'ok', sfx: 'cold' },
    { d: 2800, cap: 'ويقارنه بأخيه المُفضَّل.', child: { x: 150, mood: 'flat' }, adult: { x: 300, face: 'neutral' }, props: ['p-sib'], bA: '⭐', heart: 'crack', sfx: 'crack' },
    { d: 3000, cap: 'يصغر الطفل ويبهت، كأنه يختفي.', child: { x: 120, mood: 'sad', shrink: .7, op: .45 }, adult: { x: 300, face: 'neutral' }, props: ['p-sib'], cal: 1, heart: 'small', dim: .2, sfx: 'sad' },
    { d: 2800, cap: 'يتعلّم: لا مكان لي.', child: { x: 120, mood: 'sad', shrink: .7, op: .45 }, adult: { op: .3 }, think: '🚫📍', dim: .3, heart: 'small', sfx: 'tick' },
    { d: 3400, cap: 'يكبر بقناع الهارب: ينسحب ويختبئ قبل أن يُرفض.', child: { op: 0 }, adult: { op: 0 }, props: ['p-door'], grown: { x: 330, sym: '🏃', color: '#8A4FA8' }, sfx: 'door' },
    { d: 3600, cap: 'خطوة جديدة: يبقى، ويأخذ مكانه. «لك مكان هنا».', child: { x: 160, mood: 'joy', arm: 'up' }, adult: { op: 0 }, grown: { x: 240, sym: '🤗', color: '#8A4FA8', unmask: 1 }, heart: 'ok', glow: 1, sfx: 'chime' }] },
  aba: { t: 'الهجر', i: '🧳', mask: '#4F9A3A', beats: [
    { d: 2600, cap: 'الطفل يلعب قرب الكبير، مطمئناً.', child: { x: 150, mood: 'joy' }, adult: { x: 260, face: 'smile' }, heart: 'ok', bC: '🧸', sfx: 'happy' },
    { d: 2800, cap: 'الكبير يحمل حقيبته ويخرج.', child: { x: 150, mood: 'flat' }, adult: { x: 330, face: 'neutral' }, props: ['p-suitcase', 'p-door'], bC: '❓', heart: 'ok', sfx: 'whoosh' },
    { d: 2400, cap: 'يُغلق الباب.', child: { x: 170, mood: 'sad' }, adult: { x: 420, op: 0 }, props: ['p-door'], heart: 'crack', sfx: 'door' },
    { d: 3400, cap: 'ينتظر عند النافذة، والساعة تدور.', child: { x: 90, mood: 'sad', tear: 1 }, adult: { op: 0 }, props: ['p-window', 'p-clock', 'p-door'], cal: 1, heart: 'small', sfx: 'tick' },
    { d: 2800, cap: 'يتعلّم: سيتركونني.', child: { x: 90, mood: 'sad' }, adult: { op: 0 }, props: ['p-window'], think: '🧳💔', dim: .25, heart: 'small', sfx: 'sad' },
    { d: 3400, cap: 'يكبر بقناع المتعلّق: يتشبّث ويطلب الطمأنة بلا توقّف.', child: { op: 0 }, adult: { op: 0 }, grown: { sym: '📱💬💬', color: '#4F9A3A' }, sfx: 'pop' },
    { d: 3600, cap: 'خطوة جديدة: يهدّئ نفسه بنفسه. «أنا هنا معك».', child: { x: 160, mood: 'joy', arm: 'up' }, adult: { op: 0 }, grown: { x: 240, sym: '🤗', color: '#4F9A3A', unmask: 1 }, heart: 'ok', glow: 1, sfx: 'chime' }] },
  hum: { t: 'الإذلال', i: '🥛', mask: '#DD8A2E', beats: [
    { d: 2600, cap: 'الطفل يحمل كأس حليب بفخر.', child: { x: 150, mood: 'joy', hold: '🥛' }, adult: { x: 280, face: 'neutral' }, props: ['p-guests'], heart: 'ok', sfx: 'happy' },
    { d: 2400, cap: 'ينسكب الكأس.', child: { x: 150, mood: 'flat' }, adult: { x: 280, face: 'neutral' }, props: ['p-guests', 'p-spill'], bC: '😳', heart: 'ok', sfx: 'splash' },
    { d: 3000, cap: 'الكبير يشير إليه ويضحك أمام الضيوف.', child: { x: 150, mood: 'sad', blush: 1 }, adult: { x: 280, face: 'laugh', arm: 'point' }, props: ['p-guests', 'p-spill'], bA: '👉😂', heart: 'crack', sfx: 'laugh' },
    { d: 3000, cap: 'يحمرّ وجهه، ويتمنّى أن يختفي.', child: { x: 130, mood: 'sad', blush: 1, shrink: .8, tear: 1 }, adult: { x: 280, face: 'laugh' }, props: ['p-guests'], cal: 1, heart: 'small', dim: .2, sfx: 'sad' },
    { d: 2800, cap: 'يتعلّم: حاجاتي وجسدي مخجلة.', child: { x: 130, mood: 'sad', blush: 1, shrink: .8 }, adult: { op: .3 }, think: '🙈', dim: .3, heart: 'small', sfx: 'tick' },
    { d: 3400, cap: 'يكبر بقناع المضحّي: يخدم الجميع وينسى نفسه.', child: { op: 0 }, adult: { op: 0 }, grown: { sym: '📦📦📦', color: '#DD8A2E' }, sfx: 'pop' },
    { d: 3600, cap: 'خطوة جديدة: يحترم حاجاته. «لا شيء فيك مخجل».', child: { x: 160, mood: 'joy', arm: 'up' }, adult: { op: 0 }, grown: { x: 240, sym: '🤗', color: '#DD8A2E', unmask: 1 }, heart: 'ok', glow: 1, sfx: 'chime' }] },
  bet: { t: 'الخيانة', i: '🤝', mask: '#1B5E91', beats: [
    { d: 2800, cap: 'الكبير يعِد: سآتي إلى حفلتك.', child: { x: 150, mood: 'joy' }, adult: { x: 270, face: 'smile', arm: 'up' }, bA: '🤝✔️', heart: 'ok', sfx: 'happy' },
    { d: 2800, cap: 'يوم الحفلة، الطفل على المنصّة.', child: { x: 135, mood: 'joy', arm: 'up' }, adult: { op: 0 }, props: ['p-stage', 'p-chairs'], heart: 'ok', sfx: 'clap' },
    { d: 3000, cap: 'يبحث بعينيه: الكرسي فارغ.', child: { x: 135, mood: 'flat' }, adult: { op: 0 }, props: ['p-stage', 'p-chairs'], bC: '👀', heart: 'crack', sfx: 'crack' },
    { d: 3000, cap: 'ويتكرّر الوعد المكسور.', child: { x: 135, mood: 'sad', tear: 1 }, adult: { op: 0 }, props: ['p-stage', 'p-chairs'], cal: 1, heart: 'small', dim: .2, sfx: 'sad' },
    { d: 2800, cap: 'يتعلّم: لا أثق بأحد، سأمسك كل شيء بيدي.', child: { x: 150, mood: 'flat', shrink: .9 }, adult: { op: 0 }, think: '🔒🤞', dim: .3, heart: 'small', sfx: 'tick' },
    { d: 3400, cap: 'يكبر بقناع المسيطر: يراقب ويتحكّم ويتحقّق.', child: { op: 0 }, adult: { op: 0 }, grown: { sym: '🔍🎛️', color: '#1B5E91' }, sfx: 'pop' },
    { d: 3600, cap: 'خطوة جديدة: ثقة واعية. «لست مضطراً لحراسة كل شيء وحدك».', child: { x: 160, mood: 'joy', arm: 'up' }, adult: { op: 0 }, grown: { x: 240, sym: '🤗', color: '#1B5E91', unmask: 1 }, heart: 'ok', glow: 1, sfx: 'chime' }] },
  inj: { t: 'الظلم', i: '⚖️', mask: '#C96B2C', beats: [
    { d: 2800, cap: 'الطفل يُري ورقة علامته العالية بفرح.', child: { x: 150, mood: 'joy', arm: 'up', hold: '📄' }, adult: { x: 280, face: 'neutral' }, bC: '19/20', heart: 'ok', sfx: 'happy' },
    { d: 2800, cap: 'الكبير يعقد حاجبيه ويسأل عن النقطة الناقصة.', child: { x: 170, mood: 'flat', hold: '📄' }, adult: { x: 280, face: 'cold', brow: 1 }, bA: '❓1', heart: 'ok', sfx: 'cold' },
    { d: 3000, cap: 'وأخوه يُمدح على شيء بسيط.', child: { x: 130, mood: 'flat' }, adult: { x: 290, face: 'smile' }, props: ['p-sib'], bA: '👏', heart: 'crack', sfx: 'crack' },
    { d: 3000, cap: 'يحبس دمعته ويتصلّب.', child: { x: 130, mood: 'stiff', shrink: .95 }, adult: { x: 290, face: 'smile' }, props: ['p-sib'], cal: 1, heart: 'small', dim: .2, sfx: 'sad' },
    { d: 2800, cap: 'يتعلّم: يجب أن أكون مثالياً.', child: { x: 150, mood: 'stiff' }, adult: { op: .3 }, think: '💯❄️', dim: .3, heart: 'small', sfx: 'tick' },
    { d: 3400, cap: 'يكبر بقناع الصارم: كمال وكتمان وقسوة على النفس.', child: { op: 0 }, adult: { op: 0 }, grown: { sym: '📏✔️✔️', color: '#C96B2C' }, sfx: 'pop' },
    { d: 3600, cap: 'خطوة جديدة: دفء ومرونة. «أنت كافٍ كما أنت».', child: { x: 160, mood: 'joy', arm: 'up' }, adult: { op: 0 }, grown: { x: 240, sym: '🤗', color: '#C96B2C', unmask: 1 }, heart: 'ok', glow: 1, sfx: 'chime' }] },
};
const ORDER = ['gen', 'rej', 'aba', 'hum', 'bet', 'inj'];

function mount() {
/* ---------------- mount ---------------- */
const host = document.getElementById('wound-theatre'); if (!host || host.dataset.on) return; host.dataset.on = '1';
host.innerHTML = `<div class="wt">
  <div class="wt-head"><h2>مسرح الجروح</h2><p>مشاهد صامتة تتحرّك وحدها: شاهد كيف يمكن أن يتكوّن جرح من موقف يتكرّر مع من يرعانا، ثم القناع الذي يتركه، ثم طريق التعافي. المس المشهد لتسمع الأصوات.</p></div>
  <div class="wt-tabs" role="tablist">${ORDER.map((k, i) => `<button type="button" role="tab" data-sc="${k}" aria-pressed="${!i}" style="--c:${C[k]}"><span aria-hidden="true">${S[k].i}</span>${S[k].t}</button>`).join('')}</div>
  <div class="wt-stage">${svg}<div class="wt-curtain" id="wt-curtain"></div></div>
  <p class="wt-cap" id="wt-cap" aria-live="polite" hidden></p>
  <p class="wt-note">مشهد توضيحي مبسّط. الجرح يتكوّن غالباً من تكرار المواقف، لا من موقف واحد، وكثيراً دون قصد من الوالدين. الهدف هو الفهم، لا اللوم.</p>
</div>`;
const $ = id => document.getElementById(id);
const MOUTH = { joy: 'M-7 -63 Q0 -53 7 -63', smile: 'M-6 -62 Q0 -56 6 -62', flat: 'M-6 -60 H6', sad: 'M-7 -57 Q0 -64 7 -57', stiff: 'M-6 -60 H6' };
const AM = { neutral: 'M-7 -105 H7', smile: 'M-8 -107 Q0 -99 8 -107', busy: 'M-6 -104 H6', cold: 'M-8 -103 Q0 -108 8 -103', laugh: 'M-9 -108 Q0 -96 9 -108 Z' };
const EMO_FONT = 'Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif';
document.querySelectorAll('.wt text').forEach(t => t.setAttribute('font-family', EMO_FONT));

let cur = 'gen', bi = 0, playing = false, timer = 0, captions = false, primed = false;
const op = (id, v) => { const e = $(id); if (e) e.setAttribute('opacity', v); };
const tf = (id, s) => { const e = $(id); if (e) e.style.transform = s; };
const apply = b => {
  if (!document.body.contains(host)) { playing = false; return; }
  const sc = S[cur], ch = b.child || {}, ad = b.adult || {}, gr = b.grown;
  /* child */
  const cx = ch.x == null ? 130 : ch.x, cs = ch.shrink || 1;
  tf('wt-ch', `translate(${cx}px,214px) scale(${cs})`); op('wt-ch', ch.op == null ? 1 : ch.op);
  $('wt-chmouth').setAttribute('d', MOUTH[ch.mood || 'smile']);
  $('wt-cheyes').style.transform = ch.mood === 'sad' ? 'translateY(1.5px) scaleY(.6)' : ch.mood === 'stiff' ? 'scaleY(.4)' : '';
  op('wt-chbl1', ch.blush ? .9 : 0); op('wt-chbl2', ch.blush ? .9 : 0); op('wt-tear', ch.tear ? 1 : 0);
  const up = ch.arm === 'up'; tf('wt-charmL', up ? 'rotate(150deg)' : 'rotate(0deg)'); tf('wt-charmR', up ? 'rotate(-150deg)' : 'rotate(0deg)');
  $('wt-chb').classList.toggle('shake', ch.mood === 'sad');
  const hold = $('wt-hold'); hold.innerHTML = ch.hold ? `<text x="-44" y="-34" font-size="20" font-family="${EMO_FONT}">${ch.hold}</text>` : ''; op('wt-hold', ch.hold ? 1 : 0);
  $('wt-chshirt').setAttribute('fill', sc.mask); $('wt-charmL').setAttribute('fill', sc.mask); $('wt-charmR').setAttribute('fill', sc.mask);
  /* heart */
  const h = b.heart || 'off'; op('wt-heart', h === 'off' ? 0 : 1); op('wt-crack', h === 'crack' || h === 'small' ? 1 : 0);
  tf('wt-heart', `translate(0px,-120px) scale(${h === 'small' ? .55 : 1})`);
  /* adult */
  tf('wt-ad', `translate(${ad.x == null ? 275 : ad.x}px,214px)`); op('wt-ad', ad.op == null ? 1 : ad.op);
  $('wt-admouth').setAttribute('d', AM[ad.face || 'neutral']); $('wt-admouth').setAttribute('fill', ad.face === 'laugh' ? '#7a2a2a' : 'none');
  op('wt-adbrow', ad.brow ? 1 : 0); op('wt-phone', ad.phone ? 1 : 0);
  tf('wt-adarm', ad.arm === 'up' ? 'rotate(60deg)' : ad.arm === 'stop' ? 'rotate(100deg)' : ad.arm === 'point' ? 'rotate(75deg)' : ad.phone ? 'rotate(35deg)' : 'rotate(0deg)');
  /* props */
  ['p-door', 'p-window', 'p-clock', 'p-suitcase', 'p-guests', 'p-spill', 'p-stage', 'p-chairs', 'p-sib', 'p-cal'].forEach(p => op(p, 0));
  (b.props || []).forEach(p => op(p, 1));
  if (b.cal) { op('p-cal', 1); let n = 1; const t = $('p-calt'); t.textContent = 1; const iv = setInterval(() => { if (!document.body.contains(t)) return clearInterval(iv); n++; t.textContent = n; if (n >= 30 || !playing) clearInterval(iv); }, 90); }
  /* bubbles & thought */
  const bub = (g, id, v, x) => { op(id, v ? 1 : 0); if (v) { $(id + 't').textContent = v; $(g).setAttribute('transform', `translate(${x},${g === 'wt-bA' ? 52 : 92})`); } };
  bub('wt-bA', 'wt-bAx', b.bA, Math.min(390, (ad.x == null ? 275 : ad.x) + 34)); bub('wt-bC', 'wt-bCx', b.bC, Math.max(34, cx - 38));
  op('wt-think', b.think ? 1 : 0); if (b.think) $('wt-thinkt').textContent = b.think;
  op('wt-dim', b.dim || 0); op('wt-glowc', b.glow ? 1 : 0);
  /* grown-up with mask */
  if (gr) { op('wt-gr', 1); tf('wt-gr', `translate(${gr.x || 200}px,214px)`); $('wt-mask').setAttribute('fill', gr.color); op('wt-mask', gr.unmask ? 0 : 1); $('wt-grsym').textContent = gr.sym || ''; $('wt-grshirt').setAttribute('fill', gr.color); }
  else op('wt-gr', 0);
  /* caption + dots */
  $('wt-cap').textContent = b.cap || ''; $('wt-cap').hidden = !captions;
  
  if (primed && b.sfx && SFX[b.sfx]) SFX[b.sfx]();
};
const show = i => { const n = S[cur].beats.length; bi = (i + n) % n; apply(S[cur].beats[bi]); };
const loop = () => { clearTimeout(timer); if (!document.body.contains(host)) { playing = false; return; } if (!playing) return; const b = S[cur].beats[bi];
  timer = setTimeout(() => { if (bi === S[cur].beats.length - 1) { const c = $('wt-curtain'); c.classList.add('on'); if (primed) SFX.whoosh(); setTimeout(() => { if (!document.body.contains(host)) return; c.classList.remove('on'); cur = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]; host.querySelectorAll('[data-sc]').forEach(x => x.setAttribute('aria-pressed', x.dataset.sc === cur)); show(0); loop(); }, 900); } else { show(bi + 1); loop(); } }, RM() ? b.d + 1500 : b.d); };
const setPlay = p => { if (!document.body.contains(host)) { playing = false; return; } playing = p; loop(); };
const prime = () => { if (!primed) { primed = true; const a = ac(); if (a && a.state === 'suspended') a.resume(); } };
host.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { prime(); cur = b.dataset.sc; host.querySelectorAll('[data-sc]').forEach(x => x.setAttribute('aria-pressed', x === b)); show(0); setPlay(true); });
host.querySelector('.wt-stage').addEventListener('click', prime);
show(0);
/* start silently when visible; sounds only after the first tap */
if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !playing && !RM()) setPlay(true); else if (!e.isIntersecting && playing) setPlay(false); }), { threshold: .4 }); io.observe(host); const mo = setInterval(() => { if (!document.body.contains(host)) { io.disconnect(); clearInterval(mo); clearTimeout(timer); } }, 2000); }
}
window.WoundTheatre = { mount };
mount();
})();
