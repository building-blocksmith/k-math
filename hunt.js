/* The shape hunt in TK Math's five drawn places (kitchen, living room, bedroom, park, store), first used in
   Unit 2 (5.3c, 5.4c, 6.2c, 6.3c, 6.4c) and again in 20.3a and 28.2a.

   KM.HUNT holds each place's marked shapes and edges, in the place's own 1000 by 750 drawing: straight and
   curved lines, circles, triangles, rectangles and squares. A few things are added to TK Math's drawings
   so every place has at least one of each (a clock, a pennant, a square picture, a toy block, a birdhouse).

   KM.shapeHunt(stage, kit, { kind, corner }) shows one place at a time (the amount picker's Place).
     kind 'lines': her finger running along a marked edge lights it softly; Check draws every straight line
       in blue and every curved line in red.
     kind 'circle' | 'triangle' | 'rectangle' | 'square': she taps a shape and it gets a soft ring; Check
       rings every marked shape of that kind (a rectangle hunt counts squares too).
     kind 'all' (28.2a): she taps any shapes; Check rings every marked shape, each kind in its own color (circles
       gold, squares green, rectangles blue, triangles rose), and the panel names the colors.
     corner: true adds the torn paper corner (KM.paperCorner), which fits snugly in a rectangle's corner.
   The handle exposes marks(kind) and place for the test. */
(() => {
  const ink = '#6b5a44';
  // Pennant flags hanging from a string between two points.
  function pennants(x0, x1, y, count, height, colors) {
    const step = (x1 - x0) / count;
    const flags = Array.from({ length: count }, (_, i) => {
      const a = x0 + i * step + step * 0.08, b = x0 + (i + 1) * step - step * 0.08, sag = Math.sin((i + 0.5) / count * Math.PI) * 6;
      return { points: [[a, y + sag], [b, y + sag], [(a + b) / 2, y + sag + height]], color: colors[i % colors.length] };
    });
    const html = `<path d="M${x0 - 6} ${y - 3} Q${(x0 + x1) / 2} ${y + 14} ${x1 + 6} ${y - 3}" stroke="${ink}" stroke-width="2" fill="none"/>
      ${flags.map(f => `<path d="M${f.points.map(p => p.join(' ')).join(' L')} Z" fill="${f.color}" stroke="${ink}" stroke-opacity="0.5" stroke-width="1.5"/>`).join('')}`;
    return { html, shapes: flags.map(f => ({ points: f.points })) };
  }
  const clock = (cx, cy, r) => `<circle cx="${cx + 2}" cy="${cy + 3}" r="${r}" fill="#3b2a1c" fill-opacity="0.12"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fbf7ee" stroke="#8a6a4a" stroke-width="${r * 0.14}"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${cx + Math.cos(a) * r * 0.7}" y1="${cy + Math.sin(a) * r * 0.7}" x2="${cx + Math.cos(a) * r * 0.8}" y2="${cy + Math.sin(a) * r * 0.8}" stroke="${ink}" stroke-width="2"/>`; }).join('')}
    <path d="M${cx} ${cy} L${cx} ${cy - r * 0.55} M${cx} ${cy} L${cx + r * 0.4} ${cy + r * 0.1}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  const frame = (x, y, w, h, inner) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#3b2a1c" fill-opacity="0.14"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a5a3a"/><rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" fill="#f4ecdf"/>${inner}`;
  const ball = (cx, cy, r, color) => `<ellipse cx="${cx}" cy="${cy + r * 0.95}" rx="${r * 0.9}" ry="${r * 0.2}" fill="#3b2a1c" fill-opacity="0.25"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/><path d="M${cx - r} ${cy} Q${cx} ${cy + r * 0.5} ${cx + r} ${cy}" stroke="#fbf7ee" stroke-width="${r * 0.18}" fill="none"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#rm-ball)"/>`;
  const rect = (x0, y0, x1, y1) => ({ points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] });

  const kitchenFlags = pennants(178, 380, 116, 5, 34, ['#c7765e', '#e3b84f', '#7f9a6a']);
  const storeFlags = pennants(606, 862, 112, 6, 28, ['#c7765e', '#e3b84f', '#7fa3b8']);
  const tent = [[298, 606], [384, 606], [341, 538]];
  const birdRoof = [[781, 296], [849, 296], [815, 262]];

  KM.HUNT = {
    kitchen: {
      add: `${kitchenFlags.html}${clock(430, 104, 32)}
        ${frame(626, 280, 66, 66, '<path d="M640 330 L659 304 L678 330 Z" fill="#9fb07f"/><circle cx="668" cy="298" r="6" fill="#e3b84f"/>')}`,
      straight: [[[170, 157], [386, 157]], [[606, 234], [922, 234]], [[294, 410], [706, 410]], [[500, 0], [500, 142]]],
      curved: [[[460, 180], [480, 185], [500, 187], [520, 185], [540, 180]], [[268, 346], [268, 306], [271, 295], [281, 290], [292, 292], [298, 302]],
        [[470, 388], [490, 397], [512, 400], [534, 397], [552, 388]]],
      circle: [{ circle: [430, 104, 32] }],
      triangle: kitchenFlags.shapes,
      rectangle: [rect(163, 150, 391, 299), rect(626, 280, 692, 346)],
      square: [rect(626, 280, 692, 346)],
    },
    livingRoom: {
      add: `${clock(525, 122, 30)}
        ${frame(490, 214, 70, 70, '<circle cx="525" cy="249" r="16" fill="#c98a5a" fill-opacity="0.8"/>')}
        <ellipse cx="341" cy="608" rx="50" ry="7" fill="#3b2a1c" fill-opacity="0.22"/>
        <path d="M${tent.map(p => p.join(' ')).join(' L')} Z" fill="#d9b483" stroke="#8a5a3a" stroke-width="2.5"/>
        <path d="M341 538 L341 606" stroke="#8a5a3a" stroke-width="2" stroke-opacity="0.6"/>`,
      straight: [[[600, 134], [884, 134]], [[634, 382], [890, 382]], [[948, 266], [948, 494]], [[213, 210], [303, 210]]],
      curved: [[[917, 258], [932, 262], [948, 263], [964, 262], [980, 258]], [[272, 352], [290, 347], [310, 346], [330, 347], [348, 352]]],
      circle: [{ circle: [525, 122, 30] }, { circle: [272, 238, 7] }],
      triangle: [{ points: tent }],
      rectangle: [rect(648, 165, 832, 322), rect(213, 210, 303, 285), rect(353, 210, 443, 285), rect(490, 214, 560, 284)],
      square: [rect(490, 214, 560, 284)],
    },
    bedroom: {
      add: `<circle cx="168" cy="172" r="46" fill="#3b2a1c" fill-opacity="0.12"/><circle cx="165" cy="168" r="44" fill="#a8714c"/>
        <circle cx="165" cy="168" r="35" fill="#dfe8ea"/><path d="M146 150 Q160 140 176 146" stroke="#fff" stroke-width="5" fill="none" stroke-opacity="0.7"/>
        <path d="M232 196 L232 262" stroke="#8a5a3a" stroke-width="4" stroke-linecap="round"/>
        <path d="M234 204 L330 228 L234 252 Z" fill="#7fa3b8" stroke="${ink}" stroke-opacity="0.5" stroke-width="1.5"/>
        <path d="M405 575 L417 563 L477 563 L465 575 Z" fill="#e2bd86"/><path d="M465 575 L477 563 L477 623 L465 635 Z" fill="#b98a55"/>
        <rect x="405" y="575" width="60" height="60" fill="#d9a86a" stroke="#8a5a3a" stroke-width="1.5"/>
        <path d="M418 620 L435 590 L452 620 Z" fill="none" stroke="#8a5a3a" stroke-width="2.5" stroke-opacity="0.6"/>
        ${ball(262, 694, 24, '#c7765e')}`,
      straight: [[[373, 142], [612, 142]], [[600, 326], [888, 326]], [[72, 318], [300, 318]]],
      curved: [[[328, 332], [338, 335], [348, 336], [358, 335], [370, 332]], [[55, 364], [75, 358], [98, 356], [120, 358], [140, 364]]],
      circle: [{ circle: [165, 168, 44] }, { circle: [262, 694, 24] }],
      triangle: [{ points: [[234, 204], [330, 228], [234, 252]] }],
      rectangle: [rect(420, 168, 580, 322), rect(636, 340, 862, 382), rect(636, 388, 862, 430), rect(636, 436, 862, 476), rect(405, 575, 465, 635)],
      square: [rect(405, 575, 465, 635)],
    },
    park: {
      add: `${ball(170, 614, 28, '#d8a63a')}
        <path d="M815 296 L815 345" stroke="#6b4a31" stroke-width="3"/>
        <rect x="790" y="296" width="50" height="50" fill="#c99a62" stroke="#7a5534" stroke-width="2"/>
        <circle cx="815" cy="318" r="8" fill="#4a3426"/>
        <path d="M${birdRoof.map(p => p.join(' ')).join(' L')} Z" fill="#a85a42" stroke="#6b3a2a" stroke-width="2"/>
        <path d="M80 386 L80 428 M152 386 L152 428" stroke="#7a5534" stroke-width="6"/>
        <rect x="58" y="330" width="116" height="58" rx="3" fill="#a8714c" stroke="#6b4a31" stroke-width="2"/>
        <rect x="66" y="338" width="100" height="42" fill="#e9dcc0"/>
        <path d="M76 366 Q96 350 116 362 T156 356" stroke="#7f9a6a" stroke-width="5" fill="none"/>`,
      straight: [[[368, 331], [452, 331]], [[645, 338], [758, 338]], [[320, 252], [320, 365]], [[686, 524], [978, 524]]],
      curved: [[[480, 318], [495, 340], [470, 372], [432, 410], [402, 450], [386, 488], [380, 520]],
        [[18, 480], [70, 458], [150, 447], [250, 444], [330, 448], [380, 462]]],
      circle: [{ circle: [170, 614, 28] }],
      triangle: [{ points: birdRoof }],
      rectangle: [rect(58, 330, 174, 388), rect(790, 296, 840, 346)],
      square: [rect(790, 296, 840, 346)],
    },
    store: {
      add: `${storeFlags.html}${clock(380, 104, 30)}
        <rect x="490" y="290" width="52" height="52" fill="#d98a5a" stroke="#8f4a36" stroke-width="2"/>
        <rect x="498" y="300" width="36" height="16" fill="#fbf2df"/>
        ${[0, 1, 2].map(i => `<rect x="${500 + i * 11}" y="322" width="8" height="8" fill="#f0d690" stroke="#b8913f"/>`).join('')}`,
      straight: [[[58, 245], [556, 245]], [[58, 340], [556, 340]], [[58, 432], [556, 432]], [[600, 147], [866, 147]]],
      curved: [[[260, 528], [268, 502], [288, 484], [314, 479], [340, 484], [360, 502], [368, 526]],
        [[160, 332], [174, 314], [192, 308], [210, 313], [224, 332]]],
      circle: [{ circle: [380, 104, 30] }],
      triangle: storeFlags.shapes,
      rectangle: [rect(603, 150, 865, 307), rect(606, 438, 880, 535), rect(490, 290, 542, 342)],
      square: [rect(490, 290, 542, 342)],
    },
  };

  const d = pts => 'M' + pts.map(p => p.map(v => +v.toFixed(1)).join(' ')).join(' L');
  const shapeD = shape => (shape.circle
    ? `M${shape.circle[0] - shape.circle[2]} ${shape.circle[1]} a${shape.circle[2]} ${shape.circle[2]} 0 1 0 ${shape.circle[2] * 2} 0 a${shape.circle[2]} ${shape.circle[2]} 0 1 0 ${-shape.circle[2] * 2} 0`
    : d(shape.points) + ' Z');
  const centerOf = shape => (shape.circle ? shape.circle.slice(0, 2)
    : [shape.points.reduce((a, p) => a + p[0], 0) / shape.points.length, shape.points.reduce((a, p) => a + p[1], 0) / shape.points.length]);
  // A line's points every few units, for following her finger.
  function samples(points, step = 5) {
    const out = [];
    points.forEach((p, i) => {
      const q = points[i + 1];
      if (!q) { out.push(p); return; }
      const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
      for (let k = 0; k < n; k += 1) out.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]);
    });
    return out;
  }
  const smooth = pts => {
    if (pts.length < 3) return d(pts);
    let s = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i += 1) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      s += ` Q${pts[i][0]} ${pts[i][1]} ${mx} ${my}`;
    }
    return s + ` L${pts[pts.length - 1][0]} ${pts[pts.length - 1][1]}`;
  };
  KM.huntShapeD = shapeD;

  KM.shapeHunt = function shapeHunt(stage, kit, { kind, corner = false }) {
    const scene = KM.makeScene(stage, `places hunt hunt-${kind}`);
    const frameEl = document.createElement('div');
    frameEl.className = 'room-frame';
    scene.append(frameEl);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let place = 0;
    let data = null;
    let svg = null;
    let marksLayer = null;
    let lightLayer = null;
    const paperCorner = corner ? KM.paperCorner(scene, kit, { fit: point => fitCorner(point) }) : null;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const fw = Math.min(w, h * 4 / 3);
      Object.assign(frameEl.style, { width: fw + 'px', height: fw * 0.75 + 'px', left: (w - fw) / 2 + 'px', top: Math.max(0, (h - fw * 0.75) / 2) + 'px' });
      paperCorner?.layout(fw / 1000);
    }
    const kinds = () => (kind === 'lines' ? [] : ['circle', 'triangle', 'rectangle', 'square']);
    function show(index) {
      place = index;
      KM.clearReveal(scene);
      const room = TKRooms.places[index];
      data = KM.HUNT[room.id];
      frameEl.innerHTML = room.draw();
      svg = frameEl.querySelector('svg');
      // TK Math's counting groups aren't part of a hunt.
      svg.querySelectorAll('.item').forEach(item => item.classList.remove('item'));
      svg.insertAdjacentHTML('beforeend', `<g class="hunt-add">${data.add}</g><g class="hunt-marks"></g><g class="hunt-light"></g>`);
      marksLayer = svg.querySelector('.hunt-marks');
      lightLayer = svg.querySelector('.hunt-light');
      if (kind === 'lines') {
        ['straight', 'curved'].forEach(type => data[type].forEach((pts, i) => {
          marksLayer.insertAdjacentHTML('beforeend', `<path class="hunt-line ${type}" data-type="${type}" data-i="${i}" d="${type === 'curved' ? smooth(pts) : d(pts)}"/>`);
        }));
      } else {
        // Every marked shape can be tapped, whatever the hunt; small ones get a larger place to tap.
        const seen = new Set();
        kinds().forEach(type => data[type].forEach((shape, i) => {
          const key = shapeD(shape);
          if (seen.has(key)) return;
          seen.add(key);
          const types = kinds().filter(t => data[t].some(s => shapeD(s) === key));
          const [cx, cy] = centerOf(shape);
          marksLayer.insertAdjacentHTML('beforeend', `<g class="hunt-shape" data-types="${types.join(' ')}" data-i="${i}" role="button" aria-label="${types[types.length - 1]}">
            <circle class="hunt-hit" cx="${cx}" cy="${cy}" r="34"/><path class="hunt-hit" d="${key}"/><path class="hunt-outline" d="${key}"/></g>`);
        }));
        marksLayer.querySelectorAll('.hunt-shape').forEach(g => g.addEventListener('click', () => pick(g)));
      }
      paperCorner?.reset();
      kit.log({ event: 'room', place: room.id, kind });
    }
    function pick(g) {
      kit.sound.unlock();
      KM.clearReveal(scene);
      g.classList.toggle('picked');
      kit.sound.tap();
      kit.log({ event: 'pick', types: g.dataset.types, picked: g.classList.contains('picked') });
    }

    // Her finger along an edge: the part of the line near her finger lights, and stays lit while she moves.
    let lit = [];
    const toRoom = event => {
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      return [p.x, p.y];
    };
    function follow(event) {
      if (kind !== 'lines' || !svg) return;
      const p = toRoom(event);
      ['straight', 'curved'].forEach(type => data[type].forEach((pts, i) => {
        samples(type === 'curved' ? smoothPoints(pts) : pts).forEach((s, k) => {
          if (Math.hypot(s[0] - p[0], s[1] - p[1]) < 26) lit.push(`${type}:${i}:${k}`);
        });
      }));
      drawLight();
    }
    function smoothPoints(pts) {
      const path = document.createElementNS(KM.SVG, 'path');
      path.setAttribute('d', smooth(pts));
      marksLayer.append(path);
      const len = path.getTotalLength();
      const out = Array.from({ length: Math.ceil(len / 5) + 1 }, (_, k) => { const q = path.getPointAtLength(Math.min(len, k * 5)); return [q.x, q.y]; });
      path.remove();
      return out;
    }
    function drawLight() {
      lightLayer.replaceChildren();
      const by = {};
      new Set(lit).forEach(key => { const [type, i, k] = key.split(':'); (by[`${type}:${i}`] ||= []).push(+k); });
      Object.entries(by).forEach(([key, ks]) => {
        const [type, i] = key.split(':');
        const pts = samples(type === 'curved' ? smoothPoints(data[type][i]) : data[type][i]);
        ks.sort((a, b) => a - b);
        let run = [];
        const flush = () => { if (run.length) lightLayer.insertAdjacentHTML('beforeend', `<path class="line-light" d="${d(run.length > 1 ? run : [run[0], [run[0][0] + 0.5, run[0][1]]])}"/>`); run = []; };
        ks.forEach((k, j) => { if (j && k !== ks[j - 1] + 1) flush(); run.push(pts[k]); });
        flush();
      });
    }
    let fade = null;
    frameEl.addEventListener('pointerdown', event => {
      if (kind !== 'lines') return;
      event.preventDefault();
      kit.sound.unlock();
      clearTimeout(fade);
      KM.clearReveal(scene);
      lightLayer?.classList.remove('fading');
      lit = [];
      try { frameEl.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
      follow(event);
      const move = e => follow(e);
      const up = () => {
        frameEl.removeEventListener('pointermove', move);
        frameEl.removeEventListener('pointerup', up);
        frameEl.removeEventListener('pointercancel', up);
        kit.log({ event: 'traced', lit: new Set(lit.map(k => k.split(':').slice(0, 2).join(':'))).size, lines: [...new Set(lit.map(k => k.split(':').slice(0, 2).join(':')))] });
        lightLayer.classList.add('fading');
        fade = setTimeout(() => { lit = []; lightLayer.replaceChildren(); lightLayer.classList.remove('fading'); }, 1400);
      };
      frameEl.addEventListener('pointermove', move);
      frameEl.addEventListener('pointerup', up);
      frameEl.addEventListener('pointercancel', up);
    });

    // The paper corner fits a rectangle's corner: find the nearest marked corner to where it was dropped.
    function fitCorner(point) {
      const box = scene.getBoundingClientRect();
      const m = svg.getScreenCTM();
      let best = null;
      [...data.rectangle, ...data.square].forEach(shape => {
        const pts = shape.points;
        pts.forEach((p, i) => {
          const sp = new DOMPoint(p[0], p[1]).matrixTransform(m);
          const v = { x: sp.x - box.left, y: sp.y - box.top };
          const dist = Math.hypot(v.x - point.x, v.y - point.y);
          if (!best || dist < best.dist) {
            const prev = pts[(i + pts.length - 1) % pts.length], next = pts[(i + 1) % pts.length];
            best = { dist, vertex: v, a: Math.atan2(next[1] - p[1], next[0] - p[0]), b: Math.atan2(prev[1] - p[1], prev[0] - p[0]) };
          }
        });
      });
      return best && best.dist < 60 ? best : null;
    }

    check.addEventListener('click', () => {
      kit.sound.unlock();
      KM.clearReveal(scene);
      if (kind === 'lines') {
        marksLayer.classList.add('shown');
        kit.log({ event: 'hunt-check', straight: data.straight.length, curved: data.curved.length });
      } else if (kind === 'all') {
        const TONES = { circle: 0, square: 1, rectangle: 2, triangle: 3 };
        const groups = [...marksLayer.querySelectorAll('.hunt-shape')].map(g => {
          const types = g.dataset.types.split(' ');
          const type = types.includes('square') ? 'square' : types[0];
          return { els: [g.querySelector('.hunt-outline')], round: type === 'circle', tone: TONES[type], type };
        });
        KM.reveal(scene, groups, kit);
        kit.roundNote?.('Gold rings: circles. Green: squares. Blue: rectangles. Rose: triangles.');
        kit.log({ event: 'hunt-check', kind, n: groups.length, types: groups.map(g => g.type) });
      } else {
        const types = kind === 'rectangle' ? ['rectangle', 'square'] : [kind];
        const found = [...marksLayer.querySelectorAll('.hunt-shape')].filter(g => g.dataset.types.split(' ').some(t => types.includes(t)));
        KM.reveal(scene, found.map(g => ({ els: [g.querySelector('.hunt-outline')], round: kind === 'circle', tone: 0 })), kit);
        kit.log({ event: 'hunt-check', kind, n: found.length });
      }
      kit.sound.tap();
    });
    // Moving on or tapping again puts the lines away.
    scene.addEventListener('pointerdown', () => marksLayer?.classList.remove('shown'), true);

    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount: show,
      again() { show(place); },
      action(id) { if (id === 'corner') paperCorner?.tear(); },
      destroy() { clearTimeout(fade); observer.disconnect(); scene.remove(); },
      get place() { return TKRooms.places[place].id; },
      marks: type => KM.HUNT[TKRooms.places[place].id][type],
      get corner() { return paperCorner; },
    };
  };

  // A hunt as a part: the amount picker chooses the place; extra may add the Paper corner action.
  KM.huntPart = (kind, extra = {}) => ({
    amounts: { label: 'Place', min: 0, max: 4, sequence: [0, 1, 2, 3, 4], names: TKRooms.places.map(p => p.name) },
    ...extra,
    mount: (stage, kit) => KM.shapeHunt(stage, kit, { kind, corner: (extra.actions || []).some(a => a.id === 'corner') }),
  });

  /* The torn paper corner (6.3b, 6.3c, 6.4b): a right angle torn from a sheet of paper. Tear shows a sheet
     at the side of the scene and tears its corner off; she drags the corner into an angle. fit(point) gives
     the nearest angle as { vertex: {x, y} in scene pixels, a, b (its two sides' directions, radians) }, or
     null. The corner turns to fit: in a right angle it sits snug and glows; otherwise its edges show a gap
     or cross a side. */
  KM.paperCorner = function paperCorner(scene, kit, { fit }) {
    const sheet = document.createElement('div');
    sheet.className = 'torn-sheet';
    sheet.hidden = true;
    sheet.setAttribute('aria-hidden', 'true');
    sheet.innerHTML = '<svg viewBox="0 0 100 130"><path d="M4 4 L96 4 L96 126 L40 126 L36 120 L30 118 L24 110 L16 108 L12 100 L4 96 Z" fill="#fffdf6" stroke="#d6c9b0" stroke-width="1.5"/></svg>';
    scene.append(sheet);
    const el = KM.svgPiece(`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0 L100 0 L92 8 L94 18 L84 26 L86 38 L74 46 L72 58 L60 64 L58 76 L46 82 L40 92 L28 94 L18 100 L0 100 Z"
      fill="#fffdf6" stroke="#cbbd9f" stroke-width="2"/><path d="M0 0 L100 0 M0 0 L0 100" stroke="#b9a886" stroke-width="3"/></svg>`, 'paper corner', 'paper-corner');
    el.hidden = true;
    scene.append(el);
    let size = 60;
    let state = { torn: false, at: null, turn: 0, snug: false };
    const piece = { el, zone: null, size: () => ({ w: size, h: size }) };
    function place() {
      if (!state.torn) return;
      el.hidden = false;
      const at = state.at || home();
      Object.assign(el.style, { left: at.x + 'px', top: at.y + 'px', width: size + 'px', height: size + 'px', transform: `rotate(${state.turn}rad)` });
      el.classList.toggle('snug', state.snug);
    }
    function home() {
      const w = scene.clientWidth, h = scene.clientHeight;
      return { x: w - size * 1.25, y: h - size * 2.6 };
    }
    KM.draggable(piece, scene, kit, {
      pick: () => { el.style.transform = 'rotate(0rad)'; el.classList.remove('snug'); },
      drop(p, point) {
        if (!point) { place(); return; }
        // The point where the dragged square's top-left (the corner's right angle) sits.
        const box = el.getBoundingClientRect(), sb = scene.getBoundingClientRect();
        const vertex = { x: box.left - sb.left, y: box.top - sb.top };
        const angle = fit(vertex);
        if (angle) {
          const right = Math.abs(Math.abs(((angle.b - angle.a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) - Math.PI / 2) < 0.09;
          // Lay the corner's top edge along one side, its left edge toward the other.
          const turn = (((angle.b - angle.a) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) < Math.PI ? angle.a : angle.b;
          const bis = Math.atan2(Math.sin(angle.a) + Math.sin(angle.b), Math.cos(angle.a) + Math.cos(angle.b));
          state = { torn: true, at: angle.vertex, turn: right ? turn : bis - Math.PI / 4, snug: right };
          kit.log({ event: 'corner-fit', right });
        } else {
          state = { torn: true, at: vertex, turn: 0, snug: false };
          kit.log({ event: 'corner-fit', right: null });
        }
        kit.sound.tap();
        place();
      },
    });
    return {
      el,
      layout(scale) { size = Math.max(54, Math.min(110, 90 * (scale || 1))); const h = home(); KM.fit(sheet, { x: h.x - size * 0.1, y: h.y - size * 0.4, w: size * 1.1, h: size * 1.43 }); place(); },
      tear() {
        kit.sound.unlock();
        sheet.hidden = false;
        sheet.classList.remove('torn');
        void sheet.offsetWidth;
        sheet.classList.add('torn');
        state = { torn: true, at: null, turn: 0, snug: false };
        el.classList.add('tearing');
        place();
        setTimeout(() => el.classList.remove('tearing'), 700);
        kit.sound.tap();
        kit.log({ event: 'corner-torn' });
      },
      reset() { state = { torn: false, at: null, turn: 0, snug: false }; el.hidden = true; sheet.hidden = true; },
      get state() { return state; },
    };
  };
})();
