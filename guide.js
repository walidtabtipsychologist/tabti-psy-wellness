/* Page guide «كيف أستعمل هذه الصفحة؟» + anonymous visit counting with consent (Dec 2026).
   VOICE: put Walid's own recordings in assets/voice/<key>.mp3 and add the key to VOICE below, e.g. ['home', 'activities'].
   Only his real voice or his own clone: the play button stays hidden until a recording exists. */
(function () {
const T = window.TW, C = window.TWC; if (!T) return;
const { esc, ic } = T;
const VOICE = [];
const G = {
  home: ['مرحباً بك', ['اختر موضوعك من المربّعات، أو افتح «القائمة» لترى كل الأقسام.', 'لا تعرف من أين تبدأ؟ اضغط «من أين أبدأ؟».', 'للجلسة الفردية، اضغط «احجز جلستك».']],
  activities: ['كيف تستعمل الأنشطة؟', ['اختر نشاطاً واحداً يناسب ما تشعر به اليوم.', 'أنجزه على الشاشة، وخذ وقتك.', 'لتطبعه، افتح حساباً مجانياً ثم اضغط «اطبع النشاط».']],
  exercises: ['كيف تستعمل التمارين؟', ['ابدأ بتمرين واحد فقط.', 'اتبع الخطوات بالترتيب واكتب بصدق ولطف.', 'إجاباتك تبقى على جهازك.']],
  library: ['كيف تستعمل المقاييس؟', ['اختر المقياس حسب العمر والموضوع.', 'أجب عمّا عشته فعلاً في الفترة المذكورة.', 'النتيجة استكشافية وليست تشخيصاً. ناقشها مع مختص.']],
  digital: ['كيف تطلب منتجاً؟', ['ابحث عن الورقة أو الكتيّب.', 'الطباعة وPDF مجانية بحساب مجاني.', 'للنسخة التفاعلية HTML، علّم ما تريد واضغط «اطلب المختار».']],
  services: ['كيف تحجز جلسة؟', ['اختر نوع الجلسة والوقت المناسب.', 'املأ معلوماتك وأرسل الطلب.', 'الموعد مبدئي حتى نؤكّده لك.']],
  account: ['لماذا الحساب؟', ['الحساب مجاني، ويسمح لك بالطباعة وتحميل PDF.', 'نحفظ معلومات حسابك وقائمة أوراقك فقط.', 'يمكنك حذف حسابك في أي وقت.']],
  wounds: ['كيف تستعمل منصة الجروح؟', ['ابدأ بنقاط قوّتك قبل قراءة الجروح.', 'اقرأ الجرح الأقرب إليك بهدوء، ثم جرّب تمريناً واحداً.', 'إن تعبت، توقّف وارجع إلى تمرين التنفّس.']]
};
const CSS = '<style id="gd-css">.gd{background:#FBF6EE;border:1px solid #ECE4D6;border-radius:18px;padding:4px 16px;margin:12px 0 0}.gd summary{display:flex;align-items:center;gap:10px;min-height:48px;cursor:pointer;font:700 16px var(--disp);color:#1F2F5C;list-style:none}.gd summary::-webkit-details-marker{display:none}.gd summary svg{width:22px;height:22px;flex:none}.gd ol{margin:0 0 12px;padding-inline-start:22px;color:#2A3042}.gd .btn{margin-bottom:12px}#ckv{position:fixed;inset-inline:12px;bottom:88px;z-index:80;max-width:560px;margin:auto;background:#fff;border:1px solid var(--line);border-radius:18px;padding:14px 16px;box-shadow:0 12px 32px rgba(31,47,92,.2)}#ckv p{margin:4px 0 10px}</style>';
let au = null;
const key = () => (location.hash || '#home').slice(1) || 'home';
function mount() {
  if (au) { au.pause(); au = null; }
  const k = key(), g = G[k], m = document.getElementById('main'); if (!g || !m || m.querySelector('.gd')) return;
  if (!document.getElementById('gd-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const v = VOICE.includes(k), d = document.createElement('div'); d.className = 'wrap';
  d.innerHTML = `<details class="gd"${v ? ' open' : ''}><summary>${ic('bulb')} ${esc(k === 'home' ? 'كيف أستعمل الموقع؟' : g[0])}</summary><ol>${g[1].map(x => `<li>${esc(x)}</li>`).join('')}</ol>${v ? `<button type="button" class="btn p sm" aria-pressed="false">اسمع الشرح بصوت تابتي وليد</button>` : ''}</details>`;
  const h = m.querySelector('.phead'); if (h) h.after(d); else m.prepend(d);
  const b = d.querySelector('button'); if (b) b.onclick = () => { if (au && !au.paused) { au.pause(); b.setAttribute('aria-pressed', 'false'); b.textContent = 'أكمل الاستماع'; return; }
    au = au || new Audio('assets/voice/' + k + '.mp3'); au.onended = () => { b.textContent = 'اسمع مرة أخرى'; b.setAttribute('aria-pressed', 'false'); }; au.play().then(() => { b.textContent = 'أوقف الصوت'; b.setAttribute('aria-pressed', 'true'); }, () => T.toast('تعذّر تشغيل الصوت')); };
}
/* visits: random number per visit, page name only, never a name or an answer; nothing before consent */
const K = 'consent_visits';
let sid = null; try { sid = sessionStorage.getItem('tw_sid') || (crypto.randomUUID && crypto.randomUUID()); if (sid) sessionStorage.setItem('tw_sid', sid); } catch (e) { }
const track = () => { const k = key(); if (T.store.get(K) !== 'yes' || !sid || C.mode !== 'live' || !T.V[k] && !/^(scale|test)-/.test(k) || /^plan-/.test(k)) return; C.trackView(sid, k).catch(() => { }); };
function ask() { const o = document.getElementById('ckv'); if (o) o.remove(); if (!document.getElementById('gd-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const b = document.createElement('div'); b.id = 'ckv'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'الخصوصية');
  b.innerHTML = '<b>نحترم خصوصيتك</b><p class="small">هل تسمح بحساب الصفحات التي تُزار أكثر؟ العدّ مجهول: لا اسم ولا إجابات. يمكنك تغيير اختيارك من رابط الخصوصية أسفل الموقع.</p><div class="row"><button type="button" class="btn p sm" data-v="yes">أوافق</button><button type="button" class="btn ghost sm" data-v="no">لا، شكراً</button></div>';
  b.onclick = e => { const v = e.target.dataset.v; if (!v) return; T.store.set(K, v); b.remove(); track(); }; document.body.appendChild(b); }
if (C) C.ready.then(() => { if (C.mode !== 'live') return; T.privacy = ask; if (!T.store.get(K)) setTimeout(ask, 4000); else track(); });
const go = () => setTimeout(() => { mount(); track(); }, 60);
window.addEventListener('hashchange', go); const ob = T.start; T.start = () => { ob(); setTimeout(mount, 60); };
})();
