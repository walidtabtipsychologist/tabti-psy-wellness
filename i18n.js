/* Tabti Wellness — multilingual layer: العربية · الدارجة · Taqbaylit · Français · English.
   Works on every page without changing the page code: after each render, Arabic text nodes and attributes are
   looked up in window.I18N (i18n-dict.js) and replaced; the original Arabic is kept so switching back is exact.
   Choice: ?lang=xx in the URL, then the saved choice, then the browser language. Untranslated long content stays
   in Arabic with a short notice. Must load after app.js and before the first route render if possible. */
(function () {
  const LANGS = [
    { k: 'ar', n: 'العربية', dir: 'rtl', html: 'ar' },
    { k: 'dz', n: 'الدارجة', dir: 'rtl', html: 'ar-DZ' },
    { k: 'kab', n: 'Taqbaylit', dir: 'ltr', html: 'kab' },
    { k: 'fr', n: 'Français', dir: 'ltr', html: 'fr' },
    { k: 'en', n: 'English', dir: 'ltr', html: 'en' }
  ];
  const D = window.I18N || {};
  const AR = /[؀-ۿ]/;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const get = () => { try { return localStorage.getItem('tw_lang'); } catch (e) { return null; } };
  const put = v => { try { localStorage.setItem('tw_lang', v); } catch (e) { } };
  const pick = () => {
    const q = (location.search.match(/[?&]lang=(\w+)/) || [])[1];
    if (q && LANGS.some(l => l.k === q)) { put(q); return q; }
    const s = get(); if (s && LANGS.some(l => l.k === s)) return s;
    const nav = (navigator.language || '').toLowerCase();
    return nav.startsWith('fr') ? 'fr' : nav.startsWith('en') ? 'en' : nav.startsWith('kab') ? 'kab' : 'ar';
  };
  let LANG = pick();

  /* patterns for strings with numbers */
  const MIN = { fr: 'min', en: 'min', kab: 'tsd', dz: 'د' };
  const P = {
    fr: [[/^(\d+) د$/, (m, n) => `${n} min`], [/^\((\d+) أنشطة?\)$/, (m, n) => `(${n} activités)`], [/^⏱ (\d+) د · اقرأ المقال ←$/, (m, n) => `⏱ ${n} min · Lire l'article →`], [/^سجلّي \((\d+)\)$/, (m, n) => `Mon journal (${n})`], [/^⏱ (\d+) دقيقة قراءة$/, (m, n) => `⏱ ${n} min de lecture`], [/^(\d+) مصادر علمية$/, (m, n) => `${n} sources scientifiques`], [/^(\d+) مخططات تفاعلية$/, (m, n) => `${n} schémas interactifs`], [/^اخترت (\d+) من (\d+)$/, (m, a, b) => `${a} choisi(s) sur ${b}`], [/^(\d+) كلمة$/, (m, n) => `${n} mots`]],
    en: [[/^(\d+) د$/, (m, n) => `${n} min`], [/^\((\d+) أنشطة?\)$/, (m, n) => `(${n} activities)`], [/^⏱ (\d+) د · اقرأ المقال ←$/, (m, n) => `⏱ ${n} min · Read the article →`], [/^سجلّي \((\d+)\)$/, (m, n) => `My log (${n})`], [/^⏱ (\d+) دقيقة قراءة$/, (m, n) => `⏱ ${n} min read`], [/^(\d+) مصادر علمية$/, (m, n) => `${n} scientific sources`], [/^(\d+) مخططات تفاعلية$/, (m, n) => `${n} interactive diagrams`], [/^اخترت (\d+) من (\d+)$/, (m, a, b) => `${a} of ${b} chosen`], [/^(\d+) كلمة$/, (m, n) => `${n} words`]],
    kab: [[/^(\d+) د$/, (m, n) => `${n} tsd`], [/^\((\d+) أنشطة?\)$/, (m, n) => `(${n} n yirmuden)`], [/^⏱ (\d+) د · اقرأ المقال ←$/, (m, n) => `⏱ ${n} tsd · Ɣer amagrad →`], [/^سجلّي \((\d+)\)$/, (m, n) => `Adlis-iw (${n})`], [/^⏱ (\d+) دقيقة قراءة$/, (m, n) => `⏱ ${n} tsd n tɣuri`], [/^(\d+) مصادر علمية$/, (m, n) => `${n} n yiɣbula`], [/^(\d+) مخططات تفاعلية$/, (m, n) => `${n} n yisekla imyigawen`]],
    dz: [[/^\((\d+) أنشطة?\)$/, (m, n) => `(${n} نشاط)`], [/^سجلّي \((\d+)\)$/, (m, n) => `السجلّ تاعي (${n})`], [/^⏱ (\d+) د · اقرأ المقال ←$/, (m, n) => `⏱ ${n} د · اقرا المقال ←`]]
  };
  const tr = s => { const k = norm(s); if (!k || !AR.test(k)) return null; const d = D[LANG] || {}; if (d[k]) return d[k];
    for (const [re, f] of (P[LANG] || [])) { const m = k.match(re); if (m) return f(...m); } return null; };

  /* translate a subtree, keeping originals */
  const ORIG = new WeakMap(), AORIG = new WeakMap(), ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const skip = el => !el || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(el.tagName) || el.closest('[data-noi18n]');
  const doText = n => {
    if (!ORIG.has(n)) { if (!AR.test(n.nodeValue)) return; ORIG.set(n, n.nodeValue); }
    const o = ORIG.get(n);
    if (LANG === 'ar') { if (n.nodeValue !== o) n.nodeValue = o; return; }
    const t = tr(o); const v = t ? o.match(/^\s*/)[0] + t + o.match(/\s*$/)[0] : o;
    if (n.nodeValue !== v) n.nodeValue = v;
  };
  const doAttrs = el => {
    let m = AORIG.get(el);
    for (const a of ATTRS) { if (!el.hasAttribute(a)) continue; const cur = el.getAttribute(a);
      if (!m) { m = {}; AORIG.set(el, m); } if (!(a in m)) { if (!AR.test(cur)) continue; m[a] = cur; }
      const v = LANG === 'ar' ? m[a] : (tr(m[a]) || m[a]); if (cur !== v) el.setAttribute(a, v); }
  };
  const walk = root => {
    if (!root) return;
    if (root.nodeType === 3) { if (!skip(root.parentElement)) doText(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    doAttrs(root); root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(e => { if (!skip(e)) doAttrs(e); });
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (!skip(n.parentElement)) doText(n);
  };

  /* notice for pages that are still mostly Arabic */
  const NOTE = {
    fr: ['Cette page est encore en grande partie en arabe. La traduction est en cours.', 'Lire en arabe'],
    en: ['This page is still mostly in Arabic. Translation is in progress.', 'Read in Arabic'],
    kab: ['Asebter-a mazal-it s waṭas s taɛrabt. Tasuqilt tetteddu.', 'Ɣer s taɛrabt']
  };
  let nt = null;
  const checkNote = () => { clearTimeout(nt); nt = setTimeout(() => {
    const main = document.getElementById('main'); if (!main) return; let b = document.getElementById('i18n-note');
    if (!NOTE[LANG]) { b && b.remove(); main.removeAttribute('dir'); main.removeAttribute('lang'); return; }
    let ar = 0, all = 0; const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (skip(n.parentElement)) continue; const s = n.nodeValue; all += s.length; ar += (s.match(/[؀-ۿ]/g) || []).length; }
    const rtlMain = ar > 600 && ar / Math.max(1, all) > .25; if (rtlMain) { main.setAttribute('dir', 'rtl'); main.setAttribute('lang', 'ar'); } else { main.removeAttribute('dir'); main.removeAttribute('lang'); }
    if (rtlMain) {
      if (!b) { b = document.createElement('div'); b.id = 'i18n-note'; b.setAttribute('data-noi18n', ''); b.setAttribute('dir', 'ltr'); b.setAttribute('lang', LANG);
        b.style.cssText = 'position:sticky;top:0;z-index:40;background:#FFF6E8;border-bottom:1px solid #f1dcb8;padding:8px 14px;font-size:13.5px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap';
        main.prepend(b); }
      if (b.dataset.l !== LANG) { b.dataset.l = LANG; b.innerHTML = `<span>${NOTE[LANG][0]}</span><button type="button" style="all:unset;cursor:pointer;font-weight:700;text-decoration:underline">${NOTE[LANG][1]}</button>`;
      b.querySelector('button').onclick = () => setLang('ar'); }
    } else if (b) b.remove();
  }, 350); };

  /* session languages: Arabic (native), French (good), English (acceptable); not Kabyle. Said clearly on session pages */
  const SESS = { fr: 'Les séances se déroulent en arabe ou en français (anglais possible).', en: 'Sessions are held in Arabic or French; English is also possible.', kab: 'Tiɣimiyin ttilint s taɛrabt neɣ s tefransist (tanglizit tezmer). Ur ttilint ara s teqbaylit.' };
  const SESS_ROUTES = ['#services', '#booking', '#clinic', '#for-clients', '#groups', '#events'];
  const checkSess = () => { const main = document.getElementById('main'); if (!main) return; let b = document.getElementById('i18n-sess');
    if (!SESS[LANG] || !SESS_ROUTES.includes(location.hash || '')) { b && b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'i18n-sess'; b.setAttribute('data-noi18n', ''); b.setAttribute('role', 'note');
      b.style.cssText = 'background:#EEF2FB;border-bottom:1px solid #d6dff2;padding:10px 14px;font-weight:700;text-align:center;font-size:14.5px;color:#1F2F5C'; main.prepend(b); }
    const v = '🗣 ' + SESS[LANG]; if (b.textContent !== v) b.textContent = v; };

  /* language switcher */
  const css = document.createElement('style');
  css.textContent = `.lsw{position:relative}.lsw>button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;font-weight:700;font-size:13.5px;padding:7px 11px;border-radius:99px;border:1.5px solid var(--line,#dde3ee);background:#fff;color:var(--ink,#1F2F5C)}
.lsw>button svg{width:16px;height:16px}.lsw ul{position:absolute;top:calc(100% + 6px);inset-inline-end:0;list-style:none;margin:0;padding:6px;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(31,47,92,.18);min-width:160px;display:none;z-index:200}
.lsw.open ul{display:block}.lsw li button{all:unset;cursor:pointer;display:block;width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;font-weight:600}.lsw li button:hover,.lsw li button[aria-current=true]{background:#EEF2FB}
html[dir=ltr] body{font-family:'IBM Plex Sans','IBM Plex Sans Arabic',system-ui,sans-serif}
@media(max-width:700px){.lsw>button span{display:none}.lsw>button{padding:0;width:38px;height:38px;justify-content:center;box-sizing:border-box}}`;
  document.head.appendChild(css);
  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>';
  const sw = () => {
    let box = document.getElementById('lsw');
    if (!box) { const bar = document.querySelector('header .hbar'); if (!bar) return;
      box = document.createElement('div'); box.className = 'lsw'; box.id = 'lsw'; box.setAttribute('data-noi18n', '');
      const q = bar.querySelector('.qbtn'); q ? bar.insertBefore(box, q) : bar.appendChild(box);
      document.addEventListener('click', e => { if (!e.target.closest('#lsw')) box.classList.remove('open'); }); }
    const cur = LANGS.find(l => l.k === LANG);
    box.innerHTML = `<button type="button" aria-haspopup="true" aria-label="Language · اللغة">${GLOBE}<span>${cur.n}</span></button><ul role="menu">${LANGS.map(l => `<li><button type="button" role="menuitem" lang="${l.html}" data-l="${l.k}" aria-current="${l.k === LANG}">${l.n}</button></li>`).join('')}</ul>`;
    box.firstChild.onclick = () => box.classList.toggle('open');
    box.querySelector('ul').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { box.classList.remove('open'); setLang(b.dataset.l); } };
  };

  const apply = () => {
    const L = LANGS.find(l => l.k === LANG);
    document.documentElement.lang = L.html; document.documentElement.dir = L.dir;
    document.body && document.body.setAttribute('data-lang', LANG);
    walk(document.body); sw(); checkNote(); checkSess();
    const t = document.querySelector('title'); if (t) { if (!t.dataset.ar) t.dataset.ar = t.textContent; t.textContent = LANG === 'ar' ? t.dataset.ar : (tr(t.dataset.ar) || t.dataset.ar); }
    document.dispatchEvent(new CustomEvent('tw:lang', { detail: LANG }));
  };
  function setLang(l) { if (!LANGS.some(x => x.k === l)) return; LANG = l; put(l); apply(); }

  const own = n => n && n.nodeType === 1 && (n.id === 'i18n-note' || n.id === 'i18n-sess' || (n.closest && n.closest('#i18n-note,#i18n-sess')));
  const mo = new MutationObserver(ms => { ms = ms.filter(m => !own(m.target) && ![...m.addedNodes].every(own) || (m.addedNodes.length === 0 && m.removedNodes.length && !own(m.target))); for (const m of ms) m.addedNodes.forEach(walk); if (ms.some(m => m.target.id === 'main' || (m.target.closest && m.target.closest('#main')))) { checkNote(); checkSess(); } });
  const start = () => { apply(); mo.observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();

  window.TWI18N = { get lang() { return LANG; }, set: setLang, t: s => tr(s) || s, langs: LANGS };
})();
