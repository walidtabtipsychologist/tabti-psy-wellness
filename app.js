/* Tabti Psy Wellness — application (renders everything from window.SITE) */
{
const S = window.SITE, B = S.brand;
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* The phone/WhatsApp number is used ONLY inside the therapy-session booking flow (services page, after a request). */
const wa = msg => B.whatsapp + '?text=' + encodeURIComponent(msg);
const IG_DM = 'https://ig.me/m/' + B.instagram.handle.replace('@', '').toLowerCase();
const COLORS = ['blue', 'orange', 'green', 'purple'];
const HEX = { blue: '#1B5E91', orange: '#F39200', green: '#5B9E38', purple: '#6D2077', navy: '#173B5C', sage: '#6F8F72' };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('tw_' + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('tw_' + k, JSON.stringify(v)); } catch (e) { } }
};
function hook(kind, data) {
  const url = S.webhooks && (S.webhooks[kind] || S.webhooks.all);
  if (!url) return;
  /* Sécurité : les résultats d'échelles et les exercices (données de santé) ne partent JAMAIS vers un webhook tiers. */
  if (['results', 'exercises', 'feedback'].includes(kind)) return;
  const prof = store.get('profile') || store.get('user') || {};
  const payload = Object.assign({ schema: 'tw.v1', source: 'tabti-wellness', kind, at: new Date().toISOString(), page: location.hash, user: { name: prof.name || [prof.first, prof.last].filter(Boolean).join(' ') || '', email: prof.email || '' } }, data);
  try { fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) }).catch(() => { }); } catch (e) { }
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast('تم النسخ ✓'); }
  catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { } a.remove(); toast(ok ? 'تم النسخ ✓' : 'انسخ الرقم يدوياً'); }
}

/* ---------- icons (geometric line set) ---------- */
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10"/>',
  leaf: '<path d="M5 19c8 0 14-6 14-15C10 4 5 9 5 15zM5 19l7-7"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  wa: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.4-2-1.4-2.4-2.4l1-1-1-2z"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8"/>',
  tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5"/>',
  fb: '<path d="M14 21v-7h3l.5-3.5H14V8.5c0-1 .4-1.8 1.9-1.8H17.6V3.6c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.4 1.6-4.4 4.6v2.5H7.5V14h3v7"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  scale: '<path d="M4 20h16M7 20V10M12 20V4M17 20v-7"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/>'
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.grid}</svg>`;
const icBox = (n, c) => `<div class="ic c-${c}">${ic(n)}</div>`;
const ageTxt = a => a[1] == null ? `من ${a[0]} سنة فما فوق (${a[0]}+)` : `من ${a[0]} – إلى ${a[1]} سنة`;
const ageShort = a => a[1] == null ? `${a[0]}+` : `${a[0]}–${a[1]}`;
const hasItems = s => Array.isArray(s.items) && s.items.length > 0;
const scaleBy = slug => S.scales.find(s => s.slug === slug);

/* ---------- chrome ---------- */
const NAV = [['home', 'الرئيسية'], ['topics', 'المحاور'], ['wounds', 'جروح الطفولة'], ['apps', 'تطبيقاتنا'], ['library', 'المقاييس'], ['mind-body', 'الدماغ والجسد'], ['act', 'ACT'], ['cbt', 'TCC'], ['emdr', 'EMDR'], ['schema', 'المخططات'], ['anx', 'الهلع والقلق'], ['pr', 'التعافي من الإباحية'], ['sub', 'التعافي من المخدّرات'], ['art', 'العلاج بالفن'], ['articles', 'الموسوعة'], ['tools', 'الأدوات'], ['games', 'الألعاب'], ['guide-2026', 'الدليل التطبيقي'], ['collab', 'التعاون']];
function wordmark() {
  if (B.logo) return `<img class="lg" src="${esc(B.logo)}" alt=""><span><b>Tabti Psy Wellness</b><small>${esc(B.person)}<i class="wt"> — ${esc(B.title)}</i></small></span>`;
  return `<span class="mark">${COLORS.map(c => `<i style="background:${HEX[c]}"></i>`).join('')}</span><span><b>Tabti Psy Wellness</b><small>${esc(B.person)}</small></span>`;
}
function waFab() {
  if ($('#wafab')) return;
  const a = document.createElement('a'); a.id = 'wafab'; a.className = 'wafab'; a.target = '_blank'; a.rel = 'noopener';
  a.href = wa('مرحباً، أحتاج مساعدة من منصة Tabti Psy Wellness.'); a.setAttribute('aria-label', 'اتصل بنا إذا احتجت مساعدة');
  a.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.3 14.3 0 0 0 5.5 4.8c2 .9 2.8 1 3.8.8a3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.4z"/></svg><span>اتصل بنا إذا احتجت مساعدة</span>`;
  document.body.appendChild(a);
}
function chrome() {
  waFab();
  $('#brand').innerHTML = wordmark();
  $('#nav').innerHTML = NAV.map(([h, t]) => `<a href="#${h}" data-r="${h}">${t}</a>`).join('');
  $('#foot').innerHTML = `<div class="ft-sign">${B.logo ? `<img src="${esc(B.logo)}" alt="شعار تابتي وليد" width="52" height="54" decoding="async">` : ''}<div><b>تابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي</b><span dir="ltr">Tabti Walid – Cognitive Behavioral Therapist</span></div></div><div class="fgrid">
    <div><b style="font-family:var(--disp);color:var(--navy);font-size:17px">${esc(B.person)}</b> — <span>${esc(B.title)}</span></div>
    <div class="fct">
      <a href="${esc(B.instagram.url)}" target="_blank" rel="noopener">${ic('ig')}<span dir="ltr">${esc(B.instagram.handle)}</span></a>
      <a href="${esc(B.tiktok.url)}" target="_blank" rel="noopener">${ic('tt')}<span dir="ltr">${esc(B.tiktok.handle)}</span></a>
      ${B.facebook ? `<a href="${esc(B.facebook.url)}" target="_blank" rel="noopener" aria-label="Facebook">${ic('fb')}<span dir="ltr">${esc(B.facebook.handle)}</span></a>` : ''}
      <span>${ic('pin')}<span dir="ltr">${esc(B.city)}</span></span>
    </div></div>
    <p class="small muted" style="margin:18px 0 0"><a href="#services">طلب جلسة نفسية</a> · <a href="#faq">الأسئلة الشائعة</a> · <a href="#consent">الموافقة المستنيرة</a> · <a href="#" data-privacy>إعدادات الخصوصية</a> · <a href="#build">ابنِ معنا: اقتراحاتك</a> · <a href="#clinic" style="color:var(--mut)">دخول الأخصائي</a></p>
    <p class="small muted" style="margin:8px 0 0">المحتوى تثقيفي ونتائج الاختبارات استكشافية ولا تُغني عن التقييم الإكلينيكي. ${esc(S.emergency)}</p>`;
}

/* ---------- modal ---------- */
function modal(html, wide) {
  closeModal();
  const b = document.createElement('div'); b.className = 'mb'; b.id = 'mb';
  b.innerHTML = `<div class="md${wide ? ' wide' : ''}" role="dialog" aria-modal="true"><button class="mx" aria-label="إغلاق" data-x>×</button>${html}</div>`;
  b.addEventListener('click', e => { if (e.target === b || e.target.closest('[data-x]')) closeModal(); });
  document.body.appendChild(b); document.body.style.overflow = 'hidden';
  const f = b.querySelector('input,select,button:not(.mx)'); if (f) setTimeout(() => f.focus(), 60);
  return b;
}
function closeModal() { if (window.TW && TW.voice) TW.voice.stop(); const m = $('#mb'); if (m) m.remove(); document.body.style.overflow = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- contact without revealing the phone number ---------- */
function contact(msg, title) {
  const m = modal(`<h2>${esc(title || 'أرسل طلبك')}</h2><p class="muted">أرسل الرسالة الجاهزة عبر واتساب أو إنستغرام، ونردّ عليك في أقرب وقت.</p>
    <pre class="cite" style="direction:rtl;text-align:right;white-space:pre-wrap;max-height:40vh;overflow:auto">${esc(msg)}</pre>
    <div class="row"><button class="btn p" id="ccopy" type="button">${ic('copy')} نسخ الرسالة</button><a class="btn g" href="${wa(msg)}" target="_blank" rel="noopener">${ic('wa')} واتساب</a><a class="btn pu" href="${IG_DM}" target="_blank" rel="noopener">${ic('ig')} إنستغرام</a></div>
    <p class="small muted" style="margin-top:10px">لطلب جلسة نفسية فردية: <a href="#services">صفحة الجلسات</a>.</p>`);
  $('#ccopy', m).onclick = () => copyText(msg);
  hook('leads', { kind: 'contact', title: title || '', msg });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-contact]'); if (b) { e.preventDefault(); contact(b.dataset.contact, b.dataset.title); } });

/* ---------- account gate (registration + follow) ---------- */
function requireUser(cb, why) {
  const u = store.get('user'); if (u) return cb(u);
  const m = modal(`<h2>${ic('lock', '')} </h2><h2>أنشئ حسابك المجاني</h2>
    <p class="muted">${esc(why || 'للاطلاع على النتيجة وطباعتها، سجّل حساباً مجانياً وتابع المنصة.')}</p>
    <form id="rf" novalidate>
      <div class="grid two" style="gap:0 14px"><div><label class="f" for="rn">الاسم</label><input class="in" id="rn" required autocomplete="given-name"></div>
      <div><label class="f" for="rl">اللقب</label><input class="in" id="rl" required autocomplete="family-name"></div></div>
      <label class="f" for="re">البريد الإلكتروني</label><input class="in" id="re" type="email" required autocomplete="email" dir="ltr">
      <label class="f" for="rr">الصفة</label><select class="in" id="rr" required><option value="">اختر…</option><option>مسترشد / مريض</option><option>مهتم بالوعي النفسي</option><option>طالب علم النفس</option><option>باحث أكاديمي</option><option>أخصائي نفساني</option></select>
      <label class="chk"><input type="checkbox" id="rfw"><span>أتابع منصة Tabti Psy Wellness وصفحاتها (اختياري): <a href="${esc(B.instagram.url)}" target="_blank" rel="noopener" dir="ltr">${esc(B.instagram.handle)}</a> و<a href="${esc(B.tiktok.url)}" target="_blank" rel="noopener" dir="ltr">${esc(B.tiktok.handle)}</a> </span></label>
      <label class="chk"><input type="checkbox" id="rup"><span>أوافق على تلقّي تحديثات المنصة (اختياري)</span></label>
      <p class="note">نحفظ الاسم واللقب والبريد والصفة فقط لإنشاء حسابك. إجاباتك على الاختبارات تبقى على جهازك ولا تُرسل.</p>
      <p class="err" id="rerr"></p>
      <button class="btn p" type="submit">${ic('check')} إنشاء الحساب وعرض النتيجة</button>
    </form>`);
  $('#rf', m).addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $('#' + id, m).value.trim();
    const u = { first: v('rn'), last: v('rl'), email: v('re'), role: v('rr'), follow: $('#rfw', m).checked, updates: $('#rup', m).checked };
    if (!u.first || !u.last || !u.role) return $('#rerr', m).textContent = 'يرجى ملء جميع الحقول.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(u.email)) return $('#rerr', m).textContent = 'البريد الإلكتروني غير صحيح.';
    u.at = new Date().toISOString(); store.set('user', u); hook('register', u);
    closeModal(); toast('مرحباً ' + u.first + ' ✓'); cb(u);
  });
}

/* ---------- print (A4) ---------- */
function sheetHead(title, badges) {
  const logo = B.logo ? `<img src="${esc(new URL(B.logo, location.href).href)}" style="height:58px">` : `<div class="mk">${COLORS.map(c => `<i style="background:${HEX[c]}"></i>`).join('')}</div>`;
  return `<header class="sh">${logo}<div><div class="bn">Tabti Psy Wellness</div><div class="pn">${esc(B.person)} — ${esc(B.title)}</div></div></header>
  <h1>${esc(title)}</h1><div class="bd">${badges.map((b, i) => `<span style="background:${HEX[COLORS[i % 4]]}">${esc(b)}</span>`).join('')}</div>`;
}
function sheetDoc(title, body) {
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)} — Tabti Psy Wellness</title>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap" rel="stylesheet">
<style>@page{size:A4;margin:14mm 13mm 16mm}*{box-sizing:border-box}html,body{background:#fff;color:#13263A}body{margin:0;font:12.5px/1.6 'IBM Plex Sans Arabic',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{max-width:184mm;margin:0 auto;padding:6mm 0}.sh{display:flex;gap:12px;align-items:center;border-bottom:3px solid #1B5E91;padding-bottom:8px}
.mk{display:grid;grid-template-columns:repeat(2,12px);gap:3px}.mk i{width:12px;height:12px;border-radius:3px;display:block}
.bn{font:700 18px 'Alexandria',sans-serif;color:#173B5C}.pn{font-size:12px;color:#4A5B6E}
h1{font:700 20px/1.3 'Alexandria',sans-serif;color:#173B5C;margin:12px 0 6px}h2{font:600 14px 'Alexandria',sans-serif;color:#1B5E91;margin:14px 0 6px;border-bottom:1px solid #D6E6F5;padding-bottom:3px}
.bd span{display:inline-block;color:#fff;border-radius:99px;padding:2px 10px;margin:0 0 4px 6px;font-weight:600;font-size:11.5px}
table{width:100%;border-collapse:collapse;margin:6px 0}th,td{border:1px solid #C9DCEE;padding:5px 6px;vertical-align:top}th{background:#F0F7FF;font-size:11px}td.c{text-align:center;width:9%}
.box{display:inline-block;width:13px;height:13px;border:1.5px solid #1B5E91;border-radius:3px;vertical-align:middle}.on{background:#1B5E91}
ul.ck{list-style:none;padding:0;margin:0}ul.ck li{padding:3px 0}ul.ck li::before{content:"";display:inline-block;width:11px;height:11px;border:1.5px solid #1B5E91;border-radius:2px;margin-left:8px;vertical-align:middle}
.cite{direction:ltr;text-align:left;font-size:11px;background:#F0F7FF;padding:6px 8px;border-radius:6px}.res{border:2px solid #1B5E91;border-radius:10px;padding:10px;background:#F0F7FF}
.fl{display:flex;gap:10px;margin:4px 0}.fl span{flex:1;border-bottom:1px solid #9AB6D0;min-height:20px}
footer{margin-top:14px;border-top:2px solid #1B5E91;padding-top:6px;font-size:11px;color:#4A5B6E;display:flex;flex-wrap:wrap;gap:4px 14px}footer b{color:#173B5C}
.ln{min-height:44px;border-bottom:1px dashed #9AB6D0}</style></head><body><div class="pg">${body}
<footer><b>${esc(B.person)} — ${esc(B.title)}</b><span dir="ltr">Instagram ${esc(B.instagram.handle)}</span><span dir="ltr">TikTok ${esc(B.tiktok.handle)}</span>${B.facebook ? `<span dir="ltr">Facebook ${esc(B.facebook.handle)}</span>` : ''}<span dir="ltr">${esc(B.city)}</span></footer>
</div><script>window.addEventListener('load',function(){if(location.hash==='#print')setTimeout(function(){window.print()},500)})<\/script></body></html>`;
}
let dl = null;
if (window.claude && window.claude.use) { window.claude.use('downloads').then(d => { dl = d; }).catch(() => { }); }
function printDoc(title, body, file) {
  const html = sheetDoc(title, body);
  let w = null;
  try { w = window.open('', '_blank'); } catch (e) { w = null; }
  if (w && w.document) {
    try { w.document.open(); w.document.write(html.replace("location.hash==='#print'", 'true')); w.document.close(); return; } catch (e) { }
  }
  const m = modal(`<h2>معاينة الطباعة A4</h2>
    <p class="muted small">اختر «طباعة / حفظ PDF» ثم «حفظ بصيغة PDF» في نافذة الطباعة. إن لم تفتح النافذة، احفظ الملف وافتحه في المتصفح ثم اطبعه.</p>
    <div class="row" style="margin-bottom:12px"><button class="btn p" id="pp">${ic('print')} طباعة / حفظ PDF</button><button class="btn ghost" id="ps">${ic('doc')} حفظ ملف الطباعة</button></div>
    <iframe class="pv" title="معاينة"></iframe>`, true);
  const fr = $('iframe', m); fr.srcdoc = html;
  $('#pp', m).onclick = () => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { toast('الطباعة غير متاحة هنا — احفظ الملف'); } };
  $('#ps', m).onclick = async () => {
    const name = (file || 'tabti-wellness') + '.html';
    if (dl) { try { await dl.save({ filename: name, data: new Blob([html], { type: 'text/html' }) }); return toast('تم الحفظ ✓'); } catch (e) { } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { toast('تعذّر الحفظ في هذا العرض'); }
  };
}
function scaleSheet(s, res) {
  const badges = [s.code, 'العمر: ' + ageShort(s.age), 'المُجيب: ' + s.informant, (hasItems(s) ? s.items.length : s.n) + ' بنداً'];
  let b = sheetHead(s.name + ' (' + s.code + ')', badges);
  b += `<div class="fl"><b>الاسم:</b><span>${res ? esc(res.user) : ''}</span><b>التاريخ:</b><span>${res ? esc(res.date) : ''}</span></div>`;
  if (hasItems(s)) {
    b += `<h2>التعليمة</h2><p>${esc(s.stem)}</p>`;
    if (s.options && !s.items.some(i => i.o)) {
      b += `<table><thead><tr><th>#</th><th>البند</th>${s.options.map(o => `<th>${esc(o[0])}</th>`).join('')}</tr></thead><tbody>` +
        s.items.map((t, i) => `<tr><td class="c">${i + 1}</td><td>${esc(t)}</td>${s.options.map((o, k) => `<td class="c"><span class="box${res && res.ans[i] === k ? ' on' : ''}"></span></td>`).join('')}</tr>`).join('') + '</tbody></table>';
    } else {
      b += '<table><tbody>' + s.items.map((it, i) => { const o = it.o || s.options; const t = it.t || it; return `<tr><td class="c">${i + 1}</td><td><b>${esc(t)}</b><br>${o.map((x, k) => `<span class="box${res && res.ans[i] === k ? ' on' : ''}"></span> ${esc(x[0])}`).join('&nbsp;&nbsp; ')}</td></tr>`; }).join('') + '</tbody></table>';
    }
  } else {
    b += `<h2>البنود</h2><p>${esc(s.n)} بنداً. الصيغة الكاملة متاحة لدى الناشر وفق الترخيص: ${esc(s.license)}.</p>`;
  }
  if (res) b += `<h2>النتيجة</h2><div class="res">${res.html}</div>`;
  b += `<h2>معايير DSM-5 / DSM-5-TR المرتبطة</h2><ul class="ck">${s.dsm.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`;
  b += `<h2>الخصائص السيكومترية والترخيص</h2><p>${esc(s.props)}<br><b>الترخيص:</b> ${esc(s.license)}</p><h2>المرجع العلمي (APA 7)</h2><div class="cite">${esc(s.cite)}</div>`;
  b += `<p style="font-size:11px;color:#4A5B6E;margin-top:8px">ترجمة عربية للاستعمال التعليمي والإكلينيكي الأولي؛ يُفضَّل اعتماد النسخ العربية المقنّنة في البحث. النتيجة استكشافية ولا تُعدّ تشخيصاً.</p>`;
  return b;
}

/* ---------- scoring ---------- */
const optsOf = (s, i) => (s.items[i].o || s.options);
function itemScore(s, i, k) {
  const o = optsOf(s, i), v = o[k][1];
  if (s.reverse && s.reverse.includes(i + 1)) { const vs = o.map(x => x[1]); return Math.min(...vs) + Math.max(...vs) - v; }
  return v;
}
const band = (bands, v) => bands.find(b => v <= b[0]) || bands[bands.length - 1];
function score(s, ans, times) {
  const n = s.items.length, vals = ans.map((k, i) => itemScore(s, i, k));
  const total = vals.reduce((a, b) => a + b, 0);
  const r = { total, parts: [], label: '', tone: 'g', max: s.items.reduce((a, _, i) => a + Math.max(...optsOf(s, i).map(x => x[1])), 0) };
  if (s.sub) { r.parts = s.sub.parts.map(p => { const v = p.i.reduce((a, j) => a + vals[j - 1], 0) * s.sub.mult; const bd = band(p.bands, v); return { k: p.k, v, max: 42, label: bd[1], tone: bd[2] }; }); r.label = 'انظر الأبعاد الثلاثة'; }
  else if (s.scoring === 'mean') { r.total = Math.round(total / n * 100) / 100; r.max = 5; const bd = band(s.bands, r.total); r.label = bd[1]; r.tone = bd[2]; }
  else if (s.scoring === 'asrs') { const sh = ans.filter((k, i) => (i < 3 ? vals[i] >= 2 : vals[i] >= 3)).length; r.total = sh; r.max = 6; r.unit = 'إجابات في المنطقة المظلّلة'; r.label = sh >= 4 ? 'نمط أعراض متوافق بقوة مع ADHD لدى البالغين — يُنصح بتقييم إكلينيكي كامل' : 'دون عتبة الفرز'; r.tone = sh >= 4 ? 'o' : 'g'; }
  else if (s.scoring === 'cssrs') { const y = i => ans[i] === 0; r.unit = 'إجابات «نعم»'; r.total = ans.filter(k => k === 0).length; r.max = 6; if (y(3) || y(4) || y(5)) { r.label = 'خطر مرتفع — يتطلّب تقييماً عاجلاً اليوم'; r.tone = 'r'; } else if (y(2)) { r.label = 'خطر متوسط — تحدّث مع مختص في أقرب وقت'; r.tone = 'o'; } else if (y(0) || y(1)) { r.label = 'خطر منخفض — يُنصح بالحديث مع مختص'; r.tone = 'o'; } else { r.label = 'لا مؤشرات خطر في الإجابات'; r.tone = 'g'; } }
  else { const bd = band(s.bands, total); r.label = bd[1]; r.tone = bd[2]; }
  /* silent response-validity tracking */
  const gaps = times.slice(1).map((t, i) => t - times[i]).filter(g => g >= 0);
  const fast = gaps.filter(g => g < 700).length / Math.max(1, gaps.length);
  const freq = {}; ans.forEach(k => freq[k] = (freq[k] || 0) + 1);
  const same = Math.max(...Object.values(freq)) / n;
  let v = 100 - Math.round(fast * 50); if (same >= .9 && s.reverse && s.reverse.length) v -= 30;
  r.validity = Math.max(0, Math.min(100, v)); r.flags = [];
  if (fast > .3) r.flags.push('إجابات سريعة جداً على عدد من البنود'); if (same >= .9 && s.reverse && s.reverse.length) r.flags.push('نمط إجابة متطابق رغم وجود بنود معكوسة');
  r.safety = (s.safety || []).some(i => ans[i] != null && (s.scoring === 'cssrs' ? ans[i] === 0 : vals[i] > 0));
  return r;
}
function resultHTML(s, r, plain) {
  const bar = (v, max, tone) => `<div class="bar tone-${tone}"><i style="width:${Math.round(v / max * 100)}%;background:${tone === 'g' ? '#5B9E38' : tone === 'o' ? '#F39200' : '#B3261E'}"></i></div>`;
  let h = '';
  if (r.parts.length) h += r.parts.map(p => `<div style="margin:8px 0"><div class="lbl" style="display:flex;justify-content:space-between;font-weight:600"><span>${esc(p.k)}: ${p.v} / ${p.max}</span><span>${esc(p.label)}</span></div>${bar(p.v, p.max, p.tone)}</div>`).join('');
  else h += `<div style="font:800 32px Alexandria,sans-serif;color:#173B5C">${r.total}<span style="font-size:16px;color:#4A5B6E"> / ${r.max}${r.unit ? ' ' + esc(r.unit) : ''}</span></div><div style="font-weight:700;margin:4px 0 8px">${esc(r.label)}</div>${bar(r.total, r.max, r.tone)}`;
  if (s.slug !== 'phq-9') h += `<p style="margin-top:10px;font-size:${plain ? 11 : 14}px">مؤشر صدق الاستجابة: <b>${r.validity}%</b>${r.flags.length ? ' — ' + esc(r.flags.join('، ')) : ''}</p>`;
  return h;
}

/* ---------- views ---------- */
const V = {}, after = {};
/* motion-graphics layer for every page header: drifting brand blobs + floating logo watermark + drawn rings */
const mg = () => `<div class="mg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i>
  <svg class="rings" viewBox="0 0 200 200"><circle cx="100" cy="100" r="70" pathLength="1"/><circle cx="100" cy="100" r="88" pathLength="1"/></svg>
  ${B.logo ? `<img class="wm" src="${esc(B.logo)}" alt="">` : ''}</div>`;
const head = (title, crumb, lead) => `<section class="phead">${mg()}<div class="wrap" style="position:relative"><div class="crumb"><a href="#home">الرئيسية</a> / ${crumb}</div><h1>${title}</h1>${lead ? `<p class="lead muted" style="max-width:70ch;font-size:17px">${lead}</p>` : ''}</div></section>`;

V.home = () => {
  const online = S.scales.filter(hasItems).length;
  return `<section class="hero"><div class="wrap hgrid">
    <div class="rv"><span class="kicker">منصة نفسية متكاملة · وهران، الجزائر</span>
      <h1>Tabti Psy Wellness: علاج، قياس، ووعي نفسي في مكان واحد</h1>
      <p class="lead">جلسات علاجية معرفية سلوكية، مكتبة مقاييس إكلينيكية مجانية، اختبارات أونلاين مع تصحيح فوري، وتطبيقات رقمية متخصّصة.</p>
      <div class="who">${icBox('shield', 'blue')}<div><b>${esc(B.person)}</b><div class="small muted">${esc(B.title)}</div><div class="small" style="color:var(--blue);font-weight:600">${esc(B.experience)}</div></div></div>
      <div class="row"><a class="btn o" href="#services">${ic('chat')} احجز جلستك</a><a class="btn p" href="#library">${ic('scale')} المقاييس المجانية</a><a class="btn ghost" href="#breathe">${ic('wind')} هدّئ نفسك الآن</a></div></div>
    <div class="stack rv" aria-hidden="true">
      <div class="fc a"><div class="row" style="justify-content:space-between"><b style="font-family:var(--disp);color:var(--navy)">PHQ-9 · نتيجة</b><span class="tag">تصحيح فوري</span></div>
        <div class="big" style="font-size:44px;margin:10px 0 4px">7<span style="font-size:16px;color:var(--mut)"> / 27</span></div><div class="small muted">مثال توضيحي لبطاقة نتيجة</div>
        <div class="bar c-green" style="margin-top:10px"><i data-w="26"></i></div>
        <div class="tags"><span class="tag c c-blue">18+</span><span class="tag c c-orange">ذاتي</span><span class="tag c c-green">DSM-5</span><span class="tag c c-purple">PDF A4</span></div></div>
      <div class="fc b"><b style="font-family:var(--disp);color:var(--navy)">تنفّس 4-7-8</b><div class="ring"></div><div class="small muted center">شهيق · حبس · زفير</div></div>
      <div class="fc c"><b style="font-family:var(--disp);color:var(--navy)">منظومتنا الرقمية</b><div class="tags" style="margin-top:10px">${S.apps.map((a, i) => `<span class="tag c c-${COLORS[i % 4]}">${esc(a.name)}</span>`).join('')}</div></div>
    </div></div></section>
  <section class="band"><div class="wrap"><h2 class="rv">من أين تبدأ؟ اختر ما يشبهك</h2><p class="muted rv">أربعة مسارات مصمّمة حسب حاجتك.</p>
    <div class="grid">${S.personas.map(p => `<a class="card pcard c-${p.color} rv" href="#${p.id}">${icBox(p.icon, p.color)}<span class="num">المسار ${p.n}</span><h3>${esc(p.title)}</h3><p class="muted small">${esc(p.lead)}</p><ul>${p.links.slice(0, 3).map(l => `<li>${esc(l[1])}</li>`).join('')}</ul></a>`).join('')}</div></div></section>
  <section class="band sky"><div class="wrap"><div class="row" style="justify-content:space-between"><div><h2 class="rv">تطبيقاتنا ومنصاتنا الرقمية</h2><p class="muted rv">خمسة تطبيقات طوّرها ${esc(B.person)} تكمّل العمل العلاجي.</p></div><a class="btn ghost" href="#apps">عرض المنظومة كاملة</a></div>
    <div class="grid">${S.apps.map((a, i) => `<a class="card rv c-${a.theme === 'sage' ? 'sage' : COLORS[i % 4]}" href="#apps">${icBox(a.icon, a.theme === 'sage' ? 'sage' : COLORS[i % 4])}<h3>${esc(a.ar)}</h3><p class="small muted">${esc(a.name)}</p></a>`).join('')}</div></div></section>
  <section class="band"><div class="wrap grid two" style="align-items:center">
    <div class="rv"><span class="kicker">مكتبة المقاييس الإكلينيكية</span><h2>${S.scales.length} مقياساً مع معايير DSM-5 وطباعة A4</h2><p class="muted">${online} مقياساً قابلاً للتطبيق والتصحيح أونلاين، مع الفئة العمرية (من – إلى)، نوع المُجيب، الخصائص السيكومترية، والمرجع بصيغة APA 7. وراسم بروفايل MMPI-2 للمختصين.</p>
      <div class="row"><a class="btn p" href="#library">تصفّح المكتبة</a><a class="btn ghost" href="#mmpi">راسم MMPI-2</a></div></div>
    <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${['phq-9', 'gad-7', 'dass-21', 'pcl-5'].map((sl, i) => { const s = scaleBy(sl); return `<a class="card hov rv c-${COLORS[i]}" href="#scale-${sl}"><span class="tag c c-${COLORS[i]}">${esc(ageShort(s.age))}</span><h3 style="margin-top:10px">${esc(s.code)}</h3><p class="small muted" style="margin:0">${esc(s.domain)}</p></a>`; }).join('')}</div></div></section>
  <section class="band sky2"><div class="wrap grid two" style="align-items:center">
    <div class="rv">${bookCover()}</div>
    <div class="rv"><span class="kicker">إصدار جديد للمختصين والطلبة</span><h2>${esc(S.guide.title)} — ${esc(S.guide.edition)}</h2><p class="muted">${esc(S.guide.lead)}</p>
      <ul class="dsm" style="margin-bottom:16px">${S.guide.highlights.slice(0, 4).map(h => `<li>${esc(h)}</li>`).join('')}</ul><a class="btn pu" href="#guide-2026">اطّلع على الفهرس الكامل</a></div></div></section>
  <section class="band"><div class="wrap"><h2 class="rv">أدوات مساعدة ذاتية</h2>
    <div class="grid">${[['breathe', 'wind', 'green', 'تنفّس 4-7-8 وتأريض 5-4-3-2-1', 'لحظات القلق والهلع'], ['quiz', 'layers', 'purple', 'اختبار اكتشاف الذات', 'أيّ جروح الطفولة أقرب إليك؟'], ['glossary', 'globe', 'blue', 'المسرد الإكلينيكي', 'عربي – فرنسي – إنجليزي'], ['worksheets', 'doc', 'orange', 'أوراق عمل A4', 'مقابلة، سجل أفكار، صياغة حالة']].map(t => `<a class="card rv" href="#${t[0]}">${icBox(t[1], t[2])}<h3>${t[3]}</h3><p class="small muted">${t[4]}</p></a>`).join('')}</div></div></section>`;
};

S.personas.forEach(p => {
  V[p.id] = () => head(esc(p.title), 'المسارات', esc(p.lead)) + `<section class="band"><div class="wrap"><div class="grid">${p.links.map((l, i) => `<a class="card rv c-${COLORS[(i + p.n - 1) % 4]}" href="#${l[0]}">${icBox(['scale', 'doc', 'wind', 'globe', 'layers'][i % 5], COLORS[(i + p.n - 1) % 4])}<h3>${esc(l[1])}</h3><span class="small" style="color:var(--blue)">افتح ←</span></a>`).join('')}</div>
  ${p.id === 'for-clients' ? `<div class="safety rv" style="margin-top:24px"><h3>في حالة الخطر</h3><p style="margin:0">${esc(S.emergency)}</p></div>` : ''}</div></section>`;
});

V.apps = () => head('تطبيقاتنا ومنصاتنا الرقمية', 'المنظومة الرقمية', 'منظومة متكاملة من التطبيقات طوّرها ' + esc(B.person) + ' لخدمة المسترشدين والمختصين.') +
  `<section class="band"><div class="wrap grid two">${S.apps.map((a, i) => {
    const c = a.theme === 'sage' ? 'sage' : a.theme === 'navy' ? 'navy' : COLORS[i % 4];
    const action = a.url ? `<a class="btn p" href="${esc(a.url)}" target="_blank" rel="noopener">افتح التطبيق</a>` : '';
    const cta = a.route ? `<a class="btn ${a.theme === 'sage' ? 'g' : 'o'}" href="#${a.route}">${esc(a.cta)}</a>` : (a.id === 'emdr' ? `<a class="btn o" href="#services">${esc(a.cta)}</a>` : `<button class="btn ${a.theme === 'sage' ? 'g' : 'o'}" type="button" data-contact="${esc(a.msg)}">${ic('chat')} ${esc(a.cta)}</button>`);
    return `<article class="card app rv c-${c}${a.theme === 'sage' ? ' sage' : ''}" id="app-${a.id}">
      <div class="row">${icBox(a.icon, c)}<div><h3 style="margin:0">${esc(a.ar)}</h3><span class="small muted" dir="ltr">${esc(a.name)}</span></div></div>
      <p>${esc(a.desc)}</p>
      ${a.places ? `<div class="tags">${a.places.map(p => `<span class="tag c c-sage">${ic('pin')} ${esc(p)}</span>`).join('')}</div>` : ''}
      ${a.wounds ? `<div class="tags">${a.wounds.map(w => { const W = S.wounds.find(x => x.name === w); return `<span class="tag c c-${W.color}">${esc(w)}</span>`; }).join('')}</div>` : ''}
      ${a.id === 'emdr' ? `<div class="dotlane" id="lane"><i></i></div><div class="row"><button class="btn ghost sm" id="laneb">إيقاف / تشغيل العرض</button><span class="small muted">عرض توضيحي لحركة التحفيز الثنائي</span></div>` : ''}
      ${a.links ? `<div class="tags">${a.links.map(l => l.url ? `<a class="tag" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>` : `<span class="tag" style="opacity:.7">${esc(l.label)} · يُعلن قريباً</span>`).join('')}</div>` : ''}
      <ul class="dsm small">${a.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
      <div class="row" style="margin-top:6px">${action}${cta}${a.url ? '' : '<span class="tag" style="background:#fff;border:1px solid var(--line)">رابط التطبيق: يُعلن قريباً</span>'}</div></article>`;
  }).join('')}</div></section>`;
after.apps = () => { const b = $('#laneb'); if (b) b.onclick = () => $('#lane').classList.toggle('off'); };

V.library = () => {
  const doms = [...new Set(S.scales.map(s => s.domain))];
  return head('مكتبة المقاييس الإكلينيكية المفتوحة', 'المقاييس', `${S.scales.length} مقياساً مع الفئة العمرية (من – إلى)، نوع المُجيب، معايير DSM-5 / DSM-5-TR، الخصائص السيكومترية، والمرجع العلمي. المقاييس المتاحة أونلاين تُصحَّح فوراً.`) +
    `<section class="band" style="padding-top:20px"><div class="wrap">
    <div class="filters"><input class="in s" id="fq" placeholder="ابحث باسم المقياس أو الرمز (مثال: PHQ، قلق، ADHD)" aria-label="بحث">
      <select class="in" id="fa" aria-label="الفئة العمرية"><option value="">كل الأعمار</option><option value="6-12">6 – 12 سنة</option><option value="12-17">12 – 17 سنة</option><option value="18">18+ سنة</option></select>
      <select class="in" id="fi" aria-label="المُجيب"><option value="">كل المُجيبين</option><option value="ذاتي">ذاتي</option><option value="الوالدان">الوالدان</option><option value="المعلّم">المعلّم</option><option value="مختص">مختص</option></select>
      <select class="in" id="fd" aria-label="المجال"><option value="">كل المجالات</option>${doms.map(d => `<option>${esc(d)}</option>`).join('')}</select></div>
    <label class="chk" style="margin-top:0"><input type="checkbox" id="fo"><span>المقاييس المتاحة للتطبيق أونلاين فقط</span></label>
    <p class="small muted" id="fc"></p><div class="grid" id="lib"></div>
    <div class="card rv" style="margin-top:28px;display:flex;gap:16px;align-items:center;flex-wrap:wrap">${icBox('pulse', 'purple')}<div style="flex:1"><h3 style="margin:0">راسم بروفايل MMPI-2</h3><p class="small muted" style="margin:0">أدخل الدرجات التائية (T) من كرّاسة التصحيح الرسمية لرسم البروفايل واستخراج الرمز الثنائي.</p></div><a class="btn pu" href="#mmpi">افتح الراسم</a></div>
    </div></section>`;
};
after.library = () => {
  const draw = () => {
    const q = $('#fq').value.trim().toLowerCase(), a = $('#fa').value, inf = $('#fi').value, d = $('#fd').value, on = $('#fo').checked;
    const list = S.scales.filter(s => {
      if (q && !(s.code + ' ' + s.name + ' ' + s.en + ' ' + s.domain).toLowerCase().includes(q)) return false;
      if (inf && !s.informant.includes(inf)) return false; if (d && s.domain !== d) return false; if (on && !hasItems(s)) return false;
      if (a) { const [lo, hi] = a === '18' ? [18, 120] : a.split('-').map(Number); const sl = s.age[0], sh = s.age[1] == null ? 120 : s.age[1]; if (sh < lo || sl > hi) return false; }
      return true;
    });
    $('#fc').textContent = list.length + ' مقياساً';
    $('#lib').innerHTML = list.map((s, i) => `<a class="card scard c-${COLORS[i % 4]}" href="#scale-${s.slug}">${s.added && (Date.now() - new Date(s.added)) < 60 * 864e5 ? '<span class="tag c c-orange newb">جديد في المكتبة</span>' : ''}
      ${hasItems(s) ? `<span class="tag c c-green online">${ic('check')} أونلاين</span>` : ''}
      ${icBox(s.adhd ? 'compass' : 'scale', COLORS[i % 4])}<h3>${esc(s.code)}</h3><div class="en">${esc(s.en)}</div><p class="small" style="margin:6px 0">${esc(s.name)}</p>
      <div class="tags"><span class="tag age">${esc(ageShort(s.age))} سنة</span><span class="tag">${esc(s.informant)}</span><span class="tag">${hasItems(s) ? s.items.length : s.n} بنداً</span></div></a>`).join('') || '<p>لا توجد نتائج مطابقة.</p>';
  };
  ['fq', 'fa', 'fi', 'fd', 'fo'].forEach(id => $('#' + id).addEventListener(id === 'fq' ? 'input' : 'change', draw)); draw();
};

function scaleView(s) {
  const items = hasItems(s);
  return head(esc(s.name) + ' <span style="color:var(--blue)" dir="ltr">(' + esc(s.code) + ')</span>', '<a href="#library">المقاييس</a> / ' + esc(s.code), esc(s.en)) +
    `<section class="band" style="padding-top:22px"><div class="wrap">
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));margin-bottom:22px">
      ${[['الفئة العمرية', ageTxt(s.age), 'blue'], ['المُجيب', s.informant, 'orange'], ['عدد البنود', (items ? s.items.length : s.n) + ' بنداً · ' + s.time, 'green'], ['الترخيص', s.license, 'purple']].map(x => `<div class="card c-${x[2]}" style="border-top:4px solid var(--c);padding:16px"><div class="small muted">${x[0]}</div><b>${esc(x[1])}</b></div>`).join('')}</div>
    <div class="row" style="margin-bottom:20px">${items ? `<a class="btn p" href="#test-${s.slug}">${ic('pulse')} ابدأ الاختبار أونلاين</a>` : ''}
      <button class="btn ghost" id="pblank">${ic('print')} ${items ? 'طباعة النسخة الفارغة A4' : 'طباعة بطاقة المقياس A4'}</button>
      <button class="btn ghost" id="pcite">${ic('copy')} نسخ المرجع APA 7</button></div>
    ${items && s.safety ? `<p class="note">يتضمّن هذا المقياس سؤالاً عن أفكار إيذاء النفس. إذا أجبت عنه بالإيجاب ستظهر لك فوراً معلومات الدعم.</p>` : ''}
    <div class="grid two">
      <div class="card"><h3>${ic('check', '')} معايير DSM-5 / DSM-5-TR المرتبطة</h3><ul class="dsm">${s.dsm.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>
      <div class="card"><h3>الخصائص السيكومترية</h3><p>${esc(s.props)}</p><h3>المرجع العلمي (APA 7)</h3><div class="cite">${esc(s.cite)}</div>
        <p class="small muted" style="margin-top:10px">${s.osd ? 'مؤهّل للإدراج في بيانات العلم المفتوح (Public Domain / CC BY).' : 'غير مؤهّل للنشر المفتوح التلقائي: تحقّق من شروط الترخيص قبل إعادة النشر.'}</p></div></div>
    ${s.adhd ? adhdChecker() : ''}
    ${items ? `<details class="part" style="margin-top:22px"><summary>معاينة البنود (${s.items.length})<b>+</b></summary>${s.items.map((t, i) => `<div class="ch"><span>${i + 1}. ${esc(t.t || t)}</span></div>`).join('')}</details>` : ''}
    <p class="note" style="margin-top:18px">الترجمة العربية مقدّمة للاستعمال التعليمي والفرز الأولي؛ في البحث العلمي يُعتمد على النسخ العربية المقنّنة. النتائج استكشافية وليست تشخيصاً.</p>
    </div></section>`;
}
function adhdChecker() {
  const A = S.adhdSymptoms, li = (arr, g) => arr.map((t, i) => `<label class="chk"><input type="checkbox" data-g="${g}"><span>${esc(t)}</span></label>`).join('');
  return `<div class="card" style="margin-top:22px" id="adhd"><h3>${ic('compass', '')} أداة مطابقة معايير ADHD وفق DSM-5 (للمختصين)</h3>
    <p class="small muted">علّم الأعراض الملاحظة ثم المتغيّرات النمائية. ملخّصات الأعراض بصياغة مختصرة للتدريب، والمرجع هو النص الرسمي لـ DSM-5-TR.</p>
    <div class="grid two"><div><b>نقص الانتباه</b>${li(A.ina, 'i')}</div><div><b>فرط الحركة / الاندفاعية</b>${li(A.hyp, 'h')}</div></div>
    <div class="grid two" style="margin-top:8px"><div><label class="f" for="aage">عمر المفحوص</label><input class="in" id="aage" type="number" min="4" max="99" value="9"></div>
      <div><b>سياقات ظهور الأعراض</b><label class="chk"><input type="checkbox" data-s>البيت</label><label class="chk"><input type="checkbox" data-s>المدرسة / العمل</label><label class="chk"><input type="checkbox" data-s>مع الأصدقاء / الأنشطة</label></div></div>
    <label class="chk"><input type="checkbox" id="adur">استمرار الأعراض 6 أشهر على الأقل</label>
    <label class="chk"><input type="checkbox" id="aon">ظهور عدة أعراض قبل سن 12 سنة</label>
    <label class="chk"><input type="checkbox" id="aimp">تأثّر واضح في الأداء الاجتماعي أو الدراسي أو المهني</label>
    <label class="chk"><input type="checkbox" id="aex">تم استبعاد اضطراب ذهاني، اضطراب آخر، مادة، أو حالة عضوية</label>
    <div class="result" id="ares" style="margin-top:12px"></div></div>`;
}
function wireAdhd() {
  const box = $('#adhd'); if (!box) return;
  const calc = () => {
    const i = $$('[data-g=i]:checked', box).length, h = $$('[data-g=h]:checked', box).length, age = +$('#aage').value || 0, need = age >= 17 ? 5 : 6;
    const set = $$('[data-s]:checked', box).length;
    const rows = [[`أعراض نقص الانتباه: ${i} / 9 (المطلوب ${need})`, i >= need], [`أعراض فرط الحركة/الاندفاعية: ${h} / 9 (المطلوب ${need})`, h >= need], ['سياقان أو أكثر', set >= 2], ['المدة ≥ 6 أشهر', $('#adur').checked], ['البداية قبل 12 سنة', $('#aon').checked], ['تأثّر وظيفي', $('#aimp').checked], ['الاستبعاد', $('#aex').checked]];
    const core = i >= need || h >= need, all = core && rows.slice(2).every(r => r[1]);
    const pres = i >= need && h >= need ? 'نمط مشترك' : i >= need ? 'نمط يغلب عليه نقص الانتباه' : h >= need ? 'نمط يغلب عليه فرط الحركة/الاندفاعية' : '—';
    $('#ares').innerHTML = `<table><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td style="width:70px;color:${r[1] ? '#5B9E38' : '#B3261E'};font-weight:700">${r[1] ? 'متحقّق' : 'غير متحقّق'}</td></tr>`).join('')}</tbody></table>
      <p style="margin:10px 0 0"><span class="pill ${all ? 'tone-o' : 'tone-g'}">${all ? 'الصورة متوافقة مع معايير ADHD — ' + pres : 'المعايير غير مكتملة'}</span></p><p class="small muted" style="margin:8px 0 0">دعم للقرار الإكلينيكي فقط؛ التشخيص يتطلّب مقابلة وتقارير متعددة المصادر.</p>`;
  };
  box.addEventListener('change', calc); box.addEventListener('input', calc); calc();
}

function testView(s) {
  return head('اختبار ' + esc(s.code) + ' أونلاين', `<a href="#library">المقاييس</a> / <a href="#scale-${s.slug}">${esc(s.code)}</a> / الاختبار`, esc(s.stem)) +
    `<div class="prog"><div class="wrap"><div class="row" style="justify-content:space-between;margin-bottom:6px"><b id="pc">0 / ${s.items.length}</b><span class="small muted">${esc(ageTxt(s.age))} · ${esc(s.informant)}</span></div><div class="bar"><i id="pb" style="width:0"></i></div></div></div>
    <section class="band" style="padding-top:10px"><div class="wrap" style="max-width:860px">${(s.safety || []).length ? `<details class="card tw-help" style="margin:0 0 12px;padding:10px 14px;border-inline-start:4px solid var(--orange,#F39200)"><summary style="cursor:pointer;font-weight:800">${ic('shield', '')} تحتاج مساعدة الآن؟</summary><p class="small" style="margin:8px 0 0">${esc(S.emergency)}</p><p class="small muted" style="margin:6px 0 0">الموقع لا يراقب إجاباتك ولا يُبلغ الأخصائي بها. إن كنت في خطر فوري، لا تنتظر: توجّه إلى أقرب مصلحة استعجالات.</p></details>` : ''}<form id="tf">
    ${s.items.map((it, i) => { const o = it.o || s.options; return `<fieldset class="q" id="q${i}" style="margin-inline:0" aria-labelledby="qh${i}"><h4 id="qh${i}"><span>${i + 1}.</span>${esc(it.t || it)}</h4><div class="opts">${o.map((x, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${esc(x[0])}</span></label>`).join('')}</div></fieldset>`; }).join('')}
    <div id="sf"></div><p class="err" id="terr"></p><button class="btn p" type="submit" style="min-width:220px">${ic('check')} احسب النتيجة</button></form><div id="tres" style="margin-top:20px"></div></div></section>`;
}
function wireTest(s) {
  const f = $('#tf'), n = s.items.length, ans = new Array(n).fill(null), times = new Array(n).fill(0);
  const start = Date.now();
  f.addEventListener('change', e => {
    const m = e.target.name && e.target.name.match(/^q(\d+)$/); if (!m) return;
    const i = +m[1]; ans[i] = +e.target.value; times[i] = Date.now() - start; $('#q' + i).classList.add('done');
    const c = ans.filter(a => a != null).length; $('#pc').textContent = c + ' / ' + n; $('#pb').style.width = (c / n * 100) + '%';
    if ((s.safety || []).includes(i)) { const pos = s.scoring === 'cssrs' ? ans[i] === 0 : itemScore(s, i, ans[i]) > 0; if (pos) showSafety(); }
    const nx = $('#q' + (i + 1)); if (nx && ans[i + 1] == null && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setTimeout(() => nx.scrollIntoView({ behavior: 'smooth', block: 'center' }), 180);
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const miss = ans.findIndex(a => a == null);
    if (miss > -1) { $('#terr').textContent = 'يرجى الإجابة عن البند ' + (miss + 1) + '.'; $('#q' + miss).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    $('#terr').textContent = '';
    const ord = times.map((t, i) => [t, i]).sort((a, b) => a[0] - b[0]).map(x => x[0]);
    const r = score(s, ans, ord);
    if (r.safety) showSafety();
    const freeScale = s.slug === 'phq-9'; /* PHQ-9 pilot: result shown without an account, never stored unless the person chooses */
    (freeScale ? (fn => fn(store.get('user') || { first: '', last: '' })) : requireUser)(u => {
      const box = $('#tres');
      const rec = { scale: s.code, slug: s.slug, total: r.total, max: r.max, label: r.label, parts: (r.parts || []).map(p => ({ k: p.k, v: p.v, label: p.label })), safety: !!r.safety, at: new Date().toISOString() };
      /* results are temporary by default: saved to «سجلّي» only when the person presses the save button */
      box.innerHTML = `<div class="result rv in"><span class="kicker">نتيجة ${esc(s.code)}</span>${resultHTML(s, r)}
        <p class="note" style="margin-top:12px">${freeScale ? 'هذه أعراض أبلغتَ عنها بنفسك خلال الأسبوعين الماضيين، وليست تشخيصاً. ناقشها مع مختص.' : 'نتيجة استكشافية وليست تشخيصاً. للتفسير الإكلينيكي وخطة التدخّل، ناقش النتيجة مع مختص.'}</p>
        <p class="small muted" style="margin:4px 0 10px">${ic('lock', '')} نتيجتك تظهر هنا فقط ولا تُحفظ، إلا إذا اخترت حفظها على جهازك.</p>
        <div class="row"><button class="btn p" id="rp">${ic('print')} طباعة النتيجة PDF</button>${store.get('user') ? `<button class="btn ghost" id="rsave" type="button">${ic('check')} احفظها في سجلّي على هذا الجهاز</button>` : ''}<a class="btn o" href="#services">${ic('chat')} ناقش النتيجة في جلسة</a></div></div>`;
      requestAnimationFrame(() => $$('.bar i', box).forEach(b => { const w = b.style.width; b.style.width = '0'; requestAnimationFrame(() => b.style.width = w); }));
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const sv = $('#rsave'); if (sv) sv.onclick = () => { const hist = store.get('results') || []; hist.push(rec); store.set('results', hist.slice(-60)); hook('results', rec); sv.disabled = true; sv.textContent = 'حُفظت في سجلّك'; toast('حُفظت النتيجة على هذا الجهاز'); };
      $('#rp').onclick = () => printDoc(s.code, scaleSheet(s, { ans, user: u.first + ' ' + u.last, date: new Date().toLocaleDateString('ar-DZ'), html: resultHTML(s, r, true) }), s.slug + '-result');
    }, 'سجّل حساباً مجانياً وتابع المنصة للاطلاع على نتيجة ' + s.code + ' وطباعتها.');
  });
}
function showSafety() {
  const sf = $('#sf'); if (!sf || sf.innerHTML) return;
  sf.innerHTML = `<div class="safety" role="alert"><h3>${ic('shield', '')} أنت لست وحدك</h3><p>${esc(S.emergency)}</p>
    <div class="row"><a class="btn o" href="#services">${ic('chat')} اطلب جلسة نفسية</a></div>
    <p class="small muted" style="margin:10px 0 0">في الخطر الفوري: توجّه إلى أقرب مصلحة استعجالات أو أقرب مركز للصحة النفسية. الموقع لا يُبلغ الأخصائي بإجاباتك.</p></div>`;
}

V.mmpi = () => head('راسم بروفايل MMPI-2 والرمز الثنائي', '<a href="#library">المقاييس</a> / MMPI-2', 'أداة للمختصين: أدخل الدرجات التائية (T) المستخرجة من التصحيح الرسمي. لا يتضمّن الراسم بنود الاختبار المحمية.') +
  `<section class="band" style="padding-top:22px"><div class="wrap">
  <div class="card"><h3>مقاييس الصدق</h3><div class="mmgrid">${S.mmpi.validity.map(v => `<label>${v[0]} <span class="muted">${v[1]}</span><input class="in" type="number" min="20" max="120" data-k="${v[0]}" value="50"></label>`).join('')}</div>
  <h3 style="margin-top:16px">المقاييس الإكلينيكية (مصحّحة بـ K)</h3><div class="mmgrid">${S.mmpi.clinical.map(v => `<label>${v[0]} ${v[1]} <span class="muted small">${v[2]}</span><input class="in" type="number" min="20" max="120" data-k="${v[0]}" value="50"></label>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn ghost sm" id="mex">تعبئة مثال توضيحي</button><button class="btn p sm" id="mpr">${ic('print')} طباعة البروفايل A4</button></div></div>
  <div class="fig" style="margin-top:18px"><svg id="msv" role="img" aria-label="بروفايل MMPI-2"></svg></div>
  <div class="result" id="mres" style="margin-top:16px"></div>
  <p class="cite" style="margin-top:16px">${esc(S.mmpi.cite)}</p>
  <p class="note">القواعد المطبّقة: الرمز الثنائي = أعلى مقياسين إكلينيكيين (باستثناء 5 و0) عند T ≥ 65. مؤشرات الصدق إرشادية؛ يُرجع إلى الدليل الرسمي ومعايير السياق (عيادي، قضائي، توظيف).</p></div></section>`;
function mmpiCalc() {
  const val = k => +($(`[data-k="${k}"]`).value) || 0;
  const cl = S.mmpi.clinical.map(c => ({ n: c[0], a: c[1], t: val(c[0]) }));
  const el = cl.filter(c => !['5', '0'].includes(c.n)).sort((a, b) => b.t - a.t);
  const code = el[0].t >= 65 && el[1].t >= 65 ? el[0].n + '-' + el[1].n : el[0].t >= 65 ? 'Spike ' + el[0].n : 'لا رمز (WNL)';
  const fl = [];
  if (val('L') >= 65) fl.push('L مرتفع: احتمال تقديم صورة مثالية عن الذات'); if (val('F') >= 100) fl.push('F ≥ 100: احتمال إجابة عشوائية أو مبالغة في الأعراض — البروفايل قد يكون غير صالح');
  else if (val('F') >= 80) fl.push('F مرتفع: ضيق شديد أو مبالغة محتملة'); if (val('K') >= 65) fl.push('K مرتفع: دفاعية محتملة');
  return { cl, code, fl, v: S.mmpi.validity.map(v => ({ n: v[0], t: val(v[0]) })) };
}
function mmpiSVG(W, H, d) {
  const all = d.v.concat([{ n: '' }]).concat(d.cl.map(c => ({ n: c.n, t: c.t })));
  const pl = 40, pr = 16, pt = 16, pb = 36, x = i => W - pr - (i + .5) * (W - pl - pr) / all.length, y = t => pt + (120 - Math.max(20, Math.min(120, t))) / 100 * (H - pt - pb);
  let g = '';
  [30, 50, 65, 80, 100, 120].forEach(t => g += `<line x1="${pl}" x2="${W - pr}" y1="${y(t)}" y2="${y(t)}" stroke="${t === 65 ? '#F39200' : '#D6E6F5'}" stroke-width="${t === 65 ? 2 : 1}" ${t === 65 ? 'stroke-dasharray="6 4"' : ''}/><text x="${pl - 8}" y="${y(t) + 4}" font-size="11" fill="#4A5B6E" text-anchor="end">${t}</text>`);
  const line = (pts, c) => `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${pts.map(p => p.join(',')).join(' ')}"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fff" stroke="${c}" stroke-width="2.5"/>`).join('');
  g += line(d.v.map((v, i) => [x(i), y(v.t)]), '#6D2077');
  g += line(d.cl.map((c, i) => [x(i + 4), y(c.t)]), '#1B5E91');
  all.forEach((a, i) => { if (a.n) g += `<text x="${x(i)}" y="${H - 12}" font-size="12" font-weight="700" fill="#173B5C" text-anchor="middle">${a.n}</text>`; });
  return g;
}
after.mmpi = () => {
  const s = $('#msv'), draw = () => {
    if (!document.body.contains(s)) { ro.disconnect(); return; }
    const d = mmpiCalc(), W = s.clientWidth, H = s.clientHeight; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = mmpiSVG(W, H, d);
    $('#mres').innerHTML = `<b>الرمز الثنائي (Two-Point Code):</b> <span class="pill tone-o" dir="ltr">${esc(d.code)}</span>
      <p style="margin:10px 0 0">${d.fl.length ? d.fl.map(esc).join('<br>') : 'مؤشرات الصدق ضمن المدى المقبول.'}</p>
      <p class="small muted" style="margin:6px 0 0">المقاييس فوق 65: ${d.cl.filter(c => c.t >= 65).map(c => c.n + ' (' + c.a + ')').join('، ') || 'لا يوجد'}</p>`;
    return d;
  };
  const ro = new ResizeObserver(draw); ro.observe(s); $$('[data-k]').forEach(i => i.addEventListener('input', draw));
  $('#mex').onclick = () => { const ex = { L: 50, F: 66, K: 44, 1: 62, 2: 78, 3: 60, 4: 58, 5: 52, 6: 61, 7: 74, 8: 63, 9: 48, 0: 66 }; Object.keys(ex).forEach(k => $(`[data-k="${k}"]`).value = ex[k]); draw(); };
  $('#mpr').onclick = () => {
    const d = mmpiCalc(), svg = `<svg viewBox="0 0 700 300" width="100%" style="border:1px solid #D6E6F5;border-radius:8px">${mmpiSVG(700, 300, d)}</svg>`;
    printDoc('بروفايل MMPI-2', sheetHead('بروفايل MMPI-2 والرمز الثنائي', ['MMPI-2', 'البالغون 18+', 'تقدير المختص', 'درجات T']) + svg +
      `<h2>الدرجات</h2><table><tr>${d.v.concat(d.cl).map(c => `<th>${c.n}</th>`).join('')}</tr><tr>${d.v.concat(d.cl).map(c => `<td class="c">${c.t}</td>`).join('')}</tr></table>
      <div class="res"><b>الرمز الثنائي:</b> ${esc(d.code)}<br>${d.fl.map(esc).join('<br>') || 'مؤشرات الصدق ضمن المدى المقبول.'}</div><h2>المرجع</h2><div class="cite">${esc(S.mmpi.cite)}</div>`, 'mmpi2-profile');
  };
};

/* ---------- articles + Blogger sync ---------- */
let blogPosts = null, blogState = 'idle';
function loadBlog(done) {
  if (!S.bloggerUrl || blogState !== 'idle') return done();
  blogState = 'loading';
  const t = setTimeout(() => { blogState = 'fail'; done(); }, 9000);
  window.__twBlog = data => {
    clearTimeout(t);
    try {
      blogPosts = (data.feed.entry || []).map(e => ({
        title: e.title.$t, html: (e.content || e.summary || { $t: '' }).$t, date: (e.published.$t || '').slice(0, 10),
        url: ((e.link || []).find(l => l.rel === 'alternate') || {}).href || S.bloggerUrl, labels: (e.category || []).map(c => c.term)
      }));
      blogState = 'ok';
    } catch (x) { blogState = 'fail'; }
    done();
  };
  const sc = document.createElement('script');
  sc.src = S.bloggerUrl.replace(/\/$/, '') + '/feeds/posts/default?alt=json-in-script&max-results=50&callback=__twBlog';
  sc.onerror = () => { clearTimeout(t); blogState = 'fail'; done(); };
  document.body.appendChild(sc);
}
function cleanHTML(html) {
  const d = new DOMParser().parseFromString(html, 'text/html');
  $$('script,style,iframe,object,embed,form,link,meta', d).forEach(n => n.remove());
  $$('*', d).forEach(n => [...n.attributes].forEach(a => { const nm = a.name.toLowerCase(); if (nm.startsWith('on') || nm === 'style' || ((nm === 'href' || nm === 'src') && !/^https?:/i.test(a.value))) n.removeAttribute(a.name); }));
  $$('a', d).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  return d.body.innerHTML;
}
const PILLARS = [['جروح', 'جروح الطفولة الخمسة'], ['DSM', 'موسوعة الاضطرابات DSM-5-TR'], ['اضطراب', 'موسوعة الاضطرابات DSM-5-TR'], ['TCC', 'المدارس العلاجية'], ['CBT', 'المدارس العلاجية'], ['ACT', 'المدارس العلاجية'], ['EMDR', 'المدارس العلاجية'], ['APA', 'منهجية البحث وAPA 7'], ['بحث', 'منهجية البحث وAPA 7'], ['مقياس', 'منهجية البحث وAPA 7'], ['دراما', 'سايكو دراما']];
const pillarOf = p => { const hay = p.labels.join(' ') + ' ' + p.title; const m = PILLARS.find(x => hay.includes(x[0])); return m ? m[1] : (p.labels[0] || 'مقالات المدونة'); };
V.articles = () => head('الموسوعة النفسية والمقالات', 'الموسوعة', 'مقالات مبسّطة ومحكّمة علمياً: جروح الطفولة، الاضطرابات وفق DSM-5-TR، المدارس العلاجية، منهجية البحث، وسايكو دراما.') +
  `<section class="band" style="padding-top:22px"><div class="wrap"><div class="tags" id="cats"></div><div class="grid" id="arts" style="margin-top:14px"></div>
  <h2 style="margin-top:40px">سايكو دراما — فيديوهات قصيرة</h2>${S.videos.length ? `<div class="grid">${S.videos.map(v => `<a class="card" href="${esc(v.url)}" target="_blank" rel="noopener"><h3>${esc(v.title)}</h3><span class="tag">${esc(v.cat || '')}</span></a>`).join('')}</div>` : `<div class="card"><p style="margin:0">تُنشر الحلقات على <a href="${esc(B.instagram.url)}" target="_blank" rel="noopener" dir="ltr">${esc(B.instagram.handle)}</a> و<a href="${esc(B.tiktok.url)}" target="_blank" rel="noopener" dir="ltr">${esc(B.tiktok.handle)}</a>، وتُضاف هنا تباعاً.</p></div>`}</div></section>`;
after.articles = () => {
  let cat = '';
  const draw = () => {
    const local = S.articles.map(a => ({ id: a.id, title: a.title, cat: a.cat, color: a.color, local: true }));
    const remote = (blogPosts || []).filter(p => !/دراس(ة|ات) (ال)?حال/.test(p.labels.join(' ') + ' ' + p.title)).map((p, i) => ({ id: 'b' + i, title: p.title, cat: pillarOf(p), color: COLORS[i % 4], date: p.date }));
    const all = remote.concat(local), cats = [...new Set(all.map(a => a.cat))];
    $('#cats').innerHTML = [''].concat(cats).map(c => `<button class="btn sm ${c === cat ? 'p' : 'ghost'}" data-c="${esc(c)}">${esc(c || 'الكل')}</button>`).join('') + (blogState === 'loading' ? '<span class="tag">جارٍ مزامنة المدونة…</span>' : '');
    $('#arts').innerHTML = all.filter(a => !cat || a.cat === cat).map(a => `<button class="card c-${a.color}" data-a="${a.id}" style="text-align:right;font:inherit;cursor:pointer;border-top:4px solid var(--c)"><span class="tag c c-${a.color}">${esc(a.cat)}</span><h3 style="margin-top:10px">${esc(a.title)}</h3><span class="small muted">${a.date ? esc(a.date) + ' · من المدونة' : 'مقال أساسي'}</span></button>`).join('');
  };
  $('#cats').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; draw(); } };
  $('#arts').onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const id = b.dataset.a;
    if (id[0] === 'b') { const p = blogPosts[+id.slice(1)]; modal(`<span class="tag">${esc(pillarOf(p))}</span><h2 style="margin-top:10px">${esc(p.title)}</h2><div class="reader">${cleanHTML(p.html)}</div><p><a class="btn ghost sm" href="${esc(p.url)}" target="_blank" rel="noopener">اقرأ المقال على المدونة الأصلية</a></p>`, true); }
    else { const a = S.articles.find(x => x.id === id); modal(`<div class="row" style="justify-content:space-between"><span class="tag c c-${a.color}">${esc(a.cat)}</span>${window.TW && TW.readBtn ? TW.readBtn('#mb .reader') : ''}</div><h2 style="margin-top:10px">${esc(a.title)}</h2><div class="reader">${a.body.map(p => `<p>${esc(p)}</p>`).join('')}</div><p class="small muted">${esc(B.person)} — ${esc(B.title)}</p>`, true); }
  };
  draw(); loadBlog(draw);
};

/* ---------- tools ---------- */
V.tools = () => head('أدوات الطلاب والمختصين والجمهور', 'الأدوات') + `<section class="band"><div class="wrap grid">${[['breathe', 'wind', 'green', 'مُنظّم التنفّس والتأريض', '4-7-8 و5-4-3-2-1'], ['quiz', 'layers', 'purple', 'اختبار اكتشاف الذات', 'جروح الطفولة — نتيجة مجانية'], ['glossary', 'globe', 'blue', 'المسرد الإكلينيكي الثلاثي', S.glossary.length + ' مصطلحاً'], ['worksheets', 'doc', 'orange', 'أوراق عمل A4', 'مقابلة، سجل أفكار، صياغة حالة'], ['mmpi', 'pulse', 'purple', 'راسم MMPI-2', 'بروفايل ورمز ثنائي'], ['open-data', 'grid', 'blue', 'بيانات المقاييس المفتوحة', 'OSD JSON']].map(t => `<a class="card rv" href="#${t[0]}">${icBox(t[1], t[2])}<h3>${t[3]}</h3><p class="small muted">${t[4]}</p></a>`).join('')}</div></section>`;

V.glossary = () => head('المسرد الإكلينيكي: عربي – فرنسي – إنجليزي', '<a href="#tools">الأدوات</a> / المسرد', S.glossary.length + ' مصطلحاً أساسياً للطلبة والمختصين.') +
  `<section class="band" style="padding-top:22px"><div class="wrap"><input class="in" id="gq" placeholder="ابحث بأي لغة…" aria-label="بحث في المسرد" style="max-width:480px;margin-bottom:14px">
  <div class="scroll"><table class="stack2"><thead><tr><th>العربية</th><th>Français</th><th>English</th></tr></thead><tbody id="gb"></tbody></table></div></div></section>`;
after.glossary = () => {
  const draw = () => { const q = $('#gq').value.trim().toLowerCase(); $('#gb').innerHTML = S.glossary.filter(r => !q || r.join(' ').toLowerCase().includes(q)).map(r => `<tr><td data-l="العربية"><b>${esc(r[0])}</b></td><td data-l="Français" class="ltr">${esc(r[1])}</td><td data-l="English" class="ltr">${esc(r[2])}</td></tr>`).join(''); };
  $('#gq').addEventListener('input', draw); draw();
};

V.worksheets = () => head('أوراق عمل إكلينيكية قابلة للطباعة A4', '<a href="#tools">الأدوات</a> / أوراق العمل', 'نماذج تحمل هوية المنصة للاستعمال في الجلسات والتدريب.') +
  `<section class="band" style="padding-top:22px"><div class="wrap grid">${S.worksheets.map(w => `<div class="card c-${w.color}" style="border-top:4px solid var(--c)">${icBox('doc', w.color)}<h3>${esc(w.title)}</h3><p class="small muted">${w.rows ? w.rows.length + ' حقلاً' : w.table.length + ' أعمدة'}</p><button class="btn ghost sm" data-w="${w.id}">${ic('print')} طباعة A4</button></div>`).join('')}</div></section>`;
after.worksheets = () => $$('[data-w]').forEach(b => b.onclick = () => {
  const w = S.worksheets.find(x => x.id === b.dataset.w);
  let body = sheetHead(w.title, ['ورقة عمل', 'TCC', 'استعمال إكلينيكي', 'سرّي']);
  body += `<div class="fl"><b>الاسم:</b><span></span><b>التاريخ:</b><span></span><b>الجلسة:</b><span style="max-width:60px"></span></div>`;
  body += w.rows ? w.rows.map(r => `<h2>${esc(r)}</h2><div class="ln"></div>`).join('') : `<table style="margin-top:10px"><thead><tr>${w.table.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${'<tr>' + w.table.map(() => '<td style="height:110px"></td>').join('') + '</tr>'}`.repeat(1) + Array(4).fill('<tr>' + w.table.map(() => '<td style="height:110px"></td>').join('') + '</tr>').join('') + '</tbody></table>';
  printDoc(w.title, body, 'worksheet-' + w.id);
});

V.breathe = () => head('هدّئ نفسك الآن: تنفّس وتأريض', '<a href="#tools">الأدوات</a> / التنفّس', 'تمرينان قصيران لتخفيف حدّة القلق في اللحظة. توقّف إذا شعرت بدوار.') +
  `<section class="band" style="padding-top:22px"><div class="wrap grid two">
  <div class="card center"><h3>مُنظّم التنفّس</h3><div class="row" style="justify-content:center"><button class="btn sm p" data-m="478">4-7-8</button><button class="btn sm ghost" data-m="44">مربّع 4-4-4-4</button></div>
    <div class="pacer"><div class="o"></div><div class="in" id="pin"></div><div class="t" id="pt">ابدأ</div></div>
    <div class="row" style="justify-content:center"><button class="btn g" id="pgo">ابدأ التمرين</button><span class="small muted" id="pcy">الدورات: 0</span></div>
    <p class="small muted" style="margin-top:10px">4-7-8: شهيق 4 ثوانٍ، حبس 7، زفير 8. ابدأ بـ 4 دورات.</p></div>
  <div class="card"><h3>التأريض 5-4-3-2-1</h3><p class="small muted">اكتب ما تلاحظه حولك الآن. لا يُحفظ شيء.</p>
    ${[[5, 'أشياء تراها', 'blue'], [4, 'أشياء تلمسها', 'orange'], [3, 'أصوات تسمعها', 'green'], [2, 'روائح تشمّها', 'purple'], [1, 'شيء تتذوّقه أو جملة لطيفة لنفسك', 'blue']].map(s => `<div class="step5 c-${s[2]}"><div class="n">${s[0]}</div><div><b>${s[1]}</b><input class="in" style="margin-top:6px" aria-label="${s[1]}"></div></div>`).join('')}
  </div></div><div class="wrap"><div class="safety" style="margin-top:20px"><p style="margin:0">${esc(S.emergency)}</p></div></div></section>`;
let pTimer = null;
after.breathe = () => {
  let mode = '478', run = false, cyc = 0;
  const seq = { '478': [['شهيق', 4, 1.9], ['احبس', 7, 1.9], ['زفير', 8, 1]], '44': [['شهيق', 4, 1.9], ['احبس', 4, 1.9], ['زفير', 4, 1], ['احبس', 4, 1]] };
  const inn = $('#pin'), t = $('#pt');
  const step = (i, left) => {
    if (!run) return; const st = seq[mode][i];
    if (left === st[1]) { inn.style.transitionDuration = st[1] + 's'; inn.style.transform = `scale(${st[2]})`; }
    t.textContent = st[0] + ' ' + left;
    pTimer = setTimeout(() => { if (left > 1) step(i, left - 1); else { const ni = (i + 1) % seq[mode].length; if (ni === 0) $('#pcy').textContent = 'الدورات: ' + (++cyc); step(ni, seq[mode][ni][1]); } }, 1000);
  };
  const stop = () => { run = false; clearTimeout(pTimer); if (window.TW && TW.voice) TW.voice.stop(); inn.style.transitionDuration = '.6s'; inn.style.transform = 'scale(1)'; t.textContent = 'ابدأ'; $('#pgo').textContent = 'ابدأ التمرين'; };
  $('#pgo').onclick = () => { if (run) return stop(); run = true; cyc = 0; $('#pcy').textContent = 'الدورات: 0'; $('#pgo').textContent = 'إيقاف'; step(0, seq[mode][0][1]); };
  $$('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; $$('[data-m]').forEach(x => x.className = 'btn sm ' + (x === b ? 'p' : 'ghost')); stop(); });
};

/* ---------- self-discovery quiz funnel ---------- */
V.quiz = () => head('اختبار اكتشاف الذات: أيّ جروح الطفولة أقرب إليك؟', '<a href="#tools">الأدوات</a> / اكتشاف الذات', 'اختبار استكشافي ذاتي وليس تشخيصاً. 10 أسئلة بثلاث صيغ: اختيار قسري بين عبارتين، مواقف حياتية، وسلّم سلوكي متدرّج.') +
  `<section class="band" style="padding-top:22px"><div class="wrap" style="max-width:860px"><form id="qz">${S.quiz.map((q, i) => `<fieldset class="q" style="margin-inline:0"><h4><span>${i + 1}.</span>${esc(q.q)} <span class="tag" style="font-size:12px">${q.type === 'fc' ? 'اختيار قسري' : q.type === 'vg' ? 'موقف' : 'سلّم سلوكي'}</span></h4><div class="opts" style="grid-template-columns:${q.type === 'bars' ? 'repeat(auto-fit,minmax(min(100%,140px),1fr))' : '1fr'}">${(q.type === 'bars' ? q.anchors.map((a, k) => [a, k]) : q.a).map((o, k) => `<label class="opt"><input type="radio" name="z${i}" value="${k}"><span>${esc(o[0])}</span></label>`).join('')}</div></fieldset>`).join('')}
  <p class="err" id="qerr"></p><button class="btn pu" type="submit">${ic('check')} اكتشف النتيجة</button></form><div id="qres" style="margin-top:20px"></div></div></section>`;
after.quiz = () => {
  const t0 = Date.now(), tm = [];
  $('#qz').addEventListener('change', () => tm.push(Date.now() - t0));
  $('#qz').addEventListener('submit', e => {
    e.preventDefault();
    const a = S.quiz.map((_, i) => { const r = $(`[name=z${i}]:checked`); return r ? +r.value : null; });
    const miss = a.indexOf(null); if (miss > -1) return $('#qerr').textContent = 'يرجى الإجابة عن السؤال ' + (miss + 1) + '.';
    $('#qerr').textContent = '';
    const sc = { rej: 0, aba: 0, hum: 0, bet: 0, inj: 0 };
    S.quiz.forEach((q, i) => { if (q.type === 'bars') sc[q.w] += a[i] * .5; else sc[q.a[a[i]][1]] += 2; });
    const rank = S.wounds.map(w => ({ w, v: sc[w.k] })).sort((x, y) => y.v - x.v), top = rank[0].w, mx = Math.max(1, rank[0].v);
    const gaps = tm.slice(1).map((t, i) => t - tm[i]), fast = gaps.filter(g => g < 900).length / Math.max(1, gaps.length);
    const bars = S.wounds.map(w => [w, sc[w.k]]);
    $('#qres').innerHTML = `<div class="result"><span class="kicker">النتيجة المجانية</span><h2>الجرح الأقرب إليك الآن: <span style="color:${HEX[top.color]}">${esc(top.name)}</span></h2>
      <p>قناعه الشائع: <b>${esc(top.mask)}</b>. ${esc(top.line)}</p>
      <div class="subs">${bars.map(([w, v]) => `<div><div class="lbl"><span>${esc(w.name)}</span></div><div class="bar"><i style="width:${Math.round(v / mx * 100)}%;background:${HEX[w.color]}"></i></div></div>`).join('')}</div>
      <p class="small muted">مؤشر صدق الاستجابة: ${Math.max(0, 100 - Math.round(fast * 50))}% · نتيجة استكشافية؛ الجروح لغة وصفية لفهم الذات وليست تشخيصاً.</p></div>
      <div class="card" style="margin-top:16px;border:2px solid var(--purple)"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${ic('lock', '')} الكرّاسة الشخصية الكاملة (12 صفحة PDF)</h3><span class="tag c c-purple">مدفوع</span></div>
        <div class="locked" aria-hidden="true"><p>تحليل مفصّل لكيفية تشكّل القناع، المواقف المُثيرة، أثره على العلاقات، وخطة تمارين TCC وACT لثمانية أسابيع…</p></div>
        <p>تتضمّن: تحليلاً لنتيجتك، تمارين عملية، وخطة متابعة. ويمكنك أيضاً اقتناء <b>سلسلة أدلة جروح الطفولة الستة</b> (الكتيّب الشامل + كتيّب لكل جرح).</p>
        ${payBlock()}
        <button class="btn pu" type="button" data-contact="${esc(`مرحباً، أريد الكرّاسة الشخصية الكاملة (12 صفحة) لاختبار جروح الطفولة.\nنتيجتي: ${top.name}\nالاسم: …\nوسيلة الدفع: BaridiMob / RedotPay\nأرجو تزويدي بالسعر، وسأرسل وصل الدفع بعد إتمام العملية.`)}">${ic('chat')} اطلب الكرّاسة</button>
        <p class="small muted" style="margin-top:10px">السعر يُؤكَّد عبر واتساب. الضغط على الزر لا يعني إتمام الدفع؛ تُرسَل الكرّاسة بعد التحقق من الوصل. لا نطلب منك أبداً كلمات السر أو رموز OTP.</p></div>`;
    $('#qres').scrollIntoView({ behavior: 'smooth' }); wireCopy($('#qres'));
  });
};
function payBlock(session) {
  return `<div class="card" style="margin:12px 0;padding:12px 14px"><b>${ic('lock', '')} وسائل الدفع: BaridiMob · RedotPay</b><p class="small" style="margin:6px 0 0">تفاصيل الدفع تُرسَل إليك في رسالة خاصة بعد طلبك، ولا تُنشر على الموقع.</p></div>
  ${session ? `<p class="small">بعد الدفع، <a href="${esc(S.payment.receipt)}" target="_blank" rel="noopener">أرسل الوصل عبر واتساب</a>.</p>` : `<p class="small">بعد الدفع، أرسل الوصل في رسالة خاصة على <a href="${IG_DM}" target="_blank" rel="noopener">إنستغرام</a>.</p>`}`;
}
function wireCopy(r) { $$('[data-copy]', r).forEach(b => b.onclick = () => copyText(b.dataset.copy)); }

/* ---------- services (prices hidden until request) ---------- */
const nf = n => Number(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ',');
const fxp = dzd => { const F = S.fx || {}; return F.usd ? `≈ ${Math.round(dzd / F.usd)} $ · ${Math.round(dzd / F.eur)} €` : ''; };
const priceBox = p => `<div class="pbox">${p.old ? `<s>${nf(p.old)} دج</s>` : ''}<b>${nf(p.dzd)} <small>دج</small></b>${p.old ? `<span class="save">وفّر ${nf(p.old - p.dzd)} دج</span>` : ''}<em>${p.usd ? `${p.usd} $ · ${p.eur} € <small>(للدفع من خارج الجزائر)</small>` : fxp(p.dzd)}</em></div>`;
V.services = () => {
  const lead = store.get('lead');
  return head('الجلسات النفسية والباقات', 'الجلسات والباقات', `جلسات العلاج المعرفي السلوكي (TCC) وEMDR مع ${esc(B.person)}، أونلاين حالياً.`) +
    `<section class="band" style="padding-top:22px"><div class="wrap"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${S.packages.map(p => `<div class="card rv c-${p.color}" style="border-top:5px solid var(--c)">${icBox(p.id === 'single' ? 'chat' : 'layers', p.color)}<h3>${esc(p.name)}</h3>
      <ul class="dsm">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div style="margin:14px 0">${priceBox(p)}</div>
      <button class="btn o" data-pk="${p.id}">${ic('chat')} احجز موعدك</button></div>`).join('')}</div>
    <div id="pay">${lead ? `<div class="card" style="margin-top:22px"><h3>حسابات الدفع الرسمية</h3>${payBlock(true)}<p class="small muted" style="margin:0">الضغط على زر الحجز لا يعني إتمام الدفع؛ يُؤكَّد الموعد بعد التحقق من الوصل. لا نطلب منك أبداً كلمات السر أو رموز OTP.</p></div>` : ''}</div>
    <div class="grid two" style="margin-top:26px"><div class="card c-sage app sage">${icBox('leaf', 'sage')}<h3>خرجات علاجية في الطبيعة</h3><p class="small">مجموعات صغيرة في المداغ وسانتا كروز وكاب فالكون مع تقييم أولي للملاءمة.</p><a class="btn g sm" href="#apps">اكتشف PSY SORTIE</a></div>
    <div class="safety" style="margin:0"><h3>في حالة الخطر</h3><p style="margin:0">${esc(S.emergency)}</p></div></div></div></section>`;
};
after.services = () => {
  wireCopy(document);
  $$('[data-pk]').forEach(b => b.onclick = () => {
    const p = S.packages.find(x => x.id === b.dataset.pk), pr = store.get('profile') || {}, ld = store.get('lead') || {};
    const m = modal(`<h2>${esc(p.name)} — ${nf(p.dzd)} دج</h2><p class="muted">اكتب بياناتك لحجز موعدك، ونتواصل معك لتأكيده.</p>
      <form id="lf" novalidate><label class="f" for="ln">الاسم واللقب</label><input class="in" id="ln" required autocomplete="name" value="${esc(pr.name || ld.name || '')}">
      <div class="grid two" style="gap:0 12px"><div><label class="f" for="le">البريد الإلكتروني</label><input class="in" id="le" type="email" required dir="ltr" autocomplete="email" placeholder="name@example.com" value="${esc(pr.email || ld.email || '')}"></div>
      <div><label class="f" for="lp">رقم الهاتف (واتساب)</label><input class="in" id="lp" type="tel" required dir="ltr" placeholder="0770 00 00 00" autocomplete="tel" value="${esc(ld.phone || '')}"></div></div>
      <div class="grid two" style="gap:0 12px"><div><label class="f" for="lt">نوع الجلسة</label><select class="in" id="lt"><option>أونلاين</option><option>حضورية بالعيادة (بعد عيد الفطر)</option></select></div>
      <div><label class="f" for="la">الفئة العمرية</label><select class="in" id="la"><option value="adult">بالغ (+18)</option><option value="teen">مراهق (13–17)</option><option value="child">طفل (6–12)</option></select></div></div>
      <label class="chk"><input type="checkbox" id="lacc" checked><span>أنشئ لي «مساحتي العلاجية» على المنصة ليجهّز لي الأخصائي فيها تماريني وبرنامجي العلاجي.</span></label>
      <p class="note">نستعمل بياناتك فقط للتواصل بخصوص موعدك وبرنامجك.</p><p class="err" id="lerr"></p><button class="btn o" type="submit">${ic('check')} احجز موعدي</button></form>`);
    $('#lf', m).addEventListener('submit', e => {
      e.preventDefault(); const name = $('#ln', m).value.trim(), email = $('#le', m).value.trim(), phone = $('#lp', m).value.replace(/[^\d+]/g, ''), type = $('#lt', m).value, age = $('#la', m).value;
      if (name.length < 2) return $('#lerr', m).textContent = 'يرجى كتابة الاسم واللقب.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return $('#lerr', m).textContent = 'البريد الإلكتروني غير صحيح.';
      if (phone.replace('+', '').length < 9) return $('#lerr', m).textContent = 'رقم الهاتف غير صحيح.';
      const lead = { name, email, phone, pkg: p.name, price: nf(p.dzd) + ' دج' + (p.usd ? ` / ${p.usd} $ / ${p.eur} €` : ''), type, at: new Date().toISOString() }; store.set('lead', lead);
      if ($('#lacc', m).checked && !(store.get('profile') || {}).age) { const now = new Date(); store.set('profile', Object.assign({}, store.get('profile') || {}, { name, email, phone, age, concern: 'grow', via: 'booking', at: now.toISOString(), subscriptionTier: 'free_trial_month_1', trialStart: now.toISOString(), trialEnd: new Date(+now + 30 * 864e5).toISOString() })); hook('register', { kind: 'client-signup', via: 'booking', name, email, phone, age }); }
      hook('bookings', Object.assign({ type: 'package-request' }, lead));
      const msg = `مرحباً، أريد حجز موعد.\n\nالباقة: ${p.name} (${nf(p.dzd)} دج${p.usd ? ` · ${p.usd} $ · ${p.eur} €` : ''})\nنوع الجلسة: ${type}\nالاسم: ${name}\nالبريد: ${email}\nالهاتف: ${phone}\n\nأرجو تأكيد الموعد وتفاصيل الدفع، وتجهيز برنامجي في مساحتي على المنصة.`;
      m.querySelector('#lf').outerHTML = `<div class="center"><div class="okb">${ic('check')}</div><h3>طلبك جاهز يا ${esc(name.split(' ')[0])}</h3><p class="small">اضغط لإرساله، ونتواصل معك لتأكيد الموعد. بعد الجلسة الأولى يجهّز لك الأخصائي برنامجك في «مساحتي العلاجية».</p>
        <div class="row" style="justify-content:center"><a class="btn o" href="${wa(msg)}" target="_blank" rel="noopener">${ic('wa')} أرسل طلب الحجز</a><a class="btn ghost" href="#me" data-close>مساحتي العلاجية</a></div></div>`;
      $$('[data-close]', m).forEach(x => x.onclick = () => closeModal());
      window.TW.sfx && window.TW.sfx('chime'); const el = $('#pay'); if (el) { el.innerHTML = `<div class="card" style="margin-top:22px"><h3>حسابات الدفع الرسمية</h3>${payBlock(true)}<p class="small muted" style="margin:0">الضغط على زر الحجز لا يعني إتمام الدفع؛ يُؤكَّد الموعد بعد التحقق من الوصل. لا نطلب منك أبداً كلمات السر أو رموز OTP.</p></div>`; wireCopy(el); }
    });
  });
};

/* ---------- applied guide 2026 ---------- */
function bookCover() {
  const G = S.guide;
  if (G.cover) return `<img src="${esc(G.cover)}" alt="${esc(G.title)}" style="max-width:340px;width:100%;display:block;margin:auto;border-radius:8px 18px 18px 8px;box-shadow:-12px 18px 40px rgba(27,94,145,.18)">`;
  return `<div class="book" role="img" aria-label="${esc(G.title)}"><div class="bars">${COLORS.map(c => `<i style="background:${HEX[c]}"></i>`).join('')}</div>
    <div><div class="small muted" style="font-weight:600">Tabti Psy Wellness · ${esc(G.edition)}</div><div style="font:800 28px/1.2 var(--disp);color:var(--navy);margin:10px 0">${esc(G.title)}</div><div class="small">${G.parts.length - 1} جزءاً · ${G.pages} صفحة</div></div>
    <div class="small"><b>${esc(B.person)}</b><br><span class="muted">${esc(B.title)}</span></div></div>`;
}
V['guide-2026'] = () => {
  const G = S.guide, chs = G.parts.reduce((a, p) => a + p[2].length, 0);
  return head(esc(G.title) + ' — ' + esc(G.edition), 'الإصدارات', esc(G.lead)) +
    `<section class="band" style="padding-top:22px"><div class="wrap grid two" style="align-items:start">
    <div class="rv">${bookCover()}
      <div class="card" style="margin-top:22px"><div class="tags"><span class="tag c c-blue">${G.pages} صفحة</span><span class="tag c c-orange">${G.parts.length - 1} جزءاً + ملحق</span><span class="tag c c-green">${chs} فصلاً</span><span class="tag c c-purple">متاح</span></div>
        <p class="small"><b>لمن؟</b> ${esc(G.audience)}</p>
        <div style="margin:10px 0">${G.price ? `<div class="price c-purple">${esc(G.price)}</div>` : '<span class="hidden-price">السعر عند الطلب عبر واتساب</span>'}</div>
        <button class="btn pu" type="button" data-contact="${esc(`مرحباً، أريد اقتناء «${G.title} — ${G.edition}».\n\nالاسم: …\nالبلد: …\nالصفة: (أخصائي / طالب / متربص)\nوسيلة الدفع: BaridiMob / RedotPay\n\nأرجو تزويدي بالسعر وتفاصيل الدفع وإجراءات تأكيد الطلب.\nسأرسل وصل الدفع بعد إتمام العملية.`)}">${ic('chat')} اطلب الدليل</button>
        <p class="small muted" style="margin-top:10px">يُرسَل الدليل بعد التحقق من وصل الدفع.</p></div></div>
    <div class="rv"><h2>ما الذي ستجده داخله؟</h2><ul class="dsm" style="margin-bottom:22px">${G.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
      <h2>فهرس المحتويات</h2>${G.parts.map((p, i) => `<details class="part"${i < 2 ? ' open' : ''}><summary><span>${esc(p[0])}</span><b>ص ${p[1]}</b></summary>${p[2].map(c => `<div class="ch"><span><b style="color:var(--purple)">الفصل ${esc(c[0])}:</b> ${esc(c[1])}</span><b>${c[2]}</b></div>`).join('')}</details>`).join('')}</div></div></section>`;
};

/* ---------- open science data ---------- */
function osd() {
  return { schema: 'tabti-wellness-osd/1.0', generated: new Date().toISOString().slice(0, 10), publisher: 'Tabti Psy Wellness — ' + B.person, eligibleLicenses: ['Public Domain', 'CC BY'],
    scales: S.scales.map(s => ({ slug: s.slug, code: s.code, name_ar: s.name, name_en: s.en, domain: s.domain, age_min: s.age[0], age_max: s.age[1], informant: s.informant, items: hasItems(s) ? s.items.length : s.n, license: s.license, open_ingest: !!s.osd, citation_apa7: s.cite, dsm5_frame: s.dsm, page: 'scales/' + s.slug + '-pdf.html' })) };
}
V['open-data'] = () => head('بيانات المقاييس المفتوحة (OSD JSON)', '<a href="#tools">الأدوات</a> / البيانات المفتوحة', 'بيانات وصفية منظّمة لكل مقياس، جاهزة للإدراج الآلي في منصات العلم المفتوح (OpenScales / OSF / Make.com). يُعلَّم للإدراج المفتوح فقط ما ترخيصه ملكية عامة أو CC BY.') +
  `<section class="band" style="padding-top:22px"><div class="wrap"><div class="row" style="margin-bottom:12px"><button class="btn p" id="ocp">${ic('copy')} نسخ JSON</button><span class="tag c c-green">${S.scales.filter(s => s.osd).length} مقياساً مؤهّلاً للإدراج المفتوح</span></div>
  <pre class="cite" style="max-height:60vh;overflow:auto;white-space:pre">${esc(JSON.stringify(osd(), null, 2))}</pre></div></section>`;
after['open-data'] = () => $('#ocp').onclick = () => copyText(JSON.stringify(osd(), null, 2));

/* ---------- router ---------- */
function route() {
  const h = (location.hash || '#home').slice(1) || 'home';
  let html, fn;
  if (h.startsWith('scale-') && scaleBy(h.slice(6))) { const s = scaleBy(h.slice(6)); html = scaleView(s); fn = () => { wireAdhd(); $('#pblank').onclick = () => printDoc(s.code, scaleSheet(s), s.slug); $('#pcite').onclick = () => copyText(s.cite); }; document.title = s.code + ' — ' + s.name + ' | Tabti Psy Wellness'; }
  else if (h.startsWith('test-') && scaleBy(h.slice(5)) && hasItems(scaleBy(h.slice(5)))) { const s = scaleBy(h.slice(5)); html = testView(s); fn = () => wireTest(s); document.title = 'اختبار ' + s.code + ' أونلاين | Tabti Psy Wellness'; }
  else if (V[h]) { html = V[h](); fn = after[h]; document.title = (h === 'home' ? 'Tabti Psy Wellness — ' + B.person : ($('h1', new DOMParser().parseFromString(html, 'text/html')) || {}).textContent + ' | Tabti Psy Wellness'); }
  else { html = V.home(); fn = null; }
  clearTimeout(pTimer); closeModal(); if (window.TW && TW.sfx && route.ran) TW.sfx('whoosh'); route.ran = true; if (window.TW && TW.onRoute) TW.onRoute(h);
  const m = $('#main'); m.style.animation = 'none'; m.offsetHeight; m.style.animation = ''; m.innerHTML = html;
  $$('#nav a').forEach(a => a.classList.toggle('on', h === a.dataset.r || (a.dataset.r === 'library' && /^(scale|test)-|^mmpi$/.test(h)) || (a.dataset.r === 'tools' && ['breathe', 'quiz', 'glossary', 'worksheets', 'open-data'].includes(h))));
  window.scrollTo(0, 0);
  if (fn) fn();
  reveal();
}
let io = null;
function reveal() {
  const els = $$('.rv:not(.in)');
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; const sib = [...el.parentElement.children].filter(x => x.classList.contains('rv')); el.style.transitionDelay = Math.min(sib.indexOf(el), 6) * 70 + 'ms'; el.classList.add('in'); $$('.bar i[data-w]', el).forEach(b => b.style.width = b.dataset.w + '%'); io.unobserve(el); } }), { threshold: .12 });
  els.forEach(e => io.observe(e));
}
window.addEventListener('hashchange', route);
window.TW = { contact, IG_DM, S, B, $, $$, esc, wa, ic, icBox, head, modal, closeModal, requireUser, printDoc, sheetHead, store, hook, toast, copyText, COLORS, HEX, V, after, scaleBy, payBlock, wireCopy, route, hasItems, ageShort, get dl() { return dl; } };
window.TW.start = () => { chrome(); route(); };
}
