(function () {
  var WA_NUMBER = '201098743122';

  var OFFER = window.OFFER || {};
  var offerOld = Number(OFFER.oldPrice) || 0;
  var offerEnd = OFFER.endsAt ? Date.parse(OFFER.endsAt) : NaN;
  var offerActive = isFinite(offerEnd) && offerEnd > Date.now() && offerOld > 0;
  var grid = document.getElementById('items-grid');
  var section = document.getElementById('catalogue');
  if (!grid || !section) return;

  var items = (Array.isArray(window.ITEMS) ? window.ITEMS : []).filter(function (it) {
    return it && it.name && it.price !== undefined && it.price !== null && it.price !== '';
  });

  // لا أسعار = مفيش قسم. الصفحة تفضل كاملة من غيره.
  if (!items.length) return;

  function money(value) {
    var n = Number(value);
    if (!isFinite(n)) return String(value);
    return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  // لينك الاستفسار: اسم القماش ولونه ونوعه وسعره، ومعاهم لينك مباشر لصورة القماش
  // عشان المحل يعرف العميل بيقصد أنهي واحد من غير ما يفتح الموقع.
  function waLink(it, price, unit) {
    // لينك صفحة القماش نفسها: عليها صورة القماش ووسوم Open Graph، فواتساب يعرض الصورة في الشات
    var link = it.id ? new URL('item/' + it.id + '.html', location.href).href
                     : (it.photo ? new URL(it.photo, location.href).href : '');
    var text = 'السلام عليكم، عايز أستفسر عن ' + it.name + (it.type ? ' — ' + it.type : '') +
      ' — ' + price + ' ج.م/' + unit +
      (link ? '. ' + link : '.');
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  // سعر واحد كوحدة واحدة معزولة اتجاهياً: كل جزء جوه <bdi> عشان سياق RTL ميعيدش ترتيب الرقم والعملة والوحدة
  function priceNode(tagName, cls, value, unit) {
    var el = document.createElement(tagName);
    if (cls) el.className = cls;
    var amt = document.createElement('bdi');
    amt.className = 'amount';
    amt.textContent = value;
    var cur = document.createElement('bdi');
    cur.className = 'cur';
    cur.textContent = 'ج.م';
    var unitEl = document.createElement('bdi');
    unitEl.className = 'unit';
    unitEl.textContent = '/ ' + unit;
    el.appendChild(amt);
    el.appendChild(document.createTextNode(' '));
    el.appendChild(cur);
    el.appendChild(document.createTextNode(' '));
    el.appendChild(unitEl);
    return el;
  }

  items.forEach(function (it) {
    var unit = it.unit || 'متر';
    var price = money(it.price);

    var card = document.createElement('article');
    card.className = 'item';

    var soldOut = !!it.soldOut;
    if (soldOut) card.classList.add('is-sold');

    var ph = document.createElement('div');
    ph.className = 'item-ph';
    if (it.photoRatio) ph.style.aspectRatio = it.photoRatio;
    var img = document.createElement('img');
    img.src = it.photo || 'img/f5.jpg';
    img.alt = it.hideName === true ? (it.type || it.name) : it.name + (it.type ? '، ' + it.type : '');
    img.loading = 'lazy';
    ph.appendChild(img);
    if (soldOut) {
      var badge = document.createElement('span');
      badge.className = 'item-badge';
      badge.textContent = 'خلص';
      ph.appendChild(badge);
    }

    var body = document.createElement('div');
    body.className = 'item-body';

    // بعض الأقمشة بنعرضها من غير اسم اللون (البوستر بيقول كل حاجة)
    if (it.hideName !== true) {
      var name = document.createElement('h3');
      name.className = 'item-name';
      name.textContent = it.name;
      body.appendChild(name);
    }

    if (it.type) {
      var type = document.createElement('p');
      type.className = 'item-type';
      type.textContent = it.type;
      body.appendChild(type);
    }

    var priceEl = priceNode('p', 'item-price', price, unit);

    // سعر قديم خاص بالقماش نفسه (مش عرض الموقع): يتشطب ويفضل زي ما هو
    var ownOld = Number(it.oldPrice) || 0;
    if (ownOld > Number(it.price)) {
      priceEl.appendChild(document.createTextNode(' '));
      priceEl.appendChild(priceNode('s', 'item-was', money(ownOld), unit));
    } else if (offerActive && Number(it.price) < offerOld) {
      priceEl.appendChild(document.createTextNode(' '));
      priceEl.appendChild(priceNode('s', 'item-old', money(offerOld), unit));
      var chip = document.createElement('span');
      chip.className = 'offer-chip';
      chip.textContent = 'عرض';
      priceEl.appendChild(chip);
    }
    body.appendChild(priceEl);

    if (it.note) {
      var note = document.createElement('p');
      note.className = 'item-note';
      note.textContent = it.note;
      body.appendChild(note);
    }

    if (soldOut) {
      var out = document.createElement('span');
      out.className = 'item-wa is-sold';
      out.textContent = 'خلص';
      body.appendChild(out);
    } else {
      var wa = document.createElement('a');
      wa.className = 'item-wa';
      wa.href = waLink(it, price, unit);
      wa.target = '_blank';
      wa.rel = 'noopener';
      wa.textContent = 'اسأل عنه على واتساب';
      body.appendChild(wa);
    }

    card.appendChild(ph);
    card.appendChild(body);
    grid.appendChild(card);
  });

  // سعر رينج الصوف في سكشن البوسترات — من نفس بيانات الكتالوج، عشان يتحدّث لوحده.
  // السعر مكتوب كمان في الـHTML نفسه عشان يبان لو الجافاسكريبت اتأخر أو ماشتغلش.
  var woolBox = document.getElementById('wool-price');
  if (woolBox) {
    var woolItem = items.filter(function (it) { return it.type === 'صوف مكتكت كاروه'; })[0];
    if (woolItem) {
      var woolUnit = woolItem.unit || 'متر';
      woolBox.textContent = '';
      woolBox.appendChild(priceNode('span', null, money(woolItem.price), woolUnit));
      if (offerActive && Number(woolItem.price) < offerOld) {
        woolBox.appendChild(document.createTextNode(' '));
        woolBox.appendChild(priceNode('s', 'item-old', money(offerOld), woolUnit));
      }
      woolBox.hidden = false;
    }
  }

  section.hidden = false;

  function endOffer() {
    var bar = document.getElementById('offer-bar');
    if (bar) bar.hidden = true;
    var stale = document.querySelectorAll('.item-old, .offer-chip');
    for (var i = 0; i < stale.length; i++) {
      if (stale[i].parentNode) stale[i].parentNode.removeChild(stale[i]);
    }
  }

  function startCountdown() {
    var bar = document.getElementById('offer-bar');
    var hEl = document.getElementById('offer-h');
    var mEl = document.getElementById('offer-m');
    if (!bar || !hEl || !mEl) return;
    bar.hidden = false;
    var timer = null;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      var left = offerEnd - Date.now();
      if (left <= 0) {
        if (timer) clearInterval(timer);
        endOffer();
        return;
      }
      var mins = Math.floor(left / 60000);
      hEl.textContent = pad(Math.floor(mins / 60));
      mEl.textContent = pad(mins % 60);
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  if (offerActive) startCountdown();
})();
