/* Tabti Psy Wellness — Google Analytics 4 with consent first (Consent Mode v2) + Search Console verification.
   Nothing loads until the visitor accepts. No names, e-mails, phone numbers, scale scores or notes are ever sent. */
{
const T = window.TW, S = window.SITE || {}, A = S.analytics || {}, store = T.store, esc = T.esc;
const ID = (A.ga4Id || '').trim(), KEY = 'consent_analytics';
/* Search Console: <meta name="google-site-verification"> */
if (A.searchConsole) { const m = document.createElement('meta'); m.name = 'google-site-verification'; m.content = A.searchConsole; document.head.appendChild(m); }
if (/^G-[A-Z0-9]+$/.test(ID)) {
  window.dataLayer = window.dataLayer || []; const gtag = window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });
  let loaded = false;
  const load = () => { if (loaded) return; loaded = true; const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', ID, { send_page_view: false, anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false }); pv(); };
  const on = () => store.get(KEY) === 'yes';
  const pv = () => { if (!on()) return; const h = (location.hash || '#home').slice(1).split('?')[0];
    if (/^plan-/.test(h) && h !== 'plan-builder') return; /* personal plan links stay private */
    gtag('event', 'page_view', { page_location: location.origin + location.pathname + '#' + h, page_path: '/' + h, page_title: document.title }); };
  const ev = (name, p) => on() && gtag('event', name, p || {});
  const grant = yes => { store.set(KEY, yes ? 'yes' : 'no'); gtag('consent', 'update', { analytics_storage: yes ? 'granted' : 'denied' }); if (yes) load(); hide(); };
  const hide = () => { const b = document.getElementById('ckb'); b && b.remove(); };
  const banner = () => { hide(); const b = document.createElement('div'); b.id = 'ckb'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'الخصوصية');
    b.innerHTML = `<div><b>نحترم خصوصيتك</b><p class="small" style="margin:4px 0 0">نودّ قياس عدد الزيارات والصفحات الأكثر فائدة عبر Google Analytics، بشكل مجهول الهوية. لا نرسل أبداً اسمك أو هاتفك أو نتائج مقاييسك أو ما تكتبه. يمكنك تغيير اختيارك في أيّ وقت من أسفل الصفحة.</p></div>
      <div class="row"><button type="button" class="btn p sm" id="ckyes">أوافق</button><button type="button" class="btn ghost sm" id="ckno">لا، شكراً</button></div>`;
    document.body.appendChild(b); document.getElementById('ckyes').onclick = () => grant(true); document.getElementById('ckno').onclick = () => grant(false); };
  T.privacy = banner;
  window.addEventListener('hashchange', pv);
  document.addEventListener('click', e => { const t = e.target.closest('[data-pk],[data-book],#bkgo,a[href*="wa.me"],a[href*="instagram.com"],a[href*="t.me"],[data-pfadd],[data-cs],#hgo,[data-word],[data-notify]'); if (!t) return;
    if (t.matches('[data-pk],[data-book]')) ev('begin_booking'); else if (t.id === 'bkgo') ev('booking_submit'); else if (t.matches('a')) ev('contact_click', { channel: /wa\.me/.test(t.href) ? 'whatsapp' : /t\.me/.test(t.href) ? 'telegram' : 'instagram' });
    else if (t.dataset.pfadd) ev('portfolio_add', { item_type: t.dataset.pfadd }); else if (t.dataset.cs) ev('open_worksheet', { sheet: t.dataset.cs }); else if (t.id === 'hgo') ev('six_hats_game');
    else if (t.dataset.word) ev('begin_order', { item: t.dataset.word }); else if (t.dataset.notify) ev('notify_request'); });
  const c = store.get(KEY); if (c === 'yes') { gtag('consent', 'update', { analytics_storage: 'granted' }); load(); } else if (!c) setTimeout(banner, 2500);
} else T.privacy = () => T.toast('لا يوجد أيّ تتبّع على هذه المنصة حالياً.');
/* footer link */
document.addEventListener('click', e => { if (e.target.closest('[data-privacy]')) { e.preventDefault(); T.privacy(); } });
}
