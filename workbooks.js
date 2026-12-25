/* «الدفاتر والبروتوكولات العلاجية» — paid workbooks sold as one bundle each (Word + PDF fillable + interactive HTML).
   Data: workbooks-pub.js (window.TW_WB, summary + preview images only; the files are delivered after payment).
   To add a workbook: build it in tw/ocd (same block format), regenerate workbooks-pub.js, set its price. */
{
const T = window.TW, L = window.TW_WB;
if (T && L) {
const $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, head = T.head;
const fmt = v => (+v).toLocaleString('fr-DZ').replace(/\s/g, ',') + ' دج';
const KIND = { client: ['دفتر للمراجع', 'c-green'], pro: ['بروتوكول للمختص', 'c-purple'] };
const FORMATS = [['Word قابل للملء', 'جداول كبيرة تكتب فيها مباشرة ومربّعات تُعلَّم'], ['PDF قابل للملء', 'يُملأ على الهاتف بقارئ PDF أو يُطبع'], ['نسخة تفاعلية HTML', 'تحفظ الإجابات على الجهاز، مع تحليل للتقدّم']];
const priceTxt = w => w.price ? `<b class="wbp">${fmt(w.price)}</b>` : '<span class="small muted">السعر يُعلن قريباً، اطلبه عبر واتساب</span>';
if (!document.getElementById('wb-css')) document.head.insertAdjacentHTML('beforeend', `<style id="wb-css">
.wbg{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}.wbc{display:flex;flex-direction:column;gap:8px;border-top:5px solid var(--c)}
.wbc img{width:100%;aspect-ratio:210/297;object-fit:cover;object-position:top;border-radius:10px;box-shadow:0 4px 14px #0001;background:#fff}
.wbp{font:800 24px var(--disp);color:var(--navy)}.wbpv{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.wbpv img{width:100%;border-radius:10px;box-shadow:0 6px 20px #0002;background:#fff}
.wbf{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}</style>`);
const order = w => {
  const pay = (T.S && T.S.payMethods) || ['BaridiMob', 'RedotPay', 'ValuFi'];
  const m = T.modal(`<h2>طلب: ${esc(w.title)}</h2><p class="muted">حزمة واحدة: Word + PDF + نسخة تفاعلية HTML. ${w.price ? 'السعر: ' + fmt(w.price) : 'السعر يصلك في واتساب.'}</p>
    <form id="wbof" novalidate><label class="f" for="wbn">الاسم</label><input class="in" id="wbn" required autocomplete="name">
    <label class="f" for="wbc">البلد</label><input class="in" id="wbc" value="الجزائر">
    ${w.kind === 'pro' ? '<label class="f" for="wbj">الصفة (أخصائي، طالب، معالج…)</label><input class="in" id="wbj">' : ''}
    <label class="f" for="wbm">وسيلة الدفع</label><select class="in" id="wbm">${pay.map(p => `<option>${esc(p)}</option>`).join('')}</select>
    <p class="note small">الطلب لا يعني الدفع: تصلك تفاصيل الدفع، ثم ترسل الوصل، وبعد التحقق تستلم الملفات الثلاثة. لا نطلب أبداً كلمة سر أو رمز OTP.</p><p class="err" id="wberr"></p>
    <button class="btn g" type="submit">${ic('check')} جهّز رسالة الطلب</button></form>`);
  $('#wbof', m).addEventListener('submit', e => {
    e.preventDefault(); const name = $('#wbn', m).value.trim(); if (name.length < 2) return $('#wberr', m).textContent = 'يرجى كتابة الاسم.';
    const job = $('#wbj', m) ? $('#wbj', m).value.trim() : '';
    const msg = `مرحباً، أريد اقتناء ${w.kind === 'pro' ? 'بروتوكول' : 'دفتر'} علاجي.\n\nالاسم: ${name}\nالبلد: ${$('#wbc', m).value.trim()}${job ? '\nالصفة: ' + job : ''}\nالمنتج المختار: ${w.title} (حزمة Word + PDF + HTML)\nعدد الكتيبات: 1\nالسعر: ${w.price ? fmt(w.price) : 'أرجو إعلامي بالسعر'}\nوسيلة الدفع: ${$('#wbm', m).value}\n\nأرجو تزويدي بتفاصيل الدفع وإجراءات تأكيد الطلب.\n\nسأرسل وصل الدفع بعد إتمام العملية.`;
    T.hook && T.hook('leads', { kind: 'order', name, product: 'workbook:' + w.id }); T.closeModal(); T.contact(msg, 'طلب ' + w.title);
  });
};
const card = w => { const k = KIND[w.kind] || KIND.client;
  return `<article class="card wbc ${k[1]}"><a href="#wb-${w.id}"><img src="${esc(w.previews[0])}" alt="غلاف ${esc(w.title)}" loading="lazy"></a><span class="tag c ${k[1]}" style="width:max-content">${k[0]}</span>
  <h3 style="margin:0">${esc(w.title)}</h3><p class="small muted" style="margin:0">${esc(w.subtitle)}</p><p class="small" style="margin:0">${w.sessions.length} جلسة · ${w.pages} صفحة · ${w.fields} خانة للملء</p>
  <div class="row" style="justify-content:space-between;align-items:center;margin-top:auto">${priceTxt(w)}<a class="btn ghost sm" href="#wb-${w.id}">التفاصيل ←</a></div></article>`; };
V.workbooks = () => head('الدفاتر والبروتوكولات العلاجية', 'المتجر', 'دفاتر عملية للمراجعين وبروتوكولات منظّمة للمختصين. كل منتج حزمة واحدة بثلاث نسخ: Word وPDF قابلان للملء، ونسخة تفاعلية تحفظ الإجابات على الجهاز.') +
  `<section class="band"><div class="wrap">
   ${[['client', 'دفاتر للمراجعين'], ['pro', 'بروتوكولات للمختصين']].map(([k, h]) => { const xs = L.filter(w => w.kind === k); return xs.length ? `<h2 style="margin:6px 0 12px">${h}</h2><div class="wbg">${xs.map(card).join('')}</div>` : ''; }).join('<div style="height:26px"></div>')}
   <div class="card" style="margin-top:24px"><h3>${ic('check')} في كل حزمة</h3><div class="wbf">${FORMATS.map(f => `<div><b>${esc(f[0])}</b><p class="small muted" style="margin:2px 0 0">${esc(f[1])}</p></div>`).join('')}</div>
   <p class="small muted" style="margin-top:10px">المصادر العلمية في آخر كل دفتر. الدفاتر ليست بديلاً عن الجلسات مع مختص نفسي ولا عن الأدوية، بل مكمّل عملي يرفع الوعي النفسي.</p></div>
   <p class="small" style="margin-top:14px">تبحث عن مخطّطات قصيرة لكل صعوبة؟ <a href="#booklets">مخطّطات التعافي العملية ←</a></p></div></section>`;
after.workbooks = () => { document.title = 'الدفاتر والبروتوكولات العلاجية | Tabti Psy Wellness'; };
L.forEach(w => {
  const k = KIND[w.kind] || KIND.client;
  V['wb-' + w.id] = () => head(w.title, '<a href="#workbooks">الدفاتر والبروتوكولات</a> / ' + esc(w.title), w.subtitle) + `<section class="band" style="padding-top:18px"><div class="wrap grid two" style="align-items:start;gap:24px">
    <div><span class="tag c ${k[1]}">${k[0]}</span><h2 style="margin:10px 0 6px">ماذا يوجد في الحزمة؟</h2><ul>${w.cover.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
     <p class="small">${w.sessions.length} جلسة · ${w.pages} صفحة · ${w.fields} خانة للملء · المصادر العلمية</p>
     <div class="card ${k[1]}" style="border-top:5px solid var(--c);margin-top:12px">${priceTxt(w)}<p class="small muted" style="margin:6px 0 10px">حزمة واحدة: Word + PDF + HTML</p><button class="btn o" type="button" data-wbuy="${w.id}">${ic('check')} اطلب الحزمة</button></div></div>
    <div><div class="wbpv">${w.previews.map((p, i) => `<img src="${esc(p)}" alt="معاينة الصفحة ${i + 1}" loading="lazy">`).join('')}</div><p class="small muted center">معاينة من النسخة المطبوعة</p></div></div></section>
    <section class="band sky"><div class="wrap"><h2>الجلسات</h2><ol class="grid two" style="gap:6px 24px">${w.sessions.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <h2 style="margin-top:22px">ثلاث نسخ في حزمة واحدة</h2><div class="wbf">${FORMATS.map(f => `<div class="card"><b>${esc(f[0])}</b><p class="small muted" style="margin:4px 0 0">${esc(f[1])}</p></div>`).join('')}</div>
    <div class="card" style="margin-top:18px;text-align:center"><p style="margin:0 0 10px">${w.kind === 'pro' ? 'بروتوكول للتنظيم والتدريب؛ القرار العيادي يبقى للمختص حسب تقييمه وتكوينه.' : 'ليس بديلاً عن الجلسات مع مختص نفسي ولا عن الأدوية، بل مكمّل عملي يرفع وعيك النفسي.'}</p><button class="btn o" type="button" data-wbuy="${w.id}">${ic('check')} اطلب الحزمة</button></div></div></section>`;
  after['wb-' + w.id] = () => { document.title = w.title + ' | Tabti Psy Wellness'; $$('[data-wbuy]').forEach(b => b.onclick = () => order(w)); };
});
}
}
