/* Comparing and ordering by size, first used in Unit 4 (11.1b, 11.1c, 11.2b, 11.2c) and meant for Unit 7's
   measuring too. Everything is drawn in a KM.drawn scene, so sizes keep true proportions on every screen.

   KM.standUp(stage, kit, { things, start, className }) heights. A wall with a baseline above a table or mat.
     things: [{ id, label, h, w, draw() }] where draw() is upright markup standing on (0, 0) and h, w its height
     and width in SVG units. start 'flat' lays them on the table (books on their sides); 'mat' sets them
     upright on the mat (animals, people). She drags one up to stand it on the baseline; standing things slide
     left and right, keep apart, and can go back down.
     Check: with two or more standing, a faint level line from the tallest top across the others, and the gap
     over each shorter one glows; with all of them standing, each is ringed with its place from shortest (1) to
     tallest, and a faint stepped line runs over their tops.
     s.add(things) brings more onto the mat (Bring more); s.reset(); s.standing() ids left to right.
   KM.lineUp(stage, kit, { things, taped, edge, cards, fingers }) lengths. Things lying at slants on a table.
     things: [{ id, label, len, thick, draw(len) }] drawn lying from (0, 0) to the right.
     Untaped things turn level as she drags them, and a left end dropped near the edge line snaps to it.
     Check slides the ones she has moved (or all, once all are moved) to the edge line, one above another,
     shortest at the top when all are there, and lights how far the longer one reaches past the shorter.
     taped: they can't move; Check peels the tape and floats them into a stack at the left, shortest at the top.
     cards: number cards she drags beside the straws; they travel with their straws on Check.
     fingers: the Fingers span, a thumb and forefinger that open to a length and keep it while carried; dropped
     with its thumb at a straw's end, it turns to lie along that straw.
     l.set(things), l.toggleFingers(), l.order() ids top to bottom after Check. */
(() => {
  const n = v => +(+v).toFixed(1);
  const el = (name, attrs = {}, parent) => KMTrace.el(name, attrs, parent);

  // --- Heights ---
  KM.standUp = function standUp(stage, kit, { things: initial, start = 'mat', className = 'stand-up', wall = 'wall' } = {}) {
    const check = KM.checkButton();
    const d = KM.drawn(stage, kit, { className, buttons: [check] });
    let W = 1000, H = 720;
    const room = d.g('room');
    const marks = d.g('check-marks');
    const layer = d.g('things');
    let items = [];
    let baseY = 0;
    d.onLayout((w, h) => {
      const wide = w / h > 1.05;
      W = wide ? 1000 : 760;
      H = wide ? 720 : 960;
      d.size(W, H);
      baseY = H * (wide ? 0.56 : 0.5);
      drawRoom();
      items.forEach(put);
    });
    function drawRoom() {
      const wallFill = wall === 'wall' ? '#efe6d6' : '#e9efe4';
      room.innerHTML = `<rect x="0" y="0" width="${W}" height="${n(baseY)}" fill="${wallFill}"/>
        <rect x="0" y="${n(baseY)}" width="${W}" height="${n(H - baseY)}" fill="${wall === 'wall' ? '#c99f6e' : '#d9cdb6'}"/>
        ${wall === 'wall' ? `<rect x="0" y="${n(baseY)}" width="${W}" height="14" fill="#b58a5a"/>` : `<rect x="0" y="${n(baseY - 3)}" width="${W}" height="8" fill="#b9a988"/>`}
        <path d="M0 ${n(baseY)} H${W}" stroke="#8a6a48" stroke-width="3"/>
        ${wall === 'wall' ? Array.from({ length: 6 }, (_, i) => `<path d="M0 ${n(baseY + 40 + i * (H - baseY) / 6)} H${W}" stroke="#b58a5a" stroke-opacity="0.35" stroke-width="2"/>`).join('') : ''}`;
    }
    const thingH = it => it.h;
    function put(it) {
      it.outer.setAttribute('transform', '');
      if (it.standing) it.lay.setAttribute('transform', `translate(${n(it.x)} ${n(baseY)})`);
      else if (start === 'flat') {
        // Lying on its side on the table, spine toward her: packed in rows, or where she put it back down.
        const f = it.spot.custom ? { x: it.spot.x * W, y: baseY + 30 + it.spot.y * (H - baseY - 60) } : flatSpot(it);
        it.lay.setAttribute('transform', `translate(${n(f.x)} ${n(f.y)}) rotate(${n(it.spot.a)}) translate(${n(-it.h / 2)} ${n(it.w / 2)}) rotate(90)`);
      } else {
        const sx = it.spot.x * W, sy = baseY + 40 + it.spot.y * (H - baseY - 50);
        it.lay.setAttribute('transform', `translate(${n(sx)} ${n(sy)})`);
      }
    }
    // Lying things packed in rows across the table, in the order they were dealt.
    function flatSpot(it) {
      const lying = items.filter(o => !o.standing && !o.spot.custom);
      const rows = [[]];
      let x = 0;
      lying.forEach(o => {
        if (x + o.h + 30 > W * 0.92 && rows[rows.length - 1].length) { rows.push([]); x = 0; }
        rows[rows.length - 1].push(o);
        x += o.h + 30;
      });
      const r = rows.findIndex(row => row.includes(it));
      const row = rows[r];
      const total = row.reduce((sum, o) => sum + o.h + 30, -30);
      let cx = (W - total) / 2;
      for (const o of row) { if (o === it) break; cx += o.h + 30; }
      const rowH = (H - baseY - 40) / Math.max(rows.length, 2);
      return { x: cx + it.h / 2, y: baseY + 30 + rowH * (r + 0.5) };
    }
    function make(spec, spot) {
      const outer = el('g', { class: 'size-thing', 'data-id': spec.id, 'aria-label': spec.label }, layer);
      const lay = el('g', {}, outer);
      lay.innerHTML = spec.draw();
      const it = { ...spec, outer, lay, standing: false, x: 0, spot };
      d.drag(outer, {
        start() { layer.append(outer); marks.replaceChildren(); },
        move(p, p0) { outer.setAttribute('transform', `translate(${n(p.x - p0.x)} ${n(p.y - p0.y)})`); },
        drop(p) {
          if (p.y < baseY + 24) {
            it.standing = true;
            // Where she let go decides the order; pack() then keeps it on the wall.
            it.x = p.x;
            pack(it);
            kit.sound.tap();
            kit.log({ event: 'stood', id: it.id, standing: standing() });
          } else {
            it.standing = false;
            it.spot = { custom: true, x: Math.max(0.06, Math.min(0.94, p.x / W)), y: Math.max(0, Math.min(1, (p.y - baseY - (start === 'flat' ? 30 : 40)) / (H - baseY - (start === 'flat' ? 60 : 50)))), a: 0 };
            kit.sound.tap();
            kit.log({ event: 'laid', id: it.id, standing: standing() });
          }
          items.forEach(put);
        },
      });
      return it;
    }
    // Standing things keep apart: left to right, each at least a small gap from the last.
    function pack(moved) {
      const row = items.filter(it => it.standing).sort((a, b) => a.x - b.x || (a === moved ? -1 : 1));
      const gap = 12;
      for (let i = 1; i < row.length; i += 1) {
        const need = row[i - 1].x + row[i - 1].w / 2 + gap + row[i].w / 2;
        if (row[i].x < need) row[i].x = need;
      }
      if (row.length && row[0].x - row[0].w / 2 < 6) {
        row[0].x = row[0].w / 2 + 6;
        for (let i = 1; i < row.length; i += 1) row[i].x = Math.max(row[i].x, row[i - 1].x + row[i - 1].w / 2 + gap + row[i].w / 2);
      }
      const over = row.length ? row[row.length - 1].x + row[row.length - 1].w / 2 + 6 - W : 0;
      if (over > 0) row.forEach(it => { it.x -= over; });
      for (let i = row.length - 2; i >= 0; i -= 1) {
        const most = row[i + 1].x - row[i + 1].w / 2 - gap - row[i].w / 2;
        if (row[i].x > most) row[i].x = most;
      }
      // Too many to fit side by side: they stand evenly across the wall, a little overlapped.
      if (row.length && row[0].x - row[0].w / 2 < 6) {
        const total = row.reduce((sum, it) => sum + it.w, 0);
        const step = row.length > 1 ? (W - 12 - total) / (row.length - 1) : 0;
        let left = 6;
        row.forEach(it => { it.x = left + it.w / 2; left += it.w + step; });
      }
    }
    const standing = () => items.filter(it => it.standing).sort((a, b) => a.x - b.x).map(it => it.id);

    function set(specs) {
      layer.replaceChildren();
      marks.replaceChildren();
      KM.clearReveal(d.scene);
      const rand = KM.seeded(specs.length * 13 + 5);
      const spots = KM.scatter(specs.length, 1, 1, 0.2, rand, start === 'flat' ? 0.34 : 0.3);
      items = specs.map((spec, i) => make(spec, { x: 0.12 + spots[i].fx * 0.76, y: spots[i].fy, a: Math.round((rand() - 0.5) * 16) }));
      items.forEach(put);
      kit.log({ event: 'things', ids: items.map(it => it.id) });
    }
    function add(specs) {
      const taken = items.length;
      specs.forEach((spec, i) => {
        const it = make(spec, { x: specs.length > 1 ? 0.3 + i * 0.4 / (specs.length - 1) : 0.5, y: 0.75, a: 0 });
        items.push(it);
        put(it);
      });
      kit.sound.tap();
      kit.log({ event: 'brought', ids: specs.map(s => s.id) });
    }

    check.addEventListener('click', () => {
      kit.sound.unlock();
      marks.replaceChildren();
      KM.clearReveal(d.scene);
      const row = items.filter(it => it.standing).sort((a, b) => a.x - b.x);
      kit.sound.tap();
      if (row.length < 2) { kit.log({ event: 'size-check', standing: row.map(it => it.id), inOrder: null }); return; }
      const tallest = Math.max(...row.map(thingH));
      const left = row[0].x - row[0].w / 2 - 14, right = row[row.length - 1].x + row[row.length - 1].w / 2 + 14;
      const topY = baseY - tallest;
      row.filter(it => thingH(it) < tallest - 0.5).forEach(it => {
        el('rect', { class: 'gap-glow', x: n(it.x - it.w / 2), y: n(topY), width: n(it.w), height: n(tallest - thingH(it)), rx: 6 }, marks);
      });
      el('path', { class: 'level-line', d: `M${n(left)} ${n(topY)} H${n(right)}` }, marks);
      const inOrder = row.every((it, i) => !i || thingH(it) >= thingH(row[i - 1]));
      if (row.length === items.length && items.length >= 3) {
        // Each one's place from shortest to tallest, and a stepped line over the tops.
        const ranks = row.map(it => 1 + items.filter(o => thingH(o) < thingH(it)).length);
        const steps = row.map(it => `${n(it.x - it.w / 2)} ${n(baseY - thingH(it))} L${n(it.x + it.w / 2)} ${n(baseY - thingH(it))}`).join(' L');
        el('path', { class: 'step-line', d: `M${steps}` }, marks);
        KM.reveal(d.scene, row.map((it, i) => ({ box: d.toScene({ x: it.x - it.w / 2, y: baseY - thingH(it), w: it.w, h: thingH(it) }), n: ranks[i], tone: ranks[i] === i + 1 ? 0 : 1 })), kit);
      }
      kit.log({ event: 'size-check', standing: row.map(it => it.id), inOrder, tallest: row.find(it => thingH(it) === tallest).id });
    });

    d.fit();
    set(initial);
    return {
      d, set, add, standing,
      reset() { set(items.map(({ id, label, h, w, draw }) => ({ id, label, h, w, draw })).slice(0, initial.length)); },
      // For the browser test: where a thing is on the page, and where to drop it to stand at a fraction of the wall.
      point(id) { const it = items.find(o => o.id === id); const b = it.outer.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      wallPoint(fx) { const m = d.svg.getScreenCTM(); const p = new DOMPoint(fx * W, baseY - 60).matrixTransform(m); return { x: p.x, y: p.y }; },
      matPoint(fx, fy) { const m = d.svg.getScreenCTM(); const p = new DOMPoint(fx * W, baseY + (H - baseY) * fy).matrixTransform(m); return { x: p.x, y: p.y }; },
      get items() { return items; },
      destroy() { d.destroy(); },
    };
  };

  // --- Lengths ---
  KM.lineUp = function lineUp(stage, kit, { things: initial, taped = false, edge = true, cards: withCards = false, fingers = false, className = 'line-up' } = {}) {
    const check = KM.checkButton();
    const d = KM.drawn(stage, kit, { className, buttons: [check] });
    let W = 1000, H = 720;
    const table = d.g('table');
    const marks = d.g('check-marks');
    const layer = d.g('things');
    const cardLayer = d.g('cards');
    const spanLayer = d.g('span-layer');
    let items = [];
    let cards = [];
    let wide = true;
    const EDGE = 70;
    d.onLayout((w, h) => {
      wide = w / h > 1.05;
      W = wide ? 1000 : 760;
      H = wide ? 720 : 980;
      d.size(W, H);
      table.innerHTML = `<rect x="0" y="0" width="${W}" height="${H}" fill="#d8b98c"/>
        ${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${n(40 + i * H / 9)} Q${W / 2} ${n(46 + i * H / 9)} ${W} ${n(38 + i * H / 9)}" stroke="#c4a171" stroke-opacity="0.5" stroke-width="2" fill="none"/>`).join('')}
        ${edge ? `<path class="edge-line" d="M${EDGE} 20 V${H - (withCards ? 150 : 20)}"/>` : ''}`;
      items.forEach(put);
      layCards();
    });
    function put(it) {
      it.outer.setAttribute('transform', '');
      it.lay.setAttribute('transform', `translate(${n(it.x)} ${n(it.y)}) rotate(${n(it.a)})`);
      it.tapes?.forEach((t, k) => {
        const f = k ? it.len - 14 : 14;
        t.setAttribute('transform', `translate(${n(it.x + Math.cos(it.a * Math.PI / 180) * f)} ${n(it.y + Math.sin(it.a * Math.PI / 180) * f)}) rotate(${n(it.a + 90)})`);
      });
    }
    // Lying things packed in rows across the table, in the order they were dealt.
    function flatSpot(it) {
      const lying = items.filter(o => !o.standing && !o.spot.custom);
      const rows = [[]];
      let x = 0;
      lying.forEach(o => {
        if (x + o.h + 30 > W * 0.92 && rows[rows.length - 1].length) { rows.push([]); x = 0; }
        rows[rows.length - 1].push(o);
        x += o.h + 30;
      });
      const r = rows.findIndex(row => row.includes(it));
      const row = rows[r];
      const total = row.reduce((sum, o) => sum + o.h + 30, -30);
      let cx = (W - total) / 2;
      for (const o of row) { if (o === it) break; cx += o.h + 30; }
      const rowH = (H - baseY - 40) / Math.max(rows.length, 2);
      return { x: cx + it.h / 2, y: baseY + 30 + rowH * (r + 0.5) };
    }
    function make(spec, spot) {
      const outer = el('g', { class: `len-thing${taped ? ' taped' : ''}`, 'data-id': spec.id, 'aria-label': spec.label }, layer);
      const lay = el('g', {}, outer);
      lay.innerHTML = spec.draw(spec.len);
      const it = { ...spec, outer, lay, x: spot.x, y: spot.y, a: spot.a, moved: false };
      if (taped) {
        it.tapes = [0, 1].map(() => { const t = el('g', { class: 'tape' }, outer); t.innerHTML = KMArtU4.tape(30, 20); return t; });
      } else {
        let grabF = 0.5;
        d.drag(outer, {
          start(p0) {
            layer.append(outer);
            marks.replaceChildren();
            // Where along it she took hold, so it turns level about her finger.
            const c = Math.cos(it.a * Math.PI / 180), s = Math.sin(it.a * Math.PI / 180);
            grabF = Math.max(0, Math.min(1, ((p0.x - it.x) * c + (p0.y - it.y) * s) / it.len));
          },
          move(p) { Object.assign(it, { x: p.x - grabF * it.len, y: p.y, a: 0 }); put(it); },
          drop(p) {
            Object.assign(it, { x: p.x - grabF * it.len, y: Math.max(30, Math.min(H - 30, p.y)), a: 0, moved: true });
            if (edge && Math.abs(it.x - EDGE) < 46) it.x = EDGE;
            it.x = Math.max(4, Math.min(W - it.len - 4, it.x));
            put(it);
            kit.sound.tap();
            kit.log({ event: 'leveled', id: it.id, atEdge: it.x === EDGE });
          },
        });
      }
      return it;
    }
    function set(specs, spots) {
      layer.replaceChildren();
      marks.replaceChildren();
      KM.clearReveal(d.scene);
      items = specs.map((spec, i) => make(spec, spots[i]));
      items.forEach(put);
      kit.log({ event: 'things', ids: items.map(it => it.id) });
    }

    // --- Number cards beside the straws ---
    function cardHtml(v) {
      return `<rect x="-26" y="-35" width="52" height="70" rx="6" fill="#fffdf8" stroke="#d6c9b0" stroke-width="2"/>
        <text x="0" y="16" font-size="44" font-weight="700" text-anchor="middle" fill="#3f3529" font-family="${KMArtU4.ROUND}">${v}</text>`;
    }
    function dealCards(values) {
      cardLayer.replaceChildren();
      cards = values.map((v, i) => {
        const g = el('g', { class: 'len-card', 'aria-label': `card ${v}`, 'data-n': v }, cardLayer);
        g.innerHTML = cardHtml(v);
        const card = { v, g, home: i, at: null, straw: null };
        d.drag(g, {
          start() { cardLayer.append(g); },
          move(p) { card.at = { x: p.x, y: p.y }; g.setAttribute('transform', `translate(${n(p.x)} ${n(p.y)})`); },
          drop(p) {
            card.at = { x: p.x, y: p.y };
            // The straw it lies beside, if one is near.
            let best = null;
            items.forEach(it => {
              const c = Math.cos(it.a * Math.PI / 180), s = Math.sin(it.a * Math.PI / 180);
              const t = Math.max(0, Math.min(it.len, (p.x - it.x) * c + (p.y - it.y) * s));
              const dist = Math.hypot(p.x - (it.x + c * t), p.y - (it.y + s * t));
              if (dist < 110 && (!best || dist < best.dist)) best = { it, dist };
            });
            card.straw = best ? best.it.id : null;
            if (p.y > H - 120 && !best) card.at = null;
            layCards();
            kit.sound.tap();
            kit.log({ event: 'card-by', n: v, straw: card.straw });
          },
        });
        return card;
      });
      layCards();
    }
    function layCards() {
      cards.forEach((card, i) => {
        const at = card.at || { x: W / 2 + (i - (cards.length - 1) / 2) * 76, y: H - 60 };
        card.g.setAttribute('transform', `translate(${n(at.x)} ${n(at.y)})`);
      });
      if (cards.length) {
        let tray = table.querySelector('.card-tray-bed');
        if (!tray) tray = el('rect', { class: 'card-tray-bed', rx: 16 }, table);
        Object.entries({ x: W / 2 - cards.length * 38 - 16, y: H - 108, width: cards.length * 76 + 32, height: 96 }).forEach(([k, v]) => tray.setAttribute(k, n(v)));
      }
    }

    // --- The Fingers span ---
    let span = null;
    function makeSpan() {
      const g = el('g', { class: 'finger-span', 'aria-label': 'thumb and finger' }, spanLayer);
      const body = el('g', { class: 'span-body' }, g);
      const tips = [0, 1].map(k => el('circle', { class: 'span-handle', r: 26, 'aria-label': k ? 'finger tip' : 'thumb tip' }, g));
      const s = { g, body, tips, a: { x: W * 0.55, y: H * 0.42 }, b: { x: W * 0.55 + 150, y: H * 0.42 } };
      const draw = () => {
        body.innerHTML = KMArtU4.span(s.a, s.b).html;
        [s.a, s.b].forEach((p, k) => { tips[k].setAttribute('cx', n(p.x)); tips[k].setAttribute('cy', n(p.y)); });
      };
      s.draw = draw;
      draw();
      tips.forEach((tip, k) => {
        let from = null;
        d.drag(tip, {
          start() { from = { ...(k ? s.b : s.a) }; },
          move(p, p0) { Object.assign(k ? s.b : s.a, { x: from.x + p.x - p0.x, y: from.y + p.y - p0.y }); draw(); },
          drop() { kit.sound.tap(); kit.log({ event: 'span', length: Math.round(Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y)) }); },
        });
      });
      let from = null;
      d.drag(body, {
        start() { from = { a: { ...s.a }, b: { ...s.b } }; },
        move(p, p0) {
          const dx = p.x - p0.x, dy = p.y - p0.y;
          s.a = { x: from.a.x + dx, y: from.a.y + dy };
          s.b = { x: from.b.x + dx, y: from.b.y + dy };
          draw();
        },
        drop() {
          // Laid with the thumb at a straw's end, the span turns to lie along that straw.
          const len = Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y);
          for (const it of items) {
            const c = Math.cos(it.a * Math.PI / 180), si = Math.sin(it.a * Math.PI / 180);
            const ends = [[{ x: it.x, y: it.y }, 1], [{ x: it.x + c * it.len, y: it.y + si * it.len }, -1]];
            const hit = ends.find(([e]) => Math.hypot(e.x - s.a.x, e.y - s.a.y) < 50);
            if (hit) {
              const [e, dir] = hit;
              s.a = { ...e };
              s.b = { x: e.x + dir * c * len, y: e.y + dir * si * len };
              draw();
              kit.log({ event: 'span-laid', straw: it.id, length: Math.round(len), straw_length: Math.round(it.len) });
              break;
            }
          }
          kit.sound.tap();
        },
      });
      return s;
    }
    function toggleFingers(on = !span) {
      if (on && !span) span = makeSpan();
      else if (!on && span) { span.g.remove(); span = null; }
      kit.log({ event: 'fingers', on: !!span });
    }

    let order = [];
    check.addEventListener('click', () => {
      kit.sound.unlock();
      marks.replaceChildren();
      KM.clearReveal(d.scene);
      kit.sound.tap();
      const moving = taped ? items : items.filter(it => it.moved);
      if (!moving.length) return;
      const all = taped || moving.length === items.length;
      const list = all ? moving.slice().sort((a, b) => a.len - b.len) : moving.slice().sort((a, b) => a.y - b.y);
      const top = 70, bottom = H - (withCards ? 190 : 70);
      const step = Math.min(110, (bottom - top) / Math.max(1, list.length - 1));
      const y0 = list.length > 1 ? (top + bottom) / 2 - step * (list.length - 1) / 2 : (top + bottom) / 2;
      d.scene.classList.add('sliding');
      list.forEach((it, i) => {
        if (it.tapes) it.tapes.forEach(t => t.classList.add('peeled'));
        Object.assign(it, { x: EDGE, y: y0 + i * step, a: 0 });
        put(it);
      });
      cards.forEach(card => {
        const it = items.find(o => o.id === card.straw);
        if (it) card.at = { x: it.x + it.len + 50, y: it.y };
      });
      layCards();
      setTimeout(() => d.scene.classList.remove('sliding'), 700);
      // How far the longest reaches past the next longest.
      const byLen = list.slice().sort((a, b) => b.len - a.len);
      if (byLen.length >= 2) {
        const [long, next] = byLen;
        el('rect', { class: 'overhang-glow', x: n(EDGE + next.len), y: n(long.y - 16), width: n(long.len - next.len), height: 32, rx: 10 }, marks);
      }
      el('path', { class: 'level-edge', d: `M${EDGE} ${n(y0 - 50)} V${n(y0 + step * (list.length - 1) + 50)}` }, marks);
      order = list.map(it => it.id);
      kit.log({ event: 'length-check', order, all, cards: cards.map(c => [c.v, c.straw]) });
    });

    d.fit();
    return {
      d, set, dealCards, toggleFingers,
      order: () => order.slice(),
      get items() { return items; },
      get cards() { return cards; },
      get span() { return span; },
      get W() { return W; }, get H() { return H; },
      point(id, f = 0.5) {
        const it = items.find(o => o.id === id);
        const c = Math.cos(it.a * Math.PI / 180), s = Math.sin(it.a * Math.PI / 180);
        return this.page(it.x + c * it.len * f, it.y + s * it.len * f);
      },
      page(x, y) { const m = d.svg.getScreenCTM(); const p = new DOMPoint(x, y).matrixTransform(m); return { x: p.x, y: p.y }; },
      destroy() { d.destroy(); },
    };
  };
})();
