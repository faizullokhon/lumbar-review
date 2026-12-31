/* Runs before first paint so the page never flashes the wrong theme. */
(function () {
  var t = null, m = null;
  try { t = localStorage.getItem('lumbar-theme'); m = localStorage.getItem('lumbar-motion'); } catch (e) { /* storage blocked */ }
  var dark = t === 'dark' || (t !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  if (m === 'reduced') document.documentElement.dataset.motion = 'reduced';
})();
