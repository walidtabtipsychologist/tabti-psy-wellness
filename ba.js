/* Tabti Psy Wellness — التنشيط السلوكي (Behavioral Activation) hub, built like the ACT hub:
   animated model (downward ⇄ upward spiral), theory, activity monitoring (mood / pleasure / mastery), values-based activity bank + hierarchy,
   weekly scheduler with completion ring, TRAP→TRAC, barriers, PHQ-9 tracking link, A4 print, references */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;
const KEY = 'ba_v1', today = () => new Date().toISOString().slice(0, 10);
let lastPick = '';
let S = Object.assign({ log: [], bank: [], plan: {}, trap: {} }, store.get(KEY) || {});
const save = () => { store.set(KEY, S); };
const DOM = [
  ['rel', 'العلاقات', '#F2B8D6', ['أتصل بصديق 10 دقائق', 'أشرب قهوة مع أحد أفراد العائلة', 'أرسل رسالة شكر لشخص', 'ألعب مع طفل', 'أزور قريباً']],
  ['work', 'العمل والدراسة', '#A9CBEF', ['أنجز مهمة صغيرة 15 دقيقة', 'أرتّب مكتبي', 'أقرأ صفحتين في مجال عملي', 'أراجع درساً واحداً', 'أكتب قائمة مهام الغد']],
  ['health', 'الصحة والجسد', '#9ED8C9', ['أمشي 10 دقائق في الخارج', 'أنام وأستيقظ في وقت ثابت', 'أحضّر وجبة بسيطة', 'أستحمّ وألبس ملابس مريحة', 'تمارين تمدّد 5 دقائق']],
  ['fun', 'المتعة والهوايات', '#F9C98B', ['أستمع لأغنية أحبها', 'أرسم أو ألوّن 10 دقائق', 'أشاهد غروب الشمس', 'أطبخ وصفة جديدة', 'ألعب لعبة أحبها']],
  ['life', 'المسؤوليات اليومية', '#C7B6EA', ['أغسل الأطباق', 'أرتّب سريري', 'أدفع فاتورة', 'أشتري حاجة ضرورية', 'أرتّب درجاً واحداً']],
  ['meaning', 'المعنى والقيم', '#FBE38E', ['أساعد شخصاً في شيء صغير', 'أصلّي أو أتأمّل بهدوء', 'أكتب 3 أشياء ممتن لها', 'أتطوّع ساعة', 'أقرأ شيئاً يلهمني']]
];
const DAYS = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'], PER = ['صباحاً', 'ظهراً', 'مساءً'];
const REF = [
  'Lewinsohn, P. M. (1974). A behavioral approach to depression. In R. J. Friedman & M. M. Katz (Eds.), The psychology of depression: Contemporary theory and research (pp. 157–178). Wiley.',
  'Jacobson, N. S., Dobson, K. S., Truax, P. A., Addis, M. E., Koerner, K., Gollan, J. K., Gortner, E., & Prince, S. E. (1996). A component analysis of cognitive-behavioral treatment for depression. Journal of Consulting and Clinical Psychology, 64(2), 295–304.',
  'Martell, C. R., Addis, M. E., & Jacobson, N. S. (2001). Depression in context: Strategies for guided action. W. W. Norton.',
  'Martell, C. R., Dimidjian, S., & Herman-Dunn, R. (2010). Behavioral activation for depression: A clinician\'s guide. Guilford Press.',
  'Dimidjian, S., Hollon, S. D., Dobson, K. S., Schmaling, K. B., Kohlenberg, R. J., Addis, M. E., et al. (2006). Randomized trial of behavioral activation, cognitive therapy, and antidepressant medication in the acute treatment of adults with major depression. Journal of Consulting and Clinical Psychology, 74(4), 658–670.',
  'Cuijpers, P., van Straten, A., & Warmerdam, L. (2007). Behavioral activation treatments of depression: A meta-analysis. Clinical Psychology Review, 27(3), 318–326.',
  'Ekers, D., Webster, L., Van Straten, A., Cuijpers, P., Richards, D., & Gilbody, S. (2014). Behavioural activation for depression; an update of meta-analysis of effectiveness and sub group analysis. PLoS ONE, 9(6), e100100.',
  'Richards, D. A., Ekers, D., McMillan, D., Taylor, R. S., Byford, S., Warren, F. C., et al. (2016). Cost and Outcome of Behavioural Activation versus Cognitive Behavioural Therapy for Depression (COBRA): A randomised, controlled, non-inferiority trial. The Lancet, 388(10047), 871–880.',
  'Lejuez, C. W., Hopko, D. R., Acierno, R., Daughters, S. B., & Pagoto, S. L. (2011). Ten year revision of the brief behavioral activation treatment for depression: Revised treatment manual. Behavior Modification, 35(2), 111–161.'
];

/* ---------- animated model: downward spiral ⇄ upward spiral ---------- */
const MODEL = (up) => { const N = up ? ['خطوة صغيرة ذات معنى', 'إحساس بالإنجاز أو المتعة', 'تحسّن بسيط في المزاج', 'طاقة لخطوة أكبر'] : ['مزاج منخفض وتعب', 'انسحاب وتجنّب', 'مكافآت أقل في الحياة', 'مزاج أسوأ وشعور بالفشل'];
  const c = up ? ['#5B9E38', '#9ED8C9', '#1B5E91', '#6D2077'] : ['#E07F00', '#B3261E', '#6D2077', '#2A3042'];
  return `<svg viewBox="-50 0 520 420" class="bamodel${up ? ' up' : ''}" aria-label="${up ? 'الدوامة الصاعدة' : 'الدوامة الهابطة'}"><defs><marker id="baa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1F2F5C"/></marker></defs>
    <circle cx="210" cy="210" r="140" fill="none" stroke="#D5E2EF" stroke-width="16"/><circle class="badash" cx="210" cy="210" r="140" fill="none" stroke="${up ? '#5B9E38' : '#E07F00'}" stroke-width="6" stroke-dasharray="20 860" stroke-linecap="round"/>
    ${N.map((t, i) => { const a = -Math.PI / 2 + i * Math.PI / 2, x = 210 + 140 * Math.cos(a), y = 210 + 140 * Math.sin(a); return `<g class="banode" style="animation-delay:${i * .25}s"><rect x="${x - 78}" y="${y - 28}" width="156" height="56" rx="18" fill="${c[i]}"/><text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="14" font-weight="800">${esc(t)}</text></g>`; }).join('')}
    <text x="210" y="200" text-anchor="middle" font-size="40">${up ? '↗' : '↘'}</text><text x="210" y="240" text-anchor="middle" font-size="15" font-weight="800" fill="#1F2F5C">${up ? 'الدوامة الصاعدة' : 'دوامة الاكتئاب'}</text></svg>`; };

/* ---------- page ---------- */
V.ba = () => T.head('التنشيط السلوكي (BA): أن تتحرّك قبل أن تنتظر الرغبة', '<a href="#cbt">TCC</a> / التنشيط السلوكي', 'فنّية علاجية مبنية على الأدلة للاكتئاب وكثير من المشكلات النفسية: نغيّر ما نفعله خطوة صغيرة بخطوة، فيتبعنا المزاج تدريجياً. «من الخارج إلى الداخل».') + `
<section class="band"><div class="wrap"><div class="grid two" style="align-items:center">
  <div><span class="kicker">الفكرة في سطر</span><h2 style="margin:6px 0">لا تنتظر أن تتحسّن لتتحرّك… تحرّك قليلاً لتتحسّن</h2>
    <p class="muted">في الاكتئاب نتوقّف عن أشياء كانت تمنحنا المتعة والإنجاز، لأننا متعبون أو بلا رغبة. فتقلّ المكافآت في حياتنا، فيزداد المزاج سوءاً… وهكذا تتشكّل الدوامة الهابطة. التنشيط السلوكي يكسر الدوامة من جهة السلوك: نشاط صغير، مخطَّط، مرتبط بقيمك، ثم نلاحظ أثره.</p>
    <div class="row"><button type="button" class="btn o" id="baflip">${ic('arrow')} شاهد الدوامة تنقلب</button><a class="btn ghost" href="#scale-phq-9">${ic('search')} قِس مزاجك PHQ-9</a></div></div>
  <div class="bamwrap" id="bamwrap">${MODEL(false)}</div></div>
  <div class="grid four" style="margin-top:20px">${[['1', 'راقب', 'سجّل ما تفعله ومزاجك ساعة بساعة لترى العلاقة بينهما.', 'search', '#1B5E91'], ['2', 'اختر', 'ابنِ بنك أنشطة من قيمك، ورتّبه من الأسهل إلى الأصعب.', 'compass', '#5B9E38'], ['3', 'خطّط', 'ضع النشاط في يوم وساعة محدّدين، كموعد مع نفسك.', 'layers', '#6D2077'], ['4', 'افعل ولاحظ', 'نفّذ رغم قلّة الرغبة، ثم قيّم المتعة والإنجاز.', 'check', '#F39200']].map(([n, t, d, i, c]) => `<div class="card rv" style="border-top:5px solid ${c}"><span class="wnum" style="background:${c}">${n}</span><h3 style="margin:4px 0">${t}</h3><p class="small muted" style="margin:0">${d}</p></div>`).join('')}</div>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap">
  <div class="batabs" role="tablist">${[['mon', '1. مراقبة الأنشطة', 'search'], ['bank', '2. بنك الأنشطة والقيم', 'compass'], ['plan', '3. جدولي الأسبوعي', 'layers'], ['trap', '4. من TRAP إلى TRAC', 'cycle'], ['tips', '5. عوائق وحلول', 'bulb']].map(([k, t, i], j) => `<button type="button" class="btn ${j ? 'ghost' : 'p'} sm" data-bat="${k}">${ic(i)} ${t}</button>`).join('')}</div>
  <div class="card" id="bapane" style="margin-top:10px"></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost sm" type="button" id="baprint">${ic('print')} طباعة خطتي الأسبوعية A4</button><button class="btn ghost sm" type="button" id="bablank">${ic('doc')} ورقة مراقبة فارغة A4</button><a class="btn p sm" href="#services">${ic('chat')} التنشيط السلوكي مع أخصائي</a></div>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap"><div class="grid two">
  <div class="card"><h3 style="margin-top:0">${ic('bulb')} لماذا نثق في التنشيط السلوكي؟</h3><ul class="wck small">
    <li>تحليل المكوّنات (1996) أظهر أنّ الجزء السلوكي وحده من TCC حقّق نتائج قريبة من البرنامج الكامل [2].</li>
    <li>تجربة عشوائية كبيرة (2006): التنشيط السلوكي كان فعّالاً مثل الدواء في الاكتئاب الشديد، وأفضل من العلاج المعرفي في بعض المؤشّرات [5].</li>
    <li>تحليلات تجميعية تؤكّد فعاليته في الاكتئاب [6][7]، وتجربة COBRA (2016) وجدت أنه ليس أقلّ فعالية من TCC، بتكلفة أقل لأنه يُقدَّم من مختصين بتدريب أقصر [8].</li>
    <li>يُستعمل أيضاً في القلق، والضغط، والإدمان، وبعد الصدمات، ولدى المراهقين وكبار السن، ضمن خطة علاجية.</li></ul></div>
  <div class="card"><h3 style="margin-top:0">${ic('shield')} تنبيهات مهمة</h3><ul class="wck small"><li>التنشيط السلوكي ليس «حاول أكثر» ولا لوم: نبدأ صغيراً جداً، ونحترم التعب.</li><li>في الاكتئاب المتوسّط أو الشديد، يُمارَس مع أخصائي ضمن خطة متابعة.</li><li>إذا راودتك أفكار إيذاء النفس، لا تنتظر: اتصل بأقرب أخصائي نفسي حولك أو بشخص تثق به الآن.</li><li>تابع مزاجك بمقياس PHQ-9 كل أسبوعين لترى التقدّم.</li></ul></div></div>
  <details class="card" style="margin-top:12px"><summary><b>📚 مراجع التنشيط السلوكي (${REF.length})</b></summary><ol dir="ltr" class="small" style="text-align:left">${REF.map(r => `<li>${esc(r)}</li>`).join('')}</ol></details>
</div></section>`;

/* ---------- panes ---------- */
const P = {
  mon: () => { const L = S.log.filter(x => x.d === today());
    return `<h3 style="margin-top:0">مراقبة الأنشطة اليومية</h3><p class="small muted">سجّل ماذا فعلت، ثم قيّم مزاجك، و<b>المتعة (م)</b>، و<b>الإنجاز (إ)</b> من 0 إلى 10. لا يوجد نشاط «تافه»: حتى «بقيت في السرير» معلومة مفيدة.</p>
    <div class="bamon"><input class="in" type="time" id="bmt" value="${new Date().toTimeString().slice(0, 5)}"><input class="in" id="bma" placeholder="ماذا فعلت؟" maxlength="60">
      ${[['bmm', 'المزاج'], ['bmp', 'المتعة'], ['bmx', 'الإنجاز']].map(([id, l]) => `<label class="small">${l} <b id="${id}v">5</b><input type="range" id="${id}" min="0" max="10" value="5"></label>`).join('')}<button class="btn p sm" type="button" id="bmadd">＋ سجّل</button></div>
    <div id="bmchart"></div><div id="bminsight"></div>`; },
  bank: () => `<h3 style="margin-top:0">بنك الأنشطة: من قيمك إلى أفعالك</h3><p class="small muted">اضغط على نشاط لإضافته لبنكك، أو اكتب نشاطك. ثم قيّم صعوبته (1 سهل جداً… 10 صعب جداً). نبدأ دائماً بالأسهل.</p>
    <div class="badom">${DOM.map(([k, n, c, L]) => `<div class="card" style="border-top:5px solid ${c}"><b>${n}</b><div class="bachips">${L.map(a => `<button type="button" class="bachip${S.bank.some(x => x.a === a) ? ' on' : ''}" data-bk="${k}" data-ba="${esc(a)}">${esc(a)}</button>`).join('')}</div><div class="row" style="gap:4px;margin-top:6px"><input class="in" data-bnew="${k}" placeholder="نشاطي…" maxlength="50" style="flex:1"><button class="btn ghost sm" type="button" data-badd="${k}">＋</button></div></div>`).join('')}</div>
    <h4>سلّم أنشطتي (من الأسهل إلى الأصعب)</h4><div id="baladder"></div>`,
  plan: () => { const bank = S.bank; return `<h3 style="margin-top:0">جدولي الأسبوعي</h3><p class="small muted">اختر نشاطاً من بنكك ثم اضغط على خانة اليوم والوقت. بعد التنفيذ اضغط على النشاط لتعلّمه ✓ وتقيّم مزاجك. ابدأ بنشاط أو نشاطين يومياً فقط.</p>
    <div class="row" style="align-items:center;gap:10px"><select class="in" id="bapick" style="max-width:340px"><option value="">— اختر نشاطاً من بنكك —</option>${bank.slice().sort((a, b) => a.d - b.d).map((x, i) => `<option value="${esc(x.a)}"${x.a === lastPick ? ' selected' : ''}>${esc(x.a)} (صعوبة ${x.d})</option>`).join('')}</select><div class="baring" id="baring"></div></div>
    ${bank.length ? '' : '<p class="note small">بنكك فارغ: أضف أنشطة من تبويب «بنك الأنشطة» أولاً.</p>'}
    <div class="tw"><table class="bagrid"><tr><th></th>${DAYS.map(d => `<th>${d}</th>`).join('')}</tr>${PER.map((p, pi) => `<tr><th>${p}</th>${DAYS.map((d, di) => { const k = di + '-' + pi, it = S.plan[k]; return `<td data-slot="${k}" class="${it ? (it.done ? 'done' : 'set') : ''}">${it ? `<span>${esc(it.a)}</span>${it.done ? `<small>✓ مزاج ${it.m}</small>` : ''}` : '<i>＋</i>'}</td>`; }).join('')}</tr>`).join('')}</table></div>`; },
  trap: () => { const t = S.trap; return `<h3 style="margin-top:0">من TRAP (الفخّ) إلى TRAC (المسار)</h3><p class="small muted">التجنّب يريح لحظياً لكنه يغذّي الاكتئاب. لاحظ الفخّ، ثم اختر مساراً بديلاً.</p>
    <div class="batrap"><div class="card c-orange" style="border-top:5px solid var(--c)"><b>TRAP: الفخّ</b>${[['tr', 'Trigger · المثير', 'مثلاً: صديق يدعوني للخروج'], ['re', 'Response · الاستجابة', 'مثلاً: تعب وثقل وخوف من الإحراج'], ['ap', 'Avoidance Pattern · نمط التجنّب', 'مثلاً: أعتذر وأبقى في غرفتي']].map(([k, l, ph]) => `<label class="f">${l}</label><input class="in" data-tp="${k}" value="${esc(t[k] || '')}" placeholder="${ph}">`).join('')}<label class="f">ماذا يكلّفني هذا التجنّب على المدى البعيد؟</label><input class="in" data-tp="cost" value="${esc(t.cost || '')}"></div>
    <div class="bataro">➜</div><div class="card c-green" style="border-top:5px solid var(--c)"><b>TRAC: المسار</b>${[['tr2', 'Trigger · نفس المثير', ''], ['re2', 'Response · نفس الإحساس (وهذا مقبول)', ''], ['ac', 'Alternative Coping · مواجهة بديلة', 'مثلاً: أخرج 30 دقيقة فقط وأعود']].map(([k, l, ph]) => `<label class="f">${l}</label><input class="in" data-tp="${k}" value="${esc(t[k] || (k === 'tr2' ? t.tr || '' : k === 're2' ? t.re || '' : ''))}" placeholder="${ph}">`).join('')}<label class="f">ماذا لاحظت بعد التجربة؟</label><input class="in" data-tp="after" value="${esc(t.after || '')}"></div></div>`; },
  tips: () => `<h3 style="margin-top:0">حين لا أستطيع البدء: عوائق وحلول</h3><div class="grid two">${[['لا رغبة لدي', 'الرغبة تأتي غالباً بعد البدء لا قبله. اتفق مع نفسك على 5 دقائق فقط، ثم قرّر.'], ['النشاط كبير جداً', 'قسّمه: «أرتّب الغرفة» ← «أرتّب سطح المكتب» ← «أضع 5 أشياء في مكانها».'], ['أنسى أو أؤجّل', 'اربطه بموعد ثابت (بعد القهوة) وبتذكير في الهاتف، وضعه في جدولك هنا.'], ['لم أستمتع كما كنت', 'هذا متوقّع في البداية. لاحظ «الإنجاز» أيضاً، وقيّم بعد أسبوعين لا بعد مرة.'], ['شعرت بالذنب لأنني لم أنجز', 'التنشيط السلوكي ليس امتحاناً. سجّل ما منعك، وعدّل الخطة لتكون أسهل.'], ['أفكار «لا فائدة»', 'لاحظها كفكرة، لا كحقيقة. افعل النشاط «مع» الفكرة، وقارن بعدها بين التوقّع والواقع.']].map(([q, a]) => `<div class="card"><b>«${q}»</b><p class="small" style="margin:6px 0 0">${a}</p></div>`).join('')}</div>
    <p class="small muted">قاعدة ACTION: قيّم (Assess) ما ينفعك، اختر (Choose) استجابة، جرّب (Try)، اجعلها روتيناً (Integrate)، لاحظ (Observe) النتائج، ولا تستسلم أبداً (Never give up) [3].</p>`
};
function chart() {
  const el = $('#bmchart'); if (!el) return; const L = S.log.filter(x => x.d === today()).sort((a, b) => a.t < b.t ? -1 : 1);
  if (!L.length) { el.innerHTML = '<p class="small muted">لا تسجيلات اليوم بعد.</p>'; $('#bminsight').innerHTML = ''; return; }
  const W = 640, H = 170, X = t => { const [h, m] = t.split(':').map(Number); return 30 + ((h + m / 60 - 6) / 18) * (W - 50); }, Y = v => H - 20 - v * 13;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="bachart"><line x1="30" y1="${H - 20}" x2="${W - 10}" y2="${H - 20}" stroke="#C9D6E3"/>${[6, 9, 12, 15, 18, 21, 24].map(h => `<text x="${X(h + ':00')}" y="${H - 4}" font-size="10" text-anchor="middle" fill="#8a96a6">${h % 24}:00</text>`).join('')}
    <polyline fill="none" stroke="#1B5E91" stroke-width="3" stroke-linejoin="round" points="${L.map(x => X(x.t) + ',' + Y(x.m)).join(' ')}" class="badraw"/>${L.map(x => `<g><circle cx="${X(x.t)}" cy="${Y(x.m)}" r="6" fill="#1B5E91"/><text x="${X(x.t)}" y="${Y(x.m) - 10}" font-size="10.5" text-anchor="middle" fill="#1F2F5C">${esc(x.a.slice(0, 14))}</text></g>`).join('')}</svg>
    <ul class="small" style="columns:2">${L.map((x, i) => `<li>${x.t} · ${esc(x.a)} — مزاج ${x.m} · م${x.p} · إ${x.x} <button class="del" type="button" data-bmdel="${S.log.indexOf(x)}">✕</button></li>`).join('')}</ul>`;
  const all = S.log, by = {}; all.forEach(x => { (by[x.a] = by[x.a] || []).push(x.m); }); const best = Object.entries(by).map(([a, v]) => [a, v.reduce((s, y) => s + y, 0) / v.length]).sort((a, b) => b[1] - a[1]);
  $('#bminsight').innerHTML = all.length >= 4 ? `<p class="note small">🔎 الأنشطة المرتبطة بأفضل مزاج لديك حتى الآن: <b>${best.slice(0, 3).map(x => esc(x[0])).join('، ')}</b>. فكّر في إضافتها لبنكك وجدولك.</p>` : '';
}
function ladder() { const el = $('#baladder'); if (!el) return; const L = S.bank.slice().sort((a, b) => a.d - b.d);
  el.innerHTML = L.length ? `<div class="baladder">${L.map((x, i) => { const d = DOM.find(z => z[0] === x.k) || DOM[0]; return `<div class="barung" style="--c:${d[2]};margin-inline-start:${Math.min(i * 3, 24)}%"><b>${esc(x.a)}</b><label class="small">صعوبة <input type="range" min="1" max="10" value="${x.d}" data-bdiff="${esc(x.a)}"> <b>${x.d}</b></label><button class="del" type="button" data-brm="${esc(x.a)}">✕</button></div>`; }).join('')}</div>` : '<p class="small muted">أضف أنشطة من الأعلى لتظهر هنا مرتّبة.</p>'; }
function ring() { const el = $('#baring'); if (!el) return; const v = Object.values(S.plan), d = v.filter(x => x.done).length, n = v.length, p = n ? d / n : 0, C = 2 * Math.PI * 26;
  el.innerHTML = `<svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="26" fill="none" stroke="#E3ECF5" stroke-width="7"/><circle cx="32" cy="32" r="26" fill="none" stroke="#5B9E38" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" transform="rotate(-90 32 32)" style="transition:stroke-dashoffset .8s"/><text x="32" y="36" text-anchor="middle" font-size="13" font-weight="900" fill="#1F2F5C">${d}/${n}</text></svg><span class="small muted">أنجزت ${d} من ${n} هذا الأسبوع</span>`; }

function pane(k) {
  $$('[data-bat]').forEach(b => b.className = 'btn sm ' + (b.dataset.bat === k ? 'p' : 'ghost')); const el = $('#bapane'); el.innerHTML = P[k](); el.animate && el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300 });
  if (k === 'mon') { ['bmm', 'bmp', 'bmx'].forEach(id => $('#' + id).oninput = e => $('#' + id + 'v').textContent = e.target.value); chart();
    $('#bmadd').onclick = () => { const a = $('#bma').value.trim(); if (!a) return T.toast('اكتب النشاط'); S.log.push({ d: today(), t: $('#bmt').value || '12:00', a, m: +$('#bmm').value, p: +$('#bmp').value, x: +$('#bmx').value }); S.log = S.log.slice(-400); save(); $('#bma').value = ''; chart(); T.sfx && T.sfx('pop'); };
    el.onclick = e => { const d = e.target.closest('[data-bmdel]'); if (d) { S.log.splice(+d.dataset.bmdel, 1); save(); chart(); } }; }
  if (k === 'bank') { ladder();
    const add = (kk, a) => { if (!a || S.bank.some(x => x.a === a)) return; S.bank.push({ k: kk, a, d: 3 }); save(); ladder(); };
    el.onclick = e => { const c = e.target.closest('[data-ba]'); if (c) { const a = c.dataset.ba; if (S.bank.some(x => x.a === a)) { S.bank = S.bank.filter(x => x.a !== a); c.classList.remove('on'); } else { add(c.dataset.bk, a); c.classList.add('on'); } save(); ladder(); return; }
      const b = e.target.closest('[data-badd]'); if (b) { const i = $(`[data-bnew="${b.dataset.badd}"]`); add(b.dataset.badd, i.value.trim()); i.value = ''; return; }
      const r = e.target.closest('[data-brm]'); if (r) { S.bank = S.bank.filter(x => x.a !== r.dataset.brm); save(); pane('bank'); } };
    el.oninput = e => { const r = e.target.closest('[data-bdiff]'); if (r) { const x = S.bank.find(z => z.a === r.dataset.bdiff); x.d = +r.value; r.nextElementSibling.textContent = r.value; save(); } };
    el.onchange = e => { if (e.target.closest('[data-bdiff]')) ladder(); }; }
  if (k === 'plan') { ring(); el.onclick = e => { const td = e.target.closest('[data-slot]'); if (!td) return; const s = td.dataset.slot, it = S.plan[s], pick = $('#bapick').value;
      if (it && !it.done) { T.modal(`<h2>${esc(it.a)}</h2><p>هل أنجزت هذا النشاط؟</p><label class="f">مزاجي بعده: <b id="bdmv">6</b>/10</label><input type="range" id="bdm" min="0" max="10" value="6" style="width:100%"><div class="row" style="margin-top:10px"><button class="btn p" type="button" id="bdok">✓ أنجزته</button><button class="btn ghost" type="button" id="bdrm">احذفه من الجدول</button></div>`);
        $('#bdm').oninput = ev => $('#bdmv').textContent = ev.target.value; $('#bdok').onclick = () => { it.done = true; it.m = +$('#bdm').value; save(); T.closeModal(); pane('plan'); T.sfx && T.sfx('chime'); T.hook('exercises', { kind: 'behavioral-activation', activity: it.a, mood: it.m }); };
        $('#bdrm').onclick = () => { delete S.plan[s]; save(); T.closeModal(); pane('plan'); }; return; }
      if (it && it.done) { delete S.plan[s]; save(); pane('plan'); return; }
      if (!pick) return T.toast('اختر نشاطاً من القائمة أولاً'); lastPick = pick; S.plan[s] = { a: pick, done: false }; save(); pane('plan'); T.sfx && T.sfx('pop'); }; }
  if (k === 'trap') el.oninput = e => { const i = e.target.closest('[data-tp]'); if (i) { S.trap[i.dataset.tp] = i.value; save(); } };
}
after.ba = () => {
  pane('mon'); $$('[data-bat]').forEach(b => b.onclick = () => pane(b.dataset.bat));
  let up = false; $('#baflip').onclick = () => { up = !up; const w = $('#bamwrap'); w.classList.add('flip'); setTimeout(() => { w.innerHTML = MODEL(up); w.classList.remove('flip'); }, 350); $('#baflip').innerHTML = ic('arrow') + (up ? ' عد إلى دوامة الاكتئاب' : ' شاهد الدوامة تنقلب'); };
  $('#baprint').onclick = () => T.printDoc('خطتي للتنشيط السلوكي', T.sheetHead('خطتي الأسبوعية للتنشيط السلوكي', ['TCC', 'التنشيط السلوكي']) + `<table><tr><th></th>${DAYS.map(d => `<th>${d}</th>`).join('')}</tr>${PER.map((p, pi) => `<tr><th>${p}</th>${DAYS.map((d, di) => { const it = S.plan[di + '-' + pi]; return `<td style="height:46px">${it ? esc(it.a) + (it.done ? ' ✓' : '') : ''}</td>`; }).join('')}</tr>`).join('')}</table>
    <h2>سلّم أنشطتي</h2><ol>${S.bank.slice().sort((a, b) => a.d - b.d).map(x => `<li>${esc(x.a)} — صعوبة ${x.d}/10</li>`).join('') || '<li>……………………</li>'}</ol><h2>TRAP → TRAC</h2><p>المثير: ${esc(S.trap.tr || '……')}<br>التجنّب: ${esc(S.trap.ap || '……')}<br>المواجهة البديلة: ${esc(S.trap.ac || '……')}</p><p class="cite">مبني على: Martell, Dimidjian & Herman-Dunn (2010); Lejuez et al. (2011).</p>`, 'behavioral-activation');
  $('#bablank').onclick = () => T.printDoc('مراقبة الأنشطة', T.sheetHead('سجلّ مراقبة الأنشطة والمزاج', ['ورقة عمل', 'التنشيط السلوكي']) + `<p>قيّم المزاج، والمتعة (م)، والإنجاز (إ) من 0 إلى 10.</p><table><tr><th>الساعة</th>${DAYS.map(d => `<th>${d}</th>`).join('')}</tr>${Array.from({ length: 16 }, (_, i) => `<tr><td>${i + 7}:00</td>${DAYS.map(() => '<td style="height:30px"></td>').join('')}</tr>`).join('')}</table>`, 'activity-monitoring');
};
T.BA_REF = REF;
}
