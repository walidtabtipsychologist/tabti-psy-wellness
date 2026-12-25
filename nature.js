/* Nature & Psychology — «كل خرجة تجربة مختلفة» (Dec 2026).
   Three layers kept apart: 1) the permanent concept (#nature), 2) each outing's own program, 3) its confirmed logistics (#outing-<id>).
   Outings come from nature-data.js (window.TW_NATURE.outings); nothing is invented: missing details show «يُعلن قريباً». */
(function () {
const T = window.TW; if (!T) return;
const { S, $, esc, ic, V, after } = T;
const D = () => (window.TW_NATURE && window.TW_NATURE.outings) || [];
const WA = (S.brand && S.brand.whatsapp) || 'https://wa.me/213770103059', TG = 'https://t.me/psysortie'; /* the PSY SORTIE Telegram CHANNEL (announcements only) — never a group */
const wa = msg => WA + '?text=' + encodeURIComponent(msg);
const SOON = 'يُعلن قريباً';

const SEASONS = {
  spring: { n: 'الربيع', en: 'Renewal & Self-Discovery', t: 'التجدّد واكتشاف الذات', c: '#4F8F35', bg: 'linear-gradient(160deg,#EAF6E4,#FFFFFF 70%)', ic: 'leaf', topics: ['اكتشاف نقاط القوة', 'الوعي بالمشاعر', 'اكتشاف الذات', 'البدايات الجديدة', 'النموّ الشخصي'] },
  summer: { n: 'الصيف', en: 'Balance & Stress Management', t: 'التوازن وإدارة الضغوط', c: '#2E8C8A', bg: 'linear-gradient(160deg,#E4F4F3,#FFFFFF 70%)', ic: 'wind', topics: ['إدارة ضغوط الحياة اليومية', 'الاسترخاء واليقظة الذهنية', 'تنظيم الانفعالات', 'حدود صحّية', 'العودة إلى اللحظة الحاضرة'] },
  autumn: { n: 'الخريف', en: 'Change & Adaptation', t: 'التغيير والتكيّف', c: '#D9800F', bg: 'linear-gradient(160deg,#FDF0E1,#FFFFFF 70%)', ic: 'layers', topics: ['المرونة النفسية', 'التكيّف مع التغيير', 'التخلّي عن عادات غير مفيدة', 'مراجعة الأهداف الشخصية', 'بناء أنماط سلوكية جديدة'] },
  winter: { n: 'الشتاء', en: 'Inner Reflection & Self-Care', t: 'التأمّل الداخلي والعناية بالذات', c: '#5B4B9A', bg: 'linear-gradient(160deg,#EEEAF8,#FFFFFF 70%)', ic: 'heart', topics: ['التعاطف مع الذات', 'الصمود النفسي', 'فهم الحاجات الشخصية', 'التأمّل والقيم الشخصية', 'عادات العناية بالذات'] } };
const nowSeason = () => { const m = new Date().getMonth(); return m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'summer' : m >= 8 && m <= 10 ? 'autumn' : 'winter'; };
const PH = () => (window.TW_NATURE && window.TW_NATURE.photos) || {}, GAL = () => (window.TW_NATURE && window.TW_NATURE.gallery) || [];
const SHOW = [
  ['meteo', 'La météo émotionnelle', 'اكتشف طقس مشاعرك', 'نشاط جماعي ببطاقات المشاعر: نسمّي «طقسنا» الداخلي اليوم، ونتعلّم التعبير عنه بلغة بسيطة وآمنة.', 'wind', '#2E8C8A'],
  ['theatre', 'Le théâtre intérieur', 'مسرحك الداخلي', 'لعب أدوار مستوحى من السيكودراما حول مواقف خيالية، لاكتشاف العلاقة بين الفكرة والشعور والسلوك.', 'chat', '#7A3E93'],
  ['values', 'Le carrefour des valeurs', 'مفترق القيم والاختيارات', 'تجربة مستوحاة من ACT: نكتشف ما يهمّنا فعلاً، ونختار خطوة صغيرة نحوه.', 'compass', '#1B5E91'],
  ['senses', 'Le défi des cinq sens', 'اكتشف الطبيعة بحواسك الخمس', 'تحدٍّ حسّي في الطبيعة: ما الذي تراه وتسمعه وتلمسه وتشمّه الآن؟ تمرين حيّ لليقظة الذهنية.', 'leaf', '#4F8F35'],
  ['coop', 'Le défi de coopération', 'قوّة التعاون والعمل الجماعي', 'تحدٍّ جماعي رمزي يحتاج تواصلاً وتعاوناً وحلّاً مشتركاً للمشكلة.', 'grid', '#D9800F'],
  ['walk', 'La marche de réflexion', 'خطوات للتأمّل واكتشاف الذات', 'مشي هادئ موجَّه بأسئلة ذات معنى ولحظات صمت، لكل واحد إيقاعه.', 'pulse', '#5B4B9A']];
const actName = x => { const a = SHOW.find(s => s[0] === x); return a ? a[2] : x; };
const slot = (src, label, ico, c) => src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">` : `<div class="npph" style="--c:${c || '#3E7A2A'}">${ic(ico || 'leaf')}<small>صورة حقيقية تُضاف هنا</small></div>`;
const ACTS = [['ورشات نفسية', 'bulb'], ['أنشطة مستوحاة من السيكودراما', 'chat'], ['تحدّيات جماعية تفاعلية', 'grid'], ['تمارين اليقظة الذهنية', 'wind'], ['مشي خفيف في الطبيعة', 'leaf'], ['أنشطة تأمّل وكتابة', 'doc'], ['تجارب إبداعية', 'heart'], ['تمارين مستوحاة من TCC وACT', 'compass']];

const CSS = `<style id="np-css">
.nphero{background:radial-gradient(120% 90% at 85% 0%,#E9F4E6 0%,#F4F8FB 45%,#fff 80%)}
.npmsg{font:800 clamp(19px,3.6vw,26px)/1.6 var(--disp);color:#1F2F5C;max-width:60ch}
.npsub{font-size:16px;color:#4A5367;max-width:70ch}
.nptag{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid #DDE6DA;border-radius:99px;padding:6px 14px;font-weight:700;color:#3E7A2A}
.npfr{font-style:italic;color:#5A6275;direction:ltr;text-align:right}
.npseas{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px}
.npsc{position:relative;border-radius:22px;padding:18px;border:1px solid color-mix(in srgb,var(--c) 22%,#fff);background:var(--bg);overflow:hidden}
.npsc .ph{height:120px;border-radius:14px;margin:-4px -4px 12px;background:var(--img,none) center/cover,var(--bg);display:grid;place-items:center;color:var(--c)}
.npsc .ph svg{width:46px;height:46px;opacity:.75}
.npsc h3{margin:0;color:var(--c);font-size:20px}.npsc .en{font-size:12.5px;color:#7A8296;direction:ltr;text-align:right;margin:2px 0 8px}
.npsc ul{margin:0;padding-inline-start:18px;font-size:14.5px}.npsc li{margin:3px 0}
.npsc .now{position:absolute;top:12px;inset-inline-start:12px;background:var(--c);color:#fff;border-radius:99px;padding:3px 10px;font-size:12px;font-weight:800}
.npnote{font-size:13.5px;color:#5A6275;background:#F6F7FA;border-radius:12px;padding:10px 12px;margin-top:12px}
.npacts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px}
.npacts div{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #E3E8F1;border-radius:14px;padding:12px;font-weight:700}
.npacts svg{width:24px;height:24px;color:#3E7A2A;flex:none}
.nplayers{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}
.nplayers div{border-radius:16px;padding:14px;background:#fff;border:1px solid #E3E8F1;border-top:4px solid var(--c)}
.nplayers b{display:block;font:800 16px var(--disp);color:var(--c);margin-bottom:4px}
.npout{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.npo{display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;border:1px solid #E3E8F1;text-decoration:none;color:inherit}
.npo .ph{height:150px;background:var(--img,none) center/cover,var(--bg);display:grid;place-items:center;color:var(--c)}.npo .ph svg{width:44px;height:44px;opacity:.7}
.npo .bd{padding:14px;display:flex;flex-direction:column;gap:6px;flex:1}.npo h3{margin:0;font-size:18px}
.npo .chips{display:flex;flex-wrap:wrap;gap:6px}.npo .chips span{background:color-mix(in srgb,var(--c) 12%,#fff);color:var(--c);border-radius:99px;padding:3px 10px;font-size:12.5px;font-weight:700}
.npfacts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:8px;margin:6px 0}
.npfacts div{background:#F6F8FB;border-radius:12px;padding:8px 10px;font-size:13.5px}.npfacts b{display:block;font-size:12px;color:#7A8296;font-weight:700}
.npfacts .soon{color:#B86A00;font-weight:700}
.npempty{text-align:center;padding:30px 16px;border:2px dashed #CFE0CB;border-radius:22px;background:#FAFCF9}
.npempty svg{width:40px;height:40px;color:#3E7A2A}
.npemg{display:grid;grid-template-columns:1.45fr 1fr;gap:10px;margin-bottom:6px;align-items:center}.npemg button{all:unset;cursor:zoom-in;border-radius:16px;overflow:hidden;display:block;box-shadow:0 8px 20px rgba(31,47,92,.10)}.npemg img{width:100%;height:auto;display:block}
@media(max-width:700px){.npemg{grid-template-columns:1fr}}
.npempty p{font:800 18px/1.7 var(--disp);color:#1F2F5C;margin:8px 0}
.npsafe ul{margin:0;padding-inline-start:18px}
.nptg{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;border-inline-start:5px solid #229ED9}.nptg>div{flex:1;min-width:240px}.nptg ul{margin:0;padding-inline-start:18px}
.nphx{position:relative;border-radius:26px;overflow:hidden;min-height:440px;display:flex;align-items:flex-end;margin-top:12px;background:#203328}
.nphx>img,.nphx>.npph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.nphx>img{object-position:78% 30%}@media(max-width:700px){.nphx>img{object-position:88% 20%}.nphx .ov{background:linear-gradient(to top,rgba(14,26,20,.92),rgba(14,26,20,.6) 75%,rgba(14,26,20,.25))}}
.nphx .ov{position:relative;width:100%;padding:28px 22px;background:linear-gradient(to top,rgba(14,26,20,.86),rgba(14,26,20,.35) 70%,transparent);color:#fff}
.nphx h1{color:#fff;font-size:clamp(25px,5vw,40px);line-height:1.35;margin:8px 0;max-width:22ch}.nphx p{color:#E8F0EA;max-width:58ch;font-size:16.5px}
.npph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(150deg,color-mix(in srgb,var(--c) 26%,#fff),color-mix(in srgb,var(--c) 8%,#fff));color:var(--c);height:100%;min-height:inherit}
.npph svg{width:54px;height:54px;opacity:.65}.npph small{font-size:11.5px;font-weight:700;opacity:.8;background:rgba(255,255,255,.75);border-radius:99px;padding:2px 10px;color:#3A4256}
.nphx .npph{background:linear-gradient(150deg,#5E8C63,#2F5A45);color:#fff;justify-content:flex-start;padding-top:22px;box-sizing:border-box}
.npill{font-size:12px!important;opacity:.75;margin:0 0 8px}
.nplines{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:4px 0}.nplines span{font:800 15px var(--disp);background:#fff;border:1px solid #DDE6DA;border-radius:99px;padding:8px 16px;color:#1F2F5C}
.npshow{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:16px}
.npa{border-radius:22px;overflow:hidden;background:#fff;border:1px solid #E3E8F1;display:flex;flex-direction:column}
.npa .im{height:190px;min-height:190px;position:relative}.npa .im img{width:100%;height:100%;object-fit:cover;display:block}
.npa .bd{padding:14px 16px}.npa .fr{font-size:12px;letter-spacing:.6px;font-weight:800;color:var(--c);direction:ltr;text-align:right;text-transform:uppercase}
.npa h3{margin:4px 0 6px;font-size:19px}
.nppd{display:grid;grid-template-columns:1.1fr 1fr;gap:18px;align-items:center}.nppd .im{border-radius:22px;overflow:hidden;min-height:320px;height:100%}.nppd .im img{width:100%;height:100%;object-fit:cover}
@media(max-width:760px){.nppd{grid-template-columns:1fr}.nppd .im{min-height:220px}}
.npca{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px}
.npc{border-radius:22px;padding:18px;color:#fff;position:relative;overflow:hidden}.npc h3{color:#fff;margin:0 0 4px;font-size:22px}.npc .en{opacity:.8;font-size:13px;direction:ltr;text-align:right}
.npc p{font-size:16px;line-height:1.75;margin:10px 0}.npc svg.d{width:100%;height:auto;max-height:150px;margin-top:6px}
.npgal{columns:3 220px;column-gap:12px}.npgal button{all:unset;cursor:zoom-in;display:block;margin-bottom:12px;border-radius:16px;overflow:hidden;break-inside:avoid}.npgal img{width:100%;display:block}
.nplb{position:fixed;inset:0;z-index:300;background:rgba(10,14,22,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px}.nplb img{max-width:100%;max-height:80vh;border-radius:12px}.nplb p{color:#fff;margin:0}.nplb button{position:absolute;top:14px;inset-inline-end:14px;width:44px;height:44px;border-radius:50%;border:0;font-size:24px;cursor:pointer}
.npfac{display:grid;grid-template-columns:220px 1fr;gap:18px;align-items:center}.npfac img{width:100%;border-radius:20px;aspect-ratio:4/5;object-fit:cover}@media(max-width:640px){.npfac{grid-template-columns:1fr}.npfac img{max-width:260px;margin:auto}}
.npform{border-radius:24px;padding:20px;background:linear-gradient(160deg,#EEF6EC,#fff 60%);border:1.5px solid #CFE0CB}
.npform .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px}
.npform label{display:block;font-weight:700;font-size:14.5px}.npform .in{margin-top:4px}
.npform .opt{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.npform .opt label{font-weight:600}.npform .opt input{position:absolute;opacity:0}.npform .opt span{display:inline-block;border:1px solid #D5DED3;background:#fff;border-radius:99px;padding:6px 12px;cursor:pointer}.npform .opt input:checked+span{background:#3E7A2A;color:#fff;border-color:#3E7A2A}
html[data-theme=dark] .npa,html[data-theme=dark] .npform{background:#1b2240;color:#fff}
html[data-theme=dark] .npacts div,html[data-theme=dark] .npo,html[data-theme=dark] .nplayers div,html[data-theme=dark] .npfacts div{background:#1b2240;color:#fff}
</style>`;

const phStyle = (o, s) => `--c:${s.c};--bg:${s.bg};${o && o.photo ? `--img:url('${esc(o.photo)}')` : ''}`;
const fact = (l, v) => `<div><b>${l}</b>${v ? esc(v) : `<span class="soon">${SOON}</span>`}</div>`;
const card = o => { const s = SEASONS[o.season] || SEASONS[nowSeason()];
  return `<a class="npo rv" href="#outing-${esc(o.id)}" style="${phStyle(o, s)}"><div class="ph" ${o.photo ? `role="img" aria-label="${esc(o.title)}"` : ''}>${o.photo ? '' : ic(s.ic)}</div><div class="bd"><div class="chips"><span>${s.n}</span>${o.theme ? `<span>${esc(o.theme)}</span>` : ''}${o.status === 'past' ? '<span>أرشيف</span>' : ''}</div><h3>${esc(o.title)}</h3><p class="small muted" style="margin:0">${esc(o.desc || '')}</p>
  <div class="npfacts">${fact('الوجهة', o.destination)}${fact('التاريخ', o.date)}</div><span class="btn ${o.status === 'past' ? 'ghost' : 'p'} sm" style="margin-top:auto;align-self:flex-start">${o.status === 'past' ? 'تفاصيل الخرجة' : 'اكتشف الخرجة'}</span></div></a>`; };

V.nature = () => { const up = D().filter(o => o.status === 'upcoming'), past = D().filter(o => o.status === 'past'), ns = nowSeason(), ph = PH(), pa = ph.activities || {}, gal = GAL().filter(g => g && g.src);
  return `<section class="band" style="padding-top:10px"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="#groups">الجلسات الجماعية</a> / Nature &amp; Psychology</div>
    <div class="nphx">${slot(ph.hero, 'مجموعة صغيرة في الطبيعة مع المؤطّر', 'leaf')}<div class="ov"><span class="nptag">${ic('leaf')} Nature &amp; Psychology</span>
      <h1>ليست مجرد خرجة… إنها تجربة لاكتشاف جوانب جديدة من ذاتك.</h1>
      <p>يوم مختلف يجمع بين الطبيعة والتجربة النفسية والأنشطة التفاعلية، حيث تتحوّل اللحظات المشتركة إلى فرص للتعلّم والاكتشاف.</p>
      ${ph.illustrative ? '<p class="npill">صور توضيحية، لا توثّق خرجات سابقة.</p>' : ''}<div class="row"><a class="btn o" href="#np-register">${ic('check')} اكتشف الخرجة القادمة وسجّل مشاركتك</a><a class="btn ghost" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.5)" href="#np-acts">الأنشطة</a></div></div></div></div></section>

  <section class="band" style="padding:6px 0"><div class="wrap" style="text-align:center"><h2 style="margin:6px 0">ماذا لو منحت نفسك يوماً مختلفاً؟</h2>
    <div class="nplines">${['فكّر', 'تفاعل', 'اكتشف', 'شارك التجربة'].map(x => `<span>${x}</span>`).join('')}</div>
    <p class="npmsg" style="margin:10px auto">لا نقدّم لك نفس البرنامج في كل مرة. نصمّم لكل خرجة تجربة مختلفة، مستوحاة من موضوع نفسي محدّد، وطبيعة المكان، وروح الموسم.</p>
    <p class="npfr" style="text-align:center">Une expérience renouvelée à chaque sortie, inspirée par la saison, la nature et un thème psychologique spécifique.</p></div></section>

  <section class="band"><div class="wrap"><div class="sec-head"><span class="kicker">الفكرة الثابتة</span><h2>مفهوم واحد. تجارب مختلفة. لكل خرجة قصّتها.</h2></div>
    <p>خرجات جماعية صغيرة في الطبيعة، يؤطّرها أخصائي نفسي عيادي، تجمع بين <b>موضوع نفسي واحد</b> و<b>أنشطة تفاعلية</b> و<b>المكان والموسم</b>. الطبيعة هنا مساحة جديدة للتواصل والتأمّل والتجربة.</p>
    <div class="nplayers">${[['#1B5E91', 'المفهوم الدائم', 'إطار نفسي علمي (TCC، ACT، اليقظة الذهنية)، مجموعات صغيرة، تقييم أولي للملاءمة، واحترام الخصوصية.'], ['#3E7A2A', 'برنامج كل خرجة', 'موضوع نفسي خاص، وأنشطة مختارة له وللمكان. لا تتضمّن كل خرجة كل الأنشطة، ولا تتبع نفس الجدول.'], ['#D9800F', 'التفاصيل العملية', 'الوجهة والتاريخ والمدّة وطريقة التسجيل: لا تُنشر إلا بعد تأكيدها، لكل خرجة على حدة.']].map(([c, t, d]) => `<div style="--c:${c}"><b>${t}</b><span class="small">${d}</span></div>`).join('')}</div></div></section>

  <section class="band" id="np-acts" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">هنا لا تكتفي بالمشاهدة… بل تصبح جزءاً من التجربة</span><h2>اكتشف نفسك بطريقة لم تجرّبها من قبل</h2></div>
    <div class="npshow">${SHOW.map(([k, fr, ar, d, i, c]) => `<div class="npa rv" style="--c:${c}"><div class="im">${slot(pa[k], ar, i, c)}</div><div class="bd"><div class="fr">${fr}</div><h3>${ar}</h3><p class="small" style="margin:0">${d}</p></div></div>`).join('')}</div>
    <p class="npnote">${ic('bulb')} أمثلة لأنشطة ممكنة. لكل خرجة أنشطتها المختارة حسب موضوعها وموسمها ووجهتها.${ph.illustrative ? ' الصور توضيحية ولا توثّق خرجات سابقة.' : ''}</p></div></section>

  <section class="band" style="padding-top:8px"><div class="wrap"><div class="nppd"><div><span class="kicker">التعلّم بالتجربة</span><h2 style="margin:4px 0 8px">عِش التجربة… لا تكتفِ بالاستماع إليها.</h2>
      <p>بعض الأنشطة مستوحاة من السيكودراما والتعلّم التجريبي: نجلس في دائرة، نستعمل كراسي تمثّل وجهات نظر مختلفة في موقف خيالي، ونتبادل الأدوار في مجموعات صغيرة، ثم نتأمّل معاً ما لاحظناه.</p>
      <ul class="small"><li>المشاركة <b>تطوّعية</b> دائماً: يمكنك أن تكتفي بالملاحظة.</li><li>المواقف <b>خيالية</b>: لا أحد مُطالب بكشف قصّته الشخصية.</li><li>إطار <b>منظّم وآمن نفسياً</b>، يقوده أخصائي نفسي.</li><li>هذه أنشطة تعلّم تجريبي، <b>وليست علاجاً نفسياً مكثّفاً</b> ولا جلسات سيكودراما علاجية.</li></ul></div>
    <div class="im">${slot(ph.psychodrama, 'دائرة وكراسي لوجهات نظر مختلفة', 'chat', '#7A3E93')}</div></div></div></section>

  <section class="band" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">من المفهوم إلى التجربة</span><h2>TCC و ACT في الطبيعة</h2></div><div class="npca">
    <div class="npc" style="background:linear-gradient(150deg,#1B5E91,#2E7BB8)"><h3>TCC</h3><div class="en">Cognitive Behavioral Therapy</div><p>اكتشاف العلاقة بين الأفكار والمشاعر والسلوكيات، وتجربة طرق أكثر توازناً في التعامل مع المواقف.</p>
      <svg class="d" viewBox="0 0 300 130" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2" opacity=".85"><path d="M150 22 L245 105 L55 105 Z" stroke-dasharray="5 5"/></g><g fill="#fff" font-family="inherit" font-size="15" font-weight="800" text-anchor="middle"><circle cx="150" cy="22" r="18" fill="rgba(255,255,255,.18)"/><text x="150" y="54">فكرة</text><circle cx="245" cy="105" r="18" fill="rgba(255,255,255,.18)"/><text x="245" y="80">شعور</text><circle cx="55" cy="105" r="18" fill="rgba(255,255,255,.18)"/><text x="55" y="80">سلوك</text></g></svg></div>
    <div class="npc" style="background:linear-gradient(150deg,#3E7A2A,#5E9D45)"><h3>ACT</h3><div class="en">Acceptance and Commitment Therapy</div><p>تعلّم ملاحظة الأفكار والمشاعر، وتحديد القيم الشخصية، واختيار خطوات عملية تتماشى معها.</p>
      <svg class="d" viewBox="0 0 300 130" aria-hidden="true"><g fill="#fff" font-family="inherit" font-size="15" font-weight="800" text-anchor="middle"><rect x="10" y="45" width="80" height="40" rx="20" fill="rgba(255,255,255,.18)"/><text x="50" y="70">خطوة</text><rect x="110" y="45" width="80" height="40" rx="20" fill="rgba(255,255,255,.18)"/><text x="150" y="70">قيمي</text><rect x="210" y="45" width="80" height="40" rx="20" fill="rgba(255,255,255,.18)"/><text x="250" y="70">ألاحظ</text></g><g stroke="#fff" stroke-width="2.5" fill="none"><path d="M93 65h14M193 65h14"/></g></svg></div></div></div></section>

  <section class="band" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">مصدر إلهام، لا باقات ثابتة</span><h2>كل موسم يحمل تجربة مختلفة</h2></div>
    <div class="npseas">${Object.entries(SEASONS).map(([k, s]) => `<div class="npsc rv" style="--c:${s.c};--bg:${s.bg}">${k === ns ? '<span class="now">الموسم الحالي</span>' : ''}<div class="ph">${ic(s.ic)}</div><h3>${s.n}: ${s.t}</h3><div class="en">${s.en}</div><ul>${s.topics.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <p class="npnote">${ic('bulb')} أمثلة توضيحية للمواضيع الممكنة، وليست برامج موسمية مؤكّدة ولا وعوداً ثابتة. يُعلن موضوع كل خرجة على حدة.</p></div></section>

  <section class="band" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">مزيج مختلف في كل مرة</span><h2>ليست هناك خرجة تشبه الأخرى</h2></div>
    <p>قد تكون رحلتك القادمة حول اكتشاف الذات، أو إدارة الضغوط، أو المرونة النفسية، أو العلاقات، أو القيم الشخصية… تُختار الأنشطة حسب موضوع الخرجة ووجهتها، وقد تجمع خرجة واحدة بين بعض هذه العناصر فقط:</p>
    <div class="npacts">${ACTS.map(([t, i]) => `<div>${ic(i)}<span>${t}</span></div>`).join('')}</div></div></section>

  <section class="band" id="np-upcoming" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">كل خرجة تحمل موضوعاً نفسياً وتجربة مختلفة</span><h2>التجارب القادمة</h2></div>
    ${up.length ? `<div class="npout">${up.map(card).join('')}</div>` : `<div class="npempty"><div class="npemg">${[['assets/nature/poster.webp', 'Nature & Psychology: ليست مجرد خرجة'], ['assets/nature/collage.webp', 'أجواء خرجات Nature & Psychology']].map(([src, alt]) => `<button type="button" data-npz="${src}" aria-label="${alt}"><img src="${src}" alt="${alt}" loading="lazy"></button>`).join('')}</div><small class="npill" style="display:block;color:#5A6275">صور توضيحية، لا توثّق خرجات سابقة.</small><p>نحضّر لتجارب جديدة… تابعونا لاكتشاف الخرجة القادمة.</p><div class="row" style="justify-content:center"><a class="btn p sm" href="#np-register">سجّل اهتمامك</a><a class="btn ghost sm" href="${TG}" target="_blank" rel="noopener">تابع قناة PSY SORTIE (اختياري)</a></div></div>`}</div></section>

  <section class="band" style="padding-top:8px"><div class="wrap"><div class="card nptg"><div><span class="kicker">اختياري تماماً</span><h3 style="margin:4px 0">قناة PSY SORTIE على تيليغرام</h3>
    <p class="small" style="margin:0 0 6px">قناة إعلانات فقط، وليست مجموعة نقاش: نعلن فيها الخرجات القادمة، ونشارك محتوى تثقيفياً وتحديثات التنظيم.</p>
    <ul class="small"><li>المشتركون <b>لا يرون أرقام هواتف بعضهم</b> ولا أسماءهم.</li><li>معلومات التسجيل <b>لا تُنشر في القناة أبداً</b> وتبقى خاصة.</li><li>الانضمام إلى القناة <b>غير مطلوب</b> للتسجيل في أي خرجة.</li></ul></div>
    <a class="btn ghost" href="${TG}" target="_blank" rel="noopener">${ic('arrow')} افتح القناة</a></div></div></section>

  ${past.length ? `<section class="band" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">ذكريات وتجارب</span><h2>خرجات سابقة</h2></div><div class="npout">${past.map(card).join('')}</div></div></section>` : ''}

  ${gal.length ? `<section class="band" style="padding-top:8px"><div class="wrap"><div class="sec-head"><span class="kicker">من خرجاتنا</span><h2>لحظات من التجربة</h2></div><div class="npgal">${gal.map((g, i) => `<button type="button" data-npg="${i}"><img src="${esc(g.src)}" alt="${esc(g.caption || '')}" loading="lazy"></button>`).join('')}</div></div></section>` : ''}

  <section class="band" id="np-register" style="padding-top:8px"><div class="wrap"><form class="npform" id="npf" data-nogate><span class="kicker">التسجيل</span><h2 style="margin:4px 0">اكتشف الخرجة القادمة وسجّل مشاركتك</h2>
    <p class="small muted" style="margin-top:0">نرسل طلبك عبر واتساب. يسبق التأكيدَ تقييمٌ قصير للملاءمة. لا نطلب إلا ما يحتاجه التنظيم، ومعلومات التسجيل تبقى خاصة: لا تُنشر في قناة تيليغرام ولا يراها المشاركون الآخرون.</p>
    <div class="g"><label>الاسم أو الاسم المستعار<input class="in" name="name" required maxlength="60"></label>
      <label>الخرجة<select class="in" name="out"><option value="">الخرجة القادمة، أيّاً كان موضوعها</option>${up.map(o => `<option value="${esc(o.title)}">${esc(o.title)}</option>`).join('')}</select></label>
      <label>الولاية أو المدينة<input class="in" name="city" maxlength="40"></label><label>عدد المشاركين<input class="in" name="n" type="number" min="1" max="6" value="1"></label></div>
    <label style="margin-top:10px">الفئة العمرية<div class="opt">${['18–25', '26–35', '36–50', '+50'].map(x => `<label><input type="radio" name="age" value="${x}"><span>${x}</span></label>`).join('')}</div></label>
    <label style="margin-top:10px">ما الذي يجذبك أكثر؟<div class="opt">${['اكتشاف الذات', 'إدارة الضغوط', 'المرونة النفسية', 'العلاقات', 'القيم الشخصية', 'الهدوء والطبيعة'].map(x => `<label><input type="checkbox" name="int" value="${x}"><span>${x}</span></label>`).join('')}</div></label>
    <label style="margin-top:10px">هل لديك قيود صحّية مع المشي الخفيف؟<div class="opt">${['لا', 'نعم، سأوضّحها في الرسالة'].map(x => `<label><input type="radio" name="phys" value="${x}"><span>${x}</span></label>`).join('')}</div></label>
    <label style="margin-top:10px">هل أنت حالياً في متابعة نفسية أو طبية؟ (يساعدنا على تقييم الملاءمة)<div class="opt">${['لا', 'نعم', 'أفضّل الحديث عنها شخصياً'].map(x => `<label><input type="radio" name="fu" value="${x}"><span>${x}</span></label>`).join('')}</div></label>
    <label class="chk" style="margin-top:12px"><input type="checkbox" name="ok" required><span>أوافق على إرسال هذه المعلومات عبر واتساب لغرض التنظيم فقط.</span></label>
    <p class="err" id="nperr"></p><button class="btn o" type="submit">${ic('wa')} أرسل طلب المشاركة عبر واتساب</button></form></div></section>

  <section class="band" style="padding-top:8px"><div class="wrap"><div class="card npsafe" style="border-inline-start:5px solid #3E7A2A"><h3 style="margin-top:0">${ic('shield')} إطار آمن ومهني</h3><ul class="small">
    <li>تقييم أولي للملاءمة قبل المشاركة في أي خرجة.</li><li>مجموعات صغيرة، وترتيبات واضحة لحماية الخصوصية في الأماكن المفتوحة: لا أحد مُلزَم بمشاركة ما لا يريد.</li>
    <li>الخرجات نشاط نفسي تربوي جماعي، ولا تُغني عن المتابعة الطبية أو العلاج الفردي عند الحاجة.</li><li>مجهود بدني خفيف، يُعلَن مستواه مع تفاصيل كل خرجة.</li>
    <li>في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.</li></ul></div></div></section>`; };
after.nature = () => { if (!$('#np-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const f = $('#npf'); if (f) f.onsubmit = e => { e.preventDefault(); const d = new FormData(f), name = (d.get('name') || '').trim();
    if (!name) { $('#nperr').textContent = 'اكتب اسمك أو اسماً مستعاراً.'; return; }
    const r = { name, out: d.get('out') || 'الخرجة القادمة', city: (d.get('city') || '').trim(), n: d.get('n') || '1', age: d.get('age') || '', int: d.getAll('int'), phys: d.get('phys') || '', fu: d.get('fu') || '', at: new Date().toISOString() };
    try { const L = T.store.get('nature_regs') || []; L.push(r); T.store.set('nature_regs', L.slice(-20)); } catch (x) { }
    T.hook && T.hook('nature-register', { out: r.out, n: r.n });
    const msg = `مرحباً، أرغب في المشاركة في خرجة Nature & Psychology.\n\nالاسم: ${r.name}\nالخرجة: ${r.out}\nالولاية: ${r.city || '…'}\nعدد المشاركين: ${r.n}\nالفئة العمرية: ${r.age || '…'}\nما يجذبني: ${r.int.join('، ') || '…'}\nقيود صحّية مع المشي: ${r.phys || '…'}\nمتابعة نفسية أو طبية حالياً: ${r.fu || '…'}\n\nأرجو إعلامي بالتفاصيل وخطوات التأكيد.`;
    const lk = document.createElement('a'); lk.href = wa(msg); lk.target = '_blank'; lk.rel = 'noopener'; document.body.appendChild(lk); lk.click(); lk.remove(); T.toast && T.toast('فُتح واتساب برسالتك الجاهزة ✓'); };
  document.querySelectorAll('[data-npz]').forEach(b => b.onclick = () => { const lb = document.createElement('div'); lb.className = 'nplb'; lb.innerHTML = `<button type="button" aria-label="إغلاق">×</button><img src="${esc(b.dataset.npz)}" alt=""><p>صورة توضيحية</p>`; lb.onclick = e => { if (e.target === lb || e.target.tagName === 'BUTTON') lb.remove(); }; document.body.appendChild(lb); });
  document.querySelectorAll('[data-npg]').forEach(b => b.onclick = () => { const g = GAL().filter(x => x && x.src)[+b.dataset.npg]; const lb = document.createElement('div'); lb.className = 'nplb'; lb.innerHTML = `<button type="button" aria-label="إغلاق">×</button><img src="${esc(g.src)}" alt=""><p>${esc(g.caption || '')}</p>`; lb.onclick = e => { if (e.target === lb || e.target.tagName === 'BUTTON') lb.remove(); }; document.body.appendChild(lb); });
};

document.addEventListener('click', e => { const a = e.target.closest('a[href^="#np-"]'); if (!a) return; const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return; e.preventDefault(); e.stopPropagation(); window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); }, true);
T.NP = { SEASONS, SHOW, ACTS, card, D, PH, GAL, nowSeason, wa, TG, slot, actName, CSS, baseAfter: () => after.nature };
/* one page per outing: program first, then confirmed logistics, then booking */
const outingView = o => { const s = SEASONS[o.season] || SEASONS[nowSeason()], acts = o.activities || [];
  const msg = `مرحباً، أرغب في ${o.status === 'past' ? 'معرفة المزيد عن' : 'التسجيل أو الاستفسار عن'} خرجة Nature & Psychology: «${o.title}».\n\nالاسم: …\nعدد المشاركين: …`;
  return `<section class="phead nphero" style="background:${s.bg}"><div class="wrap"><div class="crumb"><a href="#home">الرئيسية</a> / <a href="#nature">Nature &amp; Psychology</a> / ${esc(o.title)}</div>
    <span class="nptag" style="color:${s.c}">${ic(s.ic)} ${s.n}${o.theme ? ' · ' + esc(o.theme) : ''}</span><h1 style="margin:10px 0 6px">${esc(o.title)}</h1><p class="npsub">${esc(o.desc || '')}</p></div></section>
  ${o.photo ? `<section class="band" style="padding:8px 0"><div class="wrap"><img src="${esc(o.photo)}" alt="${esc(o.title)}" style="width:100%;max-height:420px;object-fit:cover;border-radius:22px"></div></section>` : ''}
  <section class="band"><div class="wrap"><div class="grid two">
    <div class="card" style="border-top:4px solid ${s.c}"><span class="kicker">برنامج هذه الخرجة</span><h2 style="margin:4px 0">${esc(o.theme || 'الموضوع النفسي')}</h2>${o.profile ? `<p><b>لمن تناسب؟</b> ${esc(o.profile)}</p>` : ''}
      ${acts.length ? `<p class="f">الأنشطة الرئيسية:</p><ul>${acts.map(a => `<li>${esc(actName(a))}</li>`).join('')}</ul>` : `<p class="small muted">تُعلن أنشطة هذه الخرجة قريباً.</p>`}</div>
    <div class="card" style="border-top:4px solid #D9800F"><span class="kicker">التفاصيل العملية</span><div class="npfacts">${fact('الوجهة', o.destination)}${fact('التاريخ', o.date)}${fact('المدّة', o.duration)}${fact('عدد الأماكن', o.places)}${fact('المساهمة', o.price)}</div>
      ${o.status === 'past' ? '<p class="small muted">هذه خرجة سابقة.</p>' : ''}<a class="btn p" href="${wa(msg)}" target="_blank" rel="noopener">${ic('wa')} ${o.status === 'past' ? 'أعلمني بخرجة مشابهة' : 'سجّل أو استفسر عبر واتساب'}</a>
      <p class="small muted" style="margin-bottom:0">يسبق التسجيلَ تقييمٌ قصير للملاءمة. لا يُعدّ الضغط على الزر تسجيلاً نهائياً.</p></div></div>
    ${T.NPD ? T.NPD.outingBlock(o) : ''}
    <p class="npnote">هذه الخرجة جزء من مفهوم <a href="#nature">Nature &amp; Psychology</a>: نفس الإطار المهني، وتجربة مختلفة في كل مرة.</p></div></section>`; };
D().filter(o => o.status !== 'draft').forEach(o => { V['outing-' + o.id] = () => outingView(o); after['outing-' + o.id] = after.nature; });

/* entry points: group sessions page + services */
const NCARD = `<section class="band" style="padding:10px 0"><div class="wrap"><a class="card" href="#nature" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit;border-inline-start:5px solid #3E7A2A">${T.icBox('leaf', 'sage')}<div><b>Nature &amp; Psychology: كل خرجة تجربة مختلفة</b><p class="small muted" style="margin:4px 0 0">موضوع نفسي جديد، ووجهة وموسم مختلفان، في كل خرجة. اكتشف التجارب القادمة.</p></div></a></div></section>`;
const pg = V.groups; if (pg) V.groups = (...a) => { const h = pg(...a), i = h.indexOf('</section>'); return i < 0 ? h + NCARD : h.slice(0, i + 10) + NCARD + h.slice(i + 10); };
})();
