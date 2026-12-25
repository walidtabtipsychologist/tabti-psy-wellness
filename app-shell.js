/* App-like polish on top of simple.js (which owns the phone header, menu drawer and bottom bar): no horizontal overflow,
   the same social handle everywhere (Facebook · TikTok · Instagram: footer + menu drawer), and an account gate:
   filling forms and using assessment tools needs a free account (T.requireUser / cloud account). */
(function () {
const T = window.TW; if (!T) return;
const W = window.WALID || {}, SO = W.socials || {}, HANDLE = W.handle || '@tabtiwalid.psy';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const SOC = [['facebook', 'Facebook', '#1877F2', '<path fill="#fff" d="M26.5 40V26.8h4.4l.7-5.1h-5.1v-3.3c0-1.5.4-2.5 2.5-2.5h2.7v-4.6c-.5-.1-2.1-.2-3.9-.2-3.9 0-6.6 2.4-6.6 6.8v3.8h-4.4v5.1h4.4V40z"/>'],
  ['tiktok', 'TikTok', '#111', '<path fill="#25F4EE" d="M29 9h-5v20a4 4 0 1 1-4-4v-5a9 9 0 1 0 9 9V19a11 11 0 0 0 6 2v-5a6 6 0 0 1-6-6z" transform="translate(-1 -1)"/><path fill="#FE2C55" d="M29 9h-5v20a4 4 0 1 1-4-4v-5a9 9 0 1 0 9 9V19a11 11 0 0 0 6 2v-5a6 6 0 0 1-6-6z" transform="translate(1 1)"/><path fill="#fff" d="M29 9h-5v20a4 4 0 1 1-4-4v-5a9 9 0 1 0 9 9V19a11 11 0 0 0 6 2v-5a6 6 0 0 1-6-6z"/>'],
  ['instagram', 'Instagram', 'radial-gradient(circle at 30% 107%,#fdf497 0,#fd5949 45%,#d6249f 60%,#285AEB 90%)', '<rect x="12" y="12" width="24" height="24" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="24" r="5.5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="31" cy="17" r="1.8" fill="#fff"/>']];
const TGU = W.telegram;
const socRow = () => `<div class="as-soc">${TGU ? `<a href="${T.esc(TGU)}" target="_blank" rel="noopener" aria-label="Telegram" style="--bg:#29A9EB"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M12 23l22-9c1-.4 2 .4 1.7 1.6l-3.7 17.6c-.3 1.2-1.6 1.6-2.5.9l-6-4.5-3 2.9c-.4.4-1 .2-1.1-.4l-.6-5.6 11-10-13.6 8.3-5.2-1.7c-1.1-.4-1.1-1.8 0-2.1z"/></svg></a>` : ''}${SOC.filter(s => SO[s[0]]).map(s => `<a href="${T.esc(SO[s[0]])}" target="_blank" rel="noopener" aria-label="${s[1]} ${HANDLE}" style="--bg:${s[2]}"><svg viewBox="0 0 48 48" aria-hidden="true">${s[3]}</svg></a>`).join('')}<span dir="ltr">${HANDLE}</span></div>`;
T.socRow = socRow;

const CSS = `<style id="as-css">
html,body{max-width:100%;overflow-x:clip}
#main img,#main svg,#main video,#main canvas,#main iframe{max-width:100%}#main table{max-width:100%}
#main h1,#main h2,#main h3,#main p,#main li,#main td,#main th{overflow-wrap:anywhere}
.as-soc{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.as-soc a{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--bg);box-shadow:0 4px 10px rgba(0,0,0,.12);transition:transform .2s}.as-soc a:hover{transform:translateY(-2px)}.as-soc svg{width:78%;height:78%}.as-soc span{font-weight:800;color:#1F2F5C;font-size:14px}
html[data-theme=dark] .as-soc span{color:#fff}
/* menu drawer «الإعدادات» (Dec 2026): TikTok · Facebook · Telegram · Instagram on ONE row of equal buttons, handle below; lock + «ابدأ هنا» side by side underneath */
.sset .as-soc{grid-column:1/-1;order:5;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:4px!important;width:100%}
.sset .as-soc a{width:100%;max-width:64px;height:auto;aspect-ratio:1/1;justify-self:center;border-radius:16px}
.sset .as-soc svg{width:72%;height:72%}
.sset .as-soc span{grid-column:1/-1;text-align:start;margin-top:2px}
.sset .mebtn{order:6;grid-column:auto}.sset .istart{order:7;grid-column:auto}
.sset .mebtn,.sset .istart{min-height:48px!important;height:48px;align-self:stretch;align-items:center;border-radius:999px!important;padding:0 12px!important;box-sizing:border-box}@media(max-width:860px){#tgfab{display:none!important}}.sp .as-soc{width:100%;margin-top:6px}
</style>`;
function shell() {
  if (!$('#as-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const ft = $('#foot .ft-sign'); if (ft && !ft.querySelector('.as-soc')) ft.insertAdjacentHTML('beforeend', socRow());
  const sp = $('#sdr .sp'); if (sp && !sp.querySelector('.as-soc')) { const box = sp.querySelector('#sset') || sp; box.insertAdjacentHTML('beforeend', socRow()); }
}
const boot = () => { shell(); setTimeout(shell, 400); new MutationObserver(() => { if ($('#sdr .sp') && !$('#sdr .as-soc')) shell(); }).observe(document.body, { childList: true }); };
window.addEventListener('hashchange', () => setTimeout(shell, 60));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

/* ---- account gate for interactive tools ---- */
const FREE_ROUTES = /^(account|me|consent|services|booking|navigator|offers|shelf|booklets|workbooks|collab|events|home|scale-phq-9|test-phq-9)$/;
const logged = () => !!(T.store && T.store.get('user')) || !!(T.cloudMe && T.cloudMe());
const route = () => (location.hash || '#home').slice(1) || 'home';
const exempt = el => !el.closest('#main') || el.closest('[data-nogate],#rf,.modal,dialog,header,footer') || el.type === 'search' || el.id === 'fq' || el.type === 'hidden' ||
  /ابحث|بحث/.test(el.getAttribute('placeholder') || '') || FREE_ROUTES.test(route()) || /^(bk-|wb-)/.test(route());
let asking = false;
function gate(e) {
  const el = e.target.closest && e.target.closest('input,textarea,select,label'); if (!el) return;
  const f = el.tagName === 'LABEL' ? (el.control || el.querySelector('input,select,textarea') || el) : el;
  if (exempt(f) || logged()) return;
  e.preventDefault(); e.stopPropagation(); if (f.blur) f.blur();
  if (asking || !T.requireUser) return; asking = true; setTimeout(() => asking = false, 800);
  T.requireUser(() => T.toast && T.toast('تمّ إنشاء حسابك، يمكنك المتابعة الآن.'), 'لاستعمال النماذج وأدوات التقييم التفاعلية وحفظ إجاباتك، أنشئ حسابك المجاني أولاً. يستغرق ذلك أقل من دقيقة.');
}
document.addEventListener('pointerdown', gate, true);
document.addEventListener('focusin', gate, true);
document.addEventListener('keydown', e => { if (e.key !== 'Tab' && e.key !== 'Escape') gate(e); }, true);

/* ---- «مساحتي / Mon espace» or «تسجيل الدخول / Se connecter» in the header ---- */
const meCSS = `<style id="as-me-css">.as-me{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:12px;border:1.5px solid #DDE3EE;background:#fff;color:#1F2F5C;font:800 14px var(--disp);text-decoration:none;white-space:nowrap}
.as-me svg{width:18px;height:18px}html[data-theme=dark] .as-me{background:#1d2340;color:#fff;border-color:#2c3560}
@media(max-width:860px){.as-me{padding:0;width:44px;min-width:44px;justify-content:center;flex:none}.as-me span{display:none}.hbar .smenu{padding:0;width:44px;min-width:44px;justify-content:center;flex:none}.hbar .smenu span{display:none}.hbar #brand{flex:1 1 auto;min-width:0;overflow:hidden}.hbar #brand img{width:34px;height:auto}.hbar #brand small{font-size:11px}.hbar .brand b,.hbar #brand b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
/* touch targets: header and small buttons at least 44px */
.hbar .qbtn,.hbar .smenu,.hbar .sbtn,.hbar .mebtn,.btn.sm{min-height:44px}.hbar .qbtn,.hbar .sbtn{min-width:44px}
.opt{min-height:44px}</style>`;
const meLink = () => { const bar = $('.hbar'); if (!bar) return; if (!$('#as-me-css')) document.head.insertAdjacentHTML('beforeend', meCSS);
  const signed = !!(T.store && (T.store.get('user') || T.store.get('profile'))) || !!(T.cloudMe && T.cloudMe());
  let a = $('.as-me'); if (!a) { a = document.createElement('a'); a.className = 'as-me'; const q = bar.querySelector('.qbtn'); q ? bar.insertBefore(a, q) : bar.appendChild(a); }
  a.href = '#me'; const lbl = signed ? 'مساحتي' : 'تسجيل الدخول';
  a.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg><span>${lbl}</span>`; a.setAttribute('aria-label', lbl); };
window.addEventListener('hashchange', () => setTimeout(meLink, 80));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(meLink, 300)); else setTimeout(meLink, 300);
/* route alias: #booking → the sessions page, where the appointment request starts */
if (!T.V.booking && T.V.services) { T.V.booking = (...a) => T.V.services(...a); T.after.booking = (...a) => T.after.services && T.after.services(...a); }
})();
