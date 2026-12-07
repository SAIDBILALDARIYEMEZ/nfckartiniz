/* Ürün sayfası: Model → Kanal → Adet */
(function () {
  var qs = new URLSearchParams(location.search);
  var state = {
    model: MODELS.some(function (m) { return m.key === qs.get('model'); }) ? qs.get('model') : 'stand',
    ch: CHANNELS.some(function (c) { return c.key === qs.get('kanal'); }) ? qs.get('kanal') : 'google',
    qty: 1,
    tab: 'acikla'
  };
  var $ = function (id) { return document.getElementById(id); };
  $('orderBtn').href = IG_URL; $('askLink').href = IG_URL;

  [1, 2, 3, 5, 10, 20, 50, 100].forEach(function (n) { var o = document.createElement('option'); o.value = n; o.textContent = n + ' adet'; $('qty').appendChild(o); });
  $('qty').onchange = function () { state.qty = Number(this.value); render(); };

  function discountFor(q) { var off = 0; TIERS.forEach(function (t) { if (q >= t.qty) off = t.off; }); return off; }

  function tabHTML(name) {
    var t = state.tab;
    if (t === 'acikla') return '<p>' + (state.model === 'stand' ? 'Ağırlıklı tabanlı stand, mat baskı.' : 'PVC gövde, mat baskı, yapışkanlı arka yüz.') + ' İçindeki NTAG213 çip pil gerektirmez ve seçtiğin platforma göre önceden kodlanmış gelir. Ürün yıpranmadıkça çalışır.</p>';
    if (t === 'icerik') return '<ul><li>' + (state.ch === 'set' ? '4x NFC ürün — Google Yorum, Instagram, WhatsApp ve Sahibinden için ayrı ayrı kodlanmış' : '1x ' + name + ' (seçtiğiniz platforma göre kodlanmış)') + '</li><li>Ürün kutusu</li></ul>';
    if (t === 'kargo') return '<p>Kargo 1–2 iş günü içinde kapınızda. Türkiye’nin her yerine gönderim yapıyoruz. Kargo ücreti ' + tl(SHIPPING) + '.</p>';
    if (t === 'iade') return '<p>İade taleplerini mesafeli satış mevzuatındaki cayma hakkı süresi içinde alıyoruz. Ürünün kutusuyla ve kullanılmamış durumda olması gerekir. Talebini Instagram üzerinden iletebilirsin.</p>';
    return '<p>NFC destekli iPhone ve Android telefonlarla çalışır. Android tarafında ayarlardan NFC’nin açık olması yeterli.</p>';
  }

  function render() {
    var m = state.model, ch = state.ch;
    var name = productName(m, ch);
    var chan = CHANNELS.filter(function (c) { return c.key === ch; })[0];
    var unit = PRICES[m][ch];
    var off = discountFor(state.qty);
    var total = Math.round(unit * (1 - off / 100)) * state.qty;

    document.title = name + ' — NFC Kartınız';
    history.replaceState(null, '', '?model=' + m + '&kanal=' + ch);
    $('crumbGroup').textContent = m === 'stand' ? 'Standlar' : 'Kartlar';
    $('crumbGroup').href = 'urunler.html#' + m;
    $('crumbName').textContent = name;
    $('name').textContent = name;
    $('intro').textContent = chan.blurb + ' Uygulama indirmesi gerekmez.';
    $('mainImg').src = IMAGES[m][ch]; $('mainImg').alt = name;

    $('thumbs').innerHTML = CHANNELS.map(function (c) {
      return '<button type="button" data-ch="' + c.key + '" class="' + (c.key === ch ? 'on' : '') + '" aria-label="' + c.label + '"><img src="' + IMAGES[m][c.key] + '" alt=""></button>';
    }).join('');

    $('models').innerHTML = MODELS.map(function (x) {
      return '<button type="button" class="choice' + (x.key === m ? ' on' : '') + '" data-m="' + x.key + '"><span class="r"></span><span style="flex:1"><span class="t"><span>' + x.label + '</span><b>' + tl(PRICES[x.key][ch]) + '</b></span><small>' + x.desc + '</small></span></button>';
    }).join('');

    $('channels').innerHTML = CHANNELS.map(function (c) {
      return '<button type="button" class="chip' + (c.key === 'set' ? ' plain' : '') + (c.key === ch ? ' on' : '') + '" data-ch="' + c.key + '">' + (c.key === 'set' ? '' : brand(c.key)) + c.label + '</button>';
    }).join('');

    $('qty').value = state.qty;
    $('tiers').innerHTML = TIERS.map(function (t) {
      var up = Math.round(unit * (1 - t.off / 100)), save = (unit - up) * t.qty;
      return '<button type="button" class="tier' + (t.popular ? ' pop' : '') + (t.qty === state.qty ? ' on' : '') + '" data-q="' + t.qty + '">' +
        (t.popular ? '<span class="tag">EN ÇOK TERCİH</span>' : '') +
        '<span class="q"><b>' + t.qty + ' adet</b>' + (t.off ? '<span>%' + t.off + '</span>' : '') + '</span>' +
        '<div class="u">' + tl(up) + ' / adet</div><div class="s' + (save ? '' : ' none') + '">' + (save ? tl(save) + ' tasarruf' : '—') + '</div></button>';
    }).join('');

    $('total').textContent = tl(total);
    $('sub').textContent = state.qty + ' adet' + (off ? ' · %' + off + ' indirimli' : '') + ' · KDV dahil · kargo ' + tl(SHIPPING);

    document.querySelectorAll('#tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === state.tab); });
    $('tabBody').innerHTML = tabHTML(name);

    var other = m === 'stand' ? 'kart' : 'stand';
    $('baTitle').textContent = name + ' tezgâha girince ne değişiyor?';
    $('baLead').textContent = chan.blurb;
    $('ba').innerHTML = baMarkup(IMAGES[other][ch], IMAGES[m][ch], BA_LABELS[ch]);
    initBeforeAfter(document.querySelector('.ba'));

    $('faqTitle').textContent = name + ' hakkında sorular';
    renderFAQ($('faq'), [FAQ_BY_CHANNEL[ch]].concat(FAQ_GENERAL));
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-m],[data-ch],[data-q],[data-t]');
    if (!el || !el.closest('main')) return;
    if (el.hasAttribute('data-m')) state.model = el.getAttribute('data-m');
    else if (el.hasAttribute('data-ch')) state.ch = el.getAttribute('data-ch');
    else if (el.hasAttribute('data-q')) state.qty = Number(el.getAttribute('data-q'));
    else if (el.hasAttribute('data-t')) state.tab = el.getAttribute('data-t');
    render();
  });

  renderReviews($('reviews'));
  $('scoreStars').innerHTML = stars(5);
  render();

  var tlEl = $('tl');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { tlEl.classList.add('in'); }
  else {
    tlEl.querySelectorAll('.node').forEach(function (n, i) { n.style.transitionDelay = (140 + i * 260) + 'ms'; });
    var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { tlEl.classList.add('in'); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(tlEl);
  }
})();
