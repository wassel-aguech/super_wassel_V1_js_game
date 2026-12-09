/* Super Wassel — joueurs connectés (méthode "ping", voir ../supabase/online-counter.sql)
   Un petit appel toutes les ~45 s au lieu d'une connexion temps réel permanente : tient 500+ joueurs.
   Si la fonction SQL n'est pas installée, retombe sur l'ancienne méthode (Realtime Presence). */
(function () {
  'use strict';

  var URL = 'https://csxtwwonaluitkomeysd.supabase.co';
  var KEY = 'sb_publishable_4VBYUbBL9zEmRi6ndJz25w_RT-IjFZm';
  var PING_EVERY = 45000;

  var stats = document.getElementById('onlineStats');
  var onlineEl = document.getElementById('onlineCount');
  var playingEl = document.getElementById('playingCount');

  var playerId;
  try {
    playerId = sessionStorage.getItem('superwassel-player-id');
    if (!playerId) {
      playerId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
        : 'player-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem('superwassel-player-id', playerId);
    }
  } catch (e) {
    playerId = 'player-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  var playing = false, timer = 0, lastPing = 0, failures = 0, legacyMode = false, legacyTrack = null;

  function show(online, active) {
    online = Math.max(1, online | 0); active = active | 0;
    if (onlineEl) onlineEl.textContent = String(online);
    if (playingEl) playingEl.textContent = String(active);
    if (stats) stats.setAttribute('aria-label', online + ' joueurs connectés, ' + active + ' en jeu');
  }

  function schedule(ms) {
    clearTimeout(timer);
    if (document.hidden || legacyMode) return;
    timer = setTimeout(ping, ms + Math.random() * 6000);
  }

  function ping() {
    if (document.hidden || legacyMode) return;
    lastPing = Date.now();
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : 0;
    fetch(URL + '/rest/v1/rpc/sw_ping', {
      method: 'POST',
      headers: { 'apikey': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: playerId, p_playing: playing }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      clearTimeout(to);
      if (r.status === 404) throw { missing: true };
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      failures = 0;
      show(d && d.online, d && d.playing);
      schedule(PING_EVERY);
    }).catch(function (e) {
      clearTimeout(to);
      if (e && e.missing) { legacyMode = true; legacy(); return; }
      failures++;
      if (failures >= 2 && stats) stats.title = 'Compteur indisponible';
      schedule(Math.min(300000, PING_EVERY * Math.pow(2, failures)));
    });
  }

  window.WASSELOnline = {
    setPlaying: function (value) {
      value = value === true;
      if (playing === value) return;
      playing = value;
      if (legacyMode) { if (legacyTrack) legacyTrack(); return; }
      if (Date.now() - lastPing > 3000) ping(); // prévient vite quand on lance/quitte une partie
    }
  };

  document.addEventListener('visibilitychange', function () {
    if (legacyMode) return;
    if (document.hidden) { clearTimeout(timer); return; }
    if (Date.now() - lastPing > 15000) ping(); else schedule(PING_EVERY);
  });

  // ---- ancienne méthode, utilisée seulement si la fonction SQL est absente ----
  function legacy() {

  if (!window.supabase || !window.supabase.createClient) { if (stats) stats.title = 'Presence indisponible'; return; }

  var client = window.supabase.createClient(URL, KEY);
  try {
    playerId = sessionStorage.getItem('superwassel-player-id');
    if (!playerId) {
      playerId = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : 'player-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem('superwassel-player-id', playerId);
    }
  } catch (e) {
    playerId = 'player-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  var channel = client.channel('super-wassel-presence', {
    config: { presence: { key: playerId } }
  });

  function updateCounts() {
    var state = channel.presenceState() || {};
    var players = {};

    Object.keys(state).forEach(function (key) {
      (state[key] || []).forEach(function (entry) {
        var p = entry && entry.payload ? entry.payload : entry;
        if (!p || !p.player_id || p.visible === false) return;
        players[p.player_id] = p;
      });
    });

    var online = Object.keys(players).length;
    var active = Object.keys(players).filter(function (id) {
      return players[id].playing === true;
    }).length;

    if (onlineEl) onlineEl.textContent = String(online);
    if (playingEl) playingEl.textContent = String(active);
    if (stats) stats.setAttribute('aria-label', online + ' joueurs en ligne, ' + active + ' en jeu');
  }

  function trackPresence() {
    if (channel.state !== 'joined') return;

    channel.track({
      player_id: playerId,
      playing: playing,
      visible: !document.hidden,
      joined_at: new Date().toISOString()
    }).catch(function (err) {
      console.warn('[Super Wassel Presence]', err && err.message ? err.message : err);
    });
  }

  channel
    .on('presence', { event: 'sync' }, updateCounts)
    .on('presence', { event: 'join' }, updateCounts)
    .on('presence', { event: 'leave' }, updateCounts)
    .subscribe(function (status) {
      if (status === 'SUBSCRIBED') trackPresence();
    });

  legacyTrack = trackPresence;

  document.addEventListener('visibilitychange', trackPresence);

  window.addEventListener('pagehide', function () {
    playing = false;
    try { channel.untrack(); } catch (e) {}
  });
  }

  ping();
})();
