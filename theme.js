// Apply the saved theme before the first paint. Progress has its own storage key.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  try {
    if (localStorage.getItem('dr-theme') === 'light') root.dataset.theme = 'light';
    const color = localStorage.getItem('dr-accent');
    if (['orange','green','blue','pink','purple'].includes(color)) root.dataset.accent = color;
  } catch {}
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  document.addEventListener('DOMContentLoaded', () => {
    const theme = document.getElementById('theme');
    const accents = document.getElementById('accents');
    for (const radio of accents.querySelectorAll('input')) {
      radio.checked = radio.value === (root.dataset.accent || 'orange');
    }
    accents.onchange = e => {
      root.dataset.accent = e.target.value;
      save('dr-accent', e.target.value);
    };
    const sun = 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5';
    const moon = 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z';
    function control(button, label, path) {
      button.title = label;
      button.setAttribute('aria-label', label);
      button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
    }
    function refresh() {
      const dark = root.dataset.theme === 'dark';
      control(theme, dark ? 'Switch to light mode' : 'Switch to dark mode', dark ? sun : moon);
    }
    const supported = document.startViewTransition && CSS.supports('mask-size','10px');
    const masks = [];
    if (supported && !reduced.matches) {
      for (let i=0; i<8; i++) {
        const img = new Image();
        img.src = 'pose-' + i + '.png';
        masks.push(img);
      }
    }
    let active;
    let target = root.dataset.theme;
    function apply() {
      root.dataset.theme = target;
      save('dr-theme',target);
      refresh();
    }
    theme.onclick = () => {
      target = target === 'dark' ? 'light' : 'dark';
      if (active) {
        active.skipTransition();
        active = null;
        return apply();
      }
      if (document.hidden || reduced.matches || !masks.length ||
          !masks.every(img=>img.complete && img.naturalWidth)) return apply();
      try {
        const transition = document.startViewTransition(apply);
        active = transition;
        transition.ready.catch(()=>{ if (active === transition) apply(); });
        const done = () => {
          if (active !== transition) return;
          active = null;
          if (root.dataset.theme !== target) apply();
        };
        transition.finished.then(done, done);
      } catch { active = null; apply(); }
    };
    document.addEventListener('visibilitychange',()=>active?.skipTransition());
    refresh();
  });
})();
