/* «خريطة جروح الطفولة التفاعلية» (#wounds-map): the infographics' content rebuilt as animated, interactive diagrams
   (roots, well, one wounds table, filtering lanes + UP, therapy paths, urge surfing, worksheets, regulation, goals, journey, safety) + the original infographics gallery. */
(function () {
const T = window.TW; if (!T) return;
const V = T.V, after = T.after, esc = T.esc;
const RM = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const snd = k => { try { T.sfx && T.sfx(k); } catch (e) { } };

/* animated duotone icon set: I(name, color[, size]) */
const IC = {
heart:['a-beat','<path class="qm" d="M24 41S7 31 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 13-17 23-17 23z"/><path class="qw" opacity=".55" d="M13 15a5 5 0 0 1 6-4l-1 3a2 2 0 0 0-2 2z"/>'],
broken:['a-wig','<path class="qm" d="M23 41S7 31 7 18a9 9 0 0 1 16-5l-3 7 5 4-3 7z"/><path class="qa" d="M26 41s15-10 15-23a9 9 0 0 0-15-6l-2 6 5 5-3 7z"/>'],
void:['a-spin','<circle cx="24" cy="24" r="15" fill="none" stroke="var(--c)" stroke-width="3" stroke-dasharray="5 5"/><circle class="qa" cx="17" cy="24" r="2.4"/><circle class="qa" cx="24" cy="24" r="2.4"/><circle class="qa" cx="31" cy="24" r="2.4"/>'],
sprout:['a-grow','<path class="qs" d="M24 42V22"/><path class="qm" d="M24 26c-9 0-14-6-14-13 8 0 14 5 14 13z"/><path class="qa" d="M24 22c0-8 6-13 14-13 0 7-5 13-14 13z"/><path class="qs" d="M14 42h20"/>'],
chart:['a-bob','<rect class="qa" x="8" y="12" width="7" height="28" rx="2"/><rect class="qm" x="20" y="20" width="7" height="20" rx="2"/><rect class="qm" x="32" y="28" width="7" height="12" rx="2" opacity=".7"/><path class="qs" d="M8 8l14 9 8-2 12 9"/>'],
shield:['a-shine','<path class="qm" d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z"/><path class="qw" d="M24 14l2.6 5.4 5.9.8-4.3 4.1 1 5.9L24 27.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/><rect class="qsh" x="-12" y="0" width="7" height="48" fill="#fff" opacity=".35"/>'],
trophy:['a-shine','<path class="qm" d="M14 6h20v10c0 7-4 12-10 12S14 23 14 16z"/><path class="qs" d="M14 10H8c0 6 3 9 7 9M34 10h6c0 6-3 9-7 9"/><path class="qa" d="M21 28h6v6h-6zM15 36h18v6H15z"/><rect class="qsh" x="-12" y="0" width="7" height="48" fill="#fff" opacity=".4"/>'],
people:['a-bob','<circle class="qa" cx="33" cy="15" r="6"/><path class="qa" d="M22 40c0-7 5-12 11-12s11 5 11 12z"/><circle class="qm" cx="17" cy="17" r="7"/><path class="qm" d="M4 42c0-8 6-14 13-14s13 6 13 14z"/>'],
brain:['a-beat','<path class="qa" d="M24 9c-3-3-9-2-10 3-5 0-7 5-5 8-3 2-3 7 1 9-1 4 3 7 7 6 1 3 5 4 7 2z"/><path class="qm" d="M24 9c3-3 9-2 10 3 5 0 7 5 5 8 3 2 3 7-1 9 1 4-3 7-7 6-1 3-5 4-7 2z"/><path class="qs qsw" d="M24 10v26M15 18c3 0 4 2 4 4M33 18c-3 0-4 2-4 4M14 27c3-1 5 1 5 3M34 27c-3-1-5 1-5 3"/><circle class="qsp" cx="8" cy="9" r="1.8"/><circle class="qsp" cx="41" cy="8" r="1.4" style="animation-delay:1s"/>'],
gear:['a-spin','<path class="qm" d="M21 4h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z"/><circle class="qw" cx="24" cy="24" r="7"/><circle class="qa" cx="24" cy="24" r="3"/>'],
head:['a-none','<path class="qm" d="M30 44v-6c6-1 9-5 9-9l3-1-3-6c0-9-7-17-17-17S6 12 6 21c0 6 3 10 7 13v10z"/><g class="a-beat"><ellipse class="qa" cx="22" cy="19" rx="10" ry="7.5"/><path class="qs qsw" d="M22 12v14M15 17c2 0 3 2 3 3M29 17c-2 0-3 2-3 3"/></g><circle class="qsp" cx="41" cy="8" r="1.8"/><circle class="qsp" cx="45" cy="3" r="1.2" style="animation-delay:.6s"/>'],
run:['a-run','<circle class="qm" cx="30" cy="8" r="4.5"/><path class="qs" style="stroke-width:5" d="M27 15l-6 10 7 5-3 11"/><path class="qs qarm" style="stroke-width:4.5" d="M27 15l7 6 6-2"/><path class="qs qarm2" style="stroke-width:4.5;stroke:var(--a)" d="M26 16l-8 1-4 5"/><path class="qs qarm" style="stroke-width:5;stroke:var(--a)" d="M21 25l-7 4-5-1"/><path class="qs qwind" style="stroke:#AAB4CC;stroke-width:2" d="M4 18h6M2 24h6M5 30h5"/>'],
eye:['a-blink','<path class="qw" stroke="var(--c)" stroke-width="2.5" d="M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z"/><g class="a-look"><circle class="qm" cx="24" cy="24" r="7.5"/><circle fill="#14213D" cx="24" cy="24" r="3.4"/><circle class="qw" cx="26" cy="21.5" r="1.6"/></g>'],
lungs:['a-breathe','<path class="qs" d="M24 6v16M24 20l-5 5M24 20l5 5"/><path class="qm" d="M19 15c-6 0-12 10-12 20 0 4 3 6 7 5l5-2c2-1 2-3 2-5V18c0-2-1-3-2-3z"/><path class="qa" d="M29 15c6 0 12 10 12 20 0 4-3 6-7 5l-5-2c-2-1-2-3-2-5V18c0-2 1-3 2-3z"/>'],
muscle:['a-flex','<path class="qm" d="M8 38c0-9 3-16 9-19l3-9c1-3 6-3 7 0l-1 9c7-2 14 3 14 11 0 7-5 11-13 11H11c-2 0-3-1-3-3z"/><path class="qw" opacity=".45" d="M27 25c3-2 7-1 8 2"/>'],
lotus:['a-float','<path class="qa" d="M24 38c-9 0-16-4-19-10 6-1 13 1 19 10zM24 38c9 0 16-4 19-10-6-1-13 1-19 10z"/><path class="qm" d="M24 38c-6-5-8-12-6-20 4 3 6 10 6 20zM24 38c6-5 8-12 6-20-4 3-6 10-6 20z"/><path class="qm" d="M24 38c-4-6-4-17 0-26 4 9 4 20 0 26z"/><ellipse class="qa" cx="24" cy="42" rx="14" ry="2" opacity=".4"/>'],
hands:['a-none','<g class="a-beat"><path class="qa" d="M24 27s-8-5-8-11a4.5 4.5 0 0 1 8-2.5 4.5 4.5 0 0 1 8 2.5c0 6-8 11-8 11z"/></g><path class="qm" d="M3 28c3-1 6 0 8 2l7 7h6v5H15L5 34zM45 28c-3-1-6 0-8 2l-7 7h-6v5h9l10-8z"/>'],
target:['a-none','<circle class="qm" cx="22" cy="26" r="17"/><circle class="qw" cx="22" cy="26" r="12"/><circle class="qm" cx="22" cy="26" r="7"/><circle class="qw" cx="22" cy="26" r="2.6"/><g class="a-dart"><path class="qs" style="stroke:var(--a);stroke-width:3" d="M23 25L42 6"/><path class="qa" d="M38 4l6 0-1 6z"/></g>'],
compass:['a-none','<circle class="qm" cx="24" cy="24" r="19"/><circle class="qw" cx="24" cy="24" r="14.5"/><g class="a-needle"><path fill="#E0483C" d="M24 11l4 13h-8z"/><path class="qm" d="M24 37l-4-13h8z"/></g><circle class="qa" cx="24" cy="24" r="2.4"/>'],
puzzle:['a-none','<path class="qm a-pl" d="M6 10h12a4 4 0 1 1 6 0v10a4 4 0 1 0 0 6v12H6z"/><path class="qa a-pr" d="M26 10h16v28H26V28a4 4 0 1 1 0-6z"/>'],
bulb:['a-none','<g class="a-ray"><path class="qs" style="stroke:var(--a)" d="M24 2v4M8 9l3 3M40 9l-3 3M3 22h4M41 22h4"/></g><path class="qa a-glow" d="M24 8a13 13 0 0 0-8 23c2 2 3 4 3 6h10c0-2 1-4 3-6a13 13 0 0 0-8-23z"/><path class="qm" d="M19 39h10v3a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z"/><path class="qs" style="stroke:#fff;stroke-width:2" d="M21 30l3-6 3 6"/>'],
check:['a-pop','<circle class="qm" cx="24" cy="24" r="18"/><path class="qs qdraw" style="stroke:#fff;stroke-width:4.5" pathLength="1" d="M15 25l6 6 12-13"/>'],
bolt:['a-flash','<path class="qa" d="M27 3L9 27h12l-3 18 21-26H26z"/><path class="qw" opacity=".5" d="M25 8l-9 13h5z"/>'],
cloud:['a-float','<path class="qm" d="M14 34a8 8 0 0 1-1-16 11 11 0 0 1 21-3 8 8 0 0 1 3 16z"/><circle class="qw" cx="18" cy="24" r="2"/><circle class="qw" cx="24" cy="24" r="2"/><circle class="qw" cx="30" cy="24" r="2"/><circle class="qm" cx="12" cy="40" r="2.6"/><circle class="qm" cx="7" cy="45" r="1.6"/>'],
calendar:['a-pop','<rect class="qm" x="6" y="9" width="36" height="33" rx="5"/><rect class="qw" x="10" y="17" width="28" height="21" rx="2"/><path class="qs" style="stroke:var(--a);stroke-width:3.5" d="M15 5v8M33 5v8"/><g class="qa"><rect x="13" y="20" width="5" height="4" rx="1"/><rect x="21.5" y="20" width="5" height="4" rx="1"/><rect x="30" y="20" width="5" height="4" rx="1"/><rect x="13" y="28" width="5" height="4" rx="1"/><rect x="21.5" y="28" width="5" height="4" rx="1" class="a-blinkc"/></g>'],
trash:['a-none','<g class="a-lid"><path class="qm" d="M8 12h32v4H8zM19 7h10v5H19z"/></g><path class="qm" d="M11 18h26l-2 24a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z"/><path class="qs" style="stroke:#fff;stroke-width:2.2" d="M19 23v16M24 23v16M29 23v16"/>'],
alert:['a-pulse','<path class="qm" d="M24 4L45 41H3z" stroke-linejoin="round"/><path class="qs" style="stroke:#fff;stroke-width:4" d="M24 17v11"/><circle class="qw" cx="24" cy="34" r="2.4"/>'],
search:['a-scan','<circle class="qw" cx="20" cy="20" r="12" stroke="var(--c)" stroke-width="4"/><path class="qs" style="stroke-width:6" d="M29 29l11 11"/><path class="qa" opacity=".6" d="M14 16a7 7 0 0 1 6-4v3a4 4 0 0 0-3 2z"/>'],
scale:['a-none','<path class="qs" d="M24 6v34M14 42h20"/><g class="a-tilt"><path class="qs" d="M8 12h32"/><path class="qm" d="M3 24l5-12 5 12a5 5 0 0 1-10 0z"/><path class="qa" d="M35 24l5-12 5 12a5 5 0 0 1-10 0z"/></g><circle class="qm" cx="24" cy="6" r="3"/>'],
star:['a-twirl','<path class="qa" d="M24 3l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 18l14-2z"/><path class="qw" opacity=".5" d="M24 10l3 7-3 2z"/>'],
mask:['a-sway','<path class="qm" d="M6 10c12-6 24-6 36 0 0 18-8 30-18 30S6 28 6 10z"/><path class="qw" d="M12 18c3-2 7-2 9 1-3 3-7 3-9-1zM27 19c2-3 6-3 9-1-2 4-6 4-9 1z"/><path class="qs" style="stroke:#fff;stroke-width:2.6" d="M17 30c4 3 10 3 14 0"/>'],
arrowdown:['a-drop','<path class="qm" d="M18 6h12v20h9L24 43 9 26h9z"/>'],
flask:['a-none','<path class="qs" d="M18 5h12M20 5v13L8 38a4 4 0 0 0 4 6h24a4 4 0 0 0 4-6L28 18V5"/><path class="qm" d="M13 32h22l4 6a3 3 0 0 1-3 4H12a3 3 0 0 1-3-4z"/><circle class="qw a-bub" cx="20" cy="36" r="2"/><circle class="qw a-bub" cx="27" cy="38" r="1.6" style="animation-delay:.7s"/><circle class="qa a-bub" cx="24" cy="34" r="1.4" style="animation-delay:1.3s"/>'],
voice:['a-none','<path class="qm" d="M6 8h36a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H20l-9 8v-8H6a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z"/><g class="a-wave"><path class="qs" style="stroke:#fff;stroke-width:3" d="M12 21h3M18 16v10M24 13v16M30 17v8M36 20v2"/></g>'],
phone:['a-ring','<path class="qm" d="M14 4l6 9-4 4c2 6 7 11 13 13l4-4 9 6-3 8c-17 0-33-16-33-33z"/><path class="qs a-ray" style="stroke:var(--a);stroke-width:2.5" d="M30 6a12 12 0 0 1 12 12M30 12a6 6 0 0 1 6 6"/>'],
sun:['a-none','<g class="a-rise"><circle class="qa" cx="24" cy="22" r="8"/><path class="qs a-ray" style="stroke:var(--a)" d="M24 6v4M12 12l3 3M36 12l-3 3M8 22h4M36 22h4"/></g><path class="qm" d="M2 42c8-10 14-12 20-6 6-9 14-10 24 6z"/>'],
clip:['a-none','<rect class="qm" x="9" y="7" width="30" height="38" rx="4"/><rect class="qw" x="13" y="13" width="22" height="28" rx="2"/><rect class="qa" x="17" y="4" width="14" height="7" rx="3"/><path class="qs qdraw" pathLength="1" style="stroke:var(--a)" d="M17 21l2 2 4-4M17 30l2 2 4-4"/><path class="qs" style="stroke-width:2" d="M26 21h6M26 30h6"/>'],
kid:['a-bob','<circle class="qa" cx="24" cy="14" r="9"/><path class="qm" d="M10 44c0-10 6-17 14-17s14 7 14 17z"/><path class="qs" style="stroke-width:2;stroke:#5a3a10" d="M20 16c2 2 6 2 8 0"/><circle fill="#5a3a10" cx="20.5" cy="12" r="1.2"/><circle fill="#5a3a10" cx="27.5" cy="12" r="1.2"/>'],
link:['a-none','<g class="a-swl"><rect x="5" y="16" width="22" height="16" rx="8" fill="none" stroke="var(--c)" stroke-width="5"/></g><g class="a-swr"><rect x="21" y="16" width="22" height="16" rx="8" fill="none" stroke="var(--a)" stroke-width="5"/></g>'],
sofa:['a-bob','<rect class="qa" x="9" y="12" width="30" height="16" rx="5"/><path class="qm" d="M4 22a4 4 0 0 1 8 0v6h24v-6a4 4 0 0 1 8 0v14H4z"/><path class="qs" d="M8 36v5M40 36v5"/>'],
cycle:['a-spin','<path class="qs" style="stroke-width:4" d="M38 18A15 15 0 0 0 10 16M10 30a15 15 0 0 0 28 2"/><path class="qm" d="M6 8v10h10zM42 40V30H32z"/>']
};
const I = (n, c, sz) => { const d = IC[n] || IC.star; return `<span class="qx${sz ? ' qx-' + sz : ''}" style="--c:${c || '#2B4C9B'}" aria-hidden="true"><svg viewBox="0 0 48 48" class="${d[0]}">${d[1]}</svg></span>`; };
const W = [ // order as in the infographic (right to left)
  { k: 'rej', n: 'جرح الرفض', e: 'Rejection', c: '#8A4FA8', t: '#F3EAF8', m: 'الهارب', me: 'Fugitive' },
  { k: 'aba', n: 'جرح الهجر', e: 'Abandonment', c: '#4F9A3A', t: '#EAF5E4', m: 'المتعلّق', me: 'Dependent' },
  { k: 'hum', n: 'جرح الإهانة', e: 'Humiliation', c: '#DD8A2E', t: '#FCEFDF', m: 'المضحّي', me: 'Masochist' },
  { k: 'inj', n: 'جرح الظلم', e: 'Injustice', c: '#2E8C8A', t: '#E2F3F2', m: 'الصارم', me: 'Rigid' },
  { k: 'bet', n: 'جرح الخيانة', e: 'Betrayal', c: '#2B4C9B', t: '#E7EDF8', m: 'المسيطر', me: 'Controller' }];
/* the big matrix: 10 axes x 5 wounds (merged from the matrix, hidden-belief and masterclass infographics; each fact once) */
const AX = [
  ['الجذر', 'الحاجة الأساسية غير الملبّاة', 'void', '#7C8AA5', ['الحق في الوجود والقبول غير المشروط.', 'الحضور العاطفي والأمان والسند.', 'الكرامة والاحترام وحرية التعبير.', 'الدفء والتقدير للذات، لا للأداء.', 'الثقة والوفاء بالوعود.']],
  ['الجذر', 'القناعة الخفية', 'brain', '#C2558A', ['«أنا غير كافٍ، ولا أستحق الحب.»', '«سأُترك وحدي، ولا يمكنني الاعتماد على الآخرين.»', '«أنا معيب، ويجب أن أخفي عيوبي.»', '«العالم غير عادل، ولا أستطيع الإنصاف.»', '«لا يمكن الوثوق بأحد، وسأُخدع مجدداً.»']],
  ['الجذر', 'المعتقدات الأساسية (الجوهرية)', 'gear', '#3C6FE0', ['أنا غير محبوب، ولا أستحق الحب.', 'أنا غير مهم، وسأفقد من أحب.', 'أنا سيئ، ويجب أن أكون مثالياً.', 'أنا ضحية، ولا مفرّ.', 'لا أستطيع الوثوق بأحد.']],
  ['الجذر', 'المعتقدات الوسيطة (القواعد)', 'cycle', '#6D4BC4', ['«يجب أن أكون محبوباً.»', '«يجب أن أحصل على الاهتمام.»', 'التقليل من الذات.', 'القسوة على الذات.', '«إذا لم أسيطر، سأُخان.»']],
  ['الفكرة', 'الأفكار التلقائية', 'cloud', '#5B8DEF', ['«سيرفضونني.»', '«سوف يتركونني.»', '«سوف يُذلّونني.»', '«سوف يظلمونني.»', 'التوقّع المستمر للغدر.']],
  ['الفكرة', 'التشوّهات المعرفية', 'head', '#2B4C9B', ['<b>توقّع الرفض:</b> الكل يرفضني، وأنا أقل من الآخرين.', '<b>الخوف من التخلّي:</b> إذا ابتعد أحد، فهذا لأنني غير كافٍ.', '<b>التحقير من الذات:</b> أي خطأ دليل على فشلي الكامل.', '<b>المثالية المفرطة:</b> يجب أن يكون كل شيء عادلاً.', '<b>فقدان الثقة:</b> سيخونني الجميع.']],
  ['القناع', 'القناع', 'mask', '#8A4FA8', W.map(w => `<b>${w.m}</b> <small dir="ltr">(${w.me})</small>`)],
  ['القناع', 'المخطط الدفاعي', 'shield', '#2E5BD0', ['إرضاء الآخرين وتجنّب الرفض.', 'الاستقلال المفرط والانسحاب العاطفي.', 'الكمال المفرط والنقد الذاتي.', 'المبالغة في مراقبة الآخرين.', 'الحذر الزائد والتحكّم.']],
  ['الجسد', 'الأحاسيس الجسدية', 'heart', '#E0483C', ['التوتر والانكماش.', 'التوتر والقلق.', 'الغضب والقلق.', 'التوتر الجسدي الدائم.', 'تسارع القلب.']],
  ['السلوك', 'السلوكيات الناتجة', 'run', '#3C6FE0', ['الانسحاب والعزلة وكثرة الانتقاد.', 'التمسّك الزائد والركض خلف الآخرين.', 'الانضباط الزائد والإخفاء المستمر.', 'الغضب والتمرّد والنقد الذاتي.', 'الانسحاب والحذر في القرب.']],
  ['السلوك', 'كيف يظهر في الحياة اليومية؟', 'eye', '#2E8C8A', ['السعي لإرضاء الآخرين · الخوف من الرفض · صعوبة قبول الذات', 'الخوف من الوحدة · القلق المفرط على الفقد', 'الكمال المفرط · الخجل والانسحاب · النقد الذاتي القاسي', 'الاستياء الدائم · صعوبة التسامح · مواجهة السلطة', 'صعوبة بناء الثقة · الخوف من القرب']],
  ['التعافي', 'طريق التعافي', 'sprout', '#4F9A3A', ['تعزيز حب الذات · التعبير عن الاحتياجات · علاقات صحية', 'تنمية الاستقلالية · التركيز على الحاضر · الثقة بالنفس', 'قبول الذات · التعبير عن المشاعر · الاحتفاء بالإنجازات', 'إدراك العدالة الداخلية · العطاء · تحرير الغضب بوعي', 'الثقة التدريجية · تقدير النوايا الطيبة · علاقات آمنة']]];
const WELL = [['السطح', 'العقل الواعي · Conscious Mind', 'منطقي وتحليلي وبطيء ومقصود. ذاكرته العاملة محدودة: يمسك بضع معلومات فقط في اللحظة. هنا نلاحظ الموقف والأفكار التلقائية.', '#9FD3F2'],
  ['المنطقة الوسطى', 'ما قبل الشعور · Preconscious', 'أفكار وذكريات قريبة يمكن استدعاؤها، ومنها القواعد والمعتقدات الوسيطة («يجب…»، «إذا… فإن…»).', '#4E9CCB'],
  ['القاع المظلم', 'اللاشعور · Unconscious', 'سريع وتلقائي، ويتعلّم بالتكرار: ما يتكرّر يُحَسّ كأنه «حقيقة». يحفظ في الذاكرة طويلة المدى جروح الطفولة والمعتقدات الأساسية.', '#1F3F6E']];
const MIND = [['العقل الواعي (السطح)', '#3C9AD8', ['منطقي وتحليلي', 'بطيء ومقصود', 'ذاكرة عاملة محدودة', 'يقرّر ويخطّط']], ['اللاواعي (الوسط والقاع)', '#1F3F6E', ['سريع وتلقائي', 'التكرار = «حقيقة»', 'ذاكرة طويلة المدى', 'يخزّن الجروح والمعتقدات']]];
const AUTO = ['«سيرفضونني»', '«لست كافياً»', '«سيتركونني»'];
const FFF = [['bolt', 'الكرّ', 'Fight', 'الغضب والهجوم والدفاع.', '#E0483C'], ['run', 'الفرّ', 'Flight', 'الهروب والتجنّب والانسحاب.', '#DD8A2E'], ['void', 'التجمّد', 'Freeze', 'الشلل والفراغ وانقطاع الكلام.', '#7C8AA5']];
const GAS = [['الإنذار', 'Alarm', 'إفراز الأدرينالين والكورتيزول، تسارع القلب والتنفّس.', '#E5A11B'], ['المقاومة', 'Resistance', 'الجسد يتكيّف ويبقى في حالة تأهّب مستمرّ.', '#DD8A2E'], ['الإنهاك', 'Exhaustion', 'استنزاف الطاقة: تعب، أرق، ضعف المناعة، احتراق.', '#B3261E']];
const TRAUMA = [['PTSD', 'اضطراب ما بعد الصدمة', 'بعد حدث صادم واحد أو محدود وشديد (حادث، اعتداء، كارثة).', ['إعادة المعايشة (ذكريات اقتحامية، كوابيس).', 'تجنّب ما يذكّر بالحدث.', 'إحساس مستمرّ بالتهديد وفرط اليقظة.'], '#2B4C9B'],
  ['C-PTSD', 'اضطراب ما بعد الصدمة المعقّد', 'بعد صدمات متكرّرة وممتدّة يصعب الهروب منها، مثل الإساءة أو الإهمال في الطفولة.', ['أعراض PTSD الثلاثة.', '+ صعوبة شديدة في تنظيم الانفعالات.', '+ صورة ذات سلبية (خزي، شعور بعدم القيمة).', '+ صعوبات مستمرّة في العلاقات والقرب.'], '#8A4FA8']];
const LOOP = [['cloud', 'تصديق الفكرة كأنها حقيقة'], ['bolt', 'تضخّم الانفعال'], ['mask', 'القناع والدفاع'], ['run', 'سلوك متكرّر'], ['broken', 'ترسيخ الجرح']];
const URGE = ['لاحظ الرغبة وسمِّها: «هذه رغبة، وليست أمراً».', 'تنفّس ببطء، والزفير أطول من الشهيق.', 'راقب أين تشعر بها في جسدك، وصِفها بفضول.', 'قيّم شدّتها من 0 إلى 10 كل دقيقة.', 'دعها تصعد وتبلغ ذروتها وتنحسر، دون أن تتصرّف.'];
const COPE = [['sofa', 'الاستسلام للمخطط', 'تقبّل الألم والاستجابة له بطريقة غير صحية'], ['run', 'التجنّب', 'الانسحاب من المواقف التي تذكّر بالألم'], ['trophy', 'التعويض المفرط', 'إثبات الذات بإفراط لإخفاء الشعور بالنقص']];
const DIST = ['التفكير الكارثي', 'قراءة الأفكار', 'الأبيض والأسود', 'التعميم المفرط', 'الشخصنة', 'التنبّؤ بالمستقبل', 'التصفية الذهنية', 'الاستدلال الانفعالي', '«يجب» و«ينبغي»', 'وضع الملصقات', 'اللوم الذاتي', 'المقارنة المدمّرة'];
const LAYERS = [['search', 'الوعي والتمييز', 'ما هو منطقي وما هو غير منطقي'], ['gear', 'التفكير العقلاني', 'تحليل الأدلة والنظر في البدائل'], ['cycle', 'إعادة البناء المعرفي', 'استبدال الأفكار السلبية بأفكار أكثر توازناً'], ['compass', 'التوافق مع القيم', 'ما يتماشى مع مبادئي وحياتي']];
const VALS = [['scale', 'العدل والإنصاف'], ['heart', 'حب الذات والقبول'], ['sprout', 'النمو والتطوّر'], ['people', 'التعاطف والاحترام'], ['shield', 'الثقة بالنفس'], ['star', 'الأمل والتفاؤل']];
const F2IN = [['جرح الرفض', 'أنا غير مرغوب فيه'], ['جرح الهجر', 'أنا وحيد ومهمل'], ['جرح الإذلال', 'أنا أقل من الآخرين'], ['جرح الخيانة', 'لا أستطيع الوثوق'], ['جرح الظلم', 'لا أحد ينصفني']];
const F2OUT = ['أنا محبوب وقيّم', 'أستحق الاحترام', 'أستطيع الوثوق بالآخرين', 'أتعلّم من أخطائي', 'أختار سعادتي بوعي', 'أستحق حياة متوازنة'];
const ORIG = [['broken', 'نقص الرعاية', 'الإهمال العاطفي', '#E0483C'], ['void', 'غياب الاستجابة', 'الفراغ', '#7C8AA5'], ['sprout', 'تشكّل الجرح', 'الأصل العاطفي', '#4F9A3A'], ['chart', 'التأثير على الاستقلالية', '', '#DD8A2E']];
const NEEDS = [['heart', 'الحب غير المشروط', '#E0483C'], ['shield', 'الشعور بالأمان', '#3C6FE0'], ['trophy', 'الشعور بالتقدير', '#E5A11B'], ['people', 'الشعور بالقبول', '#6D4BC4'], ['sprout', 'الاستقلالية وتنمية القرار', '#4F9A3A']];
const EFFECTS = ['مشاعر سلبية مزمنة', 'صعوبات في العلاقات', 'أنماط تفكير مشوّهة', 'أنماط سلوكية متكرّرة'];
const UP = [['bolt', 'الموقف', '#E5A11B'], ['brain', 'الانفعال', '#C2558A'], ['heart', 'الإحساس الجسدي', '#E0483C'], ['cloud', 'الرغبة في التصرّف', '#5B8DEF'], ['check', 'السلوك الفعلي', '#4F9A3A']];
const PATHS = { cbt: ['رصد وتعديل الأفكار التلقائية والمعتقدات الجوهرية.', 'إرجاع التحفيزات للاتصال الصحي بدلاً من السعي المرضي.', 'التعامل النافع مع الاحتياجات والقيم.', 'تثبيت خطوات التوعية وإعادة الهيكلة المعرفية.'],
  lb: ['تمارين مخصّصة لنزع الأقنعة الدفاعية الخمسة (Mask-removal).', 'السماح بمرور المشاعر وتقبّل الجرح.', 'التخلّي عن الأسلحة الدفاعية والوصول إلى التحرّر.'] };
const RECORD = [['calendar', 'الموقف'], ['cloud', 'الفكرة التلقائية'], ['heart', 'الانفعال'], ['gear', 'السلوك'], ['search', 'الأدلة المؤيّدة'], ['scale', 'الأدلة المخالفة'], ['check', 'الفكرة المتوازنة'], ['star', 'النتيجة']];
const REFRAME = ['ما الدليل الذي يدعم الفكرة؟', 'ما الدليل الذي لا يدعمها؟', 'هل توجد تفسيرات بديلة؟', 'هل أخلط بين الشعور والحقيقة؟', 'ماذا أقول لصديق في الموقف نفسه؟'];
const ARROW = ['موقف: تأخّر الردّ على رسالتي', 'ماذا يعني ذلك بالنسبة لك؟', 'يعني أنه لم يعد يحبّني.', 'وإذا كان ذلك صحيحاً، ماذا يعني عنك؟', 'يعني أنني غير جدير بالحب.'];
const EXPER = [['المعتقد', '«إذا قلت لا، فسيرفضني الجميع.»'], ['التجربة', 'وضع حدّ بسيط ومحترم في موقف آمن.'], ['التوقّع قبل التجربة', 'ما الذي أتوقّع حدوثه؟'], ['النتيجة', 'ما الذي حدث فعلاً؟'], ['التعلّم', 'هل تغيّرت درجة تصديقي للمعتقد؟']];
const CRITIC = [['أنت فاشل.', 'إحباط', 'ارتكبت خطأ، ويمكنني التعلّم.'], ['يجب أن ترضي الجميع.', 'ضغط', 'لا يمكنني إرضاء الجميع.'], ['لا تستحق الحب.', 'عار', 'قيمتي لا تتوقّف على قبول شخص.']];
const ALT = [['أنا غير كافٍ.', 'قيمتي لا تحدّدها أخطائي.'], ['يجب أن أرضي الجميع.', 'يمكنني احترام الآخرين دون إلغاء احتياجاتي.'], ['الرفض يعني أنني بلا قيمة.', 'الرفض تجربة مؤلمة، لكنه لا يحدّد قيمتي.']];
const ACT = [['heart', 'القبول', 'إفساح المجال لمشاعرك.', '#E0483C'], ['brain', 'فكّ الاندماج', 'ملاحظة الأفكار دون تصديقها.', '#C2558A'], ['lotus', 'الحضور', 'العودة إلى اللحظة الحالية.', '#4F9A3A'], ['compass', 'القيم', 'ما الذي يهمّك حقاً؟', '#2B4C9B'], ['run', 'الفعل الملتزم', 'خطوات صغيرة نحو قيمك.', '#DD8A2E']];
const TECH = [['lungs', 'التنفّس البطني', 'Diaphragmatic Breathing', '#3C6FE0', ['وضعية مريحة.', 'شهيق يسمح للبطن بالتمدّد.', 'زفير بطيء وأطول من الشهيق.', 'كرّر عدّة دورات.'], 'خفض الاستثارة الجسدية.'],
  ['muscle', 'الاسترخاء العضلي التدريجي', 'PMR', '#E5A11B', ['شدّ مجموعة عضلية بلطف.', 'تحرير الشدّ.', 'ملاحظة الفرق بين التوتر والاسترخاء.', 'الانتقال إلى مجموعة أخرى.'], 'زيادة الوعي بالتوتر العضلي.'],
  ['eye', 'التأريض 5-4-3-2-1', 'Grounding', '#2B4C9B', ['5 أشياء تراها.', '4 أشياء تلمسها.', '3 أشياء تسمعها.', '2 شيئان تشمّهما.', '1 شيء واحد تتذوّقه.'], 'التوجّه إلى الحاضر والبيئة الآمنة.'],
  ['lotus', 'اليقظة الذهنية', 'Mindfulness', '#6D4BC4', ['ملاحظة الأفكار.', 'ملاحظة المشاعر.', 'ملاحظة الأحاسيس الجسدية.', 'العودة بلطف إلى الانتباه.'], 'تنمية الوعي دون إصدار أحكام.'],
  ['hands', 'التعاطف مع الذات', 'Self-Compassion', '#E0483C', ['الاعتراف بالألم.', 'إدراك أن المعاناة جزء من التجربة الإنسانية.', 'مخاطبة الذات بلغة رحيمة ومتوازنة.'], 'تخفيف القسوة والنقد الذاتي.'],
  ['sun', 'التصوّر الذهني الآمن', 'Guided Imagery', '#4F9A3A', ['أغمض عينيك أو ركّز بعمق.', 'تخيّل مكاناً تشعر فيه بالأمان.', 'استنشق الهدوء.. وتنفّس.', 'احمل هذا الشعور معك.'], 'استشعار الهدوء والعودة بلطف إلى اللحظة الحالية.']];
const SMART = [['S', 'Specific', 'محدّد', '#4F9A3A'], ['M', 'Measurable', 'قابل للقياس', '#E5A11B'], ['A', 'Achievable', 'قابل للتحقيق', '#F2B233'], ['R', 'Relevant', 'ذو صلة', '#8A4FA8'], ['T', 'Time-bound', 'محدّد زمنياً', '#3C6FE0'], ['E', 'Evaluate', 'التقييم', '#2B8CC4'], ['R', 'Revise', 'المراجعة', '#2B4C9B']];
const EISEN = [['alert', 'مهم وعاجل', 'نفّذ الآن', '#E0483C', '#FDECEC'], ['calendar', 'مهم وغير عاجل', 'خطّط له', '#4F9A3A', '#EAF5E4'], ['people', 'غير مهم وعاجل', 'فوّض أو قلّل', '#E5A11B', '#FFF5DD'], ['trash', 'غير مهم وغير عاجل', 'قلّل أو احذف', '#6D4BC4', '#F1ECFA']];
const PLAN = ['بناء خطة شخصية واقعية.', 'تحديد أولويات التغيير.', 'ممارسة المهارات بانتظام.', 'متابعة التقدّم وتقييمه.'];
const JOURNEY = [['compass', 'الوعي والفهم', 'تعرّف على جروحك وتقبّل مشاعرك.', '#2B4C9B'], ['sofa', 'العلاج النفسي', 'العلاج المعرفي السلوكي والتقنيات المساندة.', '#6D4BC4'], ['sprout', 'إعادة بناء الذات', 'تعزيز الثقة وصورة ذاتية أكثر توازناً.', '#4F9A3A'], ['lungs', 'تنظيم المشاعر', 'بالاسترخاء والتنفّس الواعي.', '#3C6FE0'], ['link', 'علاقات صحية', 'مع الذات والآخرين.', '#DD8A2E']];
const TIPS = ['تعرّف على جروحك بكل رحمة ووعي.', 'تحدَّ معتقداتك السلبية واستبدلها بأخرى أكثر توازناً.', 'تعلّم التعبير عن مشاعرك بطريقة صحية.', 'طوّر علاقات آمنة مع من يقدّرونك.', 'مارس تقنيات الاسترخاء والتأمّل.', 'احتفل بتقدّمك مهما كان صغيراً.'];
const HELP = ['أعراض شديدة أو مستمرة.', 'أفكار إيذاء النفس أو الانتحار.', 'اضطراب ما بعد صدمة.', 'تأثير كبير على الحياة اليومية.'];
const RULES = ['المشاركة اختيارية.', 'لا نطلب مشاركة تجارب شخصية.', 'لا نستخدم الاختبارات للتشخيص.', 'لا نعد بتعافٍ سريع.', 'نوجّه للمساعدة المتخصّصة عند الحاجة.', 'نحافظ على السرّية والاحترام.', 'نلتزم بالمهارات العلمية.'];
const IG = [['matrix-full', 'جروح الطفولة والتعافي منها: المصفوفة الشاملة'], ['hidden-belief', 'كل جرح وقناعته الخفية'], ['well', 'استعارة البئر ومصفوفة الجروح والأقنعة'], ['funnel-child', 'قمع التصفية النفسية: نحو طفل داخلي متصالح'], ['funnel-values', 'عملية التصفية النفسية: نحو معتقدات وقيم راسخة'], ['masterclass-wide', 'الدليل الشامل للتعافي (الماستر كلاس)'], ['masterclass-tall', 'الدليل الشامل: المراحل الأربع'], ['paths', 'المسارات العلاجية المتكاملة'], ['sheets-4', 'أوراق العمل التطبيقية للمشارك'], ['sheets-4b', 'أوراق العمل: حقيبة أدوات التعافي']];
const CSS = `<style id="wfx-css">
.wx{--n:#1F2F5C}.wx section{padding:22px 0}.wx h2{text-align:center;margin:0 0 6px}.wx .q-sub{text-align:center;color:var(--mut);margin:0 auto 16px;max-width:40em}
.wx-card{background:#fff;border-radius:24px;padding:18px;box-shadow:0 10px 30px rgba(31,47,92,.08);border:1px solid #EEF0F6}
html[data-theme=dark] .wx-card{background:#1d2340;border-color:#2c3560}
.wx .rv2{opacity:0;transform:translateY(18px);transition:opacity .7s,transform .7s}.wx .rv2.on{opacity:1;transform:none}
.wx-hero{border-radius:28px;padding:26px 18px;text-align:center;background:linear-gradient(135deg,#EAF2FA,#F3ECF8 55%,#FFF4E5);position:relative;overflow:hidden}
.wx-hero h1{margin:6px 0;font-size:clamp(26px,4.4vw,40px);background:linear-gradient(90deg,#2B4C9B,#8A4FA8,#DD8A2E);-webkit-background-clip:text;background-clip:text;color:transparent}
.wx-hero .chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}.wx-hero .chips a{background:#fff;border-radius:99px;padding:6px 14px;font-weight:700;text-decoration:none;color:var(--n);box-shadow:0 3px 10px rgba(0,0,0,.06);font-size:.9em}
.wx-float{position:absolute;opacity:.85;animation:wxf 8s ease-in-out infinite}@keyframes wxf{50%{transform:translateY(-14px) rotate(8deg)}}
/* well */
.q-wl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:18px;align-items:center}
.q-wl svg{width:100%;max-width:340px;display:block;margin:auto}.q-wl .q-lv{cursor:pointer;transition:opacity .3s}.q-wl .q-lv:hover,.q-wl .q-lv.on{opacity:1}.q-wl .q-lv{opacity:.82}
.q-wl-out{border-inline-start:6px solid var(--c,#4E9CCB);background:#F5F9FD;border-radius:16px;padding:14px;min-height:150px;animation:wxin .5s}
html[data-theme=dark] .q-wl-out{background:#22304d}
@keyframes wxin{from{opacity:0;transform:translateY(8px)}}
.q-wl-btns{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.q-wl-btns button{border:0;border-radius:99px;padding:6px 12px;cursor:pointer;font:700 .85em inherit;background:#EEF3FA;color:#1F3F6E}.q-wl-btns button[aria-pressed=true]{background:#1F3F6E;color:#fff}
.q-cope{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin-top:14px}.q-cope>div{border-radius:16px;padding:12px;background:#FFF7EC;text-align:center;display:flex;flex-direction:column;align-items:center}.q-cope i{font-style:normal;font-size:1.8em;display:block;animation:wxb 3s ease-in-out infinite}
@keyframes wxb{50%{transform:translateY(-5px)}}
@media(max-width:700px){.q-wl{grid-template-columns:1fr}}
/* funnels */
.q-fn{position:relative;height:540px;max-width:560px;margin:0 auto}
.q-fn .q-cloud{position:absolute;inset:0 0 auto 0;height:120px}
.q-fn .q-dc{position:absolute;background:#fff8ef;border:1px solid #f0d9bd;border-radius:10px;padding:4px 8px;font-size:.74em;font-weight:700;color:#7a3e00;box-shadow:0 3px 8px rgba(0,0,0,.08);white-space:nowrap;animation:fall 7s ease-in infinite}
@keyframes fall{0%{transform:translateY(0) rotate(-4deg);opacity:0}8%{opacity:1}55%{transform:translateY(150px) translateX(var(--dx)) rotate(6deg) scale(.6);opacity:1}62%,100%{transform:translateY(175px) translateX(var(--dx)) scale(.2);opacity:0}}
.q-fn .q-body{position:absolute;top:130px;left:50%;transform:translateX(-50%);width:min(100%,520px)}
.q-fn .q-ly{margin:0 auto 6px;border-radius:10px 10px 40px 40px;background:linear-gradient(180deg,#E9EDF3,#C9D1DD);padding:8px 10px;text-align:center;box-shadow:inset 0 -3px 0 rgba(0,0,0,.06);transition:transform .3s;cursor:default}
.q-fn .q-ly b{display:block;color:#1F2F5C}.q-fn .q-ly small{color:#4b5670}.q-fn .q-ly.on{box-shadow:0 0 0 3px #F39200;transform:scale(1.03)}
.q-fn .q-glow{width:40px;height:40px;margin:2px auto;border-radius:50%;background:radial-gradient(circle,#FFE9A8,#F7B733 60%,transparent 70%);animation:wxg 1.6s ease-in-out infinite}
@keyframes wxg{50%{transform:scale(1.35);opacity:.7}}
.q-fn .q-bowl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:6px}
.q-fn .q-bubble{border-radius:99px;padding:8px 12px;font-weight:800;font-size:.85em;background:radial-gradient(circle at 30% 30%,#fff,#E3F2FF);box-shadow:0 4px 14px rgba(43,76,155,.15);opacity:0;transform:scale(.4);transition:all .6s cubic-bezier(.3,1.5,.5,1)}
.q-fn.on .q-bubble{opacity:1;transform:none}
.q-f2{display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:12px;align-items:center}
.q-f2 .q-in div,.q-f2 .q-out div{border-radius:12px;padding:8px 10px;margin:6px 0;font-size:.85em;box-shadow:0 3px 10px rgba(0,0,0,.06)}
.q-f2 .q-in div{background:#FBF1E2;animation:wxs 4s ease-in-out infinite;animation-delay:var(--d)}@keyframes wxs{0%,100%{transform:translateX(0)}50%{transform:translateX(-10px)}}
.q-f2 .q-in b{display:block;color:#8A4FA8}.q-f2 .q-out div{background:#ECF7E8;font-weight:700;opacity:0;transform:translateX(16px);transition:all .6s}.q-f2.on .q-out div{opacity:1;transform:none}
.q-f2 .q-mid{text-align:center}.q-f2 .q-mid svg{width:100%;max-width:220px}
@media(max-width:700px){.q-f2{grid-template-columns:1fr}.q-f2 .q-in{display:grid;grid-template-columns:1fr 1fr;gap:6px}}
/* chains */
.q-ch{display:flex;gap:8px;align-items:stretch;justify-content:center;flex-wrap:wrap}
.q-ch .q-st{display:flex;flex-direction:column;align-items:center;gap:4px;flex:1 1 140px;max-width:180px;border-radius:18px;padding:12px;text-align:center;background:var(--bgc,#F4F6FB);position:relative;opacity:.35;transform:translateY(10px);transition:all .5s}
.q-ch .q-st.on{opacity:1;transform:none;box-shadow:0 0 0 3px var(--cc,#2B4C9B)}.q-ch .q-st.done{opacity:1;transform:none}
.q-ch .q-st i{font-style:normal;font-size:2em;display:block}.q-ch .q-st b{display:block;color:var(--n)}.q-ch .q-st small{color:var(--mut)}
.q-ch .q-ar{align-self:center;font-size:1.4em;color:#9aa3b8}
.q-needs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}.q-needs span{border-radius:99px;padding:6px 12px;background:#EEF7EA;font-weight:700;font-size:.88em;animation:wxb 3s ease-in-out infinite;animation-delay:var(--d)}
.q-tips{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}.q-tips div{display:flex;gap:10px;align-items:center;background:#FFFBEA;border-radius:14px;padding:10px}.q-tips b{flex:none;width:30px;height:30px;border-radius:50%;background:#1F2F5C;color:#fff;display:grid;place-items:center}
.q-eff{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.q-eff span{background:#FDECEC;color:#8a1f2b;border-radius:99px;padding:6px 12px;font-weight:700;font-size:.88em}
/* gallery */
.q-ig{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.q-ig button{all:unset;cursor:zoom-in;border-radius:16px;overflow:hidden;box-shadow:0 6px 18px rgba(31,47,92,.12);background:#fff;display:block}
.q-ig img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;transition:transform .5s}.q-ig button:hover img{transform:scale(1.05)}.q-ig span{display:block;padding:6px 8px;font-size:.78em;font-weight:700}
.wzb{position:fixed;inset:0;z-index:9999;background:rgba(14,20,40,.94);display:flex;flex-direction:column}.wzb .t{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;color:#fff;gap:10px}
.wzb button{background:#fff;color:#1F2F5C;border:0;border-radius:99px;padding:8px 16px;font-weight:700;cursor:pointer}.wzb .s{flex:1;overflow:auto;touch-action:pan-x pan-y pinch-zoom}.wzb img{display:block;width:100%;max-width:1100px;margin:0 auto}
@media(prefers-reduced-motion:reduce){.wx *{animation:none!important;transition:none!important}.wx .rv2,</style>`;
const AXDEF = { 'الحاجة الأساسية غير الملبّاة': 'ما احتاجه الطفل ولم يحصل عليه، وهو أصل الجرح.', 'كيف يظهر في الحياة اليومية؟': 'علامات الجرح في الحياة اليومية والعلاقات.', 'القناعة الخفية': 'الجملة التي يهمس بها الجرح في الداخل دون أن ننطقها.', 'المعتقدات الأساسية (الجوهرية)': 'أعمق حكم على الذات، يتكوّن في الطفولة ويبدو «حقيقة».', 'المعتقدات الوسيطة (القواعد)': 'قواعد «يجب» و«إذا… فإن» التي تحمي المعتقد الجوهري.', 'الأفكار التلقائية': 'أفكار سريعة تقفز في الموقف دون تفكير.', 'التشوّهات المعرفية': 'الطريقة المنحرفة التي يقرأ بها العقل الموقف.', 'القناع': 'الشخصية الدفاعية التي نرتديها كي لا نشعر بالجرح (لغة وصفية عند ليز بوربو).', 'المخطط الدفاعي': 'الاستراتيجية التي نكرّرها لتجنّب الألم.', 'الأحاسيس الجسدية': 'كيف يعبّر الجسد عن الجرح حين يُستثار.', 'السلوكيات الناتجة': 'ما نفعله فعلاً، وما يراه الآخرون.', 'كيف يظهر؟': 'علامات الجرح في الحياة اليومية والعلاقات.', 'طريق التعافي': 'اتجاه العمل العلاجي لهذا الجرح.' };
const SIMPLE = ['الحاجة الأساسية غير الملبّاة', 'القناعة الخفية', 'القناع', 'المخطط الدفاعي', 'السلوكيات الناتجة', 'طريق التعافي'];
const GROUPS = [...new Set(AX.map(a => a[0]))];
const XCSS = `<style id="wfx-css2">
.qx{--a:#F2B233;width:50px;height:50px;flex:none;border-radius:50%;display:inline-grid;place-items:center;background:#F3F5FB;background:radial-gradient(circle at 30% 25%,#fff 0,color-mix(in srgb,var(--c) 16%,#fff) 70%);box-shadow:0 4px 12px color-mix(in srgb,var(--c) 22%,transparent),inset 0 -2px 0 rgba(0,0,0,.04);transition:transform .3s}
.qx svg{width:66%;height:66%;overflow:visible;filter:drop-shadow(0 2px 2px rgba(20,33,61,.18))}.qx-sm{width:30px;height:30px}.qx-lg{width:72px;height:72px}
.qx .qm{fill:var(--c)}.qx .qa{fill:var(--a)}.qx .qw{fill:#fff}.qx .qs{fill:none;stroke:var(--c);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.qx .qsw{stroke:#fff;stroke-width:1.6;opacity:.8}.qx .qsp{fill:var(--a);animation:qTw 2s ease-in-out infinite}
.qx svg *,.qx svg{transform-box:fill-box;transform-origin:center}
.a-beat{animation:qBeat 2.2s ease-in-out infinite}.a-wig{animation:qWig 2.4s ease-in-out infinite}.a-spin{animation:qRot 8s linear infinite}.a-grow{transform-origin:50% 100%!important;animation:qGrow 3s ease-in-out infinite}
.a-bob{animation:qBob 2.6s ease-in-out infinite}.a-float{animation:qBob 3.4s ease-in-out infinite}.a-pulse{animation:qPulse 1.8s ease-in-out infinite}.a-pop{animation:qBeat 2.8s ease-in-out infinite}
.a-shine .qsh{transform:skewX(-20deg);animation:qShine 3.2s ease-in-out infinite}.a-run{animation:qBob .45s ease-in-out infinite alternate}.qarm{transform-origin:20% 10%!important;animation:qSw .45s ease-in-out infinite alternate}.qarm2{transform-origin:90% 10%!important;animation:qSw .45s ease-in-out infinite alternate-reverse}.qwind{animation:qWind .8s linear infinite}
.a-blink{animation:qBlink 4s ease-in-out infinite}.a-look{animation:qLook 4s ease-in-out infinite}.a-breathe{animation:qBreathe 4s ease-in-out infinite}.a-flex{transform-origin:20% 90%!important;animation:qFlex 1.6s ease-in-out infinite}
.a-dart{animation:qDart 2.6s cubic-bezier(.3,1.4,.5,1) infinite}.a-needle{animation:qNeedle 3.2s ease-in-out infinite}.a-pl{animation:qPl 3s ease-in-out infinite}.a-pr{animation:qPr 3s ease-in-out infinite}
.a-ray{animation:qTw 1.6s ease-in-out infinite}.a-glow{animation:qGlow 1.6s ease-in-out infinite}.qdraw{stroke-dasharray:1;stroke-dashoffset:1;animation:qDraw 2.6s ease-in-out infinite}
.a-flash{animation:qFlash 2s steps(1) infinite,qBeat 2s ease-in-out infinite}.a-lid{transform-origin:85% 100%!important;animation:qLid 2.4s ease-in-out infinite}.a-scan{animation:qScan 3s ease-in-out infinite}
.a-tilt{animation:qTilt 3s ease-in-out infinite}.a-twirl{animation:qTwirl 4s ease-in-out infinite}.a-sway{animation:qSway 3.4s ease-in-out infinite}.a-drop{animation:qDrop 1.4s ease-in-out infinite}.a-bub{animation:qBub 2s ease-in infinite}
.a-wave{animation:qWave 1s ease-in-out infinite alternate}.a-ring{animation:qRing 2.4s ease-in-out infinite}.a-rise{animation:qRise 4s ease-in-out infinite}.a-blinkc{animation:qTw 1.4s steps(1) infinite}.a-swl{animation:qSwl 2.6s ease-in-out infinite}.a-swr{animation:qSwr 2.6s ease-in-out infinite}
@keyframes qBeat{50%{transform:scale(1.1)}}@keyframes qWig{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(6deg)}}@keyframes qRot{to{transform:rotate(360deg)}}@keyframes qGrow{0%,100%{transform:scale(.92)}50%{transform:scale(1.06)}}
@keyframes qBob{50%{transform:translateY(-2.5px)}}@keyframes qPulse{50%{transform:scale(1.08);opacity:.85}}@keyframes qShine{0%{transform:translateX(0) skewX(-20deg)}55%,100%{transform:translateX(70px) skewX(-20deg)}}
@keyframes qSw{to{transform:rotate(-16deg)}}@keyframes qWind{from{transform:translateX(5px);opacity:1}to{transform:translateX(-7px);opacity:0}}@keyframes qTw{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes qBlink{0%,44%,52%,100%{transform:scaleY(1)}48%{transform:scaleY(.1)}}@keyframes qLook{0%,30%,100%{transform:translateX(0)}40%,60%{transform:translateX(-4px)}70%,90%{transform:translateX(4px)}}
@keyframes qBreathe{0%,100%{transform:scale(.9)}50%{transform:scale(1.08)}}@keyframes qFlex{50%{transform:rotate(-8deg) scale(1.05)}}@keyframes qDart{0%{transform:translate(14px,-14px);opacity:0}30%{transform:none;opacity:1}85%{opacity:1}100%{opacity:0}}
@keyframes qNeedle{0%{transform:rotate(-40deg)}30%{transform:rotate(25deg)}50%{transform:rotate(-10deg)}70%,100%{transform:rotate(0)}}@keyframes qPl{0%,100%{transform:translateX(-4px)}50%{transform:none}}@keyframes qPr{0%,100%{transform:translateX(4px)}50%{transform:none}}
@keyframes qGlow{50%{filter:brightness(1.25) drop-shadow(0 0 4px #F7D36B)}}@keyframes qDraw{0%{stroke-dashoffset:1}40%,80%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}@keyframes qFlash{0%,100%{opacity:1}50%{opacity:.55}}
@keyframes qLid{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-22deg) translateY(-2px)}}@keyframes qScan{0%,100%{transform:translate(0,0)}33%{transform:translate(-3px,2px)}66%{transform:translate(3px,-1px)}}
@keyframes qTilt{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}@keyframes qTwirl{0%,70%{transform:rotate(0) scale(1)}85%{transform:rotate(72deg) scale(1.15)}100%{transform:rotate(72deg) scale(1)}}@keyframes qSway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) translateX(-2px)}}
@keyframes qDrop{50%{transform:translateY(4px)}}@keyframes qBub{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-14px);opacity:0}}@keyframes qWave{to{transform:scaleY(.55)}}@keyframes qRing{0%,60%,100%{transform:rotate(0)}65%,75%,85%{transform:rotate(-12deg)}70%,80%{transform:rotate(12deg)}}
@keyframes qRise{0%,100%{transform:translateY(3px)}50%{transform:translateY(-3px)}}@keyframes qSwl{50%{transform:translateX(3px)}}@keyframes qSwr{50%{transform:translateX(-3px)}}
.wx .qx:hover{transform:scale(1.12) rotate(-4deg)}
/* the one big table */
.q-tb-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin-bottom:10px}
.q-seg{display:inline-flex;background:#EEF1F8;border-radius:99px;padding:4px}.q-seg button{border:0;background:transparent;border-radius:99px;padding:7px 14px;font:800 .86em inherit;color:#1F2F5C;cursor:pointer}.q-seg button[aria-pressed=true]{background:#1F2F5C;color:#fff;box-shadow:0 3px 10px rgba(31,47,92,.25)}
.q-mx-tabs{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:12px}.q-mx-tabs button{border:2px solid var(--c);background:#fff;color:var(--c);border-radius:99px;padding:6px 12px;font:700 .88em inherit;cursor:pointer;transition:all .25s}
.q-mx-tabs button[aria-pressed=true]{background:var(--c);color:#fff;transform:translateY(-2px)}
.q-mx{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:18px;position:relative}
.q-mx table{border-collapse:separate;border-spacing:5px;min-width:820px;width:100%}
.q-mx thead th{text-align:center;background:var(--c);color:#fff;border-radius:16px;padding:10px 6px;font-size:.92em;line-height:1.3;position:relative}
.q-mx thead th small{display:block;opacity:.85;font-weight:500}.q-mx thead th .qx{width:40px;height:40px;margin:0 auto 4px;display:grid}
.q-mx th.q-rh{background:#F4F6FB;color:#1F2F5C;width:150px;min-width:150px;position:sticky;right:0;z-index:2;border-radius:14px;padding:8px 6px;cursor:help;box-shadow:-6px 0 12px rgba(31,47,92,.06)}
.q-mx th.q-rh .qx{width:40px;height:40px;display:grid;margin:0 auto 4px}.q-mx th.q-rh span{display:block;text-align:center;font-weight:800;font-size:.86em;line-height:1.35}
.q-mx thead th.q-rh{background:transparent;box-shadow:none;cursor:default}
.q-mx tr.q-grp th{position:sticky;right:0;background:none;padding:10px 4px 2px;text-align:right}.q-mx tr.q-grp span{display:inline-block;background:linear-gradient(90deg,#1F2F5C,#3C6FE0);color:#fff;border-radius:99px;padding:3px 14px;font-size:.8em;font-weight:800}
.q-mx td{background:var(--t);border-radius:12px;padding:9px 8px;font-size:.85em;line-height:1.65;text-align:center;transition:opacity .4s,transform .4s,box-shadow .3s;opacity:0;transform:scale(.92);border-top:3px solid color-mix(in srgb,var(--c) 45%,transparent)}
.q-mx.on td{opacity:1;transform:none}.q-mx td b{color:var(--c)}.q-mx td small{color:#6b7488}
.q-mx td.q-dim{opacity:.22!important}.q-mx td.q-hl{box-shadow:0 0 0 2px var(--c),0 6px 16px color-mix(in srgb,var(--c) 25%,transparent);font-weight:700}
.q-mx tr.q-rowhl td{box-shadow:0 0 0 2px #F39200}.q-mx tr[hidden]{display:none}
.q-def{min-height:42px;margin:8px auto 0;max-width:46em;text-align:center;font-size:.9em;background:#FFF8EA;border-radius:12px;padding:8px 12px;color:#5a4210}
.q-mx-hint{text-align:center;font-size:.8em;color:var(--mut);margin-top:6px}
/* wound card on phones */
.q-wcard{display:none}
@media(max-width:640px){.q-mx.q-has-sel{display:none}.q-wcard.on{display:block}.q-wcard{border-radius:20px;background:var(--t);border-top:6px solid var(--c);padding:12px;animation:wxin .5s}
 .q-wcard h3{margin:0 0 8px;color:var(--c);text-align:center}.q-wcard .q-wr{display:flex;gap:10px;align-items:flex-start;background:#fff;border-radius:14px;padding:8px 10px;margin:6px 0;animation:wxin .5s both}
 .q-wcard .q-wr .qx{width:38px;height:38px}.q-wcard .q-wr>div>b{display:block;color:#1F2F5C;font-size:.85em}.q-wcard .q-wr p b{color:var(--c)}.q-wcard .q-wr p{margin:0;font-size:.9em;line-height:1.6}}
/* shared bits */
.q-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
.q-tile{border-radius:18px;padding:14px;background:#fff;box-shadow:0 6px 18px rgba(31,47,92,.07);border:1px solid #EEF0F6;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
html[data-theme=dark] .q-tile{background:#1d2340;border-color:#2c3560}
.q-tile h4{margin:0;color:#1F2F5C}.q-tile ul{margin:0;padding-inline-start:1.1em;font-size:.9em}.q-tile .q-goal{font-size:.82em;background:#F1F8EE;border-radius:10px;padding:4px 8px;color:#2d5a1f}
.q-pill{display:inline-flex;align-items:center;gap:8px;border-radius:99px;padding:5px 12px 5px 6px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.06);font-weight:700;font-size:.88em}
.q-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.q-tabs2{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px}.q-tabs2 button{border:0;border-radius:14px;padding:8px 12px;background:#EEF1F8;color:#1F2F5C;font:700 .85em inherit;cursor:pointer;display:flex;align-items:center;gap:6px}.q-tabs2 button[aria-pressed=true]{background:#1F2F5C;color:#fff}
.q-pane{animation:wxin .5s}
/* paths */
.q-paths{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center}
.q-paths .q-p{border-radius:20px;padding:14px;transition:transform 1s cubic-bezier(.3,1.3,.5,1),opacity 1s;opacity:0}.q-paths .q-p.l{background:#EAF1FD;transform:translateX(60px)}.q-paths .q-p.r{background:#EEF7EA;transform:translateX(-60px)}
.q-paths.on .q-p{opacity:1;transform:none}.q-paths .q-p h3{margin:6px 0;display:flex;gap:8px;align-items:center;font-size:1.02em}.q-paths ul{margin:0;padding:0;list-style:none}.q-paths li{display:flex;gap:6px;margin:6px 0;font-size:.9em}
.q-core{width:156px;height:156px;line-height:1.35;border-radius:50%;display:grid;place-items:center;text-align:center;font-weight:900;color:#1F2F5C;background:radial-gradient(circle,#FFF4C4,#F7C94B 60%,#F39200);box-shadow:0 0 0 8px #FFF1D0,0 10px 30px rgba(243,146,0,.35);animation:qPulse 2.4s ease-in-out infinite;padding:12px;font-size:.9em}
@media(max-width:720px){.q-paths{grid-template-columns:1fr}.q-core{margin:auto}}
/* tools */
.q-rec{display:grid;gap:6px}.q-rec label{display:grid;grid-template-columns:auto 130px 1fr;gap:8px;align-items:center;background:#F7F9FD;border-radius:12px;padding:6px 8px}.q-rec label b{font-size:.88em}.q-rec input{width:100%;min-height:38px;border:1.5px solid #DDE3EE;border-radius:10px;padding:6px 10px;font:inherit;background:#fff}
@media(max-width:560px){.q-rec label{grid-template-columns:auto 1fr}.q-rec input{grid-column:1/-1}}
.q-qs{counter-reset:k;display:grid;gap:8px}.q-qs div{display:flex;gap:10px;align-items:center;background:#EEF7EA;border-radius:14px;padding:10px;opacity:0;transform:translateX(20px);transition:all .5s}.q-qs.on div{opacity:1;transform:none}.q-qs div::before{counter-increment:k;content:counter(k);flex:none;width:30px;height:30px;border-radius:50%;background:#2F7A2B;color:#fff;display:grid;place-items:center;font-weight:800}
.q-arrow{display:flex;flex-direction:column;align-items:center;gap:0;max-width:420px;margin:auto}.q-arrow div{background:#EAF1FD;border-radius:14px;padding:9px 14px;text-align:center;width:100%;opacity:.25;transition:all .5s}.q-arrow div.on{opacity:1;box-shadow:0 0 0 2px #3C6FE0}.q-arrow div.core{background:#FDECEC;font-weight:800}.q-arrow .qx{width:30px;height:30px;margin:2px 0}
.q-exp{display:grid;gap:8px}.q-exp div{display:grid;grid-template-columns:150px 1fr;gap:10px;align-items:center;border-radius:12px;padding:8px 10px;background:#F7F3FC}.q-exp div:first-child{background:#FDECEC}.q-exp b{color:#6D2077}
.q-crit{width:100%;border-collapse:separate;border-spacing:5px}.q-crit th{background:#1F2F5C;color:#fff;border-radius:10px;padding:7px}.q-crit td{border-radius:10px;padding:8px;text-align:center;background:#F4F6FB;font-size:.9em}
.q-crit td.c{background:#FDECEC;position:relative}.q-crit td.c span{transition:all .6s}.q-crit.on td.c span{text-decoration:line-through;opacity:.55}.q-crit td.b{background:#ECF7E8;font-weight:700;opacity:0;transform:scale(.8);transition:all .6s .6s}.q-crit.on td.b{opacity:1;transform:none}
.q-alt{display:grid;gap:10px}.q-alt button{all:unset;cursor:pointer;display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center}.q-alt span{border-radius:12px;padding:9px;text-align:center;font-size:.9em}.q-alt .f{background:#FDECEC}.q-alt .t{background:#ECF7E8;font-weight:700;opacity:.25;transition:all .5s}.q-alt button[aria-pressed=true] .t{opacity:1;box-shadow:0 0 0 2px #4F9A3A}.q-alt i{font-style:normal;color:#9aa3b8;font-size:1.3em}
.q-act{position:relative;width:min(100%,380px);aspect-ratio:1;margin:auto}.q-act .ctr{position:absolute;inset:34%;border-radius:50%;display:grid;place-items:center;text-align:center;font-weight:900;background:radial-gradient(circle,#fff,#E9F0FF);box-shadow:0 6px 20px rgba(43,76,155,.18);font-size:.9em;padding:6px}
.q-act .orb{position:absolute;inset:0;animation:qRot 40s linear infinite}.q-act .nd{position:absolute;width:104px;margin:-46px 0 0 -52px;text-align:center;font-size:.76em}.q-act .nd>div{animation:qRot 40s linear infinite reverse}.q-act .nd b{display:block;font-size:1.1em;color:#1F2F5C}
/* regulation */
.q-tech{cursor:pointer;transition:transform .3s}.q-tech:hover{transform:translateY(-3px)}.q-tech .more{display:none}.q-tech[aria-expanded=true] .more{display:block;animation:wxin .4s}.q-tech h4 small{display:block;font-weight:500;color:#6b7488;font-size:.78em}
.q-breath{display:grid;place-items:center;gap:8px;margin-top:14px}.q-breath .ball{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#fff;background:radial-gradient(circle at 35% 30%,#9CC2FF,#3C6FE0);box-shadow:0 0 0 14px rgba(60,111,224,.12);transform:scale(.65);transition:transform 4s ease-in-out}
.q-breath .ball.in{transform:scale(1)}.q-breath .ball.out{transform:scale(.65);transition-duration:6s}
/* planning */
.q-smart{display:grid;gap:6px;grid-template-columns:repeat(7,1fr)}.q-smart button{all:unset;cursor:pointer;border-radius:16px;padding:10px 4px;text-align:center;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.06);opacity:0;transform:translateY(16px) scale(.8);transition:all .5s cubic-bezier(.3,1.5,.5,1)}
.q-smart.on button{opacity:1;transform:none}.q-smart b{display:grid;place-items:center;width:42px;height:42px;margin:0 auto 4px;border-radius:50%;background:var(--c);color:#fff;font-size:1.3em}.q-smart small{display:block;font-size:.72em;color:#6b7488}.q-smart span{font-weight:800;font-size:.82em}
.q-smart button[aria-pressed=true]{box-shadow:0 0 0 3px var(--c)}
@media(max-width:600px){.q-smart{grid-template-columns:repeat(4,1fr)}}
.q-eis{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:relative}.q-eis div{border-radius:16px;padding:12px;background:var(--t);display:flex;gap:10px;align-items:center;opacity:0;transform:scale(.85);transition:all .6s cubic-bezier(.3,1.4,.5,1)}.q-eis.on div{opacity:1;transform:none}.q-eis b{display:block;color:var(--c)}
.q-plan{display:flex;gap:6px;flex-wrap:wrap;counter-reset:p}.q-plan div{flex:1 1 150px;border-radius:14px;padding:10px;background:#F1ECFA;position:relative;font-weight:700;font-size:.9em}.q-plan div::before{counter-increment:p;content:counter(p);display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#6D4BC4;color:#fff;margin-bottom:4px}
.q-bar{height:8px;border-radius:99px;background:#EEF1F8;overflow:hidden;margin-top:10px}.q-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#6D4BC4,#3C6FE0,#4F9A3A);transition:width 2.4s ease}.on .q-bar i{width:100%}
/* safety */
.q-help{display:grid;gap:12px;grid-template-columns:1fr 1fr}.q-help .q-tile{align-items:stretch}.q-help li{list-style:none;display:flex;gap:8px;align-items:center;margin:4px 0}.q-help ul{padding:0}
.q-sos{display:flex;gap:10px;align-items:center;background:#FDECEC;border-radius:14px;padding:10px;font-weight:800;color:#8a1f2b}
@media(max-width:640px){.q-help{grid-template-columns:1fr}}
.q-close{text-align:center;padding:18px;border-radius:22px;background:linear-gradient(135deg,#FFF4E5,#EAF2FA);font-weight:800}.q-close p{margin:4px 0}
@media(prefers-reduced-motion:reduce){.wx .qx *,.wx .qx svg,.q-core,.q-act .orb,.q-act .nd>div{animation:none!important}.q-qs div,.q-smart button,.q-eis div,.q-paths .q-p,.q-crit td.b{opacity:1!important;transform:none!important}}
.wx-card[id]{overflow-x:auto}.q-zoom{position:sticky;right:0;display:flex;gap:4px;align-items:center;justify-content:flex-end;margin:0 0 8px}.q-zoom button{width:34px;height:34px;border-radius:50%;border:1.5px solid #DDE3EE;background:#fff;color:#1F2F5C;font:900 18px/1 inherit;cursor:pointer}.q-zoom output{min-width:48px;text-align:center;font-weight:800;font-size:.85em;color:#1F2F5C}
.q-ch .q-ar:empty::before{content:"←"}
.q-vf .q-st{font-size:calc(1.06em - var(--k,0) * .05em)}.q-vf .q-st .qx-lg{width:calc(78px - var(--k,0) * 6px);height:calc(78px - var(--k,0) * 6px)}
.q-up .q-st{min-height:calc(130px - var(--k,0) * 10px)}
.q-eff span.hl{background:#B3261E;color:#fff}
@media(max-width:640px){.q-vf{flex-direction:column!important;align-items:center!important;flex-wrap:nowrap!important;gap:2px!important}.q-vf>.q-st,.q-vf>div{width:calc(100% - var(--k,0) * 12%)!important;max-width:none!important;flex:none!important}
 .q-vf .q-ar{transform:none}.q-vf .q-ar::before,.q-vf .q-ar:empty::before{content:"↓"!important;display:block;font-size:22px;color:#9aa3b8;animation:qDrop 1.4s ease-in-out infinite}.q-vf .q-ar{font-size:0;line-height:1}
 .q-cope.q-vf{display:flex}}
.q-cope.q-vf .q-ar{display:none}@media(max-width:640px){.q-cope.q-vf .q-ar{display:block}}
.q-mind{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin-top:14px}.q-mind>div{border-radius:16px;padding:12px;background:color-mix(in srgb,var(--c) 10%,#fff);border-top:5px solid var(--c)}.q-mind b{color:var(--c)}.q-mind ul{margin:6px 0 0;padding-inline-start:1.1em;font-size:.9em}.q-vs{font-weight:900;color:#9aa3b8}
.q-fff{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.q-fff div{border-radius:16px;padding:12px;text-align:center;background:color-mix(in srgb,var(--c) 9%,#fff);display:flex;flex-direction:column;align-items:center;gap:4px}.q-fff b{color:var(--c)}.q-fff span{font-size:.88em}
.q-gas{width:100%;display:block}.q-gasp{stroke-dasharray:1;stroke-dashoffset:1}.on .q-gasp,.wx-card.on .q-gasp,.rv2.on .q-gasp{animation:qDrawOnce 2.4s ease forwards}@keyframes qDrawOnce{to{stroke-dashoffset:0}}
.q-gas3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.q-gas3 div{font-size:.86em;border-radius:12px;padding:8px;background:color-mix(in srgb,var(--c) 10%,#fff)}.q-gas3 b{display:block;color:var(--c)}
.q-tr{display:grid;grid-template-columns:1fr 1fr;gap:12px}.q-tr>div{border-radius:18px;padding:14px;border:2px solid color-mix(in srgb,var(--c) 35%,#fff);background:color-mix(in srgb,var(--c) 6%,#fff)}.q-tr .q-tg{display:inline-block;background:var(--c);color:#fff;border-radius:99px;padding:2px 12px;font-weight:900}.q-tr b{display:block;margin:6px 0 2px;color:var(--c)}.q-tr p{margin:0 0 6px;font-size:.9em}.q-tr ul{margin:0;padding-inline-start:1.1em;font-size:.88em}
@media(max-width:640px){.q-mind,.q-tr{grid-template-columns:1fr}.q-vs{text-align:center}.q-fff,.q-gas3{grid-template-columns:1fr}}
.q-trig{text-align:center;border-radius:16px;background:#F4F6FB;padding:10px}.q-trig>b{display:block;margin-bottom:6px;color:#1F2F5C}.q-dist{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.q-dist span{background:#fff8ef;border:1px solid #f0d9bd;border-radius:10px;padding:3px 9px;font-size:.8em;font-weight:700;color:#7a3e00}
.q-lanes{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.q-lane{border-radius:18px;padding:12px;display:flex;flex-direction:column;align-items:center}.q-lane.ok{background:#EEF7EA}.q-lane.no{background:#FBEDEC}
.q-lane h4{margin:0 0 8px;display:flex;gap:6px;align-items:center;font-size:.95em}.q-lane .q-ly{width:calc(100% - var(--k) * 7%);display:flex;gap:8px;align-items:center;background:#fff;border-radius:12px;padding:8px;opacity:0;transform:translateY(8px);transition:all .5s;transition-delay:calc(var(--k) * .35s)}
.q-lanes.on .q-ly{opacity:1;transform:none}.q-lane .q-ly b{display:block;font-size:.9em}.q-lane .q-ly small{font-size:.78em;color:#6b7488}.q-lane.no .q-ly{width:100%}
.q-dn{display:block;width:2px;height:14px;background:currentColor;opacity:.35;margin:2px auto}.q-lane.ok .q-dn{color:#2F7A2B}.q-lane.no .q-dn{color:#B3261E}
.q-lane .q-bowl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}.q-lane .q-bubble{display:inline-flex;gap:4px;align-items:center;border-radius:99px;padding:4px 10px 4px 4px;font-weight:800;font-size:.78em;background:#fff;opacity:0;transform:scale(.4);transition:all .6s cubic-bezier(.3,1.5,.5,1)}.q-lanes.on .q-bubble{opacity:1;transform:none}
.q-back{margin-top:10px;font-weight:800;color:#B3261E;font-size:.88em;animation:qPulse 2.4s ease-in-out infinite}
@media(max-width:560px){.q-lanes{grid-template-columns:1fr 1fr;gap:6px}.q-lane{padding:8px}.q-lane .q-ly{flex-direction:column;text-align:center;padding:6px}.q-lane .q-ly small{display:none}}
.q-wave{width:100%;max-width:680px;margin:0 auto;display:block;background:linear-gradient(#F7FBFF,#fff);border-radius:16px}.q-wave .w-give{display:none}.q-wave[data-mode=give] .w-give{display:inline}.q-wave[data-mode=give] .w-ride{opacity:.18}
.q-wline{stroke-dasharray:1;stroke-dashoffset:1}.q-urge.on .q-wline{animation:qDrawOnce 3s ease forwards}.q-wfill{opacity:0;transition:opacity 1.5s 1.5s}.q-urge.on .q-wfill{opacity:1}
.q-wz{position:relative;height:24px;margin:4px auto 0;max-width:680px}.q-wz span{position:absolute;transform:translateX(-50%);font-weight:800;font-size:.82em;color:#1F2F5C;white-space:nowrap}.q-wax{max-width:680px;margin:0 auto;display:flex;justify-content:space-between;font-size:.75em;color:#6b7488}.q-ucap{text-align:center;font-weight:700;margin:8px 0}.q-usteps{counter-reset:u;list-style:none;padding:0;margin:10px 0 0;display:grid;gap:6px}.q-usteps li{display:flex;gap:10px;align-items:center;background:#EAF4FB;border-radius:12px;padding:8px 10px;opacity:0;transform:translateX(16px);transition:all .5s;transition-delay:calc(var(--k) * .25s)}.q-urge.on .q-usteps li{opacity:1;transform:none}
.q-usteps li::before{counter-increment:u;content:counter(u);flex:none;width:28px;height:28px;border-radius:50%;background:#2B8CC4;color:#fff;display:grid;place-items:center;font-weight:800}
.q-sign{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center;border-radius:22px;padding:16px;background:#fff;box-shadow:0 8px 24px rgba(31,47,92,.08);border:1px solid #EEF0F6;margin-bottom:10px}
.q-sign img{width:64px;height:auto;image-rendering:auto}.q-sign b{display:block;color:#1F2F5C;font-size:1.02em}.q-sign span{display:block;font-weight:700;color:#3C6FE0}.q-sign small{color:#6b7488}
.q-ig img{aspect-ratio:auto!important;height:auto!important;object-fit:contain!important;object-position:center!important}.q-ig button:hover img{transform:none}
@media(prefers-reduced-motion:reduce){.q-lane .q-ly,.q-lane .q-bubble,.q-usteps li{opacity:1!important;transform:none!important}.q-wline,.q-gasp{stroke-dashoffset:0!important}.q-wfill{opacity:1!important}}
@media(max-width:560px){.q-grid{grid-template-columns:1fr 1fr}.q-eis div{flex-direction:column;text-align:center;padding:10px 6px}.q-eis .qx{width:40px;height:40px}.q-tile h4{font-size:.95em}}
</style>`;

const sec = (id, num, title, sub, body) => `<section id="${id}"><div class="wrap"><div class="rv2"><h2>${num ? `<small style="display:block;font-size:.55em;color:#F39200;letter-spacing:.04em">${num}</small>` : ''}${title}</h2>${sub ? `<p class="q-sub">${sub}</p>` : ''}${body}</div></div></section>`;

const zb = (t) => `<div class="q-zoom" role="group" aria-label="تكبير وتصغير"><button type="button" data-zt="${t}" data-zd="-1" aria-label="تصغير">−</button><output>100%</output><button type="button" data-zt="${t}" data-zd="1" aria-label="تكبير">+</button><button type="button" data-zt="${t}" data-zd="0" aria-label="الحجم الأصلي">↺</button></div>`;
/* 1 · roots: needs first, then the deficit funnel (largest = neglect), then impacts */
const roots = () => `<div class="wx-card"><h3 style="text-align:center;margin:0 0 4px">الاحتياجات الطفولية الأساسية</h3><p class="small muted" style="text-align:center;margin:0">ما يحتاجه كل طفل ليشعر بالأمان. نقصها هو بداية الجرح.</p>
  <div class="q-row" style="margin-top:10px">${NEEDS.map(n => `<span class="q-pill">${I(n[0], n[2], 'sm')}${n[1]}</span>`).join('')}</div>
  <h3 style="text-align:center;margin:18px 0 10px">حين لا تُلبّى: كيف يتشكّل الجرح؟</h3>
  <div class="q-ch q-vf" id="ch-o">${ORIG.map((s, i) => `${i ? '<span class="q-ar" aria-hidden="true"></span>' : ''}<div class="q-st" style="--cc:${s[3]};--k:${i}">${I(s[0], s[3], i < 2 ? 'lg' : '')}<b>${s[1]}</b>${s[2] ? `<small>${s[2]}</small>` : ''}</div>`).join('')}</div>
  <p style="text-align:center;margin:16px 0 6px;font-weight:800">والنتيجة في حياة الراشد:</p><div class="q-eff">${EFFECTS.map((e, i) => `<span${i === 3 ? ' class="hl"' : ''}>${e}</span>`).join('')}</div></div>`;

/* 2 · well: conscious vs unconscious, automatic thoughts always visible, stress response, PTSD vs C-PTSD, coping funnel */
const well = () => `<div class="wx-card" id="wellbox">${zb('wellbox')}<div class="q-wl"><svg viewBox="0 0 300 400" aria-hidden="true">
  <defs><linearGradient id="wst" x1="0" x2="1"><stop offset="0" stop-color="#8C96A6"/><stop offset=".5" stop-color="#B7C0CC"/><stop offset="1" stop-color="#8C96A6"/></linearGradient></defs>
  ${AUTO.map((a, i) => `<g><rect x="${8 + i * 98}" y="4" width="92" height="24" rx="12" fill="#fff" stroke="#5B8DEF" stroke-width="1.5"/><text x="${54 + i * 98}" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#2B4C9B">${a}</text></g>`).join('')}
  <text x="150" y="47" text-anchor="middle" font-size="14" font-weight="800" fill="#2B4C9B">↓ الأفكار التلقائية ↓</text>
  <ellipse cx="150" cy="62" rx="120" ry="20" fill="#9AA5B4"/><rect x="30" y="62" width="240" height="320" fill="url(#wst)"/>
  ${WELL.map((l, i) => `<g class="q-lv" data-wl="${i}"><rect x="42" y="${74 + i * 100}" width="216" height="100" fill="${l[3]}"/><text x="150" y="${122 + i * 100}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${l[0]}</text><text x="150" y="${142 + i * 100}" text-anchor="middle" font-size="10" fill="#fff" opacity=".85">${l[1].split(' · ')[0]}</text></g>`).join('')}
  <line x1="42" x2="258" y1="174" y2="174" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M42 82 Q96 72 150 82 T258 82 V74 H42z" fill="#CFEAFB"><animate attributeName="d" dur="4s" repeatCount="indefinite" values="M42 82 Q96 72 150 82 T258 82 V74 H42z;M42 80 Q96 88 150 78 T258 84 V74 H42z;M42 82 Q96 72 150 82 T258 82 V74 H42z"/></path>
  <circle cx="120" cy="360" r="4" fill="#fff"><animate attributeName="cy" values="370;92" dur="5s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="5s" repeatCount="indefinite"/></circle></svg>
  <div><div class="q-wl-btns">${WELL.map((l, i) => `<button type="button" data-wl="${i}" aria-pressed="${i === 2}">${l[0]}</button>`).join('')}</div><div class="q-wl-out" id="wl-out"></div></div></div>
  <div class="q-mind">${MIND.map(m => `<div style="--c:${m[1]}"><b>${m[0]}</b><ul>${m[2].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('<span class="q-vs">مقابل</span>')}</div></div>

  <div class="wx-card" style="margin-top:14px"><h3 style="text-align:center;margin:0 0 4px">حين يُستثار الجرح: الجسد يستجيب</h3><p class="small muted" style="text-align:center;margin:0 0 10px">الدماغ يقرأ التذكير بالجرح كأنه خطر حاضر، فيشغّل استجابة النجاة.</p>
  <div class="q-fff">${FFF.map(f => `<div style="--c:${f[4]}">${I(f[0], f[4])}<b>${f[1]} <small dir="ltr">${f[2]}</small></b><span>${f[3]}</span></div>`).join('')}</div>
  <h4 style="text-align:center;margin:16px 0 6px">وإذا تكرّر الضغط: مراحل الاستجابة للضغط (هانز سيلي)</h4>
  <svg class="q-gas" viewBox="0 0 600 150" aria-hidden="true"><path d="M10 120 H40 L60 140 Q90 40 200 50 H400 Q470 52 520 140 H590" fill="none" stroke="#E5A11B" stroke-width="4" stroke-linecap="round" pathLength="1" class="q-gasp"/>
   ${[[50, 1, '#E5A11B'], [300, 2, '#DD8A2E'], [520, 3, '#B3261E']].map(g => `<circle cx="${g[0]}" cy="28" r="20" fill="${g[2]}"/><text x="${g[0]}" y="37" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">${g[1]}</text>`).join('')}<circle r="6" fill="#B3261E"><animateMotion dur="7s" repeatCount="indefinite" path="M10 120 H40 L60 140 Q90 40 200 50 H400 Q470 52 520 140 H590"/></circle></svg>
  <div class="q-gas3">${GAS.map((g, i) => `<div style="--c:${g[3]}"><b>${i + 1}. ${g[0]} <small dir="ltr">${g[1]}</small></b>${g[2]}</div>`).join('')}</div></div>

  <div class="wx-card" style="margin-top:14px"><h3 style="text-align:center;margin:0 0 10px">صدمة واحدة أم صدمات متكرّرة؟</h3><div class="q-tr">${TRAUMA.map(t => `<div style="--c:${t[4]}"><span class="q-tg" dir="ltr">${t[0]}</span><b>${t[1]}</b><p>${t[2]}</p><ul>${t[3].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
  <p class="small muted" style="text-align:center;margin:10px 0 0">وفق التصنيف الدولي ICD-11. للتوعية فقط: التشخيص لا يضعه إلا مختصّ بعد تقييم.</p></div>

  <div class="wx-card" style="margin-top:14px"><h3 style="text-align:center;margin:0 0 10px">كيف نواجه الجرح دون وعي؟</h3><div class="q-cope q-vf">${COPE.map((c, i) => `${i ? '<span class="q-ar" aria-hidden="true"></span>' : ''}<div style="--k:${i}">${I(c[0], '#DD8A2E')}<b style="display:block;margin-top:6px">${c[1]}</b><p class="small" style="margin:4px 0 0">${c[2]}</p></div>`).join('')}</div></div>`;

/* 3 · the one big table */
const table = () => { let lastG = '';
  const rows = AX.map((r, ri) => { const g = r[0] !== lastG ? `<tr class="q-grp" data-g="${r[0]}"><th colspan="6"><span>${r[0]}</span></th></tr>` : ''; lastG = r[0];
    return g + `<tr data-ax="${ri}" data-g="${r[0]}"${SIMPLE.includes(r[1]) ? ' data-simple' : ''}><th class="q-rh" scope="row" tabindex="0" data-def="${ri}">${I(r[2], r[3])}<span>${r[1]}</span></th>${r[4].map((v, ci) => `<td data-col="${ci}" style="--t:${W[ci].t};--c:${W[ci].c};transition-delay:${(ri * 5 + ci) * 30}ms">${v}</td>`).join('')}</tr>`; }).join('');
  return `<div class="wx-card"><div class="q-tb-bar"><div class="q-seg" role="group" aria-label="مستوى العرض"><button type="button" data-lvl="s" aria-pressed="true">مبسّط · 6 محاور</button><button type="button" data-lvl="d" aria-pressed="false">عميق · ${AX.length} محوراً</button></div></div>
  <div class="q-mx-tabs">${W.map((w, i) => `<button type="button" data-mx="${i}" aria-pressed="false" style="--c:${w.c}">${w.n}</button>`).join('')}<button type="button" data-mx="-1" aria-pressed="true" style="--c:#1F2F5C">كل الجروح</button></div>
  ${zb('mx')}<div class="q-mx" id="mx"><table><thead><tr><th class="q-rh"></th>${W.map(w => `<th style="--c:${w.c};background:${w.c}">${I('mask', w.c)}${w.n}<small>(${w.e})</small></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
  <div class="q-wcard" id="wcard"></div>
  <p class="q-def" id="axdef" aria-live="polite">اضغط على اسم أي محور لتعرف معناه. «مبسّط» يعرض الأساس، و«عميق» يكشف السلسلة كاملة من الجذر إلى التعافي.</p>
  <p class="q-mx-hint">اختر جرحاً لتراه وحده (على الهاتف يتحوّل إلى بطاقة). اسحب الجدول يميناً ويساراً.</p></div>`; };

/* 4 · filtering: two lanes (recovered right / unrecovered left), static automatic thoughts, UP model funnel, inner-child funnel */
const funnel = () => `<div class="wx-card" id="filt">${zb('filt')}<div class="q-tabs2" role="group"><button type="button" data-fv="1" aria-pressed="true">${I('scale', '#2B4C9B', 'sm')}مساران لفكرة واحدة</button><button type="button" data-fv="2" aria-pressed="false">${I('kid', '#DD8A2E', 'sm')}نحو طفل داخلي متصالح</button></div>
  <div data-fp="1" class="q-pane"><div class="q-trig"><b>الموقف ← الفكرة التلقائية</b><div class="q-dist">${DIST.map(d => `<span>${esc(d)}</span>`).join('')}</div></div>
  <div class="q-lanes" id="fn1"><div class="q-lane ok"><h4>${I('sprout', '#4F9A3A', 'sm')}مع التعافي: التصفية الواعية</h4>${LAYERS.map((l, i) => `<div class="q-ly" style="--k:${i}">${I(l[0], '#2F7A2B', 'sm')}<span><b>${l[1]}</b><small>${l[2]}</small></span></div>`).join('<i class="q-dn"></i>')}
    <div class="q-bowl">${VALS.map((v, i) => `<span class="q-bubble" style="transition-delay:${.3 + i * .15}s">${I(v[0], '#2B4C9B', 'sm')}${v[1]}</span>`).join('')}</div></div>
   <div class="q-lane no"><h4>${I('broken', '#B3261E', 'sm')}دون تعافٍ: الحلقة المغلقة</h4>${LOOP.map((l, i) => `<div class="q-ly" style="--k:${i}">${I(l[0], '#B3261E', 'sm')}<span><b>${l[1]}</b></span></div>`).join('<i class="q-dn"></i>')}
    <div class="q-back">↺ ويعود الجرح أقوى عند الموقف التالي</div></div></div>
  <h4 style="text-align:center;margin:20px 0 4px">نموذج UP لتنظيم الانفعالات</h4><p class="small muted" style="text-align:center;margin:0 0 10px">كل مرحلة أضيق من التي قبلها: كلما لاحظت مبكراً، اتّسع هامش اختيارك.</p>
  <div class="q-ch q-vf q-up" id="ch-up">${UP.map((s, i) => `${i ? '<span class="q-ar" aria-hidden="true"></span>' : ''}<div class="q-st" style="--cc:${s[2]};--k:${i}">${I(s[0], s[2])}<b>${s[1]}</b></div>`).join('')}</div>
  <p class="small" style="text-align:center;margin:10px 0 0">لاحظ الانفعال، وأجّل الاستجابة، واختر سلوكاً أكثر فاعلية.</p></div>
  <div data-fp="2" class="q-pane" hidden><div class="q-f2" id="fn2"><div class="q-in">${F2IN.map((x, i) => `<div style="--d:${i * .5}s"><b>${x[0]}</b>(${x[1]})</div>`).join('')}</div>
  <div class="q-mid"><svg viewBox="0 0 220 260" aria-hidden="true"><defs><linearGradient id="fnm" x1="0" x2="1"><stop offset="0" stop-color="#AEB8C6"/><stop offset=".5" stop-color="#EEF2F7"/><stop offset="1" stop-color="#AEB8C6"/></linearGradient></defs>
    <path d="M10 20 H210 L130 150 V200 H90 V150 Z" fill="url(#fnm)" stroke="#8C96A6" stroke-width="2"/>
    <text x="110" y="52" text-anchor="middle" font-size="15" font-weight="800" fill="#1F2F5C">بمعرفة .. ووعي .. وعلاج</text>
    ${['تحليل الجروح وفهمها', 'مواجهة التشوّهات', 'إعادة بناء المعنى'].map((t, i) => `<text x="110" y="${84 + i * 22}" text-anchor="middle" font-size="11" fill="#2A3042">${i + 1}. ${t}</text>`).join('')}
    <circle cx="110" cy="228" r="24" fill="#FFE9A8"><animate attributeName="r" values="20;27;20" dur="2s" repeatCount="indefinite"/></circle></svg>
    <div style="margin-top:-66px;position:relative">${I('kid', '#DD8A2E')}</div><p class="small" style="margin:8px 0 0"><b>الهدف:</b> طفل داخلي متصالح ونفس متوازنة</p></div>
  <div class="q-out">${F2OUT.map((x, i) => `<div style="transition-delay:${.4 + i * .2}s;display:flex;gap:6px;align-items:center">${I('check', '#4F9A3A', 'sm')}${x}</div>`).join('')}</div></div></div></div>`;

/* 5 · therapeutic paths */
const paths = () => `<div class="wx-card"><div class="q-paths" id="paths">
  <div class="q-p l"><h3>${I('head', '#2B4C9B')}مسار العلاج المعرفي السلوكي (CBT)<br>إعادة الهيكلة المعرفية</h3><ul>${PATHS.cbt.map(x => `<li>${I('check', '#2B4C9B', 'sm')}${x}</li>`).join('')}</ul></div>
  <div class="q-core">${I('puzzle', '#4F9A3A', 'lg')}<span>التعافي يبدأ من الفهم</span></div>
  <div class="q-p r"><h3>${I('mask', '#4F9A3A')}مسار ليز بوربو (Lise Bourbeau)<br>نزع القناع والتجذّر</h3><ul>${PATHS.lb.map(x => `<li>${I('check', '#4F9A3A', 'sm')}${x}</li>`).join('')}</ul></div></div>
  <p class="small muted" style="text-align:center;margin:12px 0 0">لغة الأقنعة وصفية للتأمّل الذاتي، والإطار العلمي للعمل هو العلاج المعرفي السلوكي و ACT.</p></div>`;

/* 6a · urge surfing (Marlatt; MBRP) */
const WAVE = 'M20 230 C80 228 110 222 150 190 C210 140 250 52 320 50 C390 48 430 140 480 196 C520 226 560 230 620 230';
const RELAPSE = 'M20 230 C80 228 110 222 150 190 C170 172 185 160 200 150 L214 222 C260 200 300 120 340 40 C360 10 380 6 400 6';
const urge = () => `<div class="wx-card q-urge" id="urgebox">${zb('urgebox')}<div class="q-tabs2" role="group"><button type="button" data-uv="ride" aria-pressed="true">${I('lotus', '#2B8CC4', 'sm')}ركوب الموجة</button><button type="button" data-uv="give" aria-pressed="false">${I('broken', '#B3261E', 'sm')}الاستسلام للرغبة</button></div>
  <svg viewBox="0 0 640 250" class="q-wave" data-mode="ride" role="img" aria-label="منحنى شدّة الرغبة عبر الزمن: تصعد وتبلغ الذروة ثم تنحسر إذا لم نتصرّف بها">
   <defs><linearGradient id="wvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B8CC4" stop-opacity=".55"/><stop offset="1" stop-color="#9FD3F2" stop-opacity=".05"/></linearGradient></defs>
   <line x1="20" y1="232" x2="626" y2="232" stroke="#9AA5B4" stroke-width="2"/><line x1="20" y1="232" x2="20" y2="8" stroke="#9AA5B4" stroke-width="2"/>
   
   ${[80, 200, 320, 450, 580].map(x => `<line x1="${x}" x2="${x}" y1="40" y2="232" stroke="#C9D3E2" stroke-dasharray="4 5"/>`).join('')}
   <g class="w-ride"><path d="${WAVE} V232 H20z" fill="url(#wvg)" class="q-wfill"/><path d="${WAVE}" fill="none" stroke="#2B8CC4" stroke-width="5" stroke-linecap="round" pathLength="1" class="q-wline"/>
    <g transform="scale(1.5)"><path d="M-16 4 Q0 10 16 4 L14 8 Q0 13 -14 8z" fill="#F39200"/><circle cx="0" cy="-16" r="4.5" fill="#1F2F5C"/><path d="M0 -11 L0 0 M0 -8 L-8 -4 M0 -8 L8 -10 M0 0 L-5 4 M0 0 L5 4" stroke="#1F2F5C" stroke-width="3" stroke-linecap="round"/>
     <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="${WAVE}"/></g>
    </g>
   <g class="w-give"><path d="${RELAPSE}" fill="none" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>
    <circle r="7" fill="#B3261E"><animateMotion dur="6s" repeatCount="indefinite" path="${RELAPSE}"/></circle>
    </g></svg>
  <div class="q-wz" dir="ltr">${['المحفّز', 'الصعود', 'الذروة', 'الانحسار', 'الهدوء'].map((z, i) => `<span style="left:${[12.5, 31.25, 50, 70.3, 90.6][i]}%">${z}</span>`).join('')}</div><div class="q-wax"><span>↑ شدّة الرغبة</span><span>الزمن →</span></div>
  <p class="q-ucap" data-cap="ride">كل موجة تركبها دون أن تتصرّف بها تُضعف الارتباط بين المحفّز والسلوك (مبدأ الانطفاء). غالباً ما تنحسر الرغبة خلال دقائق.</p>
  <p class="q-ucap" data-cap="give" hidden>التصرّف بالرغبة يمنح راحة فورية، فيتعزّز السلوك (التعزيز السلبي)، وتعود الرغبة في المرّة القادمة أقوى وأسرع.</p>
  <ol class="q-usteps">${URGE.map((u, i) => `<li style="--k:${i}">${u}</li>`).join('')}</ol>
  <p class="small muted" style="margin:8px 0 0">الأساس النظري: نموذج منع الانتكاس (Marlatt & Gordon)، ومنع الانتكاس القائم على اليقظة الذهنية MBRP (Bowen وآخرون).</p></div>`;

/* 6 · toolkit (worksheets) */
const TOOLS = [['clip', 'سجلّ الأفكار'], ['bulb', 'إعادة البناء'], ['arrowdown', 'السهم الهابط'], ['flask', 'التجربة السلوكية'], ['voice', 'الناقد الداخلي'], ['cycle', 'المعتقدات البديلة'], ['compass', 'تمارين ACT']];
const tools = () => `<div class="wx-card" id="toolbox">${zb('toolbox')}<div class="q-tabs2" role="group" aria-label="الأدوات">${TOOLS.map((t, i) => `<button type="button" data-tl="${i}" aria-pressed="${!i}">${I(t[0], i ? '#6D4BC4' : '#2B4C9B', 'sm')}${t[1]}</button>`).join('')}</div>
  <div class="q-pane" data-tp="0"><p class="small muted" style="margin:0 0 8px;text-align:center">افهم.. راجع.. عدّل. جرّب الكتابة هنا (لا يُحفظ شيء ولا يُرسل).</p><div class="q-rec">${RECORD.map(r => `<label>${I(r[0], '#2B4C9B', 'sm')}<b>${r[1]}</b><input type="text" autocomplete="off"></label>`).join('')}</div></div>
  <div class="q-pane" data-tp="1" hidden><p style="text-align:center;font-weight:800;margin:0 0 8px">5 أسئلة تغيّر طريقة تفكيرك</p><div class="q-qs" id="qs">${REFRAME.map((q, i) => `<div style="transition-delay:${i * .25}s">${q}</div>`).join('')}</div></div>
  <div class="q-pane" data-tp="2" hidden><p style="text-align:center;margin:0 0 8px">لاكتشاف المعتقد الأساسي تحت الفكرة السطحية</p><div class="q-arrow" id="arw">${ARROW.map((a, i) => `${i ? I('arrowdown', '#3C6FE0', 'sm') : ''}<div class="${i === ARROW.length - 1 ? 'core' : ''}">${a}</div>`).join('')}</div></div>
  <div class="q-pane" data-tp="3" hidden><div class="q-exp">${EXPER.map(e => `<div><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div><p class="small muted" style="margin:8px 0 0">لا نُجري تجارب تعرّض لخطر حقيقي، ولا نطلب مواجهة أشخاص مؤذين.</p></div>
  <div class="q-pane" data-tp="4" hidden><p style="text-align:center;margin:0 0 8px">استبدل الصوت القاسي بصوت داعم</p><table class="q-crit" id="crit"><thead><tr><th>صوت الناقد</th><th>أثره</th><th>ردّك المتوازن</th></tr></thead><tbody>${CRITIC.map(c => `<tr><td class="c"><span>${c[0]}</span></td><td>${c[1]}</td><td class="b">${c[2]}</td></tr>`).join('')}</tbody></table></div>
  <div class="q-pane" data-tp="5" hidden><p style="text-align:center;margin:0 0 8px">اضغط على كل معتقد لترى بديله. البديل واقعي ومقنع، وليس عبارة إيجابية فارغة.</p><div class="q-alt">${ALT.map(a => `<button type="button" aria-pressed="false"><span class="f">من: ${a[0]}</span><i>←</i><span class="t">إلى: ${a[1]}</span></button>`).join('')}</div></div>
  <div class="q-pane" data-tp="6" hidden><div class="q-act"><div class="orb">${ACT.map((a, i) => { const an = -Math.PI / 2 + i * 2 * Math.PI / ACT.length; return `<div class="nd" style="left:${50 + 38 * Math.cos(an)}%;top:${50 + 38 * Math.sin(an)}%"><div>${I(a[0], a[3])}<b>${a[1]}</b>${a[2]}</div></div>`; }).join('')}</div><div class="ctr">ACT<br>القبول، فكّ الاندماج، والقيم</div></div></div>
  <p class="small muted" style="text-align:center;margin:12px 0 0">هذه نماذج من 12 ورقة عمل في الكتيّب العملي.</p></div>`;

/* 7 · regulation */
const regul = () => `<div class="wx-card"><div class="q-grid">${TECH.map(t => `<div class="q-tile q-tech" role="button" tabindex="0" aria-expanded="false">${I(t[0], t[3])}<h4>${t[1]}<small dir="ltr">${t[2]}</small></h4><div class="more"><ul>${t[4].map(x => `<li>${x}</li>`).join('')}</ul></div><span class="q-goal">الهدف: ${t[5]}</span></div>`).join('')}</div>
  <div class="q-breath"><div class="ball" id="ball">جاهز؟</div><button type="button" class="btn" id="bstart">ابدأ 3 أنفاس (شهيق 4 · زفير 6)</button></div>
  <p class="small muted" style="text-align:center;margin:10px 0 0">مهارات مساعدة، وليست علاجاً مستقلاً للصدمات.</p></div>`;

/* 8 · goals & priorities */
const plan = () => `<div class="q-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
  <div class="wx-card"><h3 style="margin:0 0 10px;display:flex;gap:8px;align-items:center">${I('target', '#E0483C')}SMARTER لتحديد أهداف التعافي</h3><div class="q-smart" id="smart">${SMART.map((s, i) => `<button type="button" aria-pressed="false" style="--c:${s[3]};transition-delay:${i * .12}s"><b>${s[0]}</b><span>${s[2]}</span><small dir="ltr">${s[1]}</small></button>`).join('')}</div><p class="small" style="margin:10px 0 0;text-align:center">هدف واقعي.. خطوة بخطوة.</p></div>
  <div class="wx-card"><h3 style="margin:0 0 10px;display:flex;gap:8px;align-items:center">${I('calendar', '#4F9A3A')}مصفوفة أيزنهاور: رتّب أولوياتك بوعي</h3><div class="q-eis" id="eis">${EISEN.map((e, i) => `<div style="--c:${e[3]};--t:${e[4]};transition-delay:${i * .2}s">${I(e[0], e[3])}<span><b>${e[1]}</b>${e[2]}</span></div>`).join('')}</div></div></div>
  <div class="wx-card" id="plan" style="margin-top:12px"><h3 style="margin:0 0 10px;display:flex;gap:8px;align-items:center">${I('clip', '#6D4BC4')}خطة التعافي العملية</h3><div class="q-plan">${PLAN.map(p => `<div>${p}</div>`).join('')}</div><div class="q-bar"><i></i></div></div>`;

/* 9 · journey */
const journey = () => `<div class="wx-card"><div class="q-ch" id="ch-j">${JOURNEY.map((s, i) => `${i ? '<span class="q-ar" aria-hidden="true">←</span>' : ''}<div class="q-st" style="--cc:${s[3]}">${I(s[0], s[3])}<b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>
  <h3 style="text-align:center;margin:18px 0 10px;display:flex;gap:8px;align-items:center;justify-content:center">${I('bulb', '#E5A11B', 'sm')}نصائح ذهبية</h3><div class="q-tips">${TIPS.map((t, i) => `<div><b>${i + 1}</b>${t}</div>`).join('')}</div></div>`;

/* 10 · safety */
const safety = () => `<div class="q-help"><div class="q-tile">${I('alert', '#E0483C')}<h4>متى تطلب المساعدة المتخصّصة؟</h4><ul>${HELP.map(h => `<li>${I('check', '#E0483C', 'sm')}${h}</li>`).join('')}</ul>
  <div class="q-sos">${I('phone', '#E0483C', 'sm')}<span>إذا شعرت بخطر على نفسك أو بأفكار إيذاء النفس، اتّصل أو توجّه فوراً إلى أقرب مركز للصحة النفسية حولك.</span></div></div>
  <div class="q-tile">${I('shield', '#2B4C9B')}<h4>دليل السلامة النفسية: نحو تجربة آمنة ومسؤولة</h4><ul>${RULES.map(h => `<li>${I('check', '#4F9A3A', 'sm')}${h}</li>`).join('')}</ul></div></div>
  <div class="q-close" style="margin-top:14px">${I('sun', '#4F9A3A', 'lg')}<p style="font-size:1.15em">ماضيك جزء من قصتك، لكنه ليس كل قصتك.</p><p class="small" style="font-weight:600">التعافي ليس محو الذاكرة، بل بناء علاقة أكثر صحة مع الذات والحياة.</p></div>`;

const NAV = [['wx-roots', 'الجذور'], ['wx-well', 'البئر'], ['wx-table', 'الجدول الشامل'], ['wx-funnel', 'القمع'], ['wx-paths', 'المسارات'], ['wx-urge', 'موجة الرغبة'], ['wx-tools', 'أوراق العمل'], ['wx-reg', 'تنظيم الانفعال'], ['wx-plan', 'الأهداف'], ['wx-journey', 'رحلة التعافي'], ['wx-safe', 'السلامة'], ['wx-gallery', 'الإنفوغرافيك']];
const page = () => `${CSS}${XCSS}<div class="wx">
<section style="padding-top:18px"><div class="wrap"><div class="wx-hero"><span class="wx-float" style="top:12px;right:6%">${I('mask', '#8A4FA8')}</span><span class="wx-float" style="bottom:12px;left:7%;animation-delay:2s">${I('kid', '#DD8A2E')}</span><span class="wx-float" style="top:34%;left:3%;animation-delay:4s">${I('brain', '#C2558A')}</span>
  <span class="tag">الدليل الشامل التفاعلي · Tabti Walid</span><h1>خريطة جروح الطفولة التفاعلية</h1><p style="margin:0 auto;max-width:38em">عشرة إنفوغرافيك في رحلة واحدة: من الجذور، إلى جدول شامل للجروح الخمسة، إلى أدوات التعافي.</p>
  <div class="chips">${NAV.map(c => `<a href="#${c[0]}" data-jump>${c[1]}</a>`).join('')}</div></div></div></section>
${sec('wx-roots', 'المرحلة 1', 'أثر البيئة الأولى في التكوين', 'نبدأ بما يحتاجه الطفل، ثم بما يحدث حين لا يجده.', roots())}
${sec('wx-well', 'المرحلة 2', 'التشريح العميق للعقل: استعارة «البئر»', 'اضغط على كل مستوى. والأفكار التلقائية تبقى ظاهرة دائماً على السطح.', well())}
${sec('wx-table', 'المرحلة 3', 'الجدول الشامل للجروح الخمسة', 'كل محتوى الجروح في جدول واحد: من الجذر، إلى الفكرة، إلى القناع، إلى الجسد والسلوك، إلى طريق التعافي.', table())}
${sec('wx-funnel', 'المرحلة 4', 'التصفية النفسية', 'الفكرة التلقائية نفسها تسلك أحد طريقين: يمين التعافي، أو يسار الحلقة المغلقة.', funnel())}
${sec('wx-paths', 'المرحلة 5', 'المسارات العلاجية المتكاملة', '', paths())}
${sec('wx-urge', 'المرحلة 6', 'ركوب موجة الرغبة', 'الرغبة موجة: تصعد، تبلغ ذروتها، ثم تنحسر. لا تحتاج أن تطيعها ولا أن تحاربها، يكفي أن تركبها.', urge())}
${sec('wx-tools', '', 'أوراق العمل التطبيقية', 'خطوة بخطوة.. لتحويل المعرفة إلى ممارسة.', tools())}
${sec('wx-reg', 'المرحلة 7', 'تقنيات تنظيم الانفعال وتخفيف التوتر', 'اضغط على أي تقنية لترى خطواتها.', regul())}
${sec('wx-plan', 'المرحلة 8', 'أهداف التعافي وأولوياته', '', plan())}
${sec('wx-journey', 'المرحلة 9', 'رحلة التعافي: من الجرح إلى القوة', '', journey())}
${sec('wx-safe', '', 'السلامة أولاً', '', safety())}
${sec('wx-gallery', '', 'الإنفوغرافيك الأصلي', 'اضغط على أي صورة لتكبيرها وقراءتها كاملة.', `<div class="q-ig">${IG.map(g => `<button type="button" data-ig="${g[0]}" data-t="${esc(g[1])}"><img src="assets/ig/${g[0]}.webp" alt="${esc(g[1])}" loading="lazy"><span>${esc(g[1])}</span></button>`).join('')}</div>`)}
<section><div class="wrap"><div class="q-sign"><img src="logo.png" alt="شعار تابتي وليد" width="64" height="66" decoding="async"><div><b>تابتي وليد — أخصائي نفسي عيادي ومعالج معرفي سلوكي</b><span dir="ltr">Tabti Walid – Cognitive Behavioral Therapist</span><small dir="ltr">@tabtiwalid.psy</small></div></div>
<p class="small muted" style="text-align:center">لغة الجروح الخمسة إطار وصفي للتأمّل الذاتي (ليز بوربو)، وليست تشخيصاً ولا بديلاً عن العلاج.</p></div></section></div>`;

V['wounds-map'] = () => T.head ? T.head('خريطة جروح الطفولة التفاعلية', '<a href="#wounds">جروح الطفولة</a> / الخريطة التفاعلية', 'جدول شامل، وبئر، وقمع، وأوراق عمل، كلها متحرّكة وتفاعلية.') + page() : page();
after['wounds-map'] = () => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const alive = el => document.body.contains(el);
  function runChain(el) { const st = [...el.querySelectorAll('.q-st')]; let i = 0; const step = () => { if (!alive(el)) return; st.forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('done', j < i); }); i = (i + 1) % (st.length + 1); if (i === 0) setTimeout(() => { st.forEach(s => s.classList.remove('on', 'done')); setTimeout(step, 500); }, 1400); else setTimeout(step, 1300); }; step(); }
  function runArrow(el) { const d = [...el.querySelectorAll('div')]; let i = 0; const step = () => { if (!alive(el)) return; d.forEach((x, j) => x.classList.toggle('on', j <= i)); i = (i + 1) % (d.length + 2); setTimeout(step, i === 0 ? 400 : 1300); }; step(); }
  const chains = { 'ch-o': 1, 'ch-up': 1, 'ch-j': 1 };
  const show = el => { el.classList.add('on'); if (chains[el.id]) runChain(el); if (el.id === 'arw') runArrow(el); };
  const io = 'IntersectionObserver' in window && !RM() ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { threshold: .2 }) : null;
  const watch = el => io ? io.observe(el) : show(el);
  $$('.wx .rv2, #mx, #fn1, #fn2, .q-ch, #paths, #smart, #eis, #plan, #urgebox').forEach(watch);
  $$('[data-zt]').forEach(b => b.onclick = () => { const t = document.getElementById(b.dataset.zt); if (!t) return; const d = +b.dataset.zd; let z = +(t.dataset.z || 1); z = d ? Math.min(1.6, Math.max(.6, Math.round((z + d * .1) * 10) / 10)) : 1; t.dataset.z = z;
    if (t.id === 'mx') t.querySelector('table').style.zoom = z; else [...t.children].forEach(c => { if (!c.classList.contains('q-zoom')) c.style.zoom = z; });
    const o = b.parentElement.querySelector('output'); if (o) o.textContent = Math.round(z * 100) + '%'; snd('tap'); });
  $$('[data-uv]').forEach(b => b.onclick = () => { const m = b.dataset.uv; $$('[data-uv]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.q-wave').dataset.mode = m; $$('[data-cap]').forEach(c => c.hidden = c.dataset.cap !== m); snd('tap'); });
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: RM() ? 'auto' : 'smooth' }); });
  /* big table */
  let lvl = 's', col = -1;
  const applyLvl = () => { $$('#mx tbody tr[data-ax]').forEach(tr => tr.hidden = lvl === 's' && !tr.hasAttribute('data-simple'));
    $$('#mx tr.q-grp').forEach(g => g.hidden = !$$(`#mx tr[data-ax][data-g="${g.dataset.g}"]`).some(tr => !tr.hidden)); card(); };
  const card = () => { const c = $('#wcard'), mx = $('#mx'); if (col < 0) { c.classList.remove('on'); mx.classList.remove('q-has-sel'); return; } const w = W[col];
    c.style.cssText = `--c:${w.c};--t:${w.t}`; c.innerHTML = `<h3>${w.n} · قناع ${w.m}</h3>` + AX.filter(a => lvl === 'd' || SIMPLE.includes(a[1])).map((a, i) => `<div class="q-wr" style="animation-delay:${i * .08}s">${I(a[2], a[3])}<div><b>${a[1]}</b><p>${a[4][col]}</p></div></div>`).join('');
    c.classList.add('on'); mx.classList.add('q-has-sel'); };
  $$('[data-lvl]').forEach(b => b.onclick = () => { lvl = b.dataset.lvl; $$('[data-lvl]').forEach(x => x.setAttribute('aria-pressed', x === b)); snd('tap'); applyLvl(); });
  $$('[data-mx]').forEach(b => b.onclick = () => { col = +b.dataset.mx; $$('[data-mx]').forEach(x => x.setAttribute('aria-pressed', x === b)); snd('tap');
    $$('#mx td').forEach(td => { const k = +td.dataset.col; td.classList.toggle('q-dim', col >= 0 && k !== col); td.classList.toggle('q-hl', col >= 0 && k === col); }); card(); });
  const def = th => { const r = AX[+th.dataset.def]; $('#axdef').innerHTML = `<b>${r[1]}:</b> ${AXDEF[r[1]] || ''}`; $$('#mx tr').forEach(tr => tr.classList.toggle('q-rowhl', tr === th.parentElement)); snd('tap'); };
  $$('#mx th[data-def]').forEach(th => { th.onclick = () => def(th); th.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); def(th); } }; });
  applyLvl();
  /* well */
  const wl = i => { const l = WELL[i], o = $('#wl-out'); o.style.setProperty('--c', l[3]); o.innerHTML = `<h3 style="margin:0">${l[0]}</h3><p class="small muted" style="margin:2px 0 8px">${l[1]}</p><p style="margin:0">${l[2]}</p>`; o.style.animation = 'none'; o.offsetWidth; o.style.animation = '';
    $$('.q-wl-btns button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.wl === i)); $$('.q-wl .q-lv').forEach(g => g.classList.toggle('on', +g.dataset.wl === i)); };
  $$('[data-wl]').forEach(b => b.onclick = () => { wl(+b.dataset.wl); snd('tap'); }); wl(2);
  /* funnel views */
  $$('[data-fv]').forEach(b => b.onclick = () => { $$('[data-fv]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-fp]').forEach(p => p.hidden = p.dataset.fp !== b.dataset.fv); snd('tap'); const f = $('#fn' + b.dataset.fv); if (f) setTimeout(() => f.classList.add('on'), 60); });
  let li = 0; const lys = $$('#fn1 .q-ly'); const lyT = setInterval(() => { if (!lys[0] || !alive(lys[0])) return clearInterval(lyT); lys.forEach((l, j) => l.classList.toggle('on', j === li)); li = (li + 1) % lys.length; }, 2200);
  /* tools */
  $$('[data-tl]').forEach(b => b.onclick = () => { const k = b.dataset.tl; $$('[data-tl]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-tp]').forEach(p => p.hidden = p.dataset.tp !== k); snd('tap');
    const p = $(`[data-tp="${k}"]`); ['#qs', '#arw', '#crit'].forEach(s => { const el = p.querySelector(s); if (el && !el.classList.contains('on')) setTimeout(() => show(el), 80); }); });
  $$('.q-alt button').forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); snd('chime'); });
  /* regulation */
  $$('.q-tech').forEach(t => { const tg = () => { t.setAttribute('aria-expanded', t.getAttribute('aria-expanded') !== 'true'); snd('tap'); }; t.onclick = tg; t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } }; });
  const bs = $('#bstart'), ball = $('#ball'); let busy = false;
  if (bs) bs.onclick = () => { if (busy) return; busy = true; let n = 0; const cyc = () => { if (!alive(ball)) return; if (n === 3) { ball.className = 'ball'; ball.textContent = 'أحسنت'; busy = false; return; }
    ball.className = 'ball in'; ball.textContent = 'شهيق… 4'; setTimeout(() => { if (!alive(ball)) return; ball.className = 'ball out'; ball.textContent = 'زفير… 6'; n++; setTimeout(cyc, 6000); }, 4000); }; cyc(); };
  $$('#smart button').forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); snd('tap'); });
  /* gallery */
  $$('[data-ig]').forEach(b => b.onclick = () => { const d = document.createElement('div'); d.className = 'wzb'; d.setAttribute('role', 'dialog');
    d.innerHTML = `<div class="t"><span></span><button type="button">إغلاق ✕</button></div><div class="s"><img alt=""></div>`; d.querySelector('span').textContent = b.dataset.t; const im = d.querySelector('img'); im.src = `assets/ig/${b.dataset.ig}.webp`; im.alt = b.dataset.t;
    const close = () => { d.remove(); document.removeEventListener('keydown', k); }, k = e => { if (e.key === 'Escape') close(); }; d.querySelector('button').onclick = close; document.addEventListener('keydown', k); document.body.appendChild(d); d.querySelector('button').focus(); });
};

/* entry point: banner on the wounds page */
const banner = `<section class="band" style="padding:6px 0 16px"><div class="wrap"><a href="#wounds-map" class="card hov" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;border-inline-start:6px solid #2B4C9B;background:linear-gradient(135deg,#EAF2FA,#F3ECF8)"><img src="assets/ig/matrix-full.webp" alt="" width="120" height="90" loading="lazy" style="border-radius:12px;flex:none;object-fit:cover;width:120px;height:90px"><div><span class="tag">جديد · تفاعلي</span><h3 style="margin:6px 0 2px">خريطة جروح الطفولة التفاعلية</h3><p class="small muted" style="margin:0">جدول شامل للجروح الخمسة بـ 11 محوراً، والبئر، والقمع، وأوراق العمل، وتقنيات تنظيم الانفعال.</p></div></a></div></section>`;
if (V.wounds) { const ow = V.wounds; V.wounds = () => { const h = ow(), i = h.indexOf('</section>'); return i < 0 ? banner + h : h.slice(0, i + 10) + banner + h.slice(i + 10); }; }
})();
