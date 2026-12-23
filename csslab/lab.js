/* CSS Bilgi Laboratuvarı - sahne motoru */
(function (w) {
  var LAB = {};

  // Çevrimdışı çizilmiş Samsun illüstrasyonu (resim yerine kullanılır)
  var SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">' +
    '<rect width="600" height="400" fill="#bae6fd"/><rect y="0" width="600" height="120" fill="#7dd3fc"/>' +
    '<circle cx="500" cy="80" r="40" fill="#fde047"/>' +
    '<ellipse cx="120" cy="70" rx="50" ry="16" fill="#fff" opacity=".9"/><ellipse cx="160" cy="60" rx="34" ry="14" fill="#fff" opacity=".9"/>' +
    '<path d="M0 260 Q70 170 170 215 T300 250 L300 300 L0 300Z" fill="#4ade80"/>' +
    '<rect y="250" width="600" height="150" fill="#0ea5e9"/>' +
    '<path d="M0 270 Q40 262 80 270 T160 270 T240 270 T320 270 T400 270 T480 270 T560 270 T640 270" stroke="#38bdf8" stroke-width="5" fill="none"/>' +
    '<path d="M0 330 Q40 322 80 330 T160 330 T240 330 T320 330 T400 330 T480 330 T560 330 T640 330" stroke="#38bdf8" stroke-width="5" fill="none"/>' +
    '<rect x="70" y="190" width="70" height="52" fill="#fef3c7"/><polygon points="62,192 105,152 148,192" fill="#dc2626"/>' +
    '<rect x="96" y="212" width="18" height="30" fill="#92400e"/><rect x="76" y="202" width="14" height="14" fill="#38bdf8"/><rect x="120" y="202" width="14" height="14" fill="#38bdf8"/>' +
    '<rect x="470" y="150" width="34" height="100" fill="#fff"/><rect x="470" y="170" width="34" height="14" fill="#dc2626"/><rect x="470" y="204" width="34" height="14" fill="#dc2626"/>' +
    '<rect x="466" y="136" width="42" height="14" fill="#1e293b"/><polygon points="466,136 487,114 508,136" fill="#dc2626"/>' +
    '<polygon points="230,285 400,285 380,325 255,325" fill="#1e293b"/><rect x="238" y="272" width="150" height="13" fill="#f1f5f9"/>' +
    '<rect x="290" y="240" width="50" height="32" fill="#e2e8f0"/><rect x="306" y="212" width="18" height="30" fill="#dc2626"/><rect x="306" y="212" width="18" height="7" fill="#111827"/>' +
    '<rect x="262" y="236" width="4" height="40" fill="#475569"/><rect x="364" y="236" width="4" height="40" fill="#475569"/>' +
    '<text x="300" y="378" text-anchor="middle" font-family="Arial" font-weight="700" font-size="30" fill="#fff">SAMSUN</text></svg>';
  LAB.R = 'data:image/svg+xml;utf8,' + encodeURIComponent(SVG);
  function coz(s) { return (s || '').replace(/@R/g, LAB.R); }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function kur(yer, spec, mini, onciz) {
    var kar = spec.kareler, n = kar.length, cur = 0, tick = null, oyn = null, oynuyor = !mini && n > 1;
    var sat = 1;
    kar.forEach(function (f) { if (f.kod) sat = Math.max(sat, f.kod.split('\n').length); });
    var barH = sat * 21 + 18, capH = 46;
    var kap = el('div', 'sahnekap' + (mini ? ' mini' : ''));
    var sh = el('div', 'sahne');
    var kodbar = el('div', 'kodbar', '<i>CSS</i><pre></pre>'); kodbar.style.minHeight = barH + 'px';
    var alan = el('div', 'alan'); alan.style.top = barH + 'px'; alan.style.bottom = capH + 'px';
    var cap = el('div', 'cap'); cap.style.height = capH + 'px';
    sh.appendChild(kodbar); sh.appendChild(alan); sh.appendChild(cap);
    kap.appendChild(sh); yer.appendChild(kap);
    var pre = kodbar.querySelector('pre');

    function olc() {
      var s = kap.clientWidth / 640;
      if (!s) return;
      sh.style.transform = 'scale(' + s + ')';
      kap.style.height = (330 * s) + 'px';
    }
    olc();
    if (w.ResizeObserver) { new ResizeObserver(olc).observe(kap); }
    w.addEventListener('resize', olc);

    function zonlar() {
      var f = kar[cur];
      var eski = alan.querySelectorAll('.zon');
      for (var i = 0; i < eski.length; i++) eski[i].parentNode.removeChild(eski[i]);
      var mod = f.ovl !== undefined ? f.ovl : spec.ovl;
      if (mod !== 'margin') return;
      var hs = alan.querySelectorAll('.hedef');
      for (var j = 0; j < hs.length; j++) {
        var h = hs[j], cs = getComputedStyle(h);
        var t = Math.max(0, parseFloat(cs.marginTop) || 0), r = Math.max(0, parseFloat(cs.marginRight) || 0),
          b = Math.max(0, parseFloat(cs.marginBottom) || 0), l = Math.max(0, parseFloat(cs.marginLeft) || 0);
        var L = h.offsetLeft, T = h.offsetTop, W = h.offsetWidth, H = h.offsetHeight;
        var rc = [[L - l, T - t, W + l + r, t], [L + W, T, r, H], [L - l, T + H, W + l + r, b], [L - l, T, l, H]];
        rc.forEach(function (q) {
          if (q[2] <= 0 || q[3] <= 0) return;
          var z = el('div', 'zon');
          z.style.cssText = 'left:' + q[0] + 'px;top:' + q[1] + 'px;width:' + q[2] + 'px;height:' + q[3] + 'px';
          alan.appendChild(z);
        });
      }
    }

    function ciz(i) {
      cur = i; var f = kar[i];
      pre.innerHTML = f.kod || '';
      cap.innerHTML = '<div>' + (f.e || '') + '</div>';
      if (spec.demo && f.s != null && f.html == null) {
        if (alan.getAttribute('data-d') !== '1') { alan.innerHTML = coz(spec.demo); alan.setAttribute('data-d', '1'); }
        var hs = alan.querySelectorAll('.hedef');
        for (var k = 0; k < hs.length; k++) hs[k].style.cssText = coz((spec.taban || '') + ';' + f.s);
        if (f.c != null) { var c = alan.querySelector('.cont'); if (c) c.style.cssText = f.c; }
      } else {
        alan.innerHTML = coz(f.html || ''); alan.setAttribute('data-d', '0');
      }
      if (mini) { zonlar(); }
      else {
        if (tick) clearInterval(tick);
        var say = 0; zonlar();
        tick = setInterval(function () { zonlar(); if (++say > 22) { clearInterval(tick); tick = null; } }, 40);
      }
      if (ctrl) ctrl.guncel();
      if (onciz) onciz(i);
    }

    var ctrl = null;
    function git(i) { ciz((i + n) % n); }
    function oyna() {
      if (oyn) clearInterval(oyn);
      if (oynuyor) oyn = setInterval(function () { git(cur + 1); }, spec.sure || 3200);
    }

    if (!mini && n > 1) {
      var kn = el('div', 'kontrol');
      var bOyna = el('button', null, '⏸'), bOnc = el('button', null, '◀'), bSon = el('button', null, '▶');
      var nk = el('div', 'noktalar'), say = el('span', 'sayac');
      kn.appendChild(bOyna); kn.appendChild(bOnc); kn.appendChild(nk); kn.appendChild(bSon); kn.appendChild(say);
      yer.appendChild(kn);
      var dots = [];
      for (var d = 0; d < n; d++) {
        (function (d) {
          var ii = el('i'); ii.title = (d + 1) + '. adım';
          ii.onclick = function () { oynuyor = false; bOyna.innerHTML = '▶'; oyna(); git(d); };
          nk.appendChild(ii); dots.push(ii);
        })(d);
      }
      bOyna.onclick = function () { oynuyor = !oynuyor; bOyna.innerHTML = oynuyor ? '⏸' : '▶'; if (oyn) clearInterval(oyn); oyna(); };
      bOnc.onclick = function () { oynuyor = false; bOyna.innerHTML = '▶'; oyna(); git(cur - 1); };
      bSon.onclick = function () { oynuyor = false; bOyna.innerHTML = '▶'; oyna(); git(cur + 1); };
      ctrl = { guncel: function () { dots.forEach(function (x, j) { x.className = j === cur ? 'a' : ''; }); say.textContent = (cur + 1) + ' / ' + n; } };
    }

    var bas = mini ? (spec.kapak != null ? spec.kapak : (n > 2 ? Math.floor(n / 2) : n - 1)) : 0;
    ciz(bas);
    if (!mini) oyna();
    return { git: git, n: n, dur: function () { oynuyor = false; if (oyn) clearInterval(oyn); } };
  }

  LAB.mini = function (yer, spec) { return kur(yer, spec, true); };

  LAB.bul = function (id) {
    var D = w.LABDATA, r = null;
    D.konular.forEach(function (k) { k.sayfalar.forEach(function (s) { if (s.id === id) r = s; }); });
    return r;
  };

  LAB.sayfa = function (id) {
    var s = LAB.bul(id);
    var yer = document.getElementById('sahne');
    var tab = document.getElementById('degerler');
    var kont = kur(yer, s.spec, false, function (i) {
      if (!tab) return;
      var rows = tab.querySelectorAll('tr.sat');
      for (var j = 0; j < rows.length; j++) rows[j].className = 'sat' + (j === i ? ' aktif' : '');
    });
    if (tab && s.spec.kareler.length > 1) {
      var h = '<table class="tablo"><tr><th style="width:42%">Yazım</th><th>Ne olur?</th></tr>';
      s.spec.kareler.forEach(function (f, i) {
        h += '<tr class="sat" data-i="' + i + '"><td class="kd">' + (f.kod || '') + '</td><td>' + (f.e || '') + '</td></tr>';
      });
      tab.innerHTML = h + '</table>';
      tab.addEventListener('click', function (e) {
        var tr = e.target; while (tr && tr.tagName !== 'TR') tr = tr.parentNode;
        if (tr && tr.getAttribute('data-i') != null) { kont.dur(); kont.git(parseInt(tr.getAttribute('data-i'), 10)); }
      });
      tab.querySelectorAll('tr.sat')[0].className = 'sat aktif';
    } else if (tab) { tab.parentNode.style.display = 'none'; }
  };

  w.LAB = LAB;
})(window);
