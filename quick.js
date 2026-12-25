/* Three permanent entry points, visible everywhere (Dec 2026):
   «احجز جلسة فردية» (#services) · «احجز جلسة جماعية» (#groups) · «خرجات PSY SORTIE» (#nature).
   - desktop: a slim bar under the header on every page
   - phone: the «احجز» tab of the bottom bar opens a sheet with the three choices; the ☰ menu starts with them
   - home: a dedicated block right after the hero. */
(function () {
const T = window.TW; if (!T) return;
const { $, ic, after } = T;
const Q = [['session', 'احجز جلسة فردية', 'أونلاين، TCC وEMDR', 'chat', '#E58A00'], ['groups', 'احجز جلسة جماعية', 'مجموعات صغيرة مؤطّرة', 'layers', '#1B5E91'], ['nature', 'خرجات PSY SORTIE', 'Nature & Psychology في الطبيعة', 'leaf', '#3E7A2A']];
T.QUICK = Q;
const CSS = `<style id="qk-css">
.qkbar{background:#fff;border-bottom:1px solid var(--line,#E3E8F1)}.qkbar .wrap{display:flex;gap:8px;justify-content:center;padding-block:6px}
.qkbar a{display:inline-flex;align-items:center;gap:7px;text-decoration:none;border-radius:99px;padding:6px 14px;font:700 14px var(--disp);color:var(--c);border:1.5px solid color-mix(in srgb,var(--c) 35%,#fff);background:color-mix(in srgb,var(--c) 7%,#fff)}
.qkbar a svg{width:17px;height:17px}.qkbar a:hover,.qkbar a.on{background:var(--c);color:#fff}
@media(max-width:860px){.qkbar{display:none}}
.qkhome{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.qkhome>.qkc{display:flex;flex-direction:column;border-radius:20px;overflow:hidden;text-decoration:none;color:inherit;background:#fff;border:1.5px solid color-mix(in srgb,var(--c) 28%,#fff);box-shadow:0 8px 22px rgba(31,47,92,.07);transition:transform .2s,box-shadow .2s}
.qkhome>a.qkc:hover{transform:translateY(-3px);box-shadow:0 14px 28px color-mix(in srgb,var(--c) 22%,transparent)}
.qkhome .qkim{height:130px;display:grid;place-items:center;background:linear-gradient(150deg,color-mix(in srgb,var(--c) 22%,#fff),color-mix(in srgb,var(--c) 6%,#fff));color:var(--c);overflow:hidden;position:relative;flex:none}.qkhome .qkim svg{width:44px;height:44px}
.qkhome .qkim img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover;display:block}
.qkhome .bd{padding:12px 14px;display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}.qkhome .bd>b{font:800 17px var(--disp);color:var(--c)}.qkhome small{color:#5A6275;line-height:1.6}
.qkhome .qkwhere{display:inline-flex;align-items:center;gap:5px;font-weight:700;color:color-mix(in srgb,var(--c) 80%,#1F2F5C)}.qkhome .qkwhere svg{width:15px;height:15px;flex:none}
.qkhome .go{margin-top:auto;align-self:flex-start;background:var(--c);color:#fff;border:0;border-radius:99px;padding:6px 15px;font:700 13.5px var(--disp);cursor:pointer;min-height:36px;display:inline-flex;align-items:center;gap:6px;text-decoration:none}
.qkhome .bd>.go{margin-top:8px}.qkhome .go svg{width:15px;height:15px}
.qkhome .qkst{margin-top:8px;align-self:flex-start;border:1.5px dashed color-mix(in srgb,var(--c) 45%,#fff);color:var(--c);border-radius:99px;padding:5px 12px;font:700 13px var(--disp)}
.qkhome .qkch{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}.qkhome .qkch[hidden]{display:none}
.qkhome .qkch a{display:flex;align-items:center;justify-content:center;gap:5px;min-height:42px;border-radius:12px;padding:6px 8px;text-align:center;text-decoration:none;font:800 14px var(--disp);color:var(--c);background:color-mix(in srgb,var(--c) 8%,#fff);border:1.5px solid color-mix(in srgb,var(--c) 35%,#fff)}
.qkhome .qkch a:hover,.qkhome .qkch a:focus-visible{background:var(--c);color:#fff}.qkhome .qkch a.off{flex-direction:column;gap:0;opacity:.8;border-style:dashed}.qkhome .qkch a.off em{font:600 11px var(--body,inherit);font-style:normal}.qkhome .qkch svg{width:16px;height:16px;flex:none}@media(max-width:420px){.qkhome .qkch svg{display:none}.qkhome .qkch a{font-size:13.5px}}
@media(max-width:1100px){.qkhome{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){.qkhome{grid-template-columns:1fr}.qkhome>.qkc{flex-direction:row}.qkhome .qkim{width:120px;min-width:120px;height:auto;min-height:118px}}
.qksheet{position:fixed;inset:0;z-index:95;background:rgba(20,28,50,.45);display:flex;align-items:flex-end}
.qksheet .in{width:100%;background:#fff;border-radius:22px 22px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom));display:grid;gap:8px;animation:qkup .25s ease}
@keyframes qkup{from{transform:translateY(100%)}to{transform:none}}
.qksheet .in h3{margin:0 0 4px;text-align:center}.qksheet a{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit;border:1.5px solid color-mix(in srgb,var(--c) 30%,#fff);border-radius:16px;padding:12px;background:color-mix(in srgb,var(--c) 6%,#fff)}
.qksheet a svg{width:26px;height:26px;color:var(--c)}.qksheet a b{display:block;color:var(--c);font:800 16px var(--disp)}.qksheet a small{color:#5A6275}
html[data-theme=dark] .qkbar,html[data-theme=dark] .qkhome>.qkc,html[data-theme=dark] .qksheet .in{background:#141a30;color:#fff}
</style>`;
const cur = () => (location.hash || '#home').slice(1) || 'home';
const bar = () => { if ($('.qkbar')) return; const h = $('header.top'); if (!h) return;
  h.insertAdjacentHTML('beforeend', `<nav class="qkbar" aria-label="الحجز السريع"><div class="wrap">${Q.map(([r, l, , i, c]) => `<a href="#${r}" data-qk="${r}" style="--c:${c}">${ic(i)}${l}</a>`).join('')}</div></nav>`); mark(); };
const mark = () => document.querySelectorAll('.qkbar a').forEach(a => a.classList.toggle('on', a.dataset.qk === cur()));
const sheet = () => { const d = document.createElement('div'); d.className = 'qksheet'; d.innerHTML = `<div class="in" role="dialog" aria-label="احجز"><h3>ماذا تريد أن تحجز؟</h3>${Q.map(([r, l, s, i, c]) => `<a href="#${r}" style="--c:${c}">${ic(i)}<span><b>${l}</b><small>${s}</small></span></a>`).join('')}</div>`;
  d.onclick = e => { if (e.target === d || e.target.closest('a')) d.remove(); }; document.body.appendChild(d); };
T.openBookSheet = sheet;
document.addEventListener('click', e => { const b = e.target.closest('.sbar a[data-sr="services"]'); if (!b) return; e.preventDefault(); e.stopPropagation(); sheet(); }, true);
window.addEventListener('hashchange', () => { mark(); const s = $('.qksheet'); if (s) s.remove(); });

/* home: dedicated block right after the hero (Dec 2026: four cards — individual · group (inside / outside the clinic) · BAC/BEM · PSY SORTIE) */
const IMG = { ind: ['assets/cards/individual-session-480.webp', 'assets/cards/individual-session-800.webp', 'الأخصائي النفسي تابتي وليد يستمع لمسترشد خلال جلسة نفسية فردية', '76% 28%'],
  group: ['assets/cards/group-outdoor-480.webp', 'assets/cards/group-outdoor-800.webp', 'وليد تابتي مع مشاركين في جلسة جماعية في الهواء الطلق تطلّ على مدينة وهران', '74% 32%'],
  exam: ['assets/cards/exam-students-480.webp', 'assets/cards/exam-students-800.webp', 'تلاميذ وطلبة جزائريون من المتوسط والثانوي يراجعون معاً حول طاولة', '50% 34%'] };
const pic = k => { const m = IMG[k]; return `<img src="${m[0]}" srcset="${m[0]} 480w, ${m[1]} 800w" sizes="(max-width:700px) 120px, (max-width:1100px) 50vw, 25vw" alt="${m[2]}" loading="lazy" decoding="async" style="object-position:${m[3]}">`; };
const homeCards = () => {
  const [rs, ls, ss, is, cs] = Q[0], [rg, lg, , ig, cg] = Q[1], [rn, ln, sn, inn, cn] = Q[2];
  const P = window.TW_PROGRAMS || {}, ex = P.exam || {};
  const nimg = (window.TW_NATURE && window.TW_NATURE.photos && window.TW_NATURE.photos.hero) || '';
  const exOn = ex.status === 'published' && ex.url;
  const IP = ((P.individual || {}).inPerson) || {}, ipOff = IP.available === false;
  return `<div class="qkc qkgrp qkind" style="--c:${cs}"><div class="qkim">${pic('ind')}</div><div class="bd"><b>${ls}</b><small>أونلاين متاحة الآن${ipOff ? ' · الحضورية بعد العطلة' : ' أو حضورياً بالعيادة'}</small>
    <button class="go" type="button" aria-expanded="false" aria-controls="qkich">احجز الآن</button>
    <div class="qkch" id="qkich" role="group" aria-label="اختر نوع الجلسة الفردية" hidden><a href="#session-online">${ic('globe')}أونلاين</a><a href="#session-clinic"${ipOff ? ' class="off"' : ''}>${ic('pin')}حضوري${ipOff ? '<em>غير متاح حالياً</em>' : ''}</a></div></div></div>
  <div class="qkc qkgrp" style="--c:${cg}"><div class="qkim">${pic('group')}</div><div class="bd"><b>${lg}</b><small>مجموعات صغيرة مؤطّرة، بأماكن محدودة</small><small class="qkwhere">${ic('pin')}داخل العيادة أو خارج العيادة</small>
    <button class="go" type="button" aria-expanded="false" aria-controls="qkgch">احجز الآن</button>
    <div class="qkch" id="qkgch" role="group" aria-label="اختر مكان الجلسة الجماعية" hidden><a href="#clinic-groups">${ic('layers')}داخل العيادة</a><a href="#${rn}">${ic(inn)}خارج العيادة</a></div></div></div>
  <${exOn ? `a class="qkc" href="${T.esc(ex.url)}"` : 'div class="qkc"'} style="--c:#6D2077"><div class="qkim">${pic('exam')}</div><div class="bd"><b>${T.esc(ex.title || 'برنامج التحضير النفسي للباك والبيام')}</b><small>${T.esc(ex.line || 'للتحضير النفسي لامتحانَي البكالوريا وشهادة التعليم المتوسط')}</small>${exOn ? '<span class="go">اكتشف البرنامج</span>' : `<span class="qkst" role="status">${T.esc(ex.draftLabel || 'البرنامج قيد الإعداد — يُعلن قريباً')}</span>`}</div></${exOn ? 'a' : 'div'}>
  <a class="qkc" href="#${rn}" style="--c:${cn}"><div class="qkim">${nimg ? `<img src="${nimg}" alt="خرجات PSY SORTIE في الطبيعة" loading="lazy">` : ic(inn)}</div><div class="bd"><b>${ln}</b><small>${sn}</small><span class="go">اكتشف الخرجات</span></div></a>`;
};
T.homeCards = homeCards;
/* «احجز الآن» on the group card shows the two choices; «خارج العيادة» is a plain link to the PSY SORTIE landing page (one tap, no extra screen) */
document.addEventListener('click', e => { const b = e.target.closest('.qkgrp .go'); if (!b) return; const ch = b.nextElementSibling, open = ch.hidden; ch.hidden = !open; b.setAttribute('aria-expanded', String(open)); if (open) { const f = ch.querySelector('a'); f && f.focus({ preventScroll: true }); } });
const pa = after.home;
after.home = () => { if (pa) pa(); if ($('.qkhome')) return;
  const tiles = $('#main .htg'), hero = tiles ? tiles.closest('section') : $('#main section');
  const html = `<section class="band" style="padding:14px 0 6px"><div class="wrap"><div class="qkhome">${homeCards()}</div></div></section>`;
  if (hero) hero.insertAdjacentHTML('afterend', html); else ($('#main') || document.body).insertAdjacentHTML('afterbegin', html); };

/* «بطاقتي» with Walid's photo, at the very end of every page, right after the sources block */
const B = (T.S && T.S.brand) || {};
const ME_CSS = `<style id="me-css">.mecard{display:grid;grid-template-columns:220px 1fr;gap:20px;align-items:center;background:linear-gradient(150deg,#F3F6FB,#fff 70%);border:1px solid var(--line,#E3E8F1);border-radius:24px;padding:18px;margin:8px 0 18px}
.mecard img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%;border-radius:18px;display:block}
.mecard h2{margin:2px 0 4px;font-size:24px}.mecard .t{font-weight:700;color:var(--blue,#1B5E91);margin:0 0 8px}.mecard p{margin:0 0 8px}
.mecard .soc{font-weight:700;direction:ltr;display:inline-block}
@media(max-width:640px){.mecard{grid-template-columns:1fr;text-align:center}.mecard img{max-width:230px;margin:0 auto}.mecard .row{justify-content:center}}
html[data-theme=dark] .mecard{background:#141a30;color:#fff}</style>`;
const meCard = () => `<section class="band mesec" style="padding:0"><div class="wrap"><div class="mecard"><img src="${B.photo || 'assets/photos/walid-chair.jpg'}" alt="تابتي وليد" loading="lazy">
  <div><span class="kicker">من يرافقك؟</span><h2>تابتي وليد</h2><p class="t">أخصائي نفسي عيادي ومعالج معرفي سلوكي</p>
  <p>${T.esc(B.experience || '+5 سنوات من الممارسة الإكلينيكية في العلاج المعرفي السلوكي (TCC) وEMDR')}.</p><p class="small muted">${ic('pin')} وهران، الجزائر · جلسات أونلاين</p>
  <div class="row">${Q.map(([r, l, , i, c]) => `<a class="btn sm" href="#${r}" style="background:${c};color:#fff;border-color:${c}">${ic(i)} ${l}</a>`).join('')}</div>
  <p class="small muted" style="margin:10px 0 0">تابعني على Instagram وTikTok وFacebook: <a class="soc" href="${(B.instagram && B.instagram.url) || 'https://www.instagram.com/tabtiwalid.psy/'}" target="_blank" rel="noopener">@tabtiwalid.psy</a> · <a href="${(B.facebook && B.facebook.url) || 'https://www.facebook.com/tabtiwalid.psy'}" target="_blank" rel="noopener" dir="ltr">Facebook</a></p></div></div></div></section>`;
const meMain = $('#main');
const addMe = () => { const m = $('#main'); if (!m) return; const old = m.querySelector('.mesec'); const refs = m.querySelector('.refs');
  if (old && (!refs || old.previousElementSibling === refs.closest('#main > *'))) return;
  if (old) old.remove(); if (!$('#me-css')) document.head.insertAdjacentHTML('beforeend', ME_CSS); m.insertAdjacentHTML('beforeend', meCard()); };
if (meMain) new MutationObserver(() => addMe()).observe(meMain, { childList: true });

const ob = T.boot2; T.boot2 = () => { ob(); if (!$('#qk-css')) document.head.insertAdjacentHTML('beforeend', CSS); bar(); setTimeout(bar, 300); };
})();
