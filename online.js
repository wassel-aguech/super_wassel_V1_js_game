/* Super Wassel — présence en ligne sur tout le site (Supabase Realtime Presence)
   - Inclus sur l'accueil et sur chaque page de jeu : <script src="online.js" defer></script>
   - Même canal que super_wassel_V1_js_game/online.js, donc tous les visiteurs sont comptés ensemble.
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

  // Charger la présence pendant une période calme, après le rendu et les interactions prioritaires.
  function go() { loadLib(start); }
  function schedulePresence() {
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 4000 });
    else setTimeout(go, 1200);
  }
  if (document.readyState === 'complete') schedulePresence();
  else window.addEventListener('load', schedulePresence, { once: true });
})();
