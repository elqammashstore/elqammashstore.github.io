(function () {
  var WA_NUMBER = '201098743122';

  var OFFER = window.OFFER || {};
  var offerOld = Number(OFFER.oldPrice) || 0;
  var offerActive = offerOld > 0 && OFFER.enabled !== false;

  // العرض بيتجدد كل يوم الساعة 7:40 بتوقيت القاهرة: مفيش لحظة بيخلص فيها، العدّاد بيرجع يبدأ
  // من جديد في نفس اللحظة اللي بيوصل فيها صفر.
  var RESET = String(OFFER.renewsDailyAt || '19:40').split(':');
  var RESET_H = parseInt(RESET[0], 10) || 19;
  var RESET_M = parseInt(RESET[1], 10) || 40;

  // فرق توقيت القاهرة عن UTC في اللحظة دي (بيتغير مع التوقيت الصيفي)
  function cairoOffset(ms) {
    var fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: OFFER.timezone || 'Africa/Cairo', hour12: false,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    var p = {};
    fmt.formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
    var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
    return asUTC - ms;
  }

  // اللحظة الجاية اللي ساعة القاهرة فيها 7:40
  function nextReset() {
    var now = Date.now();
    var off = cairoOffset(now);
    var wall = new Date(now + off); // لو اتقرت بـUTC بتدي ساعة القاهرة
    var target = Date.UTC(wall.getUTCFullYear(), wall.getUTCMonth(), wall.getUTCDate(), RESET_H, RESET_M, 0);
    if (target <= wall.getTime()) target += 86400000;
    var end = target - off;
    var off2 = cairoOffset(end); // تصحيح لو التوقيت الصيفي اتغيّر في النص
    if (off2 !== off) end = target - off2;
    return end;
  }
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
      // السعر القديم والبادج في غلاف واحد عشان يلفّوا مع بعض على سطر واحد في الكارت الضيق
      var wrap = document.createElement('span');
      wrap.className = 'price-old-wrap';
      wrap.appendChild(priceNode('s', 'item-old', money(offerOld), unit));
      var chip = document.createElement('span');
      chip.className = 'offer-chip';
      chip.textContent = 'عرض';
      wrap.appendChild(chip);
      priceEl.appendChild(document.createTextNode(' '));
      priceEl.appendChild(wrap);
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

  // أسعار بوسترات الصوف مكتوبة ثابتة في الـHTML عشان تظهر مع الصفحة من غير جافاسكريبت.
  // هنا بنشيل الشطبة والبادج بس لو العرض خلص، والسعر بيفضل زي ما هو.
  if (!offerActive) endOffer();

  section.hidden = false;

  function endOffer() {
    var bar = document.getElementById('offer-bar');
    if (bar) bar.hidden = true;
    var stale = document.querySelectorAll('.item-old, .offer-chip, .price-old-wrap');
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
      // nextReset بترجع دايماً لحظة في المستقبل، فالعدّاد بيلفّ من جديد بدل ما يخلص
      var left = Math.max(0, nextReset() - Date.now());
      var mins = Math.floor(left / 60000);
      hEl.textContent = pad(Math.floor(mins / 60));
      mEl.textContent = pad(mins % 60);
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  if (offerActive) startCountdown();
})();
