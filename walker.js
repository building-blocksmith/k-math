/* The walker (9.1c Follow Directions to the Secret Object, 9.2b Give Directions on a Map; 24.2a later):
   a grid of squares seen from above, one figure on one square facing up, right, down or left, and four
   picture tiles without words: step forward, step back, turn left, turn right. A step slides the figure one
   square the way it faces (or the opposite way); a turn is a quarter turn in place. At the grid's edge or a
   blocked square (a puddle) the figure rocks once and stays. Nothing is marked wrong.

   KM.walker(stage, kit, options) → { api, handle pieces }:
     rows, cols        the grid (squares are 100 units in the drawing)
     start             { r, c, face }: rows and columns count from 1 at the top left; face 0 up, 1 right,
                       2 down, 3 left
     board(api)        markup for the floor under everything, in the grid's units (x 0 to cols * 100)
     things            [{ id, r, c, label, html }]: html is drawn centered on (0, 0) in a square of ±50
     figure            markup for the figure facing up, centered on (0, 0)
     blocked(r, c)     true where the figure can't step (puddles); the edge is always blocked
     onTap(thing)      a tap on a thing; it glows briefly first
     check(api)        Check's action
   api: scene, svg, at (the figure's { r, c, face }), route ([[r, c]] walked since the last home()), step(dir)
   with dir 1 forward or -1 back, turn(dir) with -1 left or 1 right, home(), redraw() (the board and the
   things), thing(id) (a thing's drawing, to ring or lift), marks (a layer above the floor for routes and
   puddles), center(r, c) (a square's middle in the drawing), screen(r, c) (on screen, for the test). */
(() => {
  const DIRS = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const el = (name, attrs = {}, parent) => {
    const node = document.createElementNS(KM.SVG, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent?.append(node);
    return node;
  };

  // The tiles' pictures: two footprints with an arrow ahead or behind, and curved arrows that turn.
  const foot = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">
    <path d="M0 14 Q-7 12 -7 2 Q-7 -10 0 -12 Q6 -12 6 -2 Q6 8 3 13 Q2 15 0 14 Z" fill="#8a6446"/>
    <circle cx="-5" cy="-17" r="2.4" fill="#8a6446"/><circle cx="-1" cy="-19" r="2.6" fill="#8a6446"/><circle cx="3.4" cy="-18" r="2.2" fill="#8a6446"/></g>`;
  const arrow = (d, head) => `<path d="${d}" fill="none" stroke="#5d7150" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${head}" fill="#5d7150" stroke="#5d7150" stroke-width="2" stroke-linejoin="round"/>`;
  const TILES = {
    forward: `<svg viewBox="0 0 64 64" aria-hidden="true">${foot(24, 42)}${foot(40, 42, true)}${arrow('M32 22 L32 9', 'M24 12 L32 2 L40 12 Z')}</svg>`,
    back: `<svg viewBox="0 0 64 64" aria-hidden="true">${foot(24, 24)}${foot(40, 24, true)}${arrow('M32 43 L32 54', 'M24 51 L32 61 L40 51 Z')}</svg>`,
    left: `<svg viewBox="0 0 64 64" aria-hidden="true">${arrow('M40 56 L40 34 Q40 20 26 20 L18 20', 'M20 11 L8 20 L20 29 Z')}</svg>`,
    right: `<svg viewBox="0 0 64 64" aria-hidden="true">${arrow('M24 56 L24 34 Q24 20 38 20 L46 20', 'M44 11 L56 20 L44 29 Z')}</svg>`,
  };
  KM.walkTiles = TILES;
  const TILE_NAMES = { forward: 'step forward', back: 'step back', left: 'turn left', right: 'turn right' };

  KM.walker = function walker(stage, kit, options) {
    const { rows, cols, start, things = [], figure, blocked = () => false } = options;
    const scene = KM.makeScene(stage, 'walker ' + (options.className || ''));
    const svg = el('svg', { class: 'walk-board', viewBox: `-14 -14 ${cols * 100 + 28} ${rows * 100 + 28}`, role: 'img', 'aria-label': options.label || 'a grid of squares' });
    scene.append(svg);
    const floor = el('g', { class: 'walk-floor' }, svg);
    const marks = el('g', { class: 'walk-marks' }, svg);
    const thingLayer = el('g', { class: 'walk-things' }, svg);
    const routeLayer = el('g', { class: 'walk-route' }, svg);
    const fig = el('g', { class: 'walk-figure' }, svg);
    const turner = el('g', { class: 'walk-turn' }, fig);
    const rocker = el('g', { class: 'walk-rock' }, turner);
    rocker.innerHTML = figure;

    const tiles = ['forward', 'back', 'left', 'right'].map(name => {
      const button = KM.childButton('', `walk-tile tile-${name}`, TILES[name]);
      button.dataset.tile = name;
      button.setAttribute('aria-label', TILE_NAMES[name]);
      return button;
    });
    const buttons = [...tiles];
    const checkButton = options.check ? KM.checkButton() : null;
    if (checkButton) buttons.push(checkButton);
    const row = KM.buttonRow(scene, buttons);
    row.classList.add('walk-row');

    const at = { ...start };
    let angle = start.face * 90;
    let route = [[start.r, start.c]];
    const center = (r, c) => [(c - 0.5) * 100, (r - 0.5) * 100];
    const thingEls = {};

    function moveFigure(animate = true) {
      const ms = animate ? 620 / kit.drawPace() : 0;
      fig.style.transition = turner.style.transition = `transform ${ms}ms ease-in-out`;
      const [x, y] = center(at.r, at.c);
      fig.style.transform = `translate(${x}px, ${y}px)`;
      turner.style.transform = `rotate(${angle}deg)`;
    }
    function redraw() {
      floor.innerHTML = options.board ? options.board(api) : '';
      thingLayer.replaceChildren();
      things.forEach(thing => {
        const [x, y] = center(thing.r, thing.c);
        const g = el('g', { transform: `translate(${x} ${y})`, class: 'walk-spot' }, thingLayer);
        const inner = el('g', { class: 'walk-thing', 'data-id': thing.id, role: 'img', 'aria-label': thing.label }, g);
        inner.innerHTML = `<rect class="walk-hit" x="-48" y="-48" width="96" height="96" fill="transparent"/>${thing.html}`;
        thingEls[thing.id] = inner;
      });
    }
    // A tap on a thing makes it glow, then tells the part.
    thingLayer.addEventListener('click', event => {
      const inner = event.target.closest('.walk-thing');
      if (!inner) return;
      kit.sound.unlock();
      const thing = things.find(t => t.id === inner.dataset.id);
      glow(inner);
      kit.sound.tap();
      kit.log({ event: 'thing-tap', id: thing.id });
      options.onTap?.(thing, api);
    });
    function glow(node) {
      node.classList.remove('glow');
      void node.getBoundingClientRect();
      node.classList.add('glow');
      setTimeout(() => node.classList.remove('glow'), 1200);
    }

    function rock() {
      rocker.animate([{ transform: 'translate(0, 0)' }, { transform: 'translate(0, -9px)' }, { transform: 'translate(0, 3px)' }, { transform: 'translate(0, 0)' }],
        { duration: 520 / kit.drawPace(), easing: 'ease-in-out' });
    }
    function step(dir) {
      const face = (((angle / 90) % 4) + 4) % 4;
      const [dr, dc] = DIRS[face];
      const r = at.r + dr * dir, c = at.c + dc * dir;
      KM.clearReveal(scene);
      if (r < 1 || r > rows || c < 1 || c > cols || blocked(r, c)) {
        rock();
        kit.sound.tap();
        kit.log({ event: 'walk-stopped', r, c, edge: r < 1 || r > rows || c < 1 || c > cols });
        return false;
      }
      Object.assign(at, { r, c });
      route.push([r, c]);
      moveFigure();
      kit.sound.tap();
      kit.log({ event: 'walk', dir: dir > 0 ? 'forward' : 'back', r, c, face });
      options.after?.(api);
      return true;
    }
    function turn(dir) {
      KM.clearReveal(scene);
      angle += dir * 90;
      at.face = (((angle / 90) % 4) + 4) % 4;
      moveFigure();
      kit.sound.tap();
      kit.log({ event: 'walk-turn', dir: dir < 0 ? 'left' : 'right', face: at.face });
      options.after?.(api);
    }
    function home() {
      Object.assign(at, start);
      angle = start.face * 90;
      route = [[start.r, start.c]];
      routeLayer.replaceChildren();
      KM.clearReveal(scene);
      moveFigure(false);
      kit.log({ event: 'walk-home' });
    }
    const act = { forward: () => step(1), back: () => step(-1), left: () => turn(-1), right: () => turn(1) };
    tiles.forEach(tile => tile.addEventListener('click', () => { kit.sound.unlock(); act[tile.dataset.tile](); }));
    checkButton?.addEventListener('click', () => { kit.sound.unlock(); routeLayer.replaceChildren(); options.check(api); kit.sound.tap(); });

    // The route walked since the last start, as a pencil line through the squares' middles with arrowheads.
    function drawRoute() {
      routeLayer.replaceChildren();
      const pts = route.map(([r, c]) => center(r, c));
      if (pts.length < 2) return 0;
      el('path', { d: 'M' + pts.map(p => p.join(' ')).join(' L'), class: 'route-line' }, routeLayer);
      pts.slice(1).forEach((p, i) => {
        const q = pts[i];
        const a = Math.atan2(p[1] - q[1], p[0] - q[0]) * 180 / Math.PI;
        const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        el('path', { d: 'M-11 -10 L9 0 L-11 10 Z', class: 'route-head', transform: `translate(${m[0]} ${m[1]}) rotate(${a})` }, routeLayer);
      });
      return pts.length - 1;
    }

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const aspect = (cols * 100 + 28) / (rows * 100 + 28);
      const bw = Math.min(w, h * aspect), bh = bw / aspect;
      KM.fit(svg, { x: (w - bw) / 2, y: Math.max(0, (h - bh) / 2), w: bw, h: bh });
    }

    const api = {
      scene, svg, marks, at, things,
      get route() { return route.map(p => p.slice()); },
      step, turn, home, redraw, drawRoute, glow,
      thing: id => thingEls[id],
      center,
      screen(r, c) {
        const [x, y] = center(r, c);
        const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM());
        return { x: p.x, y: p.y };
      },
    };
    redraw();
    moveFigure(false);
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      api,
      destroy() { observer.disconnect(); scene.remove(); },
    };
  };
})();
