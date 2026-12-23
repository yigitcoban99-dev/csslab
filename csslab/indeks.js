(function () {
  var D = LABDATA, menu = document.getElementById('menu'), sag = document.getElementById('sag');
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function konuBul(id) { return D.konular.filter(function (k) { return k.id === id; })[0]; }
  var acik = null;

  D.konular.forEach(function (k) {
    var d = el('div', 'konu'); d.id = 'k-' + k.id;
    var b = el('button', 'kb', '<span class="ok">▶</span><span>' + k.ik + ' ' + k.ad + '</span><small>' + k.sayfalar.length + '</small>');
    var alt = el('div', 'alt');
    k.sayfalar.forEach(function (s) {
      var c = el('button', null, s.menu); c.setAttribute('data-s', s.id);
      c.onclick = function () { sec(k.id, s.id); };
      alt.appendChild(c);
    });
    b.onclick = function () { if (acik === k.id) kapat(); else konuAc(k.id); };
    d.appendChild(b); d.appendChild(alt); menu.appendChild(d);
  });

  function menuGuncel(kid, sid) {
    D.konular.forEach(function (k) {
      var d = document.getElementById('k-' + k.id);
      d.className = 'konu' + (k.id === kid ? ' ac' : '');
      var bs = d.querySelectorAll('.alt button');
      for (var i = 0; i < bs.length; i++) bs[i].className = (bs[i].getAttribute('data-s') === sid) ? 'sec' : '';
    });
  }
  function hash(h) { try { history.replaceState(null, '', '#' + h); } catch (e) { location.hash = h; } }

  function kart(k, s, buyuk) {
    var a = el('a', 'kart' + (buyuk ? ' buyuk' : ''));
    a.href = 'sayfalar/' + s.id + '.html';
    var th = el('div'); a.appendChild(th);
    a.appendChild(el('span', 'kbaslik', s.ad));
    a.appendChild(el('span', 'ktr', s.tr));
    if (buyuk) a.appendChild(el('span', 'acbtn', 'Anlatımı aç →'));
    return { a: a, th: th, s: s };
  }
  function ciz(liste) { liste.forEach(function (x) { LAB.mini(x.th, x.s.spec); }); }

  function hosgeldin() {
    acik = null; menuGuncel(null, null); hash('');
    sag.innerHTML = '<h2>Hoş geldin 👋</h2><p class="alt-yazi">Bir konuya tıkla; komutlar açılsın. Küçük resimler canlı bir örnek gösterir, <b>resme tıklayınca</b> o komutun anlatımı açılır.</p>';
    var g = el('div', 'izgara'), l = [];
    D.konular.forEach(function (k) {
      var s = k.sayfalar[Math.min(1, k.sayfalar.length - 1)];
      var a = el('a', 'kart konukart'); a.href = '#' + k.id;
      var th = el('div'); a.appendChild(th);
      a.appendChild(el('span', 'kbaslik', k.ik + ' ' + k.ad));
      a.appendChild(el('span', 'ktr', k.ac + ' · ' + k.sayfalar.length + ' komut'));
      a.onclick = function (e) { e.preventDefault(); konuAc(k.id); };
      g.appendChild(a); l.push({ th: th, s: s });
    });
    sag.appendChild(g); ciz(l); sag.scrollTop = 0;
  }
  function kapat() { hosgeldin(); }

  function konuAc(id) {
    var k = konuBul(id); acik = id; menuGuncel(id, null); hash(id);
    sag.innerHTML = '<h2>' + k.ik + ' ' + k.ad + '</h2><p class="alt-yazi">' + k.ac + '. Bir resme tıkla, anlatımı açılsın.</p>';
    var g = el('div', 'izgara'), l = [];
    k.sayfalar.forEach(function (s) { var c = kart(k, s); g.appendChild(c.a); l.push(c); });
    sag.appendChild(g); ciz(l); sag.scrollTop = 0;
    var m = document.getElementById('k-' + id); if (m) m.scrollIntoView({ block: 'nearest' });
  }
  function sec(kid, sid) {
    var k = konuBul(kid); acik = kid; menuGuncel(kid, sid); hash(kid + '/' + sid);
    var s = k.sayfalar.filter(function (x) { return x.id === sid; })[0];
    sag.innerHTML = '<h2>' + k.ik + ' ' + k.ad + '</h2>';
    var b = kart(k, s, true); sag.appendChild(b.a);
    sag.appendChild(el('p', 'alt-yazi', 'Bu konudaki diğer komutlar:'));
    var g = el('div', 'izgara'), l = [b];
    k.sayfalar.forEach(function (x) { if (x.id !== sid) { var c = kart(k, x); g.appendChild(c.a); l.push(c); } });
    sag.appendChild(g); ciz(l); sag.scrollTop = 0;
  }
  var h = location.hash.replace('#', '').split('/');
  if (h[0] && konuBul(h[0])) { if (h[1]) sec(h[0], h[1]); else konuAc(h[0]); } else hosgeldin();
})();
