/* Nature & Psychology — interactive landing inside the site (#nature), Dec 2026.
   Motion graphics + interactive widgets + synthesized nature sounds (Web Audio, no files), following the site's sound switch.
   Reuses nature.js data (window.TW.NP): seasons, activities, outings, photos. Outing pages (#outing-<id>) stay in nature.js.
   Respects prefers-reduced-motion. Registration → WhatsApp hand-off + private copy on the device; Telegram = optional CHANNEL only. */
(function () {
const T = window.TW, N = T && T.NP; if (!T || !N) return;
const { $, esc, ic, V, after } = T;
const WA = 'https://wa.me/213770103059', TG = N.TG;
const CX = !!(window.CharterUI && T.charter);
const RM = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- sounds (synthesized, quiet, only after a user gesture, off when the site sound is off) ---------- */
let AC = null;
const on = () => T.store.get('sound') !== false;
const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
const tone = (f, t0, d, type, g, f2) => { const a = ac(); if (!a) return; const o = a.createOscillator(), v = a.createGain(), t = a.currentTime + t0; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .02); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(a.destination); o.start(t); o.stop(t + d + .05); };
const noise = (d, g, type, f, f2, t0 = 0) => { const a = ac(); if (!a) return; const n = a.createBufferSource(), b = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; n.buffer = b;
  const fl = a.createBiquadFilter(), v = a.createGain(), t = a.currentTime + t0; fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + d * .2); v.gain.exponentialRampToValueAtTime(.0001, t + d); n.connect(fl).connect(v).connect(a.destination); n.start(t); n.stop(t + d); };
const PENTA = [523, 587, 659, 784, 880, 1047];
const S = {
  note: i => tone(PENTA[i % PENTA.length], 0, .5, 'sine', .06),
  pop: () => tone(700, 0, .1, 'sine', .06, 1050),
  flip: () => noise(.28, .05, 'bandpass', 900, 2600),
  bird: () => [0, .14, .3].forEach((t, i) => tone(2300 + i * 260, t, .1, 'sine', .035, 3300 + i * 200)),
  rain: () => noise(1.8, .06, 'highpass', 2500),
  thunder: () => { noise(1.6, .12, 'lowpass', 300, 80); tone(60, .05, 1.2, 'sine', .05, 40); },
  wind: () => noise(1.8, .05, 'bandpass', 300, 1200),
  sun: () => [659, 784, 988].forEach((f, i) => tone(f, i * .07, .6, 'sine', .045)),
  rainbow: () => PENTA.forEach((f, i) => tone(f, i * .06, .45, 'triangle', .035)),
  sit: () => tone(196, 0, .25, 'triangle', .06, 165),
  soft: () => tone(440, 0, .18, 'sine', .035, 392),
  tick: () => tone(1200, 0, .06, 'square', .02),
  rise: () => [523, 659, 784].forEach((f, i) => tone(f, i * .06, .35, 'sine', .04)),
  chime: () => [784, 988, 1175].forEach((f, i) => tone(f, i * .1, .8, 'sine', .04)),
  whoosh: () => noise(.45, .05, 'bandpass', 400, 2400),
  step: i => tone(392 + i * 98, 0, .3, 'sine', .05),
  done: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .09, .7, 'sine', .05)); noise(.6, .02, 'highpass', 6000, 0, .3); }
};
const play = (k, ...a) => { if (!on()) return; try { S[k](...a); } catch (e) { } };

/* ---------- data ---------- */
const PILLARS = [['فكّر', 'bulb', 'موضوع نفسي واحد في كل خرجة: اكتشاف الذات، إدارة الضغوط، المرونة النفسية، القيم، العلاقات…'], ['تفاعل', 'chat', 'أنشطة جماعية وتحدّيات ولعب أدوار في مجموعة صغيرة يؤطّرها أخصائي نفسي.'], ['اكتشف', 'leaf', 'الطبيعة مساحة جديدة للتواصل والتأمّل والتجربة، بعيداً عن ضجيج اليوم.'], ['شارك التجربة', 'heart', 'لحظات تأمّل وحوار تحترم إيقاع كل واحد وخصوصيته.']];
const WEATHER = [
  ['sun', 'هادئ', 'شمس دافئة', 'لاحظ ما يساعدك على هذا الهدوء، لتعود إليه حين تحتاجه.', '#F2B33D'],
  ['rain', 'حزين', 'مطر خفيف', 'الحزن طقس عابر يستحقّ أن نسمّيه بلطف، دون أن نستعجل رحيله.', '#5B86B8'],
  ['storm', 'متوتّر', 'عاصفة', 'التوتّر إشارة من الجسد. تنفّس ببطء: زفير أطول من الشهيق.', '#5B4B9A'],
  ['fog', 'مرتبك', 'ضباب', 'حين لا تتضح الرؤية، تكفي خطوة صغيرة واحدة نحو ما يهمّك.', '#8A97A8'],
  ['rainbow', 'متحمّس', 'قوس قزح', 'جميل! هذه الطاقة يمكن أن تتحوّل إلى خطوة نحو قيمة تهمّك.', '#3E7A2A']];
const SENSES = [['أرى', 'eye', 'ابحث حولك عن 5 أشياء خضراء بدرجات مختلفة.'], ['أسمع', 'wind', 'أغمض عينيك لحظة: كم صوتاً مختلفاً تسمع؟'], ['ألمس', 'leaf', 'المس شيئاً قريباً: هل هو خشن، ناعم، بارد، دافئ؟'], ['أشمّ', 'pulse', 'خذ نفساً بطيئاً: ما الرائحة التي تصلك الآن؟'], ['أتذوّق', 'heart', 'اشرب رشفة ماء ببطء، ولاحظ إحساسها.']];
const CHAIRS = [['صوت الخوف', '«ماذا لو فشلت أمام الجميع؟»', '#D9800F'], ['صوت الشجاعة', '«لن أعرف حتى أجرّب خطوة صغيرة.»', '#3E7A2A'], ['الملاحظ الهادئ', '«أرى صوتين، ولي الحرية أن أختار.»', '#1B5E91']];
const CBT = [['فكرة', '«لن أستطيع المشي مع المجموعة»', '#1B5E91'], ['شعور', 'قلق، انقباض في الصدر', '#7A3E93'], ['سلوك', 'أفكّر في الانسحاب من الخرجة', '#D9800F']];
const CBT_ALT = 'فكرة بديلة: «سأمشي بإيقاعي، والمؤطّر قال إن المشي خفيف» → يخفّ القلق → أشارك.';
const ACTSTEPS = [['ألاحظ', 'ألاحظ أفكاري ومشاعري دون أن أحاربها.'], ['قيمي', 'أسأل: ما الذي يهمّني فعلاً هنا؟'], ['خطوة', 'أختار خطوة صغيرة تتماشى مع قيمتي.']];
const PATH = [['تملأ الاستمارة', 'دقيقتان، في أسفل هذه الصفحة.'], ['ترسل طلبك عبر واتساب', 'تُجهَّز الرسالة تلقائياً، وتضغط «إرسال» بنفسك.'], ['تقييم قصير للملاءمة', 'نتواصل معك للتأكّد أن الخرجة تناسبك.'], ['تأكيد التفاصيل', 'الوجهة والتاريخ والمدّة والمساهمة تُرسل عند تأكيدها.']];
const LOAD = [['نفس الطريق، نفس المكتب، نفس الشاشة… من الأحد إلى الخميس', 'grid'], ['ضغط العمل أو الدراسة والمواعيد لا يتوقّف', 'pulse'], ['الهاتف والإشعارات لا تتركك حتى في الليل', 'bell'], ['تعب يبقى حتى في عطلة نهاية الأسبوع', 'wind'], ['لا وقت لنفسك… ولا لهواء نقي', 'leaf'], ['تشتاق لحديث حقيقي بعيداً عن الركض اليومي', 'chat']];
const PR = () => (window.TW_NATURE && window.TW_NATURE.pricing) || {};
const DA = v => `<span data-noi18n><span dir="ltr" style="unicode-bidi:isolate">${String(+v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}</span> دج</span>`;
const INTS = ['اكتشاف الذات', 'إدارة الضغوط', 'المرونة النفسية', 'العلاقات', 'القيم الشخصية', 'الهدوء والطبيعة'];
const SRCS = [['facebook', 'فيسبوك'], ['instagram', 'إنستغرام'], ['tiktok', 'تيك توك'], ['friend', 'صديق أو قريب'], ['other', 'أخرى']];
const FAQ = [
  ['هل الخرجة كلها ورشات نفسية؟', 'لا. كل خرجة تجمع خمسة أبعاد: اكتشاف نفسي، ترفيه وضحك، استرخاء وتنفّس، طبيعة وتواصل، ووقت للصلاة لمن يرغب. التوازن يختلف حسب موضوع الخرجة ومكانها.'],
  ['هل يوجد وقت للصلاة؟', 'نعم، في كل خرجة استراحة مخصّصة لمن يرغب في أداء الصلاة، يُحدَّد موعدها حسب مواقيت يوم الخرجة ومكانها، مع مكان نظيف وآمن كلما أمكن. الصلاة اختيارية تماماً ولا ضغط على أحد.'],
  ['هل أحتاج خبرة سابقة في علم النفس أو في المشي؟', 'لا. الأنشطة مصمّمة لكل الناس، والمشي خفيف ويُعلن مستواه مع تفاصيل كل خرجة.'],
  ['هل أنا مُلزَم بالمشاركة في كل نشاط أو بالحديث عن نفسي؟', 'لا. المشاركة تطوّعية دائماً، والمواقف المستعملة في الأنشطة خيالية. يمكنك أن تكتفي بالملاحظة.'],
  ['هل هذه جلسات علاج نفسي؟', 'لا. هي أنشطة نفسية تربوية جماعية في إطار مهني آمن، ولا تُغني عن المتابعة الطبية أو العلاج الفردي عند الحاجة.'],
  ['متى وأين الخرجة القادمة؟', 'تُعلن الوجهة والتاريخ والمدّة لكل خرجة بعد تأكيدها، وتصلك بعد تسجيل اهتمامك، وتُنشر في قناة PSY SORTIE.'],
  ['من يرى معلوماتي؟', 'المنظّم وحده. لا تُنشر في القناة ولا يراها المشاركون الآخرون.']];

/* ---------- styles ---------- */
const CSS = `<style id="nl-css">
.nl{--g:#2F6B4F;--g2:#E6F0E9;--o:#E58A00;--nv:#1F2F5C;overflow-x:clip}
.nl h2{font-size:clamp(24px,4vw,34px);line-height:1.25;margin:0 0 8px;color:var(--nv)}
.nl .kk{display:inline-block;color:var(--g);font-weight:800;font-size:14px;margin-bottom:4px}
.nl .sec{padding:clamp(30px,5vw,64px) 0}.nl .alt{background:linear-gradient(180deg,#F1F7F2,#fff)}
.nl .note{font-size:13px;color:#6A7470}
.nl .rv{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}.nl .rv.in{opacity:1;transform:none}
.nlb{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:10px 22px;border-radius:99px;font:700 16px var(--disp);border:2px solid transparent;cursor:pointer;text-decoration:none;position:relative;overflow:hidden;transition:transform .15s,box-shadow .2s}
.nlb svg{width:20px;height:20px;flex:none}.nlb:active{transform:scale(.96)}.nlb.o{background:var(--o);color:#fff;box-shadow:0 8px 22px rgba(229,138,0,.35)}.nlb.g{background:var(--g);color:#fff}.nlb.l{background:transparent;border-color:currentColor;color:inherit}
.nlb .rip{position:absolute;border-radius:50%;background:rgba(255,255,255,.55);transform:scale(0);animation:nlrip .6s ease-out forwards;pointer-events:none}
@keyframes nlrip{to{transform:scale(4);opacity:0}}
/* hero */
.nlh{position:relative;min-height:min(88vh,720px);display:flex;align-items:flex-end;color:#fff;overflow:hidden;border-radius:0 0 34px 34px;background:#1d3a2c}
.nlh>img{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;object-position:75% 30%;animation:nlkb 24s ease-in-out infinite alternate}
@keyframes nlkb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.08) translate(-2%,1%)}}
.nlh::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(12,26,19,.95) 10%,rgba(12,26,19,.55) 55%,rgba(12,26,19,.12))}
.nlh canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1}
.nlh .wrap{position:relative;z-index:2;padding-bottom:clamp(26px,6vw,60px)}
.nlh h1{color:#fff;font-size:clamp(29px,6vw,52px);line-height:1.18;max-width:18ch;margin:8px 0 10px}
.nlh h1 span{display:inline-block;opacity:0;transform:translateY(18px);animation:nlw .7s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes nlw{to{opacity:1;transform:none}}
.nlh p{color:#E5EFE8;font-size:clamp(16px,2.2vw,19px);max-width:56ch;margin:0 0 16px}
.nlh .pills{display:flex;flex-wrap:wrap;gap:8px}.nlh .pills span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:4px 14px;font-weight:700;font-size:14px}
.nlh .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.nlh .note{color:#C9D8CF;margin-top:10px}
.nlsnd{position:absolute;top:14px;inset-inline-end:14px;z-index:3;background:rgba(255,255,255,.92);color:#1F2F5C;border:0;border-radius:99px;padding:8px 14px;font:700 13.5px var(--disp);cursor:pointer;min-height:40px}
/* pillars */
.nlp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}
.nlp button{all:unset;cursor:pointer;text-align:center;border-radius:22px;padding:18px 10px;background:#fff;border:2px solid #DCE8DF;transition:transform .25s,border-color .25s,background .25s}
.nlp button:hover{transform:translateY(-4px)}.nlp button.on{border-color:var(--g);background:var(--g2)}
.nlp button svg{width:40px;height:40px;color:var(--g);transition:transform .5s cubic-bezier(.2,1.6,.4,1)}.nlp button.on svg{transform:rotate(-12deg) scale(1.2)}
.nlp b{display:block;font:800 18px var(--disp);margin-top:6px;color:var(--nv)}
.nlp button:focus-visible{outline:3px solid var(--o)}
.nlpx{min-height:64px;margin-top:12px;padding:14px 16px;border-radius:16px;background:#fff;border:1px dashed #BFD4C5;font-size:16.5px}
@media(max-width:640px){.nlp{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* weather */
.nlkick{display:inline-block;margin:12px 0 0;background:rgba(229,138,0,.92);color:#fff!important;font:800 clamp(16px,2.6vw,20px) var(--disp)!important;border-radius:12px;padding:6px 14px;animation:nlw .7s both}
.nlld{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;margin-top:12px}
.nlld button{all:unset;cursor:pointer;display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:18px;background:#fff;border:2px solid #E6E1D6;font-weight:600;transition:all .25s}
.nlld button svg{width:26px;height:26px;color:#8A8F98;flex:none;transition:color .25s,transform .4s}.nlld button.on{border-color:#C0392B;background:#FDF1EF}.nlld button.on svg{color:#C0392B;transform:rotate(-10deg) scale(1.1)}
.nlld button:focus-visible{outline:3px solid var(--o)}
.nlmeter{margin-top:14px;background:#fff;border:1px solid #E6E1D6;border-radius:18px;padding:14px 16px}.nlmeter .bar{height:14px;border-radius:99px;background:#EEF1EC;overflow:hidden;margin:8px 0}
.nlmeter .bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#F2C96B,#E58A00,#C0392B);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.nlmeter p{margin:0;font-weight:600}
.nlbreak{margin-top:14px;border-radius:22px;padding:18px;background:linear-gradient(135deg,#2F6B4F,#4E9B6F);color:#fff;font-size:17.5px}.nlbreak b{font:800 22px var(--disp);display:block;margin-bottom:4px}
.nlbreak.pulse{animation:nlpulse .8s ease}@keyframes nlpulse{40%{transform:scale(1.03)}}
.nlprice{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:14px;margin-top:14px}
.nlprice div{border-radius:22px;padding:20px;background:#fff;border:2px solid #DCE8DF;text-align:center}.nlprice .main{border-color:var(--g);background:linear-gradient(160deg,#EEF6EC,#fff)}
.nlprice b{display:block;font:800 clamp(30px,6vw,42px) var(--disp);color:var(--g);white-space:nowrap}.nlprice .soon b{font-size:24px;color:#B86A00}
html[data-theme=dark] .nlld button,html[data-theme=dark] .nlmeter,html[data-theme=dark] .nlprice div{background:#18223a;color:#fff}
.nlwx{display:grid;grid-template-columns:1.1fr 1fr;gap:18px;align-items:center}
.nlsky{position:relative;height:280px;border-radius:24px;overflow:hidden;background:linear-gradient(#BFE0F5,#EAF6FB);transition:background 1s}
.nlsky svg{position:absolute;inset:0;width:100%;height:100%}
.nlsky .ln{position:absolute;bottom:14px;inset-inline:14px;background:rgba(255,255,255,.88);border-radius:14px;padding:10px 12px;font-weight:600;color:#20302A;min-height:48px}
.nlchips{display:flex;flex-wrap:wrap;gap:8px}.nlchips button{all:unset;cursor:pointer;border-radius:16px;padding:12px 16px;background:#fff;border:2px solid #E1E6EE;font:800 16px var(--disp);color:var(--c);min-height:24px;transition:transform .2s,background .2s}
.nlchips button:hover{transform:translateY(-3px)}.nlchips button.on{background:var(--c);color:#fff;border-color:var(--c)}.nlchips button small{display:block;font:500 12.5px var(--body,inherit);opacity:.85}
.nlchips button:focus-visible{outline:3px solid var(--o)}
@keyframes nldrop{from{transform:translateY(-30px)}to{transform:translateY(300px)}}
@keyframes nlspin{to{transform:rotate(360deg)}}@keyframes nlflash{0%,90%,100%{opacity:0}92%,96%{opacity:.85}}@keyframes nlfog{from{transform:translateX(-30%)}to{transform:translateX(30%)}}
@keyframes nldraw{from{stroke-dashoffset:600}to{stroke-dashoffset:0}}
@media(max-width:760px){.nlwx{grid-template-columns:1fr}}
/* flip cards */
.nlfl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:16px;margin-top:16px}
.nlf{perspective:1200px;height:330px;cursor:pointer}.nlf .in2{position:relative;width:100%;height:100%;transition:transform .7s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.nlf.on .in2{transform:rotateY(180deg)}
.nlf .fa,.nlf .fb{position:absolute;inset:0;border-radius:22px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fff;border:1px solid #E3E8F1;display:flex;flex-direction:column}
.nlf .fa img{width:100%;height:210px;object-fit:cover}.nlf .fa div{padding:12px 16px}.nlf .fa .fr{direction:ltr;text-align:right;font:800 12px var(--disp);color:var(--c);text-transform:uppercase}
.nlf .fa h3{margin:4px 0 0;font-size:19px}.nlf .fa .tap{margin-top:auto;padding:0 16px 14px;font-size:13px;color:#6A7470}
.nlf .fb{transform:rotateY(180deg);padding:20px;background:linear-gradient(150deg,var(--c),color-mix(in srgb,var(--c) 70%,#000));color:#fff;justify-content:center;gap:10px}
.nlf .fb h3{color:#fff;margin:0}.nlf .fb p{margin:0;font-size:16.5px;line-height:1.75}
.nlf:focus-visible{outline:3px solid var(--o);border-radius:22px}
/* senses */
.nlse{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}
.nlse button{all:unset;cursor:pointer;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;align-content:center;gap:2px;background:#fff;border:2px solid #D7E5DB;font:800 14px var(--disp);color:var(--g);transition:transform .3s,background .3s}
.nlse button svg{width:28px;height:28px}.nlse button.on{background:var(--g);color:#fff;transform:scale(1.08)}.nlse button:focus-visible{outline:3px solid var(--o)}
.nlsx{text-align:center;margin-top:12px;font:700 18px/1.7 var(--disp);color:var(--nv);min-height:62px}
.nldots{display:flex;gap:6px;justify-content:center}.nldots i{width:10px;height:10px;border-radius:50%;background:#D7E5DB;transition:background .3s}.nldots i.on{background:var(--g)}
/* chairs */
.nlch{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:center}
.nlchs{display:flex;gap:14px;justify-content:center;align-items:flex-end;min-height:190px}
.nlchs button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;font:700 13.5px var(--disp);color:var(--c);transition:transform .35s cubic-bezier(.2,1.6,.4,1)}
.nlchs button svg{width:84px;height:110px}.nlchs button.on{transform:translateY(-10px) scale(1.06)}.nlchs button:focus-visible{outline:3px solid var(--o);border-radius:12px}
.nlchq{margin-top:12px;border-radius:16px;padding:14px 16px;background:#fff;border:2px solid var(--c,#DCE8DF);min-height:70px;font-size:17px;transition:border-color .3s}
.nlch ul{margin:10px 0 0;padding-inline-start:20px}.nlch li{margin:4px 0}
@media(max-width:760px){.nlch{grid-template-columns:1fr}}
/* cbt / act */
.nlca{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.nlca{grid-template-columns:1fr}}
.nlcb{border-radius:24px;padding:18px;background:#fff;border:1px solid #E3E8F1}
.nltri{position:relative;height:230px}.nltri svg{position:absolute;inset:0;width:100%;height:100%}
.nltri button{all:unset;cursor:pointer;position:absolute;transform:translate(50%,-50%);width:88px;height:88px;border-radius:50%;display:grid;place-items:center;background:#fff;border:3px solid var(--c);color:var(--c);font:800 16px var(--disp);transition:transform .3s,background .3s}
.nltri button.on{background:var(--c);color:#fff;transform:translate(50%,-50%) scale(1.1)}.nltri button:focus-visible{outline:3px solid var(--o)}
.nlcx{min-height:56px;margin-top:8px;font-size:16px}
.nlact{display:flex;gap:8px;align-items:center;justify-content:center;margin:14px 0}.nlact button{all:unset;cursor:pointer;padding:10px 16px;border-radius:99px;border:2px solid #CFE0D4;font:800 15px var(--disp);color:var(--g);transition:all .3s}
.nlact button.on{background:var(--g);color:#fff;border-color:var(--g)}.nlact i{width:22px;height:3px;background:#CFE0D4;border-radius:2px;transition:background .3s}.nlact i.on{background:var(--g)}
/* seasons */
.nlss{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0}.nlss button{all:unset;cursor:pointer;padding:10px 18px;border-radius:99px;border:2px solid var(--c);color:var(--c);font:800 15px var(--disp);transition:all .3s}
.nlss button.on{background:var(--c);color:#fff}.nlss button:focus-visible{outline:3px solid var(--o)}
.nlsp{border-radius:24px;padding:20px;transition:background .6s;text-align:center}.nlsp h3{margin:0 0 6px;font-size:22px}.nlsp .en{direction:ltr;font-size:13px;opacity:.7}
.nlsp ul{list-style:none;padding:0;margin:12px 0 0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.nlsp li{background:#fff;border-radius:99px;padding:6px 14px;font-weight:600;animation:nlw .5s both}
/* path */
.nlpath{position:relative;margin-top:14px}.nlpath svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.nlpath ol{list-style:none;padding:0;margin:0;display:grid;gap:26px;position:relative}
.nlpath li{display:grid;grid-template-columns:62px 1fr;gap:14px;align-items:center;opacity:.35;transition:opacity .5s}.nlpath li.on{opacity:1}
.nlpath li i{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#fff;border:3px solid var(--g);font:800 20px var(--disp);color:var(--g);font-style:normal;transition:all .4s}
.nlpath li.on i{background:var(--g);color:#fff;transform:scale(1.08)}.nlpath b{display:block;font:800 17px var(--disp);color:var(--nv)}
/* images + form + faq */
.nlimgs{display:grid;grid-template-columns:1.45fr 1fr;gap:12px;align-items:center;margin-top:14px}.nlimgs button{all:unset;cursor:zoom-in;border-radius:18px;overflow:hidden}.nlimgs img{width:100%;display:block;transition:transform .6s}.nlimgs button:hover img{transform:scale(1.03)}
@media(max-width:700px){.nlimgs{grid-template-columns:1fr}}
.nlform{max-width:760px;margin:16px auto 0;background:#fff;border:2px solid var(--g);border-radius:26px;padding:clamp(16px,3vw,28px);position:relative;overflow:hidden}
.nlform .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px}@media(max-width:600px){.nlform .g2{grid-template-columns:1fr}}
.nlform label.f{display:block;font-weight:700;font-size:15.5px}.nlform label.f small{font-weight:500;color:#6A7470}
.nlform .in{margin-top:5px}
.nlform .opts{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:14px 0 0}.nlform .opts legend{font-weight:700;font-size:15.5px;padding:0;margin-bottom:6px}
.nlform .opts label{position:relative}.nlform .opts input{position:absolute;opacity:0}.nlform .opts span{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border:1.5px solid #D5DED3;border-radius:99px;cursor:pointer;background:#fff;font-size:15px;transition:all .2s}
.nlform .opts input:checked+span{background:var(--g);color:#fff;border-color:var(--g)}.nlform .opts input:focus-visible+span{outline:3px solid var(--o)}
.nlform .req{color:#C0392B}.nlform .err{color:#C0392B;font-weight:700;min-height:1.4em}
.nlform .priv{background:var(--g2);border-radius:14px;padding:12px 14px;font-size:14.5px;margin-top:14px}
.nlbuy{display:grid;gap:18px;align-items:start}@media(min-width:900px){.nlbuy{grid-template-columns:.85fr 1.15fr}.nlsum{position:sticky;top:90px}}
.nlsum{background:#fff;border:1px solid #DCE8DF;border-radius:24px;padding:20px}.nlsum h2{margin:6px 0 10px;font-size:clamp(21px,3.4vw,27px)}
.nlsp{background:#EEF6F0;border-radius:18px;padding:12px 14px;margin-bottom:12px}.nlsp span{display:block;font-weight:700;color:#2F6B4F;font-size:14px}.nlsp b{display:block;font:900 30px var(--disp);color:#1F2F5C;white-space:nowrap}.nlsp small{color:#55606C}
.nlsum ul{list-style:none;padding:0;margin:0 0 10px;display:grid;gap:8px}.nlsum li{display:flex;gap:8px;align-items:flex-start;font-size:15.5px}.nlsum li svg{width:20px;height:20px;flex:none;color:#2F6B4F;margin-top:3px}
.nlopt{margin-top:14px;border:1.5px solid #DCE3EE;border-radius:16px;padding:0 14px;background:#FBFCFE}.nlopt>summary{cursor:pointer;font-weight:800;color:#1F2F5C;padding:12px 0;min-height:44px;list-style:none}.nlopt>summary::after{content:' ▾';color:#8A97A0}.nlopt[open]>summary::after{content:' ▴'}.nlopt[open]{padding-bottom:12px}
.nlmore{background:#fff;border:1.5px solid #CFE3D6;border-radius:24px;overflow:hidden}.nlmore>summary{cursor:pointer;list-style:none;padding:18px;display:flex;flex-direction:column;gap:4px;text-align:center;min-height:56px}.nlmore>summary span{font:800 19px var(--disp);color:#1F2F5C}.nlmore>summary span::after{content:' ▾';color:#2F6B4F}.nlmore[open]>summary span::after{content:' ▴'}.nlmore>summary small{color:#6A7470}
#nlf button[type=submit]:disabled{opacity:.55;cursor:not-allowed}
.nlform legend .req,.nlform .opts label span span{all:unset}.nlform legend .req{color:#C0392B}
@media(max-width:700px){.nl .npshow{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:8px;margin-inline:-4px}.nl .npshow>.npa{flex:0 0 80%;scroll-snap-align:center}
.nl .nlfl{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:8px}.nl .nlfl>.nlf{flex:0 0 78%;scroll-snap-align:center}
.nl .nd-dims{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.nl .nd-dim{flex:0 0 46%;scroll-snap-align:start;min-height:130px}.nl .nd-bal{display:none}
.nlform .g2{grid-template-columns:1fr 1fr!important;gap:10px}.nlform .g2 label:has([name=email]),.nlform .g2 label:has([name=phone]){grid-column:1/-1}
.nlsum ul{display:none}.nlsum{padding:16px}.nlsum h2{font-size:20px}}
.nlchar{margin-top:18px;border-top:1px dashed #CFE0D4;padding-top:14px}.nlchd{margin-top:10px;border:1.5px solid #CFE3D6;border-radius:16px;padding:0 12px;background:#FBFDFB}
.nlchd>summary{cursor:pointer;font:800 15.5px var(--disp);color:#2F6B4F;padding:12px 0;min-height:44px}.nlchd .chw{padding-bottom:10px}.nlchd .chhead{display:none}
.nlok{display:none;text-align:center}.nlok.on{display:block;animation:nlw .6s both}.nlok .row{justify-content:center;margin:12px 0}
.nlconf{position:absolute;inset:0;pointer-events:none}.nlconf i{position:absolute;top:-20px;width:14px;height:9px;border-radius:9px 0;background:var(--c);animation:nlfall 2.4s ease-in forwards}
@keyframes nlfall{to{transform:translateY(560px) rotate(540deg);opacity:0}}
.nlfaq details{background:#fff;border:1px solid #E3E8F1;border-radius:16px;padding:4px 16px;margin-bottom:10px;max-width:820px;margin-inline:auto}.nlfaq summary{cursor:pointer;font-weight:700;padding:12px 0;color:var(--nv)}.nlfaq p{margin:0 0 14px}
html[data-theme=dark] .nl .alt{background:none}html[data-theme=dark] .nlp button,html[data-theme=dark] .nlf .fa,html[data-theme=dark] .nlse button,html[data-theme=dark] .nlcb,html[data-theme=dark] .nlform,html[data-theme=dark] .nlfaq details,html[data-theme=dark] .nlpx,html[data-theme=dark] .nlchq,html[data-theme=dark] .nlchips button{background:#18223a;color:#fff}
@media (prefers-reduced-motion:reduce){.nl *{animation:none!important;transition:none!important}.nl .rv{opacity:1;transform:none}.nlh h1 span{opacity:1;transform:none}}
</style>`;

/* ---------- sky scenes for «طقس مشاعرك» ---------- */
const SKY = {
  sun: ['linear-gradient(#FFE6A8,#FFF6DF)', `<g style="transform-origin:300px 110px;animation:nlspin 18s linear infinite">${Array.from({ length: 12 }, (_, i) => `<rect x="296" y="20" width="8" height="34" rx="4" fill="#F2B33D" transform="rotate(${i * 30} 300 110)"/>`).join('')}</g><circle cx="300" cy="110" r="48" fill="#F7C24E"/><path d="M0 240 Q150 200 300 230 T600 220 V300 H0Z" fill="#8FC79A"/>`],
  rain: ['linear-gradient(#9FB3C8,#DCE6EF)', `<g fill="#fff" opacity=".95"><ellipse cx="230" cy="90" rx="90" ry="38"/><ellipse cx="320" cy="78" rx="80" ry="44"/><ellipse cx="400" cy="96" rx="70" ry="32"/></g>${Array.from({ length: 22 }, (_, i) => `<line x1="${150 + i * 16}" y1="120" x2="${146 + i * 16}" y2="136" stroke="#5B86B8" stroke-width="3" stroke-linecap="round" style="animation:nldrop ${0.7 + (i % 5) * .12}s linear ${(i % 7) * .1}s infinite"/>`).join('')}<path d="M0 250 Q150 230 300 250 T600 240 V300 H0Z" fill="#7FA88A"/>`],
  storm: ['linear-gradient(#4E4A6E,#8C88A8)', `<rect width="600" height="300" fill="#fff" style="animation:nlflash 3.2s infinite"/><g fill="#5F5B7E"><ellipse cx="230" cy="90" rx="100" ry="42"/><ellipse cx="330" cy="76" rx="90" ry="48"/><ellipse cx="410" cy="98" rx="76" ry="34"/></g><path d="M320 120 L295 175 L320 175 L300 230" stroke="#F7D44A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:200;animation:nldraw 1.2s ease-out"/><path d="M0 255 Q150 235 300 255 T600 245 V300 H0Z" fill="#4F6B5A"/>`],
  fog: ['linear-gradient(#C9D1DA,#EEF1F4)', `${[70, 130, 190].map((y, i) => `<rect x="-100" y="${y}" width="800" height="34" rx="17" fill="#fff" opacity=".7" style="animation:nlfog ${8 + i * 2}s ease-in-out ${i}s infinite alternate"/>`).join('')}<path d="M0 250 Q150 230 300 250 T600 240 V300 H0Z" fill="#A9B9AE"/>`],
  rainbow: ['linear-gradient(#BFE6FF,#F2FBFF)', `${['#E5484D', '#F2A93B', '#F5D547', '#4CAF68', '#3D8BD9', '#7A5BC7'].map((c, i) => `<path d="M${120 + i * 12} 250 A${180 - i * 12} ${180 - i * 12} 0 0 1 ${480 - i * 12} 250" stroke="${c}" stroke-width="12" fill="none" style="stroke-dasharray:600;animation:nldraw 1.6s ease-out ${i * .08}s both"/>`).join('')}<path d="M0 250 Q150 225 300 250 T600 240 V300 H0Z" fill="#8FC79A"/>`]};
const chairSvg = c => `<svg viewBox="0 0 84 110" aria-hidden="true"><rect x="14" y="8" width="56" height="50" rx="10" fill="${c}" opacity=".85"/><rect x="8" y="56" width="68" height="14" rx="6" fill="${c}"/><rect x="14" y="70" width="7" height="36" rx="3" fill="${c}"/><rect x="63" y="70" width="7" height="36" rx="3" fill="${c}"/></svg>`;

/* ---------- page ---------- */
V.nature = () => { const up = N.D().filter(o => o.status === 'upcoming'), past = N.D().filter(o => o.status === 'past'), ph = N.PH(), pa = ph.activities || {}, ns = N.nowSeason();
  const words = 'ليست مجرد خرجة… إنها تجربة لاكتشاف جوانب جديدة من ذاتك.'.split(' ');
  const tag = (location.hash || '').slice(1);
  return `<div class="nl">
  <section class="nlh"><img src="${esc(ph.hero || 'assets/nature/hero.webp')}" alt="مؤطّر يحاور مجموعة صغيرة في الغابة"><canvas id="nlleaf" aria-hidden="true"></canvas>
    <button class="nlsnd" type="button" id="nlsnd"></button>
    <div class="wrap"><div class="pills"><span>Nature &amp; Psychology</span><span>طبيعة</span><span>علم النفس</span><span>أنشطة تفاعلية</span></div>
      <p class="nlkick">اكسر روتين الأسبوع وضغطه… واخرج معنا.</p>
      <h1>${words.map((w, i) => `<span style="animation-delay:${.15 + i * .08}s">${w}</span>`).join(' ')}</h1>
      <p>يوم مختلف يجمع بين الطبيعة والتجربة النفسية والأنشطة التفاعلية، حيث تتحوّل اللحظات المشتركة إلى فرص للتعلّم والاكتشاف.</p>
      <div class="row"><a class="nlb o" href="#np-register" data-snd="pop">${ic('check')} اكتشف الخرجة القادمة وسجّل مشاركتك</a><a class="nlb l" href="#np-dims" data-snd="pop">ماذا نعيش في الخرجة؟</a></div>
      <p class="note">${ph.illustrative ? 'الصور توضيحية، ولا توثّق خرجات سابقة. ' : ''}حرّك إصبعك على الصورة… الأوراق تتفاعل معك.</p></div></section>

  <section class="sec alt" id="np-register"><div class="wrap"><div class="nlbuy">
    <aside class="nlsum rv"><span class="kk">التسجيل في الخرجة القادمة</span><h2>يوم في الطبيعة يكسر روتين أسبوعك</h2>
      <div class="nlsp"><span>داخل ولاية وهران</span><b data-noi18n>${PR().oran ? DA(PR().oran) : 'يُعلن قريباً'}</b><small>للشخص، لكل خرجة · خارج وهران: ${PR().outside ? DA(PR().outside) : 'يُعلن قريباً'}</small></div>
      <ul>${['مجموعة صغيرة ومؤطّر مختص', 'ترفيه وضحك، استرخاء، وأنشطة نفسية خفيفة', 'وقت للصلاة لمن يرغب في كل خرجة', 'الدفع فقط بعد تأكيد مشاركتك'].map(x => `<li>${ic('check')}<span>${x}</span></li>`).join('')}</ul>
      <p class="note" style="margin:0">التسجيل يأخذ دقيقة واحدة. بعدها تُرسل طلبك عبر واتساب.</p></aside>
    <form class="nlform rv" id="nlf" data-nogate novalidate><div class="nlconf" id="nlconf"></div><div id="nlfb">
      <h3 style="margin:0 0 10px">سجّل مشاركتك</h3>
      <div class="g2">${[['first', 'الاسم', 'given-name'], ['last', 'اللقب', 'family-name'], ['email', 'البريد الإلكتروني', 'email', 'email'], ['phone', 'رقم الهاتف (واتساب)', 'tel', 'tel'], ['age', 'العمر', 'off', 'number'], ['city', 'الولاية / المدينة', 'address-level2']].map(([n, l, a, t]) => `<label class="f">${l} <span class="req">*</span><input class="in" name="${n}" autocomplete="${a}" ${t ? `type="${t}"` : ''} ${t === 'email' || t === 'tel' ? 'dir="ltr"' : ''} ${t === 'number' ? 'min="18" max="90" inputmode="numeric"' : 'maxlength="80"'}></label>`).join('')}</div>
      <fieldset class="opts"><legend>أيّ الخرجات تهمّك؟ <span class="req">*</span></legend><label><input type="radio" name="zone" value="داخل ولاية وهران"><span>داخل ولاية وهران${PR().oran ? ' · ' + DA(PR().oran) : ''}</span></label><label><input type="radio" name="zone" value="خارج ولاية وهران"><span>خارج وهران${PR().outside ? ' · ' + DA(PR().outside) : ' · السعر يُعلن قريباً'}</span></label><label><input type="radio" name="zone" value="الاثنتان"><span>الاثنتان</span></label></fieldset>
      <fieldset class="opts"><legend>هل لديك قيود صحّية مع المشي الخفيف؟ <span class="req">*</span></legend><label><input type="radio" name="phys" value="لا"><span>لا</span></label><label><input type="radio" name="phys" value="نعم"><span>نعم</span></label></fieldset>
      <label class="f" id="nlphn" style="display:none;margin-top:10px">وضّح باختصار<textarea class="in" name="physNote" rows="2" maxlength="200"></textarea></label>
      <details class="nlopt"><summary>معلومات إضافية <small>(اختياري)</small></summary><div class="g2"><label class="f">الجنس <small>(لتنظيم المجموعات)</small><select class="in" name="sex"><option value="">اختر</option><option>ذكر</option><option>أنثى</option><option>آخر</option></select></label>
        <label class="f">عدد المشاركين معك <small>(بما فيهم أنت)</small><input class="in" name="n" type="number" min="1" max="6" value="1" inputmode="numeric"></label></div>
        <fieldset class="opts"><legend>ما الذي يجذبك أكثر؟ <small style="font-weight:500">(اختياري)</small></legend>${INTS.map(x => `<label><input type="checkbox" name="int" value="${x}"><span>${x}</span></label>`).join('')}</fieldset>
        <fieldset class="opts"><legend>هل أنت حالياً في متابعة نفسية أو طبية؟ <small style="font-weight:500">(لتقييم الملاءمة فقط)</small></legend>${['لا', 'نعم', 'أفضّل الحديث عنها شخصياً'].map(x => `<label><input type="radio" name="fu" value="${x}"><span>${x}</span></label>`).join('')}</fieldset>
        <fieldset class="opts"><legend>كيف عرفت بنا؟</legend>${SRCS.map(([v, l]) => `<label><input type="radio" name="src" value="${l}" ${v === tag ? 'checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>
        <label class="f" style="margin-top:14px">سؤال أو ملاحظة <small>(اختياري)</small><textarea class="in" name="msg" rows="2" maxlength="300"></textarea></label></details>
      ${T.charter ? `<div class="nlchar"><b>${T.charter.C.title}</b><div class="chemph" style="justify-content:flex-start;margin:6px 0">${T.charter.C.emphasis.map(x => `<span>${x}</span>`).join('')}</div>
        <a class="nlb l" href="#charter" data-snd="pop">اقرأ الميثاق التفاعلي</a>${T.charter.consentHTML()}</div>` : ''}
      <label class="chk" style="margin-top:14px"><input type="checkbox" name="ok"><span>أوافق على استعمال هذه المعلومات لتنظيم الخرجات فقط، وأعلم أن التسجيل لا يكتمل إلا بعد تأكيده من المنظّم. <span class="req">*</span></span></label>
      <p class="err" id="nlerr" role="alert"></p><button class="nlb o" type="submit" style="width:100%">${ic('check')} جهّز طلب المشاركة</button>
      <div class="priv"><b>خصوصيتك:</b> معلوماتك تُرسل إلى المنظّم وحده عبر واتساب، ولا تُنشر في أي مكان ولا يراها المشاركون الآخرون. لا نطلب كلمات سرّ ولا رموز تأكيد أبداً.</div></div>
      <div class="nlok" id="nlok" aria-live="polite"><h3 style="font-size:24px;margin:0 0 6px">خطوة أخيرة: أرسل طلبك</h3><p>جهّزنا رسالة طلبك. اضغط الزر لفتحها في واتساب، ثم اضغط <b>إرسال</b>. لن يصلنا طلبك قبل ذلك.</p>
        <div class="row"><a class="nlb g" id="nlwa" href="#" target="_blank" rel="noopener" data-snd="pop">${ic('wa')} أرسل الطلب عبر واتساب</a><button class="nlb l" type="button" id="nlcp">انسخ نص الطلب</button></div><p class="note" id="nlcpm"></p>
        <div class="priv" style="text-align:start"><b>اختياري:</b> تابع قناة PSY SORTIE لتصلك إعلانات الخرجات. الانضمام غير مطلوب للتسجيل.<div style="margin-top:8px"><a class="nlb l" href="${TG}" target="_blank" rel="noopener" data-snd="bird">افتح قناة PSY SORTIE</a></div></div>
        <p><button class="nlb l" type="button" id="nled">تعديل معلوماتي</button></p></div></form></div></section>

  <section class="sec nlwk"><div class="wrap"><div class="rv"><span class="kk">الضغط الأسبوعي والروتين اليومي</span><h2>هل يشبهك هذا الأسبوع؟</h2><p>اضغط على ما تعيشه هذه الأيام:</p></div>
    <div class="nlld rv" id="nlld">${LOAD.map(([t, i], n) => `<button type="button" data-l="${n}">${ic(i)}<span>${t}</span></button>`).join('')}</div>
    <div class="nlmeter rv"><div class="row" style="justify-content:space-between"><b>حِمل الأسبوع</b><span id="nlmv">0 / ${LOAD.length}</span></div><div class="bar"><i id="nlmi"></i></div>
      <p id="nlmm" aria-live="polite">كثيرون يعيشون نفس الأسبوع: عمل، ضغط، شاشة، ثم يعود الأحد من جديد.</p></div>
    <div class="nlbreak rv" id="nlbreak"><b>اكسر الروتين.</b> يوم واحد في الطبيعة، مع مجموعة صغيرة وأنشطة نفسية تفاعلية، قد يكون المساحة التي تحتاجها لتتنفّس وتعيد ترتيب أسبوعك.<div class="row" style="margin-top:10px"><a class="nlb o" href="#np-register" data-snd="pop">أريد يوماً مختلفاً</a><a class="nlb l" href="#np-register" data-snd="pop">كم المساهمة؟</a></div></div></div></section>

  ${window.NDimsUI ? `<section class="sec alt" id="np-dims"><div class="wrap">${window.NDimsUI.section({ pills: false, link: '#nature-dims' })}</div></section>` : ''}

  <section class="sec" id="np-acts"><div class="wrap"><div class="rv"><span class="kk">هنا لا تكتفي بالمشاهدة… بل تصبح جزءاً من التجربة</span><h2>اكتشف نفسك بطريقة لم تجرّبها من قبل</h2><p class="note">اضغط على البطاقة لتقلبها.</p></div>
    <div class="nlfl">${N.SHOW.map(([k, fr, ar, d, i, c], n) => `<div class="nlf rv" tabindex="0" role="button" aria-label="${esc(ar)}" style="--c:${c};transition-delay:${n * 70}ms"><div class="in2"><div class="fa"><img src="${esc(pa[k] || '')}" alt="" loading="lazy"><div><span class="fr">${fr}</span><h3>${ar}</h3></div><span class="tap">اقلب البطاقة ←</span></div><div class="fb"><h3>${ar}</h3><p>${d}</p><small>أمثلة لأنشطة ممكنة؛ لكل خرجة أنشطتها.</small></div></div></div>`).join('')}</div></div></section>

  <section class="sec alt"><div class="wrap"><div class="rv"><span class="kk">بسيط وواضح</span><h2>مسار المشاركة</h2><p class="note">مرّر الصفحة… المسار يُرسم معك.</p></div>
    <div class="nlpath" id="nlpath"><svg aria-hidden="true"><path id="nlpathP" fill="none" stroke="#2F6B4F" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 10"/></svg>
      <ol>${PATH.map(([t, d], n) => `<li><i>${n + 1}</i><div><b>${t}</b>${d}</div></li>`).join('')}</ol></div></div></section>


  <section class="sec" id="np-upcoming"><div class="wrap"><div class="rv"><span class="kk">كل خرجة تحمل موضوعاً نفسياً وتجربة مختلفة</span><h2>التجارب القادمة</h2></div>
    ${up.length ? `<div class="npout">${up.map(N.card).join('')}</div>` : `<div class="rv"><p style="font:800 19px/1.7 var(--disp);color:#1F2F5C">نحضّر لتجارب جديدة… تابعونا لاكتشاف الخرجة القادمة.</p>
      <div class="nlimgs">${[['assets/nature/collage.webp', 'أجواء الخرجات'], ['assets/nature/poster.webp', 'ليست مجرد خرجة']].map(([s, a]) => `<button type="button" data-npz="${s}" aria-label="${a}"><img src="${s}" alt="${a}" loading="lazy"></button>`).join('')}</div><p class="note">صور توضيحية، لا توثّق خرجات سابقة.</p></div>`}
    ${past.length ? `<h3 style="margin-top:24px">خرجات سابقة</h3><div class="npout">${past.map(N.card).join('')}</div>` : ''}
    <div class="card nptg rv" style="margin-top:18px"><div><span class="kicker">اختياري تماماً</span><h3 style="margin:4px 0">قناة PSY SORTIE على تيليغرام</h3><p class="small" style="margin:0 0 6px">قناة إعلانات فقط، وليست مجموعة نقاش: الخرجات القادمة، محتوى تثقيفي، وتحديثات التنظيم.</p>
      <ul class="small"><li>المشتركون <b>لا يرون أرقام هواتف بعضهم</b> ولا أسماءهم.</li><li>معلومات التسجيل <b>لا تُنشر في القناة أبداً</b>.</li><li>الانضمام <b>غير مطلوب</b> للتسجيل.</li></ul></div><a class="nlb l" href="${TG}" target="_blank" rel="noopener" data-snd="bird">افتح القناة</a></div></div></section>

  <section class="sec"><div class="wrap nlfaq"><h2 style="text-align:center" class="rv">أسئلة شائعة</h2>${FAQ.map(([q, a]) => `<details class="rv"><summary>${q}</summary><p>${a}</p></details>`).join('')}
    <div class="card npsafe" style="border-inline-start:5px solid #3E7A2A;max-width:820px;margin:18px auto 0"><h3 style="margin-top:0">${ic('shield')} إطار آمن ومهني</h3><ul class="small">
      <li>تقييم أولي للملاءمة قبل المشاركة في أي خرجة.</li><li>مجموعات صغيرة، وترتيبات واضحة لحماية الخصوصية في الأماكن المفتوحة.</li><li>الخرجات نشاط نفسي تربوي جماعي، ولا تُغني عن المتابعة الطبية أو العلاج الفردي عند الحاجة.</li>
      <li>في حالة الطوارئ تواصل مع أقرب أخصائي نفسي حولك، أو توجّه إلى أقرب مصلحة استعجالات.</li></ul></div></div></section></div>`; };

/* ---------- interactions ---------- */
const ripple = (el, e) => { const r = el.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height); s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${(e.clientX || r.left + r.width / 2) - r.left - d / 2}px;top:${(e.clientY || r.top + r.height / 2) - r.top - d / 2}px`; el.appendChild(s); setTimeout(() => s.remove(), 650); };
function leaves(cv) {
  if (RM()) return; const ctx = cv.getContext('2d'); let W, H, px = -999, py = -999; const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }; size();
  const C = ['#8FC79A', '#C9E4A6', '#F2C96B', '#E9A25F', '#ffffff'];
  const P = Array.from({ length: 26 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, vx: -.2 - Math.random() * .4, vy: .25 + Math.random() * .5, r: 5 + Math.random() * 7, a: Math.random() * 6, va: (Math.random() - .5) * .04, c: C[i % C.length], glow: i % 5 === 4 }));
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { px = py = -999; });
  let last = 0;
  const loop = t => { if (!cv.isConnected) return; if (t - last > 33) { last = t; ctx.clearRect(0, 0, W, H);
      P.forEach(p => { const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy); if (d < 120) { p.vx += dx / d * .35; p.vy += dy / d * .35; }
        p.vx = p.vx * .97 - .012; p.vy = p.vy * .97 + .015; p.x += p.vx; p.y += p.vy; p.a += p.va;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; } if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        if (p.glow) { ctx.fillStyle = 'rgba(255,245,200,.85)'; ctx.shadowColor = '#FFF3B0'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 7); ctx.fill(); }
        else { ctx.fillStyle = p.c; ctx.globalAlpha = .85; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .45, 0, 0, 7); ctx.fill(); ctx.globalAlpha = .5; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.moveTo(-p.r, 0); ctx.lineTo(p.r, 0); ctx.stroke(); }
        ctx.restore(); }); }
    requestAnimationFrame(loop); };
  requestAnimationFrame(loop); window.addEventListener('resize', size);
}
function seasonPanel(k) { const s = N.SEASONS[k], p = $('#nlsp'); if (!p) return; p.style.background = s.bg; p.innerHTML = `<h3 style="color:${s.c}">${s.n}: ${s.t}</h3><div class="en">${s.en}</div><ul>${s.topics.map((x, i) => `<li style="animation-delay:${i * 70}ms">${x}</li>`).join('')}</ul>`; }
function pathDraw() { const box = $('#nlpath'), P = $('#nlpathP'); if (!box || !P) return; const lis = [...box.querySelectorAll('li')], br = box.getBoundingClientRect();
  const pts = lis.map(li => { const r = li.querySelector('i').getBoundingClientRect(); return [br.right - r.right + 28, r.top - br.top + 28]; });
  const svg = box.querySelector('svg'); svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
  const xr = x => br.width - x; let d = `M${xr(pts[0][0])} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2, sw = i % 2 ? 60 : -60; d += ` C${xr(x0) - sw} ${my} ${xr(x1) - sw} ${my} ${xr(x1)} ${y1}`; }
  P.setAttribute('d', d); const L = P.getTotalLength(); P.style.strokeDasharray = `${L}`;
  const vis = Math.min(1, Math.max(0, (innerHeight * .75 - br.top) / br.height)); P.style.strokeDashoffset = `${L * (1 - vis)}`;
  lis.forEach((li, i) => { const was = li.classList.contains('on'), now = vis > (i + .2) / lis.length; li.classList.toggle('on', now); if (now && !was) play('step', i); }); }

const KEY = 'np_reg_draft';
after.nature = () => {
  N.baseAfter && N.baseAfter(); T.charter && T.charter.css(); CX && window.CharterUI.css(); window.NDimsUI && window.NDimsUI.css(); /* nature.js CSS + lightbox (data-npz) */
  if (!$('#np-css')) document.head.insertAdjacentHTML('beforeend', N.CSS);
  if (!$('#nl-css')) document.head.insertAdjacentHTML('beforeend', CSS);
  const root = $('.nl'); if (!root) return;
  /* sound chip mirrors the site switch */
  const sb = $('#nlsnd'), sl = () => { sb.textContent = on() ? '🔊 الصوت مفعّل' : '🔇 الصوت متوقّف'; };
  sb.textContent = ''; sl(); sb.onclick = () => { const site = document.querySelector('.hbar .sbtn:not(.nbtn)'); if (site) site.click(); else T.store.set('sound', !on()); setTimeout(() => { sl(); play('pop'); }, 50); };
  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  root.querySelectorAll('.rv').forEach(el => io.observe(el));
  leaves($('#nlleaf'));
  /* ripples + sounds on buttons */
  root.addEventListener('pointerdown', e => { const b = e.target.closest('.nlb'); if (b) ripple(b, e); });
  root.addEventListener('click', e => { const s = e.target.closest('[data-snd]'); if (s) play(s.dataset.snd); });
  /* weekly load */
  const ls = new Set(); root.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { const n = +b.dataset.l; b.classList.toggle('on'); b.classList.contains('on') ? ls.add(n) : ls.delete(n);
    const k = ls.size; $('#nlmi').style.width = Math.round(k / LOAD.length * 100) + '%'; $('#nlmv').textContent = k + ' / ' + LOAD.length; play(b.classList.contains('on') ? 'note' : 'pop', k);
    $('#nlmm').textContent = k === 0 ? 'كثيرون يعيشون نفس الأسبوع: عمل، ضغط، شاشة، ثم يعود الأحد من جديد.' : k <= 2 ? 'أسبوعك يحمل ما يكفي. يوم في الطبيعة يمكن أن يعيد لك نفَساً جديداً.' : k <= 4 ? 'الروتين والضغط يتراكمان بصمت. تستحقّ يوماً مختلفاً.' : 'أنت تحمل الكثير هذا الأسبوع. خذ نفَساً… واكسر الروتين معنا.';
    if (k >= 3) { const br = $('#nlbreak'); br.classList.remove('pulse'); void br.offsetWidth; br.classList.add('pulse'); } });
  /* pillars */
  const done = new Set(); root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const n = +b.dataset.p; root.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b)); $('#nlpx').innerHTML = `<b>${PILLARS[n][0]}:</b> ${PILLARS[n][2]}`; play('note', n); done.add(n);
    if (done.size === 4 && !root.dataset.pd) { root.dataset.pd = 1; setTimeout(() => { play('done'); $('#nlpx').innerHTML += '<br><b style="color:#2F6B4F">اكتملت الدائرة: هكذا تبدو كل خرجة.</b>'; }, 450); } });
  /* weather */
  root.querySelectorAll('[data-wx]').forEach(b => b.onclick = () => { const k = b.dataset.wx, w = WEATHER.find(x => x[0] === k); root.querySelectorAll('[data-wx]').forEach(x => x.classList.toggle('on', x === b));
    const sky = $('#nlsky'); sky.style.background = SKY[k][0]; sky.querySelector('svg').innerHTML = SKY[k][1]; $('#nlwxl').textContent = w[3]; play(k === 'fog' ? 'wind' : k); });
  /* flip cards */
  root.querySelectorAll('.nlf').forEach(c => { const f = () => { c.classList.toggle('on'); play('flip'); }; c.onclick = f; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
  /* senses */
  const sd = new Set(); root.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const n = +b.dataset.s; b.classList.add('on'); sd.add(n); $('#nlsx').textContent = SENSES[n][2]; play(n === 1 ? 'bird' : 'note', n + 1);
    root.querySelectorAll('#nldots i').forEach((d, i) => d.classList.toggle('on', sd.has(i)));
    if (sd.size === 5 && !root.dataset.sd) { root.dataset.sd = 1; setTimeout(() => { $('#nlsx').textContent = 'أحسنت! جرّبت نسخة مصغّرة من تمرين الحواس. في الطبيعة يصبح أعمق بكثير.'; play('done'); }, 1800); } });
  /* chairs */
  root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const n = +b.dataset.c, [t, q, c] = CHAIRS[n]; root.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); const box = $('#nlchq'); box.style.setProperty('--c', c); box.innerHTML = `<b style="color:${c}">${t}:</b> ${q}`; play('sit'); });
  /* CBT triangle */
  root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const n = +b.dataset.t; b.classList.toggle('on'); play('note', n * 2); const on3 = root.querySelectorAll('[data-t].on').length;
    $('#nlcx').innerHTML = on3 === 3 ? `<b>كلها مترابطة.</b> ${CBT_ALT}` : `<b>${CBT[n][0]}:</b> ${CBT[n][1]}`; if (on3 === 3) { $('#nltriP').style.stroke = '#2F6B4F'; play('done'); } });
  /* ACT steps */
  let as = 0; root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const n = +b.dataset.a; if (n > as) { $('#nlax').textContent = 'ابدأ بـ«' + ACTSTEPS[as][0] + '» أولاً.'; play('pop'); return; }
    b.classList.add('on'); const sep = b.previousElementSibling; if (sep && sep.tagName === 'I') sep.classList.add('on'); $('#nlax').textContent = ACTSTEPS[n][1]; play('step', n); if (n === as) as = Math.min(3, as + 1); if (as === 3 && !root.dataset.ad) { root.dataset.ad = 1; setTimeout(() => play('done'), 300); } });
  /* seasons */
  seasonPanel(N.nowSeason()); root.querySelectorAll('[data-ss]').forEach(b => b.onclick = () => { root.querySelectorAll('[data-ss]').forEach(x => x.classList.toggle('on', x === b)); seasonPanel(b.dataset.ss); play(b.dataset.ss === 'winter' ? 'wind' : b.dataset.ss === 'spring' ? 'bird' : 'note', 3); });
  /* path drawn on scroll */
  const onScroll = () => { if (!$('#nlpath')) { removeEventListener('scroll', onScroll); return; } pathDraw(); }; addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); setTimeout(pathDraw, 300);
  /* registration */
  const f = $('#nlf'); let text = '';
  try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d) Object.entries(d).forEach(([k, v]) => { if (k === 'int') v.forEach(x => { const c = f.querySelector(`[name=int][value="${CSS.escape(x)}"]`); if (c) c.checked = true; }); else { const el = f.elements[k]; if (!el) return; if (el instanceof RadioNodeList) { const r = [...el].find(r => r.value === v); if (r) r.checked = true; } else if (el.type !== 'checkbox') el.value = v; } }); } catch (e) { }
  const sync = () => { $('#nlphn').style.display = f.querySelector('[name=phys][value="نعم"]').checked ? 'block' : 'none'; try { const d = {}; new FormData(f).forEach((v, k) => { if (k === 'int') (d.int = d.int || []).push(v); else if (k !== 'ok' && k !== 'ch1' && k !== 'ch2') d[k] = v; }); localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } };
  window.NDimsUI && window.NDimsUI.bind($('#np-dims'), { play: n => play(n) });
  if (T.charter) { const sub = f.querySelector('button[type=submit]'), cbs = [...f.querySelectorAll('[name=ch1],[name=ch2]')];
    const chs = () => { const ok = cbs.every(c => c.checked); sub.disabled = !ok; sub.title = ok ? '' : 'يرجى التأشير على خانتي الإقرار والالتزام بالميثاق'; };
    cbs.forEach(c => c.addEventListener('change', () => { chs(); play(c.checked ? 'tick' : 'soft'); })); chs(); }
  f.addEventListener('change', e => { sync(); if (e.target.matches('.opts input')) play('pop'); }); f.addEventListener('input', sync); sync();
  f.onsubmit = e => { e.preventDefault(); const d = new FormData(f), g = k => (d.get(k) || '').toString().trim(), err = $('#nlerr');
    const miss = [['first', 'الاسم'], ['last', 'اللقب'], ['email', 'البريد الإلكتروني'], ['phone', 'رقم الهاتف'], ['age', 'العمر'], ['city', 'الولاية / المدينة'], ['zone', 'الخرجة التي تهمّك'], ['phys', 'سؤال المشي']].filter(([k]) => !g(k)).map(x => x[1]);
    const bad = m => { err.textContent = m; play('fall'); f.animate && !RM() && f.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 }); };
    if (miss.length) return bad('أكمل: ' + miss.join('، '));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g('email'))) return bad('تحقّق من البريد الإلكتروني.');
    if (g('phone').replace(/\D/g, '').length < 9) return bad('تحقّق من رقم الهاتف.');
    const age = +g('age'); if (!(age >= 18 && age <= 90)) return bad('الخرجات للبالغين (18 سنة فأكثر).');
    if (T.charter && (!d.get('ch1') || !d.get('ch2'))) return bad('يرجى قراءة الميثاق والتأشير على خانتي الإقرار والالتزام.');
    if (!d.get('ok')) return bad('يرجى الموافقة على استعمال المعلومات للتنظيم.');
    err.textContent = '';
    const r = { first: g('first'), last: g('last'), email: g('email'), phone: g('phone'), age: g('age'), city: g('city'), zone: g('zone'), sex: g('sex'), n: g('n') || '1', int: d.getAll('int'), phys: g('phys'), physNote: g('physNote'), fu: g('fu'), src: g('src'), msg: g('msg'), at: new Date().toISOString() };
    const acc = T.charter ? T.charter.accept() : null; if (acc) r.charter = acc;
    try { const L = T.store.get('nature_regs') || []; L.push(r); T.store.set('nature_regs', L.slice(-20)); } catch (x) { }
    T.hook && T.hook('nature-register', { n: r.n, src: r.src });
    text = ['مرحباً، أرغب في المشاركة في خرجات Nature & Psychology.', '​', 'الاسم واللقب: ' + r.first + ' ' + r.last, 'البريد الإلكتروني: ' + r.email, 'الهاتف (واتساب): ' + r.phone, 'العمر: ' + r.age, 'الولاية / المدينة: ' + r.city, 'الخرجة التي تهمّني: ' + r.zone,
      r.sex ? 'الجنس: ' + r.sex : '', 'عدد المشاركين: ' + r.n, r.int.length ? 'ما يجذبني: ' + r.int.join('، ') : '', 'قيود صحّية مع المشي: ' + r.phys + (r.physNote ? ' (' + r.physNote + ')' : ''),
      r.fu ? 'متابعة نفسية أو طبية حالياً: ' + r.fu : '', r.src ? 'عرفت بكم عبر: ' + r.src : '', r.msg ? 'ملاحظة: ' + r.msg : '', acc ? 'الميثاق: قرأته كاملاً وأوافق على الالتزام به (النسخة ' + acc.v + ' بتاريخ ' + acc.date + '، الموافقة: ' + new Date(acc.at).toLocaleString('fr-DZ') + ')' : '', '​', 'أرجو إعلامي بتفاصيل الخرجة القادمة وخطوات التأكيد.'].filter(Boolean).join('\n').replace(/​/g, '');
    $('#nlwa').href = WA + '?text=' + encodeURIComponent(text);
    $('#nlfb').style.display = 'none'; $('#nlok').classList.add('on'); play('done');
    if (!RM()) { const cf = $('#nlconf'); cf.innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="left:${Math.random() * 100}%;--c:${['#8FC79A', '#F2C96B', '#2F6B4F', '#E58A00', '#C9E4A6'][i % 5]};animation-delay:${Math.random() * .6}s"></i>`).join(''); setTimeout(() => cf.innerHTML = '', 3200); }
    window.scrollTo({ top: f.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); };
  $('#nlcp').onclick = async () => { try { await navigator.clipboard.writeText(text); $('#nlcpm').textContent = 'نُسخ النص. يمكنك لصقه في واتساب.'; play('pop'); } catch (e) { $('#nlcpm').textContent = 'تعذّر النسخ هنا، استعمل زر واتساب.'; } };
  $('#nled').onclick = () => { $('#nlok').classList.remove('on'); $('#nlfb').style.display = ''; };
  root.querySelectorAll('.nlfaq summary').forEach(s => s.addEventListener('click', () => play('flip')));
};
})();
