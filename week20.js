/* Week 20 (Unit 6), the parts reused from earlier units: Number Relay with the adult's calls (20.1a, as 6.2a),
   the Shape Scavenger Hunt with a Shape setting (20.3a, Unit 2's hunts in TK Math's places) and Addition Word
   Problems on the double ten-frame's top frame with the card equation (20.4a, as Unit 5). The double
   ten-frame parts are in teens.js, the dimes in dimes.js and the workbook pages in pagesU6.js. */
(() => {
  const R = KM.registry;

  // --- 20.1a Number Relay: cards 0 to 10 in the living room; five is called first, then the rest ---
  const RELAY_REST = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10];
  R['20.1a'] = {
    rounds: true,
    mount: (stage, kit) => KM.relay(stage, kit, { seed: 201, called: deal => KM.guideOrder(5, RELAY_REST, 201 + deal * 13) }),
  };

  // --- 20.3a Shape Scavenger Hunt: the places, and a Shape to look for ---
  const SHAPES = [['circle', 'Circle'], ['square', 'Square'], ['rectangle', 'Rectangle'], ['triangle', 'Triangle']];
  R['20.3a'] = {
    amounts: { label: 'Place', min: 0, max: 4, sequence: [0, 1, 2, 3, 4], names: TKRooms.places.map(p => p.name) },
    settings: [{ id: 'shape', label: 'Shape', choices: SHAPES, value: 'circle', store: false }],
    mount(stage, kit) {
      let kind = 'circle', place = 0, hunt = null;
      // A hunt looks for one kind of shape, so a new Shape opens the same place again with the new kind.
      function open() {
        hunt?.destroy();
        hunt = KM.shapeHunt(stage, kit, { kind });
        hunt.setAmount(place);
      }
      open();
      return {
        setAmount(v) { place = v ?? 0; hunt.setAmount(place); },
        setting(id, v) { if (id === 'shape' && v !== kind) { kind = v; open(); kit.log({ event: 'hunt-shape', kind }); } },
        again() { hunt.again(); },
        destroy() { hunt.destroy(); },
        get place() { return hunt.place; },
        get kind() { return kind; },
        marks: type => hunt.marks(type),
      };
    },
  };

  // --- 20.4a Addition Word Problems: blocks on the top frame of the double ten-frame, and the equation ---
  // Each story: the first group, the second group (Guide pp. 268-269).
  const STORIES = [[3, 4], [5, 5], [4, 2]];
  R['20.4a'] = {
    amounts: { label: 'Story', values: [0, 1, 2], sequence: [0, 1, 2], names: ['Chipmunks', 'Sticks', 'Tadpoles'] },
    mount(stage, kit) {
      const scene = KM.makeScene(stage, 'join-table story-frames');
      const check = KM.checkButton();
      const row = KM.buttonRow(scene, [check]);
      const mat = KM.surface(scene, 'join-mat');
      // The top frame takes her blocks from the maple and walnut piles; the bottom frame stays empty.
      const bf = KM.blockFrame(scene, kit, { className: 'story-top', label: 'top ten-frame' });
      const bottom = KM.tenFrame('story-bottom');
      bottom.setAttribute('aria-label', 'bottom ten-frame');
      scene.append(bottom);
      const eq = KM.equationRow(scene, kit, { slots: ['n', '+', 'n', '=', 'n'], signs: ['+', '='] });
      let story = 0;
      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
        const trayH = Math.max(56, Math.min(h * 0.17, 120));
        const rowH = Math.max(76, Math.min(h * 0.25, 150));
        const framesH = h - trayH - rowH - 24;
        const cell = Math.max(16, Math.min(w / 13.4, framesH / 3.1, 64));
        // Room above the top frame for Check's numbers, which sit over the rings, clear of the bottom frame.
        const top = Math.max(Math.min(70, cell * 1.3), (framesH - cell * 2.8) / 2);
        KM.fit(mat, { x: 0, y: 0, w, h: h - trayH - 8 });
        bf.place({ x: 0, y: top, w, h: cell * 1.3 });
        // The bottom frame under the top one, the same size, with the book's small gap.
        bottom.style.setProperty('--cell', getComputedStyle(bf.frame).getPropertyValue('--cell'));
        const s = scene.getBoundingClientRect(), f = bf.frame.getBoundingClientRect();
        Object.assign(bottom.style, { left: f.left - s.left + 'px', top: f.bottom - s.top + cell * 0.22 + 'px' });
        eq.place({ x: w * 0.03, y: h - trayH - rowH - 8, w: w * 0.94, h: rowH }, { x: Math.max(0, (w - Math.min(w, 900)) / 2), y: h - trayH, w: Math.min(w, 900), h: trayH });
      }
      function build(v) {
        story = v ?? 0;
        bf.clear();
        eq.clear();
        KM.clearReveal(scene);
        layout();
        kit.log({ event: 'story', story, groups: STORIES[story] });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const [a, b] = STORIES[story];
        const blocks = bf.blocks();
        const maple = blocks.filter(x => x.dataset.tone !== 'walnut'), walnut = blocks.filter(x => x.dataset.tone === 'walnut');
        const groups = [];
        if (maple.length) groups.push({ els: maple, n: maple.length, tone: 0 });
        if (walnut.length) groups.push({ els: walnut, n: walnut.length, tone: 1 });
        if (groups.length) {
          const layer = KM.reveal(scene, groups, kit);
          // Each group's number goes above its ring, so the empty bottom frame stays clear.
          const rings = [...layer.querySelectorAll('.reveal-ring')], nums = [...layer.querySelectorAll('.reveal-num')];
          nums.forEach((num, i) => { num.style.top = Math.max(0, parseFloat(rings[i].style.top) - num.offsetHeight - 6) + 'px'; });
        } else KM.clearReveal(scene);
        eq.check([a, '+', b, '=', a + b]);
        kit.sound.tap();
        kit.log({ event: 'story-check', story, maple: maple.length, walnut: walnut.length, row: eq.values() });
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      build(0);
      return {
        setAmount: build,
        again() { build(story); },
        destroy() { observer.disconnect(); scene.remove(); },
        bf, eq,
        get story() { return STORIES[story]; },
      };
    },
  };
})();
