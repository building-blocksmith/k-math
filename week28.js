/* Week 28 (Unit 9): numbers to 100. Take-away on the ten-frame, the 100 Chart to 100 by 1s, 5s and 10s, 100
   steps along a park path, the ten-tens pompom picture, the tally strip's second row, hidden numbers and penny
   pictures on the chart. Workbook pages 109 to 112 are in pagesU9.js. */
(() => {
  const R = KM.registry;
  const { range } = KM.u9;
  const M = '\u2212';
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const pair = v => [Math.floor(v / 100), v % 100];

  // --- 28.1a: seven blocks on the ten-frame; a tap lifts one off; Check rings the blocks left ---
  R['28.1a'] = {
    // No problem picker, so the script keeps its room on a portrait iPad; Next round goes through the Guide's twelve.
    rounds: true,
    mount(stage, kit) {
      const SEQ = [701, 702, 703, 801, 802, 803, 901, 902, 903, 1001, 1002, 1003];
      const scene = KM.makeScene(stage, 'divider-table take-frame');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      const f = KM.pencilFrame(scene, kit, { pencil: false, lift: true });
      let v = 701;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        if (!w || h <= 0) return;
        KM.fit(mat, { x: 0, y: 0, w, h });
        f.place({ x: 8, y: h * 0.12, w: w - 16, h: h * 0.76 });
      }
      function build(next) {
        v = next ?? v;
        const [a, b] = pair(v);
        KM.clearReveal(scene);
        f.set(a);
        kit.roundNote(`What's ${a} ${M} ${b}?`);
        kit.log({ event: 'problem', v: [a, b] });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, b] = pair(v);
        f.check();
        kit.roundNote(`${a} ${M} ${b} = ${a - b}.`);
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(701);
      return { nextRound() { build(SEQ[(SEQ.indexOf(v) + 1) % SEQ.length]); }, get problem() { return v; }, again() { build(v); }, destroy() { observer.disconnect(); f.destroy(); scene.remove(); }, f };
    },
  };

  R['28.1b'] = KM.chartPart({ end: 100 });

  // --- 28.1c: a path through the park; 100 big steps, then 100 tiny steps; her guess flag each time ---
  // KM.parkPath(stage, kit) → walk: her first tap puts the guess flag on the path, each tap after that is a step,
  // and Count with me walks the rest of the way to 100. walk.nextTrail() starts tiny steps (a fifth of a big
  // step) in a second color beside the first trail; walk.clear() takes away both trails and flags.
  const PATH = 'M40 470 C 200 470, 240 330, 400 330 S 600 450, 740 400 S 900 230, 975 190';
  const ALONG = { bench: 0.15, tree: 0.36, swings: 0.6, pond: 0.78, gate: 0.97 };
  KM.parkPath = function parkPath(stage, kit) {
    const A = KMArtU9.park;
    const scene = KM.makeScene(stage, 'park-path');
    const holder = document.createElement('div');
    holder.className = 'pp-holder';
    scene.append(holder);
    const svg = KMTrace.el('svg', { viewBox: '0 0 1000 560', class: 'pp-svg', role: 'img', 'aria-label': 'a path through the park, past a bench, a tree, the swings, a pond and a gate' }, holder);
    KMTrace.el('rect', { x: 0, y: 0, width: 1000, height: 560, class: 'pp-grass' }, svg);
    const route = KMTrace.el('path', { d: PATH, class: 'pp-route' }, svg);
    KMTrace.el('path', { d: PATH, class: 'pp-edge' }, svg);
    const L = route.getTotalLength();
    const at = f => { const p = route.getPointAtLength(Math.max(0, Math.min(1, f)) * L); return [p.x, p.y]; };
    const things = KMTrace.el('g', { class: 'pp-things' }, svg);
    // Each thing stands clear of the path (it is 58 wide): the bench and tree above it, the swings and pond below.
    const BESIDE = { bench: [10, -76], tree: [0, -42], swings: [10, 132], pond: [30, 86], gate: [0, 28] };
    Object.entries(ALONG).forEach(([name, f]) => {
      const [x, y] = at(f);
      things.insertAdjacentHTML('beforeend', A[name](Math.min(950, x + BESIDE[name][0]), y + BESIDE[name][1]));
    });
    const trailsG = KMTrace.el('g', { class: 'pp-trails' }, svg);
    const flagsG = KMTrace.el('g', { class: 'pp-flags' }, svg);
    const childG = KMTrace.el('g', {}, svg);
    childG.innerHTML = A.child();
    const count = KM.countButton();
    const row = KM.buttonRow(scene, [count]);
    const BIG = 0.6 / 100, TINY = BIG / 5;
    let round = 0, steps = 0, flag = null, run = 0, walking = false, paused = false;
    const trails = [KMTrace.el('g', { class: 'pp-trail trail-0' }, trailsG)];
    const stepLen = () => (round ? TINY : BIG);
    function placeChild() {
      const f = steps * stepLen();
      const [x, y] = at(f);
      childG.setAttribute('transform', `translate(${x} ${y - 6}) scale(1.25)`);
    }
    function footprint(k) {
      const f = k * stepLen();
      const [x, y] = at(f), [x2, y2] = at(f + 0.002);
      const a = Math.atan2(y2 - y, x2 - x), side = (k % 2 ? 1 : -1) * (round ? 4 : 8) + (round ? 16 : 0);
      const px = x - Math.sin(a) * side, py = y + Math.cos(a) * side;
      KMTrace.el('ellipse', { cx: px.toFixed(1), cy: py.toFixed(1), rx: round ? 3 : 7, ry: round ? 2 : 4, transform: `rotate(${(a * 180 / Math.PI).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})`, class: 'pp-print' }, trails[round]);
    }
    function nearest(px, py) {
      let best = 0, bd = Infinity;
      for (let i = 0; i <= 200; i += 1) { const [x, y] = at(i / 200); const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = i / 200; } }
      return best;
    }
    const noteNow = () => kit.roundNote(flag === null ? `${round ? 'Tiny steps' : 'Big steps'}: tap where you think 100 steps end.` : steps ? String(steps) : `${round ? 'Tiny steps' : 'Big steps'}: tap the path for each step.`);
    function step() {
      if (steps >= 100) return false;
      steps += 1;
      footprint(steps);
      placeChild();
      kit.sound.tap();
      kit.log({ event: 'step', n: steps, round });
      kit.roundNote(steps === 100 ? '100 steps.' : String(steps));
      return true;
    }
    async function walk() {
      if (flag === null || steps >= 100) return;
      const id = ++run;
      walking = true; paused = false;
      scene.classList.add('walking');
      while (steps < 100) {
        await wait(kit.pace());
        if (id !== run) return;
        if (paused) continue;
        step();
      }
      walking = false;
      scene.classList.remove('walking');
      kit.roundNote('Count with me: 100 steps.');
      kit.log({ event: 'walk-end', round });
    }
    function stop() { run += 1; walking = false; paused = false; scene.classList.remove('walking', 'paused'); }
    svg.addEventListener('pointerdown', event => {
      kit.sound.unlock();
      if (walking) { paused = !paused; scene.classList.toggle('paused', paused); kit.log({ event: paused ? 'walk-pause' : 'walk-resume' }); return; }
      if (flag === null) {
        const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        flag = nearest(p.x, p.y);
        const [x, y] = at(flag);
        const g = KMTrace.el('g', { transform: `translate(${x} ${y}) scale(1.3)` }, flagsG);
        g.innerHTML = A.flag(round);
        kit.sound.tap();
        kit.log({ event: 'flag', at: flag, round });
        noteNow();
        return;
      }
      step();
    });
    count.addEventListener('click', () => { kit.sound.unlock(); walk(); });
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || H <= 0) return;
      const w = Math.min(W, H * 1000 / 560), h = w * 0.56;
      KM.fit(holder, { x: (W - w) / 2, y: (H - h) / 2, w, h });
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    placeChild();
    noteNow();
    return {
      scene,
      nextTrail() {
        stop();
        if (round === 1) { this.clear(); return; }
        round = 1; steps = 0; flag = null;
        trails[1] = KMTrace.el('g', { class: 'pp-trail trail-1' }, trailsG);
        placeChild();
        noteNow();
        kit.log({ event: 'trail', round });
      },
      clear() {
        stop();
        round = 0; steps = 0; flag = null;
        trailsG.replaceChildren(); flagsG.replaceChildren();
        trails.length = 0;
        trails.push(KMTrace.el('g', { class: 'pp-trail trail-0' }, trailsG));
        placeChild();
        noteNow();
      },
      pathPoint(f) { const [x, y] = at(f); const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()); return { x: p.x, y: p.y }; },
      prints: k => (trails[k] ? trails[k].childElementCount : 0),
      get steps() { return steps; }, get round() { return round; }, get flag() { return flag; },
      get walking() { return walking; }, get paused() { return paused; },
      where: () => steps * stepLen(),
      destroy() { stop(); observer.disconnect(); scene.remove(); },
    };
  };
  R['28.1c'] = {
    rounds: true,
    mount(stage, kit) {
      const walk = KM.parkPath(stage, kit);
      return { nextRound: () => walk.nextTrail(), again: () => walk.clear(), destroy: walk.destroy, walk };
    },
  };

  R['28.1d'] = KMPage.definition(109, '28.1');

  // --- 28.2a: the shape hunt with every kind at once; Check rings each kind in its own color ---
  // Place is a setting here, as the script names it under Place; Next round goes on to the next place.
  const PLACES = TKRooms.places.map(p => p.id);
  R['28.2a'] = {
    rounds: true,
    settings: [{ id: 'place', label: 'Place', choices: TKRooms.places.map(p => [p.id, p.name]), value: 'kitchen', store: false }],
    mount(stage, kit) {
      const hunt = KM.shapeHunt(stage, kit, { kind: 'all' });
      let i = 0;
      hunt.setAmount(0);
      return {
        setting(id, value) { if (id === 'place' && PLACES.indexOf(value) !== i) { i = PLACES.indexOf(value); hunt.setAmount(i); kit.roundNote(''); } },
        nextRound() { K.setSetting('place', PLACES[(i + 1) % PLACES.length]); },
        again() { hunt.again(); kit.roundNote(''); },
        destroy: hunt.destroy,
        get place() { return hunt.place; }, marks: type => hunt.marks(type),
      };
    },
  };

  R['28.2b'] = KM.chartPart({ end: 100, counts: ['one', 'ten'] });

  // --- 28.2c: count out 100 pompoms; Lines makes ten boxes; ten in each box; Count by 10s ---
  // KM.pompomCraft(stage, kit): a dish of 120 pompoms, her counting pile, and a sheet of construction paper.
  // A drag from the dish brings a pompom out (a tap sends one to the pile); a pompom let go on the paper is
  // glued where it lands. After Lines, a tap on a box glues the next pompom from the pile into it, and her
  // pencil draws on the paper (for Xs instead). craft.lines(), craft.countTens(), craft.boxCounts().
  KM.pompomCraft = function pompomCraft(stage, kit, { total = 120 } = {}) {
    const A = KMArtU9;
    const scene = KM.makeScene(stage, 'pompom-craft');
    const dish = KM.surface(scene, 'pc-dish', A.pomDish());
    dish.removeAttribute('aria-hidden');
    dish.setAttribute('role', 'button');
    dish.setAttribute('aria-label', 'a dish of pompoms');
    const pileMat = KM.surface(scene, 'mini-mat pc-pile');
    const paper = document.createElement('div');
    paper.className = 'pc-paper';
    scene.append(paper);
    const svg = KMTrace.el('svg', { viewBox: '0 0 1000 440', class: 'pc-svg', role: 'img', 'aria-label': 'a sheet of construction paper' }, paper);
    KMTrace.el('rect', { x: 0, y: 0, width: 1000, height: 440, class: 'pc-sheet' }, svg);
    const linesG = KMTrace.el('g', { class: 'pc-lines' }, svg);
    const ink = KMTrace.el('g', { class: 'pc-ink' }, svg);
    const count = KM.countButton(), tens = KM.countByButton('ten');
    const row = KM.buttonRow(scene, [count, tens]);
    let left = total, pile = [], glued = [], lined = false, size = 44, geo = null, seq = 0;
    const BOX = i => ({ x: (i % 5) * 200, y: Math.floor(i / 5) * 220, w: 200, h: 220 });
    function pom() {
      const el = KM.svgPiece(A.pompom(seq), 'a pompom', 'pc-pom');
      seq += 1;
      scene.insertBefore(el, row);
      return el;
    }
    // Paper and pile positions in scene pixels.
    const toPaper = p => (geo ? { fx: (p.x - geo.paper.x) / geo.paper.w, fy: (p.y - geo.paper.y) / geo.paper.h } : null);
    const onPaper = p => geo && p.x >= geo.paper.x && p.x <= geo.paper.x + geo.paper.w && p.y >= geo.paper.y && p.y <= geo.paper.y + geo.paper.h;
    const inPile = p => geo && p.x >= geo.pile.x - 10 && p.x <= geo.pile.x + geo.pile.w + 10 && p.y >= geo.pile.y - 10 && p.y <= geo.pile.y + geo.pile.h + 10;
    function position() {
      if (!geo) return;
      const z = geo.pile;
      pile.forEach(t => Object.assign(t.el.style, { width: size + 'px', height: size + 'px', zIndex: 2 + Math.round(t.fy * 8),
        left: z.x + Math.min(z.w - size, Math.max(0, t.fx * z.w - size / 2)) + 'px', top: z.y + Math.min(z.h - size, Math.max(0, t.fy * z.h - size / 2)) + 'px' }));
      const gs = geo.paper.w / 1000 * 34;
      glued.forEach(t => Object.assign(t.el.style, { width: gs + 'px', height: gs + 'px', left: geo.paper.x + t.fx * geo.paper.w - gs / 2 + 'px', top: geo.paper.y + t.fy * geo.paper.h - gs / 2 + 'px' }));
    }
    function glue(t, at) {
      t.el.classList.remove('movable', 'dragging');
      t.el.classList.add('glued');
      t.el.style.zIndex = '';
      glued.push({ el: t.el, fx: Math.max(0.02, Math.min(0.98, at.fx)), fy: Math.max(0.03, Math.min(0.97, at.fy)) });
      kit.sound.tap();
      kit.log({ event: 'glue', n: glued.length, box: boxOf(at) });
    }
    const boxOf = at => (lined ? Math.min(1, Math.floor(at.fy * 2)) * 5 + Math.min(4, Math.floor(at.fx * 5)) : null);
    function toPile(t, p) {
      t.fx = Math.max(0, Math.min(1, (p.x - geo.pile.x) / geo.pile.w));
      t.fy = Math.max(0, Math.min(1, (p.y - geo.pile.y) / geo.pile.h));
      if (!pile.includes(t)) pile.push(t);
    }
    function bindPile(t) {
      let start = null;
      KM.dragWith(t.el, scene, kit, {
        can: () => !t.el.classList.contains('glued'),
        start() { KM.clearReveal(scene); const sb = scene.getBoundingClientRect(), r = t.el.getBoundingClientRect(); start = { x: r.left - sb.left, y: r.top - sb.top }; t.el.classList.add('dragging'); t.el.style.zIndex = 60; },
        move({ dx, dy }) { t.el.style.left = start.x + dx + 'px'; t.el.style.top = start.y + dy + 'px'; },
        end(p, { moved, cancelled }) {
          t.el.classList.remove('dragging');
          if (moved && !cancelled && p && onPaper(p)) { pile.splice(pile.indexOf(t), 1); glue(t, toPaper(p)); }
          else if (moved && !cancelled && p && inPile(p)) toPile(t, p);
          position();
        },
      });
    }
    function fromDish(p = null) {
      if (!left) return null;
      left -= 1;
      const t = { el: pom(), fx: 0.5, fy: 0.5 };
      bindPile(t);
      if (p) toPile(t, p);
      else {
        const k = pile.length, spots = KM.c20.heap(k + 1, { x: 0, y: 0, w: geo.pile.w, h: geo.pile.h }, size, { spacing: 0.8 });
        const s = spots[k] || spots[spots.length - 1];
        toPile(t, { x: geo.pile.x + s.x + size / 2, y: geo.pile.y + s.y + size / 2 });
        t.el.classList.add('arriving');
      }
      dish.classList.toggle('empty', !left);
      return t;
    }
    // A drag out of the dish: a new pompom follows her finger.
    dish.addEventListener('pointerdown', event => {
      if (!left || scene.classList.contains('counting')) return;
      event.preventDefault();
      kit.sound.unlock();
      KM.clearReveal(scene);
      const sb = scene.getBoundingClientRect();
      const s0 = { x: event.clientX, y: event.clientY };
      let el = null, moved = false;
      try { dish.setPointerCapture(event.pointerId); } catch { /* synthetic pointers */ }
      const follow = e => {
        if (e.pointerId !== event.pointerId) return;
        if (!moved && Math.hypot(e.clientX - s0.x, e.clientY - s0.y) > 6) { moved = true; el = pom(); el.classList.add('dragging'); Object.assign(el.style, { width: size + 'px', height: size + 'px', zIndex: 60 }); }
        if (el) Object.assign(el.style, { left: e.clientX - sb.left - size / 2 + 'px', top: e.clientY - sb.top - size / 2 + 'px' });
      };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        dish.removeEventListener('pointermove', follow);
        dish.removeEventListener('pointerup', up);
        dish.removeEventListener('pointercancel', up);
        const p = { x: e.clientX - sb.left, y: e.clientY - sb.top };
        if (!moved) { fromDish(); kit.sound.tap(); position(); kit.log({ event: 'pom-out', pile: pile.length }); return; }
        el.remove();
        if (e.type === 'pointercancel') return;
        if (onPaper(p)) { left -= 1; const t = { el: pom() }; glue(t, toPaper(p)); }
        else if (inPile(p)) { fromDish(p); kit.sound.tap(); }
        dish.classList.toggle('empty', !left);
        position();
        kit.log({ event: 'pom-out', pile: pile.length });
      };
      dish.addEventListener('pointermove', follow);
      dish.addEventListener('pointerup', up);
      dish.addEventListener('pointercancel', up);
    });
    // Her pencil on the paper; a tap (a stroke that hardly moves) on a box glues the next pompom from the pile.
    let current = null, path = null;
    KMTrace.inkSurface(svg, kit, {
      start(p) { KM.clearReveal(scene); current = [p]; path = KMTrace.el('path', { d: KMTrace.inkPath(current), class: 'pencil' }, ink); return true; },
      move(points) { if (!current) return; current.push(...points); path.setAttribute('d', KMTrace.inkPath(current)); },
      end() {
        if (!current) return;
        const xs = current.map(q => q[0]), ys = current.map(q => q[1]);
        const tiny = Math.max(...xs) - Math.min(...xs) < 14 && Math.max(...ys) - Math.min(...ys) < 14;
        if (tiny) {
          path.remove();
          if (lined && pile.length) {
            const at = { fx: current[0][0] / 1000, fy: current[0][1] / 440 };
            const b = boxOf(at), inBox = glued.filter(g => boxOf(g) === b).length;
            const bx = BOX(b);
            const slot = { fx: (bx.x + 30 + (inBox % 5) * 35) / 1000, fy: (bx.y + 80 + Math.floor(inBox / 5) % 2 * 60) / 440 };
            const t = pile.pop();
            glue(t, slot);
            position();
          }
        } else kit.log({ event: 'paper-line' });
        current = null;
      },
      cancel() { path?.remove(); current = null; },
    });
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || H <= 0) return;
      const wide = W > H * 1.15;
      let dishBox, pileBox, paperBox;
      if (wide) {
        const lw = W * 0.38;
        dishBox = { x: 0, y: 0, w: lw, h: Math.min(H * 0.3, lw * 0.62) };
        pileBox = { x: 0, y: dishBox.h + 10, w: lw, h: H - dishBox.h - 10 };
        const pw = Math.min(W - lw - 20, (H) * 1000 / 440), ph = pw * 0.44;
        paperBox = { x: lw + 20 + (W - lw - 20 - pw) / 2, y: (H - ph) / 2, w: pw, h: ph };
      } else {
        const top = H * 0.46;
        dishBox = { x: 0, y: 0, w: W * 0.36, h: Math.min(top, W * 0.36 * 0.62) };
        pileBox = { x: W * 0.38, y: 0, w: W * 0.62, h: top };
        const pw = Math.min(W, (H - top - 12) * 1000 / 440), ph = pw * 0.44;
        paperBox = { x: (W - pw) / 2, y: top + 12 + (H - top - 12 - ph) / 2, w: pw, h: ph };
      }
      KM.fit(dish, dishBox);
      KM.fit(pileMat, pileBox);
      KM.fit(paper, paperBox);
      const phone = Math.min(innerWidth, innerHeight) < 500;
      geo = { pile: { x: pileBox.x + 10, y: pileBox.y + 10, w: pileBox.w - 20, h: pileBox.h - 20 }, paper: paperBox };
      size = Math.max(phone ? 24 : 44, Math.min(52, Math.sqrt(geo.pile.w * geo.pile.h / 130)));
      position();
    }
    async function drawLines() {
      if (lined) return;
      lined = true;
      linesG.replaceChildren();
      const segs = ['M0 220 L1000 220', 'M200 0 L200 440', 'M400 0 L400 440', 'M600 0 L600 440', 'M800 0 L800 440'];
      for (const d of segs) {
        const line = KMTrace.el('path', { d, class: 'pc-line' }, linesG);
        const len = line.getTotalLength();
        line.style.strokeDasharray = `${len} ${len + 10}`;
        line.style.strokeDashoffset = len;
        line.getBoundingClientRect();
        line.style.transition = `stroke-dashoffset ${len / (900 * kit.drawPace())}s linear`;
        line.style.strokeDashoffset = 0;
        await wait(len / (900 * kit.drawPace()) * 1000 + 60);
      }
      kit.log({ event: 'lines' });
    }
    let tensRun = 0;
    async function countTens() {
      if (!lined) return false;
      const id = ++tensRun;
      KM.clearReveal(scene);
      const layer = document.createElement('div');
      layer.className = 'reveal pc-tens';
      scene.append(layer);
      scene.classList.add('counting');
      for (let i = 0; i < 10; i += 1) {
        if (id !== tensRun) return false;
        const b = BOX(i), u = geo.paper.w / 1000;
        const glow = document.createElement('div');
        glow.className = 'pc-glow';
        KM.fit(glow, { x: geo.paper.x + b.x * u + 4, y: geo.paper.y + b.y * u + 4, w: b.w * u - 8, h: b.h * u - 8 });
        const badge = document.createElement('div');
        badge.className = 'bag-badge';
        const s = Math.max(34, Math.min(56, b.w * u * 0.38));
        badge.style.setProperty('--size', s + 'px');
        badge.textContent = (i + 1) * 10;
        Object.assign(badge.style, { left: geo.paper.x + (b.x + b.w / 2) * u - s / 2 + 'px', top: geo.paper.y + (b.y + b.h / 2) * u - s / 2 + 'px' });
        layer.querySelectorAll('.pc-glow.now').forEach(g => g.classList.remove('now'));
        glow.classList.add('now');
        layer.append(glow, badge);
        kit.sound.tap();
        kit.log({ event: 'box-ten', n: (i + 1) * 10 });
        await wait(kit.pace());
      }
      layer.querySelectorAll('.pc-glow.now').forEach(g => g.classList.remove('now'));
      scene.classList.remove('counting');
      kit.roundNote('Count by 10s: 100.');
      kit.log({ event: 'boxes-end' });
      return true;
    }
    count.addEventListener('click', () => {
      kit.sound.unlock();
      KM.clearReveal(scene);
      const items = pile.length ? [...pile].sort((p, q) => p.fy - q.fy || p.fx - q.fx).map(t => t.el) : glued.map(t => t.el);
      if (items.length) kit.countAlong(scene, items).then(done => { if (done) KM.c20.note(kit, items.length, 'pompoms'); });
    });
    tens.addEventListener('click', () => { kit.sound.unlock(); countTens(); });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      scene,
      lines: drawLines,
      countTens,
      get lined() { return lined; }, get left() { return left; },
      pileCount: () => pile.length, gluedCount: () => glued.length,
      boxCounts: () => range(0, 9).map(b => glued.filter(g => boxOf(g) === b).length),
      dishPoint: () => center(dish),
      pilePoint: (i = 0) => (pile[i] ? center(pile[i].el) : null),
      paperPoint(fx, fy) { const p = new DOMPoint(fx * 1000, fy * 440).matrixTransform(svg.getScreenCTM()); return { x: p.x, y: p.y }; },
      boxPoint(i) { const b = BOX(i); return this.paperPoint((b.x + b.w / 2) / 1000, (b.y + b.h / 2) / 440); },
      clear() {
        tensRun += 1;
        scene.classList.remove('counting');
        KM.clearReveal(scene);
        scene.querySelectorAll('.pc-tens').forEach(l => l.remove());
        pile.forEach(t => t.el.remove()); glued.forEach(t => t.el.remove());
        pile = []; glued = []; left = total; lined = false;
        linesG.replaceChildren(); ink.replaceChildren();
        dish.classList.remove('empty');
        kit.roundNote('');
      },
      destroy() { tensRun += 1; observer.disconnect(); scene.remove(); },
    };
  };
  R['28.2c'] = {
    actions: [{ id: 'lines', label: 'Lines' }],
    mount(stage, kit) {
      const craft = KM.pompomCraft(stage, kit);
      return { action(id) { if (id === 'lines') craft.lines(); }, again: () => craft.clear(), destroy: craft.destroy, craft };
    },
  };

  R['28.2d'] = KMPage.definition(110, '28.2');

  // --- 28.3a: hexagon, hexagon, square; Hide covers a block ---
  const H6 = 'hexagon', SQ = 'square';
  R['28.3a'] = {
    actions: [{ id: 'hide', label: 'Hide' }],
    mount(stage, kit) {
      const h = KM.patternStrip(stage, kit, { patterns: [{ name: 'AAB', rule: [H6, H6, SQ], start: [H6, H6, SQ, H6, H6, SQ], extend: 12 }], hide: true, kinds: [H6, SQ, 'triangle'] });
      h.setAmount(0);
      return { ...h, setAmount() {}, get kinds() { return h.kinds; }, get covered() { return h.covered; }, get laid() { return h.laid; }, get rings() { return h.rings; } };
    },
  };

  R['28.3b'] = KM.chartPart({ end: 100, ends: [50, 100], counts: ['one', 'ten', 'five'] });

  // --- 28.3c: her strip from 27.4b, with a second row taped on for 51 to 100 ---
  R['28.3c'] = {
    actions: [{ id: 'slide', label: 'Slide' }, { id: 'write', label: 'Write' }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'strip-scene strip-100');
      const strip = KM.tallyStrip(scene, kit, { rows: 2, editRow: 1 });
      const five = KM.countByButton('five');
      const row = KM.buttonRow(scene, [five]);
      const lay = () => { const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14; if (W && H > 0) strip.place({ x: 0, y: 0, w: W, h: H }); };
      five.addEventListener('click', async () => {
        kit.sound.unlock();
        const done = await strip.count({ to: strip.shown, onLit: (k, n) => kit.roundNote(String(n)) });
        if (done) kit.roundNote(`Count by 5s: ${strip.shown * 5}.`);
      });
      const observer = KM.watchSize(scene, lay);
      lay();
      return {
        action(id) { if (id === 'slide') strip.slide(); if (id === 'write') strip.write(); },
        again() { strip.stop(); strip.clearRow(); kit.roundNote(''); },
        destroy() { strip.stop(); observer.disconnect(); scene.remove(); },
        strip,
      };
    },
  };

  R['28.3d'] = KMPage.definition(111, '28.3');

  R['28.4a'] = R['7.3a'];

  R['28.4b'] = KM.hiddenNumbers({ rounds: [[35], [50], [3, 10, 11, 24, 34, 49, 50, 62, 75, 88, 93, 100]], kind: 'penny', counts: ['one', 'five', 'ten'], end: 100 });

  // --- 28.4c: she covers the numbers read aloud with pennies; a picture appears; Check rings and tints it ---
  const PICTURES = [
    [42, 43, 44, 45, 46, 47, 48, 53, 64, 75, 66, 57],
    [28, 17, 16, 15, 14, 23, 32, 42, 52, 62, 73, 84, 85, 86, 87, 78],
    [74, 75, 76, 77, 68, 63, 34, 37],
  ];
  R['28.4c'] = {
    rounds: true,
    mount(stage, kit) {
      const check = KM.checkButton();
      let round = 0, dish = null;
      const s = KM.chartScene(stage, kit, {
        className: 'penny-picture', counts: [], end: 100, extraButtons: [check],
        chart: { tap: false, hold: false, onTap: (n, kind) => tapped(n, kind) },
        layout: ({ w, h }, chart) => {
          const wide = w > h * 1.15;
          const dishBox = wide ? { x: 0, y: h * 0.3, w: w * 0.22, h: Math.min(h * 0.4, w * 0.22) } : { x: w * 0.3, y: 0, w: w * 0.4, h: Math.min(h * 0.16, w * 0.24) };
          if (dish) KM.fit(dish, dishBox);
          chart.place(wide ? { x: w * 0.25, y: 0, w: w * 0.75, h } : { x: 0, y: dishBox.h + 8, w, h: h - dishBox.h - 8 });
        },
      });
      const chart = s.chart;
      dish = KM.surface(s.scene, 'pp-dish', `<svg viewBox="0 0 200 120" aria-hidden="true"><ellipse cx="100" cy="108" rx="88" ry="10" fill="#3b2a1c" fill-opacity="0.16"/>
        <path d="M10 50 Q16 106 100 106 Q184 106 190 50 Z" fill="#d9c49a" stroke="#a8946a" stroke-width="3"/>
        ${[[60, 50], [84, 44], [110, 46], [136, 50], [72, 36], [98, 32], [124, 36]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="8" fill="#c07a48" stroke="#8a5530" stroke-width="2"/>`).join('')}
        <path d="M10 50 Q100 70 190 50" fill="none" stroke="#efe0bc" stroke-width="4"/></svg>`);
      dish.removeAttribute('aria-hidden');
      dish.setAttribute('role', 'button');
      dish.setAttribute('aria-label', 'a dish of pennies');
      s.layout();
      const DISH = 20;
      const used = () => chart.covers().length;
      function note() {
        const list = PICTURES[round];
        const placed = used();
        const next = list.find(n => !chart.covers().includes(n));
        kit.roundNote(`Read: ${list.join(', ')}.${next && placed < list.length ? ` Next: ${next}.` : ''}`);
      }
      function tapped(n, kind) {
        KM.clearReveal(s.scene);
        chart.clearRings();
        chart.clearTint();
        if (kind === 'lift') { chart.uncover(n); kit.log({ event: 'penny-off', n }); }
        else if (used() < DISH) { chart.cover(n, { drop: true }); kit.sound.tap(); kit.log({ event: 'penny-on', n }); }
        note();
      }
      // A drag from the dish: a penny follows her finger and lands on the square she lets go over.
      dish.addEventListener('pointerdown', event => {
        if (used() >= DISH) return;
        event.preventDefault();
        kit.sound.unlock();
        const sb = s.scene.getBoundingClientRect(), sz = chart.cellPx() * 0.82;
        const el = KM.svgPiece(TKSmall.penny(), 'a penny', 'pp-penny dragging');
        Object.assign(el.style, { width: sz + 'px', height: sz + 'px', zIndex: 60, left: event.clientX - sb.left - sz / 2 + 'px', top: event.clientY - sb.top - sz / 2 + 'px' });
        s.scene.append(el);
        try { dish.setPointerCapture(event.pointerId); } catch { /* synthetic pointers */ }
        const follow = e => { if (e.pointerId === event.pointerId) Object.assign(el.style, { left: e.clientX - sb.left - sz / 2 + 'px', top: e.clientY - sb.top - sz / 2 + 'px' }); };
        const up = e => {
          if (e.pointerId !== event.pointerId) return;
          dish.removeEventListener('pointermove', follow);
          dish.removeEventListener('pointerup', up);
          dish.removeEventListener('pointercancel', up);
          el.remove();
          const n = e.type === 'pointercancel' ? null : chart.cellAt(e.clientX, e.clientY);
          if (n && !chart.covers().includes(n)) tapped(n, 'drop');
        };
        dish.addEventListener('pointermove', follow);
        dish.addEventListener('pointerup', up);
        dish.addEventListener('pointercancel', up);
      });
      check.addEventListener('click', () => {
        kit.sound.unlock();
        chart.ring(PICTURES[round]);
        chart.tint(PICTURES[round]);
        kit.log({ event: 'picture-check', round, covered: chart.covers() });
      });
      function start() { chart.reset(); KM.clearReveal(s.scene); note(); }
      start();
      return {
        nextRound() { round = (round + 1) % PICTURES.length; start(); kit.log({ event: 'picture-round', round }); },
        again: start,
        destroy: s.destroy,
        chart, get round() { return round; }, dishPoint: () => center(dish), picture: () => PICTURES[round].slice(),
      };
    },
  };

  R['28.4d'] = KMPage.definition(112, '28.4');
})();
