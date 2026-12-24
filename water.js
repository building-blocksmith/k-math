/* Water and containers, for 22.3b and 22.4b (and any later part that pours).

   KMWater.kinds: the containers, each with its capacity in cups, its weight in pounds, its height and its
   inside half-width at each height (inches), so the water's level follows the shape (a bowl fills slowly at
   the bottom and fast near its wide top) and a narrow mouth takes a funnel.
   KMWater.container(d, parent, kind, { k }) → c: an SVG group standing on (0, 0), k SVG units to the inch.
     c.level (cups), c.set(level), c.room(), c.full(), c.top() (its mouth, in its own units),
     c.funnel(on), c.box() (its outline box in its own units).
   KMWater.pitcher(k) and KMWater.measuringCup(k): drawings, the spout at (0, 0) when tipped.
   KMWater.puddle(parent, x, y, size): a calm puddle on the counter. */
const KMWater = (() => {
  const n = v => +(+v).toFixed(1);
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);

  // Half-widths r(h) in inches, h from 0 (bottom, inside) to H.
  const kinds = {
    smallCup: { name: 'small cup', cups: 1, weight: 0.05, H: 3.5, r: h => 1.05 + 0.4 * h / 3.5, color: '#e58f6e', glass: false, wall: 0.12 },
    bottle: { name: 'water bottle', cups: 4, weight: 0.1, H: 11, narrow: true, color: '#b8d7ea', glass: true, wall: 0.08,
      r: h => (h < 7.4 ? 1.55 : h < 9.4 ? 1.55 - (h - 7.4) / 2 * 1.0 : 0.55) },
    smallBowl: { name: 'small bowl', cups: 2, weight: 1, H: 3, r: h => 1.5 + 1.5 * Math.pow(h / 3, 0.55), color: '#7fa7d8', glass: false, wall: 0.18 },
    largeBowl: { name: 'large bowl', cups: 18, weight: 3, H: 7, r: h => 3.2 + 2.8 * Math.pow(h / 7, 0.55), color: '#e8b04f', glass: false, wall: 0.25 },
  };
  // How high the water stands for a level, by the volume of the shape (a round container).
  Object.values(kinds).forEach(kind => {
    const steps = 140;
    const vol = [0];
    for (let i = 1; i <= steps; i += 1) {
      const h = kind.H * (i - 0.5) / steps;
      vol.push(vol[i - 1] + kind.r(h) ** 2);
    }
    kind.heightFor = cups => {
      const target = Math.max(0, Math.min(1, cups / kind.cups)) * vol[steps];
      let i = 0;
      while (i < steps && vol[i + 1] < target) i += 1;
      const frac = i >= steps ? 1 : (target - vol[i]) / Math.max(1e-9, vol[i + 1] - vol[i]);
      return kind.H * (i + frac) / steps;
    };
  });

  function profile(kind, k, upTo = kind.H, grow = 0) {
    const left = [], right = [];
    const N = 24;
    for (let i = 0; i <= N; i += 1) {
      const h = upTo * i / N;
      const r = (kind.r(Math.min(kind.H, h)) + grow) * k;
      left.push([-r, -h * k]);
      right.push([r, -h * k]);
    }
    return { left, right };
  }
  const pathOf = (left, right) => 'M' + left.map(p => p.map(n).join(' ')).join(' L') + ' L' + right.reverse().map(p => p.map(n).join(' ')).join(' L') + ' Z';

  function container(d, parent, kindName, { k = 30 } = {}) {
    const kind = kinds[kindName];
    const g = el('g', { class: `water-container ${kindName}`, 'aria-label': kind.name }, parent);
    const wall = kind.wall * k;
    const outer = profile(kind, k, kind.H, kind.wall);
    const inner = profile(kind, k);
    // The outside, then the inside behind the water, the water, and a glass shine in front.
    el('path', { d: pathOf(outer.left.map(([x, y]) => [x, y + wall]), outer.right.map(([x, y]) => [x, y + wall])), fill: kind.glass ? '#dcebf1' : kind.color, stroke: '#4a4038', 'stroke-width': 2.5, 'stroke-linejoin': 'round', opacity: kind.glass ? 0.55 : 1 }, g);
    el('path', { d: pathOf(inner.left, inner.right), fill: kind.glass ? '#f4f9fb' : '#fbf5ea', opacity: kind.glass ? 0.5 : 1 }, g);
    const water = el('path', { class: 'water', fill: '#7cb7dd', opacity: 0.85 }, g);
    const surface = el('ellipse', { class: 'water-top', fill: '#a9d2ec', opacity: 0 }, g);
    const topR = kind.r(kind.H) * k;
    el('ellipse', { cx: 0, cy: n(-kind.H * k), rx: n(topR + wall), ry: n(Math.max(3, topR * 0.16)), fill: 'none', stroke: '#4a4038', 'stroke-width': 2.5 }, g);
    if (kind.glass) el('path', { d: `M${n(-topR * 0.55)} ${n(-kind.H * k * 0.9)} L${n(-topR * 0.55)} ${n(-kind.H * k * 0.12)}`, stroke: '#fff', 'stroke-opacity': 0.7, 'stroke-width': n(k * 0.18), 'stroke-linecap': 'round' }, g);
    const funnelG = el('g', { class: 'funnel', opacity: 0 }, g);
    if (kind.narrow) {
      const y = -kind.H * k;
      funnelG.innerHTML = `<path d="M${n(-1.6 * k)} ${n(y - 1.5 * k)} L${n(1.6 * k)} ${n(y - 1.5 * k)} L${n(0.3 * k)} ${n(y - 0.1 * k)} L${n(0.3 * k)} ${n(y + 0.5 * k)} L${n(-0.3 * k)} ${n(y + 0.5 * k)} L${n(-0.3 * k)} ${n(y - 0.1 * k)} Z"
        fill="#f0c531" stroke="#4a4038" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    const c = {
      g, kind, k, name: kindName, level: 0,
      set(level) {
        c.level = Math.max(0, Math.min(kind.cups, level));
        const h = kind.heightFor(c.level);
        if (c.level <= 0.001) { water.setAttribute('d', ''); surface.setAttribute('opacity', 0); return; }
        const p = profile(kind, k, h);
        water.setAttribute('d', pathOf(p.left, p.right));
        const r = kind.r(h) * k;
        Object.entries({ cx: 0, cy: n(-h * k), rx: n(r), ry: n(Math.max(2, r * 0.14)), opacity: 0.9 }).forEach(([a, v]) => surface.setAttribute(a, v));
      },
      room: () => kind.cups - c.level,
      full: () => c.level >= kind.cups - 0.001,
      // The middle of its mouth, in its own units.
      top: () => ({ x: 0, y: -kind.H * k, r: topR }),
      funnel(on) { funnelG.setAttribute('opacity', on && kind.narrow ? 1 : 0); },
      box: () => ({ x: -topR - wall, y: -kind.H * k - wall, w: 2 * (topR + wall), h: kind.H * k + wall }),
    };
    c.set(0);
    return c;
  }

  // A pitcher of water, standing, its spout at the upper right. About 7 inches tall.
  function pitcher(k) {
    const s = k / 30;
    return `<g transform="scale(${n(s)})">
      <path d="M-62 -10 Q-70 -110 -58 -186 L52 -186 Q66 -192 82 -206 Q78 -184 64 -170 Q72 -100 62 -10 Q60 0 50 0 L-50 0 Q-60 0 -62 -10 Z" fill="#e8f2f6" stroke="#4a4038" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M-62 -30 Q-68 -110 -60 -150 L62 -150 Q70 -100 60 -30 Q58 -20 48 -20 L-48 -20 Q-60 -20 -62 -30 Z" fill="#7cb7dd" opacity="0.85"/>
      <path d="M-58 -150 Q0 -140 62 -150" stroke="#a9d2ec" stroke-width="4" fill="none"/>
      <path d="M-58 -160 Q-112 -150 -108 -96 Q-104 -54 -62 -56" fill="none" stroke="#4a4038" stroke-width="12" stroke-linecap="round"/>
      <path d="M-58 -160 Q-112 -150 -108 -96 Q-104 -54 -62 -56" fill="none" stroke="#e8f2f6" stroke-width="7" stroke-linecap="round"/>
      <path d="M-40 -170 L-40 -30" stroke="#fff" stroke-opacity="0.7" stroke-width="6" stroke-linecap="round"/></g>`;
  }
  // A glass 1-cup measuring cup with a spout and a handle, 2.6 inches tall; full is a dashed line near its top.
  function measuringCup(k, full = false) {
    const s = k / 30;
    return `<g transform="scale(${n(s)})">
      <path d="M-40 -6 L-42 -78 L40 -78 Q48 -82 54 -88 Q52 -76 44 -70 L42 -6 Q42 0 34 0 L-32 0 Q-40 0 -40 -6 Z" fill="#e8f2f6" fill-opacity="0.6" stroke="#4a4038" stroke-width="2.5" stroke-linejoin="round"/>
      ${full ? '<path d="M-39 -6 L-40 -66 L42 -66 L41 -6 Q41 -1 34 -1 L-32 -1 Q-39 -1 -39 -6 Z" fill="#7cb7dd" opacity="0.85"/>' : ''}
      <path d="M-40 -66 H-20 M-40 -46 H-28 M-40 -26 H-28" stroke="#d2473b" stroke-width="2.5"/>
      <path d="M-42 -66 Q-80 -64 -78 -38 Q-76 -16 -42 -18" fill="none" stroke="#4a4038" stroke-width="7"/>
      <path d="M-42 -66 Q-80 -64 -78 -38 Q-76 -16 -42 -18" fill="none" stroke="#e8f2f6" stroke-width="3"/></g>`;
  }
  function puddle(parent, x, y, size) {
    return el('ellipse', { class: 'puddle', cx: n(x), cy: n(y), rx: n(size), ry: n(size * 0.18), fill: '#9fcbe6', opacity: 0.75 }, parent);
  }

  return { kinds, container, pitcher, measuringCup, puddle };
})();
