/* PriceBriefs — THE HIDDEN COST 28.0s Cognitive Polish V3 Engine
   Zero external libraries · Seamless Compare Continuity · Zero network/storage · Full reduced-motion */
const root = document.getElementById('hidden-cost-experience');

if (root) {
  const DURATION_MS = 28000;
  const SCENES = [
    { id: 0, start: 0,     end: 4000 },
    { id: 1, start: 4000,  end: 8000 },
    { id: 2, start: 8000,  end: 12000 },
    { id: 3, start: 12000, end: 18000 },
    { id: 4, start: 18000, end: 23000 },
    { id: 5, start: 23000, end: 28000 }
  ];

  const sceneEls = Array.from(root.querySelectorAll('.pb-hc-scene'));
  const chBtns   = Array.from(root.querySelectorAll('.pb-hc-ch-btn'));
  const barEl    = document.getElementById('pb-hc-progress-bar');
  const clockEl  = document.getElementById('pb-hc-clock');
  const playBtn  = document.getElementById('pb-hc-toggle');
  const replayBtn = document.getElementById('pb-hc-replay');
  const liveNote = document.getElementById('pb-hc-live-status');
  const bleedMo  = document.getElementById('pb-hc-bleed-mo');
  const bleedYr  = document.getElementById('pb-hc-bleed-yr');
  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  let elapsedMs = 0;
  let lastTs = null;
  let rafId = null;
  let inView = false;
  let userPaused = false;
  let finished = false;
  let activeIdx = 0;

  const fmtSec = (ms) => {
    const s = Math.min(28, Math.floor(ms / 1000));
    return `00:${String(s).padStart(2, '0')} / 00:28`;
  };

  const updateLossCounter = (ms) => {
    if (!bleedMo || !bleedYr) return;
    if (reduceMQ.matches || userPaused || ms >= 14200 || ms < 12000) {
      bleedMo.textContent = '-$1,200/mo';
      bleedYr.textContent = '-$14,400/yr';
      return;
    }
    const p = Math.max(0, Math.min(1, (ms - 12000) / 2200));
    const eased = 1 - Math.pow(1 - p, 3);
    const mo = Math.max(30, Math.round(1200 * eased));
    const yr = Math.max(360, Math.round(14400 * eased));
    bleedMo.textContent = `-$${mo.toLocaleString('en-US')}/mo`;
    bleedYr.textContent = `-$${yr.toLocaleString('en-US')}/yr`;
  };

  const render = (ms) => {
    const clamped = Math.max(0, Math.min(DURATION_MS, ms));
    const idx = SCENES.findIndex((s) => clamped >= s.start && clamped < s.end);
    const targetIdx = idx === -1 ? SCENES.length - 1 : idx;

    if (targetIdx !== activeIdx || !sceneEls[targetIdx]?.dataset.active) {
      const prevIdx = activeIdx;
      activeIdx = targetIdx;
      // Lock card position seamlessly when stepping within Scenes 0-2
      root.dataset.compareLock = String(prevIdx <= 2 && activeIdx <= 2);
      sceneEls.forEach((el, i) => {
        el.dataset.active = String(i === activeIdx);
      });
      chBtns.forEach((btn, i) => {
        if (i === activeIdx) btn.setAttribute('aria-current', 'step');
        else btn.removeAttribute('aria-current');
      });
      root.dataset.finale = String(activeIdx === 5);
    }
    updateLossCounter(clamped);
    if (barEl) barEl.style.transform = `scaleX(${(clamped / DURATION_MS).toFixed(4)})`;
    if (clockEl) clockEl.textContent = fmtSec(clamped);
  };

  const syncButtons = (isPlaying) => {
    root.dataset.playing = String(isPlaying);
    root.dataset.reduced = String(reduceMQ.matches);
    if (playBtn) {
      playBtn.hidden = reduceMQ.matches;
      playBtn.setAttribute('aria-pressed', String(!isPlaying));
      playBtn.textContent = finished ? 'Finished' : (isPlaying ? 'Pause' : 'Play');
      playBtn.disabled = finished;
    }
    if (replayBtn) replayBtn.hidden = reduceMQ.matches;
  };

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = null;
    syncButtons(false);
  };

  const tick = (ts) => {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(100, ts - lastTs);
    lastTs = ts;
    elapsedMs += dt;
    if (elapsedMs >= DURATION_MS) {
      elapsedMs = DURATION_MS;
      finished = true;
      render(elapsedMs);
      stopLoop();
      if (liveNote) liveNote.textContent = '28-second story complete.';
      return;
    }
    render(elapsedMs);
    rafId = requestAnimationFrame(tick);
  };

  const maybeStart = () => {
    if (reduceMQ.matches || userPaused || finished || !inView || document.hidden) {
      stopLoop();
      return;
    }
    if (rafId === null) {
      lastTs = null;
      syncButtons(true);
      rafId = requestAnimationFrame(tick);
    }
  };

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (finished) return;
      userPaused = !userPaused;
      if (userPaused) { stopLoop(); updateLossCounter(elapsedMs); }
      else maybeStart();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      elapsedMs = 0;
      finished = false;
      userPaused = false;
      render(0);
      inView = true;
      maybeStart();
    });
  }

  chBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      elapsedMs = SCENES[i].start + 50;
      finished = false;
      render(elapsedMs);
      if (!userPaused && !reduceMQ.matches) maybeStart();
      else syncButtons(false);
    });
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      inView = Boolean(entries[0]?.isIntersecting);
      maybeStart();
    }, { threshold: 0.25 });
    io.observe(root);
  } else {
    inView = true;
  }

  document.addEventListener('visibilitychange', maybeStart);
  if (typeof reduceMQ.addEventListener === 'function') {
    reduceMQ.addEventListener('change', () => {
      if (reduceMQ.matches) { stopLoop(); render(8500); }
      else maybeStart();
    });
  }

  if (reduceMQ.matches) { render(8500); syncButtons(false); }
  else { render(0); syncButtons(false); }
}