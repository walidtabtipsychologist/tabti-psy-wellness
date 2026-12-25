/* Tabti Wellness — «ركن جزائري / Tiɣmert tadzayrit»: local, culturally and religiously respectful recommendations,
   shown when the visitor chooses Algerian Darija (dz) or Kabyle (kab). Route #dz-corner (all languages; Darija by default),
   a strip on the home page and one tip per topic hub. Content written for Algeria: family, faith, Ramadan, BAC/BEM,
   stigma, ruqya and charlatans, religious OCD, pregabalin («الصاروخ»), the diaspora. No phone numbers, no invented data. */
{
const T = window.TW;
if (T) {
const { $$, esc, V, after } = T;
const lang = () => (window.TWI18N && window.TWI18N.lang) || 'ar';
const isKab = () => lang() === 'kab';
const show = () => ['dz', 'kab'].includes(lang());

/* ---------- content ---------- */
const C = {
  dz: {
    title: 'الركن الجزائري: نصايح على قدّنا',
    lead: 'نصايح نفسية مبنية على العلم، مكتوبة لينا حنا الجزايريين: العايلة، الدين، رمضان، الباك، والحشمة. بلا ما نحكمو على حتى واحد، وبلا ما نبدّلو قيمنا.',
    crumb: 'الركن الجزائري',
    more: 'كامل النصايح الجزايرية ←',
    sections: [
      { id: 'stigma', icon: 'shield', hue: 'purple', t: 'الصحة النفسية ماشي عيب', items: [
        ['«البسيكولوڨ غير للمهابل»', 'لا. نروحو للأخصائي النفساني كيما نروحو للطبيب كي يوجعنا ضرسنا: باش نفهمو ونتعلّمو أدوات. أغلب اللي يجيو ناس عاديين عايشين ضغط، قلق، ولا حزن.'],
        ['«الراجل ما يبكيش»', 'الدموع والمشاعر ماشي ضعف. كي نكتمو كلش، يخرج في الجسم: أرق، وجع الراس، عصبية. التعبير بالكلام قوّة.'],
        ['«هدرة الدار ما تخرجش»', 'الجلسة النفسية سرّية. واش تقولو يبقى بيناتنا، وهذا جزء من أخلاق المهنة. تقدر تحكي بلا ما تخاف على السترة تاع العايلة.'],
        ['«غير ادعي وخلاص»', 'الدعاء والإيمان يعطيو الطمأنينة لبزاف ناس، والعلاج النفسي ما يتعارضش معاهم. التداوي من الأسباب، والأسباب ما تنقّصش من الإيمان.']
      ] },
      { id: 'faith', icon: 'heart', hue: 'green', t: 'الإيمان والعلاج يكمّلو بعضاهم', quote: '«تداووا، فإنّ الله لم يضع داءً إلا وضع له دواءً» (رواه الترمذي وأبو داود)', items: [
        ['السكينة الروحية مورد', 'إذا الصلاة، الذكر، ولا الدعاء جزء من حياتك، تقدر تستعملهم كوقت تهدئة: تنفّس بالراحة، ركّز في المعنى، وخلّي القلب يرتاح. هذا ما يعوّضش العلاج كي تكون الحالة صعيبة، بصح يكمّلو.'],
        ['الحالة النفسية ماشي قلّة إيمان', 'الاكتئاب، القلق، ولا الوسواس يمسّو ناس مؤمنين بزاف. ما تزيدش على روحك الذنب: المرض النفسي ماشي عقوبة.'],
        ['العين والسحر والرقية', 'إذا راك تعتقد بلي عندك عين ولا سحر، هذا ما يمنعكش تشاور أخصائي نفساني. بزاف ناس يجمعو بين الرقية الشرعية المعتدلة والمتابعة النفسية. بصح رد بالك: أي واحد يطلب دراهم بزاف، يضرب، يعزلك على عايلتك، ولا يقولك حبس الدوا، هذا خطر عليك.'],
        ['الوسواس في الوضوء والصلاة', 'إذا الوضوء ولا الصلاة ولّاو يدّيو وقت طويل، تعاودهم بزاف، وتخاف ديما بلي ما قبلوش، قد يكون وسواس قهري (TOC) ماشي ضعف إيمان. العلماء ينصحو بالإعراض على الوسواس، والعلاج المعرفي السلوكي (ERP) فعّال، ونقدرو ننسّقوه مع إمام تثيق فيه.']
      ] },
      { id: 'ramadan', icon: 'sun', hue: 'orange', t: 'رمضان والصحة النفسية', items: [
        ['«الترمضينة» حقيقية', 'التعب، الجوع، نقص القهوة والدخان، وقلّة النوم يخلّيو الأعصاب قصار. ماشي عيب، بصح نقدرو نخففوها: تنفّس 4-6 قبل ما تردّ، وابعد من النقاش وقت الجوع الكبير.'],
        ['النوم', 'حاول تحافظ على وقت نوم ثابت قدر الإمكان، وريّح شوية في النهار إذا تقدر. النوم القليل يزيد القلق والحزن.'],
        ['الدواء', 'إذا راك تاخذ دواء نفسي، ما تحبسوش وما تبدّلش الوقت تاعو وحدك. شاور الطبيب تاعك قبل رمضان باش يقولك كيفاش تنظّمو.'],
        ['القهوة والدخان', 'نقّص منهم شوية بشوية قبل رمضان بأسبوع ولا جوج، باش ما تجيكش رقدة الراس والعصبية في الأيام الأولى.']
      ] },
      { id: 'family', icon: 'hands', hue: 'blue', t: 'العايلة: سند وحدود', items: [
        ['يد وحدة ما تصفّقش', 'العايلة الكبيرة والجيران والصحاب مصدر دعم كبير عندنا. قول لواحد تثيق فيه واش راك تعيش، ما تبقاش وحدك.'],
        ['كيفاش نهدر مع الوالدين', 'اختار وقت هادي، ابدا بالمشاعر ماشي بالاتهام: «راني نحسّ بثقل ونحتاج نهدر مع مختص». تقدر تطلب منّا ورقة توعية تعطيها لهم.'],
        ['الحدود ماشي قلّة احترام', 'تقدر تحترم الوالدين والكبار وفي نفس الوقت تقول «لا» بلطف كي يكون الطلب فوق طاقتك. البرّ والحدود الصحّية يمشيو مع بعض.'],
        ['الزواج والضغط الاجتماعي', '«وقتاش تزوّج؟»، «علاش ما جابتش؟»… هاد الأسئلة تجرح. تقدر تحضّر جملة قصيرة وهادية تردّ بيها، وتحمي روحك.']
      ] },
      { id: 'students', icon: 'book', hue: 'purple', t: 'الباك والبيام: الضغط والقراية', items: [
        ['قطرة قطرة يحمل الواد', 'قسّم المراجعة لحصص قصار (25 دقيقة خدمة و5 راحة). خطوة صغيرة كل يوم خير من سهرة طويلة قبل الامتحان.'],
        ['الخوف قبل الامتحان طبيعي', 'شوية قلق يعاون على التركيز. كي يكبر بزاف: تنفّس 4-6، وقول لروحك «حضّرت قد ما قدرت».'],
        ['النوم جزء من المراجعة', 'المخ يثبّت المعلومات وقت النوم. السهر حتى الفجر ينقّص التركيز نهار الامتحان.'],
        ['للوالدين', 'المقارنة مع أولاد الجيران تزيد الضغط. شجّعو المجهود ماشي غير النقطة.']
      ] },
      { id: 'addiction', icon: 'link', hue: 'orange', t: 'الصاروخ، الزطلة، والإدمان', items: [
        ['البريغابالين («الصاروخ») ماشي لعبة', 'الحبس المفاجئ تاعو قد يكون خطير. ما تحبسوش وحدك: لازم متابعة طبية ونفسية مع بعض.'],
        ['الإدمان مرض يتداوى', 'ماشي «قلّة رجلة» ولا «قلّة تربية». العايلة اللي تفهم وتدعم بلا لوم تعاون بزاف في التعافي.'],
        ['للعايلة', 'اللوم والفضيحة يبعّدو الشخص. الحوار الهادي، الحدود الواضحة، وطلب المساعدة من المختصين هما الطريق.']
      ] },
      { id: 'diaspora', icon: 'compass', hue: 'blue', t: 'للجزايريين في الغربة', items: [
        ['الغربة والوحدة', 'البعد على العايلة، اللغة، والخدمة يقدرو يجيبو حزن ولا قلق. ماشي غير أنت.'],
        ['جلسات أونلاين من وين ما كنت', 'الجلسات أونلاين بالعربية، وتقدر تكون بالفرونسي (والنجليزي ممكن)، مع إمكانية الخلاص من برّا الجزائر.']
      ] }
    ],
    topics: {
      depression: ['الاكتئاب ماشي قلّة إيمان ولا كسل', 'في ثقافتنا ساعات نقولو «غير خرج تنسى». الاكتئاب حالة حقيقية تمسّ النوم والطاقة والأفكار. الخطوات الصغار، الحركة، والعلاج يعاونو، والإيمان يقدر يكون سند معاهم.', 'faith'],
      anxiety: ['القلق والضغط اليومي عندنا', 'الطوابير، الخدمة، الباك، والأسئلة تاع العايلة… قلق كثير. جرّب «وقت القلق المأجَّل» وتنفّس 4-6، وإذا ولّى يحبسك على حياتك شاور مختص.', 'students'],
      panic: ['الخلعة ماشي «مسّ»', 'كي تجيك نوبة خلعة، القلب يضرب والنفس يقصر، وساعات الناس يفسّروها بالعين ولا المسّ. هي إنذار خوف من الجسم، تفوت وحدها، والعلاج المعرفي السلوكي فعّال بزاف.', 'faith'],
      'self-esteem': ['المقارنة مع «ولد الجيران»', 'كبرنا ونسمعو «شوف فلان كيفاش ناجح». المقارنة تنقّص الثقة. قارن روحك بروحك تاع البارح، ماشي بالناس.', 'family'],
      ocd: ['الوسواس في العبادات', 'وسواس الطهارة والصلاة شايع عندنا، وماشي ضعف إيمان. العلماء ينصحو بالإعراض عليه، والعلاج بالتعرّض ومنع الاستجابة (ERP) فعّال، ونقدرو ننسّقوه مع إمام تثيق فيه.', 'faith'],
      attachment: ['العايلة الكبيرة والعلاقات', 'في الدار الكبيرة الحب كاين بزاف، بصح الخصوصية ساعات قليلة. التعلّق الآمن يتبنى بالحوار، الاحترام، والحدود اللي تحفظ الودّ.', 'family'],
      addictions: ['الصاروخ والزطلة عند الشباب', 'البريغابالين والزطلة منتشرين عند الشباب. ما تحبسش الصاروخ وحدك فجأة، والعايلة تعاون بالدعم ماشي بالفضيحة.', 'addiction']
    }
  },
  kab: {
    title: 'Tiɣmert tadzayrit: iwellihen i nekkni',
    lead: 'Iwellihen isnasen i tezmert n wallaɣ, yettwarun i Yedzayriyen: tawacult, liman, Remḍan, BAC, d leḥya. War lmelama, war ma nbeddel azalen-nneɣ.',
    crumb: 'Tiɣmert tadzayrit',
    more: 'Akk iwellihen ←',
    sections: [
      { id: 'stigma', icon: 'shield', hue: 'purple', t: 'Tazmert n wallaɣ mačči d lɛib', items: [
        ['«Amussnaw n tasekla n wallaɣ i yimeslay kan»', 'Xaṭi. Nettruḥu ɣur-s am akken nettruḥu ɣer umejjay: akken ad nefhem u ad nelmed ifecka. Aṭas n wid i d-yettasen d imdanen am wiyaḍ, ttidiren aɣbel, aɛekkaz neɣ leḥzen.'],
        ['«Argaz ur yettru ara»', 'Imeṭṭawen d yiḥulfan mačči d aɛekkaz. Mi nḥebbes kullec, ad d-yeffeɣ deg tfekka: tiṭṭes ur d-tettas ara, aqerru, ẓẓɛaf. Awal d tazmert.'],
        ['«Awal n uxxam ur yeffeɣ ara»', 'Tiɣimit tasnafsit d tuffirt. Ayen ara d-tiniḍ ad yeqqim gar-aneɣ. Tzemreḍ ad tmeslayeḍ war tugdin ɣef ssetr n twacult.'],
        ['«Ddeɛu kan»', 'Ddeɛwa d liman ttaken talwit i waṭas, u asafar asnafsi ur ten-yettnaɣ ara. Asafar d sebba, u sebba ur tessenqas ara liman.']
      ] },
      { id: 'faith', icon: 'heart', hue: 'green', t: 'Liman d usafar mɛawanen', quote: '«تداووا، فإنّ الله لم يضع داءً إلا وضع له دواءً» (الترمذي، أبو داود)', items: [
        ['Talwit n ddin d tallalt', 'Ma yella taẓallit, ddikr neɣ ddeɛwa seg tudert-ik, tzemreḍ ad ten-tesqedceḍ d akud n ususem. Ur ttbeddilen ara asafar mi tewɛer tegnit, maca ttɛawanen-t.'],
        ['Aḍan n wallaɣ mačči d tuqqeɛ n liman', 'Aɣunzu, aɣbel neɣ lwesswas ttaɣen ula d imumnen. Ur ttarra ara ddnub ɣef yiman-ik.'],
        ['Tiṭ, ssḥer d rruqya', 'Ma tumneḍ belli tesɛiḍ tiṭ neɣ ssḥer, ur k-yettḥebbis ara ad tẓeṛeḍ amussnaw. Aṭas ttjemmiɛen rruqya tamɛeddalt d uḍfar asnafsi. Maca ḥader: win i k-yessutren idrimen s waṭas, i k-yewwten, i k-yeẓlen ɣef twacult-ik neɣ i k-yennan ḥbes ddwa, d lxaṭeṛ.'],
        ['Lwesswas deg luḍu d tẓallit', 'Ma yuɣal luḍu neɣ taẓallit yettaɣ akud aṭas, tettɛawadeḍ-ten, u tettagadeḍ ur ttwaqeblen ara, yezmer ad yili d lwesswas (TOC) mačči d tuqqeɛ n liman. Asafar TCC (ERP) yenfeɛ, u nezmer ad t-nefru d yimam tettamneḍ.']
      ] },
      { id: 'ramadan', icon: 'sun', hue: 'orange', t: 'Remḍan d tezmert n wallaɣ', items: [
        ['Ẓẓɛaf n Remḍan', 'Laẓ, aɛekkaz, aqahwa d ddexxan ur llin ara, d tiṭṭes tamecṭuḥt ttarran tasa d tawezlant. Tanfast 4-6 uqbel ad d-terreḍ, u ǧǧ amennuɣ i lewqat n laẓ.'],
        ['Ddwa', 'Ma tettaṭṭaḍ ddwa n wallaɣ, ur t-tḥebbis ara, ur tbeddel ara akud-is weḥd-k. Mmeslay d umejjay-ik uqbel Remḍan.']
      ] },
      { id: 'family', icon: 'hands', hue: 'blue', t: 'Tawacult, tiwizi d tilisa', items: [
        ['Tiwizi: tazmert n ugraw', 'Deg tudrin-nneɣ, tiwizi tesken-d belli yiwen ur yezmir weḥd-s. Ula deg tezmert n wallaɣ: ini i win tettamneḍ ayen tettidireḍ.'],
        ['Tilisa mačči d tuqqeɛ n leqdeṛ', 'Tzemreḍ ad tqadreḍ imawlan d yimeqqranen u ad tiniḍ «xaṭi» s leɛqel mi yekka usuter tazmert-ik.'],
        ['Yennayer: aseggas amaynut, abrid amaynut', 'Yennayer d akud yelhan i yiswan imeẓyanen n tezmert: yiwen umecwaṛ i yal aggur.']
      ] },
      { id: 'students', icon: 'book', hue: 'purple', t: 'BAC d BEM: aɛekkaz d tɣuri', items: [
        ['Kra kra', 'Bḍu almud ɣer tallit timeẓyanin (25 n tesdidin + 5 n usteɛfu). Amecwaṛ meẓẓiyen yal ass yif aseḥreṛ uqbel akayad.'],
        ['Tiṭṭes d aḥric n tɣuri', 'Allaɣ yettḥerriz tamusni deg yiḍes. Aseḥreṛ alamma d ṣṣbeḥ yessenqas tamuɣli ass n ukayad.']
      ] }
    ],
    topics: {
      depression: ['Aɣunzu mačči d tuqqeɛ n liman', 'Aɣunzu d tagnit tilawt. Imecwaṛen imeẓyanen, amussu d usafar ttɛawanen, u liman yezmer ad yili d tallalt yid-sen.', 'faith'],
      anxiety: ['Aɣbel n yal ass', 'Axeddim, BAC, isteqsiyen n twacult… Ɛreḍ «akud n weɣbel yettwasemmeḍen» d tenfast 4-6.', 'students'],
      panic: ['Tugdin n ṭṭerḥ mačči d «lmess»', 'D aḥader n tugdin n tfekka, ad tɛeddi weḥd-s, u TCC tenfeɛ aṭas.', 'faith'],
      'self-esteem': ['Ur sserwas ara iman-ik d wiyaḍ', 'Sserwes iman-ik d wid i telliḍ iḍelli, mačči d imdanen-nniḍen.', 'family'],
      ocd: ['Lwesswas deg leɛbada', 'Lwesswas n luḍu d tẓallit yettili, mačči d tuqqeɛ n liman. ERP yenfeɛ, u nezmer ad t-nefru d yimam tettamneḍ.', 'faith'],
      attachment: ['Axxam ameqqran d yassaɣen', 'Deg uxxam ameqqran tella tayri aṭas, maca tusligt tikwal d tamecṭuḥt. Uqqan aɣellsan yettwabna s umeslay, leqdeṛ d tilisa.', 'family'],
      addictions: ['Pregabaline («saroukh») d lḥecc', 'Ur tḥebbis ara pregabaline weḥd-k s tɣawla: ilaq uḍfar asujji d usnafsi. Tawacult tɛawen s tallalt, mačči s lfeḍḥa.', 'stigma']
    }
  }
};
const L = () => C[isKab() ? 'kab' : 'dz'];
const HEX = { blue: '#2B4C9B', green: '#5DA645', orange: '#EE9B3C', purple: '#8A4FA8' };
const DI = (n, h) => { try { return typeof ICON === 'function' ? ICON(n, h) : ''; } catch (e) { return ''; } };
const dirOf = () => isKab() ? 'ltr' : 'rtl';

/* ---------- page ---------- */
V['dz-corner'] = () => { const c = L();
  return `<div data-noi18n dir="${dirOf()}">` + T.head(esc(c.title), `<a href="#home">⌂</a> / ${esc(c.crumb)}`, esc(c.lead)) +
  `<section class="band"><div class="wrap" style="max-width:900px">
  <nav class="achips" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">${c.sections.map(s => `<a class="tag c c-${s.hue}" href="#" data-go="${s.id}">${esc(s.t)}</a>`).join('')}</nav>
  ${c.sections.map(s => `<div class="card" id="dz-${s.id}" style="margin-bottom:16px;border-top:5px solid ${HEX[s.hue]}"><div style="display:flex;gap:10px;align-items:center"><span class="wti">${DI(s.icon, s.hue)}</span><h2 style="margin:0">${esc(s.t)}</h2></div>
    ${s.quote ? `<p style="background:#F3EEE6;border-radius:12px;padding:10px 14px;font-weight:700;margin:12px 0 0" dir="rtl">${esc(s.quote)}</p>` : ''}
    <div class="grid two" style="margin-top:12px;gap:10px">${s.items.map(i => `<div style="background:#FBF8F3;border-radius:14px;padding:12px 14px"><b style="color:${HEX[s.hue]}">${esc(i[0])}</b><p style="margin:6px 0 0;line-height:1.85;font-size:15px">${esc(i[1])}</p></div>`).join('')}</div></div>`).join('')}
  <p class="small" style="background:#FEF4E8;border-radius:12px;padding:10px 14px">${isKab() ? 'Ma yella lexṣaṣ, nermes amussnaw n tasekla n wallaɣ yeqreben neɣ ddu ɣer tnezduɣt n yiqerrafen yeqreben.' : 'في حالة الطوارئ تواصل مع أقرب أخصائي نفساني ليك، ولا روح لأقرب مصلحة استعجالات.'}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn o" href="#services">${isKab() ? 'Ḥeǧǧez tiɣimit (s taɛrabt neɣ s tefransist)' : 'احجز جلسة'}</a><a class="btn ghost" href="#activities">${isKab() ? 'Irmuden imyigawen' : 'نشاطات تفاعلية'}</a></div>
  </div></section></div>`; };
after['dz-corner'] = () => { $$('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); const t = document.getElementById('dz-' + a.dataset.go); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const h = window.__dzgo; window.__dzgo = null; if (h) { const t = document.getElementById('dz-' + h); t && setTimeout(() => t.scrollIntoView({ block: 'start' }), 200); } };

/* ---------- strips on home + topic hubs (only in dz / kab) ---------- */
const strip = () => { const c = L();
  return `<section class="band" data-noi18n dir="${dirOf()}"><div class="wrap"><div class="card" style="background:linear-gradient(135deg,#F3EEE6,#EEF2FB);border:0">
  <h2 style="margin:0 0 6px">${esc(c.title)}</h2><p class="muted" style="margin:0 0 12px">${esc(c.lead)}</p>
  <div class="grid three" style="gap:10px">${c.sections.slice(0, 6).map(s => `<a class="card hov" href="#dz-corner" data-dz="${s.id}" style="border-top:4px solid ${HEX[s.hue]};text-decoration:none"><b>${esc(s.t)}</b><p class="small muted" style="margin:6px 0 0">${esc(s.items[0][0])}</p></a>`).join('')}</div>
  <p class="small" style="margin:10px 0 0"><a href="#dz-corner">${esc(c.more)}</a></p></div></div></section>`; };
const hm = V.home; if (hm) V.home = () => { const h = hm(); if (!show()) return h; const i = h.indexOf('</section>'); return i > -1 ? h.slice(0, i + 10) + strip() + h.slice(i + 10) : h + strip(); };
const END = '<p class="small muted" style="margin-top:20px">محتوى تثقيفي';
Object.keys(C.dz.topics).forEach(id => { const k = 't-' + id, o = V[k]; if (!o) return;
  V[k] = () => { const h = o(); if (!show()) return h; const c = L(), tp = c.topics[id]; if (!tp) return h;
    const box = `<div class="card" data-noi18n dir="${dirOf()}" style="margin-top:24px;border-inline-start:5px solid ${HEX.green};background:#F6FBF3"><span class="tag c c-green">${esc(c.crumb)}</span><h3 style="margin:8px 0 6px">${esc(tp[0])}</h3><p style="margin:0;line-height:1.9">${esc(tp[1])}</p><p class="small" style="margin:8px 0 0"><a href="#dz-corner" data-dz="${tp[2]}">${esc(c.more)}</a></p></div>`;
    return h.includes(END) ? h.replace(END, box + END) : h + `<section class="band"><div class="wrap">${box}</div></section>`; }; });
document.addEventListener('click', e => { const a = e.target.closest('[data-dz]'); if (!a) return; e.preventDefault(); window.__dzgo = a.dataset.dz;
  if (location.hash === '#dz-corner') { const t = document.getElementById('dz-' + a.dataset.dz); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); window.__dzgo = null; } else location.hash = '#dz-corner'; });
/* re-render the current page when the language changes, so these blocks follow the choice */
let first = true; document.addEventListener('tw:lang', () => { if (first) { first = false; return; } try { T.route(); } catch (e) { } });
}
}
