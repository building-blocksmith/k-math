/* Drawn scenes: a part's whole play area as one SVG that scales to fit, so things drawn to one unit of
   length keep their sizes against each other on every screen (Units 7 and 10, and later units).

   KM.drawn(stage, kit, { className, buttons }) makes the scene and returns d:
     d.scene, d.svg, d.row          the scene, its SVG, and the row of her buttons (if any)
     d.size(W, H)                   the SVG's own width and height (its viewBox)
     d.onLayout(fn)                 fn(w, h) runs before each fit, with the room in CSS pixels, so a part can
                                    choose a wide or a tall arrangement and call d.size()
     d.fit()                        lays the SVG out again
     d.g(className, parent), d.el(name, attrs, parent)   make SVG nodes
     d.local(event)                 a pointer's place in the SVG's units
     d.drag(node, { can, start, move, drop, tap })       drag or tap any SVG node; points in SVG units
     d.bottom(el)                   keeps an element (a tray of cards) between the SVG and her buttons
     d.destroy()

   KM.writeCards(d, kit, { cards }) adds index cards she writes on (3.4a's writing lines), with Faint number,
   Number cards (a tray of cards 0 to `cards`) and the adult's Write:
     w.make(id, { word, icon, answer }) → an SVG group 140 by 120, placed by the part (translate and scale)
     w.write(id, n), w.faint(on), w.tray(on), w.focus(id), w.clear(id), w.lines(id), w.load(id, lines),
     w.answer(id, n), w.writable(id, on)
   KM.stickyNotes(d, kit, parent) puts yellow notes over things; she taps one to peel it off.
   KM.drawnGlow is the soft light for counted things (class lit). */
(() => {
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);
  let glowId = 0;

  // Pointer helpers for any SVG in a scene: a pointer's place in the SVG's units, and dragging or tapping a node.
  KM.dragKit = function dragKit(svg, scene, kit) {
    function local(event) {
      const m = svg.getScreenCTM();
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(m.inverse());
      return { x: p.x, y: p.y };
    }
    function drag(node, { can, start, move, drop, tap }) {
      node.classList.add('movable-node');
      node.addEventListener('pointerdown', event => {
        if ((can && !can(event)) || scene.classList.contains('counting')) return;
        if (scene.kmPointer && scene.kmPointer !== event.pointerId) return;
        event.preventDefault();
        event.stopPropagation();
        kit.sound.unlock();
        KM.clearReveal(scene);
        scene.kmPointer = event.pointerId;
        // Moves and the lift are heard on the window, so the node can be moved to the top while it is dragged.
        const p0 = local(event);
        const s0 = { x: event.clientX, y: event.clientY };
        let moved = false;
        let started = false;
        const follow = e => {
          if (e.pointerId !== event.pointerId) return;
          if (!moved && Math.hypot(e.clientX - s0.x, e.clientY - s0.y) > 6) moved = true;
          if (moved) {
            if (!started) { started = true; start?.(p0, event); node.classList.add('dragging'); }
            move?.(local(e), p0);
          }
        };
        const up = e => {
          if (e.pointerId !== event.pointerId) return;
          window.removeEventListener('pointermove', follow);
          window.removeEventListener('pointerup', up);
          window.removeEventListener('pointercancel', up);
          node.classList.remove('dragging');
          scene.kmPointer = null;
          if (moved) drop?.(local(e), p0, e.type === 'pointercancel');
          else tap?.(p0);
        };
        window.addEventListener('pointermove', follow);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
      });
    }
    return { local, drag };
  };

  KM.drawn = function drawn(stage, kit, { className = '', buttons = [] } = {}) {
    const scene = KM.makeScene(stage, `drawn ${className}`.trim());
    // Check's rings lie over the drawing. A touch listener on the whole scene keeps a touch that lands under them cancelable, as the drawing's own listener expects.
    scene.addEventListener('touchstart', () => {}, { passive: false });
    const svg = el('svg', { class: 'drawn-svg', role: 'img', 'aria-label': className.replace(/-/g, ' ') });
    scene.append(svg);
    const id = `dg${++glowId}`;
    svg.innerHTML = `<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#f7d58f" flood-opacity="0.95"/>
      <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#f7d58f" flood-opacity="0.9"/></filter></defs>`;
    svg.style.setProperty('--glow', `url(#${id})`);
    const bottoms = [];
    const row = buttons.length ? KM.buttonRow(scene, buttons) : null;
    let W = 100, H = 100;
    let layoutFn = null;
    let box = { x: 0, y: 0, w: 100, h: 100 };

    function fit() {
      const w = scene.clientWidth;
      if (!w) return;
      const rowH = row && !row.hidden ? row.offsetHeight + 12 : 0;
      const extra = bottoms.filter(b => !b.hidden).reduce((sum, b) => sum + b.offsetHeight + 8, 0);
      const h = scene.clientHeight - rowH - extra;
      layoutFn?.(w, h);
      const s = Math.min(w / W, h / H);
      box = { x: (w - W * s) / 2, y: Math.max(0, (h - H * s) / 2), w: W * s, h: H * s };
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      KM.fit(svg, box);
      let y = box.y + box.h + 8;
      bottoms.filter(b => !b.hidden).forEach(b => { b.style.top = y + 'px'; y += b.offsetHeight + 8; });
      d.scale = s;
      d.afterFit?.();
    }
    const { local, drag } = KM.dragKit(svg, scene, kit);
    const observer = KM.watchSize(scene, fit);
    const d = {
      scene, svg, row, kit, scale: 1,
      get W() { return W; }, get H() { return H; },
      get box() { return box; },
      size(w, h) { W = w; H = h; },
      onLayout(fn) { layoutFn = fn; },
      fit, local, drag,
      g(className, parent = svg) { return el('g', className ? { class: className } : {}, parent); },
      el,
      bottom(node) {
        node.classList.add('drawn-bottom');
        scene.insertBefore(node, row || null);
        bottoms.push(node);
        return node;
      },
      // A node's box in the scene's CSS pixels, for Check's rings.
      sceneBox(node) {
        const s = scene.getBoundingClientRect(), b = node.getBoundingClientRect();
        return { x: b.left - s.left, y: b.top - s.top, w: b.width, h: b.height };
      },
      // A box in SVG units, in the scene's CSS pixels.
      toScene(b) {
        return { x: box.x + b.x * d.scale, y: box.y + b.y * d.scale, w: b.w * d.scale, h: b.h * d.scale };
      },
      destroy() { observer.disconnect(); scene.remove(); },
    };
    return d;
  };

  // --- Index cards she writes on ---
  KM.writeCards = function writeCards(d, kit, { cards: most = 20 } = {}) {
    const cards = {};
    let focusId = null;
    let faintOn = false;
    const BOX = { x: 14, y: 4, w: 112, h: 92 };
    const toLocal = (card, [x, y]) => {
      const m = card.g.getScreenCTM().inverse().multiply(d.svg.getScreenCTM());
      const p = new DOMPoint(x, y).matrixTransform(m);
      return [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10];
    };
    function make(id, { word = '', icon = '', answer = null, writable = true } = {}) {
      const g = el('g', { class: 'wcard', 'data-card': id, 'aria-label': `${word} card` });
      g.innerHTML = `<rect class="wcard-face" x="0" y="0" width="140" height="120" rx="6"/>
        <g class="wcard-lines"></g><g class="wcard-faint"></g><g class="wcard-written written"></g><g class="wcard-placed"></g>
        <g class="wcard-ink"></g>
        <g class="wcard-word">${icon}<text x="${icon ? 82 : 70}" y="112" text-anchor="middle">${word}</text></g>`;
      KMTrace.writingLines(g.querySelector('.wcard-lines'), BOX);
      const card = { id, g, lines: [], answer, writable, card: null };
      cards[id] = card;
      return g;
    }
    let current = null;
    KMTrace.inkSurface(d.svg, kit, {
      start(point) {
        const hit = Object.values(cards).find(card => {
          if (!card.writable || !card.g.isConnected || card.g.closest('[hidden]')) return false;
          const [x, y] = toLocal(card, point);
          return x >= -4 && x <= 144 && y >= -4 && y <= 124;
        });
        if (!hit) return false;
        KM.clearReveal(d.scene);
        current = { card: hit, points: [toLocal(hit, point)] };
        current.path = el('path', { class: 'pencil' }, hit.g.querySelector('.wcard-ink'));
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
        focus(hit.id);
        return true;
      },
      move(points) {
        current.points.push(...points.map(p => toLocal(current.card, p)));
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
      },
      end() {
        if (current.points.length === 1) current.points.push([current.points[0][0] + 0.1, current.points[0][1] + 0.1]);
        current.path.setAttribute('d', KMTrace.inkPath(current.points));
        current.card.lines.push({ points: current.points, path: current.path });
        kit.log({ event: 'card-line', card: current.card.id, lines: current.card.lines.length });
        w.onChange?.(current.card.id);
        current = null;
      },
      cancel() { current?.path.remove(); current = null; },
    });
    function focus(id) {
      focusId = id;
      Object.values(cards).forEach(card => card.g.classList.toggle('focus', card.id === id && card.writable));
      showFaint();
    }
    function showFaint() {
      Object.values(cards).forEach(card => card.g.querySelector('.wcard-faint').replaceChildren());
      const card = cards[focusId];
      if (faintOn && card && card.answer !== null) KMTrace.faintGlyph(card.g.querySelector('.wcard-faint'), card.answer, BOX);
    }
    // The number cards, a tray she drags from.
    const tray = document.createElement('div');
    tray.className = 'card-tray drawn-tray';
    tray.hidden = true;
    d.bottom(tray);
    function buildTray() {
      for (let n = 0; n <= most; n += 1) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'tray-card';
        card.dataset.n = n;
        card.setAttribute('aria-label', `card ${n}`);
        card.innerHTML = `<b>${n}</b>`;
        card.addEventListener('pointerdown', event => dragCard(event, n));
        tray.append(card);
      }
    }
    function dragCard(event, n) {
      event.preventDefault();
      const ghost = document.createElement('div');
      ghost.className = 'tray-card ghost';
      ghost.innerHTML = `<b>${n}</b>`;
      d.scene.append(ghost);
      const sb = d.scene.getBoundingClientRect();
      const size = event.currentTarget.getBoundingClientRect();
      Object.assign(ghost.style, { width: size.width + 'px', height: size.height + 'px' });
      const follow = e => {
        ghost.style.left = (e.clientX - sb.left - size.width / 2) + 'px';
        ghost.style.top = (e.clientY - sb.top - size.height / 2) + 'px';
      };
      follow(event);
      const target = event.currentTarget;
      try { target.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      const move = e => { if (e.pointerId === event.pointerId) follow(e); };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        target.removeEventListener('pointermove', move);
        target.removeEventListener('pointerup', up);
        target.removeEventListener('pointercancel', up);
        ghost.remove();
        const p = d.local(e);
        const hit = Object.values(cards).find(card => {
          if (!card.writable || !card.g.isConnected) return false;
          const [x, y] = toLocal(card, [p.x, p.y]);
          return x >= -20 && x <= 160 && y >= -20 && y <= 140;
        });
        if (hit) place(hit.id, n);
      };
      target.addEventListener('pointermove', move);
      target.addEventListener('pointerup', up);
      target.addEventListener('pointercancel', up);
    }
    function place(id, n) {
      const card = cards[id];
      card.card = n;
      const g = card.g.querySelector('.wcard-placed');
      g.innerHTML = `<rect x="44" y="6" width="52" height="68" rx="6" class="card-face"/>
        <text x="70" y="58" class="card-numeral" font-size="44">${n}</text>`;
      kit.sound.tap();
      kit.log({ event: 'card-placed', card: id, n });
      focus(id);
      w.onChange?.(id);
    }
    const w = {
      cards,
      make,
      focus,
      get focused() { return focusId; },
      answer(id, n) { cards[id].answer = n; showFaint(); },
      writable(id, on) { cards[id].writable = on; },
      async write(id, n) {
        const card = cards[id];
        if (!card) return;
        await KMTrace.writeInto(card.g.querySelector('.wcard-written'), n, BOX, kit);
        card.written = n;
        w.onChange?.(id);
      },
      faint(on) { faintOn = on; showFaint(); },
      tray(on) {
        tray.hidden = !on;
        if (on && !tray.children.length) buildTray();
        d.fit();
      },
      clear(id) {
        const card = cards[id];
        card.lines.splice(0).forEach(line => line.path.remove());
        card.g.querySelector('.wcard-placed').replaceChildren();
        card.g.querySelector('.wcard-written').replaceChildren();
        card.card = null;
        card.written = null;
      },
      erase(id = focusId) {
        const card = cards[id];
        const last = card?.lines.pop();
        if (last) last.path.remove();
        else if (card) { card.g.querySelector('.wcard-placed').replaceChildren(); card.card = null; }
        w.onChange?.(id);
      },
      // Her lines on a card, to keep for a later part, and drawing them back.
      lines(id) { return cards[id].lines.map(line => line.points.map(p => [Math.round(p[0]), Math.round(p[1])])); },
      load(id, lines) {
        const card = cards[id];
        lines.forEach(points => {
          const path = el('path', { class: 'pencil', d: KMTrace.inkPath(points) }, card.g.querySelector('.wcard-ink'));
          card.lines.push({ points, path });
        });
      },
      // A card filled in with the right number, for a part whose earlier part was skipped.
      fill(id, n) {
        const card = cards[id];
        const g = card.g.querySelector('.wcard-written');
        g.replaceChildren();
        const { glyph } = KMTrace.geometry(n);
        const s = BOX.h / 152;
        const inner = el('g', { transform: `translate(${BOX.x + BOX.w / 2 - glyph.w * s / 2} ${BOX.y + 26 * s}) scale(${s})` }, g);
        glyph.strokes.forEach(stroke => el('path', { d: KMTrace.strokeD(stroke) }, inner));
        card.written = n;
      },
      has(id) { const c = cards[id]; return !!(c.lines.length || c.card !== null || c.written !== null && c.written !== undefined); },
    };
    return w;
  };

  // --- Sticky notes over things (a date, a number on a clock) ---
  KM.stickyNotes = function stickyNotes(d, kit, parent) {
    const notes = [];
    return {
      notes,
      // box in SVG units; returns the note's group.
      add(box, label, { turn = 0 } = {}) {
        const g = el('g', { class: 'sticky', 'aria-label': `sticky note over ${label}`, role: 'button', 'data-under': label }, parent);
        const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
        g.innerHTML = `<g class="sticky-body" transform="rotate(${turn} ${cx} ${cy})">
          <rect x="${box.x + 3}" y="${box.y + 5}" width="${box.w}" height="${box.h}" rx="2" fill="#5a432d" opacity="0.16"/>
          <rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="2" fill="#f4dc7a"/>
          <rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h * 0.18}" fill="#ead06a"/>
          <path d="M${box.x + box.w * 0.72} ${box.y + box.h} L${box.x + box.w} ${box.y + box.h * 0.74} L${box.x + box.w} ${box.y + box.h} Z" fill="#e2c45a"/></g>`;
        const note = { g, label, box, peeled: false };
        g.addEventListener('pointerdown', event => {
          event.stopPropagation();
          event.preventDefault();
          if (note.peeled) return;
          kit.sound.unlock();
          note.peeled = true;
          g.classList.add('peeled');
          kit.sound.tap();
          kit.log({ event: 'peel', under: label });
        });
        notes.push(note);
        return g;
      },
      clear() { notes.splice(0).forEach(note => note.g.remove()); },
    };
  };
})();
