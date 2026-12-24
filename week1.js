/* Week 1, Numbers 1-4: Lessons 1.1 to 1.4. */
(() => {
  const R = KM.registry;

  // --- 1.1a Introduce 1: one toy she can move anywhere ---
  function oneToy(stage, kit) {
    const scene = KM.makeScene(stage, 'one-toy');
    const area = KM.board(scene);
    const check = KM.checkButton();
    KM.buttonRow(scene, [check]);
    let toy = null;
    let index = 0;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight;
      const rowH = scene.querySelector('.child-row').offsetHeight + 16;
      area.zones.mat = { x: 0, y: 0, w, h: h - rowH };
      area.relayout();
    }
    function build(i) {
      index = i;
      KM.clearReveal(scene);
      area.clear();
      const size = () => {
        const m = area.zones.mat;
        const s = Math.max(72, Math.min(200, m.w * 0.3, m.h * 0.45));
        return { w: s, h: s };
      };
      toy = { el: KM.svgPiece(TKToys.svg(i), TKToys.names[i % TKToys.count], 'toy-piece'), size, zone: 'mat', fx: 0.5, fy: 0.5 };
      area.add(toy);
      KM.draggable(toy, scene, kit, {
        drop(piece, point) {
          if (point) {
            const { fx, fy } = area.fraction(point, 'mat', piece);
            area.place(piece, 'mat', fx, fy);
            kit.sound.tap();
            kit.log({ event: 'moved', fx: Math.round(fx * 100), fy: Math.round(fy * 100) });
          } else area.relayout();
        },
      });
      kit.log({ event: 'toy', name: TKToys.names[i % TKToys.count] });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      KM.reveal(scene, [{ els: [toy.el], n: 1 }], kit);
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount: build,
      again() { build(index); },
      destroy() { observer.disconnect(); scene.remove(); },
    };
  }

  R['1.1a'] = {
    amounts: { label: 'Toy', min: 0, max: 9, sequence: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], names: TKToys.names.map(name => name.replace(/^wooden /, '')) },
    mount: oneToy,
  };

  // --- 1.1b Find Groups of 1 and 1.2b Find Pairs: TK Math's drawn places ---
  // She taps a group; Check rings the place's group of the size the part looks for.
  function places(size) {
    return function mount(stage, kit) {
      const scene = KM.makeScene(stage, 'places');
      const frame = document.createElement('div');
      frame.className = 'room-frame';
      scene.append(frame);
      const check = KM.checkButton();
      KM.buttonRow(scene, [check]);
      let groups = {};
      let place = 0;

      function layout() {
        const w = scene.clientWidth, h = scene.clientHeight - scene.querySelector('.child-row').offsetHeight - 14;
        const fw = Math.min(w, h * 4 / 3);
        Object.assign(frame.style, { width: fw + 'px', height: fw * 0.75 + 'px', left: (w - fw) / 2 + 'px', top: Math.max(0, (h - fw * 0.75) / 2) + 'px' });
      }
      function show(index) {
        place = index;
        KM.clearReveal(scene);
        frame.innerHTML = TKRooms.places[index].draw();
        const svg = frame.querySelector('svg');
        groups = {};
        const boxes = {};
        svg.querySelectorAll('.item').forEach(item => {
          const name = item.dataset.group;
          item.setAttribute('aria-label', TKRooms.one[name] || name);
          (groups[name] ||= []).push(item);
          const b = item.getBBox();
          const box = boxes[name];
          boxes[name] = box
            ? { x0: Math.min(box.x0, b.x), y0: Math.min(box.y0, b.y), x1: Math.max(box.x1, b.x + b.width), y1: Math.max(box.y1, b.y + b.height) }
            : { x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height };
        });
        const hits = document.createElementNS(KM.SVG, 'g');
        Object.entries(boxes)
          .sort(([, a], [, b]) => (b.x1 - b.x0) * (b.y1 - b.y0) - (a.x1 - a.x0) * (a.y1 - a.y0))
          .forEach(([name, b]) => {
            const rect = document.createElementNS(KM.SVG, 'rect');
            const pad = 14;
            const w = Math.max(b.x1 - b.x0 + 2 * pad, 72), h = Math.max(b.y1 - b.y0 + 2 * pad, 72);
            Object.entries({ x: (b.x0 + b.x1 - w) / 2, y: (b.y0 + b.y1 - h) / 2, width: w, height: h, class: 'hit', role: 'button', 'aria-label': name })
              .forEach(([k, v]) => rect.setAttribute(k, v));
            rect.dataset.group = name;
            rect.addEventListener('click', () => pick(name));
            hits.append(rect);
          });
        svg.append(hits);
        kit.log({ event: 'room', place: TKRooms.places[index].id, groups: Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.length])) });
      }
      function pick(name) {
        kit.sound.unlock();
        KM.clearReveal(scene);
        frame.querySelectorAll('.item').forEach(item => item.classList.toggle('picked', item.dataset.group === name));
        kit.sound.tap();
        kit.log({ event: 'pick', group: name, count: groups[name].length });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        const name = Object.keys(groups).find(key => groups[key].length === size);
        KM.reveal(scene, [{ els: groups[name], n: size }], kit);
        kit.sound.tap();
      });
      const observer = KM.watchSize(scene, layout);
      layout();
      return {
        setAmount: show,
        again() { show(place); },
        destroy() { observer.disconnect(); scene.remove(); },
      };
    };
  }
  const placeNames = TKRooms.places.map(p => p.name);
  R['1.1b'] = { amounts: { label: 'Place', min: 0, max: 4, sequence: [0, 1, 2, 3, 4], names: placeNames }, mount: places(1) };

  // --- Workbook pages ---
  R['1.1c'] = KMPage.definition(1, '1.1');

  // --- 1.2a Introduce 2: a pair of shoes, apart, that she brings together ---
  const shoeEl = flip => KM.svgPiece(`<svg viewBox="0 0 160 112">${KMArt.shoe(flip).html}</svg>`, flip ? 'left shoe' : 'right shoe', 'thing shoe');
  R['1.2a'] = {
    mount: (stage, kit) => KM.arrange(stage, kit, {
      className: 'pair-of-shoes',
      pieces: () => [
        { el: shoeEl(true), kind: 'shoe', fx: 0.2, fy: 0.55, w: 0.34, h: 0.24 },
        { el: shoeEl(false), kind: 'shoe', fx: 0.8, fy: 0.4, w: 0.34, h: 0.24 },
      ],
      check: pieces => [{ els: pieces.map(p => p.el), n: 2 }],
    }),
  };

  // --- 1.2b Find Pairs: the same places, looking for the group of two ---
  R['1.2b'] = { amounts: { label: 'Place', min: 0, max: 4, sequence: [0, 1, 2, 3, 4], names: placeNames }, mount: places(2) };
  R['1.2c'] = KMPage.definition(2, '1.2');

  // --- 1.3a Hidden Counters: one or two blocks under paper, for a quick look ---
  R['1.3a'] = {
    amounts: { label: 'Blocks', min: 1, max: 2, sequence: KM.guideOrder(2, [1, 2, 1, 1, 2, 1, 2], 13) },
    settings: [KM.peekSetting],
    actions: [{ id: 'peek', label: 'Peek' }],
    mount: (stage, kit, { settings }) => KM.flash(stage, kit, { settings, draw: KM.blockCluster }),
  };

  // --- 1.3b Introduce 3: three blocks in a line, to move into new shapes ---
  const line = (n, tone = 'maple', y = 0.5) => Array.from({ length: n }, (_, i) => ({
    el: KM.block(tone), kind: 'block', fx: 0.5 + (i - (n - 1) / 2) * 0.17, fy: y, w: 0.15, h: 0.15,
  }));
  R['1.3b'] = {
    mount: (stage, kit) => KM.arrange(stage, kit, {
      className: 'three-blocks', pieces: () => line(3),
      check: pieces => [{ els: pieces.map(p => p.el), n: 3 }],
    }),
  };

  // --- 1.3c Collect Groups of 3: things on the park lawn, a cloth bag, then sorting ---
  const parkKinds = [['acorn', 'acorns', 5], ['leaf', 'leaves', 4], ['pinecone', 'pinecones', 4], ['stick', 'sticks', 4]];
  const parkThing = kind => KM.svgPiece(`<svg viewBox="0 0 100 100">${KMArt.park[kind]}</svg>`, kind, `thing park-thing ${kind}`);
  function collect(stage, kit) {
    const scene = KM.makeScene(stage, 'collect');
    const backdrop = document.createElement('div');
    backdrop.className = 'park-backdrop';
    backdrop.innerHTML = TKRooms.places.find(p => p.id === 'park').draw();
    backdrop.querySelectorAll('.item').forEach(item => item.removeAttribute('class'));
    scene.append(backdrop);
    const bag = document.createElement('div');
    bag.className = 'cloth-bag';
    bag.setAttribute('role', 'img');
    bag.innerHTML = `<svg viewBox="0 0 160 160">${KMArt.clothBag()}</svg><span class="bag-count" aria-hidden="true"></span>`;
    scene.append(bag);
    const area = KM.board(scene);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let things = [];
    let emptied = false;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const pw = Math.min(w, h * 4 / 3), ph = pw * 0.75;
      const frame = { x: (w - pw) / 2, y: Math.max(0, (h - ph) / 2), w: pw, h: ph };
      KM.fit(backdrop, frame);
      const bagSize = Math.min(pw * 0.26, ph * 0.36);
      KM.fit(bag, { x: frame.x + frame.w - bagSize - frame.w * 0.03, y: frame.y + frame.h - bagSize - frame.h * 0.03, w: bagSize, h: bagSize });
      // The lawn: the lower part of the picture, left of the bag.
      const inset = Math.max(frame.w * 0.03, 16);
      area.zones.lawn = { x: frame.x + inset, y: frame.y + frame.h * 0.6, w: frame.w - inset * 2 - bagSize, h: frame.h * 0.4 - inset };
      area.zones.bag = { x: frame.x + frame.w - bagSize - frame.w * 0.03, y: frame.y + frame.h - bagSize - frame.h * 0.03, w: bagSize, h: bagSize };
      area.relayout();
    }
    const thingSize = zone => {
      const lawn = area.zones.lawn;
      const s = Math.max(KM.least(34), Math.min(78, lawn.h * 0.3, lawn.w * 0.12));
      return { w: s, h: s };
    };
    function inBag() { return things.filter(t => t.zone === 'bag'); }
    function syncBag() {
      const n = inBag().length;
      bag.setAttribute('aria-label', `cloth bag with ${n} things`);
      bag.classList.toggle('full', n > 0);
    }
    function build() {
      KM.clearReveal(scene);
      area.clear();
      emptied = false;
      const rand = KM.seeded(5);
      const total = parkKinds.reduce((sum, k) => sum + k[2], 0);
      layout();
      const lawn = area.zones.lawn;
      const spots = KM.scatter(total, lawn.w, lawn.h, thingSize().w, rand, thingSize().w * 1.05);
      const kinds = parkKinds.flatMap(([kind, , count]) => Array(count).fill(kind));
      things = KM.shuffle(kinds, rand).map((kind, i) => {
        const thing = { el: parkThing(kind), kind, zone: 'lawn', fx: spots[i].fx, fy: spots[i].fy, size: thingSize };
        thing.el.style.transform = `rotate(${Math.round((rand() - 0.5) * 50)}deg)`;
        area.add(thing);
        KM.draggable(thing, scene, kit, {
          can: t => t.zone !== 'bag',
          drop(t, point) {
            if (point && area.inside(point, area.zones.bag, 10) && !emptied) {
              area.place(t, 'bag', 0.5, 0.55);
              t.el.classList.add('in-bag');
              kit.sound.tap();
              bag.classList.remove('bump');
              void bag.offsetWidth;
              bag.classList.add('bump');
              kit.log({ event: 'bagged', kind: t.kind, inBag: inBag().length });
              syncBag();
            } else if (point) {
              const { fx, fy } = area.fraction(point, 'lawn', t);
              area.place(t, 'lawn', fx, fy);
              kit.sound.tap();
              kit.log({ event: 'moved', kind: t.kind, fx: Math.round(fx * 100), fy: Math.round(fy * 100) });
            } else area.relayout();
          },
        });
        return thing;
      });
      syncBag();
      scene.classList.remove('emptied');
    }
    // Empty the bag: what she collected tumbles out near the bag, and what she left on the lawn fades.
    function empty() {
      const bagged = inBag();
      if (!bagged.length) return;
      emptied = true;
      scene.classList.add('emptied');
      things.filter(t => t.zone === 'lawn').forEach(t => { t.el.classList.add('left-behind'); });
      const rand = KM.seeded(bagged.length + 3);
      const lawn = area.zones.lawn;
      const spots = KM.scatter(bagged.length, lawn.w, lawn.h, thingSize().w, rand, thingSize().w * 1.1);
      bagged.forEach((t, i) => {
        t.el.classList.remove('in-bag');
        t.el.classList.add('collected');
        area.place(t, 'lawn', spots[i].fx, spots[i].fy);
      });
      things = things.filter(t => !t.el.classList.contains('left-behind')).concat(things.filter(t => t.el.classList.contains('left-behind')));
      things.filter(t => t.el.classList.contains('left-behind')).forEach(t => t.el.classList.add('gone'));
      syncBag();
      kit.sound.tap();
      kit.log({ event: 'emptied', n: bagged.length, kinds: Object.fromEntries(parkKinds.map(([k]) => [k, bagged.filter(t => t.kind === k).length])) });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (!emptied) {
        const n = inBag().length;
        KM.reveal(scene, [{ els: [bag], n }], kit);
      } else {
        const groups = parkKinds.map(([kind]) => things.filter(t => t.kind === kind && t.el.classList.contains('collected')))
          .filter(list => list.length).map((list, i) => ({ els: list.map(t => t.el), n: list.length, tone: i % 2 }));
        KM.reveal(scene, groups, kit);
      }
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    build();
    return {
      setAmount() {},
      again: build,
      action(id) { if (id === 'empty') empty(); },
      destroy() { observer.disconnect(); scene.remove(); },
      get things() { return things; },
    };
  }
  R['1.3c'] = { actions: [{ id: 'empty', label: 'Empty the bag' }], mount: collect };

  // --- 1.3d Make a Collage: things from the park stay where she puts them on the paper ---
  function collage(stage, kit) {
    const scene = KM.makeScene(stage, 'collage');
    const sheet = document.createElement('div');
    sheet.className = 'construction-paper';
    sheet.setAttribute('role', 'img');
    sheet.setAttribute('aria-label', 'construction paper');
    scene.append(sheet);
    const tray = document.createElement('div');
    tray.className = 'collage-tray';
    tray.setAttribute('aria-hidden', 'true');
    scene.append(tray);
    const area = KM.board(scene);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let things = [];

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const wide = w > h * 1.1;
      const paper = wide ? { x: 0, y: 0, w: w * 0.66, h } : { x: 0, y: 0, w, h: h * 0.64 };
      const trayBox = wide ? { x: w * 0.69, y: 0, w: w * 0.31, h } : { x: 0, y: h * 0.67, w, h: h * 0.33 };
      KM.fit(sheet, paper);
      KM.fit(tray, trayBox);
      area.zones.paper = paper;
      area.zones.tray = trayBox;
      area.relayout();
    }
    const size = zone => {
      const t = area.zones.tray;
      // Three of each kind: in a column tray, four rows of three; in a wide tray, four columns of three.
      const column = t.w < t.h;
      const s = Math.max(36, Math.min(84, column ? Math.min(t.w / 3, t.h / 4) * 0.72 : Math.min(t.w / 4, t.h / 3) * 0.72));
      return { w: s, h: s };
    };
    function build() {
      KM.clearReveal(scene);
      area.clear();
      layout();
      const kinds = ['acorn', 'leaf', 'pinecone', 'stick'];
      const wide = area.zones.tray.w < area.zones.tray.h;
      things = kinds.flatMap((kind, k) => [0, 1, 2].map(i => {
        const thing = { el: parkThing(kind), kind, zone: 'tray', size,
          fx: wide ? 0.2 + i * 0.3 : 0.125 + k * 0.25, fy: wide ? 0.12 + k * 0.25 : 0.2 + i * 0.3 };
        area.add(thing);
        KM.draggable(thing, scene, kit, {
          can: t => t.zone === 'tray',
          drop(t, point) {
            if (point && area.inside(point, area.zones.paper, -10)) {
              const { fx, fy } = area.fraction(point, 'paper', t);
              area.place(t, 'paper', fx, fy);
              t.el.classList.add('glued');
              t.el.style.transform = `rotate(${Math.round((Math.random() - 0.5) * 30)}deg)`;
              kit.sound.tap();
              kit.log({ event: 'glued', kind: t.kind });
            } else area.relayout();
          },
        });
        return thing;
      }));
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const groups = ['acorn', 'leaf', 'pinecone', 'stick'].map(kind => things.filter(t => t.kind === kind && t.zone === 'paper'))
        .filter(list => list.length).map((list, i) => ({ els: list.map(t => t.el), n: list.length, tone: i % 2 }));
      KM.reveal(scene, groups, kit);
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    build();
    return { setAmount() {}, again: build, destroy() { observer.disconnect(); scene.remove(); }, get things() { return things; } };
  }
  R['1.3d'] = { mount: collage };
  R['1.3e'] = KMPage.definition(3, '1.3');

  // --- 1.4a Fast Fingers: a direction card ---
  R['1.4a'] = { icon: 'fingers' };

  // --- 1.4b Introduce the Number 4: four blocks as two pairs, and a dog with two pairs of legs ---
  R['1.4b'] = {
    mount: (stage, kit) => KM.arrange(stage, kit, {
      className: 'four-blocks',
      pieces: () => [0, 1, 2, 3].map(i => ({ el: KM.block('maple'), kind: 'block', fx: 0.2 + i * 0.15 + (i > 1 ? 0.08 : 0), fy: 0.5, w: 0.2, h: 0.2 })),
      extra(scene, area, kit) {
        const dog = document.createElement('div');
        dog.className = 'pull-dog';
        dog.setAttribute('role', 'img');
        dog.setAttribute('aria-label', 'wooden dog');
        const art = KMArt.dog();
        dog.innerHTML = `<svg viewBox="0 0 ${art.w} ${art.h}">${art.html}</svg>`;
        scene.append(dog);
        dog.querySelectorAll('.leg').forEach(leg => {
          leg.setAttribute('role', 'button');
          leg.setAttribute('aria-label', `${leg.dataset.pair} leg`);
          leg.addEventListener('click', () => {
            KM.clearReveal(scene);
            const pair = leg.dataset.pair;
            dog.querySelectorAll(`.leg[data-pair="${pair}"]`).forEach(l => l.classList.add('lit'));
            dog.querySelectorAll(`.leg:not([data-pair="${pair}"])`).forEach(l => l.classList.remove('lit'));
            kit.sound.unlock();
            kit.sound.tap();
            kit.log({ event: 'leg-pair', pair });
          });
        });
        return {
          dog,
          layout(w, h, area) {
            const wide = w > h * 1.15;
            const mat = wide ? { x: 0, y: 0, w: w * 0.58, h } : { x: 0, y: 0, w, h: h * 0.55 };
            const room = wide ? { x: w * 0.6, y: 0, w: w * 0.4, h } : { x: 0, y: h * 0.57, w, h: h * 0.43 };
            area.zones.mat = mat;
            const dw = Math.min(room.w * 0.95, room.h * 0.95 * 270 / 172);
            KM.fit(dog, { x: room.x + (room.w - dw) / 2, y: room.y + (room.h - dw * 172 / 270) / 2, w: dw, h: dw * 172 / 270 });
          },
          reset() { dog.querySelectorAll('.leg').forEach(l => l.classList.remove('lit')); },
        };
      },
      check(pieces, scene, more) {
        more.dog.querySelectorAll('.leg').forEach(l => l.classList.add('lit'));
        const pairs = KM.nearestPairs(pieces.map(p => p.el));
        return [...pairs.map((els, i) => ({ els, tone: i })), { els: pieces.map(p => p.el), n: 4 }];
      },
    }),
  };

  // --- 1.4c Fold Paper into 4 Rectangles ---
  function foldPaper(stage, kit) {
    const scene = KM.makeScene(stage, 'fold-paper');
    const sheet = document.createElement('div');
    sheet.className = 'fold-sheet';
    sheet.innerHTML = '<div class="fold-face"></div><i class="crease across"></i><i class="crease down"></i>'
      + [0, 1, 2, 3].map(i => `<button type="button" class="rect" data-i="${i}" aria-label="rectangle ${i + 1}" disabled></button>`).join('');
    scene.append(sheet);
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const rects = [...sheet.querySelectorAll('.rect')];
    let pairs = [];
    let pending = null;
    let folded = false;
    let busy = false;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 16;
      const sw = Math.min(w * 0.86, h * 0.9 * 1.3), sh = sw / 1.3;
      KM.fit(sheet, { x: (w - sw) / 2, y: (h - sh) / 2, w: sw, h: sh });
    }
    function sync() {
      rects.forEach(r => {
        const pair = pairs.findIndex(p => p.includes(Number(r.dataset.i)));
        r.className = 'rect' + (pair >= 0 ? ` pair-${pair}` : '') + (pending === Number(r.dataset.i) ? ' pending' : '');
        r.disabled = !folded;
      });
    }
    function clearPairs() { pairs = []; pending = null; KM.clearReveal(scene); sync(); }
    async function fold() {
      if (busy) return;
      busy = true;
      clearPairs();
      const step = 650 / kit.drawPace();
      sheet.style.setProperty('--fold', step + 'ms');
      sheet.classList.add('fold-1');
      kit.log({ event: 'fold', step: 1 });
      await KM.wait(step + 150 / kit.drawPace());
      sheet.classList.add('fold-2');
      kit.log({ event: 'fold', step: 2 });
      await KM.wait(step + 400 / kit.drawPace());
      sheet.classList.remove('fold-2');
      await KM.wait(step);
      sheet.classList.remove('fold-1');
      await KM.wait(step);
      folded = true;
      sheet.classList.add('creased');
      sync();
      kit.log({ event: 'unfolded', rectangles: 4 });
      busy = false;
    }
    rects.forEach(r => r.addEventListener('click', () => {
      kit.sound.unlock();
      KM.clearReveal(scene);
      const i = Number(r.dataset.i);
      if (pairs.some(p => p.includes(i))) {
        pairs = pairs.filter(p => !p.includes(i));
      } else if (pending === null) {
        pending = i;
      } else if (pending === i) {
        pending = null;
      } else {
        pairs.push([pending, i]);
        pending = null;
        kit.log({ event: 'paired', pair: pairs[pairs.length - 1] });
      }
      kit.sound.tap();
      sync();
    }));
    check.addEventListener('click', () => {
      kit.sound.unlock();
      if (!folded) {
        KM.reveal(scene, [{ els: [sheet], n: 1 }], kit);
        return;
      }
      // Her pairs, or, before she has made two, top and bottom.
      const shown = pairs.length === 2 ? pairs : [[0, 1], [2, 3]];
      KM.reveal(scene, [...shown.map((p, i) => ({ els: p.map(j => rects[j]), tone: i })), { els: [sheet], n: 4 }], kit);
      kit.sound.tap();
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    sync();
    return {
      setAmount() {},
      again: clearPairs,
      action(id) { if (id === 'fold') fold(); },
      destroy() { observer.disconnect(); scene.remove(); },
      get pairs() { return pairs; },
      get folded() { return folded; },
    };
  }
  R['1.4c'] = { actions: [{ id: 'fold', label: 'Fold' }], mount: foldPaper };
  R['1.4d'] = KMPage.definition(4, '1.4');

  KM.places = places;
})();
