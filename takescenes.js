/* Subtracting without Numbers (23.1b): small everyday scenes that start full, where she takes some away. What
   she takes stays beside the scene, where she lets go of it. The mirror of Unit 5's Add without Numbers
   (addscenes.js). No numbers anywhere.

   KM.takeScenes(stage, kit, { scene }) → the part's handle. Scenes:
     pencils   a cup of 6 pencils; she drags pencils out
     water     a clear cup two-thirds full; she tilts it by dragging it toward the bowl beside it, and water pours
               while it is tipped far enough; letting go stands it up again
     books     a stack of 6 books; she drags books off the top
     tower     a tower of 8 maple blocks; she drags blocks off the top
     clay      a clay snowman; each tap pinches a small piece off to the side, and the snowman shrinks
     crackers  a plate of 6 crackers; she drags crackers off, or taps one to eat it (a bite, then gone)
   Check: a faint, smaller copy of how the scene started appears to the left of it, with no label.
   handle.setting('show', name) switches scenes; again() starts the scene over. For the test: state(),
   grabPoint() (something to take), offPoint() (beside the scene), tapPoint(), ghost() (page pixels). */
(() => {
  const n = v => +(+v).toFixed(1);
  const SCENES = ['pencils', 'water', 'books', 'tower', 'clay', 'crackers'];
  const PENCIL_COLORS = ['#e8b63a', '#d2473b', '#4f9a4a', '#3d6fc0', '#8a5bb0', '#e8892f'];
  const BOOK_COLORS = ['#a8553f', '#5a7f9a', '#7f8f4a', '#b98a3a', '#6d5a8a', '#4f7a6a'];

  // A pencil with its point up at (0, -L), its end at (0, 0).
  const pencil = (color, L = 150) => `<g><rect x="-7" y="${-L + 26}" width="14" height="${L - 40}" fill="${color}" stroke="#6b5a3a" stroke-opacity="0.5" stroke-width="1.5"/>
    <rect x="-7" y="-14" width="14" height="12" fill="#c9c4b8" stroke="#7d746a" stroke-width="1.2"/><rect x="-7" y="-4" width="14" height="6" rx="2" fill="#e58fb0"/>
    <path d="M-7 ${-L + 26} L0 ${-L} L7 ${-L + 26} Z" fill="#e9cfa2" stroke="#8a6a3a" stroke-width="1.2"/><path d="M-2.4 ${-L + 9} L0 ${-L} L2.4 ${-L + 9} Z" fill="#3a3632"/>
    <path d="M-2 ${-L + 30} L-2 -18" stroke="#fff" stroke-opacity="0.25" stroke-width="3"/></g>`;
  const book = (color, w = 150, h = 28) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${color}" stroke="#3f3529" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="${w / 2 - 10}" y="${-h + 3}" width="7" height="${h - 6}" fill="#f6f1e4"/><path d="M${-w / 2 + 14} ${-h / 2} L${w / 2 - 24} ${-h / 2}" stroke="#fff" stroke-opacity="0.35" stroke-width="2"/>`;
  const woodBlock = s => `<rect x="${-s / 2}" y="${-s}" width="${s}" height="${s}" rx="4" fill="url(#tk-maple)" stroke="#8a6a3a" stroke-opacity="0.6" stroke-width="1.5"/>
    <rect x="${-s / 2 + 4}" y="${-s + 4}" width="${s - 8}" height="${s * 0.25}" rx="2" fill="#fff" fill-opacity="0.18"/>`;
  const cracker = (r = 17, bite = false) => `<g><rect x="${-r}" y="${-r}" width="${r * 2}" height="${r * 2}" rx="3" fill="#e2b56a" stroke="#a87b36" stroke-width="1.5"/>
    ${[[-0.5, -0.5], [0.5, -0.5], [0, 0], [-0.5, 0.5], [0.5, 0.5]].map(([a, b]) => `<circle cx="${n(a * r)}" cy="${n(b * r)}" r="1.6" fill="#a87b36"/>`).join('')}
    ${bite ? `<circle cx="${r * 0.9}" cy="${-r * 0.8}" r="${r * 0.62}" fill="#efe4cf"/><circle cx="${r * 0.2}" cy="${-r * 1.05}" r="${r * 0.42}" fill="#efe4cf"/>` : ''}</g>`;
  const blob = (r, turn = 0) => `<path transform="rotate(${turn})" d="M${-r} 0 Q${-r} ${-r * 0.9} 0 ${-r * 0.95} Q${r * 1.05} ${-r} ${r} 0 Q${r * 0.9} ${r} 0 ${r * 0.9} Q${-r} ${r} ${-r} 0 Z" fill="#7fae9e" stroke="#4f7d6e" stroke-width="1.5"/>`;
  const CRACKER_SPOTS = [[102, 214], [150, 200], [198, 214], [116, 250], [164, 252], [212, 246]];

  // Each scene: its start, its container in a 300 by 300 box, what a drag can take, and where it can't be let go.
  const DEFS = {
    pencils: {
      start: () => ({ k: 6, out: [] }),
      draw: s => {
        const slots = Array.from({ length: s.k }, (_, i) => {
          const x = 150 + (i - (s.k - 1) / 2) * Math.min(14, 70 / Math.max(1, s.k - 1)), turn = (i - (s.k - 1) / 2) * 3.4;
          return `<g transform="translate(${n(x)} 214) rotate(${n(turn)})">${pencil(PENCIL_COLORS[i % 6], 168)}</g>`;
        });
        return `<ellipse cx="150" cy="286" rx="74" ry="9" fill="#3b2a1c" fill-opacity="0.14"/>${slots.join('')}
          <path d="M84 172 L96 282 Q150 294 204 282 L216 172 Z" fill="#c9d9d0" stroke="#7d978a" stroke-width="3"/>
          <ellipse cx="150" cy="172" rx="66" ry="12" fill="#b4c8bd" stroke="#7d978a" stroke-width="3"/>
          <path d="M100 190 L108 270" stroke="#fff" stroke-opacity="0.4" stroke-width="7" stroke-linecap="round"/>`;
      },
      grab: (s, p) => (s.k > 0 && p.x > 70 && p.x < 230 && p.y > 20 && p.y < 296 ? 'pencil' : null),
      inside: p => p.x > 70 && p.x < 230 && p.y > 20 && p.y < 296,
      take: (s, p) => ({ k: s.k - 1, out: [...s.out, [p.x, p.y, (s.out.length * 37) % 50 - 25]] }),
      carry: () => `<g transform="rotate(70)"><g transform="translate(0 75)">${pencil('#e8b63a', 150)}</g></g>`,
      out: ([x, y, t], i) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${80 + t})"><g transform="translate(0 70)">${pencil(PENCIL_COLORS[(5 - i + 6) % 6], 140)}</g></g>`,
    },
    books: {
      start: () => ({ k: 6, out: [] }),
      draw: s => `<ellipse cx="150" cy="292" rx="96" ry="7" fill="#3b2a1c" fill-opacity="0.14"/>${Array.from({ length: s.k }, (_, i) => `<g transform="translate(${150 + ((i * 7) % 11) - 5} ${290 - i * 30})">${book(BOOK_COLORS[i % 6], 170 - (i % 3) * 12, 28)}</g>`).join('')}`,
      grab: (s, p) => (s.k > 0 && p.x > 50 && p.x < 250 && p.y > 290 - s.k * 30 - 30 && p.y < 300 ? 'book' : null),
      inside: (p, s) => p.x > 50 && p.x < 250 && p.y > 290 - s.k * 30 - 10 && p.y < 300,
      take: (s, p) => ({ k: s.k - 1, out: [...s.out, [p.x, p.y, (s.out.length * 23) % 30 - 15]] }),
      carry: () => book('#a8553f', 150, 28),
      out: ([x, y, t], i, s) => `<g transform="translate(${n(x)} ${n(y + 14)}) rotate(${t})">${book(BOOK_COLORS[(s.k + i) % 6], 140, 26)}</g>`,
    },
    tower: {
      start: () => ({ k: 8, out: [] }),
      draw: s => `<ellipse cx="150" cy="294" rx="60" ry="6" fill="#3b2a1c" fill-opacity="0.14"/>${Array.from({ length: s.k }, (_, i) => `<g transform="translate(150 ${292 - i * 30.5})">${woodBlock(30)}</g>`).join('')}`,
      grab: (s, p) => (s.k > 0 && p.x > 110 && p.x < 190 && p.y > 292 - s.k * 30.5 - 30 && p.y < 300 ? 'block' : null),
      inside: p => p.x > 112 && p.x < 188 && p.y < 300,
      take: (s, p) => ({ k: s.k - 1, out: [...s.out, [p.x, p.y]] }),
      carry: () => `<g transform="translate(0 15)">${woodBlock(30)}</g>`,
      out: ([x, y]) => `<g transform="translate(${n(x)} ${n(y + 15)})">${woodBlock(30)}</g>`,
    },
    crackers: {
      start: () => ({ list: CRACKER_SPOTS.map(([x, y], i) => ({ x, y, i, bite: false })), out: [] }),
      draw: s => `<ellipse cx="150" cy="228" rx="132" ry="58" fill="#f4f1ea" stroke="#9fa3ab" stroke-width="3"/><ellipse cx="150" cy="226" rx="100" ry="40" fill="none" stroke="#c9ccd2" stroke-width="2"/>
        ${s.list.map(c => `<g transform="translate(${n(c.x)} ${n(c.y)}) rotate(${(c.i * 23) % 40 - 20})">${cracker(17, c.bite)}</g>`).join('')}`,
      hit: (s, p) => s.list.findIndex(c => Math.hypot(c.x - p.x, c.y - p.y) < 26),
      grab: (s, p) => (DEFS.crackers.hit(s, p) >= 0 ? 'cracker' : null),
      inside: p => ((p.x - 150) / 132) ** 2 + ((p.y - 228) / 58) ** 2 < 1,
      take: (s, p, p0) => {
        const k = DEFS.crackers.hit(s, p0);
        return { list: s.list.filter((_, i) => i !== k), out: [...s.out, [p.x, p.y, (s.out.length * 29) % 40 - 20]] };
      },
      carry: () => cracker(17),
      out: ([x, y, t]) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${t})">${cracker(17)}</g>`,
      // A tap takes a bite; the bitten cracker is gone a moment later.
      tap: (s, p) => {
        const k = DEFS.crackers.hit(s, p);
        if (k < 0) return null;
        if (s.list[k].bite) return { ...s, list: s.list.filter((_, i) => i !== k) };
        return { ...s, list: s.list.map((c, i) => (i === k ? { ...c, bite: true } : c)), eat: s.list[k].i };
      },
    },
    clay: {
      start: () => ({ pinched: 0 }),
      draw: s => {
        const f = 1 - s.pinched * 0.045;
        const by = 290, bR = 62 * f, hR = 44 * f, hy = by - bR * 1.55 - hR * 0.85;
        return `<ellipse cx="150" cy="292" rx="${n(80 * f)}" ry="8" fill="#3b2a1c" fill-opacity="0.14"/>
          <ellipse cx="150" cy="${n(by - bR * 0.78)}" rx="${n(bR)}" ry="${n(bR * 0.8)}" fill="#7fae9e" stroke="#4f7d6e" stroke-width="3"/>
          <circle cx="150" cy="${n(hy)}" r="${n(hR)}" fill="#7fae9e" stroke="#4f7d6e" stroke-width="3"/>
          <circle cx="${n(150 - hR * 0.32)}" cy="${n(hy - hR * 0.18)}" r="4.5" fill="#2f4a40"/><circle cx="${n(150 + hR * 0.32)}" cy="${n(hy - hR * 0.18)}" r="4.5" fill="#2f4a40"/>
          ${Array.from({ length: s.pinched }, (_, i) => `<g transform="translate(${296 + (i % 3) * 25} ${200 + Math.floor(i / 3) * 26})">${blob(10 + (i * 7) % 4, (i * 47) % 180)}</g>`).join('')}`;
      },
      grab: () => null,
      inside: () => true,
      tap: (s, p) => (s.pinched < 10 && p.x > 70 && p.x < 230 && p.y > 60 && p.y < 300 ? { pinched: s.pinched + 1 } : null),
    },
    water: {
      start: () => ({ level: 0.66, bowl: 0, tilt: 0 }),
      draw: s => {
        const top = 96, bottom = 284, h = (bottom - top) * s.level;
        const bowlH = 22 * Math.min(1, s.bowl / 0.5);
        const a = s.tilt * Math.PI / 180;
        // The cup turns about the middle of its foot; the water's surface stays level.
        const rim = { x: 150 + 58 * Math.cos(a) + 188 * Math.sin(a), y: 284 + 58 * Math.sin(a) - 188 * Math.cos(a) };
        const pour = s.tilt > 48 && s.level > 0.01;
        const cup = `M92 ${top} L102 ${bottom} Q150 ${bottom + 8} 198 ${bottom} L208 ${top} Z`;
        const turn = `rotate(${n(s.tilt)} 150 284)`;
        return `<ellipse cx="150" cy="290" rx="70" ry="7" fill="#3b2a1c" fill-opacity="0.14"/>
          <g class="bowl"><path d="M276 252 Q284 292 322 292 Q360 292 368 252 Z" fill="#e9dccb" stroke="#a88f6e" stroke-width="3"/>
            ${bowlH > 0.5 ? `<path d="M${n(280 + (22 - bowlH) * 0.2)} ${n(296 - bowlH)} Q322 ${n(301 - bowlH)} ${n(364 - (22 - bowlH) * 0.2)} ${n(296 - bowlH)} Q360 290 322 290 Q284 290 ${n(280 + (22 - bowlH) * 0.2)} ${n(296 - bowlH)} Z" fill="#8cc3dc" fill-opacity="0.85"/>` : ''}
            <ellipse cx="322" cy="252" rx="46" ry="7" fill="none" stroke="#a88f6e" stroke-width="3"/></g>
          ${pour ? `<path class="pour" d="M${n(rim.x)} ${n(rim.y)} Q${n(rim.x + 6)} ${n((rim.y + 262) / 2)} 322 262" stroke="#8cc3dc" stroke-width="8" fill="none" stroke-linecap="round"/>` : ''}
          <clipPath id="km-take-cup"><path transform="${turn}" d="${cup}"/></clipPath>
          <path transform="${turn}" d="${cup}" fill="#eef5f7" fill-opacity="0.7"/>
          <g clip-path="url(#km-take-cup)"><rect class="water-fill" x="40" y="${n(bottom + 6 - h)}" width="300" height="${n(h + 60)}" fill="#8cc3dc" fill-opacity="0.85"/></g>
          <g class="water-cup" transform="${turn}">
            <path d="M92 ${top} L102 ${bottom} Q150 ${bottom + 8} 198 ${bottom} L208 ${top}" fill="none" stroke="#8aa4ad" stroke-width="3" stroke-linejoin="round"/>
            <ellipse cx="150" cy="${top}" rx="58" ry="7" fill="none" stroke="#8aa4ad" stroke-width="3"/>
            <path d="M106 120 L114 260" stroke="#fff" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/></g>`;
      },
      grab: () => null,
      inside: () => true,
    },
  };

  KM.takeScenes = function takeScenes(stage, kit, { scene: first = 'pencils' } = {}) {
    const check = KM.checkButton();
    const d = KM.drawn(stage, kit, { className: 'add-scenes take-scenes', buttons: [check] });
    const mat = d.g('add-mat');
    const ghostG = d.g('start-ghost');
    const outG = d.g('take-out');
    const mainG = d.g('add-main');
    const carryG = d.g('add-carry');
    let name = SCENES.includes(first) ? first : 'pencils';
    let state = DEFS[name].start();
    let W = 1000, H = 600, boxes = {};
    let tilting = null;

    d.onLayout((w, h) => {
      const wide = w / h > 1.15;
      W = wide ? 1000 : 640; H = wide ? 600 : 920;
      d.size(W, H);
      boxes = wide
        ? { ghost: { x: 20, y: 300, s: 0.6 }, main: { x: 250, y: 70, s: 1.6 } }
        : { ghost: { x: 20, y: 20, s: 0.62 }, main: { x: 90, y: 220, s: 1.45 } };
      draw();
    });
    const toLocal = p => ({ x: (p.x - boxes.main.x) / boxes.main.s, y: (p.y - boxes.main.y) / boxes.main.s });
    // A local point kept on the mat, so whatever she takes stays in sight.
    const keep = p => {
      const b = boxes.main;
      return { x: Math.max((30 - b.x) / b.s, Math.min((W - 30 - b.x) / b.s, p.x)), y: Math.max((40 - b.y) / b.s, Math.min((H - 20 - b.y) / b.s, p.y)) };
    };
    function draw() {
      const b = boxes.main;
      if (!b) return;
      mat.innerHTML = `<rect class="add-table" x="8" y="8" width="${W - 16}" height="${H - 16}" rx="18"/>`;
      mainG.setAttribute('transform', `translate(${b.x} ${b.y}) scale(${b.s})`);
      outG.setAttribute('transform', `translate(${b.x} ${b.y}) scale(${b.s})`);
      mainG.innerHTML = `<rect x="-20" y="0" width="340" height="300" fill="transparent"/>${DEFS[name].draw(state)}`;
      mainG.dataset.scene = name;
      outG.innerHTML = (state.out || []).map((o, i) => DEFS[name].out(o, i, state)).join('');
      ghostG.setAttribute('transform', `translate(${boxes.ghost.x} ${boxes.ghost.y}) scale(${boxes.ghost.s})`);
    }
    function set(next, event) {
      state = next;
      ghostG.replaceChildren();
      kit.sound.tap();
      kit.log({ event: event || 'take-away', scene: name, state: summary() });
      draw();
    }
    let carry = null, grabbed = null;
    d.drag(mainG, {
      start: p0 => {
        const q = toLocal(p0);
        if (name === 'water') { tilting = { x0: p0.x, t: performance.now() }; tick(); return; }
        grabbed = DEFS[name].grab(state, q);
        if (!grabbed) return;
        carry = d.g('carried', carryG);
        carry.innerHTML = DEFS[name].carry();
      },
      move: (p, p0) => {
        if (name === 'water' && tilting) {
          const tilt = Math.max(0, Math.min(72, (p.x - p0.x) / boxes.main.s * 0.55));
          state = { ...state, tilt };
          draw();
          return;
        }
        carry?.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)}) scale(${boxes.main.s})`);
      },
      drop: (p, p0) => {
        if (name === 'water') {
          tilting = null;
          state = { ...state, tilt: 0 };
          draw();
          kit.log({ event: 'poured', level: +state.level.toFixed(2), bowl: +state.bowl.toFixed(2) });
          return;
        }
        carry?.remove();
        carry = null;
        if (!grabbed) return;
        grabbed = null;
        const q = keep(toLocal(p));
        if (DEFS[name].inside(q, state)) return;
        set(DEFS[name].take(state, q, toLocal(p0)));
      },
      tap: p0 => {
        const fn = DEFS[name].tap;
        if (!fn) return;
        const next = fn(state, toLocal(p0));
        if (!next) return;
        set(next, name === 'clay' ? 'pinch' : 'eat');
        if (next.eat !== undefined) {
          const which = next.eat;
          setTimeout(() => {
            if (name !== 'crackers') return;
            state = { ...state, list: state.list.filter(c => c.i !== which) };
            draw();
            kit.log({ event: 'eaten', scene: name, state: summary() });
          }, 650 / kit.drawPace());
        }
      },
    });
    function tick() {
      if (!tilting) return;
      const now = performance.now();
      if (state.tilt > 48 && state.level > 0) {
        const flow = Math.min(state.level, (now - tilting.t) / 1000 * 0.16 * (state.tilt / 90));
        state = { ...state, level: Math.max(0, state.level - flow), bowl: state.bowl + flow };
        KM.clearReveal(d.scene);
        ghostG.replaceChildren();
        draw();
      }
      tilting.t = now;
      requestAnimationFrame(tick);
    }
    const summary = () => (name === 'water' ? { level: +state.level.toFixed(2) } : name === 'clay' ? { pinched: state.pinched } : name === 'crackers' ? { plate: state.list.length, out: state.out.length } : { k: state.k, out: state.out.length });
    check.addEventListener('click', () => {
      kit.sound.unlock();
      ghostG.innerHTML = `<rect x="-14" y="-14" width="${name === 'water' || name === 'clay' ? 408 : 328}" height="328" rx="16" class="ghost-paper"/>${DEFS[name].draw(DEFS[name].start()).replace(/km-take-cup/g, 'km-take-cup-ghost')}`;
      kit.sound.tap();
      kit.log({ event: 'take-check', scene: name });
    });
    function choose(value) {
      name = SCENES.includes(value) ? value : 'pencils';
      state = DEFS[name].start();
      tilting = null;
      ghostG.replaceChildren();
      draw();
      kit.log({ event: 'take-scene', scene: name });
    }
    d.fit();
    choose(name);
    const page = (x, y) => { const b = boxes.main; const q = new DOMPoint(b.x + x * b.s, b.y + y * b.s).matrixTransform(d.svg.getScreenCTM()); return { x: q.x, y: q.y }; };
    return {
      setAmount() {},
      setting(id, value) { if (id === 'show') choose(value); },
      again() { choose(name); },
      destroy: d.destroy,
      get scene() { return name; },
      state: () => summary(),
      ghost: () => ghostG.childNodes.length > 0,
      grabPoint() {
        const spot = {
          pencils: [150, 60], books: [150, 290 - (state.k || 1) * 30 + 14], tower: [150, 292 - (state.k || 1) * 30.5 + 15],
          crackers: state.list?.[0] ? [state.list[0].x, state.list[0].y] : [150, 228], clay: [150, 220], water: [150, 200],
        }[name];
        return page(...spot);
      },
      offPoint(k = 0) { return page(name === 'water' ? 290 : 330, 110 + k * 40); },
      tapPoint() { return this.grabPoint(); },
    };
  };
  KM.takeScenes.NAMES = SCENES;
})();
