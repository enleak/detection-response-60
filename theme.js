// Apply the saved theme before the first paint. Progress has its own storage key.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  try {
    if (localStorage.getItem('dr-theme') === 'light') root.dataset.theme = 'light';
  } catch {}
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  document.addEventListener('DOMContentLoaded', () => {
    const theme = document.getElementById('theme');
    const sun = 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5';
    const moon = 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z';
    function control(button, label, path) {
      button.title = label;
      button.setAttribute('aria-label', label);
      button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
    }
    const scene = document.getElementById('bedtime');
    function refresh() {
      const dark = root.dataset.theme === 'dark';
      control(theme, dark ? 'Switch to light mode' : 'Switch to dark mode', dark ? sun : moon);
    }
    theme.onclick = () => {
      if (!scene.hidden) return;
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      function apply() {
        root.dataset.theme = next;
        save('dr-theme', next);
        refresh();
      }
      if (reduced.matches || !scene.animate) return apply();
      scene.dataset.next = next;
      scene.hidden = false;
      const part = id => scene.querySelector('#' + id);
      const sleeper = part('sleeper');
      const legs = [part('leg-back'),part('leg-front')];
      const arms = [part('arm-back'),part('arm-front')];
      const night = part('night-sky'), day = part('day-sky');
      const jumper = part('jumper'), bedding = part('bedding');
      const mix = (a,b,t) => a + (b-a)*t;
      const clamp = n => Math.min(1,Math.max(0,n));
      const ease = n => n*n*(3-2*n);
      const phase = (a,b,t) => ease(clamp((t-a)/(b-a)));
      const deg = Math.PI/180;
      const move = (node,x,y,angle=0) => node.setAttribute('transform',`translate(${x} ${y}) rotate(${angle})`);
      const scarf = part('scarf');
      const start = performance.now();
      const dark = next === 'dark';
      const revealAt = dark ? 1080 : 1330;
      const switchAt = revealAt + 225;
      const rig = legs.map((leg,i) => {
        const arm = arms[i];
        const copy = (dest, name) => {
          if (!dest.firstChild) dest.append(...Array.from(part(name).children, el=>el.cloneNode(true)));
        };
        copy(leg,'runner-leg');
        copy(arm,'runner-arm');
        const calf = leg.querySelector('.calf'), shoe = leg.querySelector('.shoe');
        const forearm = arm.querySelector('.forearm');
        return {
          side: i*2-1,
          // Each segment turns around its own joint. Angles start at vertical.
          kick(thigh,shin,toe) {
            move(leg,0,0,-thigh);
            move(calf,0,36,thigh-shin);
            move(shoe,0,36,shin+toe);
          },
          plant(dx,dy,tilt) {
            const aim = Math.atan2(dx,dy)/deg+tilt;
            const bend = Math.acos(clamp(Math.hypot(dx,dy)/72))/deg;
            this.kick(aim+bend,aim-bend,-tilt);
          },
          swing(upper,lower) {
            move(arm,this.side*6,-40,-upper);
            move(forearm,0,21,upper-lower);
          }
        };
      });
      function sky(daylight) {
        night.style.opacity = clamp(1 - daylight*2);
        day.style.opacity = clamp(daylight*2 - 1);
        move(day,0,(1-daylight)*24);
      }
      function ribbon(lift,flutter) {
        const x=-14-32*lift, y=-41+flutter;
        scarf.setAttribute('d',`M-9-55 Q-22 -57 ${x} ${y} l10 -1 -5 7 Q-19 -48 -9 -48Z`);
      }
      function wakeUp(elapsed) {
        const sit = phase(135,620,elapsed), stand = phase(735,1170,elapsed);
        const stretch = phase(850,1225,elapsed);
        const x = 141+84*sit+42*stand, y = 136+4*sit-17*stand;
        const tilt = -77*(1-sit)+17*Math.sin(stand*Math.PI);
        move(jumper,x,y);
        move(sleeper,0,0,tilt);
        move(bedding,0,0);
        for(const limb of rig) {
          const side=limb.side;
          const dx=42+side*5;
          if(sit<1) {
            const aim=Math.atan2(dx,54)/deg;
            const bend=Math.acos(Math.hypot(dx,54)/72)/deg;
            limb.kick(mix(86,aim+bend,sit)+12*Math.sin(sit*Math.PI),mix(82,aim-bend,sit)+22*Math.sin(sit*Math.PI),mix(-67,0,sit));
          } else limb.plant(267+side*5-x,194-y,0);
          limb.swing(mix(12+14*sit,side*143,stretch),mix(mix(148,63,sit),side*162,stretch));
        }
        ribbon(.45*sit,0);
        sky(sit);
      }
      function backflip(elapsed) {
        const bend = phase(55,210,elapsed)-phase(210,310,elapsed);
        const t = clamp((elapsed-310)/770);
        const tuck = phase(.02,.36,t)*(1-phase(.59,.98,t));
        const open = phase(.60,.98,t);
        const landing = clamp((elapsed-revealAt)/190);
        const bounce = 6*Math.sin(landing*Math.PI*2)*Math.exp(-landing*2);
        const angle = 22*bend - 437*(.25*t+.75*ease(t))-10*Math.sin(Math.PI*t)*open;
        const rad = angle*deg;
        // Rotate about the mass of the folded body along a parabolic flight path.
        const cx = mix(267,125,t) - 10*bend;
        const cy = mix(107,132.4,t) - 291*t*(1-t) + 21*bend + bounce;
        const x = cx - 11*tuck*Math.cos(rad) - (16+10*tuck)*Math.sin(rad);
        const y = cy - 11*tuck*Math.sin(rad) + (16+10*tuck)*Math.cos(rad);
        move(jumper,x,y,angle);
        move(sleeper,0,0);
        move(bedding,0,bounce);
        for(const limb of rig) {
          const side=limb.side;
          if(t===0) limb.plant(267+side*10-x,194-y,angle);
          else {
            const thigh = mix(mix(16+side*8,122+side*9,tuck),9,open);
            const shin = mix(mix(-6+side*8,-26+side*9,tuck),5,open);
            limb.kick(thigh,shin,10*phase(.55,.95,t));
          }
          const reach = phase(210,370,elapsed)*(1-phase(.1,.36,t));
          const upper = mix(10-59*bend+side*136*reach,52+side*12,tuck);
          limb.swing(mix(upper,12,open),mix(mix(20-44*bend+side*146*reach,114,tuck),148,open));
        }
        ribbon((.65+.35*tuck)*(1-open),-18*tuck+6*Math.sin(t*14)*(1-open));
        sky(1-phase(.12,.91,t));
      }
      function paint(now) {
        const elapsed = Math.max(0,now-start);
        if (dark) backflip(elapsed);
        else wakeUp(elapsed);
        scene.style.setProperty('--expand',phase(revealAt,switchAt,elapsed));
        scene.style.opacity = clamp(elapsed/100)*(1-clamp((elapsed-switchAt)/120));
        if (elapsed >= switchAt && root.dataset.theme !== next) apply();
        if (elapsed >= switchAt+120 || reduced.matches || document.hidden) {
          if (root.dataset.theme !== next) apply();
          scene.hidden = true;
          return;
        }
        requestAnimationFrame(paint);
      }
      paint(start);
    };
    refresh();
  });
})();
