/* installable web app: service worker + install button (works when hosted on your own https domain) */
(function () {
  try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { }); } catch (e) { }
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    var b = document.createElement('button'); b.className = 'btn p install'; b.type = 'button'; b.textContent = 'ثبّت التطبيق على جهازك';
    b.onclick = function () { deferred.prompt(); deferred.userChoice.finally(function () { b.remove(); deferred = null; }); };
    document.body.appendChild(b);
  });
})();
