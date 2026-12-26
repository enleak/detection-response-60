// Apply the saved theme before the first paint. Progress has its own storage key.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  try {
    if (localStorage.getItem('dr-theme') === 'light') root.dataset.theme = 'light';
    paused = localStorage.getItem('dr-motion') === 'paused';
  } catch {}
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  document.addEventListener('DOMContentLoaded', () => {
    const theme = document.getElementById('theme');
    const motion = document.getElementById('motion');
    const traces = document.getElementById('traces');
    const sun = 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5';
    const moon = 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z';
    function control(button, label, path) {
      button.title = label;
      button.setAttribute('aria-label', label);
      button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
    }
    // Curves stay still. Only the short highlighted segments travel.
    function draw() {
      let paths = '';
      for (let i = 0; i < 19; i++) {
        const d = `M -40 ${235+i*18} C 160 ${160+i*20} 180 ${560+i*8} 420 ${380+i*6} S 710 ${95+i*10} 1050 ${90+i*19}`;
        paths += `<path d="${d}"/>`;
        if (i % 5 === 1) paths += `<path class="pulse" pathLength="1000" style="animation-duration:${20+i}s;animation-delay:-${3+i*2}s" d="${d}"/>`;
      }
      traces.innerHTML = `<svg viewBox="0 0 1000 700" preserveAspectRatio="none" fill="none">${paths}</svg>`;
    }
    function refresh() {
      const dark = root.dataset.theme === 'dark';
      if (dark && !traces.firstChild) draw();
      control(theme, dark ? 'Switch to light mode' : 'Switch to dark mode', dark ? sun : moon);
      motion.hidden = !dark || reduced.matches;
      traces.classList.toggle('paused', paused || document.hidden);
      control(motion, paused ? 'Resume background animation' : 'Pause background animation',
        paused ? 'M7 4v16l12-8Z' : 'M9 5v14M15 5v14');
    }
    theme.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      save('dr-theme', root.dataset.theme);
      refresh();
    };
    motion.onclick = () => {
      paused = !paused;
      save('dr-motion', paused ? 'paused' : 'playing');
      refresh();
    };
    reduced.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    refresh();
  });
})();
