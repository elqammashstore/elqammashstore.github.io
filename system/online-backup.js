/* ============================================================
   القمّاش — نسخة احتياطية على النت (Google Drive)
   الملف ده بيضيف زرار «احفظ نسخة على النت» وسطر حالة في بطاقة
   النسخ الاحتياطي، وبيرفع نسخة JSON لوحده مرة كل يوم لما السيستم
   يتفتح. لو النت قطع أو الخدمة وقعت: السيستم بيكمل عادي، والنسخة
   بتتحاول تاني أول ما تفتح السيستم تاني.
   النسخ بتتحفظ في مجلد «نسخ سيستم القمّاش» على جوجل درايف، وآخر
   30 نسخة بس اللي بتفضل.
   ============================================================ */
(function () {
  'use strict';

  /* مفتاح التشغيل — يتحوّل لـ true لما محمد يوافق */
  var ENABLED = true;

  if (!ENABLED) return;
  if (window.__eqOnlineBackupLoaded) return;
  window.__eqOnlineBackupLoaded = true;

  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbz3MRcMYEwQPjdfWZ7FJ_QbvaLohAX6SYv5yQwu_WqLrQJAmuHjMTeZ_0qOJH-SLi65ZA/exec';
  var KEY = '606c1af20512cd03d28ebff7f8291372';
  var FOLDER_URL = 'https://drive.google.com/drive/folders/1lw8doFwnuUJY4FNQem9YO-qkh9qtqA2F';
  var STATE_KEY = 'elqammash-online-backup';
  var AUTO_EVERY_MS = 20 * 60 * 60 * 1000;   /* نسخة تلقائية لو فات أكتر من 20 ساعة */
  var TIMEOUT_MS = 25000;

  var state = readState();
  var busy = false;
  var painted = false;

  function readState() {
    try { return JSON.parse(localStorage.getItem(STATE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeState(s) {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function fmt(ts) {
    var d = new Date(ts);
    if (!ts || isNaN(d.getTime())) return '';
    var h = d.getHours();
    return d.getDate() + '/' + (d.getMonth() + 1) + ' ' +
      (h % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0') + (h < 12 ? ' ص' : ' م');
  }

  /* بيانات السيستم — من نفس مصدر الصفحة */
  function data() {
    try { if (typeof DB !== 'undefined' && DB && Array.isArray(DB.fabrics)) return DB; } catch (e) {}
    try {
      var raw = localStorage.getItem('elqammash-system-v2');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }
  function hasData(d) {
    if (!d) return false;
    return (d.fabrics && d.fabrics.length) || (d.sales && d.sales.length) ||
           (d.customers && d.customers.length) || (d.orders && d.orders.length);
  }
  function payload(d) {
    return {
      key: KEY,
      app: 'elqammash-system',
      ver: (typeof VER !== 'undefined' ? VER : ''),
      exportedAt: new Date().toISOString(),
      data: {
        ver: d.ver,
        fabrics: d.fabrics || [], sales: d.sales || [], customers: d.customers || [],
        payments: d.payments || [], expenses: d.expenses || [], orders: d.orders || [],
        nextNo: d.nextNo, nextOrderNo: d.nextOrderNo,
        lastBackup: d.lastBackup ? new Date(d.lastBackup).toISOString() : null
      }
    };
  }

  /* ---------- الشاشة ---------- */
  function el(id) { return document.getElementById(id); }

  function inject() {
    var anchor = el('btnImportHome');
    if (!anchor || !anchor.parentNode) return false;
    if (!el('btnOnlineBackup')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn';
      btn.id = 'btnOnlineBackup';
      btn.textContent = 'احفظ نسخة على النت';
      btn.addEventListener('click', function () {
        if (busy) return;
        send().then(function (ok) {
          if (ok && typeof toast === 'function') toast('اتحفظت نسخة على النت', 'ok');
          else if (!ok && typeof toast === 'function') toast('النت مش متاح دلوقتي — هنحاول تاني', 'err');
        });
      });
      anchor.parentNode.appendChild(btn);
    }
    if (!el('onlineBackupTxt')) {
      var line = document.createElement('div');
      line.className = 'small muted';
      line.id = 'onlineBackupTxt';
      line.style.marginTop = '4px';
      var ref = el('lastBackupTxt');
      var host = (ref && ref.parentNode) ? ref.parentNode : anchor.parentNode;
      if (host && host.parentNode) host.parentNode.insertBefore(line, host.nextSibling);
      else anchor.parentNode.appendChild(line);
    }
    return !!el('onlineBackupTxt');
  }

  function paint(kind) {
    var line = el('onlineBackupTxt');
    if (!line) return;
    painted = true;
    var txt;
    if (kind === 'saving') txt = 'نسخة النت: بيحفظ...';
    else if (kind === 'ok') {
      line.innerHTML = 'نسخة النت: آخر نسخة اتحفظت على الدرايف ' + fmt(state.last) + ' ✓' +
        ' — <a href="' + FOLDER_URL + '" target="_blank" rel="noopener">افتح المجلد</a>';
      return;
    }
    else if (kind === 'fail') {
      txt = state.last
        ? 'نسخة النت: آخر نسخة ناجحة ' + fmt(state.last) + ' — المحاولة الأخيرة فشلت، هيحاول تاني'
        : 'نسخة النت: مش قادر يحفظ دلوقتي — هيحاول تاني أول ما النت يرجع';
    }
    else if (kind === 'empty') txt = 'نسخة النت: لسه مفيش بيانات تتحفظ';
    else txt = 'نسخة النت: لسه مفيش نسخة — هتتحفظ لوحدها أول ما السيستم يتفتح';
    line.textContent = txt;
  }

  /* ---------- الرفع ---------- */
  function send() {
    if (busy) return Promise.resolve(false);
    var d = data();
    if (!hasData(d)) { paint('empty'); return Promise.resolve(false); }
    busy = true;
    paint('saving');

    var ctl = (typeof AbortController === 'function') ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, TIMEOUT_MS) : null;

    return fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload(d)),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.text(); }).then(function (t) {
      var j = null;
      try { j = JSON.parse(t); } catch (e) {}
      if (!j || !j.ok) throw new Error((j && j.error) || 'bad response');
      state.last = Date.now();
      state.file = j.file || '';
      state.fail = 0;
      writeState(state);
      busy = false;
      if (timer) clearTimeout(timer);
      paint('ok');
      return true;
    }).catch(function (err) {
      busy = false;
      if (timer) clearTimeout(timer);
      state.fail = (state.fail || 0) + 1;
      state.lastTry = Date.now();
      state.lastErr = String((err && err.message) || err);
      writeState(state);
      paint('fail');

      return false;
    });
  }

  function autoDue() {
    if (!state.last) return true;
    return (Date.now() - state.last) > AUTO_EVERY_MS;
  }

  function autoTry() {
    if (!autoDue()) return;
    if (navigator.onLine === false) return;
    if (!hasData(data())) return;
    send();
  }

  /* ---------- التشغيل ---------- */
  function boot(tries) {
    if (!inject()) {
      if ((tries || 0) < 40) setTimeout(function () { boot((tries || 0) + 1); }, 500);
      return;
    }
    if (!painted) paint(state.last ? 'ok' : 'never');
    setTimeout(autoTry, 20000);   /* بعد ما الشاشة تبقى جاهزة — ميزاحمش الفتح */
    setInterval(autoTry, 10 * 60 * 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { boot(0); }, 400); });
  } else {
    setTimeout(function () { boot(0); }, 400);
  }
})();
