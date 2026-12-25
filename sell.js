/* «اطلب منتجك الرقمي» (Dec 2026). Walid's rule:
   - every exercise / sheet: print it, or a FREE fillable PDF (10 pages at most) from assets/pdf/ and assets/ib/
   - the interactive HTML version, programmes and protocols: PAID, ordered by message; files are sent by hand after payment is checked
   PRICES: write a number (دج) when decided; null = the price is given in the reply, before any payment.
   Not sold: licensed scales, EMDR and first-aid tools. Calming exercises (CALM) stay free only. */
(function () {
const T = window.TW; if (!T) return;
const { V, after, esc, ic, $ } = T;
const PRICES = { sheet: null, booklet: null, program: null, protocol: null };
const KIND = { sheet: 'تمرين / ورقة', booklet: 'كتيّب', program: 'برنامج', protocol: 'بروتوكول' };
const CALM = ['do-breath46', 'do-box', 'do-ground', 'do-stop', 'ex-dbt-tipp'];
const S = T.S, fmt = n => Number(n).toLocaleString('en-US') + ' دج';

/* ---- the products: route → {t, k kind, pdf[]} ---- */
const P = {};
const add = (r, t, k, pdf) => { if (V[r] || /^ws-/.test(r)) P[r] = { r, t, k, pdf: pdf || [] }; };
((window.TW_EX || {}).EX || []).forEach(e => add('ex-' + e.key, e.title, 'sheet', [`assets/pdf/ex-${e.key}.pdf`]));
((window.ACTS || {}).list || []).forEach(a => add('do-' + a.id, a.t, 'sheet', [`assets/pdf/do-${a.id}.pdf`]));
(S.worksheets || []).forEach(w => add('ws-' + w.id, w.title, 'sheet', [`assets/pdf/ws-${w.id}.pdf`]));
(window.TW_IB || []).forEach(b => add('ib-' + b.id, b.title, 'booklet', [`assets/ib/${b.id}.pdf`]));
if (window.BKR && window.TW_PD) BKR.list().forEach(id => add('bk-' + id, 'مخطّط التعافي: ' + ((TW_PD.byId(id) || {}).n || id), 'booklet'));
const ib = p => (window.TW_IB || []).filter(b => b.prog === p).map(b => `assets/ib/${b.id}.pdf`);
[['anx', 'برنامج القلق ونوبات الهلع'], ['adhd', 'برنامج فرط الحركة وتشتّت الانتباه'], ['pr', 'برنامج التعافي من الإباحية'], ['sub', 'برنامج التعافي من المخدّرات'], ['bac', 'برنامج الباك والبيام'], ['wounds-map', 'خريطة جروح الطفولة التفاعلية'], ['relax', 'برنامج الاسترخاء'], ['art', 'أوراق العلاج بالفن']].forEach(([r, t]) => add(r, t, 'program', r === 'adhd' ? [] : ib(r)));
[['cbt', 'بروتوكول العلاج المعرفي السلوكي CBT'], ['dbt', 'بروتوكول العلاج الجدلي السلوكي DBT'], ['act', 'بروتوكول القبول والالتزام ACT'], ['schema', 'بروتوكول العلاج بالمخططات'], ['ba', 'بروتوكول التنشيط السلوكي']].forEach(([r, t]) => add(r, t, 'protocol'));
(window.TW_WB || []).filter(w => w.kind !== 'pro').forEach(w => add('wb-' + w.id, w.title, 'booklet'));
const paid = p => !CALM.includes(p.r);
const price = p => PRICES[p.k] ? fmt(PRICES[p.k]) : '';

/* ---- free PDF: save and print ---- */
const inClaude = () => !!(window.claude && window.claude.use);
const C = window.TWC;
const docId = u => (/assets\/ib\//.test(u) ? 'ib-' : '') + u.split('/').pop().replace(/\.pdf$/, '');
async function save(u, print) {
  /* Walid's rule: printing and PDF are free, with a free account */
  let me = null; try { me = C && await C.me(); } catch (e) { }
  if (!me) { try { sessionStorage.setItem('tw_after_login', (location.hash || '#digital')); } catch (e) { }
    return T.modal(`<h2>حساب مجاني للطباعة</h2><p>الطباعة وملفات PDF مجانية. افتح حساباً في دقيقة، ثم نعيدك إلى ورقتك مباشرة.</p><div class="row"><a class="btn p" href="#account" id="dgacc">${ic('user')} افتح حساباً أو سجّل الدخول</a></div>`); }
  if (C.logDoc) C.logDoc(docId(u), print ? 'print' : 'pdf').catch(() => { });
  const name = 'tabti-' + u.split('/').pop();
  if (inClaude()) {
    try { const b = await (await fetch(u)).blob(), d = await window.claude.use('downloads'); await d.save({ filename: name, data: new Blob([b], { type: 'application/pdf' }) }); return T.toast(print ? 'تم التحميل ✓ افتح الملف واختر «طباعة»' : 'تم التحميل ✓ الورقة قابلة للملء'); }
    catch (e) { return T.toast('لم يكتمل التحميل. جرّب مرة أخرى'); }
  }
  if (print) { let f = $('#dg-pf'); if (f) f.remove(); f = document.createElement('iframe'); f.id = 'dg-pf'; f.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;border:0'; f.src = u;
    f.onload = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { location.href = u; } }; document.body.appendChild(f); return; }
  const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
}

/* ---- order ---- */
function order(ids) {
  const L = ids.map(i => P[i]).filter(p => p && paid(p)); if (!L.length) return;
  const all = L.every(price), sum = all ? fmt(L.reduce((n, p) => n + PRICES[p.k], 0)) : '';
  const m = T.modal(`<h2>اطلب منتجك الرقمي</h2><p class="muted">نسخة HTML تفاعلية: تُملأ على الهاتف أو الحاسوب، وتُحفظ الإجابات على جهازك.</p><ul>${L.map(p => `<li>${esc(p.t)}${price(p) ? ' · ' + price(p) : ''}</li>`).join('')}</ul>
    <p><b>السعر:</b> ${sum || 'يصلك في الردّ قبل أي دفع.'}</p>
    <form id="dgf" novalidate><label class="f" for="dgn">الاسم</label><input class="in" id="dgn" autocomplete="name"><label class="f" for="dgc">البلد</label><input class="in" id="dgc" value="الجزائر">
    <label class="f" for="dgm">وسيلة الدفع</label><select class="in" id="dgm">${(S.payMethods || []).map(p => `<option>${esc(p)}</option>`).join('')}</select>
    <p class="note small">الطلب لا يعني الدفع: تصلك تفاصيل الدفع، ثم ترسل الوصل، وبعد التحقق منه تستلم ملفك. لا نطلب أبداً كلمة سر أو رمز OTP.</p><p class="err" id="dge" role="alert"></p>
    <button class="btn g" type="submit">${ic('check')} جهّز رسالة الطلب</button></form>`);
  $('#dgf', m).onsubmit = e => { e.preventDefault(); const n = $('#dgn', m).value.trim(); if (n.length < 2) return $('#dge', m).textContent = 'يرجى كتابة الاسم.';
    const msg = `مرحباً، أريد اقتناء منتج رقمي (نسخة HTML تفاعلية).\n\nالاسم: ${n}\nالبلد: ${$('#dgc', m).value.trim()}\nالمنتج المختار:\n${L.map(p => '- ' + p.t).join('\n')}\nالعدد: ${L.length}\nالسعر: ${sum || 'أرجو إعلامي بالسعر'}\nوسيلة الدفع: ${$('#dgm', m).value}\n\nأرجو تزويدي بتفاصيل الدفع وإجراءات تأكيد الطلب.\n\nسأرسل وصل الدفع بعد إتمام العملية.`;
    if (C && C.logDoc) ids.forEach(i => C.logDoc(i, 'order').catch(() => { }));
    T.hook && T.hook('leads', { kind: 'order', name: n, product: 'html:' + ids.join(',') }); T.closeModal(); T.contact(msg, 'اطلب منتجك الرقمي'); };
}

const CSS = `<style id="dg-css">.dg{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;background:#fff;border:1px solid var(--line);border-inline-start:5px solid #F39200;border-radius:18px;padding:14px 16px}.dg h2{margin:0;font-size:19px}.dg p{margin:2px 0 0;font-size:15px;color:var(--mut)}.dg .row{gap:8px}
.dg-f{width:100%;max-width:520px;display:block;margin:0 auto 14px}.dg-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px;margin-bottom:26px}
.dg-c{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:14px}.dg-c h3{margin:0;font-size:16.5px;line-height:1.5}.dg-c h3 a{color:inherit;text-decoration:none}.dg-c .row{gap:8px;margin-top:auto}
.dg-c label{display:flex;gap:8px;align-items:center;min-height:44px;font-weight:700;cursor:pointer}.dg-c input{width:20px;height:20px;accent-color:#1F2F5C;flex:none}
.dg-b{position:sticky;bottom:84px;z-index:20;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:#1F2F5C;color:#fff;border-radius:16px;padding:10px 16px;max-width:620px;margin:0 auto}.dg-b[hidden]{display:none}</style>`;
const pdfBtns = p => p.pdf.length ? `<button class="btn ghost sm" type="button" data-dgprint="${p.pdf[0]}">${ic('print')} ${p.k === 'sheet' ? 'اطبع النشاط' : 'اطبع'}</button><button class="btn ghost sm" type="button" data-dgpdf="${p.pdf[0]}">${ic('doc')} PDF مجاني للملء</button>` : '';
const strip = p => `${CSS}<section class="band" style="padding:14px 0 0"><div class="wrap"><div class="dg"><div><h2>اطلب منتجك الرقمي</h2><p>${p.pdf.length ? (p.k === 'sheet' ? 'الورقة مجانية مع حساب مجاني: اطبعها أو املأها PDF.' : 'نسخة PDF مجانية من 10 صفحات، مع حساب مجاني.') + (paid(p) ? ' والنسخة التفاعلية HTML بمقابل.' : '') : 'نسخة تفاعلية HTML بمقابل، تبقى معك على جهازك.'}</p></div><div class="row">${pdfBtns(p)}${paid(p) ? `<button class="btn o sm" type="button" data-dgbuy="${p.r}">${ic('check')} اطلب نسخة HTML</button>` : ''}</div></div></div></section>`;
const list = `${CSS}<section class="band" style="padding:14px 0 0"><div class="wrap"><div class="dg"><div><h2>اطلب منتجك الرقمي</h2><p>كل ورقة: طباعة وPDF مجاني، أو نسخة تفاعلية HTML بمقابل.</p></div><a class="btn o sm" href="#digital">تصفّح المنتجات الرقمية</a></div></div></section>`;
/* after the page head, otherwise at the end */
const put = (h, x) => { const i = h.indexOf('class="phead"'), j = i < 0 ? -1 : h.indexOf('</section>', i); return j < 0 ? h + x : h.slice(0, j + 10) + x + h.slice(j + 10); };
Object.values(P).forEach(p => { const o = V[p.r]; if (o) V[p.r] = (...a) => put(o(...a), strip(p)); });
['exercises', 'activities', 'worksheets', 'ib', 'workbooks', 'booklets', 'shelf', 'offers'].forEach(r => { const o = V[r]; if (o) V[r] = (...a) => put(o(...a), list); });

/* ---- #digital: everything in one place ---- */
const GR = [['sheet', 'تمارين وأوراق عمل'], ['booklet', 'كتيّبات ودفاتر'], ['program', 'برامج'], ['protocol', 'بروتوكولات للمختصين']];
let cart = new Set();
const cards = q => GR.map(([k, n]) => { const L = Object.values(P).filter(p => p.k === k && (!q || p.t.includes(q))); return L.length ? `<h2>${n}</h2><div class="dg-g">${L.map(p => `<article class="dg-c"><h3>${/^ws-/.test(p.r) ? esc(p.t) : `<a href="#${p.r}">${esc(p.t)}</a>`}</h3>${paid(p) ? `<label><input type="checkbox" data-dgc="${p.r}"${cart.has(p.r) ? ' checked' : ''}> نسخة HTML ${price(p) || 'بمقابل'}</label>` : '<span class="small muted">مجاني</span>'}<div class="row">${pdfBtns(p)}</div></article>`).join('')}</div>` : ''; }).join('') || '<p class="muted">لا توجد نتيجة. جرّب كلمة أخرى.</p>';
V.digital = () => CSS + T.head('اطلب منتجك الرقمي', 'المنتجات الرقمية', 'اطبع أي ورقة أو املأها PDF مجاناً بحساب مجاني. وللنسخة التفاعلية HTML، علّم ما تريد واطلبه في رسالة واحدة.') +
  `<section class="band" style="padding-top:18px"><div class="wrap"><label class="f" for="dgq" style="text-align:center">ابحث عن تمرين أو كتيّب</label><input class="in dg-f" id="dgq" type="search" placeholder="مثال: القلق"><div id="dgl"></div><div class="dg-b" id="dgb" hidden><span id="dgt"></span><button class="btn o sm" type="button" id="dgo">${ic('check')} اطلب المختار</button></div>
  <p class="note" style="margin-top:18px">مواد تثقيفية وتدريبية، وليست تشخيصاً ولا بديلاً عن مختص.</p></div></section>`;
after.digital = () => { const q = $('#dgq'), l = $('#dgl'), bar = () => { $('#dgb').hidden = !cart.size; $('#dgt').textContent = 'اخترت: ' + cart.size; };
  const draw = () => { l.innerHTML = cards(q.value.trim()); }; q.oninput = draw; draw(); bar();
  l.onchange = e => { const r = e.target.dataset.dgc; if (!r) return; e.target.checked ? cart.add(r) : cart.delete(r); bar(); }; $('#dgo').onclick = () => order([...cart]); };

document.addEventListener('click', e => { const b = e.target.closest('[data-dgpdf],[data-dgprint],[data-dgbuy],a[href^="assets/ib/"][download]'); if (!b) return; e.preventDefault();
  if (b.dataset.dgbuy) order([b.dataset.dgbuy]); else save(b.dataset.dgpdf || b.dataset.dgprint || b.getAttribute('href'), !!b.dataset.dgprint); });
T.digital = P;
})();
