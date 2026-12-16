// Interaktywna mapa doliny: każdy punkt to dział strony.
// Dane (opisy, linki, szlaki) są w <script type="application/json" class="map-data"> obok mapy.
(function () {
  document.querySelectorAll('.map-wrap').forEach(function (wrap) {
    var dataEl = wrap.querySelector('.map-data');
    if (!dataEl) return;
    var data = JSON.parse(dataEl.textContent);
    var nodes = wrap.querySelectorAll('.node');
    var trails = wrap.querySelectorAll('[data-t]');
    var card = wrap.querySelector('.map-card');
    var f = {};
    if (card) card.querySelectorAll('[data-f]').forEach(function (el) { f[el.dataset.f] = el; });

    function show(hot) {
      nodes.forEach(function (n) {
        n.classList.toggle('hot', !!hot && n.dataset.k === hot);
        n.classList.toggle('dim', !!hot && n.dataset.k !== hot);
      });
      trails.forEach(function (t) {
        var on = hot && data.trails[t.dataset.t].indexOf(hot) >= 0;
        t.classList.toggle('hot', !!on);
        t.classList.toggle('dim', !!hot && !on);
      });
      var info = data.info[hot || ''];
      if (!card || !info) return;
      f.label.textContent = info.label;
      f.title.textContent = info.title;
      f.text.textContent = info.text;
      if (info.href) {
        f.link.hidden = false;
        f.link.href = info.href;
        f.link.textContent = info.cta + ' →';
      } else {
        f.link.hidden = true;
      }
    }

    nodes.forEach(function (n) {
      n.addEventListener('mouseenter', function () { show(n.dataset.k); });
      n.addEventListener('focus', function () { show(n.dataset.k); });
      n.addEventListener('mouseleave', function () { show(''); });
      n.addEventListener('blur', function () { show(''); });
    });
  });
})();
