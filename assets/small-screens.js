// Burger menu for small screens. Its links are read from the desktop menu, so there is one list to maintain.
(function () {
  var root = document.documentElement;
  root.classList.add('bm-js'); // set before first paint so the desktop menu never flashes

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('nav[aria-label=Main]');
    if (!nav) { root.classList.remove('bm-js'); return; }
    var row = nav.parentElement, host = row.parentElement;

    function link(href, text, cls) {
      var a = document.createElement('a');
      a.href = href; a.textContent = text;
      if (cls) a.className = cls;
      return a;
    }

    var menu = document.createElement('nav');
    menu.className = 'bm'; menu.id = 'burger-menu'; menu.setAttribute('aria-label', 'Menu');
    var group = 0;
    Array.prototype.forEach.call(nav.children, function (item) {
      if (!item.classList.contains('dd')) {
        menu.appendChild(link(item.getAttribute('href'), item.textContent.trim(), 'bm-top'));
        return;
      }
      var section = document.createElement('section'), title = document.createElement('p');
      title.textContent = item.querySelector('.navl').textContent.trim();
      section.appendChild(title);
      document.querySelectorAll('#mm-' + group++ + ' .mm-i').forEach(function (a) {
        var name = a.querySelector('b em') || a.querySelector('b');
        section.appendChild(link(a.getAttribute('href'), name.textContent.trim()));
      });
      menu.appendChild(section);
    });
    var login = row.querySelector('a.btn-s');
    if (login) menu.appendChild(link(login.href, login.textContent.trim(), 'bm-login'));

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'bm-btn';
    btn.setAttribute('aria-controls', menu.id);
    btn.innerHTML = '<i aria-hidden="true"><b></b></i>';
    row.appendChild(btn);
    host.classList.add('bm-host');
    host.appendChild(menu);

    function isOpen() { return root.classList.contains('bm-open'); }
    function fit() { menu.style.maxHeight = window.innerHeight - host.getBoundingClientRect().bottom + 'px'; }
    function set(open) {
      root.classList.toggle('bm-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) fit();
    }
    set(false);

    btn.addEventListener('click', function () { set(!isOpen()); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); } });
    ['click', 'focusin'].forEach(function (type) {
      document.addEventListener(type, function (e) { if (isOpen() && !host.contains(e.target)) set(false); });
    });
    window.addEventListener('resize', function () { if (isOpen()) fit(); });
    window.matchMedia('(max-width:880px)').addEventListener('change', function () { set(false); });
  });
})();
