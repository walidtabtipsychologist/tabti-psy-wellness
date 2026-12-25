/* Tabti Psy Wellness — أوراق تلوين علاجية (art therapy coloring sheets): 9 original interactive SVG sheets, tap-to-fill, write-in fields mirrored into the drawing, local save, PNG + A4 print, reflection questions */
{
const T = window.TW, $ = T.$, $$ = T.$$, esc = T.esc, ic = T.ic, V = T.V, after = T.after, store = T.store;
const PAL = ['#F6B5B5', '#F9C98B', '#FBE38E', '#BFE3A5', '#9ED8C9', '#A9CBEF', '#C7B6EA', '#F2B8D6', '#E8D2B0', '#E2574C', '#F39200', '#5B9E38', '#1B5E91', '#6D2077', '#8B5E3C', '#FFFFFF'];
const INK = '#2A3042', F = "font-family=\"'IBM Plex Sans Arabic','Alexandria',Tahoma,sans-serif\"";
const n = v => Math.round(v * 10) / 10;

/* ---------- drawing helpers ---------- */
const cz = (k, d, ex = '') => `<path class="cz" data-k="${k}" d="${d}" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" ${ex}/>`;
const wrapTxt = (s, max) => { const out = []; String(s || '').split('\n').forEach(par => { let line = ''; par.split(/\s+/).filter(Boolean).forEach(w => { if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }); out.push(line); }); return out.filter((l, i, a) => l || a.length === 1); };
const tx = (x, y, s, fs = 16, w = 700, max = 99, fill = INK) => { const L = wrapTxt(s, max), lh = fs * 1.15, y0 = y - (L.length - 1) * lh / 2; return `<text x="${n(x)}" y="${n(y0)}" font-size="${fs}" font-weight="${w}" text-anchor="middle" dominant-baseline="middle" fill="${fill}" ${F} pointer-events="none">${L.map((l, i) => `<tspan x="${n(x)}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('')}</text>`; };
/* write-in text slot, refreshed from inputs */
const slot = (k, x, y, fs = 15, max = 14, lines = 3) => `<text class="tt" data-tt="${k}" data-x="${n(x)}" data-y="${n(y)}" data-fs="${fs}" data-max="${max}" data-l="${lines}" font-size="${fs}" font-weight="600" text-anchor="middle" dominant-baseline="middle" fill="#1F2F5C" ${F} pointer-events="none"></text>`;
const title = (x, y, s, fs = 40) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="900" text-anchor="middle" dominant-baseline="middle" fill="${INK}" ${F} pointer-events="none">${esc(s)}</text>`;
const heart = (x, y, s) => `M${n(x)} ${n(y + s * .9)} C${n(x - s * 1.25)} ${n(y + s * .1)} ${n(x - s * 1.05)} ${n(y - s * .95)} ${n(x - s * .45)} ${n(y - s * .9)} C${n(x - s * .15)} ${n(y - s * .88)} ${n(x)} ${n(y - s * .6)} ${n(x)} ${n(y - s * .45)} C${n(x)} ${n(y - s * .6)} ${n(x + s * .15)} ${n(y - s * .88)} ${n(x + s * .45)} ${n(y - s * .9)} C${n(x + s * 1.05)} ${n(y - s * .95)} ${n(x + s * 1.25)} ${n(y + s * .1)} ${n(x)} ${n(y + s * .9)}Z`;
const star = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + n(x + rr * Math.cos(a)) + ' ' + n(y + rr * Math.sin(a)); } return d + 'Z'; };
const circ = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const rect = (x, y, w, h, r = 10) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const cloud = (x, y, s) => `M${x - 60 * s} ${y + 20 * s}a${22 * s} ${22 * s} 0 0 1 ${10 * s} ${-40 * s}a${30 * s} ${30 * s} 0 0 1 ${50 * s} ${-14 * s}a${26 * s} ${26 * s} 0 0 1 ${44 * s} ${10 * s}a${22 * s} ${22 * s} 0 0 1 ${16 * s} ${44 * s}Z`;
const deco = (pre, pts) => pts.map((p, i) => cz(pre + i, p[0] === 'h' ? heart(p[1], p[2], p[3]) : p[0] === 's' ? star(p[1], p[2], p[3]) : cloud(p[1], p[2], p[3]))).join('');

/* ---------- the nine sheets (original drawings) ---------- */
const SHEETS = [
{ id: 'balloon', t: 'منطاد يبتعد عني', s: 'لوّن ما تريد أن تتركه يطير بعيداً عنك', i: 'wind', vb: '0 0 600 800', age: 'أطفال · مراهقون · كبار',
  inputs: [['b1', 'شيء آخر أتركه يطير'], ['b2', 'شيء آخر'], ['b3', 'شيء آخر'], ['b4', 'شيء آخر']],
  q: ['ما الشيء الذي لوّنته أولاً؟ لماذا هو؟', 'كيف سيكون يومك لو صار هذا الشيء أخفّ قليلاً؟', 'ما خطوة صغيرة تساعدك على تركه هذا الأسبوع؟'],
  draw() {
    const cx = 300, cy = 330, rx = 235, ry = 260, w = y => rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2));
    const W = ['غضب', 'خوف', 'قلق', 'توتر', 'حزن', 'إحباط', 'غيرة', 'خجل', 'ملل', 'فوضى', 'تردّد', 'كلام سلبي', 'صراخ', 'عناد', 'كسل', 'مقارنة', 'استسلام', 'سوء الظن', 'تشتّت', 'لوم الذات'];
    const R = [150, 230, 310, 390, 470], C = 5; let o = '', wi = 0;
    const xb = (j, y) => cx + w(y) * (2 * j / C - 1);
    const cell = (j, y1, y2) => { let d = ''; for (let s = 0; s <= 6; s++) { const y = y1 + (y2 - y1) * s / 6; d += (s ? 'L' : 'M') + n(xb(j, y)) + ' ' + n(y); } for (let s = 6; s >= 0; s--) { const y = y1 + (y2 - y1) * s / 6; d += 'L' + n(xb(j + 1, y)) + ' ' + n(y); } return d + 'Z'; };
    const top = y1 => { let d = `M${n(xb(0, y1))} ${y1}`; for (let s = 0; s <= 20; s++) { const a = Math.PI + Math.PI * s / 20, y = cy + ry * Math.sin(a) * 1, x = cx + rx * Math.cos(a); if (y <= y1) d += `L${n(x)} ${n(y)}`; } return d + `L${n(xb(C, y1))} ${y1}Z`; };
    o += cz('cap', top(R[0]));
    for (let r = 0; r < R.length - 1; r++) for (let j = 0; j < C; j++) { const k = 'c' + r + j, ym = (R[r] + R[r + 1]) / 2, xm = (xb(j, ym) + xb(j + 1, ym)) / 2, cw = 2 * w(ym) / C; o += cz(k, cell(j, R[r], R[r + 1])) + tx(xm, ym, W[wi++], cw < 75 ? 14 : 16, 800, 6); }
    const yb = 540; for (let j = 0; j < 4; j++) { const ym = (R[4] + yb) / 2; o += cz('e' + j, (() => { let d = ''; const X = (jj, y) => cx + w(y) * (2 * jj / 4 - 1); for (let s = 0; s <= 6; s++) { const y = R[4] + (yb - R[4]) * s / 6; d += (s ? 'L' : 'M') + n(X(j, y)) + ' ' + n(y); } for (let s = 6; s >= 0; s--) { const y = R[4] + (yb - R[4]) * s / 6; d += 'L' + n(X(j + 1, y)) + ' ' + n(y); } return d + 'Z'; })()) + slot('b' + (j + 1), (cx + w(ym) * (2 * j / 4 - 1) + cx + w(ym) * (2 * (j + 1) / 4 - 1)) / 2, ym, 12, 7, 2); }
    const bw = w(yb); o += `<path d="M${n(cx - bw)} ${yb}L250 640M${n(cx + bw)} ${yb}L350 640M${cx - 30} ${yb}L275 640M${cx + 30} ${yb}L325 640" stroke="${INK}" stroke-width="2.4" fill="none"/>`;
    o += cz('basket', 'M238 640H362L352 720Q300 732 248 720Z') + `<path d="M243 666H357M246 692H354M270 640L268 724M300 640V728M330 640L332 724" stroke="${INK}" stroke-width="1.6" fill="none" pointer-events="none"/>`;
    o += deco('d', [['k', 120, 760, .9], ['k', 520, 730, .8], ['h', 70, 230, 22], ['h', 540, 230, 22], ['s', 60, 90, 22], ['s', 545, 80, 22], ['s', 60, 640, 18], ['s', 545, 600, 18]]);
    return title(300, 46, this.t) + o;
  } },
{ id: 'jar', t: 'أحلى أقوالي', s: 'اكتب في كل حلوى جملة طيبة تقولها لنفسك، ثم لوّنها', i: 'heart', vb: '0 0 600 760', age: 'أطفال · مراهقون · كبار',
  inputs: Array.from({ length: 11 }, (_, i) => ['j' + i, 'جملة ' + (i + 1), ['أنا أستحق الاحترام', 'أتعلّم من أخطائي', 'أنا لطيف مع نفسي', 'أحاول وهذا يكفي', 'لي حقّ أن أرتاح', 'أنا قادر على خطوة صغيرة', 'مشاعري مفهومة', 'أطلب المساعدة بشجاعة', 'أنا أكثر من خطئي', 'أفتخر بمحاولتي', 'أنا أهمّ من الكمال'][i]]),
  q: ['أيّ جملة كانت الأسهل في الكتابة؟ وأيّها الأصعب؟', 'من يقول لك جملاً مشابهة في حياتك؟', 'ضع الورقة في مكان تراه كل صباح، واقرأ جملة واحدة يومياً.'],
  draw() {
    let o = cz('jar', 'M150 210Q110 230 108 300V650Q108 712 170 712H430Q492 712 492 650V300Q490 230 450 210Z') + cz('lid', 'M140 130Q140 104 166 104H434Q460 104 460 130V172Q460 196 434 198H166Q140 196 140 172Z') + cz('cloth', 'M128 196Q300 176 472 196L486 232Q462 246 440 232Q418 250 396 232Q374 250 352 232Q330 250 308 232Q286 250 264 232Q242 250 220 232Q198 250 176 232Q154 250 128 232L114 232Z');
    o += cz('tag', 'M330 236L372 236L380 280L338 286Z') + `<path d="M300 210Q330 236 350 236" stroke="${INK}" stroke-width="2" fill="none"/>` + cz('bow1', 'M300 205Q262 176 246 206Q262 232 300 210Z') + cz('bow2', 'M300 205Q338 176 354 206Q338 232 300 210Z') + cz('knot', circ(300, 207, 10));
    const P = [[205, 300], [395, 300], [160, 400], [300, 400], [440, 400], [160, 500], [300, 500], [440, 500], [160, 610], [300, 610], [440, 610]];
    P.forEach(([x, y], i) => { const rx = 58, ry = 38; o += cz('wl' + i, `M${x - rx + 4} ${y}L${x - rx - 22} ${y - 22}Q${x - rx - 30} ${y} ${x - rx - 22} ${y + 22}Z`) + cz('wr' + i, `M${x + rx - 4} ${y}L${x + rx + 22} ${y - 22}Q${x + rx + 30} ${y} ${x + rx + 22} ${y + 22}Z`) + cz('cd' + i, `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`) + slot('j' + i, x, y, 12.5, 11, 3); });
    o += title(300, 150, this.t, 36) + deco('d', [['h', 60, 380, 24], ['h', 540, 380, 24], ['s', 60, 220, 18], ['s', 540, 220, 18], ['s', 50, 600, 14], ['s', 550, 600, 14]]);
    return o;
  } },
{ id: 'gratitude', t: 'صندوق الامتنان', s: 'لوّن ما تشعر بالامتنان له، وأضف أشياءك في القلوب الفارغة', i: 'heart', vb: '0 0 600 800', age: 'أطفال · مراهقون · كبار',
  inputs: [['g1', 'أنا ممتن لـ…'], ['g2', 'أنا ممتن لـ…'], ['g3', 'أنا ممتن لـ…'], ['g4', 'أنا ممتن لـ…'], ['gt', 'على البطاقة: أنا ممتن لـ…']],
  q: ['ما الشيء البسيط الذي لاحظته اليوم ولم تكن تنتبه له؟', 'من الشخص الذي تريد أن تشكره هذا الأسبوع؟', 'جرّب أن تكتب 3 أشياء ممتن لها كل مساء لمدة أسبوع، ولاحظ ما يتغيّر.'],
  draw() {
    let o = cz('banner', 'M120 36H480L462 70L480 104H120L138 70Z') + title(300, 72, this.t, 38);
    o += cz('lid', 'M90 250L130 170H470L510 250Z') + cz('back', 'M110 250H490V330H110Z');
    const rows = [['صحتي', 'عائلتي', 'أصدقائي'], ['الماء', 'الطعام', 'الأمان', 'تعلّمي', 'بيتي'], ['دعمي', 'أحلامي', 'هواياتي', 'وقتي', 'الطبيعة'], ['حياتي', 'من يحبونني', 'لطف الآخرين', 'البساطة', 'فرص جديدة']];
    const Y = [260, 340, 420, 500];
    rows.forEach((r, ri) => { const s = ri ? 40 : 50, gap = ri ? 92 : 128, x0 = 300 + (r.length - 1) * gap / 2; r.forEach((wd, j) => { const x = x0 - j * gap; o += cz('h' + ri + j, heart(x, Y[ri], s)) + tx(x, Y[ri] - 2, wd, ri ? 14 : 17, 800, 7); }); });
    [0, 1, 2, 3].forEach(j => { const x = 438 - j * 92; o += cz('hb' + j, heart(x, 580, 40)) + slot('g' + (j + 1), x, 578, 12, 8, 2); });
    o += cz('box', 'M90 600H510L490 760H110Z') + cz('card', 'M240 640H360V730H240Z') + `<path d="M300 600V640" stroke="${INK}" stroke-width="2"/>` + slot('gt', 300, 685, 12, 10, 3) + `<text x="300" y="656" font-size="13" font-weight="800" text-anchor="middle" fill="${INK}" ${F}>أنا ممتن لـ</text>`;
    o += deco('d', [['h', 140, 680, 14], ['h', 460, 680, 14], ['s', 180, 730, 12], ['s', 420, 730, 12], ['s', 55, 160, 20], ['s', 545, 160, 20]]);
    return o;
  } },
{ id: 'tree', t: 'أين أنا على شجرتي؟', s: 'تأمّل المحطات على الشجرة، ولوّن المحطة التي تشبه موقعك الآن', i: 'leaf', vb: '0 -40 600 840', age: 'مراهقون · كبار',
  inputs: [['tw', 'لماذا اخترت هذه المحطة؟'], ['tn', 'إلى أيّ محطة أريد أن أصل؟ وما خطوتي الأولى؟']],
  q: ['ما الذي يجعلك في هذه المحطة الآن؟', 'من يمكن أن يساعدك على الانتقال إلى المحطة التي تريدها؟', 'هل كنت في محطة مختلفة قبل سنة؟ ما الذي تغيّر؟'],
  draw() {
    let o = title(300, -8, this.t, 36);
    [[300, 230, 150], [175, 300, 95], [425, 300, 95], [215, 170, 80], [385, 170, 80], [300, 130, 85], [140, 400, 70], [460, 400, 70]].forEach((c, i) => { o += cz('cr' + i, circ(c[0], c[1], c[2])); });
    o += cz('trunk', 'M270 700Q280 560 268 470Q240 420 190 400L200 388Q252 404 280 440Q290 380 270 320L292 316Q306 380 300 430Q320 392 370 380L376 394Q330 412 318 462Q312 560 330 700Z');
    o += cz('ground', 'M30 700Q300 670 570 700V760H30Z') + cz('root1', 'M272 700Q240 720 200 726L206 734Q250 732 286 712Z') + cz('root2', 'M326 700Q360 720 400 726L394 734Q350 732 314 712Z');
    const ST = [['جذور: أبحث عن أمان', 300, 735], ['أتسلّق ببطء', 300, 600], ['أستريح قليلاً', 210, 420], ['أشعر بالوحدة', 140, 330], ['مع من أحب', 300, 300], ['أستكشف وأتعلّم', 460, 330], ['أنظر للأمام', 395, 420], ['أتحدّى نفسي', 200, 175], ['أحتفل بخطوتي', 300, 110], ['أحتاج يداً', 400, 175]];
    ST.forEach(([t, x, y], i) => { o += cz('st' + i, rect(x - 62, y - 19, 124, 38, 19), 'stroke-width="2"') + `<circle cx="${x + 50}" cy="${y}" r="13" fill="#fff" stroke="${INK}" stroke-width="1.8" pointer-events="none"/>` + tx(x + 50, y + 1, String(i + 1), 13, 900) + tx(x - 10, y + 1, t, 12.5, 800, 13); });
    o += cz('sign', 'M440 520H570V640H440Z') + `<path d="M505 640V700" stroke="${INK}" stroke-width="4"/>` + tx(505, 580, 'المحطة التي تشبهني الآن رقم: ……', 13, 800, 12);
    o += deco('d', [['k', 90, 90, .7], ['k', 520, 70, .7], ['s', 50, 560, 14], ['h', 70, 640, 16]]);
    return o;
  } },
{ id: 'passport', t: 'جواز سفر إلى نفسي', s: 'لوّن الأختام التي تريد أن تكتسبها في رحلتك نحو الأفضل', i: 'compass', vb: '0 0 900 620', age: 'أطفال · مراهقون',
  inputs: [['pn', 'الاسم'], ['pd', 'تاريخ الانطلاق', 'اليوم']],
  q: ['أيّ ختم تريد أن تبدأ به هذا الأسبوع؟', 'متى استعملت إحدى هذه المهارات مؤخراً، ولو قليلاً؟', 'من يساعدك في رحلتك؟'],
  draw() {
    let o = cz('cover', 'M20 30H880V600H20Z', 'rx="20"') + `<path d="M450 30V600" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>`;
    o += title(670, 70, this.t, 34) + cz('photo', 'M560 110H780V250H560Z') + cz('mnt', 'M570 240L630 160L670 205L700 175L770 240Z') + cz('sun', circ(720, 150, 20));
    o += cz('data', 'M520 280H820V560H520Z') + tx(670, 305, 'بيانات المسافر', 18, 900);
    [['الاسم:', 'pn', 350], ['الوجهة: نسخة أفضل من نفسي', '', 400], ['تاريخ الانطلاق:', 'pd', 450], ['مدة الرحلة: مدى الحياة', '', 495], ['المحاولات: غير محدودة', '', 535]].forEach(([l, k, y]) => { o += `<text x="805" y="${y}" font-size="15" font-weight="700" direction="rtl" text-anchor="start" fill="${INK}" ${F}>${esc(l)}</text>`; if (k) o += slot(k, 615, y, 15, 12, 1) + `<path d="M535 ${y + 12}H700" stroke="${INK}" stroke-dasharray="3 4"/>`; });
    const SK = ['مساعدة الآخرين', 'الثقة بقدراتي', 'الاعتذار حين أخطئ', 'التعبير عن مشاعري بأدب', 'الشجاعة أمام مخاوفي', 'التفكير قبل الكلام', 'احترام مشاعر الآخرين', 'التحكّم في غضبي', 'الصبر عند الصعوبة', 'التعلّم من أخطائي', 'طلب المساعدة', 'حلّ المشكلات بهدوء', 'الإصغاء للآخرين', 'عدم الاستسلام', 'تحمّل المسؤولية', 'قرارات حكيمة', 'التسامح', 'الوفاء بوعدي', 'الفرح لنجاح غيري', 'احترام نفسي', 'المحاولة من جديد', 'كلمات لطيفة', 'تقبّل الخسارة', 'أوقات راحة'];
    SK.forEach((s, i) => { const c = i % 4, r = Math.floor(i / 4), x = 380 - c * 100, y = 85 + r * 88; o += cz('sk' + i, circ(x, y, 40), 'stroke-dasharray="5 3"') + `<circle cx="${x}" cy="${y}" r="33" fill="none" stroke="${INK}" stroke-width="1.2" pointer-events="none"/>` + tx(x, y, s, 11.5, 800, 9); });
    return o;
  } },
{ id: 'umbrella', t: 'مظلّة الأمان', s: 'لوّن ما يحميك من مطر الخوف والإزعاج، ولوّن القطرات التي تزعجك', i: 'shield', vb: '0 0 600 800', age: 'أطفال · مراهقون · كبار',
  inputs: [['u1', 'حماية أخرى لي'], ['u2', 'حماية أخرى لي']],
  q: ['أيّ قطرة مطر تزعجك أكثر هذه الأيام؟', 'ما أقوى ثلاث حمايات في مظلّتك؟', 'ما الحماية التي تريد أن تضيفها أو تقوّيها؟'],
  draw() {
    let o = cz('cl', cloud(300, 70, 1.6)) + title(300, 64, this.t, 36);
    const D = ['خوف', 'إزعاج', 'توتّر', 'ضغط', 'إرباك', 'كلام مؤذٍ', 'وحدة', 'خيبة', 'تعب', 'إحباط', 'مقارنة'];
    const DP = [[520, 150], [440, 140], [360, 140], [290, 150], [215, 140], [140, 140], [70, 160], [110, 215], [540, 215], [470, 210], [45, 270]];
    DP.forEach(([x, y], i) => { o += cz('dr' + i, `M${x} ${y - 34}Q${x + 30} ${y} ${x + 30} ${y + 12}A30 30 0 0 1 ${x - 30} ${y + 12}Q${x - 30} ${y} ${x} ${y - 34}Z`) + tx(x, y + 10, D[i], 12, 800, 6); });
    const cx = 300, cy = 560, RR = [80, 140, 190, 240, 285], NS = [3, 4, 5, 6, 7];
    const W = ['الهدوء', 'الدعاء', 'أهلي', 'الراحة', 'النوم', 'الاحتواء', 'حدودي', 'قول «لا»', 'المشي', 'القراءة', 'التنفس العميق', 'التأمّل', 'الكتابة', 'الرسم', 'الموسيقى', 'الاسترخاء', 'مكان آمن', 'البيت', 'الطبيعة', 'الأمل', 'الامتنان'];
    let wi = 0, o2 = '';
    const ring = (r1, r2, a1, a2) => `M${n(cx + r1 * Math.cos(a1))} ${n(cy + r1 * Math.sin(a1))}A${r1} ${r1} 0 0 1 ${n(cx + r1 * Math.cos(a2))} ${n(cy + r1 * Math.sin(a2))}L${n(cx + r2 * Math.cos(a2))} ${n(cy + r2 * Math.sin(a2))}A${r2} ${r2} 0 0 0 ${n(cx + r2 * Math.cos(a1))} ${n(cy + r2 * Math.sin(a1))}Z`;
    o2 += cz('core', `M${cx - 80} ${cy}A80 80 0 0 1 ${cx + 80} ${cy}Z`) + tx(cx, cy - 34, 'أنا', 18, 900);
    for (let r = 1; r < RR.length; r++) { const k = NS[r]; for (let j = 0; j < k; j++) { const a1 = Math.PI + Math.PI * j / k, a2 = Math.PI + Math.PI * (j + 1) / k, am = (a1 + a2) / 2, rm = (RR[r - 1] + RR[r]) / 2; o2 += cz('u' + r + j, ring(RR[r - 1], RR[r], a1, a2)); const word = W[wi++]; if (word) o2 += tx(cx + rm * Math.cos(am), cy + rm * Math.sin(am), word, r === 4 ? 11 : 12.5, 800, r === 4 ? 6 : 7); else o2 += slot('u' + (wi - W.length), cx + rm * Math.cos(am), cy + rm * Math.sin(am), 11.5, 7, 2); } }
    o += o2 + `<path d="M${cx - 285} ${cy}Q${cx - 262} ${cy + 24} ${cx - 238} ${cy}Q${cx - 214} ${cy + 24} ${cx - 190} ${cy}Q${cx - 166} ${cy + 24} ${cx - 142} ${cy}Q${cx - 118} ${cy + 24} ${cx - 94} ${cy}Q${cx - 70} ${cy + 24} ${cx - 46} ${cy}Q${cx - 22} ${cy + 24} ${cx} ${cy}Q${cx + 22} ${cy + 24} ${cx + 46} ${cy}Q${cx + 70} ${cy + 24} ${cx + 94} ${cy}Q${cx + 118} ${cy + 24} ${cx + 142} ${cy}Q${cx + 166} ${cy + 24} ${cx + 190} ${cy}Q${cx + 214} ${cy + 24} ${cx + 238} ${cy}Q${cx + 262} ${cy + 24} ${cx + 285} ${cy}" fill="#fff" stroke="${INK}" stroke-width="2.4"/>`;
    o += cz('handle', `M${cx - 6} ${cy + 14}V730Q${cx - 6} 770 ${cx - 40} 770Q${cx - 74} 770 ${cx - 74} 736H${cx - 62}Q${cx - 62} 758 ${cx - 40} 758Q${cx + 6} 758 ${cx + 6} 730V${cy + 14}Z`) + cz('tip', circ(cx, cy - 292, 9));
    o += deco('d', [['h', 470, 740, 18], ['s', 520, 700, 16], ['s', 90, 700, 16], ['h', 150, 750, 14]]);
    return o;
  } },
{ id: 'magnifier', t: 'تحت المكبّرة', s: 'لنكتشف معاً… ماذا يحدث بداخلي؟', i: 'search', vb: '0 0 600 800', age: 'أطفال · مراهقون · كبار',
  inputs: [['m1', 'مشاعري'], ['m2', 'أفكاري'], ['m3', 'ما أحتاجه'], ['m4', 'ما يساعدني']],
  q: ['هل لاحظت علاقة بين أفكارك ومشاعرك؟', 'من يستطيع أن يلبّي جزءاً مما تحتاجه؟', 'اختر شيئاً واحداً «يساعدك» وجرّبه اليوم.'],
  draw() {
    const cx = 300, cy = 385, R = 225;
    let o = cz('rim', circ(cx, cy, R + 26)) + cz('ribbon', 'M80 22H520L500 60L520 98H80L100 60Z') + title(300, 62, this.t, 38);
    const q = (a1, a2) => `M${cx} ${cy}L${n(cx + R * Math.cos(a1))} ${n(cy + R * Math.sin(a1))}A${R} ${R} 0 0 1 ${n(cx + R * Math.cos(a2))} ${n(cy + R * Math.sin(a2))}Z`;
    const Q = [['m1', 'مشاعري', -Math.PI / 2, 0, 1], ['m2', 'أفكاري', Math.PI, 1.5 * Math.PI, -1], ['m3', 'ما أحتاجه', 0, Math.PI / 2, 1], ['m4', 'ما يساعدني', Math.PI / 2, Math.PI, -1]];
    Q.forEach(([k, l, a1, a2, sx]) => { const am = (a1 + a2) / 2, x = cx + R * .52 * Math.cos(am), y = cy + R * .52 * Math.sin(am); o += cz('q' + k, q(a1, a2)) + tx(x, y - 62, l + ':', 19, 900) + slot(k, x, y + 6, 13, 13, 5); });
    o += cz('mid', heart(cx, cy, 22)) + cz('handle', `M${cx - 160} ${cy + 175}L${cx - 250} ${cy + 330}Q${cx - 262} ${cy + 356} ${cx - 236} ${cy + 368}Q${cx - 212} ${cy + 378} ${cx - 198} ${cy + 352}L${cx - 120} ${cy + 200}Z`);
    o += deco('d', [['s', 70, 560, 16], ['s', 530, 600, 18], ['s', 520, 700, 12], ['k', 90, 210, .7]]);
    return o;
  } },
{ id: 'invoice', t: 'فاتورة يومي', s: 'ما الذي أخذ من طاقتي؟ وما الذي أعطاني طاقة؟', i: 'doc', vb: '0 0 600 820', age: 'مراهقون · كبار',
  inputs: [['v1', 'أشياء استهلكت طاقتي'], ['v2', 'أشياء شحنت طاقتي'], ['v3', 'ماذا سأفعل غداً بشكل مختلف؟']],
  q: ['لوّن خانات البطارية: كم بقي من طاقتك اليوم؟', 'هل يتكرّر شيء في قائمة «استهلك طاقتي» كل يوم؟', 'كيف تضيف شيئاً صغيراً من قائمة «شحنني» إلى غدك؟'],
  draw() {
    let zig = 'M80 120'; for (let x = 80; x < 520; x += 20) zig += `L${x + 10} 108L${x + 20} 120`; zig += 'V760'; for (let x = 520; x > 80; x -= 20) zig += `L${x - 10} 772L${x - 20} 760`; zig += 'Z';
    let o = title(300, 50, this.t, 42) + cz('paper', zig);
    const sec = (y, l, k, bat) => { let s = cz('hd' + k, rect(110, y, 380, 44, 16)) + tx(bat ? 360 : 300, y + 23, l, 17, 900); if (bat) { s += `<rect x="128" y="${y + 11}" width="92" height="24" rx="5" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="220" y="${y + 17}" width="6" height="12" fill="${INK}"/>`; for (let i = 0; i < 4; i++) s += cz('bt' + k + i, `M${132 + i * 22} ${y + 15}h19v16h-19Z`, 'stroke-width="1.4"'); } s += cz('bx' + k, rect(110, y + 54, 380, 120, 10)); for (let i = 1; i < 4; i++) s += `<path d="M122 ${y + 54 + i * 30}H478" stroke="#9AB6D0" stroke-width="1.2" pointer-events="none"/>`; return s + slot(k, 300, y + 114, 14, 40, 4); };
    o += sec(150, 'أشياء استهلكت طاقتي', 'v1', 1) + sec(350, 'أشياء شحنت طاقتي', 'v2', 1) + sec(550, 'ماذا سأفعل غداً بشكل مختلف؟', 'v3', 0);
    o += cz('stamp', rect(300, 712, 180, 40, 20)) + tx(390, 733, 'أنا أتعلّم من يومي', 15, 900);
    for (let i = 0; i < 18; i++) o += `<rect x="${110 + i * 8}" y="716" width="${i % 3 ? 3 : 5}" height="34" fill="${INK}"/>`;
    return o + deco('d', [['s', 50, 160, 14], ['s', 552, 460, 14], ['h', 40, 600, 14]]);
  } },
{ id: 'control', t: 'دائرة سيطرتي', s: 'اضغط على كل بطاقة: مرّة = داخل سيطرتي (أخضر)، مرّتين = خارجها (برتقالي)', i: 'target', vb: '0 0 600 760', age: 'أطفال · مراهقون · كبار', cycle: true,
  inputs: [['cs', 'خطوة أستطيع اتّخاذها اليوم']],
  key: { in: [0, 1, 4, 5, 8, 9, 12, 13], out: [2, 3, 6, 7, 10, 11, 14, 15] },
  q: ['أين تذهب أغلب طاقتك: داخل الدائرة أم خارجها؟', 'ما الشيء الخارج عن سيطرتك الذي تحاول التحكّم فيه كثيراً؟', 'ركّز هذا الأسبوع على بند واحد من داخل الدائرة.'],
  draw() {
    let o = title(300, 40, this.t, 40) + tx(300, 82, 'ما أستطيع التأثير فيه، وما هو خارج سيطرتي', 16, 700);
    o += cz('cin', circ(450, 230, 125)) + cz('cout', circ(150, 230, 125)) + tx(450, 140, 'داخل سيطرتي', 20, 900) + tx(150, 140, 'خارج سيطرتي', 20, 900);
    o += `<g class="cnt"><text class="cn-in" x="450" y="240" font-size="44" font-weight="900" text-anchor="middle" fill="#5B9E38" ${F}>0</text><text class="cn-out" x="150" y="240" font-size="44" font-weight="900" text-anchor="middle" fill="#F39200" ${F}>0</text></g>`;
    o += tx(300, 395, 'أفكّر وأصنّف', 24, 900);
    const CH = ['جهدي', 'اختياراتي', 'رأي الآخرين', 'الطقس', 'كلامي', 'ردّة فعلي', 'الماضي', 'تصرّفات الآخرين', 'أهدافي', 'طلب المساعدة', 'نتيجة المباراة', 'أخطاء غيري', 'تنظيم وقتي', 'دراستي', 'تغيّر الخطط', 'قواعد المدرسة'];
    CH.forEach((c, i) => { const col = i % 4, r = Math.floor(i / 4), x = 502 - col * 135, y = 440 + r * 58; o += cz('ch' + i, rect(x - 64, y - 22, 128, 44, 12), `data-cy="1" data-i="${i}"`) + tx(x, y + 1, c, 15, 800, 14); });
    o += tx(300, 690, 'خطوة أستطيع اتّخاذها اليوم:', 18, 900) + `<path d="M80 735H520" stroke="${INK}" stroke-dasharray="4 4"/>` + slot('cs', 300, 722, 15, 44, 1);
    return o;
  } }
];

/* ---------- wound therapy diagrams (link + colour) ---------- */
const WC = { rej: '#6D2077', aba: '#5B9E38', hum: '#F39200', bet: '#1B5E91', inj: '#F39200' };
const W5 = [['rej', 'جرح الرفض'], ['aba', 'جرح الهجر'], ['hum', 'جرح الإذلال'], ['bet', 'جرح الخيانة'], ['inj', 'جرح الظلم']];
function twoCol(o, R, L, sub) {
  let g = title(300, 44, o.t, 34) + tx(300, 90, sub, 15, 700, 60);
  g += tx(475, 138, o.hr, 16, 900, 20) + tx(125, 138, o.hl, 16, 900, 20);
  R.forEach(([k, t, c], i) => { const y = 160 + i * 112; g += cz('n' + k, rect(390, y, 175, 74, 16), `data-n="${k}" data-ax="390" data-ay="${y + 37}"`) + (c ? `<circle cx="545" cy="${y + 16}" r="7" fill="${c}" pointer-events="none"/>` : '') + tx(477, y + 38, t, 15.5, 800, 13) + `<circle cx="390" cy="${y + 37}" r="6" fill="#fff" stroke="${INK}" stroke-width="2" pointer-events="none"/>`; });
  L.forEach(([k, t], i) => { const y = 160 + i * 112; g += cz('n' + k, rect(35, y, 175, 74, 16), `data-n="${k}" data-ax="210" data-ay="${y + 37}"`) + tx(122, y + 38, t, 14, 800, 15) + `<circle cx="210" cy="${y + 37}" r="6" fill="#fff" stroke="${INK}" stroke-width="2" pointer-events="none"/>`; });
  return g + tx(300, 738, o.foot, 14, 700, 60) + `<path d="M90 778H510" stroke="${INK}" stroke-dasharray="4 4"/>` + slot(o.slot, 300, 764, 14, 50, 1);
}
SHEETS.push(
{ id: 'wmask', t: 'ربط الجرح بقناعه', s: 'اضغط على جرح ثم على القناع الذي يحميه لترسم خطاً بينهما، ثم لوّن', i: 'link', vb: '0 0 600 800', age: 'مراهقون · كبار', link: true, wound: true,
  hr: 'الجرح', hl: 'القناع', foot: 'الجرح الذي أشعر أنه يتكلّم فيّ أكثر:', slot: 'wm1',
  inputs: [['wm1', 'الجرح الذي يتكلّم فيّ أكثر']],
  key: [['rej', 'm1'], ['aba', 'm3'], ['hum', 'm5'], ['bet', 'm0'], ['inj', 'm2']],
  keyTxt: 'الرفض ← الهارب · الهجر ← المتعلّق · الإذلال ← المضحّي · الخيانة ← المسيطر · الظلم ← الصارم',
  q: ['متى لبست هذا القناع آخر مرة؟ ماذا كان يحميك منه؟', 'ماذا يكلّفك هذا القناع اليوم في علاقاتك؟', 'ما خطوة صغيرة تجرّب فيها أن تخلعه قليلاً، في مكان آمن؟'],
  draw() { return twoCol(this, W5.map(([k, t]) => [k, t, WC[k]]), [['m0', 'المسيطر'], ['m1', 'الهارب'], ['m2', 'الصارم'], ['m3', 'المتعلّق'], ['m5', 'المضحّي']], 'كل جرح يصنع قناعاً ليحمينا من الألم'); } },
{ id: 'wneed', t: 'من الجرح إلى الحاجة', s: 'اربط كل جرح بالحاجة العاطفية التي لم تُلبَّ، ثم لوّن الحاجة التي تريد أن تعتني بها', i: 'heart', vb: '0 0 600 800', age: 'مراهقون · كبار', link: true, wound: true,
  hr: 'الجرح', hl: 'الحاجة غير الملبّاة', foot: 'كيف ألبّي هذه الحاجة لنفسي هذا الأسبوع؟', slot: 'wn1',
  inputs: [['wn1', 'كيف ألبّي حاجتي هذا الأسبوع؟']],
  key: [['rej', 'd1'], ['aba', 'd3'], ['hum', 'd4'], ['bet', 'd0'], ['inj', 'd2']],
  keyTxt: 'الرفض ← الانتماء والقبول · الهجر ← الأمان والحضور · الإذلال ← الكرامة والاحترام · الخيانة ← الثقة والوفاء · الظلم ← الدفء والعدل',
  q: ['أيّ حاجة شعرت أنها كانت ناقصة في طفولتك أكثر؟', 'من يلبّي جزءاً من هذه الحاجة في حياتك الآن؟', 'كيف تكون أنت «الراشد الحنون» الذي يلبّيها لنفسك؟'],
  draw() { return twoCol(this, W5.map(([k, t]) => [k, t, WC[k]]), [['d0', 'الثقة والوعود الموفاة'], ['d1', 'الانتماء والقبول كما أنا'], ['d2', 'الدفء والمرونة والعدل'], ['d3', 'الأمان والحضور الثابت'], ['d4', 'الكرامة والاحترام']], 'وراء كل جرح حاجة طبيعية لم تجد من يلبّيها'); } },
{ id: 'wheal', t: 'جسر التعافي: من القناع إلى القوة', s: 'اربط كل قناع بالقوة التي تنمو حين يهدأ الجرح، ولوّن الجسر خطوة بخطوة', i: 'leaf', vb: '0 0 600 800', age: 'مراهقون · كبار', link: true, wound: true,
  hr: 'القناع اليوم', hl: 'القوة التي أبنيها', foot: 'أول خطوة أعبر بها الجسر:', slot: 'wh1',
  inputs: [['wh1', 'أول خطوة أعبر بها الجسر']],
  key: [['k1', 'h2'], ['k3', 'h0'], ['k5', 'h4'], ['k0', 'h1'], ['k2', 'h3']],
  keyTxt: 'الهارب ← الحضور · المتعلّق ← الأمان الداخلي · المضحّي ← الحدود · المسيطر ← الثقة المرنة · الصارم ← الدفء',
  q: ['أيّ قوة تشعر أنها بدأت تنمو فيك فعلاً؟', 'ما الذي يساعدك على عبور الجسر حين يتألّم الجرح؟', 'من يمكن أن يمشي معك على هذا الجسر؟'],
  draw() { let g = twoCol(this, [['k1', 'الهارب', WC.rej], ['k3', 'المتعلّق', WC.aba], ['k5', 'المضحّي', WC.hum], ['k0', 'المسيطر', WC.bet], ['k2', 'الصارم', WC.inj]], [['h0', 'أمان داخلي واستقلالية'], ['h1', 'ثقة مرنة وتفويض'], ['h2', 'حضور: لي حقّ أن أكون'], ['h3', 'دفء و«جيد بما يكفي»'], ['h4', 'حدود و«لا» محترمة']], 'القناع حماية قديمة… والقوة طريقة جديدة لحماية نفسك');
    for (let i = 0; i < 6; i++) g += cz('pl' + i, rect(232 + i * 23, 700, 20, 12, 3), 'stroke-width="1.6"'); return g; } },
{ id: 'wcycle', t: 'حلقة جرحي… وكيف أكسرها', s: 'لوّن كل مرحلة واكتب ما يحدث فيك، ثم اكتب في الوسط خطوة تكسر الحلقة', i: 'compass', vb: '0 0 600 800', age: 'مراهقون · كبار', wound: true,
  inputs: [['c1', 'موقف يوقظ الجرح'], ['c2', 'الشعور'], ['c3', 'الفكرة التلقائية'], ['c4', 'القناع / ما أفعله'], ['c5', 'النتيجة'], ['c6', 'كيف يتقوّى الجرح؟'], ['c0', 'خطوة تكسر الحلقة']],
  q: ['أيّ مرحلة تلاحظها أسرع: الشعور أم الفكرة أم السلوك؟', 'أين يمكنك أن تتوقّف وتختار استجابة مختلفة؟', 'جرّب الخطوة التي كتبتها في الوسط مرة واحدة هذا الأسبوع، وسجّل ما حدث.'],
  draw() {
    const cx = 300, cy = 420, R = 250, r0 = 105, L = ['موقف يوقظ الجرح', 'الشعور', 'الفكرة التلقائية', 'القناع: ما أفعله', 'النتيجة', 'الجرح يتقوّى'];
    let g = title(300, 50, this.t, 32) + tx(300, 100, 'الجرح القديم يعيد نفسه في حلقة… والوعي بها أول باب للخروج', 15, 700, 60);
    for (let i = 0; i < 6; i++) { const a1 = -Math.PI / 2 + i * Math.PI / 3 + .04, a2 = a1 + Math.PI / 3 - .08, am = (a1 + a2) / 2, P = (r, a) => `${n(cx + r * Math.cos(a))} ${n(cy + r * Math.sin(a))}`;
      g += cz('cy' + i, `M${P(r0, a1)}L${P(R, a1)}A${R} ${R} 0 0 1 ${P(R, a2)}L${P(r0, a2)}A${r0} ${r0} 0 0 0 ${P(r0, a1)}Z`) + tx(cx + 205 * Math.cos(am), cy + 205 * Math.sin(am), (i + 1) + '. ' + L[i], 13.5, 900, 14) + slot('c' + (i + 1), cx + 150 * Math.cos(am), cy + 150 * Math.sin(am), 12, 12, 3);
      const ae = a2 + .04, xe = cx + (R + 14) * Math.cos(ae), ye = cy + (R + 14) * Math.sin(ae); g += `<path d="M${n(xe)} ${n(ye)}l${n(14 * Math.cos(ae + 2.2))} ${n(14 * Math.sin(ae + 2.2))}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; }
    g += cz('core', circ(cx, cy, r0 - 12)) + tx(cx, cy - 46, 'خطوة تكسر الحلقة', 14, 900, 12) + slot('c0', cx, cy + 8, 12.5, 14, 4);
    return g + deco('d', [['s', 50, 740, 16], ['h', 550, 740, 16], ['s', 550, 150, 14]]);
  } }
);
SHEETS.push({ id: 'hats', t: 'قبعات التفكير الست', s: 'لوّن كل قبعة بلونها (أو بلون تختاره)، واكتب تحتها ما تراه هذه القبعة في موقفك', i: 'bulb', vb: '0 0 600 820', age: 'أطفال · مراهقون · كبار',
  inputs: [['hs', 'الموقف الذي أفكّر فيه'], ['h1', '⚪ الأبيض: ماذا أعرف؟'], ['h2', '🔴 الأحمر: بماذا أشعر؟'], ['h3', '⚫ الأسود: ما الذي قد لا ينجح؟'], ['h4', '🟡 الأصفر: ما الفائدة؟'], ['h5', '🟢 الأخضر: ما الأفكار الجديدة؟'], ['h6', '🔵 الأزرق: ما خطوتي التالية؟']],
  q: ['أيّ قبعة كانت الأسهل عليك؟ وأيّها الأصعب؟', 'هل تلبس قبعة واحدة أكثر من غيرها في حياتك اليومية؟', 'ماذا تغيّر في نظرتك للموقف بعد أن جرّبت القبعات كلها؟'],
  draw() {
    const H = [['h1', 'الأبيض', 'الحقائق', '#E9EEF4'], ['h2', 'الأحمر', 'المشاعر', '#E2574C'], ['h3', 'الأسود', 'الحذر', '#2A3042'], ['h4', 'الأصفر', 'الإيجابيات', '#FBE38E'], ['h5', 'الأخضر', 'الإبداع', '#5B9E38'], ['h6', 'الأزرق', 'التنظيم', '#1B5E91']];
    let g = title(300, 44, this.t, 36) + `<text x="560" y="96" font-size="15" font-weight="800" direction="rtl" text-anchor="start" fill="${INK}" ${F}>موقفي:</text><path d="M60 104H495" stroke="${INK}" stroke-dasharray="4 4"/>` + slot('hs', 280, 92, 14, 52, 1);
    H.forEach(([k, nm, role, c], i) => { const x = i % 2 ? 160 : 440, y = 200 + Math.floor(i / 2) * 210;
      g += cz('cr' + k, `M${x - 46} ${y}Q${x - 44} ${y - 64} ${x} ${y - 70}Q${x + 44} ${y - 64} ${x + 46} ${y}Z`) + cz('bd' + k, `M${x - 45} ${y - 14}H${x + 45}L${x + 46} ${y}H${x - 46}Z`) + cz('br' + k, `M${x - 74} ${y + 2}Q${x} ${y + 26} ${x + 74} ${y + 2}Q${x} ${y - 10} ${x - 74} ${y + 2}Z`)
        + `<circle cx="${x + 62}" cy="${y - 58}" r="9" fill="${c}" stroke="${INK}" stroke-width="1.4"/>` + tx(x, y + 36, 'القبعة ' + nm + ' · ' + role, 14.5, 900, 30)
        + cz('bx' + k, rect(x - 120, y + 52, 240, 74, 12), 'stroke-width="1.6"') + slot(k, x, y + 89, 12.5, 34, 3); });
    return g + deco('d', [['s', 300, 300, 14], ['s', 300, 510, 14], ['h', 300, 720, 14]]);
  } });
/* ---------- more art exercises: mask inside/out, body map, mandala, letter to the inner child ---------- */
SHEETS.push(
{ id: 'mask2', t: 'قناعي: من الخارج… ومن الداخل', s: 'لوّن القناع الأيمن كما يراك الناس، والأيسر كما تشعر في داخلك، واكتب كلمة لكل وجه', i: 'eye', vb: '0 0 600 760', age: 'مراهقون · كبار', wound: true,
  inputs: [['mo1', 'كلمة: ما يراه الناس'], ['mo2', 'كلمة أخرى'], ['mi1', 'كلمة: ما أشعر به في الداخل'], ['mi2', 'كلمة أخرى'], ['mx', 'مع من أستطيع أن أخلع القناع قليلاً؟']],
  q: ['ما الفرق الأكبر بين الوجهين؟', 'متى بدأت تحتاج هذا القناع؟ ماذا كان يحميك منه؟', 'ماذا قد يحدث لو رأى شخص آمن وجهك الداخلي قليلاً؟'],
  draw() {
    const mk = (cx, id, lab, s1, s2) => { const sh = `M${cx} 200C${cx + 105} 200 ${cx + 125} 270 ${cx + 118} 350C${cx + 110} 440 ${cx + 60} 520 ${cx} 530C${cx - 60} 520 ${cx - 110} 440 ${cx - 118} 350C${cx - 125} 270 ${cx - 105} 200 ${cx} 200Z`;
      let g = `<clipPath id="cp${id}"><path d="${sh}"/></clipPath>`;
      [[180, 290], [290, 380], [380, 460], [460, 540]].forEach(([y1, y2], j) => { g += cz(id + 'z' + j, `M${cx - 130} ${y1}H${cx + 130}V${y2}H${cx - 130}Z`, `clip-path="url(#cp${id})" stroke-width="1.6"`); });
      g += `<path d="${sh}" fill="none" stroke="${INK}" stroke-width="3"/>` + `<ellipse cx="${cx - 45}" cy="330" rx="28" ry="15" fill="#fff" stroke="${INK}" stroke-width="2.4"/><ellipse cx="${cx + 45}" cy="330" rx="28" ry="15" fill="#fff" stroke="${INK}" stroke-width="2.4"/>`;
      g += cz(id + 'ch', circ(cx - 70, 405, 16)) + cz(id + 'ch2', circ(cx + 70, 405, 16)) + tx(cx, 170, lab, 18, 900);
      g += cz(id + 'b1', rect(cx - 120, 560, 240, 48, 14), 'stroke-width="1.6"') + slot(s1, cx, 584, 14, 24, 1) + cz(id + 'b2', rect(cx - 120, 620, 240, 48, 14), 'stroke-width="1.6"') + slot(s2, cx, 644, 14, 24, 1); return g; };
    return title(300, 50, this.t, 30) + tx(300, 100, 'القناع حماية تعلّمناها… وليس عيباً', 15, 700) + mk(445, 'mo', 'ما يراه الناس', 'mo1', 'mo2') + mk(155, 'mi', 'ما أشعر به في داخلي', 'mi1', 'mi2') + tx(300, 700, 'مع من أستطيع أن أخلع القناع قليلاً؟', 14, 800) + `<path d="M90 742H510" stroke="${INK}" stroke-dasharray="4 4"/>` + slot('mx', 300, 728, 14, 50, 1);
  } },
{ id: 'body', t: 'خريطة جسدي والمشاعر', s: 'اختر لوناً لكل شعور في المفتاح، ثم لوّن المكان الذي تحسّ فيه هذا الشعور في جسدك', i: 'pulse', vb: '0 0 600 800', age: 'أطفال · مراهقون · كبار',
  inputs: [['k1', 'لون 1 = شعور', 'القلق'], ['k2', 'لون 2 = شعور', 'الغضب'], ['k3', 'لون 3 = شعور', 'الحزن'], ['k4', 'لون 4 = شعور', 'الهدوء'], ['bw', 'ماذا يقول لي جسدي اليوم؟']],
  q: ['أين يظهر القلق في جسدك أولاً؟', 'هل لاحظت مكاناً يرتاح حين تتنفّس ببطء؟', 'في نوبة الهلع، تذكّر: هذه إشارات جسدية مزعجة لكنها ليست خطيرة.'],
  draw() {
    const x = 210; let g = title(300, 44, this.t, 30);
    const parts = [['head', circ(x, 150, 52)], ['neck', `M${x - 16} 198H${x + 16}V228H${x - 16}Z`], ['chest', `M${x - 70} 228H${x + 70}L${x + 64} 340H${x - 64}Z`], ['belly', `M${x - 64} 340H${x + 64}L${x + 58} 440H${x - 58}Z`],
      ['armR', `M${x + 72} 232L${x + 112} 250L${x + 128} 380L${x + 104} 386L${x + 86} 290Z`], ['armL', `M${x - 72} 232L${x - 112} 250L${x - 128} 380L${x - 104} 386L${x - 86} 290Z`], ['handR', circ(x + 118, 404, 20)], ['handL', circ(x - 118, 404, 20)],
      ['legR', `M${x + 4} 440H${x + 58}L${x + 52} 640H${x + 14}Z`], ['legL', `M${x - 4} 440H${x - 58}L${x - 52} 640H${x - 14}Z`], ['footR', `M${x + 12} 640H${x + 56}Q${x + 80} 662 ${x + 56} 668H${x + 12}Z`], ['footL', `M${x - 12} 640H${x - 56}Q${x - 80} 662 ${x - 56} 668H${x - 12}Z`]];
    parts.forEach(([k, d]) => g += cz(k, d)); g += `<circle cx="${x - 18}" cy="142" r="5" fill="${INK}"/><circle cx="${x + 18}" cy="142" r="5" fill="${INK}"/><path d="M${x - 16} 170Q${x} 180 ${x + 16} 170" stroke="${INK}" stroke-width="2.6" fill="none"/>`;
    g += tx(470, 120, 'مفتاح الألوان', 18, 900); [1, 2, 3, 4].forEach(i => { const y = 150 + (i - 1) * 78; g += cz('key' + i, rect(390, y, 54, 54, 12)) + `<path d="M455 ${y + 40}H575" stroke="${INK}" stroke-dasharray="3 4"/>` + slot('k' + i, 515, y + 26, 15, 12, 1); });
    g += tx(470, 480, 'ماذا يقول لي جسدي اليوم؟', 15, 800, 14) + cz('note', rect(370, 510, 210, 150, 14), 'stroke-width="1.6"') + slot('bw', 475, 585, 13, 16, 6);
    return g + deco('d', [['s', 60, 720, 16], ['h', 540, 720, 16], ['s', 300, 740, 12]]);
  } },
{ id: 'mandala', t: 'ماندالا الهدوء', s: 'لوّن من المركز إلى الخارج ببطء، وتنفّس مع كل حلقة: شهيق 4… زفير 6', i: 'leaf', vb: '0 0 600 640', age: 'أطفال · مراهقون · كبار',
  inputs: [['md', 'كلمة تختصر شعوري بعد التلوين']],
  q: ['كيف كان تنفّسك في بداية التلوين، وكيف صار في النهاية؟', 'أيّ الألوان اخترت أكثر؟ ماذا تعني لك؟', 'جرّب تلوين حلقة واحدة قبل النوم هذا الأسبوع.'],
  draw() {
    const cx = 300, cy = 330; let g = title(300, 36, this.t, 28) + cz('c0', circ(cx, cy, 26));
    const ring = (n0, r1, r2, pre, sh) => { for (let i = 0; i < n0; i++) { const a = i * 2 * Math.PI / n0, w = Math.PI / n0, P = (r, t) => `${n(cx + r * Math.cos(t))} ${n(cy + r * Math.sin(t))}`;
      g += cz(pre + i, sh === 'p' ? `M${P(r1, a - w)}Q${P(r2 * 1.04, a - w * .9)} ${P(r2, a)}Q${P(r2 * 1.04, a + w * .9)} ${P(r1, a + w)}A${r1} ${r1} 0 0 0 ${P(r1, a - w)}Z` : `M${P(r1, a - w)}L${P(r2, a)}L${P(r1, a + w)}A${r1} ${r1} 0 0 0 ${P(r1, a - w)}Z`, 'stroke-width="1.8"'); } };
    ring(8, 26, 80, 'a', 'p'); g += `<circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="${INK}" stroke-width="2"/>`; ring(12, 86, 140, 'b', 't'); ring(12, 86, 150, 'bb', 'p');
    g += `<circle cx="${cx}" cy="${cy}" r="155" fill="none" stroke="${INK}" stroke-width="2"/>`; ring(16, 155, 215, 'c', 'p'); ring(24, 215, 262, 'd', 't');
    for (let i = 0; i < 24; i++) { const a = (i + .5) * 2 * Math.PI / 24; g += cz('e' + i, circ(cx + 278 * Math.cos(a), cy + 278 * Math.sin(a), 11), 'stroke-width="1.6"'); }
    return g + tx(300, 628, 'كلمتي بعد التلوين:', 13, 800) + slot('md', 420, 628, 13, 20, 1);
  } },
{ id: 'child', t: 'رسالة إلى طفلي الداخلي', s: 'اكتب للطفل الذي كنته ما كان يحتاج أن يسمعه، ثم لوّن الرسالة والصورة', i: 'heart', vb: '0 0 600 800', age: 'مراهقون · كبار', wound: true,
  inputs: [['l1', 'عزيزي الصغير…'], ['l2', 'أريدك أن تعرف أن…'], ['l3', 'لم يكن ذنبك أن…'], ['l4', 'من الآن سأعتني بك بـ…'], ['l5', 'التوقيع: الراشد الذي صرته']],
  q: ['كم كان عمر الطفل الذي كتبت له؟ ماذا كان يحبّ؟', 'أيّ جملة كانت الأصعب في الكتابة؟', 'اقرأ الرسالة بصوت هادئ، وضع يدك على قلبك. ماذا تلاحظ؟'],
  draw() {
    let g = title(300, 46, this.t, 30) + cz('paper', 'M70 90H530V720H70Z') + cz('fold', 'M470 90L530 150H470Z');
    [['l1', 150], ['l2', 250], ['l3', 350], ['l4', 450]].forEach(([k, y]) => { g += slot(k, 300, y + 28, 15, 44, 3); for (let j = 0; j < 3; j++) g += `<path d="M100 ${y + j * 26 + 10}H500" stroke="#9AB6D0" stroke-width="1.2"/>`; });
    g += cz('kid', circ(160, 600, 34)) + cz('kidb', 'M126 640Q160 625 194 640L200 700H120Z') + `<circle cx="149" cy="596" r="4" fill="${INK}"/><circle cx="171" cy="596" r="4" fill="${INK}"/><path d="M150 612Q160 620 170 612" stroke="${INK}" stroke-width="2.4" fill="none"/>`;
    g += cz('sun', circ(470, 600, 30)) + cz('h1', heart(260, 620, 18)) + cz('h2', heart(330, 650, 14)) + slot('l5', 400, 690, 14, 26, 1) + `<path d="M300 700H520" stroke="${INK}" stroke-dasharray="3 4"/>`;
    return g + deco('d', [['s', 40, 760, 14], ['s', 560, 760, 14], ['h', 300, 760, 14]]);
  } }
);
T.COLOR_SHEETS = SHEETS;

/* ---------- state ---------- */
const key = id => 'color_' + id, load = id => { const o = store.get(key(id)) || { f: {}, t: {} }; o.l = o.l || []; return o; };
let mode = 'link', zoom = 1, selN = null;
let cur = null, col = PAL[0], st = null;

function paintText(svg, k, v) { const el = svg.querySelector(`[data-tt="${k}"]`); if (!el) return; const x = el.dataset.x, y = +el.dataset.y, f0 = +el.dataset.fs, m0 = +el.dataset.max, nl = +el.dataset.l; let fs = f0, L = wrapTxt(v, m0); while (L.length > nl && fs > f0 * .62) { fs -= .5; L = wrapTxt(v, Math.round(m0 * f0 / fs)); } L = L.slice(0, nl); el.setAttribute('font-size', fs); const lh = fs * 1.15, y0 = y - (L.length - 1) * lh / 2; el.setAttribute('y', n(y0)); el.innerHTML = L.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join(''); }
function drawLinks(svg) {
  let g = svg.querySelector('g.lk'); if (g) g.remove(); if (!st.l || !st.l.length) return;
  g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'lk'); g.setAttribute('pointer-events', 'none');
  g.innerHTML = st.l.map(([a, b]) => { const A = svg.querySelector(`[data-n="${a}"]`), B = svg.querySelector(`[data-n="${b}"]`); if (!A || !B) return '';
    const x1 = +A.dataset.ax, y1 = +A.dataset.ay, x2 = +B.dataset.ax, y2 = +B.dataset.ay, c = (st.f[A.dataset.k] && st.f[A.dataset.k] !== '#FFFFFF') ? st.f[A.dataset.k] : '#1F2F5C', mx = (x1 + x2) / 2;
    return `<path d="M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".9"/><circle cx="${x1}" cy="${y1}" r="7" fill="${c}"/><circle cx="${x2}" cy="${y2}" r="7" fill="${c}"/>`; }).join('');
  svg.appendChild(g);
}
function applyState(svg, sh) {
  $$('.cz', svg).forEach(p => { p.setAttribute('fill', st.f[p.dataset.k] || '#fff'); });
  (sh.inputs || []).forEach(([k, , ph]) => paintText(svg, k, st.t[k] != null ? st.t[k] : (ph && sh.id === 'jar' ? '' : '')));
  drawLinks(svg); $$('[data-n]', svg).forEach(p => p.classList.toggle('sel', p.dataset.n === selN));
  if (sh.cycle) { const v = Object.values(st.f); svg.querySelector('.cn-in').textContent = v.filter(c => c === '#BFE3A5').length; svg.querySelector('.cn-out').textContent = v.filter(c => c === '#F9C98B').length; }
}
const svgOf = (sh, cls = '') => `<svg class="${cls}" viewBox="${sh.vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(sh.t)}"><rect width="100%" height="100%" fill="#fff"/>${sh.draw()}</svg>`;

/* ---------- page section ---------- */
const section = () => `<section class="band" id="coloring"><div class="wrap">
  <span class="kicker">العلاج بالفن · التلوين العلاجي</span>
  <h2 style="margin:6px 0">أوراق تلوين علاجية: لوّن، اكتب، واكتشف</h2>
  <p class="muted">التلوين الهادئ يساعد على تهدئة الجسد وتركيز الانتباه، وكل ورقة تفتح باباً صغيراً للحديث عن المشاعر. اختر ورقة، اضغط على أيّ جزء لتلوينه، واكتب كلماتك في الخانات. تُحفظ ورقتك على جهازك، ويمكنك طباعتها A4 أو حفظها صورة.</p>
  <div class="cgal">${SHEETS.map(sh => `<button class="cgi card" type="button" data-cs="${sh.id}"><div class="cth noinv">${svgOf(sh)}</div><b>${esc(sh.t)}</b><small class="muted">${esc(sh.age)}</small></button>`).join('')}</div>
  <div id="cwork"></div>
  <div class="card wpath"><span class="kicker">مسار فنّي لكل جرح · 4 أسابيع</span><h3 style="margin:4px 0 6px">رحلتي مع جرحي، أسبوعاً بأسبوع</h3><p class="small muted" style="margin:0 0 8px">ورقة أو ورقتان في الأسبوع، بهدوء. يكمّل كتيّبات «رحلة تعافي جروح الطفولة» ولا يغني عن المرافقة.</p>
    <div class="wpw">${[['1', 'أفهم', 'ربط الجرح بقناعه', 'wmask', 'خريطة جسدي والمشاعر', 'body'], ['2', 'أحتاج', 'من الجرح إلى الحاجة', 'wneed', 'قناعي من الخارج والداخل', 'mask2'], ['3', 'ألاحظ وأكسر', 'حلقة جرحي', 'wcycle', 'ماندالا الهدوء', 'mandala'], ['4', 'أتعافى', 'جسر التعافي', 'wheal', 'رسالة إلى طفلي الداخلي', 'child']].map(([n, l, a, ai, b, bi]) => `<div class="wpwk"><b>الأسبوع ${n}: ${l}</b><button type="button" class="btn ghost sm" data-cs="${ai}">${esc(a)}${(store.get('color_' + ai) || {}).f && Object.keys(store.get('color_' + ai).f).length ? ' ✓' : ''}</button><button type="button" class="btn ghost sm" data-cs="${bi}">${esc(b)}${(store.get('color_' + bi) || {}).f && Object.keys(store.get('color_' + bi).f).length ? ' ✓' : ''}</button></div>`).join('')}</div></div>
  <p class="small muted" style="margin-top:14px">التلوين أداة تعبير وتهدئة، وليس اختباراً ولا تشخيصاً. للأطفال: يُستحسن أن يلوّن الطفل مع أحد الوالدين ويتحدّثا عمّا لوّنه دون حكم. يمكنك إحضار ورقتك إلى الجلسة لمناقشتها.</p>
</div></section>`;

function openSheet(id) {
  const sh = SHEETS.find(s => s.id === id); if (!sh) return; cur = sh; st = load(id);
  $$('.cgi').forEach(b => b.classList.toggle('on', b.dataset.cs === id));
  const w = $('#cwork');
  w.innerHTML = `<div class="cbox card rv in">
    <div class="ctop"><div><h3 style="margin:0">${esc(sh.t)}</h3><p class="small muted" style="margin:4px 0 0">${esc(sh.s)}</p></div>
      <div class="row"><button class="btn ghost sm" type="button" id="cprint">${ic('print')} طباعة A4</button><button class="btn ghost sm" type="button" id="cpng">${ic('doc')} حفظ صورة</button><button class="btn ghost sm" type="button" id="cclr">ورقة جديدة</button><button class="btn o sm" type="button" data-pfadd="sheet">📁 أضف لملفّي</button></div></div>
    <div class="row czbar">${sh.link ? `<div class="cmode" role="radiogroup" aria-label="الوضع"><button type="button" class="btn sm" data-md="link">🔗 ربط</button><button type="button" class="btn sm" data-md="color">🎨 تلوين</button></div>` : ''}
      <span class="hsp"></span><button class="btn ghost sm" type="button" data-zm="-1" aria-label="تصغير">－</button><span class="small" id="czv">100%</span><button class="btn ghost sm" type="button" data-zm="1" aria-label="تكبير">＋</button><button class="btn ghost sm" type="button" id="cfs">⛶ ملء الشاشة</button></div>
    ${sh.cycle ? '' : `<div class="cpal noinv" role="radiogroup" aria-label="الألوان">${PAL.map(c => `<button type="button" class="sw${c === col ? ' on' : ''}" data-cc="${c}" style="background:${c}" aria-label="${c === '#FFFFFF' ? 'ممحاة (أبيض)' : 'لون'}">${c === '#FFFFFF' ? '⌫' : ''}</button>`).join('')}</div>`}
    <div class="cgrid"><div class="csheet noinv"><div class="cscroll"><div class="czoom">${svgOf(sh, 'csvg')}</div></div></div>
      <div class="cside">${(sh.inputs || []).length ? `<b class="small">اكتب كلماتك (تظهر على الورقة)</b>${sh.inputs.map(([k, l, ph]) => `<label class="f" for="ci-${k}">${esc(l)}</label><input class="in" id="ci-${k}" data-ci="${k}" maxlength="60" placeholder="${esc(ph || '')}" value="${esc(st.t[k] || '')}">`).join('')}` : ''}
        ${sh.key || sh.link ? `<button class="btn o sm" type="button" id="ckey" style="margin-top:10px">${ic('check')} قارن مع اقتراحنا</button><div id="ckeyr"></div>` : ''}
        <div class="cq"><b class="small">${ic('bulb')} أسئلة للتأمّل بعد التلوين</b><ol class="small">${sh.q.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        <a class="btn p sm" href="#services">${ic('chat')} ناقش ورقتك في جلسة</a></div></div></div>`;
  const svg = $('.csvg', w); selN = null; zoom = 1; if (sh.link) mode = mode || 'link'; applyState(svg, sh);
  const setMode = m => { mode = m; selN = null; $$('[data-md]', w).forEach(b => b.className = 'btn sm ' + (b.dataset.md === m ? 'p' : 'ghost')); w.querySelector('.cpal') && w.querySelector('.cpal').classList.toggle('dim', sh.link && m === 'link'); applyState(svg, sh); };
  if (sh.link) { setMode('link'); $$('[data-md]', w).forEach(b => b.onclick = () => setMode(b.dataset.md)); }
  const setZoom = z => { zoom = Math.max(1, Math.min(3, z)); $('.czoom', w).style.width = (zoom * 100) + '%'; $('#czv', w).textContent = Math.round(zoom * 100) + '%'; };
  $$('[data-zm]', w).forEach(b => b.onclick = () => setZoom(zoom + (+b.dataset.zm) * .5));
  const box = $('.cbox', w);
  $('#cfs', w).onclick = () => { const on = !box.classList.contains('fsx'); box.classList.toggle('fsx', on); document.body.style.overflow = on ? 'hidden' : ''; $('#cfs', w).textContent = on ? '✕ خروج من ملء الشاشة' : '⛶ ملء الشاشة'; try { if (on && box.requestFullscreen) box.requestFullscreen().catch(() => { }); else if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) { } };
  box.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && box.classList.contains('fsx')) $('#cfs', w).click(); });
  const save = () => store.set(key(id), st);
  svg.addEventListener('click', e => { const p = e.target.closest('.cz'); if (!p) return; const k = p.dataset.k;
    if (sh.link && mode === 'link') { const nn = p.dataset.n; if (!nn) return;
      if (!selN) selN = nn; else if (selN === nn) selN = null; else { const pr = [selN, nn].sort(), i = st.l.findIndex(x => x[0] === pr[0] && x[1] === pr[1]); if (i > -1) st.l.splice(i, 1); else st.l.push(pr); selN = null; T.sfx && T.sfx('pop'); }
      applyState(svg, sh); save(); return; }
    if (sh.cycle && p.dataset.cy) { const c = st.f[k]; st.f[k] = !c ? '#BFE3A5' : c === '#BFE3A5' ? '#F9C98B' : undefined; if (!st.f[k]) delete st.f[k]; }
    else if (sh.cycle) return;
    else { if (col === '#FFFFFF') delete st.f[k]; else st.f[k] = col; }
    applyState(svg, sh); save(); T.sfx && T.sfx('pop'); p.animate && p.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 260 }); });
  $$('[data-cc]', w).forEach(b => b.onclick = () => { col = b.dataset.cc; $$('[data-cc]', w).forEach(x => x.classList.toggle('on', x === b)); });
  $$('[data-ci]', w).forEach(i => i.addEventListener('input', () => { st.t[i.dataset.ci] = i.value; paintText(svg, i.dataset.ci, i.value); save(); }));
  $('#cclr', w).onclick = () => { st = { f: {}, t: {}, l: [] }; save(); openSheet(id); };
  if (sh.link) $('#ckey', w).onclick = () => { const has = (a, b) => st.l.some(x => x.includes(a) && x.includes(b)), ok = sh.key.filter(([a, b]) => has(a, b)).length;
    $('#ckeyr', w).innerHTML = `<p class="small" style="margin:8px 0">${st.l.length ? `رسمت ${st.l.length} روابط، ${ok} منها توافق الوصف المعتاد.` : 'ارسم بعض الروابط أولاً.'} الوصف المعتاد: <b>${esc(sh.keyTxt)}</b>. هذه لغة وصفية تساعد على الفهم، وليست قاعدة ثابتة: قد ترى في نفسك أكثر من جرح وأكثر من قناع، وهذا طبيعي.</p>`; };
  if (sh.key && !sh.link) $('#ckey', w).onclick = () => { let ok = 0, tot = 0; sh.key.in.concat(sh.key.out).forEach(i => { const c = st.f['ch' + i]; if (!c) return; tot++; if ((c === '#BFE3A5') === sh.key.in.includes(i)) ok++; });
    $('#ckeyr', w).innerHTML = `<p class="small" style="margin:8px 0">${tot ? `صنّفت ${tot} بطاقة، ${ok} منها توافق اقتراحنا.` : 'صنّف بعض البطاقات أولاً.'} اقتراحنا: <b>داخل سيطرتي</b>: جهدي، اختياراتي، كلامي، ردّة فعلي، أهدافي، طلب المساعدة، تنظيم وقتي، دراستي. والباقي خارجها. بعض البنود قابلة للنقاش (مثلاً: «دراستي» فيها جزء بيدك وجزء ليس بيدك)، وهذا بالضبط ما نتحدّث عنه.</p>`; };
  $('#cprint', w).onclick = () => { const s = svg.cloneNode(true); s.removeAttribute('class'); s.setAttribute('style', 'width:100%;max-height:235mm');
    T.printDoc(sh.t, T.sheetHead(sh.t, ['العلاج بالفن', 'ورقة تلوين', sh.age]) + `<p style="margin:4px 0 8px">${esc(sh.s)}</p><div style="text-align:center">${s.outerHTML}</div>`, 'coloring-' + sh.id); };
  $('#cpng', w).onclick = () => savePng(svg, sh);
  w.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function savePng(svg, sh) {
  const vb = svg.viewBox.baseVal, sc = 2, cv = document.createElement('canvas'); cv.width = vb.width * sc; cv.height = (vb.height + 50) * sc;
  const s = svg.cloneNode(true); s.setAttribute('width', vb.width); s.setAttribute('height', vb.height);
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
  try { await img.decode(); } catch (e) { return T.toast('تعذّر إنشاء الصورة، استعمل الطباعة'); }
  const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(img, 0, 0, vb.width * sc, vb.height * sc);
  c.fillStyle = '#1F2F5C'; c.font = `700 ${14 * sc}px 'IBM Plex Sans Arabic',Tahoma`; c.textAlign = 'center'; c.direction = 'rtl'; c.fillText('تابتي وليد — أخصائي نفسي عيادي · @tabtiwalid.psy', cv.width / 2, (vb.height + 30) * sc);
  cv.toBlob(async b => { const name = 'tabti-' + sh.id + '.png';
    if (window.claude && window.claude.use) { try { const d = await window.claude.use('downloads'); await d.save({ filename: name, data: b }); return T.toast('تم الحفظ ✓'); } catch (e) { } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); T.toast('تم الحفظ ✓'); } catch (e) { T.toast('تعذّر الحفظ هنا'); } }, 'image/png');
}

/* ---------- mount into the art page + surfaces ---------- */
const ov = V.art; V.art = () => { let h = ov(); const tab = `<section class="band" style="padding:10px 0 0"><div class="wrap row"><a class="btn pu sm" href="#art" data-sec="coloring">${ic('heart')} أوراق تلوين علاجية (${SHEETS.length})</a><span class="small muted">أو ارسم بحرية في اللوحة أدناه</span></div></section>`; const i = h.indexOf('<section'); h = h.slice(0, i) + tab + h.slice(i); return h + section(); };
const oa = after.art; after.art = () => { oa && oa(); $$('[data-cs]').forEach(b => b.onclick = () => openSheet(b.dataset.cs)); $$('[data-sec="coloring"]').forEach(a => a.onclick = e => { e.preventDefault(); $('#coloring').scrollIntoView({ behavior: 'smooth' }); });
  const want = store.get('color_open'); if (want) { store.set('color_open', null); openSheet(want); } };
T.openColoring = id => { store.set('color_open', id || 'balloon'); location.hash = '#art'; };
}
