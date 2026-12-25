/* Nature & Psychology charter in the site: #charter page (full text + optional comprehension quiz),
   and T.charter helpers used by the registration form on #nature (nature-landing.js).
   Text: charter-data.js (single source, versioned). Acceptance is stored with version + timestamp, never preset. */
(function () {
const T = window.TW, C = window.TW_CHARTER; if (!T || !C) return;
const { $, V, after, ic } = T;
const CSS = `<style id="ch-css">
.chw{--g:#2F6B4F;--g2:#EEF6F0;--nv:#1F2F5C;max-width:860px;margin:0 auto}
.chhead{text-align:center;background:#fff;border:1px solid #E3E8F1;border-radius:24px;padding:22px 18px}
.chhead .br{font:800 12.5px var(--disp);letter-spacing:.6px;color:var(--g);direction:ltr}
.chhead h2{margin:6px 0 2px;font-size:clamp(21px,3.6vw,28px);color:var(--nv);line-height:1.4}.chhead .fr{direction:ltr;color:#6A7470;font-size:14px}
.chhead p{max-width:62ch;margin:10px auto 0;font-size:16.5px}
.chemph{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}.chemph span{background:var(--g2);color:var(--g);border:1px solid #CFE3D6;border-radius:99px;padding:6px 16px;font:800 15px var(--disp)}
.charts{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px;counter-reset:ch}
.charts details{background:#fff;border:1px solid #E3E8F1;border-radius:18px;padding:2px 16px;counter-increment:ch}
.charts details.key{border-color:#BFDCC9;background:linear-gradient(180deg,#F5FAF6,#fff 60%)}
.charts summary{cursor:pointer;list-style:none;display:flex;gap:12px;align-items:center;padding:12px 0;font:800 17px/1.5 var(--disp);color:var(--nv);min-height:44px}
.charts summary::-webkit-details-marker{display:none}
.charts summary::before{content:counter(ch);flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--g2);color:var(--g);font-size:15px}
.charts details.key summary::before{background:var(--g);color:#fff}
.charts summary::after{content:'▾';margin-inline-start:auto;color:#8A97A0;transition:transform .2s}.charts details[open] summary::after{transform:rotate(180deg)}
.charts details p{margin:0 0 10px;font-size:16.5px;line-height:1.85}.charts details p:last-child{margin-bottom:14px}
.chmeta{font-size:13px;color:#6A7470;text-align:center;margin-top:10px}
.chconsent{margin-top:14px;border-radius:18px;padding:14px 16px;background:var(--g2);border:1px solid #CFE3D6}
.chconsent label{display:flex;gap:10px;align-items:flex-start;font-weight:600;font-size:15.5px;margin:6px 0;cursor:pointer}
.chconsent input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:var(--g)}
.chq{background:#fff;border:1px solid #E3E8F1;border-radius:22px;padding:18px;margin-top:18px}
.chq .o{display:grid;gap:8px;margin:12px 0}.chq .o button{all:unset;cursor:pointer;border:1.5px solid #DCE3EE;border-radius:14px;padding:12px 14px;font-size:16px;line-height:1.6;transition:all .2s}
.chq .o button:hover{border-color:var(--g)}.chq .o button:focus-visible{outline:3px solid #E58A00}
.chq .o button.ok{background:#E8F5EC;border-color:#2F6B4F}.chq .o button.no{background:#FBF1EE;border-color:#D9A090}
.chq .why{background:var(--g2);border-radius:12px;padding:10px 12px;font-size:15px}.chq .pg{height:6px;border-radius:6px;background:#EEF1EC;overflow:hidden;margin:6px 0 12px}.chq .pg i{display:block;height:100%;background:var(--g);transition:width .3s}
html[data-theme=dark] .chhead,html[data-theme=dark] .charts details,html[data-theme=dark] .chq{background:#18223a;color:#fff}html[data-theme=dark] .chhead h2,html[data-theme=dark] .charts summary{color:#fff}
</style>`;
const css = () => { if (!$('#ch-css')) document.head.insertAdjacentHTML('beforeend', CSS); };
const meta = () => `النسخة ${C.version} · ${C.date}`;
/* full charter (open: which articles start open — 'key' = the three core articles, 'all', or 'none') */
const html = (open = 'key') => `<div class="chw"><div class="chhead"><div class="br">${C.brand.replace('&', '&amp;')}</div><h2>${C.title}</h2><div class="fr">${C.fr}</div><p>${C.intro}</p>
  <div class="chemph">${C.emphasis.map(x => `<span>${x}</span>`).join('')}</div></div>
  <div class="charts">${C.articles.map(a => `<details class="${a.key ? 'key' : ''}" ${open === 'all' || (open === 'key' && a.key) ? 'open' : ''}><summary>${a.t}</summary>${a.p.map(x => `<p>${x}</p>`).join('')}</details>`).join('')}</div>
  <p class="chmeta">${meta()}</p></div>`;
const consentHTML = () => `<div class="chconsent">${C.consent.map((t, i) => `<label><input type="checkbox" name="ch${i + 1}" value="1"><span>${t} <span style="color:#C0392B">*</span></span></label>`).join('')}</div>`;
const accepted = () => { const a = T.store.get('charter_ok'); return a && a.v === C.version ? a : null; };
const accept = () => { const a = { v: C.version, date: C.date, at: new Date().toISOString() }; T.store.set('charter_ok', a); T.hook && T.hook('charter-accept', { v: C.version }); return a; };
T.charter = { html, consentHTML, accepted, accept, css, meta, C };

/* optional quiz */
function quiz(box) {
  let i = 0, score = 0; const Q = C.quiz;
  const draw = () => { if (i >= Q.length) { const ok = score >= C.quizPass, best = Math.max(score, T.store.get('charter_quiz') || 0); T.store.set('charter_quiz', best);
      box.innerHTML = `<h3 style="margin:0">${ok ? 'أحسنت، فهمك للميثاق واضح.' : 'راجع بعض المواد وجرّب مرة أخرى.'}</h3><p>نتيجتك: <b>${score} / ${Q.length}</b> (${C.quizPass} للنجاح). هذا الاختبار يقيس فهم الميثاق فقط، وليس الشخصية ولا الحالة النفسية.</p><button class="btn ghost" type="button" data-qr>أعد الاختبار</button>`;
      T.sfx && T.sfx(ok ? 'chime' : 'soft'); box.querySelector('[data-qr]').onclick = () => { i = 0; score = 0; draw(); }; return; }
    const q = Q[i]; box.innerHTML = `<span class="kicker">السؤال ${i + 1} من ${Q.length}</span><div class="pg"><i style="width:${i / Q.length * 100}%"></i></div><h3 style="margin:0;font-size:18px;line-height:1.6">${q.q}</h3><div class="o">${q.o.map((o, n) => `<button type="button" data-o="${n}">${o}</button>`).join('')}</div><div data-w></div>`;
    box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (box.dataset.lock) return; box.dataset.lock = 1; const n = +b.dataset.o, ok = n === q.a; if (ok) score++;
      b.classList.add(ok ? 'ok' : 'no'); box.querySelector(`[data-o="${q.a}"]`).classList.add('ok'); T.sfx && T.sfx(ok ? 'pop' : 'soft');
      box.querySelector('[data-w]').innerHTML = `<p class="why">${ok ? 'صحيح. ' : 'ليس تماماً. '}${q.w}</p><button class="btn p sm" type="button" data-n>${i + 1 < Q.length ? 'السؤال التالي' : 'النتيجة'}</button>`;
      box.querySelector('[data-n]').onclick = () => { delete box.dataset.lock; i++; draw(); }; }); };
  draw();
}

V.charter = () => T.head('ميثاقنا المشترك', '<a href="#nature">Nature &amp; Psychology</a> / الميثاق', 'اتفاق إنساني بين المشاركين في خرجات Nature & Psychology: أمانة المجالس، الاحترام المتبادل، وتقبّل الاختلاف.') +
  `<section class="band" style="padding-top:14px"><div class="wrap">${window.CharterUI ? window.CharterUI.html(C, { consent: false, regHref: '#nature', idp: 'pg-cx' }) : html('all')}
  <div class="chw"><div class="chq" id="chq"></div><p class="small muted" style="text-align:center">اختبار اختياري لفهم الميثاق. لا يؤثّر على التسجيل.</p>
  <div style="text-align:center;margin-top:10px"><a class="btn o" href="#nature">${ic('leaf')} العودة إلى الخرجات والتسجيل</a></div></div></div></section>`;
after.charter = () => { css(); if (window.CharterUI) { window.CharterUI.css(); window.CharterUI.bind($('#main') || document.body, { C, play: n => T.sfx && T.sfx(n), store: T.store }); } const b = $('#chq'); if (b) quiz(b); };
})();
