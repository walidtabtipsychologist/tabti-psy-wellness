/* Tabti Psy Wellness — in-depth scientific articles on childhood wounds, with original animated & interactive figures
   (mind map, cycle, timeline, pyramid, bar chart, chain analysis, flip cards, decision tree, evidence meter, Still Face, journey).
   Routes: #wounds-science (hub) · #ws-<id> (article). Every figure carries Walid's signature and palette.
   Data: wounds-science-data.js (window.WSCI). Activities (optional): window.ACTS. */
{
const T = window.TW, W = window.WSCI;
if (T && W) {
const { $, $$, esc, ic, V, after, head } = T;
const P = { blue: '#2B4C9B', green: '#5DA645', orange: '#EE9B3C', purple: '#8A4FA8' };
const TINT = { blue: '#DCE6F2', green: '#D8EBDF', orange: '#F8D9CC', purple: '#E6DCF0' };
const NAVY = '#1F2F5C';
const DI = (n, h = 'blue') => { try { return typeof ICON === 'function' ? ICON(n, h) : ic('grid'); } catch (e) { return ic('grid'); } };
const SIGN = `<figcaption class="wsig"><img src="logo.png" alt="" width="22" height="22"><span>${esc(W.sign)}</span><span dir="ltr">${esc(W.handle)}</span></figcaption>`;
const panel = id => `<div class="wpan" id="${id}" aria-live="polite"></div>`;
let FIG = 0;

/* ---------- styles ---------- */
if (!document.getElementById('ws-css')) {
  const s = document.createElement('style'); s.id = 'ws-css';
  s.textContent = `
.wsart{max-width:860px;margin:0 auto}
.wsart p{line-height:1.95;font-size:16.5px}
.wsart h2{color:${NAVY};margin:34px 0 10px}
.wsmeta{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 18px}
.wsmeta span{background:#F3EEE6;border-radius:99px;padding:5px 12px;font-size:13.5px;font-weight:600;color:#4a5263}
.wstoc{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.wstoc a{font-size:13.5px;padding:6px 12px;border-radius:99px;background:#fff;border:1px solid var(--line);text-decoration:none;color:${NAVY};font-weight:600}
.wsfig{margin:18px 0 8px;background:linear-gradient(160deg,#FBF8F3,#F3EEE6);border-radius:22px;padding:16px 14px 10px;position:relative;overflow:hidden}
.wsfig>h3{margin:0 0 10px;color:${NAVY};font-size:17px;padding-inline-end:40px}
.wsfig .rep{all:unset;cursor:pointer;position:absolute;top:12px;inset-inline-end:12px;width:32px;height:32px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:16px;color:${NAVY};box-shadow:0 1px 3px rgba(0,0,0,.08)}
.wsfig .fnote{font-size:12.5px;color:#6a7080;margin:8px 0 0}
.wsig{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px dashed #d9d2c6;margin-top:12px;padding-top:8px;font-size:11.5px;color:#6a7080;font-weight:600}
.wsig img{border-radius:6px}
.wpan{margin-top:10px;background:#fff;border-radius:14px;padding:0 14px;max-height:0;overflow:hidden;transition:max-height .4s,padding .3s}
.wpan.open{max-height:420px;padding:12px 14px}
.wpan h4{margin:0 0 6px}
.wpan ul{margin:0;padding-inline-start:18px;line-height:1.85;font-size:14.5px}
/* mind map */
.wmm{position:relative;width:100%;max-width:460px;aspect-ratio:1;margin:0 auto}
.wmm svg{position:absolute;inset:0;width:100%;height:100%}
.wmm line{stroke-width:1.2;stroke-dasharray:60;stroke-dashoffset:60}
.wsfig.on .wmm line{animation:wsdraw .9s ease forwards;animation-delay:calc(var(--i)*.15s)}
.wmm .nd{all:unset;cursor:pointer;position:absolute;transform:translate(-50%,-50%) scale(.3);opacity:0;width:29%;text-align:center;border-radius:18px;padding:8px 4px;background:var(--t);border:2px solid var(--c);font-weight:800;font-size:13.5px;color:${NAVY};line-height:1.35;box-sizing:border-box}
.wmm .nd small{display:block;font-weight:600;font-size:11px;color:#4a5263}
.wmm .nd[aria-pressed=true]{background:var(--c);color:#fff}.wmm .nd[aria-pressed=true] small{color:#fff}
.wsfig.on .wmm .nd{animation:wspop .5s cubic-bezier(.3,1.6,.5,1) forwards;animation-delay:calc(.5s + var(--i)*.15s)}
.wmm .ctr{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:30%;aspect-ratio:1;border-radius:50%;background:#fff;border:3px solid ${NAVY};display:grid;place-items:center;text-align:center;font:800 14px 'Alexandria',sans-serif;color:${NAVY};padding:6px;box-sizing:border-box}
.wsfig.on .wmm .ctr{animation:wspulse 3s ease-in-out infinite 1.6s}
/* cycle */
.wcy{position:relative;width:100%;max-width:440px;aspect-ratio:1;margin:0 auto}
.wcy svg{position:absolute;inset:0;width:100%;height:100%}
.wcy .nd{all:unset;cursor:pointer;position:absolute;transform:translate(-50%,-50%);opacity:0;width:30%;text-align:center;font-size:12.5px;font-weight:700;color:${NAVY};background:#fff;border-radius:14px;padding:7px 5px;box-shadow:0 2px 6px rgba(31,47,92,.1);border-top:4px solid var(--c);box-sizing:border-box;line-height:1.4}
.wcy .nd b{display:block;font:800 12px 'Alexandria',sans-serif;color:var(--c)}
.wsfig.on .wcy .nd{animation:wsfadeC .5s ease forwards;animation-delay:calc(var(--i)*.35s)}
.wcy .mid{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;font-size:12.5px;color:#6a7080;width:34%;font-weight:600}
/* timeline */
.wtl{position:relative;padding-inline-start:34px;display:grid;gap:12px}
.wtl:before{content:"";position:absolute;inset-inline-start:13px;top:6px;bottom:6px;width:3px;border-radius:3px;background:#e4dccf}
.wtl .bar{position:absolute;inset-inline-start:13px;top:6px;width:3px;border-radius:3px;background:${NAVY};height:0}
.wsfig.on .wtl .bar{animation:wsgrow 2.4s ease forwards}
.wtl .st{position:relative;background:#fff;border-radius:14px;padding:10px 14px;opacity:0;transform:translateX(-14px)}
.wtl .st:before{content:attr(data-n);position:absolute;inset-inline-start:-34px;top:8px;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font:800 13px 'Alexandria',sans-serif}
.wtl .st b{color:var(--c)}
.wsfig.on .wtl .st{animation:wsslide .5s ease forwards;animation-delay:calc(var(--i)*.45s)}
/* pyramid */
.wpy{display:flex;flex-direction:column;align-items:center;gap:5px}
.wpy button{all:unset;cursor:pointer;box-sizing:border-box;text-align:center;padding:11px 8px;font-weight:800;font-size:14px;color:${NAVY};background:var(--t);border:2px solid var(--c);clip-path:polygon(6% 0,94% 0,100% 100%,0 100%);opacity:0;transform:translateY(16px)}
.wpy button[aria-pressed=true]{background:var(--c);color:#fff}
.wsfig.on .wpy button{animation:wsrise .5s ease forwards;animation-delay:calc(var(--i)*.25s)}
/* bars */
.wbr{display:grid;gap:12px}
.wbr .r{display:grid;gap:4px}
.wbr .r span{font-weight:700;font-size:14px;display:flex;justify-content:space-between}
.wbr .tr{height:22px;border-radius:99px;background:#fff;overflow:hidden}
.wbr .tr i{display:block;height:100%;width:0;border-radius:99px;background:var(--c);transition:width 1.4s cubic-bezier(.2,.8,.2,1)}
/* meter */
.wmt{display:grid;gap:10px}
.wmt .r{background:#fff;border-radius:14px;padding:10px 12px;display:grid;gap:4px}
.wmt .r b{font-size:14.5px}
.wmt .dots{display:flex;gap:5px}
.wmt .dots i{width:20px;height:20px;border-radius:50%;background:#ece6dc;transition:background .4s,transform .4s}
.wmt .dots i.f{background:var(--c);transform:scale(1.05)}
.wmt small{color:#6a7080;font-size:12.5px}
/* chain */
.wch{display:grid;gap:0}
.wch .lk{background:#fff;border-radius:14px;padding:10px 14px;border-inline-start:5px solid var(--c);opacity:0;transform:scale(.94)}
.wch .lk b{display:block;color:var(--c);font-size:13.5px}
.wch .cn{text-align:center;color:#b8ad9c;font-size:18px;line-height:1.3;opacity:0}
.wch .fx{display:none;margin-top:6px;font-size:13.5px;background:#EFF7EB;color:#2f6a22;border-radius:10px;padding:6px 10px;font-weight:700}
.wch.show .fx{display:block;animation:wsfade .4s ease}
.wsfig.on .wch .lk,.wsfig.on .wch .cn{animation:wsfade .45s ease forwards;animation-delay:calc(var(--i)*.3s)}
/* flip */
.wfl{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.wfl button{all:unset;cursor:pointer;perspective:700px;min-height:108px;display:block}
.wfl .in2{position:relative;width:100%;height:100%;min-height:108px;transition:transform .6s;transform-style:preserve-3d}
.wfl button.fl .in2{transform:rotateY(180deg)}
.wfl .fc{position:absolute;inset:0;backface-visibility:hidden;border-radius:16px;display:grid;place-items:center;text-align:center;padding:10px;font-weight:700;font-size:14px;box-sizing:border-box}
.wfl .fr{background:#fff;color:#4a5263;border:2px dashed #cfc5b5}
.wfl .bk{background:var(--c);color:#fff;transform:rotateY(180deg)}
.wfl .fc small{display:block;font-size:11px;opacity:.8;margin-bottom:4px}
/* tree */
.wtr .q{background:#fff;border-radius:16px;padding:16px;text-align:center;font-weight:700;font-size:16px;color:${NAVY};animation:wspop2 .4s ease}
.wtr .ans{display:flex;gap:10px;justify-content:center;margin-top:12px}
.wtr .end{background:var(--t);border:2px solid var(--c);border-radius:16px;padding:14px;font-weight:700;text-align:center;animation:wspop2 .4s ease}
.wtr .path{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-size:12px;color:#6a7080}
/* still face */
.wsf svg{width:100%;max-width:440px;display:block;margin:0 auto}
.wsf .cap{text-align:center;font-weight:700;color:${NAVY};min-height:48px;margin:6px 0}
.wsf .tabs{display:flex;gap:6px;justify-content:center}
.wsf .tabs button{all:unset;cursor:pointer;padding:6px 12px;border-radius:99px;background:#fff;font-size:13px;font-weight:700}
.wsf .tabs button[aria-pressed=true]{background:${NAVY};color:#fff}
.wsf .m,.wsf .bm,.wsf .ht,.wsf .tr2{transition:opacity .5s,d .5s}
/* journey */
.wjr svg{width:100%;display:block}
.wjr path{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:var(--L);stroke-dashoffset:var(--L)}
.wsfig.on .wjr path{animation:wsdraw2 2.2s ease forwards;animation-delay:calc(var(--i)*1s)}
.wjr .lb{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;font-size:13px;font-weight:700;color:${NAVY}}
.wjr .lb span{opacity:0}.wsfig.on .wjr .lb span{animation:wsfade .5s ease forwards;animation-delay:calc(.8s + var(--i)*1s)}
/* article cards */
.wsc{display:flex;flex-direction:column;gap:8px;border-top:5px solid var(--c);overflow:hidden}
.wsc .cv{display:flex;gap:10px;align-items:center}
.wsc img{width:52px;height:70px;object-fit:cover;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,.15)}
.wsci{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:12px 0}
.wsci .card b{color:var(--c)}
.wstr{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.wstr span{background:#EFF7EB;border-radius:12px;padding:10px;font-weight:700;font-size:14px;text-align:center;color:#2f6a22}
.wsrc{font-size:13px;line-height:1.8;direction:ltr;text-align:left;padding-left:20px}
.wsrc li{margin-bottom:4px}
.wsstory{background:#fff;border-radius:18px;padding:16px 18px;border-inline-start:5px solid var(--c);font-size:16px;line-height:1.9}
.wsstory small{display:block;color:#6a7080;font-size:12.5px;margin-top:6px}
@keyframes wsdraw{to{stroke-dashoffset:0}}
@keyframes wsdraw2{to{stroke-dashoffset:0}}
@keyframes wspop{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
@keyframes wspop2{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:none}}
@keyframes wspulse{0%,100%{box-shadow:0 0 0 0 rgba(31,47,92,.25)}50%{box-shadow:0 0 0 12px rgba(31,47,92,0)}}
@keyframes wsfade{to{opacity:1;transform:none}}
@keyframes wsfadeC{to{opacity:1}}
@keyframes wsgrow{to{height:calc(100% - 12px)}}
@keyframes wsslide{to{opacity:1;transform:none}}
@keyframes wsrise{to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.wsfig *{animation-duration:.01s!important;animation-delay:0s!important;transition-duration:.01s!important}}
@media(max-width:520px){.wmm .nd{font-size:12px;padding:6px 2px;width:31%}.wmm .nd small{font-size:10px}.wcy .nd{font-size:11px;width:32%}.wsart p{font-size:16px}}
`;
  document.head.appendChild(s);
}

/* ---------- figure renderers: html(f, id) + optional wire(f, id, el) ---------- */
const pos = (i, n, r = 36) => { const a = (-90 + i * 360 / n) * Math.PI / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };
const FIGS = {
  mindmap: {
    html: (f, id) => { const n = f.branches.length;
      return `<div class="wmm"><svg viewBox="0 0 100 100" aria-hidden="true">${f.branches.map((b, i) => { const [x, y] = pos(i, n); return `<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="${P[b.hue]}" style="--i:${i}"/>`; }).join('')}</svg>
      <div class="ctr">${esc(f.center)}</div>${f.branches.map((b, i) => { const [x, y] = pos(i, n); return `<button class="nd" style="left:${x}%;top:${y}%;--c:${P[b.hue]};--t:${TINT[b.hue]};--i:${i}" data-i="${i}" aria-pressed="false">${esc(b.t)}${b.s ? `<small>${esc(b.s)}</small>` : ''}</button>`; }).join('')}</div>${panel(id + 'p')}`; },
    wire: (f, id, el) => $('.wmm', el).onclick = e => { const b = e.target.closest('.nd'); if (!b) return; const br = f.branches[+b.dataset.i], p = $('#' + id + 'p');
      $$('.nd', el).forEach(x => x.setAttribute('aria-pressed', x === b)); p.innerHTML = `<h4 style="color:${P[br.hue]}">${esc(br.t)}${br.s ? ' · ' + esc(br.s) : ''}</h4><ul>${br.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; p.classList.add('open'); }
  },
  cycle: {
    html: (f, id) => { const n = f.nodes.length, hues = ['purple', 'orange', 'blue', 'green'];
      return `<div class="wcy"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="#d9cfbf" stroke-width="1.4" stroke-dasharray="2 2.5"/><path id="${id}c" d="M50,14 a36,36 0 1,1 -0.01,0" fill="none"/><circle r="2.6" fill="${P[f.hue || 'orange']}"><animateMotion dur="9s" repeatCount="indefinite" rotate="auto"><mpath href="#${id}c"/></animateMotion></circle></svg>
      <div class="mid">${esc(f.mid || 'الحلقة تتكرّر… حتى نكسرها')}</div>${f.nodes.map((t, i) => { const [x, y] = pos(i, n, 34); const h = hues[i % 4]; return `<button class="nd" style="left:${x}%;top:${y}%;--c:${P[h]};--i:${i}" data-i="${i}"><b>${i + 1}</b>${esc(t)}</button>`; }).join('')}</div>${f.break ? panel(id + 'p') : ''}`; },
    wire: (f, id, el) => { if (!f.break) return; $('.wcy', el).onclick = e => { const b = e.target.closest('.nd'); if (!b) return; const i = +b.dataset.i, p = $('#' + id + 'p');
      p.innerHTML = `<h4>${esc(f.nodes[i])}</h4><p style="margin:0;font-size:14.5px">${esc(f.break[i] || '')}</p>`; p.classList.add('open'); }; }
  },
  timeline: {
    html: f => `<div class="wtl"><i class="bar"></i>${f.steps.map((s, i) => `<div class="st" data-n="${i + 1}" style="--c:${P[s[2]] || NAVY};--i:${i}"><b>${esc(s[0])}</b><div style="font-size:14.5px;line-height:1.8">${esc(s[1])}</div></div>`).join('')}</div>`
  },
  pyramid: {
    html: (f, id) => { const L = f.levels, n = L.length;
      return `<div class="wpy">${L.slice().reverse().map((l, k) => { const i = n - 1 - k; return `<button style="width:${100 - i * (58 / Math.max(1, n - 1))}%;--c:${P[l[2]]};--t:${TINT[l[2]]};--i:${n - 1 - i}" data-i="${i}" aria-pressed="false">${esc(l[0])}</button>`; }).join('')}</div>${panel(id + 'p')}`; },
    wire: (f, id, el) => $('.wpy', el).onclick = e => { const b = e.target.closest('button'); if (!b) return; const l = f.levels[+b.dataset.i], p = $('#' + id + 'p');
      $$('.wpy button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); p.innerHTML = `<h4 style="color:${P[l[2]]}">${esc(l[0])}</h4><p style="margin:0;font-size:14.5px">${esc(l[1])}</p>`; p.classList.add('open'); }
  },
  bars: {
    html: f => `<div class="wbr">${f.rows.map(r => `<div class="r" style="--c:${P[r[2]]}"><span><span>${esc(r[0])}</span>${r[3] ? `<span>${esc(r[3])}</span>` : `<span dir="ltr">${esc(r[1] + (f.unit || ''))}</span>`}</span><div class="tr"><i data-w="${r[1]}"></i></div></div>`).join('')}</div>`,
    play: el => $$('.wbr i', el).forEach(i => { i.style.width = '0'; requestAnimationFrame(() => setTimeout(() => i.style.width = i.dataset.w + '%', 60)); })
  },
  meter: {
    html: f => `<div class="wmt">${f.rows.map((r, i) => `<div class="r" style="--c:${r[1] >= 4 ? P.green : r[1] >= 2 ? P.orange : P.purple}"><b>${esc(r[0])}</b><div class="dots" data-v="${r[1]}" data-i="${i}">${'<i></i>'.repeat(5)}</div><small>${esc(r[2])}</small></div>`).join('')}</div>`,
    play: el => $$('.wmt .dots', el).forEach(d => { const v = +d.dataset.v, k = +d.dataset.i; $$('i', d).forEach((x, j) => { x.classList.remove('f'); setTimeout(() => { if (j < v) x.classList.add('f'); }, 200 + k * 180 + j * 120); }); })
  },
  chain: {
    html: f => `<div class="wch">${f.links.map((l, i) => `${i ? `<div class="cn" style="--i:${i * 2 - 1}">⛓</div>` : ''}<div class="lk" style="--c:${P[['blue', 'orange', 'purple', 'orange', 'green'][i % 5]]};--i:${i * 2}"><b>${esc(l[0])}</b>${esc(l[1])}${f.fix && f.fix[i] ? `<div class="fx">✓ نقطة تدخّل: ${esc(f.fix[i])}</div>` : ''}</div>`).join('')}</div>
      ${f.fix ? `<div style="text-align:center;margin-top:10px"><button class="btn sm" type="button" style="background:${P.green};color:#fff" data-fx>أين يمكنني التدخّل؟</button></div>` : ''}`,
    wire: (f, id, el) => { const b = $('[data-fx]', el); if (b) b.onclick = () => { $('.wch', el).classList.toggle('show'); b.textContent = $('.wch', el).classList.contains('show') ? 'إخفاء نقاط التدخّل' : 'أين يمكنني التدخّل؟'; }; }
  },
  flip: {
    html: f => `<p class="small muted" style="margin:0 0 8px">اضغط على البطاقة لترى البديل.</p><div class="wfl">${f.cards.map(c => `<button type="button" style="--c:${P[f.hue || 'green']}" aria-label="${esc(c[0])}"><div class="in2"><div class="fc fr"><div><small>القناع</small>${esc(c[0])}</div></div><div class="fc bk"><div><small>البديل</small>${esc(c[1])}</div></div></div></button>`).join('')}</div>`,
    wire: (f, id, el) => $$('.wfl button', el).forEach(b => b.onclick = () => b.classList.toggle('fl'))
  },
  tree: {
    html: (f, id) => `<div class="wtr" id="${id}t"></div>`,
    wire: (f, id) => { const box = $('#' + id + 't'); let path = [];
      const draw = k => { const n = f.nodes[k];
        box.innerHTML = (path.length ? `<div class="path">${path.map(x => `<span>${esc(x)}</span>`).join('<span>←</span>')}</div>` : '') +
          (n.end ? `<div class="end" style="--c:${P.green};--t:${TINT.green}">${esc(n.end)}</div><div class="ans"><button class="btn ghost sm" type="button" data-r>أعد من البداية</button></div>`
            : `<div class="q">${esc(n.q)}</div><div class="ans"><button class="btn sm" type="button" style="background:${P.green};color:#fff" data-k="${n.yes}" data-l="نعم">نعم</button><button class="btn ghost sm" type="button" data-k="${n.no}" data-l="لا">لا</button></div>`);
        box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-r')) { path = []; return draw(f.start); } path.push(b.dataset.l); draw(b.dataset.k); }; };
      draw(f.start); }
  },
  stillface: {
    html: () => `<div class="wsf"><svg viewBox="0 0 400 220" aria-hidden="true">
      <rect width="400" height="220" rx="20" fill="#FBF8F3"/><path d="M40 200c10-60 80-150 170-150s170 80 160 150z" fill="#EDE6F4" opacity=".6"/>
      <g transform="translate(130 105)"><path d="M-60 115c0-55 25-85 60-85s60 30 60 85z" fill="#8FA9C9"/><circle r="44" fill="#F6D2B8"/><path d="M-46 -6c-4-36 20-52 46-52s48 16 44 52c-8-22-26-34-46-34s-36 12-44 34z" fill="#3E3350"/>
        <circle cx="-15" cy="2" r="4.5" fill="${NAVY}"/><circle cx="15" cy="2" r="4.5" fill="${NAVY}"/>
        <path class="m" d="M-14 20 Q0 32 14 20" stroke="#B5655A" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(275 135)"><circle r="40" fill="#FBE3CF"/><path d="M-30 -22c6-14 22-20 34-16" stroke="#9c7b5e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="-13" cy="-2" r="4" fill="${NAVY}"/><circle cx="13" cy="-2" r="4" fill="${NAVY}"/>
        <path class="bm" d="M-11 14 Q0 24 11 14" stroke="#B5655A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <g class="tr2" opacity="0"><path d="M-14 6 q-3 8 0 12 q3-4 0-12z" fill="#9CC3E0"/><path d="M14 6 q-3 8 0 12 q3-4 0-12z" fill="#9CC3E0"/></g>
        <g class="arm"><path d="M30 20 q22 -10 26 -34" stroke="#FBE3CF" stroke-width="12" fill="none" stroke-linecap="round"/></g></g>
      <g class="ht" opacity="1"><path d="M205 70c-6-8-18-2-12 8l12 10 12-10c6-10-6-16-12-8z" fill="#E98A7A"/><path d="M228 48c-4-6-13-1-9 6l9 8 9-8c4-7-5-12-9-6z" fill="#F2A99B"/></g>
      <g class="zz" opacity="0"><path d="M195 70h22M195 80h22" stroke="#b8ad9c" stroke-width="3" stroke-linecap="round"/></g></svg>
      <div class="cap" id="sfcap"></div><div class="tabs"><button type="button" data-s="0" aria-pressed="true">١ لعب</button><button type="button" data-s="1" aria-pressed="false">٢ وجه جامد</button><button type="button" data-s="2" aria-pressed="false">٣ إصلاح</button></div></div>`,
    wire: (f, id, el) => {
      const C = ['الأم تتجاوب مع الرضيع: ابتسامة وصوت ونظرة. الرضيع يبتسم ويشارك.', 'الوجه يصبح جامداً فجأة. الرضيع يحاول استعادة التواصل، ثم يظهر عليه الضيق وينسحب.', 'تعود الأم إلى التجاوب. يستعيد الرضيع هدوءه تدريجياً: الإصلاح يبني الأمان.'];
      const M = ['M-14 20 Q0 32 14 20', 'M-14 24 L14 24', 'M-14 20 Q0 32 14 20'], BM = ['M-11 14 Q0 24 11 14', 'M-11 20 Q0 10 11 20', 'M-11 14 Q0 22 11 14'];
      const set = s => { $('.m', el).setAttribute('d', M[s]); $('.bm', el).setAttribute('d', BM[s]); $('.tr2', el).setAttribute('opacity', s === 1 ? 1 : 0); $('.ht', el).setAttribute('opacity', s === 1 ? 0 : 1); $('.zz', el).setAttribute('opacity', s === 1 ? 1 : 0);
        $('#sfcap').textContent = C[s]; $$('.tabs button', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === s)); };
      let s = 0, t = null; set(0);
      const auto = () => { clearInterval(t); t = setInterval(() => { if (!document.body.contains(el)) return clearInterval(t); s = (s + 1) % 3; set(s); }, 4200); };
      $('.tabs', el).onclick = e => { const b = e.target.closest('button'); if (!b) return; s = +b.dataset.s; set(s); auto(); };
      auto();
    }
  },
  journey: {
    html: f => { const sc = (cx, r, k) => { let d = ''; for (let i = 0; i < 70; i++) { const a = i * 0.55, rr = r * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + k))); d += (i ? ' L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ',' + (60 + rr * Math.sin(a) * 0.9).toFixed(1); } return d; };
      return `<div class="wjr"><svg viewBox="0 0 360 120" aria-hidden="true">
        <path d="${sc(300, 40, 0.3)}" stroke="#C2557A" stroke-width="1.6" style="--L:2400;--i:0"/>
        <path d="M262,92 C230,105 215,70 190,80" stroke="#A86A5A" stroke-width="1.6" style="--L:200;--i:0"/>
        <path d="${sc(170, 30, 1.1).replace(/(\d+\.\d) /g, '$1 ')}" stroke="#8C7A5A" stroke-width="1.6" style="--L:1600;--i:1"/>
        <path d="M150,86 C120,100 100,80 85,88" stroke="#7A9A5A" stroke-width="1.6" style="--L:200;--i:1"/>
        <path d="M60,60 m-32,0 a32,30 0 1,0 64,0 a32,30 0 1,0 -64,0" stroke="${P.green}" stroke-width="2.2" style="--L:400;--i:2"/></svg>
        <div class="lb">${f.steps.map((s, i) => `<span style="--i:${i}">${esc(s)}</span>`).join('')}</div></div>`; }
  }
};
const figure = f => { const id = 'wf' + (++FIG); return `<figure class="wsfig" data-fig="${id}" data-type="${f.type}"><h3>${esc(f.title || '')}</h3><button class="rep" type="button" aria-label="أعد الحركة">↻</button>${FIGS[f.type].html(f, id)}${f.note ? `<p class="fnote">${esc(f.note)}</p>` : ''}${SIGN}</figure>`; };

/* figures are registered per render so their wire() gets the data */
let REG = [];
const reg = f => { REG.push(f); return figure(f); };
const wireAll = () => {
  const els = $$('.wsfig');
  els.forEach((el, k) => { const f = REG[k]; if (!f) return; const id = el.dataset.fig; FIGS[f.type].wire && FIGS[f.type].wire(f, id, el);
    $('.rep', el).onclick = () => { el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); FIGS[f.type].play && FIGS[f.type].play(el); }; });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target, f = REG[els.indexOf(el)]; el.classList.add('on'); f && FIGS[f.type].play && FIGS[f.type].play(el); io.unobserve(el); } }), { threshold: .25 }) : null;
  els.forEach((el, k) => io ? io.observe(el) : (el.classList.add('on'), REG[k] && FIGS[REG[k].type].play && FIGS[REG[k].type].play(el)));
};

/* ---------- articles ---------- */
const A = W.articles, byId = id => A.find(a => a.id === id);
const srcList = keys => `<ol class="wsrc">${keys.map(k => `<li>${esc(W.S[k] || k)}</li>`).join('')}</ol>`;
const acts = tag => { const D = window.ACTS; if (!D) return ''; const L = D.list.filter(a => a.tags.includes(tag)).slice(0, 6);
  return L.length ? `<div class="grid three" style="margin-top:10px">${L.map(a => `<a class="card hov c-${a.hue}" style="border-top:5px solid var(--c)" href="#do-${a.id}"><b>${esc(a.t)}</b><p class="small muted" style="margin:4px 0 0">${esc(a.goal)}</p></a>`).join('')}</div>` : ''; };
const SAFE = '<p class="small" style="background:#FEF4E8;border-radius:12px;padding:10px 14px;margin-top:18px">قد تثير القراءة عن الطفولة مشاعر قوية، وهذا طبيعي. خذ وقتك. في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.</p>';
const DISC = '<p class="small muted">محتوى تثقيفي، وليس تشخيصاً ولا بديلاً عن العلاج. الجروح الخمسة لغة وصفية مستعملة هنا للتبسيط، مربوطة بأبحاث محكّمة مذكورة في المصادر.</p>';

const woundBody = a => { const h = P[a.hue];
  const secs = [
    ['قصة للتأمّل', `<div class="wsstory" style="--c:${h}">${esc(a.story)}<small>شخصية خيالية من كتاب «رحلة تعافي جروح الطفولة»، وليست مراجعاً حقيقياً.</small></div>`],
    ['نقاط القوّة أولاً', `<p>كل قناع حمى صاحبه يوماً، وترك فيه قدرات حقيقية. قبل أن ننظر إلى ما يؤلم، لنرَ ما يحمله قناع ${esc(a.mask)} من قوّة:</p><div class="wstr">${a.strengths.map(s => `<span>${esc(s)}</span>`).join('')}</div>`],
    ['كيف يتشكّل الجرح؟', `<p>لا يولد أحد بقناع. يتكوّن القناع خطوة بخطوة، حين تتكرّر تجربة مؤلمة دون إصلاح كافٍ.</p>${reg({ type: 'timeline', title: `من تجربة ${a.name} إلى قناع ${a.mask}`, steps: a.timeline })}`],
    ['خريطة القناع', `<p>القناع ليس سلوكاً واحداً، بل شبكة من الأفكار والمشاعر والأحاسيس والتصرّفات. اضغط على كل فرع.</p>${reg({ type: 'mindmap', title: `خريطة قناع ${a.mask}`, center: `قناع ${a.mask}`, branches: a.map.map(m => ({ t: m[0], hue: m[1], items: m[2] })) })}`],
    ['الحلقة التي تُبقي الجرح حيّاً', `<p>القناع يريح على المدى القصير، لكنه يؤكّد الفكرة القديمة على المدى البعيد. هكذا تتكرّر الحلقة.</p>${reg({ type: 'cycle', title: `حلقة جرح ${a.name}`, nodes: a.cycle, hue: a.hue, mid: 'راحة قصيرة… وثمن طويل' })}`],
    ['ماذا يقول العلم؟', `<div class="wsci">${a.science.map(s => `<div class="card" style="--c:${h};border-inline-start:4px solid ${h}"><b>${esc(s[0])}</b><p class="small" style="margin:6px 0 0;line-height:1.8">${esc(s[1])}</p></div>`).join('')}</div>`],
    ['تحليل السلسلة: مثال يومي', `<p>مستوحى من تحليل السلسلة السلوكية في العلاج الجدلي السلوكي (Linehan, 1993): المشكلة لا تبدأ من السلوك، بل من سلسلة مترابطة. والهدف هو الفهم، لا اللوم.</p>${reg({ type: 'chain', title: 'تحليل السلسلة', links: a.chain, fix: [a.fix[0], null, a.fix[1] + '، ' + a.fix[2], a.fix[3], null] })}`],
    ['من القناع إلى البديل', `${reg({ type: 'flip', title: 'بطاقات التحوّل', cards: a.flip, hue: a.hue })}`],
    ['طريق التعافي خطوة بخطوة', `<p>التعافي ليس محو الماضي، بل علاقة أهدأ مع الجرح. هذه المراحل تتداخل، ولكلّ شخص إيقاعه.</p>${reg({ type: 'pyramid', title: 'مراحل التعافي (من القاعدة إلى القمّة)', levels: a.ladder.map((l, i) => [l[0], ['الوعي هو البداية: لاحظ القناع دون أن تحكم على نفسك.', 'اللطف مع الذات يخفّف الخزي ويفتح الباب للتغيير.', 'العمل على الأفكار والمشاعر بأدوات العلاج المعرفي السلوكي والقبول والالتزام.', 'تجارب جديدة صغيرة تصحّح ما تعلّمته قديماً.', 'علاقات آمنة تُكمل ما بدأته أنت.'][i], l[1]]) })}`],
    ['جرّب الآن: أنشطة تفاعلية', `${acts(a.w)}<div class="card" style="margin-top:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><img src="${esc(a.cover)}" alt="" width="64" height="86" style="border-radius:8px;object-fit:cover"><div style="flex:1;min-width:200px"><b>الكتيّب العملي لجرح ${esc(a.name)}</b><p class="small muted" style="margin:4px 0 0">تمارين منظّمة بالعلاج المعرفي السلوكي وعلاج القبول والالتزام.</p></div><a class="btn sm o" href="#wounds">اكتشف الكتيّب</a><a class="btn ghost sm" href="#services">ناقش تجربتك في جلسة</a></div>`]
  ];
  return secs;
};

A.forEach(a => {
  V['ws-' + a.id] = () => { REG = []; FIG = 0;
    const secs = a.blocks ? a.blocks.map(b => [b.h, b.p.map(x => `<p>${esc(x)}</p>`).join('') + (b.fig ? reg(b.fig) : '')]) : woundBody(a);
    return head(esc(a.t), `<a href="#wounds">جروح الطفولة</a> / <a href="#wounds-science">المقالات العلمية</a>`, esc(a.lead)) +
      `<section class="band"><div class="wrap wsart" style="--c:${P[a.hue]}">
      <div class="wsmeta"><span>⏱ ${a.min} دقيقة قراءة</span><span>${secs.filter(s => /wsfig|data-fig/.test(s[1])).length || ''} مخططات تفاعلية</span><span>${(a.sources || []).length} مصادر علمية</span><span>بقلم تابتي وليد</span></div>
      <nav class="wstoc" aria-label="محتويات المقال">${secs.map((s, i) => `<a href="#" data-go="s${i}">${esc(s[0])}</a>`).join('')}<a href="#" data-go="src">المصادر</a></nav>
      ${secs.map((s, i) => `<h2 id="s${i}">${esc(s[0])}</h2>${s[1]}`).join('')}
      <h2 id="src">المصادر</h2>${srcList(a.sources || [])}
      ${SAFE}${DISC}
      <div class="grid three" style="margin-top:20px">${A.filter(x => x.id !== a.id).slice(0, 3).map(card).join('')}</div>
      </div></section>`; };
  after['ws-' + a.id] = () => { wireAll(); $$('.wstoc [data-go]').forEach(l => l.onclick = e => { e.preventDefault(); const t = document.getElementById(l.dataset.go); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); };
});

/* ---------- hub + cards ---------- */
const card = a => `<a class="card hov rv wsc c-${a.hue} in" href="#ws-${a.id}" style="--c:${P[a.hue]}"><div class="cv">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span class="wti">${DI(a.icon, a.hue)}</span>`}<div><b>${esc(a.t)}</b></div></div><small class="muted">${esc(a.lead)}</small><span class="small" style="color:var(--c);font-weight:700">⏱ ${a.min} د · اقرأ المقال ←</span></a>`;
V['wounds-science'] = () => { REG = []; FIG = 0;
  return head('جروح الطفولة: مقالات علمية معمّقة', '<a href="#wounds">جروح الطفولة</a> / المقالات العلمية', 'ستّ مقالات بمصادرها المحكّمة، ومخططات وخرائط ذهنية ورسوم متحركة تفاعلية تبسّط المفاهيم. صمّمها وكتبها الأخصائي النفسي تابتي وليد.') +
  `<section class="band"><div class="wrap">${reg(W.articles[0].blocks[1].fig)}<div class="grid two" style="margin-top:18px">${A.map(card).join('')}</div>${DISC}</div></section>`; };
after['wounds-science'] = () => wireAll();

/* ---------- entry points in existing pages ---------- */
const sec = `<section class="band"><div class="wrap"><h2 style="margin:0 0 6px">مقالات علمية معمّقة عن الجروح الخمسة</h2><p class="muted small" style="margin:0 0 12px">مع المصادر، والخرائط الذهنية، والمخططات المتحركة التفاعلية.</p><div class="grid three">${A.map(card).join('')}</div></div></section>`;
const ow = V.wounds; if (ow) V.wounds = () => { const h = ow(), k = h.indexOf('<section class="band" id="wacts">'); return k > -1 ? h.slice(0, k) + sec + h.slice(k) : h + sec; };
const oa = V.articles; if (oa) V.articles = () => oa().replace('<div class="tags" id="cats"></div>', `<a class="card c-purple" href="#wounds-science" style="border-top:4px solid var(--c);margin-bottom:16px;display:block">${T.icBox('layers', 'purple')}<h3>جروح الطفولة: مقالات علمية معمّقة</h3><p class="small muted">${A.length} مقالات بمصادرها، مع خرائط ذهنية ومخططات متحركة.</p></a><div class="tags" id="cats"></div>`);
}
}
