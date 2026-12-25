/* «ماذا قال المراجعون عنّا»: REAL Google Maps reviews only, shown as an animated, swipeable carousel on the home and sessions pages.
   Fill REVIEWS with reviews copied from the Google Maps listing (first name or initials as shown there, stars, text, month).
   Never invent or edit a review. Until REVIEWS has entries, only the Google listing link is shown. */
(function () {
const T = window.TW; if (!T) return;
const V = T.V, after = T.after, esc = T.esc;
const MAPS = 'https://maps.app.goo.gl/qWo3YwJHMhvZMR4D6';
const RATING = 4.9;         /* exactly as on Google (screenshot, 13 Dec 2026) */
const COUNT = 18;
/* Copied word for word from Walid's Google Maps screenshots (13 Dec 2026). Names shortened for privacy (Walid's rule): given name kept, the rest = first letter + ***. A text that Google shows cut («plus») ends with «…» where the screenshot ends. */
const REVIEWS = [
  { name: 'Khadidja', stars: 5, when: 'منذ سنة', text: 'دكتور محترم جدًا، متفهم ويسمع بإنصات، ساعدني كثير في فهم نفسي والتغلب على القلق والتعب النفسي. صرت أحس براحة وثقة بعد الجلسات. أنصح به لكل شخص حاب يبدأ رحلة التشافي بصدق 💚🙏' },
  { name: 'Nadir C***', stars: 5, when: 'منذ سنة', text: 'Très professionnel, calme et respectueux. Le cabinet est propre, organisé et apaisant. Je recommande vivement le Dr. Tabti à toute personne en quête de soutien psychologique.' },
  { name: 'Khadidja', stars: 5, when: 'منذ سنة', text: 'من النادر أن تجد مختصًا لا يكتفي بالعلاج، بل يصنع فارقًا حقيقيًا في طريقة رؤيتك للحياة. الدكتور وليد ليس مجرد أخصائي نفسي؛ هو شخص يعرف كيف يضيء لك العتمة بأبسط الكلمات…' },
  { name: 'Fatima Zohra B***', stars: 5, when: 'منذ سنة', text: 'Je partage mon expérience plutôt avec le psy Dr tabti, il est vraiment compétent, gentil et surtout très attentif' },
  { name: 'Amina E***', stars: 5, when: 'منذ سنة', text: 'احسن دكتور تعاملت معاه،محترم يوفر جوا من الامان خلال جلسات ويحسن الاستماع والتوجيه ،ربي يوفقك دكتور' },
  { name: 'Amine H***', stars: 5, when: 'منذ سنة', text: "Meilleurs  psychologue d'Oran rbi yhvedk dr tabti" },
  { name: 'Mikoto S***', stars: 5, when: 'منذ سنة', text: "Parmi les meilleurs psychologue je vous conseil d'y allez" }
];
const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const star = (on, i) => `<svg class="rv-st${on ? ' on' : ''}" style="--i:${i}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>`;
const stars = n => `<span class="rv-stars" role="img" aria-label="${n} من 5">${[1, 2, 3, 4, 5].map(i => star(i <= n, i)).join('')}</span>`;
const COLORS = ['#2B4C9B', '#8A4FA8', '#4F9A3A', '#DD8A2E', '#2E8C8A'];
const CSS = `<style id="rv-css">
.rvw{position:relative;border-radius:24px;padding:20px 16px;background:linear-gradient(135deg,#F3F7FF,#FBF4FF);overflow:hidden}
html[data-theme=dark] .rvw{background:linear-gradient(135deg,#1b2140,#241b38)}
.rv-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;text-align:center;margin-bottom:14px}.rv-head h2{margin:0}
.rv-g{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(0,0,0,.1);animation:rvSpin 6s ease-in-out infinite}.rv-g svg{width:24px}
.rv-score{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:99px;padding:6px 14px;font-weight:900;color:#1F2F5C;box-shadow:0 4px 12px rgba(0,0,0,.06)}
.rv-track{position:relative;display:grid}
.rv-card{grid-area:1/1;position:relative;width:100%;box-sizing:border-box;margin:0 auto;max-width:560px;background:#fff;border-radius:20px;padding:18px;box-shadow:0 12px 30px rgba(31,47,92,.12);opacity:0;transform:translateX(40px) scale(.96);transition:opacity .6s,transform .6s cubic-bezier(.3,1.2,.5,1);pointer-events:none}
html[data-theme=dark] .rv-card{background:#1d2340;color:#fff}
.rv-card.on{opacity:1;transform:none;pointer-events:auto}.rv-card.out{opacity:0;transform:translateX(-40px) scale(.96)}
.rv-top{display:flex;align-items:center;gap:10px;margin-bottom:8px}.rv-av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:900;font-size:18px;flex:none;animation:rvPop .6s both}
.rv-top b{display:block;color:#1F2F5C}html[data-theme=dark] .rv-top b{color:#fff}.rv-top small{color:#6b7488}
.rv-q{position:absolute;top:10px;inset-inline-end:16px;font:900 60px/1 Georgia,serif;color:#E2EAFB;pointer-events:none}
.rv-card p{margin:6px 0 0;line-height:1.8;font-size:15px;text-align:start}
.rv-st{width:18px;height:18px;fill:#E3E6EE}.rv-card.on .rv-st.on{animation:rvStar .4s both;animation-delay:calc(var(--i) * 110ms + .2s)}.rv-st.on{fill:#FBBC04}
.rv-nav{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:12px}.rv-nav button{width:44px;height:44px;border-radius:50%;border:1.5px solid #DDE3EE;background:#fff;cursor:pointer;font-size:18px;color:#1F2F5C}
.rv-dots{display:flex;gap:6px}.rv-dots i{width:8px;height:8px;border-radius:99px;background:#C9D3E2;transition:width .3s,background .3s}.rv-dots i.on{width:22px;background:#3C6FE0}
.rv-cta{display:flex;justify-content:center;margin-top:14px}
.rv-empty{text-align:center;max-width:520px;margin:0 auto}.rv-empty p{color:var(--mut)}
@keyframes rvSpin{0%,80%,100%{transform:rotate(0)}90%{transform:rotate(-12deg)}}@keyframes rvPop{from{transform:scale(.3);opacity:0}}@keyframes rvStar{0%{transform:scale(0) rotate(-40deg)}70%{transform:scale(1.3)}100%{transform:none}}
.rvhero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:center}
@media(max-width:700px){.rvhero{grid-template-columns:1fr}}
.rvhero h2{font-size:clamp(24px,4vw,34px);line-height:1.3;margin:6px 0 8px;color:#1F2F5C}html[data-theme=dark] .rvhero h2{color:#fff}
.rvhero .kick{display:inline-flex;gap:8px;align-items:center;font:800 14px var(--disp);color:#1A73E8;background:#fff;border-radius:99px;padding:5px 12px 5px 6px;box-shadow:0 4px 12px rgba(26,115,232,.12)}.rvhero .kick svg{width:22px;height:22px}
.rvhero p{color:#4A5367;margin:0 0 14px;line-height:1.8}html[data-theme=dark] .rvhero p{color:#c9d0e4}
.rvhero .acts{display:flex;gap:10px;flex-wrap:wrap}
.rvstage{position:relative;height:270px;border-radius:22px;background:radial-gradient(circle at 50% 60%,#fff 0,#EEF3FF 55%,#F6EEFB 100%);overflow:hidden}
html[data-theme=dark] .rvstage{background:radial-gradient(circle at 50% 60%,#26305a 0,#1b2140 60%,#241b38 100%)}
.rvstage .ring{position:absolute;left:50%;top:58%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:2px solid rgba(26,115,232,.35);animation:rvRing 2.8s ease-out infinite}.rvstage .ring.b{animation-delay:1.4s}
.rvstage .pin{position:absolute;left:50%;top:58%;width:74px;margin:-92px 0 0 -37px;animation:rvBounce 2.8s cubic-bezier(.3,1.6,.5,1) infinite;filter:drop-shadow(0 10px 12px rgba(31,47,92,.25))}
.rvstage .shadow{position:absolute;left:50%;top:58%;width:54px;height:12px;margin:18px 0 0 -27px;border-radius:50%;background:rgba(31,47,92,.18);animation:rvShadow 2.8s cubic-bezier(.3,1.6,.5,1) infinite}
.rvstage .row5{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;gap:8px}
.rvstage .row5 svg{width:34px;height:34px;fill:#FBBC04;opacity:0;animation:rvStarLoop 5.6s infinite;animation-delay:calc(var(--i) * .18s)}
.rvstage .bub{position:absolute;bottom:60px;width:58px;height:42px;border-radius:16px 16px 16px 4px;background:#fff;box-shadow:0 8px 18px rgba(31,47,92,.14);display:flex;align-items:center;justify-content:center;gap:4px;opacity:0;animation:rvFloat 6s ease-in infinite}
html[data-theme=dark] .rvstage .bub{background:#2c3560}
.rvstage .bub i{width:7px;height:7px;border-radius:50%;background:var(--c);animation:rvDot 1s ease-in-out infinite}.rvstage .bub i:nth-child(2){animation-delay:.15s}.rvstage .bub i:nth-child(3){animation-delay:.3s}
.rvstage .bub svg{width:22px;height:22px;fill:var(--c)}
@keyframes rvRing{from{transform:scale(.5);opacity:.9}to{transform:scale(2.4);opacity:0}}
@keyframes rvBounce{0%,100%{transform:translateY(0)}20%{transform:translateY(-26px)}40%{transform:translateY(0)}55%{transform:translateY(-8px)}70%{transform:translateY(0)}}
@keyframes rvShadow{0%,100%,40%,70%{transform:scale(1);opacity:1}20%{transform:scale(.6);opacity:.5}55%{transform:scale(.85)}}
@keyframes rvStarLoop{0%,6%{opacity:0;transform:scale(0) rotate(-60deg)}14%{opacity:1;transform:scale(1.35) rotate(8deg)}20%,80%{opacity:1;transform:none}92%,100%{opacity:0;transform:translateY(-10px) scale(.7)}}
@keyframes rvFloat{0%{opacity:0;transform:translateY(30px) scale(.6)}12%{opacity:1;transform:translateY(0) scale(1)}70%{opacity:1}100%{opacity:0;transform:translateY(-150px) scale(.9)}}
@keyframes rvDot{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@media(prefers-reduced-motion:reduce){.rvstage *{animation:none!important;opacity:1!important}}
@media(prefers-reduced-motion:reduce){.rv-card,.rv-st,.rv-av,.rv-g{animation:none!important;transition:none!important}}
</style>`;
const block = () => {
  const head = `<div class="rv-head"><span class="rv-g">${G}</span><h2>ماذا قال المراجعون عنّا</h2>${RATING ? `<span class="rv-score">${RATING.toFixed(1)} ${stars(Math.round(RATING))}${COUNT ? `<small>(${COUNT} تقييماً على Google)</small>` : ''}</span>` : ''}</div>`;
  const cta = `<div class="rv-cta"><a class="btn ghost" href="${MAPS}" target="_blank" rel="noopener">${G.replace('<svg', '<svg width="18" height="18"')} اقرأ كل التقييمات على Google Maps</a></div>`;
  const hero = () => {
    const pin = '<svg class="pin" viewBox="0 0 48 64" aria-hidden="true"><path fill="#EA4335" d="M24 0C10.7 0 0 10.6 0 23.7 0 41.5 24 64 24 64s24-22.5 24-40.3C48 10.6 37.3 0 24 0z"/><circle cx="24" cy="23" r="9.5" fill="#fff"/><path fill="#FBBC04" d="M24 15.5l2.3 5 5.4.6-4 3.7 1.1 5.3-4.8-2.7-4.8 2.7 1.1-5.3-4-3.7 5.4-.6z"/></svg>';
    const st5 = [1, 2, 3, 4, 5].map(i => `<svg style="--i:${i}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>`).join('');
    const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
    const bubs = [['8%', '#1A73E8', 0, 0], ['72%', '#34A853', 1.5, 1], ['22%', '#8A4FA8', 3, 0], ['60%', '#EA4335', 4.5, 1]].map(([l, c, d, h]) => `<span class="bub" style="left:${l};--c:${c};animation-delay:${d}s">${h ? heart : '<i></i><i></i><i></i>'}</span>`).join('');
    return `<div class="rvw rvhero">
      <div><span class="kick"><span class="rv-g" style="width:30px;height:30px;box-shadow:none">${G}</span> تقييمات حقيقية على Google Maps</span>
        <h2>تجارب حقيقية، بكلمات أصحابها</h2><p>اقرأ ما كتبه المراجعون عن مرافقتهم مع الأخصائي النفسي تابتي وليد، أو شارك تجربتك أنت أيضاً.</p>
        <div class="acts"><a class="btn o" href="${MAPS}" target="_blank" rel="noopener">${G.replace('<svg', '<svg width="18" height="18"')} اقرأ التقييمات</a><a class="btn ghost" href="${MAPS}" target="_blank" rel="noopener">${star(true, 0).replace('rv-st on', 'rv-st on" width="18" height="18')} اكتب تقييمك</a></div></div>
      <div class="rvstage" role="img" aria-label="خريطة Google مع نجوم تقييم وفقاعات تعليقات متحركة"><span class="ring"></span><span class="ring b"></span><span class="shadow"></span>${pin}${bubs}<div class="row5">${st5}</div></div>
    </div>`;
  };
  if (!REVIEWS.length) return CSS + `<section class="band"><div class="wrap">${hero()}</div></section>`;
  return CSS + `<section class="band"><div class="wrap">${hero()}<div class="rvw" id="rvbox" style="margin-top:14px" aria-roledescription="carousel">${head}
    <div class="rv-track" id="rvtrack">${REVIEWS.map((r, i) => `<article class="rv-card${i ? '' : ' on'}" aria-hidden="${i ? 'true' : 'false'}"><span class="rv-q" aria-hidden="true">”</span><div class="rv-top"><span class="rv-av" style="background:${COLORS[i % COLORS.length]}">${esc((r.name || '؟').trim().charAt(0))}</span><div><b>${esc(r.name)}</b><small>${esc(r.when || '')} · Google</small></div></div>${stars(r.stars || 5)}<p dir="auto">${esc(r.text)}</p></article>`).join('')}</div>
    ${REVIEWS.length > 1 ? `<div class="rv-nav"><button type="button" data-rv="-1" aria-label="السابق">›</button><span class="rv-dots">${REVIEWS.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span><button type="button" data-rv="1" aria-label="التالي">‹</button></div>` : ''}${cta}</div></div></section>`;
};
function wire() {
  const box = document.getElementById('rvbox'); if (!box || box.dataset.w) return; box.dataset.w = 1;
  const cards = [...box.querySelectorAll('.rv-card')], dots = [...box.querySelectorAll('.rv-dots i')]; let k = 0, t;
  const go = n => { const old = cards.at(k); k = (n + cards.length) % cards.length; old.classList.remove('on'); old.classList.add('out'); old.setAttribute('aria-hidden', 'true'); setTimeout(() => old.classList.remove('out'), 600);
    const c = cards.at(k); c.classList.add('on'); c.setAttribute('aria-hidden', 'false'); dots.forEach((d, i) => d.classList.toggle('on', i === k)); };
  const play = () => { clearInterval(t); if (cards.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) t = setInterval(() => { if (!document.body.contains(box)) return clearInterval(t); go(k + 1); }, 6500); };
  box.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { go(k + +b.dataset.rv); play(); });
  let x0 = null; box.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); box.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(k + (dx < 0 ? -1 : 1)); play(); } x0 = null; });
  box.addEventListener('mouseenter', () => clearInterval(t)); box.addEventListener('mouseleave', play); play();
}
['home', 'services'].forEach(r => { const o = V[r]; if (!o) return; V[r] = (...a) => { const h = o(...a), i = h.indexOf('</section>', h.indexOf('</section>') + 10); return i < 0 ? h + block() : h.slice(0, i + 10) + block() + h.slice(i + 10); };
  const oa = after[r]; after[r] = (...a) => { oa && oa(...a); wire(); }; });
T.reviewsBlock = block;
})();
