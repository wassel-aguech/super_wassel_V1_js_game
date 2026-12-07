/* ============================================================
   TouchControls v1.0 — module tactile réutilisable Super Wassel
   1 fichier, 0 dépendance, compatible avec les 42 jeux.

   INSTALLATION (2 lignes dans chaque jeu, juste avant </body>) :
     <script src="touch-controls.js"></script>
     <script>TouchControls.init({ layout: 'shooter' });</script>

   Ou en 1 ligne avec auto-config via attributs :
     <script src="touch-controls.js" data-layout="shooter"></script>

   LAYOUTS DISPONIBLES :
     'shooter'    : joystick gauche (ZQSD/flèches) + FEU + SAUT + visée tactile droite
     'tank'       : joystick gauche + FEU + spécial
     'racing'     : ◀ ▶ + ACCEL + FREIN
     'platformer' : ◀ ▶ + SAUT + ACTION
     'arcade'     : D-pad 4 directions + ACTION
     'custom'     : définis tes propres boutons via `buttons:[...]`

   PRINCIPE : le module fait 3 choses à la fois pour être compatible
   avec TOUS tes jeux existants (e.code, e.key, window.keys) :
     1. window.keys[code] = true/false  (+ window.keys[key minuscule])
     2. dispatch d'un vrai KeyboardEvent keydown/keyup sur window
     3. état analogique window.TOUCH = {ax, ay, x, y, fire, ...}
   ============================================================ */
(function () {
  'use strict';

  var DEFAULTS = {
    layout: 'shooter',
    joystick: 'left',   // 'left' | 'right' | 'both' | false
    lookArea: false,    // true = glisser à droite = visée (FPS comme Bunker/Zombie)
    lookSensitivity: 2.2,
    showOnDesktop: false,
    deadZone: 0.18,
    size: 120,          // diamètre joystick px
    buttons: null       // si fourni, écrase le layout
  };

  // Layouts -> boutons {label, code, key, color}
  // code = e.code attendu par tes jeux (KeyW, Space...), key = e.key
  var LAYOUTS = {
    shooter: [
      { id: 'fire', label: '🔥', code: 'Space', key: ' ', color: '#ef4444', hold: true },
      { id: 'jump', label: '▲', code: 'KeyW', key: 'w', color: '#22c55e', hold: true },
      { id: 'reload', label: '↻', code: 'KeyR', key: 'r', color: '#64748b' }
    ],
    tank: [
      { id: 'fire', label: '🔥', code: 'Space', key: ' ', color: '#ef4444', hold: true },
      { id: 'special', label: '💣', code: 'KeyB', key: 'b', color: '#f59e0b' }
    ],
    racing: [
      { id: 'left', label: '◀', code: 'ArrowLeft', key: 'ArrowLeft', color: '#0ea5e9', hold: true },
      { id: 'right', label: '▶', code: 'ArrowRight', key: 'ArrowRight', color: '#0ea5e9', hold: true },
      { id: 'accel', label: '▲', code: 'ArrowUp', key: 'ArrowUp', color: '#22c55e', hold: true },
      { id: 'brake', label: '▼', code: 'ArrowDown', key: 'ArrowDown', color: '#ef4444', hold: true }
    ],
    platformer: [
      { id: 'left', label: '◀', code: 'ArrowLeft', key: 'ArrowLeft', color: '#0ea5e9', hold: true },
      { id: 'right', label: '▶', code: 'ArrowRight', key: 'ArrowRight', color: '#0ea5e9', hold: true },
      { id: 'jump', label: '▲', code: 'Space', key: ' ', color: '#22c55e', hold: true },
      { id: 'action', label: '●', code: 'KeyE', key: 'e', color: '#f59e0b' }
    ],
    arcade: [
      { id: 'action', label: '●', code: 'Space', key: ' ', color: '#ef4444', hold: true }
    ]
  };

  // État global lisible par tes jeux si besoin
  window.TOUCH = window.TOUCH || { active: false, ax: 0, ay: 0, x: 0, y: 0, fire: false, lookDX: 0, lookDY: 0 };
  window.keys = window.keys || {};

  var state = { inited: false, root: null, opts: null };

  function isTouchDevice() {
    return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) ||
      window.matchMedia('(pointer: coarse)').matches);
  }
  function isFinePointer() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  function ensureViewport() {
    var m = document.querySelector('meta[name="viewport"]');
    if (!m) {
      m = document.createElement('meta');
      m.name = 'viewport';
      document.head.appendChild(m);
    }
    // Force un viewport safe pour le jeu si incomplet
    var c = m.getAttribute('content') || '';
    if (c.indexOf('user-scalable') === -1) {
      m.setAttribute('content', 'width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover');
    }
  }

  function injectCSS(size) {
    if (document.getElementById('tc-style')) return;
    var css = '' +
      '#tc-root{position:fixed;inset:0;z-index:9999;pointer-events:none;font-family:system-ui,sans-serif;' +
      ' padding-bottom:env(safe-area-inset-bottom,10px);touch-action:none;-webkit-user-select:none;user-select:none}' +
      '#tc-root.tc-hidden{display:none}' +
      '.tc-joy{position:absolute;bottom:22px;pointer-events:auto;width:' + size + 'px;height:' + size + 'px;' +
      ' border-radius:50%;background:rgba(255,255,255,.10);border:2px solid rgba(255,255,255,.35);backdrop-filter:blur(6px)}' +
      '.tc-joy.left{left:18px}.tc-joy.right{right:18px}' +
      '.tc-knob{position:absolute;left:50%;top:50%;width:54px;height:54px;border-radius:50%;' +
      ' background:rgba(255,255,255,.55);transform:translate(-50%,-50%);box-shadow:0 2px 10px rgba(0,0,0,.4)}' +
      '.tc-btns{position:absolute;bottom:22px;right:14px;display:flex;gap:12px;align-items:flex-end;pointer-events:auto}' +
      '.tc-btns.left{right:auto;left:14px}' +
      '.tc-btn{width:68px;height:68px;border-radius:50%;border:2px solid rgba(255,255,255,.5);' +
      ' font-size:26px;color:#fff;cursor:pointer;touch-action:none;box-shadow:0 2px 10px rgba(0,0,0,.4)}' +
      '.tc-btn:active,.tc-btn.on{filter:brightness(1.3);transform:scale(.94)}' +
      '.tc-look{position:absolute;top:0;bottom:0;right:0;width:45%;pointer-events:auto;touch-action:none}' +
      '@media(hover:hover) and (pointer:fine){#tc-root.tc-autohide{display:none}}';
    var s = document.createElement('style');
    s.id = 'tc-style';
    s.textContent = css;
    document.head.appendChild(s);
  }

  // Émule clavier pour compat avec tes 3 styles de code :
  // keys[e.code], keys[e.key.toLowerCase()], addEventListener('keydown')
  function setKey(code, key, down) {
    try {
      window.keys[code] = down ? true : false;
      if (key) window.keys[key.toLowerCase()] = down ? true : false;
      if (key && key.length === 1) window.keys[key.toUpperCase()] = down ? true : false;
      // expose aussi les flèches en version basse pour Bunker-like
      var alias = { ArrowUp: 'arrowup', ArrowDown: 'arrowdown', ArrowLeft: 'arrowleft', ArrowRight: 'arrowright', ' ': ' ' };
      if (alias[code]) window.keys[alias[code]] = down ? true : false;
    } catch (e) {}
    try {
      var ev = new KeyboardEvent(down ? 'keydown' : 'keyup', {
        code: code, key: key || code, bubbles: true, cancelable: true
      });
      window.dispatchEvent(ev);
      document.dispatchEvent(ev);
    } catch (e) {}
  }

  function pressButton(btn, down) {
    setKey(btn.code, btn.key, down);
    if (btn.id === 'fire' || btn.id === 'action') window.TOUCH.fire = down;
    if (typeof window.TOUCH['btn_' + btn.id] !== 'undefined') window.TOUCH['btn_' + btn.id] = down;
    else window.TOUCH['btn_' + btn.id] = down;
    if (state.opts && typeof state.opts['on' + cap(btn.id)] === 'function') {
      try { state.opts['on' + cap(btn.id)](down); } catch (e) {}
    }
    if (typeof state.opts.onButton === 'function') {
      try { state.opts.onButton(btn.id, down); } catch (e) {}
    }
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function makeJoystick(side, opts) {
    var size = opts.size;
    var joy = document.createElement('div');
    joy.className = 'tc-joy ' + side;
    var knob = document.createElement('div');
    knob.className = 'tc-knob';
    joy.appendChild(knob);

    var radius = size / 2, pid = null, cx = 0, cy = 0;

    function setVec(dx, dy) {
      var len = Math.hypot(dx, dy);
      var max = radius - 10;
      if (len > max) { dx = dx / len * max; dy = dy / len * max; }
      knob.style.transform = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px))';
      var nx = dx / max, ny = dy / max;
      if (Math.hypot(nx, ny) < opts.deadZone) { nx = 0; ny = 0; }
      window.TOUCH.active = true;
      window.TOUCH.ax = nx; window.TOUCH.ay = ny;
      window.TOUCH.x = nx; window.TOUCH.y = ny;
      // Mappe vers ZQSD + flèches (compatible 100% de tes jeux)
      setKey('KeyA', 'a', nx < -0.25);
      setKey('ArrowLeft', 'ArrowLeft', nx < -0.25);
      setKey('KeyD', 'd', nx > 0.25);
      setKey('ArrowRight', 'ArrowRight', nx > 0.25);
      setKey('KeyW', 'w', ny < -0.25);
      setKey('ArrowUp', 'ArrowUp', ny < -0.25);
      setKey('KeyS', 's', ny > 0.25);
      setKey('ArrowDown', 'ArrowDown', ny > 0.25);
      if (typeof opts.onMove === 'function') { try { opts.onMove(nx, ny); } catch (e) {} }
    }
    function reset() {
      pid = null;
      knob.style.transform = 'translate(-50%,-50%)';
      ['KeyA', 'KeyD', 'KeyW', 'KeyS'].forEach(function (c, i) {
        setKey(c, ['a', 'd', 'w', 's'][i], false);
      });
      ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].forEach(function (c) { setKey(c, c, false); });
      window.TOUCH.ax = 0; window.TOUCH.ay = 0; window.TOUCH.x = 0; window.TOUCH.y = 0;
    }

    joy.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      pid = e.pointerId;
      var r = joy.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      try { joy.setPointerCapture(pid); } catch (err) {}
      setVec(e.clientX - cx, e.clientY - cy);
    });
    joy.addEventListener('pointermove', function (e) {
      if (e.pointerId !== pid) return;
      e.preventDefault();
      setVec(e.clientX - cx, e.clientY - cy);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) {
      joy.addEventListener(t, function (e) {
        if (pid !== null && e.pointerId !== pid) return;
        reset();
      });
    });
    // Fallback tactile pur (vieux navigateurs)
    joy.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
    return joy;
  }

  function makeButtons(list) {
    var wrap = document.createElement('div');
    wrap.className = 'tc-btns';
    list.forEach(function (b) {
      var btn = document.createElement('button');
      btn.className = 'tc-btn';
      btn.textContent = b.label;
      btn.style.background = b.color || '#334155';
      btn.setAttribute('aria-label', b.id);
      var down = function (e) { e.preventDefault(); btn.classList.add('on'); pressButton(b, true); };
      var up = function (e) { e.preventDefault(); btn.classList.remove('on'); pressButton(b, false); };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', function (e) { if (btn.classList.contains('on')) up(e); });
      btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function makeLookArea(opts) {
    var z = document.createElement('div');
    z.className = 'tc-look';
    var lastX = 0, lastY = 0, pid = null;
    z.addEventListener('pointerdown', function (e) {
      pid = e.pointerId; lastX = e.clientX; lastY = e.clientY;
      try { z.setPointerCapture(pid); } catch (err) {}
    });
    z.addEventListener('pointermove', function (e) {
      if (e.pointerId !== pid) return;
      var dx = (e.clientX - lastX) * opts.lookSensitivity;
      var dy = (e.clientY - lastY) * opts.lookSensitivity;
      lastX = e.clientX; lastY = e.clientY;
      window.TOUCH.lookDX = dx; window.TOUCH.lookDY = dy;
      // Transmet aussi comme mouvement souris pour les FPS qui écoutent mousemove
      try {
        document.dispatchEvent(new MouseEvent('mousemove', {
          movementX: dx, movementY: dy, clientX: e.clientX, clientY: e.clientY, bubbles: true
        }));
      } catch (err) {}
      if (typeof opts.onLook === 'function') { try { opts.onLook(dx, dy); } catch (err2) {} }
      // Tap = tir (pratique pour Zombie/Bunker sur mobile)
      // (un tap court sans glisser déclenche Space)
    });
    var downT = 0;
    z.addEventListener('pointerdown', function () { downT = Date.now(); });
    z.addEventListener('pointerup', function (e) {
      if (Date.now() - downT < 220) { // tap = feu
        setKey('Space', ' ', true);
        setTimeout(function () { setKey('Space', ' ', false); }, 80);
      }
      pid = null;
      window.TOUCH.lookDX = 0; window.TOUCH.lookDY = 0;
    });
    return z;
  }

  function init(userOpts) {
    if (state.inited) return window.TouchControls;
    userOpts = userOpts || {};
    // Support data-attributes : <script src data-layout="tank" data-look="1">
    try {
      var cur = document.currentScript;
      if (cur && cur.dataset) {
        if (cur.dataset.layout && !userOpts.layout) userOpts.layout = cur.dataset.layout;
        if (cur.dataset.look === '1') userOpts.lookArea = true;
        if (cur.dataset.desktop === '1') userOpts.showOnDesktop = true;
      }
    } catch (e) {}

    var opts = {};
    for (var k in DEFAULTS) opts[k] = DEFAULTS[k];
    for (var k2 in userOpts) opts[k2] = userOpts[k2];
    state.opts = opts;

    var buttons = opts.buttons || LAYOUTS[opts.layout] || LAYOUTS.shooter;
    // racing => pas de joystick, que des boutons directionnels
    var needJoy = opts.joystick !== false && opts.layout !== 'racing';

    ensureViewport();
    injectCSS(opts.size);

    var root = document.createElement('div');
    root.id = 'tc-root';
    if (!opts.showOnDesktop) root.classList.add('tc-autohide');

    // Affiche seulement sur tactile (sauf showOnDesktop)
    var touch = isTouchDevice();
    if (!touch && !opts.showOnDesktop) root.classList.add('tc-hidden');
    if (!touch && isFinePointer() && !opts.showOnDesktop) {
      // Réévalue si un écran tactile est branché plus tard
      window.addEventListener('touchstart', function once() {
        root.classList.remove('tc-hidden');
        window.removeEventListener('touchstart', once);
      }, { once: true });
    }

    if (needJoy) {
      if (opts.joystick === 'left' || opts.joystick === 'both') root.appendChild(makeJoystick('left', opts));
      if (opts.joystick === 'right' || opts.joystick === 'both') root.appendChild(makeJoystick('right', opts));
    }
    if (buttons && buttons.length) root.appendChild(makeButtons(buttons));
    if (opts.lookArea) root.appendChild(makeLookArea(opts));

    document.body.appendChild(root);
    state.root = root;
    state.inited = true;

    // Anti-scroll / anti-zoom pendant le jeu
    document.addEventListener('touchmove', function (e) {
      if (root.contains(e.target)) e.preventDefault();
    }, { passive: false });
    document.addEventListener('dblclick', function (e) {
      if (root.contains(e.target)) e.preventDefault();
    }, { passive: false });
    document.addEventListener('contextmenu', function (e) {
      if (root.contains(e.target)) e.preventDefault();
    });

    // Raccourci debug : ?touch=1 force l'affichage, ?touch=0 le masque
    try {
      var q = new URLSearchParams(location.search);
      if (q.get('touch') === '1') root.classList.remove('tc-hidden', 'tc-autohide');
      if (q.get('touch') === '0') root.classList.add('tc-hidden');
    } catch (e) {}

    return window.TouchControls;
  }

  window.TouchControls = {
    init: init,
    layouts: LAYOUTS,
    press: function (code, key, down) { setKey(code, key, down !== false); },
    show: function () { if (state.root) state.root.classList.remove('tc-hidden'); },
    hide: function () { if (state.root) state.root.classList.add('tc-hidden'); },
    state: function () { return window.TOUCH; }
  };
})();
