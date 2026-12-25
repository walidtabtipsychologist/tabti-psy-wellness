/* Night mode / eye protection: day → night → night + warm light. Choice kept on this device. */
(function () {
const T = window.TW, { $, ic } = T;
const MODES = [['day', 'الوضع النهاري', '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
  ['eye', 'حماية العين (نهاري دافئ)', '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
  ['night', 'الوضع الليلي', '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'],
  ['warm', 'الوضع الليلي + حماية العين (ضوء دافئ)', '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M15 3l.6 1.4L17 5l-1.4.6L15 7l-.6-1.4L13 5l1.4-.6z" fill="currentColor"/>']];
const NIGHT_ENABLED = true;
const cur = () => { if (!NIGHT_ENABLED) return 'day'; const m = T.store.get('theme'); return MODES.some(x => x[0] === m) ? m : 'day'; };
const apply = m => {
  document.documentElement.dataset.theme = m;
  const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = m === 'day' || m === 'eye' ? '#1B5E91' : '#1E1E24';
  const b = $('.nbtn'); if (b) { const x = MODES.find(y => y[0] === m); b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x[2]}</svg>`; b.title = x[1] + ' (اضغط للتبديل)'; b.setAttribute('aria-label', x[1]); }
};
const ob = T.boot2; T.boot2 = () => {
  ob();
  const h = $('.hbar'); if (!NIGHT_ENABLED || !h || $('.nbtn')) return;
  const b = document.createElement('button'); b.className = 'sbtn nbtn'; b.type = 'button';
  b.onclick = () => { const i = MODES.findIndex(x => x[0] === cur()), n = MODES[(i + 1) % MODES.length]; T.store.set('theme', n[0]); apply(n[0]); T.toast(n[1]); T.sfx && T.sfx(n[0] === 'day' ? 'rise' : 'soft'); };
  const ref = $('#hcta', h); ref ? h.insertBefore(b, ref) : h.appendChild(b);
  apply(cur());
};
apply(cur());
})();
