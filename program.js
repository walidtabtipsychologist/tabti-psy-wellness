/* Tabti Psy Wellness ← «تابتي وليد · منصة نفسية» (artifact 3d841b89): the accompanied «جروح الطفولة» programme landing (#program),
   the only page of that platform not yet in Tabti Wellness. Data: walid-data.js (window.WALID). */
{
const T = window.TW, S = window.WALID; if (T && S) {
const V = T.V, after = T.after, $ = id => document.getElementById(id), esc = T.esc;
const fmt = n => Number(n).toLocaleString('en-US') + ' ' + S.currency, TBD = 'يُعلن قريباً';
const PG = Object.assign({ price: null, startDate: null, sessions: null }, S.program || {});
const wa = t => `https://wa.me/${S.whatsapp.number}?text=${encodeURIComponent(t)}`;
const ic = (n, h, cls = 'ic') => `<span class="${cls}">${typeof ICON === 'function' ? ICON(n, h) : ''}</span>`;
const SOCG={x:'<path d="M17.8 3.5h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3-5.6 6.3H2.3l7.3-8.2L1.9 3.5h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 5.2H5.6z"/>',
 facebook:'<path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.3-1.4 1.5-1.4h1.5V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.9h2.5V21h2.9z"/>',
 instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2"/>',
 tiktok:'<path d="M14.6 3h3c.2 1.9 1.5 3.4 3.4 3.6v3.1c-1.3 0-2.5-.4-3.4-1v6.4a6 6 0 1 1-6-6h.9v3.2a2.9 2.9 0 1 0 2.1 2.8V3z"/>',
 youtube:'<path fill-rule="evenodd" d="M6.5 5.5h11a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4zM10 8.8v6.4l5.4-3.2z"/>',
 telegram:'<path d="M20.7 4.3 2.9 11.2c-1.2.5-1.2 1.2-.2 1.5l4.6 1.4 1.7 5.3c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14.1c.3-1.3-.5-1.8-1.5-1.4zM8.9 13.9l8.6-5.4c.4-.3.8-.1.5.2l-7.1 6.4-.3 3-1.7-4.2z"/>',
 whatsapp:'<path fill-rule="evenodd" d="M12 2.6a9.4 9.4 0 0 0-8.1 14.2l-1.3 4.6 4.7-1.2A9.4 9.4 0 1 0 12 2.6zm0 1.8a7.6 7.6 0 1 1-3.9 14.1l-.3-.2-2.8.7.8-2.7-.2-.3A7.6 7.6 0 0 1 12 4.4zM8.9 7.9c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.4z"/>'};
// real links only: WhatsApp and Telegram come from config; add socials:{facebook:'…',instagram:'…',tiktok:'…',youtube:'…'} to config.js to activate the others
const SOCL=Object.assign({facebook:null,instagram:null,tiktok:null,youtube:null,x:null},S.socials||{},{telegram:S.telegram,whatsapp:`https://wa.me/${S.whatsapp.number}`});
const SOCN={x:['X','#2A3042','#F1F2F6'],facebook:['Facebook','var(--blue)','var(--tb)'],instagram:['Instagram','var(--purple)','var(--tp)'],tiktok:['TikTok','var(--orange)','var(--to)'],youtube:['YouTube','var(--green)','var(--tg)'],telegram:['Telegram','var(--blue)','var(--tb)'],whatsapp:['WhatsApp','var(--green)','var(--tg)']};
const glyph=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SOCG[k]}</svg>`;
const socRow=(handle=true)=>`<div class="socx">${Object.keys(SOCN).map(k=>{const [n,c,t]=SOCN[k],u=SOCL[k];return u?`<a class="sx" href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}" style="--c:${c};--t:${t}">${glyph(k)}</a>`:`<span class="sx" role="img" aria-label="${n} (الرابط يُضاف قريباً)" title="${n}: الرابط يُضاف قريباً" style="--c:${c};--t:${t}">${glyph(k)}</span>`}).join('')}${handle?`<small>${S.handle}</small>`:''}</div>`;
const FXN=[['n8','الأمان والاستقرار','var(--blue)'],['n7','الحب والقبول','var(--purple)'],['n6','الانتماء والارتباط','var(--green)'],['n5','الاستقلال والكفاءة','var(--orange)'],['n4','التقدير والاحترام','var(--purple)'],['n3','التعبير عن المشاعر','var(--blue)'],['n2','الحدود والتوجيه','var(--green)'],['n1','اللعب والعفوية','var(--orange)']];
// only Lise Bourbeau's five wounds and their five masks
const FXW=[
 {img:'w-aba',name:'جرح الهجر',c:'var(--green)',ic:'heart',hue:'green',fear:'الخوف من الفقد والوحدة.',need:'الأمان والاحتواء.',belief:'«سوف يتركني الآخرون»',mask:'المتعلّق'},
 {img:'w-rej',name:'جرح الرفض',c:'var(--purple)',ic:'door',hue:'purple',fear:'الخوف من ألّا أكون مرغوباً فيّ.',need:'القبول والانتماء.',belief:'«أنا غير مرغوب فيّ»',mask:'الهارب'},
 {img:'w-hum',name:'جرح الإذلال',c:'var(--orange)',ic:'sit',hue:'orange',fear:'الخوف من العار والسخرية.',need:'الاحترام والكرامة.',belief:'«احتياجاتي عيب»',mask:'المضحّي'},
 {img:'w-bet',name:'جرح الخيانة',c:'var(--blue)',ic:'link',hue:'blue',fear:'الخوف من الخذلان وكسر الوعود.',need:'الثقة والوفاء.',belief:'«لا يمكنني الوثوق بأحد»',mask:'المسيطر'},
 {img:'w-inj',name:'جرح الظلم',c:'var(--orange)',ic:'scale',hue:'orange',fear:'الخوف من المعاملة غير المنصفة.',need:'الإنصاف والتقدير.',belief:'«يجب أن أكون مثالياً»',mask:'الصارم'}];
const FXM=[['m1','قناع الهارب','جرح الرفض','var(--purple)'],['m5','قناع المتعلّق','جرح الهجر','var(--green)'],['m2','قناع المضحّي','جرح الإذلال','var(--orange)'],['m3','قناع المسيطر','جرح الخيانة','var(--blue)'],['m6','قناع الصارم','جرح الظلم','var(--orange)']];
const FXS=[['التسجيل','ترسل طلبك عبر WhatsApp، وتصلك تفاصيل السعر والدفع.','var(--blue)'],['الترحيب','رسالة ترحيب تشرح لك المسار وحدوده بوضوح.','var(--purple)'],['حصة فردية أولى','نتعرّف معاً على ما تعيشه واحتياجاتك، دون أي ضغط لسرد ذكريات مؤلمة.','var(--green)'],['كتيّباك','الكتيب الشامل للجروح الخمسة، وكتيب عملي حول الموضوع الذي يبدو أكثر ملاءمة لاستكشافه الآن.','var(--orange)'],['التعلّم والمتابعة','مسار تعليمي منظّم بالفيديو مع تمارين تطبيقية، ثم حصة فردية ختامية.','var(--blue)']];
const FXQ=[['هل هذا البرنامج علاج نفسي؟','لا. هو برنامج تثقيفي وتدريبي يساعدك على فهم أنماطك وتعلّم أدوات عملية من العلاج المعرفي السلوكي. إذا ظهر خلال الحصة الفردية أنك تحتاج إلى متابعة علاجية، سأوضّح لك ذلك بصراحة.'],
 ['هل ستحدّدون «جرحي» في الحصة الفردية؟','لا نقدّم تشخيصاً. نستكشف معاً ما تعيشه، ثم نختار الموضوع الذي يبدو أكثر ملاءمة لاستكشافه في هذه المرحلة. الجروح الخمسة إطار للتأمل من كتابات ليز بوربو، وليست تصنيفاً نفسياً معتمداً.'],
 ['هل يجب أن أحكي ذكريات مؤلمة؟','لا. تشارك ما تشعر أنه آمن ومناسب فقط، ويمكنك تجاوز أي سؤال. الكتيبات والتمارين لا تطلب منك استرجاع ذكريات.'],
 ['كيف يتم الدفع؟',`بعد إرسال طلبك تصلك بيانات الدفع عبر WhatsApp (${S.payments.map(m=>m.name).join('، ')}). الدفع لا يتم داخل هذا الموقع، ولن نطلب منك أبداً كلمة سر أو رمز OTP.`],
 ['ماذا لو كنت أمرّ بأزمة الآن؟','البرنامج ليس خدمة طوارئ. عند الخطر: لا تبقَ وحدك، اتصل بنا على واتساب 0770 10 30 59، أو اتصل بأقرب أخصائي نفسي حولك، أو بأقرب مؤسسة صحة نفسية حولك.']];
const FXC=['الجزائر · Algérie','المغرب · Maroc','تونس · Tunisie','ليبيا · Libye','موريتانيا · Mauritanie','مصر · Égypte','السودان · Soudan','السعودية · Arabie saoudite','الإمارات · Émirats arabes unis','قطر · Qatar','الكويت · Koweït','البحرين · Bahreïn','عُمان · Oman','اليمن · Yémen','الأردن · Jordanie','لبنان · Liban','سوريا · Syrie','العراق · Irak','فلسطين · Palestine','الصومال · Somalie','جيبوتي · Djibouti','جزر القمر · Comores','فرنسا · France','بلجيكا · Belgique','سويسرا · Suisse','كندا · Canada','ألمانيا · Allemagne','إسبانيا · Espagne','إيطاليا · Italie','هولندا · Pays-Bas','المملكة المتحدة · Royaume-Uni','الولايات المتحدة · États-Unis','تركيا · Turquie','السويد · Suède','بلد آخر · Autre pays'];
const fxDetail=w=>`<h3>${ic(w.ic,w.hue)}${w.name}</h3><p>${w.fear}</p><div><small>الاحتياج غير الملبّى:</small><p>${w.need}</p></div><div><small>القناعة الخفية:</small><p>${w.belief}</p></div><div><small>القناع المرتبط (وفق بوربو):</small></div><span class="mk">${w.mask}</span><a class="fx-btn" style="justify-self:start" href="#t-childhood-wounds">معرفة المزيد ←</a>`;

V.program=()=>`<div class="fx">
<section class="fx-hero" id="fx-home"><div class="w"><div><span class="fx-pill">برنامج تعليمي مرافَق</span><h1>جروح الطفولة</h1><p class="sub">حين تستمر آثار الماضي في الحاضر…</p><p>اكتشف كيف تتشكّل أنماطك من تجارب الطفولة المبكرة،<br>وافهم احتياجاتك، <em>وابدأ بناء حياة أكثر توازناً وطمأنينة.</em></p>
<div class="fx-acts"><a class="fx-cta" href="#fx-reg">احجز مكانك في البرنامج <span aria-hidden="true">‹</span></a><a class="fx-ghost" href="${S.telegram}" target="_blank" rel="noopener"><span class="socx" style="display:inline-flex"><span class="sx" style="--c:var(--blue);--t:var(--tb);width:28px;height:28px;opacity:1">${glyph('telegram')}</span></span>الانضمام إلى مجموعة تيليغرام</a></div>${socRow()}</div>
<img class="art" src="assets/fx/hero.webp" alt="رسم لعائلة تتأمّل باباً مضيئاً يقف أمامه طفل" width="575" height="374"></div></section>
<section class="fx-sec"><div class="w"><h2 class="fx-h">الاحتياجات العاطفية الأساسية</h2><p class="fx-sub">كل طفل يحتاج إلى ما يجعله يشعر بالأمان والحب والانتماء.</p>
<div class="fx-needs">${FXN.map(([i,t,c])=>`<div class="fx-need" style="--c:${c}"><img src="assets/fx/${i}.webp" alt="" width="80" height="59" loading="lazy"><b>${t}</b><i aria-hidden="true">‹</i></div>`).join('')}</div></div></section>
<section class="fx-sec" id="fx-wounds"><div class="w"><div class="fx-wounds"><h2 class="fx-h">جروح الطفولة الخمسة</h2><p class="fx-sub">اضغط على كل جرح لتتعرّف على تفاصيله</p>
<div class="fx-wgrid"><aside class="fx-detail" id="fxDetail" aria-live="polite" style="--c:${FXW[0].c}">${fxDetail(FXW[0])}</aside>
<div class="fx-cwrap"><button class="fx-arr" type="button" data-d="-1" aria-label="الجرح السابق">›</button><div class="fx-cards" role="group" aria-label="الجروح الخمسة">${FXW.map((w,i)=>`<button class="fx-wc" type="button" aria-pressed="${i===0}" aria-controls="fxDetail" style="--c:${w.c}"><img src="assets/fx/${w.img}.webp" alt="" width="150" height="130" loading="lazy"><span>${w.name}</span></button>`).join('')}</div><button class="fx-arr" type="button" data-d="1" aria-label="الجرح التالي">‹</button></div></div>
<p class="fx-note">الجروح الخمسة وأقنعتها إطار تأملي من كتاب ليز بوربو «الجروح الخمسة التي تمنعك من أن تكون نفسك»، للمساعدة الذاتية، وليست تشخيصاً نفسياً.</p></div></div></section>
<section class="fx-sec"><div class="w fx-row">
<div class="fx-box tint"><h3>ماذا يتضمّن البرنامج؟</h3><p class="s">مسار تعليمي منظّم مع مرافقة فردية</p><div class="fx-learn"><ul><li>حصة فردية معي لفهم احتياجاتك قبل البدء</li><li>الكتيب الشامل لجروح الطفولة الخمسة</li><li>كتيب عملي حول الموضوع الأقرب إلى احتياجاتك</li><li>مسار تعليمي بالفيديو مع تمارين من العلاج المعرفي السلوكي</li><li>حصة فردية ختامية بعد إتمام البرنامج</li></ul><img src="assets/walid-portrait.jpg" alt="تابتي وليد، أخصائي نفسي عيادي" width="119" height="280" loading="lazy" style="object-fit:cover;object-position:50% 15%;border-radius:18px"></div><div style="text-align:center;margin-top:12px"><a class="fx-btn p" href="#fx-journey">تفاصيل أكثر ←</a></div></div>
<div class="fx-box fx-cycle"><h3>دائرة المعاناة</h3><p class="s">كيف تتكرّر الأنماط في حياتنا؟</p><img src="assets/fx/cycle.webp" alt="حلقة: التجربة المبكرة، ثم القناعة الخفية، ثم القناع الدفاعي، ثم السلوك المتكرر، ثم النتيجة" width="304" height="228" loading="lazy"><p class="s" style="margin-top:10px">فهم الحلقة هو أول خطوة لتغييرها.</p></div>
<div class="fx-box"><h3>الأقنعة الدفاعية</h3><p class="s">قد نرتدي أقنعة لحماية أنفسنا من الألم.. لكن بأيّ ثمن؟</p><div class="fx-masks">${FXM.map(([i,t,s,c])=>`<div class="fx-mask" style="--c:${c}"><img src="assets/fx/${i}.webp" alt="" width="99" height="60" loading="lazy"><b>${t}</b><small>${s}</small></div>`).join('')}<div class="fx-mask" style="--c:var(--purple)"><img src="assets/fx/m4.webp" alt="" width="99" height="60" loading="lazy"><b>القناع ليس هويّتك</b><small>للتأمل لا للتصنيف</small></div></div><div style="text-align:center;margin-top:12px"><a class="fx-btn" href="#t-childhood-wounds">اكتشف المزيد ‹</a></div></div>
</div></section>
<section class="fx-sec" id="fx-journey"><div class="w"><h2 class="fx-h">كيف تسير رحلتك في البرنامج؟</h2><p class="fx-sub">خطوات واضحة، بإيقاعك، ودون أي ضغط على الإفصاح.</p>
<ol class="fx-steps">${FXS.map(([t,d,c])=>`<li style="--c:${c}"><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
<div class="fx-info"><div><small>سعر البرنامج</small><b>${PG.price?fmt(PG.price):TBD}</b></div><div><small>موعد الانطلاق</small><b>${esc(PG.startDate||TBD)}</b></div><div><small>الحصتان الفرديتان: المدة والطريقة</small><b>${esc(PG.sessions||TBD)}</b></div></div>
<p class="fx-disc">البرنامج تثقيفي وتدريبي يعتمد على العلاج المعرفي السلوكي، وليس تشخيصاً ولا علاجاً نفسياً فردياً ولا بديلاً عنه. لا نعد بنتائج مضمونة؛ التغيير مسار يحتاج وقتاً وتدريباً، وأحياناً مرافقة متخصصة.</p></div></section>
<section class="fx-sec" id="fx-faq"><div class="w"><h2 class="fx-h">الأسئلة الشائعة</h2><div class="fx-faq">${FXQ.map(([q,a],i)=>`<details ${i?'':'open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="fx-sec" id="fx-reg"><div class="w"><div class="fx-band">
<form class="fx-form" id="fxForm" novalidate><h3>سجّل الآن في البرنامج</h3>
<input type="text" id="fxN" autocomplete="given-name" placeholder="الاسم" aria-label="الاسم">
<input type="text" id="fxL" autocomplete="family-name" placeholder="اللقب" aria-label="اللقب">
<input type="email" id="fxE" dir="ltr" autocomplete="email" placeholder="البريد الإلكتروني" aria-label="البريد الإلكتروني">
<input type="text" id="fxC" list="fxCL" autocomplete="off" placeholder="البلد (ابحث واختر من القائمة)" aria-label="البلد" required><datalist id="fxCL">${FXC.map(c=>`<option value="${c}">`).join('')}</datalist>
<label class="ck"><input type="checkbox" id="fxOk"> أوافق على استخدام بياناتي لمعالجة طلب التسجيل فقط.</label>
<div class="fx-err" id="fxErr" role="alert"></div>
<a class="fx-cta" id="fxSend" href="https://wa.me/" target="_blank" rel="noopener"><span class="s">${glyph('whatsapp')}</span>إرسال طلب التسجيل</a>
<p class="fine" style="margin:0;text-align:center">يفتح الزر WhatsApp برسالة جاهزة، وتصلك فيها تفاصيل السعر والدفع. لا نحفظ أي معلومة تكتبها هنا.</p></form>
<div class="fx-quote"><blockquote>«افهم أنماطك..<br>وابدأ بناء طرق أكثر صحة»<cite>— TABTI WALID —</cite></blockquote><img src="assets/fx/boy.webp" alt="" width="242" height="242" loading="lazy"></div>
</div></div></section>
</div>`;
function bindFx(){
  const cards=[...document.querySelectorAll('.fx-wc')];if(!cards.length)return;
  let cur=0;
  const sel=i=>{cur=(i+cards.length)%cards.length;cards.forEach((c,j)=>c.setAttribute('aria-pressed',j===cur));const d=$('fxDetail');d.innerHTML=fxDetail(FXW[cur]);d.style.setProperty('--c',FXW[cur].c)};
  cards.forEach((c,i)=>c.onclick=()=>sel(i));
  document.querySelectorAll('.fx-arr').forEach(b=>b.onclick=()=>sel(cur+Number(b.dataset.d)));
  const vals=()=>[$('fxN').value.trim(),$('fxL').value.trim(),$('fxC').value.trim(),$('fxE').value.trim()];
  const upd=()=>{const [n,l,c,m]=vals();$('fxErr').textContent='';$('fxSend').href=wa(`مرحباً، أرغب في التسجيل في برنامج «جروح الطفولة».\n\nالاسم: ${n}\nاللقب: ${l}\nالبلد: ${c}\nالبريد: ${m}\n\nأرجو تزويدي بتفاصيل السعر والدفع وموعد الانطلاق.`)};
  ['fxN','fxL','fxC','fxE','fxOk'].forEach(k=>$(k).addEventListener('input',upd));upd();
  $('fxForm').onsubmit=e=>e.preventDefault();
  $('fxSend').addEventListener('click',e=>{const [n,l,c,m]=vals();
    const miss=[!n&&'الاسم',!l&&'اللقب',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)&&'بريد إلكتروني صحيح',!FXC.includes(c)&&'البلد من القائمة'].filter(Boolean);
    if(miss.length){e.preventDefault();$('fxErr').textContent='أكمل: '+miss.join('، ');return}
    if(!$('fxOk').checked){e.preventDefault();$('fxErr').textContent='يرجى الموافقة على استخدام بياناتك لمعالجة الطلب.'}});
}
after.program = bindFx;
}
}
{ const T = window.TW; if (T && T.V.wounds) { const ow = T.V.wounds; T.V.wounds = () => ow() + `<section class="band"><div class="wrap"><a class="card hov" href="#program" style="display:flex;gap:16px;align-items:center;text-decoration:none;color:inherit;border-inline-start:6px solid var(--purple)"><img src="assets/fx/hero.webp" alt="" width="150" height="98" loading="lazy" style="border-radius:14px;flex:none"><div><span class="tag">برنامج تعليمي مرافَق</span><h3 style="margin:6px 0 4px">برنامج «جروح الطفولة» مع حصة فردية</h3><p class="small muted" style="margin:0">الكتيّب الشامل، وحصتان فرديتان، ومسار خطوة بخطوة. التفاصيل والتسجيل عبر واتساب.</p></div></a></div></section>`; } }
/* «مسرح الجروح»: wordless animated scenes (scenes.js) at the top of the wounds page and on the home page */
{ const T = window.TW; if (T) {
  const G = [['s1', 'ذكريات تبقى'], ['s2', 'وحيد وسط الجمع: في البيت والشارع والمدرسة'], ['s3', 'وحيد بينما يلعب الآخرون'], ['s4', '19 من 20… وأين النقطة الأخرى؟']];
  const gallery = '<section class="band" style="padding:10px 0 20px"><div class="wrap"><h2 style="text-align:center;margin:0 0 12px">مشاهد من الطفولة</h2><div class="kbg">' + G.map((g, i) => `<figure class="kb" style="--d:${i * 1.3}s"><img src="assets/scenes/${g[0]}.webp" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('') + '</div></div></section>' +
    '<style>.kbg{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}.kb{margin:0;border-radius:20px;overflow:hidden;position:relative;box-shadow:0 10px 26px rgba(27,94,145,.14)}.kb img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;animation:kbz 14s ease-in-out infinite alternate;animation-delay:var(--d)}.kb figcaption{position:absolute;inset:auto 0 0 0;padding:22px 12px 10px;color:#fff;font-weight:700;font-size:.92em;background:linear-gradient(transparent,rgba(23,30,60,.75))}@keyframes kbz{from{transform:scale(1)}to{transform:scale(1.12) translate(-2%,1%)}}.wfig{width:min(100%,560px)!important}@media(prefers-reduced-motion:reduce){.kb img{animation:none}}</style>';
  const box = '<section class="band" style="padding:22px 0 6px"><div class="wrap"><div id="wound-theatre"></div></div></section>';
  const mount = () => setTimeout(() => window.WoundTheatre && window.WoundTheatre.mount(), 30);
  if (T.V.wounds) { const ow = T.V.wounds; T.V.wounds = () => { const h = ow(), i = h.indexOf('</section>'); return i < 0 ? box + gallery + h : h.slice(0, i + 10) + box + gallery + h.slice(i + 10); }; const oa = T.after.wounds; T.after.wounds = (...a) => { if (oa) oa(...a); mount(); }; }
  if (T.V.home) { const oh = T.V.home; T.V.home = () => { const h = oh(), i = h.indexOf('</section>'); return i < 0 ? h + box : h.slice(0, i + 10) + box + h.slice(i + 10); }; const ob = T.after.home; T.after.home = (...a) => { if (ob) ob(...a); mount(); }; }
} }
