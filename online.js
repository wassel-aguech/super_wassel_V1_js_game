/* Super Wassel — joueurs connectés sur tout le site
   - Inclus sur l'accueil et sur chaque page de jeu : <script src="online.js" defer></script>
   - Méthode "ping" (supabase/online-counter.sql) : un petit appel toutes les ~45 s, aucune connexion
     permanente. Tient largement 500+ joueurs simultanés, sans la limite de connexions de Realtime.
   - Si la fonction SQL n'est pas encore installée, retombe automatiquement sur l'ancienne
     méthode (Supabase Realtime Presence) pour que le compteur ne casse jamais.
   - Sur l'accueil, affiche le total dans #siteOnline (header). */
(function () {
  'use strict';

  var URL = 'https://csxtwwonaluitkomeysd.supabase.co';
  var KEY = 'sb_publishable_4VBYUbBL9zEmRi6ndJz25w_RT-IjFZm';
  var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  var CHANNEL = 'super-wassel-presence';

  // Pause CSS animations while this tab is hidden to reduce background CPU/GPU work.
  // This applies to the homepage and game pages that include the shared online.js file.
  var pauseStyle = document.createElement('style');
  pauseStyle.textContent = 'html.sw-page-hidden *,html.sw-page-hidden *::before,html.sw-page-hidden *::after{animation-play-state:paused!important}';
  document.head.appendChild(pauseStyle);

  function syncPageVisibility() {
    document.documentElement.classList.toggle('sw-page-hidden', document.hidden);
  }
  document.addEventListener('visibilitychange', syncPageVisibility);
  syncPageVisibility();

  var box = document.getElementById('siteOnline');
  var countEl = document.getElementById('siteOnlineCount');
  var lblEl = box ? box.querySelector('.live-lbl') : null;
  var page = (location.pathname.split('/').pop() || 'index.html');
  var isHome = page === '' || page === 'index.html' || page === 'home.html';
  var isGame = !isHome && !!document.querySelector('.sw-home-link');

  function playerId() {
    var id;
    try {
      id = sessionStorage.getItem('superwassel-player-id');
      if (!id) {
        id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
          : 'player-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        sessionStorage.setItem('superwassel-player-id', id);
      }
    } catch (e) {
      id = 'player-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    }
    return id;
  }

  function loadLib(cb) {
    if (window.supabase && window.supabase.createClient) return cb();
    var s = document.createElement('script');
    s.src = LIB;
    s.async = true;
    s.onload = cb;
    s.onerror = function () { if (box) box.classList.add('off'); };
    document.head.appendChild(s);
  }

  function start() {
    if (!window.supabase || !window.supabase.createClient) return;
    var id = playerId();
    var client = window.supabase.createClient(URL, KEY);
    var channel = client.channel(CHANNEL, { config: { presence: { key: id } } });

    function render() {
      if (!countEl) return;
      var state = channel.presenceState() || {};
      var players = {};
      Object.keys(state).forEach(function (k) {
        (state[k] || []).forEach(function (e) {
          var p = e && e.payload ? e.payload : e;
          if (!p || !p.player_id || p.visible === false) return;
          players[p.player_id] = p;
        });
      });
      var ids = Object.keys(players);
      var online = Math.max(1, ids.length); // le visiteur actuel compte toujours
      var playing = ids.filter(function (k) { return players[k].playing === true; }).length;
      if (countEl.textContent !== String(online)) {
        countEl.textContent = String(online);
        if (box) { box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump'); }
      }
      if (lblEl) lblEl.textContent = online > 1 ? 'joueurs connectés' : 'joueur connecté';
      if (box) {
        box.classList.remove('off');
        var label = online + (online > 1 ? ' joueurs connectés' : ' joueur connecté') +
          ', dont ' + playing + ' en jeu';
        box.title = label;
        box.setAttribute('aria-label', label);
      }
    }

    function track() {
      if (channel.state !== 'joined') return;
      channel.track({
        player_id: id,
        playing: isGame,
        visible: !document.hidden,
        page: page,
        joined_at: new Date().toISOString()
      }).catch(function () {});
    }

    channel
      .on('presence', { event: 'sync' }, render)
      .on('presence', { event: 'join' }, render)
      .on('presence', { event: 'leave' }, render)
      .subscribe(function (status) {
        if (status === 'SUBSCRIBED') { track(); render(); }
        else if ((status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') && box) box.classList.add('off');
      });

    document.addEventListener('visibilitychange', track);
    window.addEventListener('pagehide', function () {
      try { channel.untrack(); } catch (e) {}
    });
  }

  // ---------- Méthode légère : ping HTTP toutes les ~45 s ----------
  var PING_EVERY = 45000;
  var pingTimer = 0, lastPing = 0, failures = 0, usingLegacy = false;

  function showCount(online, playing) {
    online = Math.max(1, online | 0); // le visiteur actuel compte toujours
    playing = playing | 0;
    if (!countEl) return;
    if (countEl.textContent !== String(online)) {
      countEl.textContent = String(online);
      if (box) { box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump'); }
    }
    if (lblEl) lblEl.textContent = online > 1 ? 'joueurs connectés' : 'joueur connecté';
    if (box) {
      box.classList.remove('off');
      var label = online + (online > 1 ? ' joueurs connectés' : ' joueur connecté') + ', dont ' + playing + ' en jeu';
      box.title = label;
      box.setAttribute('aria-label', label);
    }
  }

  function schedulePing(ms) {
    clearTimeout(pingTimer);
    if (document.hidden || usingLegacy) return; // onglet caché : on ne compte pas, on ne consomme rien
    // décalage aléatoire pour éviter que tous les joueurs pingent en même temps
    pingTimer = setTimeout(ping, ms + Math.random() * 6000);
  }

  function ping() {
    if (document.hidden || usingLegacy) return;
    lastPing = Date.now();
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : 0;
    fetch(URL + '/rest/v1/rpc/sw_ping', {
      method: 'POST',
      headers: { 'apikey': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: playerId(), p_playing: isGame }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      clearTimeout(to);
      if (r.status === 404) { throw { missing: true }; } // fonction SQL pas encore installée
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      failures = 0;
      showCount(d && d.online, d && d.playing);
      schedulePing(PING_EVERY);
    }).catch(function (e) {
      clearTimeout(to);
      if (e && e.missing) { usingLegacy = true; loadLib(start); return; }
      failures++;
      if (failures >= 2 && box) box.classList.add('off');
      // en cas de souci (limite atteinte, réseau) : on ralentit au lieu d'insister
      schedulePing(Math.min(300000, PING_EVERY * Math.pow(2, failures)));
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (usingLegacy) return;
    if (document.hidden) { clearTimeout(pingTimer); return; }
    if (Date.now() - lastPing > 15000) ping(); else schedulePing(PING_EVERY);
  });

  function startPing() { ping(); }

  // Charger le compteur après le rendu initial, ou immédiatement dès la première interaction.
  // Le compteur reste disponible, mais son code ne concurrence plus le chargement initial.
  var presenceStarted = false;
  var idleHandle = 0;
  var fallbackTimer = 0;
  var interactionEvents = ['pointerdown', 'keydown', 'touchstart'];

  function go() {
    if (presenceStarted) return;
    presenceStarted = true;
    if (idleHandle && 'cancelIdleCallback' in window) cancelIdleCallback(idleHandle);
    if (fallbackTimer) clearTimeout(fallbackTimer);
    interactionEvents.forEach(function (eventName) {
      window.removeEventListener(eventName, go, true);
    });
    startPing();
  }

  function schedulePresence() {
    interactionEvents.forEach(function (eventName) {
      window.addEventListener(eventName, go, { once: true, passive: true, capture: true });
    });
    if ('requestIdleCallback' in window) {
      idleHandle = requestIdleCallback(go, { timeout: 20000 });
    }
    // Laisser la phase de chargement initial se terminer avant le fallback ;
    // une interaction démarre toujours la présence immédiatement.
    fallbackTimer = setTimeout(go, 20000);
  }

  if (document.readyState === 'complete') schedulePresence();
  else window.addEventListener('load', schedulePresence, { once: true });
})();
