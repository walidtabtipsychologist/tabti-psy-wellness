/* Recovery (NoFap) page: motion-graphics + interactive activities on top of the existing programme (#pr).
   Unified methodology: CBT frame, ACT core, relapse prevention, self-compassion. Everything stays on the device. */
(function () {
const T = window.TW; if (!T || !T.V.pr) return;
const V = T.V, after = T.after, esc = T.esc;
const WA = '213770103059', wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const snd = k => { try { T.sfx && T.sfx(k); } catch (e) { } };

const CSS = `<style id="prfx-css">
.pf{--pf1:#6D2077;--pf2:#1B5E91;--pf3:#5B9E38;--pf4:#F39200;--pfs:#F5EEF9}
.pf-sec{padding:26px 0}.pf-sec h2{display:flex;gap:10px;align-items:center;margin:0 0 6px}.pf-sec h2 .pfi{width:42px;height:42px;flex:none}
.pf-sub{color:var(--mut);margin:0 0 16px}
.pf-card{background:#fff;border:1px solid #ECE6F1;border-radius:22px;padding:18px;box-shadow:0 8px 24px rgba(23,59,92,.06);position:relative;overflow:hidden}
html[data-theme=dark] .pf-card{background:#1d2340;border-color:#2c3560}
.pf-hero{background:linear-gradient(135deg,#F3ECF8,#EAF2FA 60%,#EEF7EA);border-radius:28px;padding:26px 20px;position:relative;overflow:hidden}
html[data-theme=dark] .pf-hero{background:linear-gradient(135deg,#2a1f3a,#172640)}
.pf-hero h2{font-size:clamp(24px,4vw,36px);margin:8px 0}.pf-hero p{max-width:40em}
.pf-waves{position:absolute;inset:auto 0 0 0;height:90px;opacity:.5;pointer-events:none}
.pf-waves path{animation:pfw 7s linear infinite}.pf-waves path:nth-child(2){animation-duration:11s;opacity:.6}
@keyframes pfw{to{transform:translateX(-50%)}}
.pf-stats{display:flex;gap:12px;flex-wrap:wrap;margin:16px 0}.pf-stats div{background:#fff;border-radius:18px;padding:10px 16px;text-align:center;min-width:92px;box-shadow:0 4px 14px rgba(0,0,0,.05)}
html[data-theme=dark] .pf-stats div{background:#232b4d}
.pf-stats b{display:block;font:800 26px var(--disp,inherit);color:var(--pf1)}.pf-stats span{font-size:.85em;color:var(--mut)}
.pf-tag{display:inline-block;background:var(--pf1);color:#fff;border-radius:99px;padding:3px 12px;font-size:.82em;font-weight:700}
.pf-grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
/* habit loop */
.pf-loop{position:relative;width:min(100%,360px);aspect-ratio:1;margin:0 auto}.pf-loop svg{position:absolute;inset:0;width:100%;height:100%}
.pf-loop .rot{transform-origin:50% 50%;animation:pfr 9s linear infinite reverse}@keyframes pfr{to{transform:rotate(360deg)}}
.pf-node{position:absolute;transform:translate(-50%,-50%);width:31%;border:0;border-radius:16px;padding:8px 6px;background:#fff;font:700 .8rem/1.35 inherit;color:#2A3042;box-shadow:0 4px 14px rgba(23,59,92,.14);cursor:pointer;border-top:4px solid var(--c);transition:transform .3s}
.pf-node:hover,.pf-node[aria-pressed=true]{transform:translate(-50%,-50%) scale(1.08);box-shadow:0 0 0 3px var(--c)}
.pf-node i{display:block;font-style:normal;font-size:1.4em}
.pf-mid{position:absolute;inset:36%;display:grid;place-items:center;text-align:center;font-weight:800;color:var(--pf1)}
.pf-out{margin-top:12px;min-height:64px;border-inline-start:5px solid var(--pf1);background:var(--pfs);border-radius:14px;padding:10px 14px;animation:pfin .5s}
html[data-theme=dark] .pf-out{background:#2a2346}
@keyframes pfin{from{opacity:0;transform:translateY(8px)}}
/* urge wave */
.pf-wave{height:170px;border-radius:18px;background:linear-gradient(#EAF2FA,#fff);position:relative;overflow:hidden}
html[data-theme=dark] .pf-wave{background:linear-gradient(#1b2b45,#1d2340)}
.pf-wave svg{position:absolute;inset:0;width:100%;height:100%}
.pf-surfer{transition:transform 1s ease}
.pf-phase{font-weight:800;color:var(--pf2);font-size:1.1em;text-align:center;margin:10px 0 4px}
.pf-timer{font:800 32px var(--disp,inherit);text-align:center;color:var(--pf1)}
.pf-breath{width:70px;height:70px;border-radius:50%;margin:8px auto;background:radial-gradient(circle,#fff,var(--pf3));transform:scale(.7);opacity:.8}
.pf-breath.on{animation:pfb 10s ease-in-out infinite}@keyframes pfb{0%,100%{transform:scale(.7)}40%{transform:scale(1.1)}}
/* stopp */
.pf-steps{display:flex;gap:8px;margin-bottom:12px}.pf-steps button{flex:1;border:0;border-radius:14px;padding:10px 0;font:800 1.2em inherit;background:#F1ECF5;color:var(--pf1);cursor:pointer;transition:all .3s}
.pf-steps button[aria-pressed=true]{background:var(--pf1);color:#fff;transform:translateY(-3px)}
.pf-stp{display:grid;grid-template-columns:90px 1fr;gap:14px;align-items:center;animation:pfin .45s}.pf-stp svg{width:90px;height:90px}
.pf-stp h3{margin:0 0 4px}
/* chips */
.pf-chips{display:flex;flex-wrap:wrap;gap:8px}.pf-chips button{border:2px solid #E3DAEA;background:#fff;border-radius:99px;padding:8px 14px;cursor:pointer;font:600 .95em inherit;transition:all .25s;color:#2A3042}
.pf-chips button[aria-pressed=true]{background:var(--pf1);border-color:var(--pf1);color:#fff;transform:scale(1.05)}
/* flip cards */
.pf-flip{perspective:900px;cursor:pointer;min-height:150px;border:0;background:none;padding:0;text-align:inherit;font:inherit;color:inherit}
.pf-flip .in{position:relative;width:100%;min-height:150px;transition:transform .7s;transform-style:preserve-3d}
.pf-flip[aria-pressed=true] .in{transform:rotateY(180deg)}
.pf-flip .f,.pf-flip .b{position:absolute;inset:0;backface-visibility:hidden;border-radius:18px;padding:14px;display:flex;flex-direction:column;justify-content:center;gap:6px}
.pf-flip .f{background:#fff;border:2px dashed #D8CCE3;font-weight:700;color:#2A3042}.pf-flip .b{transform:rotateY(180deg);color:#fff}
.pf-flip .b.t{background:linear-gradient(135deg,#5B9E38,#3d7a22)}.pf-flip .b.m{background:linear-gradient(135deg,#6D2077,#1B5E91)}
.pf-flip small{opacity:.8}
/* ring */
.pf-ring{width:200px;height:200px;margin:0 auto;display:block}.pf-ring .arc{transition:stroke-dashoffset 1.2s ease}
.pf-weeks{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}.pf-weeks button{width:34px;height:34px;border-radius:50%;border:2px solid var(--pf2);background:#fff;color:var(--pf2);font-weight:800;cursor:pointer}
.pf-weeks button[aria-pressed=true]{background:var(--pf2);color:#fff}
/* pillars */
.pf-pil{border-top:5px solid var(--c)}.pf-pil svg{width:54px;height:54px}.pf-pil h3{margin:6px 0 4px;font-size:1.05em}.pf-pil p{margin:0;font-size:.92em}
.pf-pil .pulse{animation:pfp 3s ease-in-out infinite;transform-origin:center}@keyframes pfp{50%{transform:scale(1.08)}}
/* book */
.pf-book{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:center}
.pf-cover{aspect-ratio:3/4;border-radius:12px 18px 18px 12px;background:linear-gradient(160deg,#6D2077,#1B5E91);color:#fff;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:-6px 10px 24px rgba(23,59,92,.28);animation:pff 5s ease-in-out infinite}
@keyframes pff{50%{transform:translateY(-6px) rotate(-1.5deg)}}
.pf-cover b{font-size:.95em;line-height:1.4}.pf-cover small{opacity:.85;font-size:.72em}
.pf-note{background:#FFF4E5;border:1px solid #F6D8AE;color:#7a4a00;border-radius:14px;padding:10px 14px;margin:10px 0;font-weight:600}
html[data-theme=dark] .pf-note{background:#3a2c16;color:#ffd9a0;border-color:#5c4420}
.pf .rv-in{opacity:0;transform:translateY(16px);transition:opacity .7s,transform .7s}.pf .rv-in.on{opacity:1;transform:none}
.pf-th{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.pf-th .pf-card svg.ill{width:100%;height:150px;display:block;margin-bottom:8px}
.pf-th h3{margin:0 0 6px;font-size:1.05em}.pf-th p{margin:0;font-size:.93em;line-height:1.8}
.pf-dot{animation:pfdot 3s ease-in-out infinite}@keyframes pfdot{0%{transform:translate(0,0)}50%{transform:translate(0,-60px)}100%{transform:translate(0,0)}}
.pf-path-old{stroke-dasharray:6 0;animation:none}.pf-path-new{stroke-dasharray:8 8;animation:pfdash 2.4s linear infinite}@keyframes pfdash{to{stroke-dashoffset:-32}}
.pf-walk{animation:pfwalk 6s ease-in-out infinite}@keyframes pfwalk{0%,10%{offset-distance:0%}90%,100%{offset-distance:100%}}
.pf-bar{animation:pfbar 4s ease-in-out infinite;transform-origin:bottom}@keyframes pfbar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.pf-bar:nth-child(2){animation-delay:.4s}.pf-bar:nth-child(3){animation-delay:.8s}.pf-bar:nth-child(4){animation-delay:1.2s}
.pf-fade{animation:pffade 4s ease-in-out infinite}@keyframes pffade{0%,100%{opacity:.25}50%{opacity:1}}
@media(max-width:560px){.pf-book{grid-template-columns:1fr}.pf-cover{max-width:170px}.pf-stp{grid-template-columns:70px 1fr}.pf-stp svg{width:70px;height:70px}}
@media(prefers-reduced-motion:reduce){.pf *{animation:none!important;transition:none!important}.pf .rv-in{opacity:1;transform:none}}
</style>`;

/* ---------- small animated SVG icons (drawn here, brand colours) ---------- */
const SV = {
  brain: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><path class="pulse" d="M18 14a6 6 0 0 0-6 6 5 5 0 0 0 1 9 6 6 0 0 0 11 4V16a4 4 0 0 0-6-2zM30 14a6 6 0 0 1 6 6 5 5 0 0 1-1 9 6 6 0 0 1-11 4" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  wave: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><path d="M6 28c6-10 10-10 14 0s8 10 14 0 8-8 8-8" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><animate attributeName="d" dur="3s" repeatCount="indefinite" values="M6 28c6-10 10-10 14 0s8 10 14 0 8-8 8-8;M6 24c6-6 10-6 14 4s8 6 14-4 8-4 8-4;M6 28c6-10 10-10 14 0s8 10 14 0 8-8 8-8"/></path></svg>`,
  stop: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><path class="pulse" d="M17 8h14l9 9v14l-9 9H17l-9-9V17z" fill="${c}"/><rect x="16" y="22" width="16" height="4" rx="2" fill="#fff"/></svg>`,
  heart: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><path class="pulse" d="M24 36s-11-7-11-15a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 8-11 15-11 15z" fill="${c}"/></svg>`,
  compass: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><circle cx="24" cy="24" r="13" fill="none" stroke="${c}" stroke-width="2.4"/><g style="transform-origin:24px 24px;animation:pfr 6s ease-in-out infinite alternate"><path d="M24 13l4 11-4 11-4-11z" fill="${c}"/></g></svg>`,
  cycle: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><g style="transform-origin:24px 24px;animation:pfr 5s linear infinite"><path d="M36 24a12 12 0 1 1-4-9" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M33 9l0 7-7 0" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  shield: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><path class="pulse" d="M24 8l13 5v9c0 9-6 15-13 18-7-3-13-9-13-18v-9z" fill="${c}"/><path d="M18 24l4 4 8-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  book: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><path d="M12 13h10a4 4 0 0 1 4 4v19a3 3 0 0 0-3-3H12zM36 13H26v23a3 3 0 0 1 3-3h7z" fill="none" stroke="${c}" stroke-width="2.4"/><path d="M15 19h6M15 24h6M29 19h4" stroke="${c}" stroke-width="2"><animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></path></svg>`,
  ring: c => `<svg class="pfi" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${c}" opacity=".12"/><circle cx="24" cy="24" r="12" fill="none" stroke="${c}" stroke-opacity=".25" stroke-width="5"/><circle cx="24" cy="24" r="12" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="75" stroke-dashoffset="75" transform="rotate(-90 24 24)"><animate attributeName="stroke-dashoffset" values="75;10;75" dur="4s" repeatCount="indefinite"/></circle></svg>`,
};
const H = (icon, c, t, sub) => `<h2>${SV[icon](c)}${t}</h2>${sub ? `<p class="pf-sub">${sub}</p>` : ''}`;

/* ---------- data ---------- */
const LOOP = [['🔔', 'المثير', '#1B5E91', 'ملل، أو وحدة، أو هاتف في السرير ليلاً، أو ضغط بعد يوم صعب.', 'لاحظ المثير وسمِّه. غيّر المكان أو أبعد الهاتف عن السرير.'],
  ['🌊', 'الرغبة الملحّة', '#6D2077', 'موجة قوية تقول: «الآن، ولو مرة واحدة».', 'الرغبة موجة: ترتفع ثم تنخفض وحدها إن لم تطعها. جرّب ركوبها أدناه.'],
  ['📱', 'السلوك', '#F39200', 'المشاهدة أو العادة السرية لتهدئة الشعور بسرعة.', 'أداة STOPP: توقّف، تنفّس، لاحظ، ابتعد قليلاً، افعل ما ينفع.'],
  ['😮‍💨', 'راحة قصيرة', '#5B9E38', 'هدوء سريع لدقائق، يعلّم الدماغ أن هذا هو الحلّ.', 'ابحث عن الحاجة الحقيقية خلف الراحة: نوم؟ تواصل؟ حركة؟'],
  ['😔', 'خزي وندم', '#173B5C', 'ثقل وجلد للذات، يرفع التوتر فيعيد الدورة.', 'الرحمة بالذات تكسر الدورة: «زلّة سلوك، لا تعريف لقيمتي».']];
const STOPP = [['S', 'توقّف', 'جمّد الحركة نحو الشاشة. ثانية واحدة تكفي لتعود القيادة لك.', 'stop'],
  ['T', 'خذ نفساً', 'شهيق هادئ من الأنف، وزفير أطول من الفم. مرّتان أو ثلاث.', 'wave'],
  ['O', 'لاحظ', 'ماذا أشعر؟ أين في جسدي؟ ما الفكرة؟ هل أنا جائع أو غاضب أو وحيد أو متعب؟', 'brain'],
  ['P', 'ابتعد قليلاً', 'انظر من بعيد: ماذا ستقول لصديق في مكانك؟ كيف سترى هذا غداً صباحاً؟', 'compass'],
  ['P', 'افعل ما ينفع', 'اختر خطوة تنسجم مع قيمك: غيّر المكان، اتّصل بشخص، تحرّك، اشرب ماء.', 'shield']];
const HALT = { hungry: ['جائع', 'كُل شيئاً بسيطاً واشرب ماء. الجسد الجائع يطلب أي مكافأة سريعة.'], angry: ['غاضب', 'اكتب ما يغضبك في ثلاثة أسطر، أو امشِ عشر دقائق. الغضب طاقة تحتاج مخرجاً.'],
  lonely: ['وحيد', 'أرسل رسالة لشخص تثق به، أو اخرج إلى مكان فيه ناس. الوحدة من أقوى المثيرات.'], tired: ['متعب', 'النوم هو الحاجة. أبعد الهاتف عن السرير، واجعل الشاشة خارج الغرفة الليلة.'] };
const MYTH = [['الزلّة تعني أنني فشلت وعدت إلى الصفر.', 0, 'خرافة. الزلّة حدث واحد، والانتكاس استمرار. نموذج الوقاية من الانتكاس يرى الزلّة معلومة تتعلّم منها، لا حكماً عليك.'],
  ['إذا حاربت الفكرة بقوة ستختفي.', 0, 'خرافة. محاولة كبت الفكرة قد تجعلها تعود أكثر (تجارب «الدبّ الأبيض» لفغنر). الأفضل أن تلاحظها وتتركها تمرّ.'],
  ['الرغبة الملحّة ترتفع ثم تنخفض وحدها إن لم أطعها.', 1, 'حقيقة. هذا أساس «ركوب الموجة» في الوقاية من الانتكاس القائمة على اليقظة الذهنية.'],
  ['الخزي يساعدني على التوقّف.', 0, 'خرافة غالباً. الخزي يرفع التوتر ويدفع إلى الهروب من جديد. الرحمة بالذات تساعد على الاستمرار.'],
  ['العلاج النفسي يمكن أن يساعد فعلاً.', 1, 'حقيقة. تحليل تجميعي (2025) وجد أن العلاج النفسي يخفّف الاستخدام الإشكالي بأحجام أثر كبيرة، وأكثر منهج دُرس هو القبول والالتزام.']];
const VALUES = ['الصحة', 'الأسرة', 'الإيمان', 'الحرية', 'الدراسة', 'العمل', 'الصدق', 'العلاقة', 'الرياضة', 'الإبداع', 'الاحترام', 'السلام الداخلي'];
const STAGES = [[1, 2, 'الفهم', 'أفهم الدائرة والحاجة خلف السلوك.'], [3, 5, 'الضبط', 'البيئة والحدود الرقمية وركوب الموجة.'], [6, 8, 'المهارات', 'الأفكار المبرّرة، وفكّ الاندماج، والرحمة بالذات.'], [9, 11, 'حياة أوسع', 'القيم والأنشطة والعلاقات.'], [12, 13, 'الوقاية', 'خطة الساعة الحرجة وتحليل الزلّة.']];
const PIL = [['الإطار: العلاج المعرفي السلوكي', 'الموقف ← الفكرة ← الشعور ← السلوك، وتغيير ما يحافظ على العادة.', '#1B5E91', 'brain'], ['التحليل الوظيفي', 'ماذا يسبق السلوك؟ وما الحاجة التي يلبّيها؟', '#F39200', 'compass'],
  ['القلب: القبول والالتزام', 'ركوب الموجة، وفكّ الاندماج، والعيش وفق القيم.', '#6D2077', 'wave'], ['الوقاية من الانتكاس', 'الساعة الحرجة، وتحليل الزلّة دون خزي، و90 يوماً.', '#5B9E38', 'shield'], ['الرحمة بالذات', 'اللطف مع النفس يساعد على الاستمرار.', '#B3261E', 'heart']];

const pos = (i, n, r) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };
const html = () => `${CSS}<div class="pf">
<section class="pf-sec"><div class="wrap"><div class="pf-hero rv-in">
  <span class="pf-tag">برنامج سرّي · بلا لوم ولا وصم</span><h2>من فقدان السيطرة إلى حرية الاختيار</h2>
  <p>صفحة تفاعلية قصيرة: تفهم فيها كيف تتكوّن العادة، وتجرّب أدوات حقيقية في دقائق، ثم تبدأ برنامجك. كل ما تفعله هنا يبقى على جهازك.</p>
  <div class="pf-stats">${[[10, 'وحدات'], [4, 'مراحل'], [90, 'يوماً'], [5, 'أدوات فورية']].map(([n, t]) => `<div><b data-count="${n}">0</b><span>${t}</span></div>`).join('')}</div>
  <div class="row" style="gap:10px;flex-wrap:wrap"><a class="btn pu" href="#pr-loop">ابدأ الجولة التفاعلية</a><a class="btn ghost" href="#pr-book">الدليل التفاعلي الكامل</a></div>
  <svg class="pf-waves" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 Q150 10 300 50 T600 50 T900 50 T1200 50 T1500 50 T1800 50 T2100 50 T2400 50 V90 H0z" fill="#C9B3DA"/><path d="M0 60 Q150 30 300 60 T600 60 T900 60 T1200 60 T1500 60 T1800 60 T2100 60 T2400 60 V90 H0z" fill="#B7D3EA"/></svg>
</div></div></section>

<section class="pf-sec"><div class="wrap"><div class="rv-in">${H('brain', '#1B5E91', 'ماذا يحدث في الدماغ؟', 'الجانب النظري في أربع بطاقات متحرّكة، بلغة بسيطة.')}
  <div class="pf-th">
  <div class="pf-card"><svg class="ill" viewBox="0 0 260 150" aria-hidden="true"><rect x="0" y="0" width="260" height="150" rx="16" fill="#F3ECF8"/><path d="M30 120 H230" stroke="#C9B3DA" stroke-width="2"/><g class="pf-dot"><circle cx="70" cy="110" r="12" fill="#F39200"/></g><text x="70" y="140" text-anchor="middle" font-size="11" fill="#6D2077">مكافأة سريعة</text><path d="M120 110 q30 -70 60 0" fill="none" stroke="#6D2077" stroke-width="3" class="pf-fade"/><text x="190" y="140" text-anchor="middle" font-size="11" fill="#6D2077">رغبة أقوى</text></svg>
   <h3>١. الدماغ يتعلّم من المكافأة</h3><p>كل مرة يهدّئ فيها السلوكُ التوتر بسرعة، يسجّل الدماغ: «هذا ينفع». مع التكرار يصبح الطريق أسهل، وتصبح الرغبة أسرع ظهوراً.</p></div>
  <div class="pf-card"><svg class="ill" viewBox="0 0 260 150" aria-hidden="true"><rect width="260" height="150" rx="16" fill="#EAF2FA"/><path id="pfpo" d="M20 120 C80 120 90 40 150 40 S230 40 240 30" fill="none" stroke="#9CC3E4" stroke-width="14" stroke-linecap="round"/><path d="M20 120 C90 130 150 120 240 110" fill="none" stroke="#5B9E38" stroke-width="5" class="pf-path-new" stroke-linecap="round"/><circle r="8" fill="#6D2077" class="pf-walk" style="offset-path:path('M20 120 C90 130 150 120 240 110')"/><text x="200" y="22" font-size="11" fill="#1B5E91">الطريق القديم</text><text x="160" y="140" font-size="11" fill="#5B9E38">طريق جديد</text></svg>
   <h3>٢. العادة طريق محفور</h3><p>العادة القديمة طريق عريض تمشي فيه تلقائياً. لا نمحوه، بل نشقّ طريقاً جديداً بخطوات صغيرة متكرّرة، حتى يصبح هو الأسهل.</p></div>
  <div class="pf-card"><svg class="ill" viewBox="0 0 260 150" aria-hidden="true"><rect width="260" height="150" rx="16" fill="#FFF4E5"/><g transform="translate(40,20)"><rect class="pf-bar" x="0" y="20" width="26" height="100" rx="6" fill="#F39200"/><rect class="pf-bar" x="40" y="20" width="26" height="100" rx="6" fill="#F39200" opacity=".85"/><rect class="pf-bar" x="80" y="20" width="26" height="100" rx="6" fill="#F39200" opacity=".7"/><rect class="pf-bar" x="120" y="20" width="26" height="100" rx="6" fill="#F39200" opacity=".55"/></g><text x="215" y="70" text-anchor="middle" font-size="12" fill="#7a4a00">جائع</text><text x="215" y="88" text-anchor="middle" font-size="12" fill="#7a4a00">غاضب</text><text x="215" y="106" text-anchor="middle" font-size="12" fill="#7a4a00">وحيد</text><text x="215" y="124" text-anchor="middle" font-size="12" fill="#7a4a00">متعب</text></svg>
   <h3>٣. السلوك يؤدّي وظيفة</h3><p>غالباً لا يكون السلوك عن الجنس وحده، بل وسيلة سريعة للهروب من الملل أو الوحدة أو الضغط أو التعب. حين نعرف الوظيفة، نجد لها بديلاً صحياً.</p></div>
  <div class="pf-card"><svg class="ill" viewBox="0 0 260 150" aria-hidden="true"><rect width="260" height="150" rx="16" fill="#EEF7EA"/><circle cx="130" cy="75" r="44" fill="none" stroke="#5B9E38" stroke-width="3" class="pf-fade"/><circle cx="130" cy="75" r="26" fill="#5B9E38" opacity=".2"><animate attributeName="r" values="22;34;22" dur="4s" repeatCount="indefinite"/></circle><path d="M118 75l8 8 16-16" fill="none" stroke="#3d7a22" stroke-width="4" stroke-linecap="round"/><text x="130" y="140" text-anchor="middle" font-size="11" fill="#3d7a22">الدماغ مرن ويتعلّم من جديد</text></svg>
   <h3>٤. الدماغ يتغيّر</h3><p>الدماغ مرن: ما تعلّمه بالتكرار يستطيع أن يتعلّم غيره بالتكرار. لذلك نقيس التقدّم بالأسابيع لا بالأيام، ونعدّ الزلّة معلومة لا نهاية.</p></div>
  </div></div></div></section>

<section class="pf-sec" id="pr-loop"><div class="wrap"><div class="pf-card rv-in">${H('cycle', '#6D2077', 'كيف تدور العادة؟', 'اضغط على كل مرحلة لترى ما يحدث فيها، وما تستطيع فعله.')}
  <div class="pf-loop"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="#6D2077" stroke-opacity=".3" stroke-width=".8" stroke-dasharray="2 2"/><g class="rot"><circle cx="50" cy="14" r="2.6" fill="#6D2077"/><circle cx="50" cy="14" r="5" fill="#6D2077" opacity=".2"/></g></svg>
  <div class="pf-mid">دائرة<br>العادة</div>${LOOP.map((x, i) => { const [l, t] = pos(i, LOOP.length, 36); return `<button type="button" class="pf-node" data-loop="${i}" aria-pressed="false" style="left:${100 - l}%;top:${t}%;--c:${x[2]}"><i aria-hidden="true">${x[0]}</i>${x[1]}</button>`; }).join('')}</div>
  <div class="pf-out" id="pf-loop-out">اختر مرحلة من الدائرة.</div></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="pf-card rv-in">${H('wave', '#1B5E91', 'تمرين: اركب موجة الرغبة', 'تسعون ثانية. راقب الموجة وهي ترتفع ثم تنخفض، وتنفّس مع الدائرة. لا تحارب الرغبة ولا تطعها.')}
  <div class="pf-wave"><svg viewBox="0 0 400 170" preserveAspectRatio="none" aria-hidden="true"><path id="pf-wpath" d="M0 150 Q100 150 200 150 T400 150 V170 H0z" fill="#9CC3E4" opacity=".75"/><g class="pf-surfer" id="pf-surf"><circle cx="200" cy="140" r="9" fill="#6D2077"/></g></svg></div>
  <p class="pf-phase" id="pf-phase">جاهز؟</p><div class="pf-timer" id="pf-time">1:30</div><div class="pf-breath" id="pf-br"></div>
  <p class="center"><button class="btn p" type="button" id="pf-wgo">ابدأ ركوب الموجة</button></p></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="pf-card rv-in">${H('stop', '#B3261E', 'أداة STOPP في خمس خطوات', 'اضغط على الحروف واحداً بعد الآخر. احفظها: تحتاجها في لحظة الرغبة.')}
  <div class="pf-steps" role="group" aria-label="خطوات STOPP">${STOPP.map((s, i) => `<button type="button" data-st="${i}" aria-pressed="${i === 0}">${s[0]}</button>`).join('')}</div>
  <div id="pf-st-out"></div><p class="center"><button class="btn ghost sm" type="button" id="pf-st-next">الخطوة التالية ←</button></p></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="pf-card rv-in">${H('brain', '#F39200', 'قبل أن تستجيب: هل أنت…؟', 'سؤال HALT: اختر ما ينطبق عليك الآن، وستظهر لك خطوة مناسبة.')}
  <div class="pf-chips">${Object.entries(HALT).map(([k, v]) => `<button type="button" data-halt="${k}" aria-pressed="false">${v[0]}</button>`).join('')}</div>
  <div class="pf-out" id="pf-halt-out">اختر حالة واحدة أو أكثر.</div></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="rv-in">${H('heart', '#5B9E38', 'خرافة أم حقيقة؟', 'خمّن، ثم اقلب البطاقة.')}
  <div class="pf-grid">${MYTH.map((m, i) => `<button type="button" class="pf-flip" aria-pressed="false" data-flip="${i}"><div class="in"><div class="f"><small>البطاقة ${i + 1}</small>${esc(m[0])}<small>اضغط لترى الجواب</small></div><div class="b ${m[1] ? 't' : 'm'}"><b>${m[1] ? '✓ حقيقة' : '✗ خرافة'}</b><span>${esc(m[2])}</span></div></div></button>`).join('')}</div>
  <p class="small muted center" id="pf-flip-n" style="margin-top:10px">قلبت 0 من ${MYTH.length}</p></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="pf-card rv-in">${H('compass', '#1B5E91', 'بوصلتي: لماذا أتغيّر؟', 'اختر ثلاث قيم تهمّك. القيم تعطي الاتجاه حين تضعف الإرادة.')}
  <div class="pf-chips" id="pf-vals">${VALUES.map(v => `<button type="button" data-val="${esc(v)}" aria-pressed="false">${esc(v)}</button>`).join('')}</div>
  <div class="pf-out" id="pf-val-out">اختر حتى ثلاث قيم.</div></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="pf-card rv-in">${H('ring', '#6D2077', 'رحلة 90 يوماً', 'ثلاثة عشر أسبوعاً في خمس مراحل. اضغط على أي أسبوع لترى تركيزه.')}
  <svg class="pf-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="80" fill="none" stroke="#EDE5F3" stroke-width="16"/><circle class="arc" id="pf-arc" cx="100" cy="100" r="80" fill="none" stroke="url(#pfg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="502.7" stroke-dashoffset="502.7" transform="rotate(-90 100 100)"/><defs><linearGradient id="pfg"><stop offset="0" stop-color="#6D2077"/><stop offset="1" stop-color="#1B5E91"/></linearGradient></defs><text x="100" y="96" text-anchor="middle" font-size="30" font-weight="800" fill="#6D2077" id="pf-wk">1</text><text x="100" y="122" text-anchor="middle" font-size="13" fill="#5E667A">من 13 أسبوعاً</text></svg>
  <div class="pf-weeks">${Array.from({ length: 13 }, (_, i) => `<button type="button" data-wk="${i + 1}" aria-pressed="${i === 0}">${i + 1}</button>`).join('')}</div>
  <div class="pf-out" id="pf-wk-out"></div></div></div></section>

<section class="pf-sec"><div class="wrap"><div class="rv-in">${H('shield', '#5B9E38', 'المنهجية: واحدة وموحّدة', 'الدليل التفاعلي وهذا البرنامج مبنيّان على المنهجية نفسها، وفق ما تقوله الأبحاث.')}
  <div class="pf-grid">${PIL.map(p => `<div class="pf-card pf-pil" style="--c:${p[2]}">${SV[p[3]](p[2])}<h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div>
  <p class="small muted" style="margin-top:10px">المراجع: Crosby &amp; Twohig (2016)؛ Twohig &amp; Crosby (2010)؛ Marlatt &amp; Gordon (1985)؛ تحليل تجميعي في Journal of Behavioral Addictions (2025). الأدلّة ما زالت محدودة، والبرنامج لا يغني عن مختص.</p></div></div></section>

<section class="pf-sec" id="pr-book"><div class="wrap"><div class="pf-card rv-in">${H('book', '#6D2077', 'الدليل التفاعلي الكامل', '')}
  <div class="pf-book"><div class="pf-cover" aria-hidden="true"><small>Tabti Psy Wellness</small><b>دليل التعافي من الاستخدام القهري للإباحية والعادة السرية</b><small>نسخة تفاعلية · تعمل دون إنترنت</small></div>
  <div><p>عشر وحدات في أربع مراحل، ومقياسان، و25 ورقة عمل، وتمارين تنفّس واسترخاء موجّهة، ومتابعة 90 يوماً، وإرسال التمارين لمعالجك. يعمل على هاتفك دون إنترنت، وإجاباتك تبقى على جهازك.</p>
  <p class="pf-note">⚠️ هذه النسخة مدفوعة، وليست مجانية. وهي في تطوير مستمر: نضيف إليها ونحسّنها باستمرار، ويحصل من اقتناها على التحديثات.</p>
  <div class="row" style="gap:10px;flex-wrap:wrap"><a class="btn ghost" href="books/porn-recovery-sample.html" target="_blank" rel="noopener">تصفّح عيّنة مجانية (الوحدات 1 إلى 3)</a><a class="btn pu" href="${wa('مرحباً، أريد اقتناء «دليل التعافي من الاستخدام القهري للإباحية والعادة السرية» (النسخة التفاعلية).\n\nالاسم: …\nالبلد: …\nوسيلة الدفع: …')}" target="_blank" rel="noopener">اطلب النسخة الكاملة عبر واتساب</a></div>
  <p class="small muted" style="margin-top:8px">السعر يُعلن قريباً. تصلك تفاصيل الدفع عبر واتساب، ولن نطلب منك أبداً كلمة سرّ أو رمز OTP.</p></div></div></div></div></section>

<section class="pf-sec" style="padding-bottom:0"><div class="wrap"><h2 style="text-align:center">أدوات البرنامج: التقييم، ولوحة المتابعة، والتخطيط</h2><p class="pf-sub" style="text-align:center">ابدأ من التقييم السرّي، ثم تابع يومياً.</p></div></section>
</div>`;

const orig = V.pr; V.pr = () => { const o = orig(), i = o.indexOf('<section class="band"'); return i < 0 ? o + html() : o.slice(0, i) + html() + o.slice(i); };
const oa = after.pr;
after.pr = () => {
  if (oa) oa();
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  /* reveal + counters */
  const io = 'IntersectionObserver' in window && !reduce() ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .15 }) : null;
  $$('.pf .rv-in').forEach(el => io ? io.observe(el) : el.classList.add('on'));
  $$('[data-count]').forEach(b => { const n = +b.dataset.count; if (reduce()) { b.textContent = n; return; } let k = 0; const t = setInterval(() => { k += Math.max(1, Math.round(n / 25)); if (k >= n) { k = n; clearInterval(t); } b.textContent = k; }, 40); });
  /* habit loop */
  $$('[data-loop]').forEach(b => b.onclick = () => { const x = LOOP[+b.dataset.loop]; $$('[data-loop]').forEach(y => y.setAttribute('aria-pressed', y === b)); snd('tap');
    const o = $('#pf-loop-out'); o.style.borderColor = x[2]; o.innerHTML = `<b>${x[0]} ${x[1]}:</b> ${x[3]}<br><b>ماذا أفعل؟</b> ${x[4]}`; o.style.animation = 'none'; o.offsetWidth; o.style.animation = ''; });
  /* urge wave */
  let wt = null; const W = $('#pf-wpath'), S = $('#pf-surf'), ph = $('#pf-phase'), tm = $('#pf-time'), br = $('#pf-br');
  const shape = (h, off) => { const y = 150 - h; return `M0 150 Q${100 + off} ${y} 200 ${150 - h * .8} T400 150 V170 H0z`; };
  $('#pf-wgo').onclick = e => { clearInterval(wt); let s = 0; const D = 90; br.classList.add('on'); e.target.textContent = 'أعد التمرين'; snd('tap');
    wt = setInterval(() => { s++; const p = s / D, h = Math.sin(Math.PI * p) * 120, off = Math.sin(s / 2) * 20;
      W.setAttribute('d', shape(h, off)); S.style.transform = `translateY(${-h * .8}px)`;
      ph.textContent = p < .35 ? 'الرغبة ترتفع… لاحظها دون أن تطيعها' : p < .6 ? 'هذه هي الذروة. تنفّس… ستمرّ' : p < 1 ? 'الموجة تنخفض. أنت ما زلت هنا' : 'مرّت الموجة. أحسنت!';
      const r = D - s; tm.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
      if (s >= D) { clearInterval(wt); br.classList.remove('on'); snd('success'); } }, 1000); };
  /* STOPP */
  let si = 0; const stp = i => { si = i; const s = STOPP[i]; $$('[data-st]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.st === i));
    $('#pf-st-out').innerHTML = `<div class="pf-stp">${SV[s[3]]('#6D2077').replace('class="pfi"', '')}<div><h3>${s[0]} · ${s[1]}</h3><p style="margin:0">${s[2]}</p></div></div>`; };
  $$('[data-st]').forEach(b => b.onclick = () => { stp(+b.dataset.st); snd('tap'); }); $('#pf-st-next').onclick = () => { stp((si + 1) % STOPP.length); snd('tap'); }; stp(0);
  /* HALT */
  $$('[data-halt]').forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); snd('tap');
    const on = $$('[data-halt][aria-pressed=true]').map(x => HALT[x.dataset.halt]); $('#pf-halt-out').innerHTML = on.length ? on.map(x => `<p style="margin:4px 0"><b>${x[0]}:</b> ${x[1]}</p>`).join('') : 'اختر حالة واحدة أو أكثر.'; });
  /* myths */
  $$('[data-flip]').forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', 'true'); snd('chime'); $('#pf-flip-n').textContent = `قلبت ${$$('[data-flip][aria-pressed=true]').length} من ${MYTH.length}`; });
  /* values */
  $$('[data-val]').forEach(b => b.onclick = () => { const on = $$('[data-val][aria-pressed=true]'); if (b.getAttribute('aria-pressed') !== 'true' && on.length >= 3) return T.toast ? T.toast('ثلاث قيم تكفي') : 0;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); snd('tap'); const v = $$('[data-val][aria-pressed=true]').map(x => x.dataset.val);
    $('#pf-val-out').innerHTML = v.length ? `<b>بوصلتي:</b> ${v.map(esc).join('، ')}<br>حين تأتي الرغبة اسأل: «هل ما سأفعله الآن يقرّبني من ${esc(v[0])}${v[1] ? ' أو ' + esc(v[1]) : ''}، أم يبعدني؟»` : 'اختر حتى ثلاث قيم.'; });
  /* 90 days */
  const wk = n => { $$('[data-wk]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.wk === n)); $('#pf-wk').textContent = n; $('#pf-arc').style.strokeDashoffset = 502.7 * (1 - n / 13);
    const s = STAGES.find(x => n >= x[0] && n <= x[1]); $('#pf-wk-out').innerHTML = `<b>الأسبوع ${n} · مرحلة ${s[2]}:</b> ${s[3]}`; };
  $$('[data-wk]').forEach(b => b.onclick = () => { wk(+b.dataset.wk); snd('tap'); }); setTimeout(() => wk(1), 300);
};
})();
