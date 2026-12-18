// Lets the site be installed as the DF Caster app. Inside the app only Home, Match board, Talking points, History, Rundown and Mechanics are in the menu;
// other pages still open from links, and show their own tab while you are on them.
(() => {
  const style = document.createElement('style');
  style.textContent = `@media (display-mode:standalone){.workspace-nav a:not([href="index.html"]):not([data-page="match"]):not([data-page="mechanics"]):not([data-page="talk"]):not([data-page="history"]):not([data-page="rundown"]):not([aria-current="page"]){display:none!important}}
    .install-app{display:inline-flex;align-items:center;min-height:38px;padding:7px 13px;border:1px solid #ffd45c;border-radius:10px;background:#2b2410;color:#ffe9a8;font:600 13px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer}
    .install-app:hover{background:#3b3216}.install-app:focus-visible{outline:2px solid #ffd45c;outline-offset:2px}`;
  document.head.append(style);

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(error => console.warn('Offline copy not available:', error.message));

  // Chrome and Edge fire this when the app can be installed and is not installed yet.
  if (!document.getElementById('login')) return;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    document.querySelector('.install-app')?.remove();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'install-app';
    button.textContent = 'Install app';
    button.addEventListener('click', async () => {
      button.remove();
      await event.prompt();
    });
    document.querySelector('.workspace-nav').append(button);
  });
  window.addEventListener('appinstalled', () => document.querySelector('.install-app')?.remove());
})();
