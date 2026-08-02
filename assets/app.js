/* SHOWCASE-1 lightbox: browse every photo of a pin. */
(function () {
  var lb = document.getElementById('lb'),
      img = document.getElementById('lb-img'),
      nameEl = document.getElementById('lb-name'),
      countEl = document.getElementById('lb-count'),
      shots = [], i = 0, opener = null;

  function show() {
    img.src = shots[i];
    countEl.textContent = shots.length > 1 ? (i + 1) + ' / ' + shots.length : '';
  }
  function open(list, name, btn) {
    shots = list; i = 0; opener = btn;
    nameEl.textContent = name;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    show();
  }
  function close() {
    lb.hidden = true; img.src = '';
    document.body.style.overflow = '';
    if (opener) { opener.focus(); opener = null; }
  }
  function step(d) {
    if (shots.length < 2) return;
    i = (i + d + shots.length) % shots.length;
    show();
  }

  document.querySelectorAll('.card-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var raw = btn.getAttribute('data-photos');
      if (!raw) return;
      open(raw.split('|'), btn.getAttribute('data-name') || '', btn);
    });
  });

  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
  document.getElementById('lb-next').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  // swipe on touch devices
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, {passive: true});
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    x0 = null;
  }, {passive: true});
})();
