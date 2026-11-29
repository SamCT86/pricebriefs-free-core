/* PriceBriefs — The Commerce Signal Motion Controller (v2.0)
   Zero external dependencies, zero network calls, zero storage.
   Honors prefers-reduced-motion, offscreen visibility, tab visibility and user Pause/Resume. */
const panel = document.getElementById('pb-zero-click');
const pauseBtn = document.getElementById('pb20-pause-motion');

if (panel && pauseBtn) {
  const reduceMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;
  let inView = true;

  const sync = () => {
    const reduced = reduceMedia.matches;
    const paused = userPaused || reduced || !inView || document.hidden;
    panel.dataset.paused = String(paused);
    pauseBtn.hidden = reduced;
    pauseBtn.setAttribute('aria-pressed', String(userPaused));
    pauseBtn.textContent = userPaused ? 'Resume motion' : 'Pause motion';
  };

  panel.classList.add('pb20-motion-ready');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      inView = Boolean(entries[0]?.isIntersecting);
      sync();
    }, { threshold: 0.05 });
    io.observe(panel);
  }

  pauseBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  if (typeof reduceMedia.addEventListener === 'function') {
    reduceMedia.addEventListener('change', sync);
  }
  sync();
}