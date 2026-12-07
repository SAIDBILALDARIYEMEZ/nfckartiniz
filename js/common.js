/* Ortak: ikonlar, üst menü, alt bilgi, iletişim balonu, SSS, öncesi/sonrası */
function icon(name) { return '<span class="ic">' + (window.ICONS[name] || '') + '</span>'; }
function brand(name) {
  if (name === 'sahibinden') return '<span class="disc d-sahibinden">S</span>';
  return '<span class="disc d-' + name + '">' + (window.BRANDS[name] || '') + '</span>';
}
function hydrateIcons(root) {
  (root || document).querySelectorAll('[data-i]').forEach(function (el) {
    el.outerHTML = icon(el.getAttribute('data-i'));
  });
}
function stars(n) {
  var s = '<span class="stars" aria-label="' + n + ' / 5">';
  for (var i = 1; i <= 5; i++) s += '<span class="ic' + (i > n ? ' off' : '') + '">' + window.ICONS.star + '</span>';
  return s + '</span>';
}

function renderHeader(active) {
  var links = [['index.html', 'Ana Sayfa', 'home'], ['urunler.html', 'Ürünler', 'urunler'], ['index.html#nasil', 'Nasıl Çalışır', 'nasil'], ['index.html#sss', 'SSS', 'sss']];
  var nav = links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === active ? ' class="on"' : '') + '>' + l[1] + '</a>'; }).join('');
  document.getElementById('hdr').outerHTML =
    '<header class="hdr"><div class="wrap">' +
    '<a class="logo" href="index.html" aria-label="NFC Kartınız — ana sayfa"><img src="images/logo.png" alt="NFC Kartınız"></a>' +
    '<nav class="nav" id="nav">' + nav + '</nav>' +
    '<a class="btn btn-cta btn-sm" href="urunler.html">Ürünleri İncele</a>' +
    '<button class="menu-btn" type="button" aria-label="Menü" onclick="document.getElementById(\'nav\').classList.toggle(\'open\')">' + icon('menu') + '</button>' +
    '</div></header>';
}

function renderFooter() {
  var col = function (h, items) {
    return '<div><h4>' + h + '</h4><ul>' + items.map(function (i) { return '<li><a href="' + i[1] + '"' + (i[2] ? ' target="_blank" rel="noopener"' : '') + '>' + i[0] + '</a></li>'; }).join('') + '</ul></div>';
  };
  document.getElementById('ftr').outerHTML =
    '<footer class="ftr"><div class="wrap"><div class="cols">' +
    '<div><img src="images/logo-beyaz.png" alt="NFC Kartınız"><p>Seçtiğin platforma göre kodlanmış NFC kart ve standlar. Kutudan çıkar, masana koy, kullan.</p>' +
    '<h4 style="margin-top:28px">Bizden haberdar olun</h4><div class="soc">' +
    '<a href="' + IG_URL + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon('instagram') + '</a>' +
    '<a href="#" aria-label="TikTok">' + icon('music') + '</a>' +
    '<a href="#" aria-label="YouTube">' + icon('youtube') + '</a></div></div>' +
    col('Ürünler', [['Standlar', 'urunler.html#stand'], ['Kartlar', 'urunler.html#kart'], ['4’lü Setler', 'urun.html?model=stand&kanal=set']]) +
    col('Bilgi', [['Nasıl çalışır', 'index.html#nasil'], ['Sıkça sorulan sorular', 'index.html#sss'], ['Kargo ve teslimat', 'index.html#sss']]) +
    col('İletişim', [['Instagram’dan yaz', IG_URL, true]]) +
    '</div><div class="bottom"><span>© 2026 NFC Kartınız</span><nav>' +
    ['Gizlilik Politikası', 'KVKK Aydınlatma Metni', 'İade ve Değişim', 'Mesafeli Satış Sözleşmesi'].map(function (l) { return '<a href="#">' + l + '</a>'; }).join('') +
    '</nav></div><div class="sample-note">Örnek içerik: Sayfadaki müşteri yorumları, puanlar, istatistikler ve oranlar temsilidir.</div></div></footer>';
}

function renderBubble() {
  var d = document.createElement('div');
  d.className = 'bubble';
  d.innerHTML =
    '<div class="bubble-panel" role="dialog" aria-label="Bize ulaşın"><div class="top"><b>Merhaba! Bir sorunuz mu var?</b><span>Ürünler, kargo ve sipariş hakkında yazabilirsin.</span></div>' +
    '<div class="body"><a class="btn btn-ig btn-full" href="' + IG_URL + '" target="_blank" rel="noopener">' + icon('instagram') + 'Instagram’dan yaz</a><small>Genelde aynı gün içinde dönüyoruz.</small></div></div>' +
    '<button class="bubble-btn" type="button" aria-label="Bize ulaşın">' + icon('message-circle') + '</button>';
  document.body.appendChild(d);
  var btn = d.querySelector('.bubble-btn');
  btn.addEventListener('click', function () {
    var open = d.classList.toggle('open');
    btn.innerHTML = icon(open ? 'x' : 'message-circle');
  });
}

function renderFAQ(el, items) {
  el.innerHTML = items.map(function (it, i) {
    return '<div class="acc-item' + (i === 0 ? ' open' : '') + '"><button class="acc-q" type="button" aria-expanded="' + (i === 0) + '"><span style="flex:1">' + it[0] + '</span><span class="chev">' + icon('chevron-right') + '</span></button><div class="acc-a"><div><p>' + it[1] + '</p></div></div></div>';
  }).join('');
  el.querySelectorAll('.acc-q').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.parentNode, was = item.classList.contains('open');
      el.querySelectorAll('.acc-item').forEach(function (x) { x.classList.remove('open'); x.querySelector('.acc-q').setAttribute('aria-expanded', 'false'); });
      if (!was) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
}

function renderReviews(el) {
  el.innerHTML = REVIEWS.map(function (r) {
    return '<div class="card rev lift">' + stars(r[2]) + '<p>' + r[3] + '</p><div class="who"><span class="av">' + r[0].charAt(0) + '</span><div><b>' + r[0] + '</b><small>' + r[1] + '</small></div></div></div>';
  }).join('');
}

function initBeforeAfter(el) {
  var clip = el.querySelector('.before-clip'), bar = el.querySelector('.bar'), bimg = clip.querySelector('img'), drag = false;
  function size() { bimg.style.width = el.offsetWidth + 'px'; }
  function set(p) { p = Math.max(0, Math.min(100, p)); clip.style.width = p + '%'; bar.style.left = p + '%'; }
  function fromX(x) { var r = el.getBoundingClientRect(); set((x - r.left) / r.width * 100); }
  size(); window.addEventListener('resize', size);
  el.addEventListener('mousedown', function (e) { drag = true; fromX(e.clientX); });
  el.addEventListener('touchstart', function (e) { drag = true; fromX(e.touches[0].clientX); }, { passive: true });
  window.addEventListener('mousemove', function (e) { if (drag) fromX(e.clientX); });
  window.addEventListener('touchmove', function (e) { if (drag) fromX(e.touches[0].clientX); }, { passive: true });
  window.addEventListener('mouseup', function () { drag = false; });
  window.addEventListener('touchend', function () { drag = false; });
  var knob = el.querySelector('.knob'), pos = 46;
  knob.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') pos -= 4; else if (e.key === 'ArrowRight') pos += 4; else return;
    pos = Math.max(0, Math.min(100, pos)); set(pos); e.preventDefault();
  });
}

function baMarkup(before, after, labels) {
  return '<div class="ba"><img class="after" src="' + after + '" alt="Sonra">' +
    '<div class="before-clip"><img src="' + before + '" alt="Önce"></div>' +
    '<span class="chip l">' + labels[0] + '</span><span class="chip r">' + labels[1] + '</span>' +
    '<div class="bar"><span class="knob" tabindex="0" role="slider" aria-label="Karşılaştırma çubuğu">' + icon('chevron-left') + icon('chevron-right') + '</span></div></div>' +
    '<p class="ba-hint">Karşılaştırmak için çubuğu sürükle</p>';
}

function initCommon(active) {
  renderHeader(active);
  renderFooter();
  renderBubble();
  hydrateIcons();
}
