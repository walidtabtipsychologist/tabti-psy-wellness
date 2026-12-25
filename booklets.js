/* «مخطّطات التعافي العملية» — store landing (#booklets), one page per booklet (#bk-<id>) with a free interactive first session + analysis.
   Needs: pd-data.js, wellness-data.js, booklets-pub.js (window.TW_BK, public summary only), bk-render.js (window.BKR).
   The full sellable booklets are fillable PDFs delivered after payment (WhatsApp), not shipped in the site's code. */
{
const T = window.TW, P = window.TW_PD, K = window.TW_BK, R = window.BKR;
if (T && P && K && R) {
const $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, head = T.head;
const O = K.OFFER, IDS = R.list();
const cond = id => P.byId(id);
const fmt = v => (+v).toLocaleString('fr-DZ').replace(/\s/g, ',') + ' دج';
const live = () => Date.now() < Date.parse(O.ends);
const price = () => live() ? O.price : O.regular;
const off = () => Math.round((1 - O.price / O.regular) * 100);
const HUEC = { blue: 'c-blue', green: 'c-green', orange: 'c-orange', purple: 'c-purple' };
const ROUTE = { ba: '#ba', cbt: '#cbt', dbt: '#dbt', act: '#act', emdr: '#emdr', schema: V.schema ? '#schema' : '#wounds' };
const RNAME = { ba: 'التنشيط السلوكي', cbt: 'العلاج المعرفي السلوكي', dbt: 'العلاج الجدلي السلوكي', act: 'العلاج بالقبول والالتزام', emdr: 'EMDR', schema: 'العلاج بالمخططات' };

if (!document.getElementById('bk-css')) document.head.insertAdjacentHTML('beforeend', `<style id="bk-css">${R.css}
.bkh{background:linear-gradient(160deg,#F3EEFA,#EAF3F0 60%,#FFF6EE);padding:clamp(28px,5vw,64px) 0}
.bkh h1{font-size:clamp(28px,4.4vw,46px)}.bkpr{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin:10px 0}.bkpr s{color:var(--mut);font-size:20px}.bkpr b{font:800 40px var(--disp);color:var(--navy)}
.bkcd{display:flex;gap:8px;justify-content:flex-start}.bkcd div{background:#1F2F5C;color:#fff;border-radius:12px;min-width:62px;padding:8px 6px;text-align:center}.bkcd b{display:block;font:800 24px var(--disp);color:#fff}.bkcd small{font-size:11px;opacity:.8}
.bkoff{display:inline-block;background:#D3794F;color:#fff;border-radius:99px;padding:3px 12px;font-weight:700;font-size:14px}
.bkg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.bkc{display:flex;flex-direction:column;gap:6px;border-top:5px solid var(--c)}.bkc h3{margin:0}.bkc ol{margin:4px 0 0;padding-inline-start:20px;font-size:13.5px;line-height:1.7}
.bkc .row{margin-top:auto}.bkc label.pick{display:flex;align-items:center;gap:8px;font-weight:700;cursor:pointer}
.bkbar{position:sticky;bottom:10px;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:#1F2F5C;color:#fff;border-radius:16px;padding:10px 14px;margin-top:18px;box-shadow:0 10px 30px #1f2f5c40}.bkbar b{color:#fff}
.bkpv{overflow:hidden;border-radius:14px;box-shadow:0 8px 30px #0002;background:#FFFCF6}.bkpv .bkp{zoom:var(--z,.5)}
.bkpain{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.bkf .q{margin:10px 0}.bkf .q label{font-weight:600;display:block;margin-bottom:4px}
.bkcy{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}.bkcy div{background:var(--sky);border-radius:12px;padding:10px;position:relative}.bkcy i{font-style:normal;background:var(--c,#4F74AE);color:#fff;border-radius:50%;width:24px;height:24px;display:inline-grid;place-items:center;font-weight:700;margin-inline-end:6px}
.bkan{border-inline-start:5px solid var(--c);background:color-mix(in srgb,var(--c) 7%,#fff)}
</style>`);

/* ---------- countdown ---------- */
const cdHTML = () => live() ? `<div class="bkcd" data-cd aria-live="off"><div><b data-u="d">0</b><small>يوم</small></div><div><b data-u="h">00</b><small>ساعة</small></div><div><b data-u="m">00</b><small>دقيقة</small></div><div><b data-u="s">00</b><small>ثانية</small></div></div>` : '';
let tick = 0;
const runCD = () => {
  clearInterval(tick); const els = $$('[data-cd]'); if (!els.length) return;
  const f = () => { let ms = Date.parse(O.ends) - Date.now(); if (ms <= 0) { clearInterval(tick); if (/^#(booklets|bk-)/.test(location.hash)) T.route ? T.route() : location.reload(); return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    els.forEach(e => { e.querySelector('[data-u=d]').textContent = d; e.querySelector('[data-u=h]').textContent = String(h).padStart(2, '0'); e.querySelector('[data-u=m]').textContent = String(m).padStart(2, '0'); e.querySelector('[data-u=s]').textContent = String(s).padStart(2, '0'); }); };
  f(); tick = setInterval(f, 1000);
};
const endTxt = () => new Date(O.ends).toLocaleString('ar-DZ', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Algiers' });
const priceHTML = () => live()
  ? `<div class="bkpr"><s>${fmt(O.regular)}</s><b>${fmt(O.price)}</b><span class="bkoff">−${off()}% · ${esc(O.label)}</span></div><p class="small muted" style="margin:0 0 8px">للمخطّط الواحد. ينتهي العرض ${esc(endTxt())} (بتوقيت الجزائر)، ثم يعود السعر تلقائياً إلى ${fmt(O.regular)}.</p>${cdHTML()}`
  : `<div class="bkpr"><b>${fmt(O.regular)}</b></div><p class="small muted">للمخطّط الواحد.</p>`;

/* ---------- order ---------- */
const order = ids => {
  ids = ids.filter(id => cond(id)); if (!ids.length) return T.toast ? T.toast('اختر مخطّطاً واحداً على الأقل') : null;
  const pay = (T.S && T.S.payMethods) || ['BaridiMob', 'RedotPay', 'ValuFi'];
  const m = T.modal(`<h2>طلب ${ids.length > 1 ? ids.length + ' مخطّطات' : 'مخطّط'} التعافي</h2>
    <ul class="small">${ids.map(id => `<li>${esc(K.TITLE)} — ${esc(cond(id).n)}</li>`).join('')}</ul>
    <p><b>المجموع: ${fmt(price() * ids.length)}</b>${live() ? ` <span class="small muted">(بدل ${fmt(O.regular * ids.length)})</span>` : ''}</p>
    <form id="bkof" novalidate><label class="f" for="bkn">الاسم</label><input class="in" id="bkn" required autocomplete="name">
    <label class="f" for="bkc">البلد</label><input class="in" id="bkc" value="الجزائر">
    <label class="f" for="bkp">وسيلة الدفع</label><select class="in" id="bkp">${pay.map(p => `<option>${esc(p)}</option>`).join('')}</select>
    <p class="note small">الطلب لا يعني الدفع: تصلك تفاصيل الدفع في واتساب، ثم ترسل الوصل، وبعد التحقق تستلم ملفات PDF قابلة للملء. لا نطلب أبداً كلمة سر أو رمز OTP.</p><p class="err" id="bkerr"></p>
    <button class="btn g" type="submit">${ic('check')} جهّز رسالة الطلب</button></form>`);
  $('#bkof', m).addEventListener('submit', e => {
    e.preventDefault(); const name = $('#bkn', m).value.trim(); if (name.length < 2) return $('#bkerr', m).textContent = 'يرجى كتابة الاسم.';
    const msg = `مرحباً، أريد اقتناء مخطّطات التعافي العملية.\n\nالاسم: ${name}\nالبلد: ${$('#bkc', m).value.trim()}\nالمنتج المختار: ${ids.map(id => K.TITLE + ' — ' + cond(id).n).join('، ')}\nعدد الكتيبات: ${ids.length}\nالسعر: ${fmt(price() * ids.length)}${live() ? ' (' + O.label + ')' : ''}\nوسيلة الدفع: ${$('#bkp', m).value}\n\nأرجو تزويدي بتفاصيل الدفع وإجراءات تأكيد الطلب.\n\nسأرسل وصل الدفع بعد إتمام العملية.`;
    T.hook && T.hook('leads', { kind: 'order', name, product: 'booklets:' + ids.join(',') });
    T.closeModal(); T.contact(msg, 'طلب مخطّطات التعافي');
  });
};

/* ---------- cards ---------- */
const card = id => {
  const c = cond(id);
  return `<article class="card bkc ${HUEC[c.c] || 'c-blue'}"><span class="tag c ${HUEC[c.c] || 'c-blue'}" style="width:max-content">${c.g === 'mental' ? 'صعوبة نفسية' : 'سمات الشخصية'}</span><h3>${esc(c.n)}</h3><p class="small muted" style="margin:0">${esc(c.gist)}</p>
    <details class="small"><summary>الجلسات (${R.NS})</summary><ol>${R.titles(id).map(x => `<li>${esc(x.t)}</li>`).join('')}</ol></details>
    <div class="row" style="justify-content:space-between;align-items:center"><label class="pick"><input type="checkbox" data-pick="${id}"> ${fmt(price())}${live() ? ` <s class="small muted">${fmt(O.regular)}</s>` : ''}</label><a class="btn ghost sm" href="#bk-${id}">التفاصيل ←</a></div></article>`;
};
const picked = () => $$('[data-pick]:checked').map(x => x.dataset.pick);
const wireBar = () => {
  const upd = () => { const n = picked().length, b = $('#bkbar'); if (!b) return; b.hidden = !n; $('#bkbn').textContent = n; $('#bkbt').textContent = fmt(n * price()); };
  $$('[data-pick]').forEach(x => x.onchange = upd); upd();
  const go = $('#bkgo'); if (go) go.onclick = () => order(picked());
};

/* ---------- #booklets landing ---------- */
const SAMPLE = 'ocd';
const groups = [['الصعوبات النفسية', IDS.filter(id => cond(id).g === 'mental')], ['اضطرابات وسمات الشخصية', IDS.filter(id => cond(id).g !== 'mental')]];
V.booklets = () => `<section class="bkh"><div class="wrap grid two" style="align-items:center;gap:28px">
  <div><span class="kicker">${live() ? esc(O.label) + ' · لفترة محدودة' : 'مخطّطات عملية'}</span>
  <h1>${esc(K.TITLE)}: خطّة جلسة بجلسة لكل صعوبة نفسية</h1>
  <p style="font-size:18px">17 مخطّطاً، في كل واحد ${R.NS} جلسات عملية تملؤها على هاتفك أو تطبعها: تفهم دائرتك، تنزل إلى أفكارك الجوهرية ودفاعاتك، تطبّق تمارين مبنية على الأدلة، تقيس تقدّمك، وتجهّز خطّة أمانك.</p>
  ${priceHTML()}
  <div class="row" style="margin-top:14px"><a class="btn o" href="#bk-list">${ic('check')} اختر مخطّطك</a><a class="btn ghost" href="#bk-${SAMPLE}">جرّب الجلسة الأولى مجاناً</a></div></div>
  <div class="bkpv" id="bkpv">${R.sheet(SAMPLE, 1)}</div></div></section>
  <section class="band"><div class="wrap"><h2>هل يحدث معك هذا؟</h2><div class="bkpain">
   ${[['تفهم مشكلتك، لكنك لا تعرف من أين تبدأ', 'المعلومات كثيرة، والخطوة الأولى غير واضحة.'], ['تشاهد عشرات الفيديوهات دون خطّة', 'كل فيديو يقول شيئاً، ولا شيء يتحوّل إلى تطبيق يومي.'], ['تخرج من الجلسة متحمّساً ثم تنسى', 'بين جلسة وأخرى يضيع التمرين وتعود الدائرة نفسها.'], ['تريد أن ترى تقدّمك بعينك', 'دون قياس، يصعب أن تلاحظ ما تغيّر فعلاً.']].map((x, i) => `<div class="card"><b>${esc(x[0])}</b><p class="small muted" style="margin:6px 0 0">${esc(x[1])}</p></div>`).join('')}
  </div><p style="margin-top:16px;font-size:17px">المخطّط يحوّل الفهم إلى <b>خطوات صغيرة مكتوبة</b>، بنفس المنهج الذي نستعمله في العيادة.</p></div></section>
  <section class="band sky"><div class="wrap"><h2>ماذا يوجد في كل مخطّط؟</h2><div class="grid three" style="margin-top:12px">
   ${[['أفهم دائرتي', 'الحلقة التي تُبقي على الصعوبة، بسماتها ومحفّزاتك الشخصية.', 'search'], ['العمق: المعتقدات والدفاعات', 'السهم النازل، الآليات الدفاعية والمقاومة، الوعي واللاوعي، قراءة البنية عند برجوري، والقناع والظل (بوربو ويونغ).', 'brain'], ['3 جلسات تمارين', 'تقنيات من CBT وDBT وACT والمخططات، خطوة بخطوة.', 'bulb'], ['موافقة مستنيرة ومراجع', 'وثيقة موافقة قبل البداية، وقائمة المصادر العلمية في آخر كل مخطّط.', 'book'], ['مساحات للملء والتلوين', 'حقول تكتب فيها على الهاتف، وأوراق مزاج تلوّنها يومياً.', 'edit'], ['قياس قبلي وبعدي', 'تقيّم السمات قبل وبعد، مع مقاييس المنصّة.', 'chart'], ['خطّة الراحة والأمان', 'لك ولمن يرافقك: ما يساعد وما نتجنّبه.', 'shield'], ['بين الجلسات', 'مهمّة واضحة لكل أسبوع حتى لا يضيع التمرين.', 'check']].map(x => `<div class="card"><b>${ic(x[2])} ${esc(x[0])}</b><p class="small muted" style="margin:6px 0 0">${esc(x[1])}</p></div>`).join('')}
  </div></div></section>
  <section class="band" id="bk-list"><div class="wrap"><h2>اختر مخطّطك</h2><p class="muted">علّم ما تريد واطلبها معاً في رسالة واحدة.</p>
   ${groups.map(([h, ids]) => `<h3 style="margin:20px 0 10px">${esc(h)}</h3><div class="bkg">${ids.map(card).join('')}</div>`).join('')}
   <div class="bkbar" id="bkbar" hidden><span>اخترت <b id="bkbn">0</b> · المجموع <b id="bkbt"></b></span><button class="btn o sm" id="bkgo" type="button">${ic('check')} اطلب عبر واتساب</button></div></div></section>
  <section class="band sky"><div class="wrap grid two" style="align-items:start">
   <div class="card"><h3>${ic('check')} لمن هذا المخطّط؟</h3><ul class="small"><li>لمن يريد خطّة منظّمة يطبّقها بين الجلسات.</li><li>لمن ينتظر موعده مع مختص ويريد أن يبدأ بالفهم.</li><li>للمختصين والطلبة: أوراق جاهزة للعمل مع المراجعين.</li></ul></div>
   <div class="card"><h3>✕ ليس مناسباً وحده</h3><ul class="small"><li>عند أفكار إيذاء النفس أو أزمة حادّة: اتصل بأقرب أخصائي نفسي حولك.</li><li>كبديل عن العلاج أو عن دواء وصفه الطبيب.</li></ul></div></div></section>
  <section class="band"><div class="wrap"><h2>من الطلب إلى الاستلام</h2><ol class="wsteps"><li>اختر مخطّطاً أو أكثر واضغط «اطلب».</li><li>أرسل الرسالة الجاهزة في واتساب، فتصلك تفاصيل الدفع.</li><li>ادفع وأرسل الوصل.</li><li>بعد التحقق، تستلم ملفات PDF قابلة للملء والطباعة.</li></ol>
   <h2 style="margin-top:26px">أسئلة شائعة</h2>
   ${[['هل يغني عن المختص النفسي؟', K.NOTE], ['كيف أملأ الملف على هاتفي؟', 'افتحه بتطبيق قارئ PDF يدعم النماذج (مثل Adobe Acrobat Reader المجاني)، واكتب مباشرة في الخانات، ثم احفظه. ويمكنك طباعته والكتابة باليد.'], ['هل تصل إجاباتي إلى أحد؟', 'لا. الملف عندك فقط، وتشاركه مع مختصّك إن أردت أنت ذلك.'], ['كم يستغرق المخطّط؟', 'جلسة واحدة في الأسبوع تقريباً، أي نحو 6 أسابيع، ويمكنك التمهّل حسب إيقاعك.'], ['ماذا يحدث بعد انتهاء العرض؟', `يعود سعر المخطّط الواحد إلى ${fmt(O.regular)}.`]].map(x => `<details class="card" style="margin:8px 0"><summary><b>${esc(x[0])}</b></summary><p class="small" style="margin:8px 0 0">${esc(x[1])}</p></details>`).join('')}
   <div class="card bkan c-orange" style="margin-top:18px"><p style="margin:0"><b>تنبيه:</b> ${esc(K.NOTE)}</p></div>
   ${live() ? `<div class="card" style="margin-top:18px;text-align:center"><h3>${esc(O.label)}: ${fmt(O.price)} بدل ${fmt(O.regular)}</h3>${cdHTML()}<div class="row" style="justify-content:center;margin-top:12px"><a class="btn o" href="#bk-list">اختر مخطّطك الآن</a></div></div>` : ''}
  </div></section>`;
const fitPv = () => $$('.bkpv').forEach(b => b.style.setProperty('--z', Math.min(1, b.clientWidth / 794).toFixed(3)));
after.booklets = () => { document.title = K.TITLE + ' | Tabti Psy Wellness'; fitPv(); runCD(); wireBar(); $$('a[href="#bk-list"]').forEach(a => a.onclick = e => { e.preventDefault(); $('#bk-list').scrollIntoView({ behavior: 'smooth' }); }); };
window.addEventListener('resize', fitPv);

/* ---------- #bk-<id> : details + free interactive session 1 + analysis ---------- */
const KEY = id => 'tw_bk:' + id;
const load = id => { try { return JSON.parse(localStorage.getItem(KEY(id)) || '{}'); } catch (e) { return {}; } };
const save = (id, o) => { try { localStorage.setItem(KEY(id), JSON.stringify(o)); } catch (e) { } };
const MINE = ['ما يشعل دائرتي', 'ما أفعله عادة', 'ما أخاف منه', 'كم تدوم الراحة'];
const QS = ['متى تبدأ هذه الدائرة عندي؟', 'في أي موقف تكون أقوى؟', 'ما الذي أربحه مؤقتاً، وما الذي أخسره على المدى البعيد؟'];
const analyse = (id, d) => {
  const c = cond(id), n = (d.k || []).length, tot = c.inside.length, imp = +d.imp || 0, fr = +d.fr || 0;
  const score = Math.round((n / tot) * 40 + imp * 4 + Math.min(fr, 7) / 7 * 20);
  const lvl = score >= 65 ? ['حضور قويّ', 'orange', 'الدائرة تأخذ مساحة كبيرة من يومك. المخطّط الكامل مفيد لك، والأفضل أن تطبّقه بمرافقة مختص.'] : score >= 35 ? ['حضور متوسّط', 'purple', 'الدائرة حاضرة بوضوح في مواقف محدّدة. خطّة منتظمة من جلسة في الأسبوع قد تُحدث فرقاً ملموساً.'] : ['حضور خفيف', 'green', 'الدائرة تظهر أحياناً. الوعي بها الآن خطوة وقائية ممتازة.'];
  const filled = MINE.filter((_, i) => (d.m || [])[i] && d.m[i].trim()).length;
  const sc = (c.scales || P.SCALE_FOR[id] || []).slice(0, 3);
  return `<div class="card bkan c-${lvl[1]}" style="margin-top:16px"><span class="tag c c-${lvl[1]}">تحليل استكشافي، وليس تشخيصاً</span>
   <h3 style="margin:8px 0">مؤشّر دائرتك: ${score}/100 · ${lvl[0]}</h3><div class="pbar" style="height:10px;background:#eee;border-radius:9px;overflow:hidden"><i style="display:block;height:100%;width:${score}%;background:var(--c)"></i></div>
   <ul class="small" style="margin-top:10px"><li>تعرّفت على نفسك في <b>${n} من ${tot}</b> عبارات.</li><li>تأثير الدائرة على حياتك: <b>${imp}/10</b>، وتتكرّر نحو <b>${fr}</b> مرّات في الأسبوع.</li><li>${filled >= 3 ? 'كتبت محفّزاتك وردود فعلك بوضوح: هذا أساس الخطّة.' : 'حاول أن تكتب محفّزك وما تفعله عادة: الكتابة تجعل الدائرة مرئية.'}</li></ul>
   <p>${esc(lvl[2])}</p>
   <p class="small"><b>الخطوة التالية المقترحة:</b> ${c.main && ROUTE[c.main] ? `<a href="${ROUTE[c.main]}">${esc(RNAME[c.main])}</a>` : ''}${sc.length ? ' · قِس قبل البداية: ' + sc.map(s => `<a href="#scale-${esc(s)}">${esc(s.toUpperCase())}</a>`).join('، ') : ''}${c.topic ? ` · <a href="${esc(c.topic)}">صفحة ${esc(c.n)}</a>` : ''}</p>
   ${c.caution ? `<p class="small"><b>مهم:</b> ${esc(c.caution)}</p>` : ''}</div>`;
};
IDS.forEach(id => {
  const c = cond(id), hc = HUEC[c.c] || 'c-blue';
  V['bk-' + id] = () => { const d = load(id), cy = K.BK[id].cyc;
    return head(K.TITLE + ' — ' + c.n, '<a href="#booklets">مخطّطات التعافي</a> / ' + esc(c.n), c.gist) + `<section class="band" style="padding-top:18px"><div class="wrap grid two" style="align-items:start;gap:22px">
    <div><div class="card ${hc}" style="border-top:5px solid var(--c)">${priceHTML()}<button class="btn o" type="button" data-buy="${id}" style="margin-top:12px">${ic('check')} اطلب هذا المخطّط</button><p class="small muted" style="margin-top:8px">PDF قابل للملء والطباعة · ${R.NS + 3} صفحة · ${R.NS} جلسات · المراجع العلمية</p></div>
    <div class="card" style="margin-top:14px"><h3>الجلسات</h3><ol>${R.titles(id).map(x => `<li><b>${esc(x.t)}</b><br><span class="small muted">${esc(x.goal)}</span></li>`).join('')}</ol></div>
    <p class="small muted">${esc(K.NOTE)}</p>${id === 'ocd' && window.TW_WB ? '<a class="card hov c-purple" href="#wb-ocd" style="display:block;border-top:5px solid var(--c);text-decoration:none"><b>تريد العمق الكامل؟</b><p class="small muted" style="margin:4px 0 0">دفتر الوسواس القهري: 33 صفحة، سلّم تعرّض، سجلّات، Word + PDF + HTML ←</p></a>' : ''}</div>
    <div><div class="bkpv">${R.sheet(id, 1)}</div><p class="small muted center">الجلسة 1 كما تُطبع</p></div></div></section>
    <section class="band sky"><div class="wrap"><span class="kicker">مجاناً · تُحفظ إجاباتك على جهازك فقط</span><h2>جرّب الجلسة الأولى: أفهم دائرتي</h2>
    <div class="bkcy ${hc}" style="margin:12px 0">${cy.n.map((x, i) => `<div><i>${i + 1}</i><b>${esc(x[0])}</b><p class="small" style="margin:4px 0 0">${esc(x[1])}</p></div>`).join('')}</div>
    <form class="card bkf" id="bkf"><h3>أتعرّف على نفسي</h3>${c.inside.map((x, i) => `<label class="chk"><input type="checkbox" data-k="${i}" ${(d.k || []).includes(i) ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}
     <h3 style="margin-top:14px">مساحتي</h3>${MINE.map((x, i) => `<div class="q"><label for="bkm${i}">${esc(x)}</label><input class="in" id="bkm${i}" data-m="${i}" value="${esc((d.m || [])[i] || '')}"></div>`).join('')}
     <div class="q"><label for="bkimp">كم تؤثّر هذه الدائرة على حياتي؟ <b id="bkimpv">${d.imp || 0}</b>/10</label><input type="range" min="0" max="10" id="bkimp" value="${d.imp || 0}" style="width:100%"></div>
     <div class="q"><label for="bkfr">كم مرّة تقريباً في الأسبوع؟</label><input class="in" type="number" min="0" max="50" id="bkfr" value="${d.fr || ''}" inputmode="numeric"></div>
     <h3 style="margin-top:14px">أسئلة للتأمّل</h3>${QS.map((x, i) => `<div class="q"><label for="bkq${i}">${esc(x)}</label><textarea class="in" rows="2" id="bkq${i}" data-q="${i}">${esc((d.q || [])[i] || '')}</textarea></div>`).join('')}
     <div class="row"><button class="btn p" type="submit">${ic('chart')} حلّل دائرتي</button><button class="btn ghost sm" type="button" id="bkwa">${ic('wa')} أرسلها لمختصّي عبر واتساب</button><button class="btn ghost sm" type="button" id="bkclr">امسح إجاباتي</button></div></form>
    <div id="bkres">${d.done ? analyse(id, d) : ''}</div>
    <div class="card" style="margin-top:16px;text-align:center"><h3>تابع الجلسات 2 إلى ${R.NS} في المخطّط الكامل</h3><p class="small muted">${R.titles(id).slice(1).map(x => esc(x.t)).join(' · ')}</p><button class="btn o" type="button" data-buy="${id}">${ic('check')} اطلب المخطّط · ${fmt(price())}</button></div></div></section>`; };
  after['bk-' + id] = () => {
    document.title = K.TITLE + ' — ' + c.n + ' | Tabti Psy Wellness'; fitPv(); runCD();
    $$('[data-buy]').forEach(b => b.onclick = () => order([b.dataset.buy]));
    const f = $('#bkf'), read = () => ({ k: $$('[data-k]:checked', f).map(x => +x.dataset.k), m: $$('[data-m]', f).map(x => x.value), q: $$('[data-q]', f).map(x => x.value), imp: +$('#bkimp').value, fr: +$('#bkfr').value || 0, done: load(id).done });
    f.addEventListener('input', () => { $('#bkimpv').textContent = $('#bkimp').value; save(id, read()); });
    f.addEventListener('submit', e => { e.preventDefault(); const d = read(); d.done = 1; save(id, d); $('#bkres').innerHTML = analyse(id, d); $('#bkres').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    $('#bkclr').onclick = () => { try { localStorage.removeItem(KEY(id)); } catch (e) { } T.route ? T.route() : (location.hash = '#bk-' + id); };
    $('#bkwa').onclick = () => { const d = read(); const msg = `${K.TITLE} — ${c.n} · الجلسة 1: أفهم دائرتي\n\nتعرّفت على نفسي في:\n${(d.k || []).map(i => '- ' + c.inside[i]).join('\n') || '-'}\n\n${MINE.map((x, i) => x + ': ' + (d.m[i] || '-')).join('\n')}\nالتأثير: ${d.imp}/10 · التكرار: ${d.fr} مرّة/أسبوع\n\n${QS.map((x, i) => x + '\n' + (d.q[i] || '-')).join('\n\n')}`; T.contact(msg, 'شارك جلستك مع مختصّك'); };
  };
});
T.bkOrder = order;
}
}
