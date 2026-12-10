(() => {
  'use strict';
  const canonical = document.querySelector('link[rel="canonical"]');
  const titleMeta = document.querySelector('meta[property="og:title"]');
  const descriptionMeta = document.querySelector('meta[property="og:description"]');
  const gameUrl = canonical ? canonical.href : window.location.href;
  const gameTitle = titleMeta ? titleMeta.content : document.title;
  const gameDescription = descriptionMeta ? descriptionMeta.content : 'Joue gratuitement sur Super Wassel.';
  const actions = document.querySelector('.actions');
  if (!actions || document.getElementById('shareGame')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'shareGame';
  button.className = 'btn secondary';
  button.textContent = '↗ Partager ce jeu';
  button.setAttribute('aria-label', 'Partager ' + gameTitle);
  button.addEventListener('click', async () => {
    const data = { title: gameTitle, text: gameDescription + ' Découvre ce jeu sur Super Wassel !', url: gameUrl };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(gameUrl);
        button.textContent = '✓ Lien copié';
        window.setTimeout(() => { button.textContent = '↗ Partager ce jeu'; }, 2200);
        return;
      }
      window.prompt('Copie le lien de ce jeu :', gameUrl);
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      window.prompt('Copie le lien de ce jeu :', gameUrl);
    }
  });
  actions.appendChild(button);
})();