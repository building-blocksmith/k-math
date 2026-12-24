/* Week 18, Counting to 20: Lessons 18.1 to 18.4 (the workbook pages are in pagesU6.js). Piles of blocks
   she moves and counts, the adult's silly counts, glued blocks, first to fifth, the ten-frame flash, the
   restaurant's cookies and counting out around the house. The engines are in count20.js; Week 18's art
   is here. No teen numeral shows on the play area: counts past ten go in the panel. */
(() => {
  const R = KM.registry;
  const C = KM.c20;
  const n = v => Math.round(v * 10) / 10;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // --- Art: each thing in its own small box, calm colors as in Unit 1 ---
  const svg = (vb, body, extra = '') => `<svg viewBox="${vb}" aria-hidden="true" ${extra}>${body}</svg>`;
  const shade = (cx, cy, rx, ry, o = 0.16) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3b2a1c" fill-opacity="${o}"/>`;
  const SHOES = [['#b8503a', '#8a3a2a'], ['#4f6d86', '#384f62'], ['#c9a46a', '#94743f'], ['#6f8a6b', '#4f6a4c'], ['#b98a9a', '#8c6270'], ['#5a5048', '#3f3833']];
  const art = {
    cookie: () => svg('-25 -25 50 50', `${shade(1, 3, 22, 21, 0.14)}${KMArtU5.cookie(0, 0, 22)}`),
    shoe(i) {
      const [c, d] = SHOES[Math.floor(i / 2) % SHOES.length];
      const flip = i % 2 ? 'transform="translate(100 0) scale(-1 1)"' : '';
      return svg('0 0 100 60', `${shade(50, 54, 46, 5)}<g ${flip}>
        <path d="M6 44 Q5 26 20 23 L42 20 Q50 9 64 11 Q82 14 91 32 Q96 40 94 46 L8 47 Z" fill="${c}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M44 22 Q54 30 66 30" stroke="#fbf6ec" stroke-opacity="0.75" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M50 17 L56 25 M57 14 L62 24" stroke="#fbf6ec" stroke-opacity="0.8" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M5 45 L95 45 L95 50 Q95 54 90 54 L10 54 Q5 54 5 50 Z" fill="#f3ead8" stroke="#a8936d" stroke-width="1.6"/>
        <path d="M16 30 Q20 26 30 25" stroke="#fff" stroke-opacity="0.3" stroke-width="4" fill="none" stroke-linecap="round"/></g>`);
    },
    toyBlock(i) {
      const colors = [['#c0503d', '#93392b'], ['#4f6d86', '#3a5266'], ['#d6a85a', '#a47c38'], ['#6f8a6b', '#516a4e'], ['#b98a9a', '#8f6473']];
      const [c, d] = colors[i % colors.length];
      const marks = [
        '<circle cx="50" cy="56" r="17" fill="#fbf6ec" fill-opacity="0.85"/>',
        '<path d="M50 38 L68 70 L32 70 Z" fill="#fbf6ec" fill-opacity="0.85"/>',
        '<rect x="34" y="40" width="32" height="32" rx="3" fill="#fbf6ec" fill-opacity="0.85"/>',
        '<path d="M50 36 L54 50 L68 50 L57 59 L61 73 L50 64 L39 73 L43 59 L32 50 L46 50 Z" fill="#fbf6ec" fill-opacity="0.85"/>',
      ];
      return svg('0 0 100 100', `<rect x="6" y="14" width="88" height="82" rx="7" fill="${c}" stroke="${d}" stroke-width="2"/>
        <path d="M6 22 Q6 14 14 14 L86 14 Q94 14 94 22 L94 26 L6 26 Z" fill="#fff" fill-opacity="0.18"/>
        <rect x="14" y="30" width="72" height="58" rx="5" fill="none" stroke="#fff" stroke-opacity="0.22" stroke-width="2"/>${marks[i % marks.length]}`);
    },
    book(i) {
      const colors = ['#a0624a', '#6f8a6b', '#d2a85e', '#5f7d93', '#b98a9a', '#8a6f4e', '#7d8f5e'];
      const c = colors[i % colors.length];
      const upright = svg('0 0 36 110', `<rect x="2" y="2" width="32" height="106" rx="3" fill="${c}" stroke="#3b2a1c" stroke-opacity="0.35" stroke-width="2"/>
        <rect x="2" y="16" width="32" height="5" fill="#fbf6ec" fill-opacity="0.55"/><rect x="2" y="88" width="32" height="5" fill="#fbf6ec" fill-opacity="0.55"/>
        <rect x="11" y="34" width="14" height="38" rx="2" fill="#fbf6ec" fill-opacity="0.3"/>`, 'class="as-source" preserveAspectRatio="none"');
      const flat = svg('0 0 120 34', `<rect x="2" y="3" width="116" height="28" rx="3" fill="${c}" stroke="#3b2a1c" stroke-opacity="0.35" stroke-width="2"/>
        <rect x="8" y="7" width="108" height="20" rx="1" fill="#f6efe0"/><path d="M10 12 H114 M10 17 H114 M10 22 H114" stroke="#d8ccb4" stroke-width="1"/>
        <rect x="2" y="3" width="10" height="28" rx="2" fill="${c}"/>`, 'class="as-target" preserveAspectRatio="none"');
      return upright + flat;
    },
    crayon(i) {
      const colors = ['#c0503d', '#e0b04a', '#4f6d86', '#6f8a6b', '#b98a9a', '#d98a4a', '#7a5a8e', '#8a5d3b', '#5a9a9a', '#e3c95a'];
      const c = colors[i % colors.length];
      const body = `<path d="M2 14 L16 4 L18 24 Z" fill="${c}"/><path d="M2 14 L8 10 L8 18 Z" fill="#3b2a1c" fill-opacity="0.25"/>
        <rect x="16" y="3" width="98" height="22" rx="3" fill="${c}"/><rect x="30" y="3" width="70" height="22" fill="#fbf6ec" fill-opacity="0.22"/>
        <path d="M34 3 V25 M96 3 V25" stroke="#3b2a1c" stroke-opacity="0.25" stroke-width="1.5"/><rect x="16" y="4" width="98" height="5" rx="2" fill="#fff" fill-opacity="0.2"/>`;
      return svg('0 0 116 28', body, 'class="as-source"') + svg('0 0 28 116', `<g transform="translate(28 0) rotate(90)">${body}</g>`, 'class="as-target"');
    },
    pebble(i) {
      const tones = [['#b9b2a6', '#8c857a'], ['#cfc6b6', '#9c9383'], ['#a39c92', '#7c766d'], ['#d8cfbf', '#a89e8c'], ['#9fa7a0', '#77807a']];
      const [c, d] = tones[i % tones.length];
      const r = KM.seeded(70 + i * 13);
      const rx = 36 + r() * 10, ry = 22 + r() * 8, tilt = Math.round(r() * 40 - 20);
      return svg('0 0 100 70', `${shade(52, 58, rx, 6)}<ellipse cx="50" cy="36" rx="${n(rx)}" ry="${n(ry)}" fill="${c}" stroke="${d}" stroke-width="2" transform="rotate(${tilt} 50 36)"/>
        <ellipse cx="40" cy="28" rx="${n(rx * 0.4)}" ry="${n(ry * 0.3)}" fill="#fff" fill-opacity="0.28" transform="rotate(${tilt} 50 36)"/>`);
    },
    stick(i) {
      const r = KM.seeded(90 + i * 7);
      const y0 = 18 + r() * 6, y1 = 14 + r() * 6, tw = 60 + r() * 50;
      return svg('0 0 170 36', `<path d="M8 ${n(y0)} L162 ${n(y1)}" stroke="#7a5638" stroke-width="10" stroke-linecap="round"/>
        <path d="M${n(tw)} ${n((y0 + y1) / 2)} L${n(tw + 16)} ${n(4 + r() * 4)}" stroke="#7a5638" stroke-width="5" stroke-linecap="round"/>
        <path d="M14 ${n(y0 - 2)} L156 ${n(y1 - 2)}" stroke="#a37a52" stroke-width="2.5" stroke-linecap="round"/>`);
    },
    pinecone: () => svg('0 0 100 100', `${shade(50, 96, 26, 4)}${KMArt.park.pinecone}`),
    jar: () => svg('0 0 200 240', `${shade(100, 236, 86, 6, 0.14)}
      <rect x="52" y="6" width="96" height="24" rx="6" fill="url(#tk-walnut)"/><rect x="58" y="28" width="84" height="10" fill="#d9e3e1" fill-opacity="0.8"/>
      <path d="M58 36 Q16 40 14 76 L14 206 Q14 232 40 232 L160 232 Q186 232 186 206 L186 76 Q184 40 142 36 Z" fill="#eef4f3" fill-opacity="0.6" stroke="#9fb3b0" stroke-width="3"/>
      <path d="M28 70 L28 200" stroke="#fff" stroke-opacity="0.7" stroke-width="7" stroke-linecap="round"/>`),
    plate: () => svg('0 0 300 190', `${shade(150, 172, 140, 14, 0.14)}<ellipse cx="150" cy="95" rx="146" ry="90" fill="#f7f4ee" stroke="#a9adb4" stroke-width="3"/>
      <ellipse cx="150" cy="95" rx="114" ry="68" fill="none" stroke="#cfd2d8" stroke-width="2.5"/>`, 'preserveAspectRatio="none"'),
  };

  // Places for 18.4c: the shelf, rug, table, path and patches she counts from, and the targets.
  const placeArt = {
    rug: svg('0 0 100 60', '<ellipse cx="50" cy="30" rx="49" ry="29" fill="#b7a78a"/><ellipse cx="50" cy="30" rx="43" ry="24" fill="none" stroke="#fbf6ec" stroke-opacity="0.5" stroke-width="1.6"/><ellipse cx="50" cy="30" rx="36" ry="19" fill="none" stroke="#a0624a" stroke-opacity="0.35" stroke-width="1.2"/>', 'preserveAspectRatio="none"'),
    shelf: svg('0 0 100 100', `<rect x="0" y="0" width="100" height="100" rx="2" fill="#8e5d3c"/><rect x="3" y="3" width="94" height="44" fill="#6b4a31" fill-opacity="0.75"/><rect x="3" y="52" width="94" height="44" fill="#6b4a31" fill-opacity="0.75"/>
      <rect x="0" y="46" width="100" height="6" fill="#c69a6b"/><rect x="0" y="95" width="100" height="5" fill="#c69a6b"/>`, 'preserveAspectRatio="none"'),
    table: svg('0 0 100 60', '<rect x="0" y="2" width="100" height="56" rx="3" fill="#c99a6c"/><path d="M3 14 H97 M3 29 H97 M3 44 H97" stroke="#8e5d3c" stroke-opacity="0.16" stroke-width="0.8" fill="none" vector-effect="non-scaling-stroke"/><rect x="0" y="54" width="100" height="5" fill="#8e5d3c" fill-opacity="0.5"/>', 'preserveAspectRatio="none"'),
    path: svg('0 0 100 60', '<path d="M0 12 Q30 2 60 10 T100 8 L100 52 Q70 60 40 50 T0 54 Z" fill="#d8c7a3"/><path d="M0 12 Q30 2 60 10 T100 8 M0 54 Q40 50 40 50 T100 52" stroke="#8a7650" stroke-opacity="0.3" stroke-width="1" fill="none"/>', 'preserveAspectRatio="none"'),
  };
  const glow = (x, y, w, h) => `<ellipse class="glow" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#f7e3a8"/>`;
  // Target pictures: a viewBox, the drawing, the box in it where things go, and an optional front piece.
  const targets = {
    closet: { vw: 300, vh: 210, zone: [84, 40, 212, 166], art: `${shade(42, 205, 40, 4)}<rect x="4" y="6" width="76" height="198" rx="4" fill="#ead8bd" stroke="#a8875f" stroke-width="2"/>
      <path d="M42 10 V200" stroke="#a8875f" stroke-width="2"/><rect x="10" y="12" width="27" height="186" rx="3" fill="none" stroke="#a8875f" stroke-opacity="0.45" stroke-width="2"/>
      <rect x="47" y="12" width="27" height="186" rx="3" fill="none" stroke="#a8875f" stroke-opacity="0.45" stroke-width="2"/>
      <circle cx="36" cy="106" r="3.5" fill="url(#rm-steel)" stroke="#8a8f96"/><circle cx="48" cy="106" r="3.5" fill="url(#rm-steel)" stroke="#8a8f96"/>${glow(84, 120, 212, 88)}` },
    tower: { vw: 140, vh: 420, zone: [20, 0, 100, 396], art: `${glow(4, 380, 132, 40)}<rect x="14" y="394" width="112" height="14" rx="4" fill="url(#tk-walnut)"/>` },
    table: { vw: 300, vh: 320, zone: [40, 0, 220, 196], art: `${shade(150, 314, 130, 6)}${glow(20, 150, 260, 70)}<rect x="22" y="196" width="256" height="18" rx="4" fill="#c99a6c" stroke="#8e5d3c" stroke-opacity="0.5" stroke-width="2"/>
      <rect x="40" y="214" width="14" height="100" fill="#a8774c"/><rect x="246" y="214" width="14" height="100" fill="#a8774c"/>` },
    crayonBox: { vw: 300, vh: 210, zone: [26, 8, 248, 180], art: `${glow(0, 150, 300, 60)}<path d="M20 70 L280 70 L280 196 L20 196 Z" fill="#4f8a6b"/><path d="M20 70 L280 70 L268 52 L32 52 Z" fill="#3f735a"/>`,
      front: `<path d="M14 118 L286 118 L280 200 Q280 206 274 206 L26 206 Q20 206 20 200 Z" fill="#6aa27f" stroke="#3f735a" stroke-width="2"/>
        <path d="M14 118 Q150 136 286 118" stroke="#e3c95a" stroke-width="6" fill="none"/><rect x="112" y="150" width="76" height="30" rx="8" fill="#fbf6ec" fill-opacity="0.65"/>` },
    pile: { vw: 300, vh: 200, zone: [24, 34, 252, 150], art: glow(6, 30, 288, 168) },
    bundle: { vw: 300, vh: 200, zone: [20, 30, 260, 150], art: `${glow(6, 40, 288, 156)}<path d="M80 150 Q150 196 220 150 Q240 136 228 128" stroke="#c9a46a" stroke-width="5" fill="none" stroke-linecap="round"/>` },
    basket: { vw: 260, vh: 220, zone: [30, 14, 200, 104], art: `${shade(130, 214, 116, 6)}${glow(0, 130, 260, 90)}<ellipse cx="130" cy="90" rx="112" ry="34" fill="#8a6440"/><ellipse cx="130" cy="92" rx="100" ry="26" fill="#5e4129"/>`,
      front: `<path d="M18 92 Q22 196 64 206 L196 206 Q238 196 242 92 Q130 134 18 92 Z" fill="#c69a6b" stroke="#8a6440" stroke-width="2.5"/>
        ${[118, 140, 162, 184].map(y => `<path d="M${n(24 + (y - 100) * 0.12)} ${y} Q130 ${y + 30} ${n(236 - (y - 100) * 0.12)} ${y}" stroke="#8a6440" stroke-opacity="0.5" stroke-width="2" fill="none"/>`).join('')}
        <path d="M18 92 Q130 134 242 92" stroke="#a87a4c" stroke-width="8" fill="none"/>` },
  };

  // --- 18.1: direction cards ---
  R['18.1a'] = { icon: 'sign' };
  R['18.1b'] = {};
  R['18.1c'] = {};

  // --- 18.2a Addition War, as in 17.3b ---
  R['18.2a'] = { rounds: true, mount: (stage, kit) => KM.additionWar(stage, kit, { helpers: 1 }) };

  // --- 18.2b Find the Counting Mistake: the adult's silly counts, then a real one ---
  R['18.2b'] = {
    amounts: { label: 'Blocks', min: 10, max: 20, sequence: [15] },
    settings: [{ id: 'silly', label: 'Silly count', choices: [['wrong', 'Wrong order'], ['two', 'Two at once']], value: 'wrong', store: false }],
    mount(stage, kit) {
      const mat = KM.pileMat(stage, kit, { drag: false });
      let ready = false;
      return Object.assign(Object.create(mat), {
        setAmount(v) { mat.setAmount(v); ready = true; },
        // Picking a choice starts that silly count; the first call, as the part opens, only sets it.
        setting(id, value) { if (id === 'silly' && ready) mat.silly(value); },
        again: () => mat.again(),
        destroy: () => mat.destroy(),
      });
    },
  };

  // --- 18.2c Count Groups of Counters: she moves each block to a new pile as she counts ---
  R['18.2c'] = {
    amounts: { label: 'Blocks', min: 10, max: 20, sequence: KM.guideOrder(14, [11, 18, 16, 12, 19, 13, 17, 10, 20, 15], 182) },
    rounds: true,
    mount: (stage, kit) => KM.pileMat(stage, kit, { drag: true }),
  };

  // --- 18.3a Ordinal Numbers: five blocks in a row, the first on the left ---
  R['18.3a'] = {
    settings: [{ id: 'which', label: 'Which', choices: [[2, 'second'], [3, 'third'], [4, 'fourth'], [5, 'fifth']], value: 2, store: false }],
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'ordinal-row');
      const mat = KM.surface(scene, 'mini-mat');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      let which = 2;
      const blocks = range(1, 5).map(i => {
        const el = KM.block('maple', 'block');
        el.dataset.place = i;
        el.addEventListener('click', () => {
          kit.sound.unlock();
          KM.clearReveal(scene);
          blocks.forEach(b => b.classList.toggle('raised', b === el && !b.classList.contains('raised')));
          kit.sound.tap();
          kit.log({ event: 'tap-block', place: i, raised: el.classList.contains('raised') });
        });
        scene.insertBefore(el, row);
        return el;
      });
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
        const size = Math.max(40, Math.min(130, w / 7.4, h * 0.42));
        const gap = size * 0.38, total = size * 5 + gap * 4;
        const mh = Math.min(h, size * 2.4), my = (h - mh) / 2;
        KM.fit(mat, { x: (w - total) / 2 - size * 0.4, y: my, w: total + size * 0.8, h: mh });
        blocks.forEach((b, i) => KM.fit(b, { x: (w - total) / 2 + i * (size + gap), y: my + (mh - size) / 2, w: size, h: size }));
      }
      function reset() { KM.clearReveal(scene); blocks.forEach(b => b.classList.remove('raised', 'lit')); }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const el = blocks[which - 1];
        el.classList.add('lit');
        setTimeout(() => el.classList.remove('lit'), 1800);
        KM.reveal(scene, [{ els: [el] }], kit);
        kit.sound.tap();
        kit.log({ event: 'check-place', place: which });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount() {},
        setting(id, value) { if (id === 'which') { which = value; reset(); } },
        again: reset,
        destroy() { observer.disconnect(); scene.remove(); },
        get blocks() { return blocks; },
      };
    },
  };

  // --- 18.3b Find the Counting Mistake: glued blocks, a careless count, then a careful one ---
  const scatteredShow = { spots: (k, w, h, rand, size) => KM.scatter(k, w, h, size, rand, size * 1.4), order: 'reading' };
  R['18.3b'] = {
    amounts: { label: 'Blocks', min: 8, max: 20, sequence: [10] },
    actions: [{ id: 'silly', label: 'Silly count' }],
    mount: (stage, kit) => KM.gluedMat(stage, kit, { shows: { scattered: scatteredShow }, silly: true }),
  };

  // --- 18.3c Count without Moving the Counters: a circle, a grid and a scatter, glued down ---
  R['18.3c'] = {
    amounts: { label: 'Blocks', min: 10, max: 20, sequence: [15] },
    settings: [{ id: 'show', label: 'Show', choices: [['circle', 'Circle'], ['grid', 'Grid'], ['scattered', 'Scattered']], value: 'circle', store: false }],
    mount: (stage, kit) => KM.gluedMat(stage, kit, {
      show: 'circle',
      shows: {
        circle: { square: true, spots: C.ringSpots, order: 'ring', size: (k, w) => Math.max(30, Math.min(80, w * 0.1)) },
        grid: { square: true, n: 16, spots: () => C.gridSpots(4, 4), order: 'reading', size: (k, w) => Math.max(34, Math.min(110, w * 0.15)) },
        scattered: scatteredShow,
      },
    }),
  };

  // --- 18.4a Ten-Frame Flash, as in 3.3a, to ten ---
  R['18.4a'] = {
    amounts: { label: 'Blocks', min: 0, max: 10, sequence: KM.guideOrder(8, [5, 6, 7, 9, 10], 184) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw: KM.tenFlash, className: 'flash wide-flash' }),
  };

  // Fit a target picture into an area (bottom centered) and find its zone in scene pixels.
  function placeTarget(area, t) {
    const s = Math.min(area.w / t.vw, area.h / t.vh);
    const w = t.vw * s, h = t.vh * s;
    const art = { x: area.x + (area.w - w) / 2, y: area.y + area.h - h, w, h };
    const [zx, zy, zw, zh] = t.zone;
    return { art, zone: { x: art.x + zx * s, y: art.y + zy * s, w: zw * s, h: zh * s }, s };
  }
  const targetHtml = t => svg(`0 0 ${t.vw} ${t.vh}`, t.art);
  const frontHtml = t => (t.front ? svg(`0 0 ${t.vw} ${t.vh}`, t.front) : '');
  const thing = (html, label, kind) => KM.svgPiece(html, label, `c20-thing ${kind}`);

  // --- 18.4b Count Out a Given Quantity: the restaurant's cookie jar and a plate ---
  R['18.4b'] = {
    amounts: { label: 'Cookies', min: 10, max: 20, sequence: KM.guideOrder(17, [10, 11, 12, 13, 14, 15, 16, 18, 19, 20], 1842) },
    actions: [{ id: 'eat', label: 'Eat' }],
    mount(stage, kit) {
      let want = 17;
      const handle = KM.countOut(stage, kit, {
        className: 'cookie-counter',
        rounds: () => ({
          id: 'cookies', settle: true, total: 25, want, noun: 'cookies', note: `Order: ${want} cookies.`,
          make: () => thing(art.cookie(), 'cookie', 'cookie'),
          backdrop: '<div class="cc-wall"></div><div class="counter-top cc-counter"></div>',
          source: art.jar(),
          target: art.plate(),
          // Cookies fill the jar in rows from the bottom, a little jumbled.
          spots: k => Array.from({ length: k }, (_, i) => {
            const r = KM.seeded(5 + i * 3);
            return { fx: 0.1 + ((i % 5) + 0.5) / 5 * 0.8 + (r() - 0.5) * 0.03, fy: 0.95 - (Math.floor(i / 5) + 0.5) / 5 * 0.9 + (r() - 0.5) * 0.03 };
          }),
          stack: (k, box, size) => C.heap(k, box, size, { spacing: 0.9, squash: 0.8 }),
        }),
        layout(w, h) {
          const wide = w > h * 1.05;
          let jar, plate;
          if (wide) {
            const jw = Math.min(w * 0.46, h * 0.94 / 1.2), jh = jw * 1.2;
            jar = { x: w * 0.03, y: h - jh - 4, w: jw, h: jh };
            const pw = Math.min(w * 0.46, h * 0.9 / 0.63), ph = pw * 0.63;
            plate = { x: w * 0.52 + (w * 0.46 - pw) / 2, y: h - ph - 6, w: pw, h: ph };
          } else {
            const jh = Math.min(h * 0.5, w * 0.62 * 1.2), jw = jh / 1.2;
            jar = { x: (w - jw) / 2, y: 4, w: jw, h: jh };
            const pw = Math.min(w * 0.96, (h * 0.46) / 0.63), ph = pw * 0.63;
            plate = { x: (w - pw) / 2, y: h - ph - 4, w: pw, h: ph };
          }
          const source = { x: jar.x + jar.w * 0.08, y: jar.y + jar.h * 0.2, w: jar.w * 0.84, h: jar.h * 0.74 };
          // Never smaller than a finger can drag (the layout check's size for a phone or an iPad); in a small
          // jar the cookies overlap a little.
          const phone = matchMedia('(max-width: 480px), (max-height: 480px)').matches;
          const size = Math.max(phone ? 25 : 45, Math.min(source.w / 5.1, source.h / 5.1) * 1.04);
          const target = { x: plate.x + plate.w * 0.1, y: plate.y + plate.h * 0.1, w: plate.w * 0.8, h: plate.h * 0.72 };
          return { backdrop: { x: 0, y: 0, w, h }, sourceArt: jar, source, target, targetArt: plate, size };
        },
        actions: {
          // She pretends to eat: the cookies crumble away, and the jar fills up again.
          eat(h, k) {
            if (h.scene.classList.contains('eating')) return;
            kit.sound.unlock();
            const eaten = h.things.filter(t => t.at === 'target');
            k.log({ event: 'eat', n: eaten.length });
            if (!eaten.length) return;
            h.scene.classList.add('eating');
            eaten.forEach(t => t.el.classList.add('crumbling'));
            const b = h.boxes.target;
            const crumbs = document.createElement('div');
            crumbs.className = 'crumbs';
            KM.fit(crumbs, b);
            crumbs.innerHTML = svg('0 0 100 60', range(0, 13).map(i => { const r = KM.seeded(9 + i * 5); return `<circle cx="${n(12 + r() * 76)}" cy="${n(10 + r() * 40)}" r="${n(1.2 + r() * 1.6)}" fill="#b07a40"/>`; }).join(''), 'preserveAspectRatio="none"');
            h.scene.append(crumbs);
            k.sound.tap();
            setTimeout(() => {
              eaten.forEach(t => t.el.classList.remove('crumbling'));
              h.empty();
              setTimeout(() => crumbs.remove(), 700);
              crumbs.classList.add('fade');
              h.scene.classList.remove('eating');
              k.log({ event: 'eaten' });
            }, 900);
          },
        },
      });
      return Object.assign(Object.create(handle), {
        setAmount(v) { want = v; handle.setAmount(0); },
        again: () => handle.again(),
        action: id => handle.action(id),
        destroy: () => handle.destroy(),
      });
    },
  };

  // --- 18.4c Count around the House: counting out in TK Math's rooms ---
  const room = id => {
    const place = TKRooms.places.find(p => p.id === id);
    return place.draw().replace(/class="item"/g, 'class="room-thing"').replace('<svg class="room', '<svg preserveAspectRatio="xMidYMid slice" class="room');
  };
  const scatterIn = factor => (k, box, size) => KM.scatter(k, box.w, box.h, size * factor, KM.seeded(41 + k * 3), size * factor * 1.05);
  // A patch (a rug, a table, a path) keeps a sensible shape in its area: no wider than wide times its height,
  // no taller than tall times its width.
  function clampArt(a, wide, tall) {
    const w = Math.min(a.w, a.h * wide), h = Math.min(a.h, w * tall);
    return { x: a.x + (a.w - w) / 2, y: a.y + (a.h - h) / 2, w, h };
  }
  const HOUSE = [
    { id: 'shoes', name: 'Shoes', room: 'bedroom', total: 22, want: 16, noun: 'shoes', ground: true, note: 'Bedroom: a pile of 16 shoes.', target: 'closet',
      make: i => thing(art.shoe(i), 'shoe', 'shoe'), dims: { source: [1, 0.6], target: [1, 0.6] }, sourceArt: '', spots: scatterIn(1),
      stack: (k, box, size) => C.pile(k, box, size, size * 0.6, { across: 0.72, up: 0.55 }) },
    { id: 'blocks', name: 'Blocks', room: 'livingRoom', total: 18, want: 13, noun: 'blocks', note: 'Living room: a tower of 13 blocks.', target: 'tower', tower: true,
      make: i => thing(art.toyBlock(i), 'block', 'toy-block'), sourceArt: placeArt.rug, spots: scatterIn(1),
      stack(k, box, size) {
        // Up to 14 blocks stand one on another; more than that sit a little closer, so the tower stays in view.
        const step = Math.min(size * 0.97, (box.h - size) / Math.max(1, k - 1));
        return range(0, k - 1).map(i => ({ x: box.x + box.w / 2 - size / 2 + (i % 2 ? 1 : -1) * size * 0.03, y: box.y + box.h - size - i * step, w: size, h: size }));
      } },
    { id: 'books', name: 'Books', room: 'livingRoom', total: 18, want: 14, noun: 'books', note: 'Living room: a stack of 14 books.', target: 'table',
      make: i => thing(art.book(i), 'book', 'book'), dims: { source: [0.42, 1.25], target: [1.45, 0.42] }, sourceArt: placeArt.shelf,
      // Nine books stand on each shelf.
      spots: k => range(0, k - 1).map(i => ({ fx: 0.08 + ((i % 9) + 0.5) / 9 * 0.84, fy: (i < 9 ? 0.46 : 0.95) - 0.22 })),
      stack(k, box, size) {
        const bw = size * 1.45, bh = size * 0.42, step = Math.min(bh, box.h / Math.max(k, 16));
        return range(0, k - 1).map(i => ({ x: box.x + box.w / 2 - bw / 2 + ((i * 7) % 5 - 2) * size * 0.05, y: box.y + box.h - bh - i * step, w: bw, h: bh }));
      } },
    { id: 'crayons', name: 'Crayons', room: 'kitchen', total: 24, want: 20, noun: 'crayons', note: 'Kitchen: 20 crayons in the box.', target: 'crayonBox',
      make: i => thing(art.crayon(i), 'crayon', 'crayon'), dims: { source: [1.15, 0.32], target: [0.32, 1.15] }, density: 2, sourceArt: placeArt.table, spots: scatterIn(1.15),
      stack(k, box, size) {
        // They stand in rows across the box, as many to a row as fit, each row a little lower and in front.
        const cw = size * 0.32, ch = size * 1.15, cols = Math.max(4, Math.min(12, Math.floor(box.w / (cw * 1.08)))), slot = box.w / cols;
        return range(0, k - 1).map(i => {
          const r = Math.floor(i / cols), c = i % cols;
          return { x: box.x + (c + 0.5 + (r % 2) * 0.4 - 0.2) * slot - cw / 2, y: box.y + box.h * (0.72 + Math.min(r, 3) * 0.07) - ch * 0.8, w: cw, h: ch };
        });
      } },
    { id: 'pebbles', name: 'Pebbles', room: 'park', total: 24, want: 18, noun: 'pebbles', ground: true, note: 'Park: a pile of 18 pebbles.', target: 'pile',
      make: i => thing(art.pebble(i), 'pebble', 'pebble'), dims: { source: [1, 0.7], target: [1, 0.7] }, sourceArt: placeArt.path, spots: scatterIn(1),
      stack: (k, box, size) => C.pile(k, box, size, size * 0.7, { across: 0.72, up: 0.5 }) },
    { id: 'sticks', name: 'Sticks', room: 'park', total: 24, want: 20, noun: 'sticks', ground: true, note: 'Park: a bundle of 20 sticks.', target: 'bundle',
      make: i => thing(art.stick(i), 'stick', 'stick'), dims: { source: [1.7, 0.36], target: [1.7, 0.36] }, sourceArt: '', spots: scatterIn(1.7),
      stack(k, box, size) {
        const sw = size * 1.7, sh = size * 0.36, step = Math.min(sh * 0.62, (box.h - sh) / Math.max(k, 22));
        return range(0, k - 1).map(i => ({ x: box.x + box.w / 2 - sw / 2 + ((i * 5) % 7 - 3) * size * 0.04, y: box.y + box.h - sh - i * step, w: sw, h: sh }));
      } },
    { id: 'pinecones', name: 'Pinecones', room: 'park', total: 18, want: 13, noun: 'pinecones', ground: true, note: 'Park: 13 pinecones in the basket.', target: 'basket',
      make: i => thing(art.pinecone(), 'pinecone', 'pinecone'), dims: { source: [0.9, 1], target: [0.9, 1] }, sourceArt: '', spots: scatterIn(1),
      stack: (k, box, size) => C.pile(k, box, size * 0.9, size, { across: 0.62, up: 0.3 }) },
  ];
  R['18.4c'] = {
    amounts: { label: 'Place', min: 0, max: HOUSE.length - 1, sequence: range(0, HOUSE.length - 1), names: HOUSE.map(r => r.name) },
    mount(stage, kit) {
      return KM.countOut(stage, kit, {
        className: 'around-house-out',
        rounds(i) {
          const r = HOUSE[i];
          const t = targets[r.target];
          return { ...r, kind: r.target, backdrop: `${room(r.room)}<div class="co-wash"></div>`, source: r.sourceArt, target: targetHtml(t), front: frontHtml(t), targetClass: `t-${r.target}` };
        },
        layout(w, h, spec) {
          const t = targets[spec.kind];
          const side = spec.tower || w > h * 1.05;
          const m = Math.max(8, Math.min(w, h) * 0.03);
          let sourceArea, targetArea;
          if (side) {
            const tw = spec.tower ? Math.min(w * 0.3, 200) : w * 0.44;
            sourceArea = { x: m, y: m, w: w - tw - 3 * m, h: h - 2 * m };
            targetArea = { x: w - tw - m, y: m, w: tw, h: h - 2 * m };
          } else {
            sourceArea = { x: m, y: m, w: w - 2 * m, h: h * 0.54 - m };
            targetArea = { x: m * 2, y: h * 0.56, w: w - 4 * m, h: h * 0.44 - m };
          }
          // Things that lie on the floor or the grass stay off the walls and the sky.
          if (spec.ground) { const top = side ? h * 0.3 : h * 0.12; sourceArea = { ...sourceArea, y: sourceArea.y + top, h: sourceArea.h - top }; }
          const placed = placeTarget(targetArea, t);
          // The source: a patch in its area, inset so things stay inside it.
          const sourceArt = spec.id === 'books'
            ? (() => { const bw = Math.min(sourceArea.w, sourceArea.h * 1.5); const bh = Math.min(sourceArea.h, bw * 0.75); return { x: sourceArea.x + (sourceArea.w - bw) / 2, y: sourceArea.y + (sourceArea.h - bh) / 2, w: bw, h: bh }; })()
            : (spec.sourceArt ? clampArt(sourceArea, 1.7, 0.75) : sourceArea);
          const [mw, mh] = spec.dims?.source || [1, 1];
          let size = Math.sqrt(sourceArt.w * sourceArt.h / spec.total / (mw * mh) / (spec.density || 2.3));
          size = Math.min(size, 78, Math.min(w, h) * 0.13);
          if (spec.tower) size = Math.min(size, placed.zone.h / 11.6);
          if (spec.id === 'books') size = Math.min(size, sourceArt.h * 0.44 / 1.3, sourceArt.w * 0.84 / 9 / 0.5, placed.zone.w / 1.6);
          if (spec.id === 'crayons') size = Math.min(size, placed.zone.w / 12 / 0.32);
          if (spec.id === 'sticks') size = Math.min(size, placed.zone.w / 1.75);
          // Never smaller than a finger can drag (the layout check's sizes, for a phone or an iPad).
          const phone = matchMedia('(max-width: 480px), (max-height: 480px)').matches;
          const L = phone ? 25 : 45, S = phone ? 11 : 17;
          const need = Math.max(...[spec.dims?.source || [1, 1], spec.dims?.target || [1, 1]].map(([a, b]) => Math.max(L / Math.max(a, b), S / Math.min(a, b))));
          size = Math.max(size, need);
          const inset = spec.id === 'books' ? { ...sourceArt } : { x: sourceArt.x + size * 0.4, y: sourceArt.y + size * 0.35, w: sourceArt.w - size * 0.8, h: sourceArt.h - size * 0.7 };
          return { backdrop: { x: 0, y: 0, w, h }, sourceArt, source: inset, target: placed.zone, targetArt: placed.art, size };
        },
      });
    },
  };
})();
