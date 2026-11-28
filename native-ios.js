(() => {
  'use strict';
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (_) {}
  function inactive() {
    GFG.inactive = true;
    if (typeof setPause === 'function') setPause(true);
    if (typeof swp !== 'undefined') swp = null;
    if (typeof save === 'function') save();
    if (typeof AC !== 'undefined' && AC?.state === 'running') AC.suspend().catch(() => {});
  }
  window.addEventListener('gfg-native-state', event => {
    if (!event.detail?.active) inactive();
    else { GFG.inactive = false; if (typeof iapInit === 'function') void iapInit(); }
  });
  window.addEventListener('pagehide', inactive);
  document.addEventListener('visibilitychange', () => { if (document.hidden) inactive(); else GFG.inactive = false; });
  window.addEventListener('blur', inactive);
  window.addEventListener('focus', () => { GFG.inactive = false; });
  // Returning to the app leaves the run paused. A touch can resume its audio.
  document.addEventListener('pointerdown', () => {
    if (!document.hidden && !GFG.inactive && !paused && typeof AC !== 'undefined' && AC?.state === 'suspended') AC.resume().catch(() => {});
  }, { capture: true, passive: true });
})();
