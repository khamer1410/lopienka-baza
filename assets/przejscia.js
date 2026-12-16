// Efekt „splash” po kliknięciu punktu na mapie.
// Kliknięte kółko z ikoną rośnie w kolorze działu na cały ekran, potem przechodzimy na nową stronę,
// a ta wyłania się z tego koloru (View Transitions między dokumentami, patrz przejscia.css).
// Skrypt musi być w <head> bez async/defer, żeby zdążyć przed pierwszym rysowaniem strony.
(function () {
  var KEY = 'lopienka-vt';
  var DUR = 560;
  var EASE = 'cubic-bezier(.65, 0, .35, 1)';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('click', function (e) {
    var node = e.target.closest && e.target.closest('.map-wrap .node');
    if (!node || reduced.matches || e.defaultPrevented || e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var disc = node.querySelector('.disc');
    if (!disc || !node.getAttribute('href')) return;
    e.preventDefault();
    splash(node, disc);
  });

  function splash(node, disc) {
    var r = disc.getBoundingClientRect();
    var cs = getComputedStyle(node);
    var c = cs.getPropertyValue('--c').trim() || '#24392D';
    var ic = cs.getPropertyValue('--ic').trim() || '#FFFFFF';
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    var size = r.width;
    var reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var scale = (reach * 2) / size + 1;

    var layer = document.createElement('div');
    layer.className = 'splash';
    layer.setAttribute('aria-hidden', 'true');
    var dot = document.createElement('div');
    var icon = document.createElement('div');
    var base = 'position:fixed;left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;';
    dot.style.cssText = base + 'border-radius:50%;background:' + c + ';will-change:transform';
    icon.style.cssText = base + 'display:flex;align-items:center;justify-content:center;color:' + ic;
    icon.innerHTML = disc.innerHTML;
    icon.querySelectorAll('g').forEach(function (g) { g.style.stroke = ic; });
    icon.querySelectorAll('span').forEach(function (s) { s.style.color = ic; });
    layer.style.cssText = 'position:fixed;inset:0;z-index:1000;pointer-events:none';
    layer.appendChild(dot);
    layer.appendChild(icon);
    document.body.appendChild(layer);
    document.documentElement.classList.add('splashing');

    dot.animate([{ transform: 'scale(1)' }, { transform: 'scale(' + scale + ')' }],
      { duration: DUR, easing: EASE, fill: 'forwards' });
    icon.animate([
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(3.2)', opacity: 1, offset: 0.6 },
      { transform: 'scale(3.8)', opacity: 0 }
    ], { duration: DUR, easing: EASE, fill: 'forwards' });

    setTimeout(function () {
      sessionStorage.setItem(KEY, JSON.stringify({ c: c }));
      // W podglądzie kierunków strona jest w ramce: link z target="_top" otwiera podstronę na całym oknie.
      var win = node.target === '_top' ? window.top : window;
      win.location.href = node.href;
    }, DUR);
  }

  // Powrót przyciskiem „wstecz” może przywrócić stronę z pamięci razem z kolorową warstwą: sprzątamy.
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.splash').forEach(function (el) { el.remove(); });
    document.documentElement.classList.remove('splashing');
  });

  window.addEventListener('pagereveal', function (e) {
    var raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!e.viewTransition || !raw) return;
    var root = document.documentElement;
    root.style.setProperty('--vt-c', JSON.parse(raw).c);
    root.dataset.vt = 'splash';
    e.viewTransition.finished.finally(function () {
      delete root.dataset.vt;
      root.style.removeProperty('--vt-c');
    });
  });
})();
