/* ADDRESS, The Bunglow: menu tabs, mobile nav, photo viewer */
(function () {
  var body = document.getElementById('menu-body');
  var tabs = document.querySelectorAll('.tabs button');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function show(k) {
    body.innerHTML = MENU[k].map(function (c) {
      var li = c.items.map(function (i) {
        return '<li' + (i[2] ? ' class="' + i[2] + '"' : '') + '><span>' + esc(i[0]) + '</span>' + (i[1] ? '<b>' + esc(i[1]) + '</b>' : '') + '</li>';
      }).join('');
      return '<div class="cat"><h3>' + esc(c.title) + '</h3>' + (c.note ? '<p class="note">' + esc(c.note) + '</p>' : '') + '<ul>' + li + '</ul></div>';
    }).join('');
    body.setAttribute('aria-labelledby', 't-' + k);
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.k === k); });
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.k); }); });
  show('food');

  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  function setNav(o) { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  burger.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setNav(false); });

  var lb = document.getElementById('lb'), big = lb.querySelector('img');
  document.querySelectorAll('.grid button').forEach(function (b) {
    b.addEventListener('click', function () {
      var im = b.querySelector('img'); big.src = im.src; big.alt = im.alt;
      if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    });
  });
  lb.addEventListener('click', function (e) { if (e.target !== big) lb.close(); });
})();
