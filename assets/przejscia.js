// Przejście „kołem” po kliknięciu punktu na mapie.
// Stara strona zapamiętuje miejsce kliknięcia, nowa otwiera się kołem z tego miejsca.
// Skrypt musi być w <head> bez async/defer, żeby zdążyć przed pierwszym rysowaniem strony.
(function () {
  var KEY = 'lopienka-vt';

  document.addEventListener('click', function (e) {
    var node = e.target.closest && e.target.closest('.map-wrap .node');
    if (!node) { sessionStorage.removeItem(KEY); return; }
    var r = node.getBoundingClientRect();
    sessionStorage.setItem(KEY, JSON.stringify({
      x: Math.round(r.left + r.width / 2),
      y: Math.round(r.top + r.height / 2)
    }));
  }, true);

  window.addEventListener('pagereveal', function (e) {
    var raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!e.viewTransition || !raw) return;
    var p = JSON.parse(raw);
    var root = document.documentElement;
    root.style.setProperty('--vt-x', p.x + 'px');
    root.style.setProperty('--vt-y', p.y + 'px');
    root.dataset.vt = 'kolo';
    e.viewTransition.finished.finally(function () {
      delete root.dataset.vt;
      root.style.removeProperty('--vt-x');
      root.style.removeProperty('--vt-y');
    });
  });
})();
