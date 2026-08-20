(function () {
  if (window.__RR_MOD) { window.__RR_MOD.show(); console.log('[Jhomesia] zaten yüklü'); return; }

  var M = {
    app: null,
    cam: null,
    hooked: false,
    camHooked: false,
    revives: 0,
    keys: { fwd: false, back: false, left: false, right: false, up: false, down: false },
    cfg: {
      god: true, magnet: false, x2: false, gold: false, atv: false,
      fov: 0, view: 'normal', tpDist: 0, tpHigh: 0, fpHigh: 300,
      fly: false, flySpeed: 3000, jumpHigh: 1, jumpSpeed: 1, scale: 1,
      chams: false, rainbow: false, r: 1, g: 0.15, b: 0.15, hue: 0
    },
    fly: { init: false, px: 0, py: 0, pz: 0 },
    jumpWas: false,
    moneyMsg: ''
  };
  window.__RR_MOD = M;

  var CSS = [
    '#rrmod{position:fixed;top:14px;right:14px;width:290px;z-index:2147483647;',
    'font:12px/1.45 Consolas,"Courier New",monospace;color:#cfd6e4;',
    'background:rgba(12,14,20,.95);border:1px solid #2b3550;border-radius:3px;',
    'box-shadow:0 0 0 1px rgba(0,0,0,.6),0 10px 34px rgba(0,0,0,.65);',
    '-webkit-user-select:none;user-select:none;overflow:hidden}',
    '#rrmod *{box-sizing:border-box}',
    '#rrmod .hd{cursor:move;padding:7px 10px;background:linear-gradient(180deg,#1d2740,#131a2b);',
    'border-bottom:1px solid #2b3550;display:flex;align-items:center;justify-content:space-between}',
    '#rrmod .ti{font-weight:700;letter-spacing:.8px;color:#4fd6ff;font-size:11px;text-shadow:0 0 6px rgba(79,214,255,.45)}',
    '#rrmod .cl{cursor:pointer;color:#7d8aa8;padding:0 4px}',
    '#rrmod .cl:hover{color:#ff6b6b}',
    '#rrmod .bd{padding:6px 10px 10px;max-height:78vh;overflow-y:auto}',
    '#rrmod .bd::-webkit-scrollbar{width:7px}',
    '#rrmod .bd::-webkit-scrollbar-thumb{background:#2b3550;border-radius:3px}',
    '#rrmod .sec{margin:8px 0 4px;color:#68789c;font-size:10px;letter-spacing:1.2px;',
    'border-bottom:1px dotted #263048;padding-bottom:3px}',
    '#rrmod .row{display:flex;align-items:center;justify-content:space-between;padding:4px 2px;',
    'cursor:pointer;border-radius:2px}',
    '#rrmod .row:hover{background:rgba(79,214,255,.08)}',
    '#rrmod .row.main .lb{color:#eaf2ff;font-weight:700}',
    '#rrmod .lb{display:flex;align-items:center;gap:7px}',
    '#rrmod .key{color:#4a5772;font-size:10px}',
    '#rrmod .sw{width:34px;height:15px;border:1px solid #37425f;border-radius:2px;background:#161b28;',
    'position:relative;flex:0 0 auto;transition:.12s}',
    '#rrmod .sw i{position:absolute;top:1px;left:1px;width:13px;height:11px;background:#4a5772;',
    'border-radius:1px;transition:.12s}',
    '#rrmod .sw.on{background:rgba(0,229,160,.16);border-color:#00e5a0;box-shadow:0 0 8px rgba(0,229,160,.3)}',
    '#rrmod .sw.on i{left:18px;background:#00e5a0}',
    '#rrmod .sl{padding:3px 2px 6px}',
    '#rrmod .sl .cap{display:flex;justify-content:space-between;color:#9fb3d4;margin-bottom:3px}',
    '#rrmod .sl .cap b{color:#4fd6ff;font-weight:600}',
    '#rrmod input[type=range]{width:100%;height:14px;-webkit-appearance:none;appearance:none;background:transparent;margin:0;cursor:pointer}',
    '#rrmod input[type=range]::-webkit-slider-runnable-track{height:4px;background:#1c2436;border:1px solid #2b3550;border-radius:2px}',
    '#rrmod input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:13px;margin-top:-6px;',
    'background:#4fd6ff;border:1px solid #0b1220;border-radius:2px;box-shadow:0 0 6px rgba(79,214,255,.5)}',
    '#rrmod .tabs{display:flex;gap:4px;margin:3px 0 5px}',
    '#rrmod .tab{flex:1;text-align:center;padding:5px 2px;background:#161d2b;border:1px solid #2b3550;',
    'border-radius:2px;cursor:pointer;color:#8296b8;font-size:10px;letter-spacing:.4px}',
    '#rrmod .tab:hover{border-color:#4fd6ff;color:#cfe8ff}',
    '#rrmod .tab.on{background:rgba(79,214,255,.14);border-color:#4fd6ff;color:#9fe6ff;font-weight:700}',
    '#rrmod .cp{display:flex;align-items:center;justify-content:space-between;padding:4px 2px}',
    '#rrmod input[type=color]{width:52px;height:20px;padding:0;border:1px solid #37425f;background:#161b28;cursor:pointer}',
    '#rrmod .btn{width:100%;margin-top:7px;padding:6px;background:#18202f;border:1px solid #2b3550;',
    'color:#9fb3d4;cursor:pointer;border-radius:2px;font:inherit;letter-spacing:.6px}',
    '#rrmod .btn:hover{background:#20304a;color:#4fd6ff;border-color:#4fd6ff}',
    '#rrmod .st{margin-top:8px;padding-top:6px;border-top:1px dotted #263048;font-size:11px;color:#7f8fb0}',
    '#rrmod .st b{color:#cfd6e4;font-weight:600}',
    '#rrmod .hint{color:#5a6a8c;font-size:10px;padding:2px 2px 0}',
    '#rrmod .danger{color:#ff9f6b;font-size:10px;padding:3px 2px 0}',
    '#rrmod .mn{display:flex;gap:5px;align-items:center;padding:3px 2px}',
    '#rrmod .mn input[type=number]{flex:1;min-width:0;background:#161b28;border:1px solid #37425f;',
    'color:#cfd6e4;font:inherit;padding:4px 6px;border-radius:2px}',
    '#rrmod .mn button{flex:0 0 auto;margin:0;width:auto;padding:5px 10px;background:#18202f;',
    'border:1px solid #2b3550;color:#9fb3d4;cursor:pointer;border-radius:2px;font:inherit}',
    '#rrmod .mn button:hover{color:#4fd6ff;border-color:#4fd6ff}',
    '#rrmod .warn{color:#ffcc55}'
  ].join('');
  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  function sw(k, label, extra, cls) {
    return '<div class="row ' + (cls || '') + '" data-k="' + k + '"><span class="lb">' + label +
      (extra ? ' <span class="key">' + extra + '</span>' : '') + '</span><span class="sw"><i></i></span></div>';
  }
  function sl(k, label, min, max, step, val, unit) {
    return '<div class="sl"><div class="cap"><span>' + label + '</span><b id="v_' + k + '">' + val + (unit || '') +
      '</b></div><input type="range" data-s="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  }

  var el = document.createElement('div');
  el.id = 'rrmod';
  el.innerHTML =
    '<div class="hd"><span class="ti">Jhomesia RelicRunway ModMenü</span><span class="cl" id="rrx">X</span></div>' +
    '<div class="bd">' +
      '<div class="sec">KARAKTER</div>' +
      sw('god', 'ÖLÜMSÜZLÜK', '[F1]', 'main') +
      '<div class="sec">BONUSLAR</div>' +
      sw('magnet', 'Sonsuz Mıknatıs') +
      sw('x2', 'Sonsuz x2 Skor') +
      sw('gold', 'Sonsuz Altın') +
      sw('atv', 'Sonsuz ATV') +
      '<div class="sec">GÖRÜNTÜ</div>' +
      sl('fov', 'FOV', -30, 80, 1, 0, '°') +
      '<div class="tabs">' +
        '<div class="tab on" data-v="normal">NORMAL</div>' +
        '<div class="tab" data-v="third">3. ŞAHIS</div>' +
        '<div class="tab" data-v="first">1. ŞAHIS</div>' +
      '</div>' +
      sl('tpDist', 'Kamera mesafesi (3. şahıs)', 0, 2500, 10, 0) +
      sl('tpHigh', 'Kamera yüksekliği (3. şahıs)', -400, 1500, 10, 0) +
      sl('fpHigh', 'Göz yüksekliği (1. şahıs)', 0, 900, 10, 300) +
      '<div class="sec">HAREKET</div>' +
      sw('fly', 'UÇUŞ MODU', '[F2]') +
      sl('flySpeed', 'Uçuş hızı', 500, 15000, 100, 3000) +
      '<div class="hint">Yukarı / aşağı: Boşluk ve Shift<br>İleri, geri, yanlara: W A S D veya yön tuşları</div>' +
      sl('jumpHigh', 'Zıplama yüksekliği', 0.3, 4, 0.1, 1, 'x') +
      sl('jumpSpeed', 'Zıplama hızı', 0.3, 3, 0.1, 1, 'x') +
      sl('scale', 'Karakter boyutu', 0.3, 3, 0.1, 1, 'x') +
      '<div class="sec">CHAMS</div>' +
      sw('chams', 'Karakteri boya') +
      '<div class="cp"><span>Renk</span><input type="color" id="rrcol" value="#ff2626"></div>' +
      sw('rainbow', 'Gökkuşağı') +
      '<div class="sec">PARA</div>' +
      '<div class="mn"><input type="number" id="rrmoney" value="999999" min="0" step="1000"><button id="rrsetmoney">AYARLA</button></div>' +
      '<div class="danger">Bu kalıcı kaydedilir, geri alınamaz.</div>' +
      '<button class="btn" id="rrrev">DİRİLT</button>' +
      '<div class="st" id="rrst">bağlanıyor...</div>' +
    '</div>';
  document.body.appendChild(el);

  ['touchstart', 'touchmove', 'touchend', 'keydown', 'keyup', 'wheel',
   'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'input', 'change'].forEach(function (t) {
    el.addEventListener(t, function (e) { e.stopPropagation(); }, false);
  });

  (function () {
    var hd = el.querySelector('.hd'), dx = 0, dy = 0, pid = null;
    function stop() {
      if (pid === null) return;
      try { hd.releasePointerCapture(pid); } catch (_) {}
      pid = null;
    }
    hd.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      var r = el.getBoundingClientRect();
      dx = e.clientX - r.left; dy = e.clientY - r.top;
      el.style.right = 'auto'; el.style.left = r.left + 'px'; el.style.top = r.top + 'px';
      pid = e.pointerId;
      try { hd.setPointerCapture(pid); } catch (_) {}
      e.preventDefault(); e.stopPropagation();
    });
    hd.addEventListener('pointermove', function (e) {
      if (pid === null || e.pointerId !== pid) return;
      el.style.left = Math.max(0, Math.min(window.innerWidth - 60, e.clientX - dx)) + 'px';
      el.style.top = Math.max(0, Math.min(window.innerHeight - 30, e.clientY - dy)) + 'px';
      e.preventDefault();
    });
    hd.addEventListener('pointerup', stop);
    hd.addEventListener('pointercancel', stop);
    hd.addEventListener('lostpointercapture', stop);
    window.addEventListener('blur', stop);
  })();

  function paint() {
    var rows = el.querySelectorAll('.row');
    for (var i = 0; i < rows.length; i++) {
      rows[i].querySelector('.sw').classList.toggle('on', !!M.cfg[rows[i].getAttribute('data-k')]);
    }
    var tabs = el.querySelectorAll('.tab');
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.toggle('on', tabs[j].getAttribute('data-v') === M.cfg.view);
    }
  }

  var rows = el.querySelectorAll('.row');
  for (var i = 0; i < rows.length; i++) {
    (function (row) {
      row.addEventListener('click', function () {
        var k = row.getAttribute('data-k');
        M.cfg[k] = !M.cfg[k];
        if (k === 'fly' && !M.cfg.fly) M.fly.init = false;
        if (k === 'chams' && !M.cfg.chams) restoreSkin();
        paint();
      });
    })(rows[i]);
  }

  var tabs = el.querySelectorAll('.tab');
  for (var j = 0; j < tabs.length; j++) {
    (function (tab) {
      tab.addEventListener('click', function () {
        M.cfg.view = tab.getAttribute('data-v');
        applyModelVisibility();
        paint();
      });
    })(tabs[j]);
  }

  var sliders = el.querySelectorAll('input[type=range]');
  for (var s = 0; s < sliders.length; s++) {
    (function (inp) {
      inp.addEventListener('input', function () {
        var k = inp.getAttribute('data-s');
        M.cfg[k] = parseFloat(inp.value);
        var out = el.querySelector('#v_' + k);
        if (out) out.textContent = (k === 'fov' ? M.cfg[k] + '°' : M.cfg[k]);
      });
    })(sliders[s]);
  }

  el.querySelector('#rrcol').addEventListener('input', function () {
    var h = this.value;
    M.cfg.r = parseInt(h.substr(1, 2), 16) / 255;
    M.cfg.g = parseInt(h.substr(3, 2), 16) / 255;
    M.cfg.b = parseInt(h.substr(5, 2), 16) / 255;
  });

  el.querySelector('#rrsetmoney').addEventListener('click', function () {
    var n = Math.max(0, Math.floor(parseFloat(el.querySelector('#rrmoney').value) || 0));
    try {
      M.app.player.lb('coins', n);
      M.moneyMsg = 'para: ' + n;
    } catch (e) { M.moneyMsg = 'para ayarlanamadı'; console.warn('[Jhomesia]', e); }
  });
  el.querySelector('#rrx').addEventListener('click', function () { M.hide(); });
  el.querySelector('#rrrev').addEventListener('click', function () {
    try { if (M.app && M.app.play) M.app.play.rd(); } catch (e) { console.warn('[Jhomesia]', e); }
  });

  M.show = function () { el.style.display = ''; };
  M.hide = function () { el.style.display = 'none'; };

  var FLYKEYS = {
    KeyW: 'fwd', ArrowUp: 'fwd', KeyS: 'back', ArrowDown: 'back',
    KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
    Space: 'up', ShiftLeft: 'down', ControlLeft: 'down', ShiftRight: 'down'
  };

  window.addEventListener('keydown', function (e) {
    if (e.code === 'Insert') {
      el.style.display = (el.style.display === 'none') ? '' : 'none';
      e.preventDefault(); return;
    }
    if (e.code === 'F1') { M.cfg.god = !M.cfg.god; paint(); e.preventDefault(); return; }
    if (e.code === 'F2') {
      M.cfg.fly = !M.cfg.fly;
      if (!M.cfg.fly) M.fly.init = false;
      paint(); e.preventDefault(); return;
    }
    if (el.contains(e.target)) return;
    if (M.cfg.fly && FLYKEYS[e.code]) {
      M.keys[FLYKEYS[e.code]] = true;
      e.preventDefault(); e.stopPropagation();
    }
  }, true);

  window.addEventListener('keyup', function (e) {
    if (M.cfg.fly && FLYKEYS[e.code]) {
      M.keys[FLYKEYS[e.code]] = false;
      e.preventDefault(); e.stopPropagation();
    }
  }, true);

  paint();

  var stEl = el.querySelector('#rrst');
  function status(html) { stEl.innerHTML = html; }
  status('<span class="warn">oyun aranıyor... (sekme önde olmalı)</span>');

  var origPrep = Error.prepareStackTrace;
  var saved = { random: Math.random, sin: Math.sin, cos: Math.cos };
  var t0 = Date.now();

  function scan() {
    try {
      Error.prepareStackTrace = function (err, frames) { return frames; };
      var frames = new Error().stack;
      Error.prepareStackTrace = origPrep;
      for (var i = 1; i < Math.min(frames.length, 8); i++) {
        var t = null;
        try { t = frames[i].getThis ? frames[i].getThis() : null; } catch (_) { t = null; }
        if (t && typeof t === 'object') {
          var c = (t.app && typeof t.app === 'object') ? t.app : t;
          if (c && ('play' in c) && ('player' in c) && ('platform' in c) && ('D' in c)) { M.app = c; return; }
        }
      }
    } catch (_) { Error.prepareStackTrace = origPrep; }
  }

  function wrapProbe(name) {
    var orig = saved[name];
    Math[name] = function () {
      if (!M.app) {
        scan();
        if (M.app || Date.now() - t0 > 20000) { unprobe(); onFound(); }
      }
      return orig.apply(this, arguments);
    };
  }
  function unprobe() {
    Math.random = saved.random; Math.sin = saved.sin; Math.cos = saved.cos;
  }
  wrapProbe('random'); wrapProbe('sin'); wrapProbe('cos');

  function onFound() {
    if (!M.app) {
      status('<span class="warn">Oyun bulunamadı.<br>Sekme önde ve görünür olmalı. Sayfayı yenileyip tekrar dene.</span>');
      return;
    }
    var iv = setInterval(function () {
      if (M.app.D && M.app.play) { clearInterval(iv); hook(); }
    }, 250);
  }

  function hsv(h) {
    var i = Math.floor(h * 6), f = h * 6 - i;
    var q = 1 - f, t = f;
    switch (i % 6) {
      case 0: return [1, t, 0];
      case 1: return [q, 1, 0];
      case 2: return [0, 1, t];
      case 3: return [0, q, 1];
      case 4: return [t, 0, 1];
      default: return [1, 0, q];
    }
  }

  function restoreSkin() {
    try {
      var D = M.app && M.app.D;
      if (D && D.C && D.C.Da && D.C.Da.color) {
        D.C.Da.color.x = 1; D.C.Da.color.y = 1; D.C.Da.color.z = 1;
      }
    } catch (_) {}
  }

  function applyModelVisibility() {
    try {
      var D = M.app && M.app.D;
      if (D && D.model) D.model.visible = (M.cfg.view !== 'first');
    } catch (_) {}
  }

  function hookCamera() {
    if (M.camHooked) return;
    var cam = M.app.play.Ja;
    if (!cam || typeof cam.Sh !== 'number') return;
    M.cam = cam;
    M.camHooked = true;

    var baseFov = cam.Sh;
    Object.defineProperty(cam, 'Sh', {
      configurable: true,
      get: function () { return Math.max(5, Math.min(165, baseFov + M.cfg.fov)); },
      set: function (v) { baseFov = v; }
    });

    ['x', 'y', 'z'].forEach(function (k) {
      var v = cam[k];
      Object.defineProperty(cam, k, {
        configurable: true,
        get: function () {
          var mode = M.cfg.view;
          if (mode === 'normal') return v;
          var D = M.app.D;
          if (!D || !D.direction) return v;
          if (mode === 'first') {
            if (k === 'z') return D.z + M.cfg.fpHigh;
            return (k === 'x' ? D.x : D.y) + 40 * (k === 'x' ? D.direction.x : D.direction.y);
          }
          if (k === 'z') return v + M.cfg.tpHigh;
          return v - M.cfg.tpDist * (k === 'x' ? D.direction.x : D.direction.y);
        },
        set: function (nv) { v = nv; }
      });
    });
  }

  var GRAVITY = -8 * 400 / ((28 / 30) * (28 / 30));

  function hook() {
    if (M.hooked) return;
    M.hooked = true;

    var runner = Object.getPrototypeOf(M.app.D);
    var play = Object.getPrototypeOf(M.app.play);

    var origUpdate = runner.update;
    runner.update = function (dt) {
      var r = origUpdate.apply(this, arguments);
      var c = M.cfg;

      if (c.god) { if (this.Fb < 5) this.Fb = 8; if (this.vj < this.Fb) this.vj = this.Fb; }
      if (c.magnet) { if (this.Bc < 5) this.Bc = 8; }
      if (c.x2) { if (this.wd < 5) this.wd = 8; }
      if (c.gold) { if (this.Xc < 5) this.Xc = 8; }
      if (c.atv) { if (this.Aa < 5) this.Aa = 8; }

      if (c.scale !== 1) this.setScale(c.scale);

      var airborne = !!this.l;
      if (airborne && !M.jumpWas && c.jumpHigh !== 1) this.mb *= c.jumpHigh;
      if (airborne && c.jumpSpeed !== 1) this.mb += GRAVITY * (c.jumpSpeed - 1) * (dt || 0.016);
      M.jumpWas = airborne;

      if (c.fly) {
        var F = M.fly;
        if (!F.init || !isFinite(F.px) || !isFinite(F.py) || !isFinite(F.pz)) {
          F.px = this.x; F.py = this.y; F.pz = this.z; F.init = true;
        }
        var dx = this.direction ? this.direction.x : 1;
        var dy = this.direction ? this.direction.y : 0;
        if (!isFinite(dx) || !isFinite(dy) || (dx * dx + dy * dy) < 1e-6) { dx = 1; dy = 0; }
        var k = M.keys;
        var step = c.flySpeed * (dt || 0.016);
        var f = (k.fwd ? 1 : 0) - (k.back ? 1 : 0);
        var sd = (k.right ? 1 : 0) - (k.left ? 1 : 0);
        var up = (k.up ? 1 : 0) - (k.down ? 1 : 0);
        F.px += (f * dx - sd * dy) * step;
        F.py += (f * dy + sd * dx) * step;
        F.pz += up * step;
        this.x = F.px; this.y = F.py; this.z = F.pz;
        this.ie = -Infinity; this.ne = Infinity; this.og = -1e9;
        this.mb = 0; this.l = false; this.m = false;
        this.Lc = 0; this.Tc = 0; this.Zc = 0; this.ad = 0;
        if (M.app.ub) { M.app.ub.catch = false; M.app.ub.Rd = 999; }
      } else {
        M.fly.init = false;
      }

      if (c.chams && this.C && this.C.Da && this.C.Da.color) {
        if (this.model && this.model.ma !== this.C) this.model.ma = this.C;
        var col = this.C.Da.color;
        if (c.rainbow) {
          c.hue = (c.hue + (dt || 0.016) * 0.25) % 1;
          var rgb = hsv(c.hue);
          col.x = rgb[0]; col.y = rgb[1]; col.z = rgb[2];
        } else {
          col.x = c.r; col.y = c.g; col.z = c.b;
        }
      }

      if (this.model && this.model.visible === (M.cfg.view === 'first')) applyModelVisibility();

      return r;
    };

    var origHi = runner.hi, origIi = runner.ii;
    runner.hi = function () { if (M.cfg.fly) return; return origHi.apply(this, arguments); };
    runner.ii = function () { if (M.cfg.fly) return; return origIi.apply(this, arguments); };

    var origEnd = play.end;
    play.end = function () {
      if (M.cfg.god) {
        M.revives++;
        try { this.rd(); return; } catch (e) { console.warn('[Jhomesia] diriliş hatası', e); }
      }
      return origEnd.apply(this, arguments);
    };

    hookCamera();
    setInterval(tick, 300);
    tick();
    console.log('%c[Jhomesia RelicRunway ModMenü] hazır. INSERT menü · F1 ölümsüzlük · F2 uçuş', 'color:#4fd6ff;font-weight:bold');
  }

  function tick() {
    var D = M.app && M.app.D;
    if (!D) return;
    if (!M.camHooked && M.app.play) hookCamera();
    var fovNow = M.cam ? Math.round(M.cam.Sh) : '-';
    status('Skor <b>' + Math.floor(D.Ib) + '</b> · Sikke <b>' + D.ob + '</b> · Diriliş <b>' + M.revives + '</b><br>' +
           'Hayalet <b>' + (D.Fb > 0 ? Math.ceil(D.Fb) + 's' : 'kapalı') + '</b> · FOV <b>' + fovNow + '°</b>' +
           (M.cfg.fly ? ' · <b style="color:#00e5a0">UÇUŞ</b>' : '') +
           (M.moneyMsg ? '<br><b style="color:#00e5a0">' + M.moneyMsg + '</b>' : ''));
  }
})();
