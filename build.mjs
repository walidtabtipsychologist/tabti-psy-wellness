// Generates SEO pages (/scales/<slug>-pdf.html), sitemap.xml, robots.txt and osd/scales.json from site/data.js
// Usage: node tools/build.mjs [siteDir]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const dir = path.resolve(process.argv[2] || 'site');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'data.js'), 'utf8'), ctx);
const S = ctx.window.SITE, B = S.brand;
const base = (S.siteUrl || '').replace(/\/$/, '');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const age = a => a[1] == null ? `${a[0]}+` : `${a[0]}–${a[1]}`;
const has = s => Array.isArray(s.items) && s.items.length;

fs.mkdirSync(path.join(dir, 'scales'), { recursive: true });
fs.mkdirSync(path.join(dir, 'osd'), { recursive: true });

for (const s of S.scales) {
  const file = `${s.slug}-pdf.html`;
  const title = `تحميل مقياس ${s.code} PDF مجاناً — ${s.name} | Tabti Psy Wellness`;
  const desc = `${s.name} (${s.en}): الفئة العمرية ${age(s.age)}، المُجيب ${s.informant}، معايير DSM-5، طريقة التصحيح، المرجع APA 7، ونسخة A4 للطباعة${has(s) ? ' واختبار أونلاين مجاني' : ''}.`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LearningResource', name: title, description: desc, inLanguage: 'ar', learningResourceType: 'Assessment', educationalUse: 'Screening', isAccessibleForFree: true, license: s.license, citation: s.cite, typicalAgeRange: age(s.age),
      about: { '@type': 'MedicalTest', name: `${s.code} — ${s.en}`, alternateName: s.name }, author: { '@type': 'Person', name: B.person, jobTitle: B.title }, ...(base ? { url: `${base}/scales/${file}` } : {}) },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: `كيف أحمّل مقياس ${s.code} PDF مجاناً؟`, acceptedAnswer: { '@type': 'Answer', text: `من هذه الصفحة: اضغط «نسخة A4 للطباعة» لتحميل المقياس بصيغة PDF، أو طبّقه أونلاين واحصل على النتيجة فوراً.` } },
      { '@type': 'Question', name: `لأي فئة عمرية يصلح مقياس ${s.code}؟`, acceptedAnswer: { '@type': 'Answer', text: `الفئة العمرية: ${age(s.age)}. المُجيب: ${s.informant}.` } },
      { '@type': 'Question', name: `هل نتيجة ${s.code} تشخيص؟`, acceptedAnswer: { '@type': 'Answer', text: 'لا. المقياس أداة فرز استكشافية، والتشخيص يتمّ عبر تقييم إكلينيكي مع مختص.' } }] }] };
  const items = has(s)
    ? `<h2>بنود المقياس (${s.items.length})</h2><p>${esc(s.stem)}</p><ol>${s.items.map(i => `<li>${esc(i.t || i)}</li>`).join('')}</ol>`
    : `<h2>البنود</h2><p>${s.n} بنداً. الصيغة الكاملة متاحة لدى الناشر وفق الترخيص: ${esc(s.license)}.</p>`;
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${base ? `<link rel="canonical" href="${base}/scales/${file}">` : ''}
<meta name="color-scheme" content="light"><link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>body{margin:0;background:#fff;color:#13263A;font:17px/1.75 'IBM Plex Sans Arabic',sans-serif}.w{max-width:860px;margin:0 auto;padding:28px 18px}
header{background:#F0F7FF;border-bottom:1px solid #D6E6F5}h1,h2{font-family:Alexandria,sans-serif;color:#173B5C;line-height:1.25}h1{font-size:clamp(26px,4vw,38px)}
.b span{display:inline-block;color:#fff;border-radius:99px;padding:2px 12px;margin:0 0 6px 6px;font-size:14px;font-weight:600}
.cta a{display:inline-block;background:#1B5E91;color:#fff;padding:12px 20px;border-radius:12px;text-decoration:none;font-weight:600;margin:0 0 8px 8px}.cta a.o{background:#F39200}
.cite{direction:ltr;text-align:left;background:#F0F7FF;padding:12px;border-radius:10px;font-size:15px}footer{background:#F0F7FF;border-top:1px solid #D6E6F5;font-size:15px}</style></head>
<body><header><div class="w"><a href="../index.html#library">← مكتبة المقاييس — Tabti Psy Wellness</a>
<h1>تحميل مقياس ${esc(s.code)} PDF مجاناً: ${esc(s.name)}</h1><div class="b"><span style="background:#1B5E91">العمر: ${esc(age(s.age))}</span><span style="background:#F39200">المُجيب: ${esc(s.informant)}</span><span style="background:#5B9E38">${has(s) ? s.items.length : s.n} بنداً</span><span style="background:#6D2077">${esc(s.time)}</span></div>
<div class="cta">${has(s) ? `<a href="../index.html#test-${s.slug}">طبّق الاختبار أونلاين مجاناً</a>` : ''}<a class="o" href="../index.html#scale-${s.slug}">نسخة A4 للطباعة PDF</a></div></div></header>
<main class="w"><p>${esc(s.en)} — ${esc(s.domain)}.</p>${items}
<h2>معايير DSM-5 / DSM-5-TR المرتبطة</h2><ul>${s.dsm.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
<h2>الخصائص السيكومترية</h2><p>${esc(s.props)}</p><h2>الترخيص</h2><p>${esc(s.license)}</p>
<h2>المرجع العلمي (APA 7)</h2><p class="cite">${esc(s.cite)}</p>
<p><small>ترجمة عربية للاستعمال التعليمي والفرز الأولي. النتائج استكشافية ولا تُغني عن التقييم الإكلينيكي.</small></p></main>
<footer><div class="w"><b>${esc(B.person)} — ${esc(B.title)}</b><br>Instagram <span dir="ltr">${esc(B.instagram.handle)}</span> · TikTok <span dir="ltr">${esc(B.tiktok.handle)}</span> · <span dir="ltr">${esc(B.city)}</span></div></footer></body></html>`;
  fs.writeFileSync(path.join(dir, 'scales', file), html);
}

const osd = {
  schema: 'tabti-wellness-osd/1.0', generated: new Date().toISOString().slice(0, 10), publisher: 'Tabti Psy Wellness — ' + B.person, eligibleLicenses: ['Public Domain', 'CC BY'],
  scales: S.scales.map(s => ({ slug: s.slug, code: s.code, name_ar: s.name, name_en: s.en, domain: s.domain, age_min: s.age[0], age_max: s.age[1], informant: s.informant, added: s.added || null, items: has(s) ? s.items.length : s.n, license: s.license, open_ingest: !!s.osd, citation_apa7: s.cite, dsm5_frame: s.dsm, page: `scales/${s.slug}-pdf.html` }))
};
fs.writeFileSync(path.join(dir, 'osd', 'scales.json'), JSON.stringify(osd, null, 2));

const robots = ['User-agent: *', 'Allow: /'];
if (base) {
  const urls = ['', ...S.scales.map(s => `scales/${s.slug}-pdf.html`)];
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${base}/${u}</loc><changefreq>monthly</changefreq></url>`).join('\n')}\n</urlset>\n`);
  robots.push(`Sitemap: ${base}/sitemap.xml`);
} else console.warn('siteUrl is empty in data.js: sitemap.xml skipped. Set it and re-run to generate it.');
fs.writeFileSync(path.join(dir, 'robots.txt'), robots.join('\n') + '\n');
console.log(`Built ${S.scales.length} scale pages, osd/scales.json, robots.txt${base ? ', sitemap.xml' : ''}.`);
