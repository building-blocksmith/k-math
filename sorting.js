/* Sorting and "Which One Doesn't Belong?", first used in Unit 2 (5.1 and 5.2) and open to later sorts.

   KM.sortMat: things in a jumbled pile on the mat and two or three linen spots below it. She drags each
   thing into a spot, where it settles neatly beside the others, and can drag it out again. Sort by (a
   setting) says what Check expects; Mix up slides everything back into the pile. Check rings each spot
   with how many it holds and, where the sort is clear-cut (color, type, material), makes a thing that
   differs from most of its spot glow softly. A sort can offer an extra spot she taps to use (a "medium"
   pile for sizes).

   KM.oddOne: four things in a row. A tap slides one a little apart, and a second tap brings it back.
   Check rings the three that belong and slides the book's odd one apart if it isn't already.
   Rounds come from data; the amount picker chooses the round. A long thing with upright: true stands on
   its end, so four fit across the mat at a good size.

   A thing is { id, html (SVG markup for its box), w, h (its box in units), label, ...attributes }. */
(() => {
  KM.sortMat = function sortMat(stage, kit, { things, sorts, sort: first, className = '' }) {
    const scene = KM.makeScene(stage, `sort-mat ${className}`.trim());
    const area = KM.board(scene);
    const pileBed = KM.surface(scene, 'sort-pile');
    const spotEls = [0, 1, 2].map(i => {
      const spot = document.createElement('div');
      spot.className = 'sort-spot';
      spot.dataset.spot = i;
      spot.setAttribute('aria-label', `spot ${i + 1}`);
      spot.addEventListener('click', () => {
        // The extra spot waits, faint, until someone taps it or drops something on it.
        if (i >= current().spots && !extraOn && current().extra) {
          kit.sound.unlock();
          extraOn = true;
          layout();
          kit.sound.tap();
          kit.log({ event: 'extra-spot' });
        }
      });
      scene.append(spot);
      return spot;
    });
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let sortId = first || Object.keys(sorts)[0];
    let extraOn = false;
    let unit = 40;
    let mixes = 0;
    const current = () => sorts[sortId];
    const spotCount = () => current().spots + (current().extra && extraOn ? 1 : 0);

    const pieces = things.map((thing, i) => {
      const el = KM.svgPiece(`<svg viewBox="0 0 ${thing.box[0]} ${thing.box[1]}" aria-hidden="true">${thing.html}</svg>`, thing.label, 'sort-thing');
      el.dataset.id = thing.id;
      const piece = { el, thing, zone: 'pile', fx: 0.5, fy: 0.5, order: i, tilt: 0,
        size: () => ({ w: thing.w * unit, h: thing.h * unit }) };
      area.add(piece);
      KM.draggable(piece, scene, kit, {
        pick: () => { pieces.forEach(p => p.el.classList.remove('differs')); setTilt(piece, 0); },
        drop(p, point, cancelled) {
          const names = Array.from({ length: spotCount() }, (_, s) => `spot${s}`);
          if (current().extra && !extraOn && point && area.inside(point, area.zones.spot2 || null, 4)) {
            extraOn = true;
            names.push('spot2');
          }
          const zone = !cancelled && point ? area.zoneAt(point, names, unit * 0.3) || (area.inside(point, area.zones.pile, unit * 0.3) ? 'pile' : null) : null;
          const from = p.zone;
          if (zone === 'pile') {
            const { fx, fy } = area.fraction(point, 'pile', p);
            Object.assign(p, { zone: 'pile', fx, fy });
            p.tilt = p.tilt || 0;
          } else if (zone) {
            p.zone = zone;
            p.order = 100 + kit_order();
          }
          if (zone) {
            kit.sound.tap();
            kit.log({ event: 'sorted', id: p.thing.id, zone });
          }
          if (zone !== from && from !== 'pile') arrange(from);
          if (zone && zone !== 'pile') arrange(zone);
          layout();
        },
      });
      return piece;
    });
    let orderSeq = 0;
    function kit_order() { orderSeq += 1; return orderSeq; }
    function setTilt(piece, deg) {
      piece.el.style.setProperty('--tilt', deg + 'deg');
    }

    // Things in a spot sit side by side (tall things) or one above another (long things), in the order she
    // put them there.
    function arrange(zone) {
      const list = pieces.filter(p => p.zone === zone).sort((a, b) => a.order - b.order);
      const box = area.zones[zone];
      if (!box) return;
      list.forEach((p, i) => {
        const long = p.thing.w > p.thing.h;
        const n = list.length;
        if (long) {
          const step = Math.min(p.thing.h * unit * 1.08, (box.h - p.thing.h * unit) / Math.max(1, n - 1));
          const top = box.h / 2 - step * (n - 1) / 2;
          area.place(p, zone, 0.5, (top + step * i) / box.h);
        } else {
          const step = Math.min(p.thing.w * unit * 0.72, (box.w - p.thing.w * unit) / Math.max(1, n - 1));
          const left = box.w / 2 - step * (n - 1) / 2;
          area.place(p, zone, (left + step * i) / box.w, 0.5);
        }
        setTilt(p, 0);
      });
    }

    function layout() {
      // Check's numbers go just below the spots, so the spots leave them room above the child's buttons.
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14 - Math.min(84, scene.clientHeight * 0.11);
      if (!W) return;
      const count = Math.max(spotCount(), current().spots + (current().extra ? 1 : 0));
      const long = things[0].w > things[0].h;
      // A spot holds up to five things; the pile above holds them all, loosely.
      const tall = Math.max(...things.map(t => t.h)), wide = Math.max(...things.map(t => t.w));
      const spotUnitsW = long ? wide * 1.1 : wide * 0.72 * 4 + wide;
      const spotUnitsH = long ? things[0].h * 1.08 * 3 + 0.4 : tall * 1.06;
      const gap = Math.min(18, W * 0.02);
      const spotsH = H * (long ? 0.46 : 0.5);
      unit = Math.min((W - gap * (count + 1)) / count / spotUnitsW, (spotsH - 8) / spotUnitsH, (H - spotsH) / (tall * 1.15), 90);
      const spotW = Math.min(spotUnitsW * unit * 1.08, (W - gap * (count + 1)) / count), spotH = spotUnitsH * unit + 8;
      const total = count * spotW + (count - 1) * gap;
      spotEls.forEach((spot, i) => {
        const on = i < count;
        spot.hidden = !on;
        spot.classList.toggle('optional', i >= current().spots && !extraOn);
        const box = { x: (W - total) / 2 + i * (spotW + gap), y: H - spotH, w: spotW, h: spotH };
        if (on) {
          KM.fit(spot, box);
          area.zones[`spot${i}`] = box;
        } else delete area.zones[`spot${i}`];
      });
      const pile = { x: W * 0.06, y: 0, w: W * 0.88, h: H - spotH - 10 };
      area.zones.pile = pile;
      KM.fit(pileBed, pile);
      // Anything in a spot that has gone goes back to the pile.
      pieces.forEach(p => { if (p.zone !== 'pile' && !area.zones[p.zone]) { p.zone = 'pile'; } });
      Array.from({ length: count }, (_, i) => arrange(`spot${i}`));
      area.relayout();
    }

    // The jumbled pile: each thing at its own spot and slant, a little overlapping, the same for each Mix up.
    function mix() {
      mixes += 1;
      const rand = KM.seeded(mixes * 17 + things.length);
      const order = KM.shuffle(pieces, rand);
      const cols = Math.ceil(Math.sqrt(order.length * 1.6));
      order.forEach((p, i) => {
        const col = i % cols, rowIndex = Math.floor(i / cols), rows = Math.ceil(order.length / cols);
        Object.assign(p, {
          zone: 'pile', order: i,
          fx: Math.min(0.9, Math.max(0.1, (col + 0.5) / cols + (rand() - 0.5) * 0.12)),
          fy: Math.min(0.85, Math.max(0.15, (rowIndex + 0.5) / rows + (rand() - 0.5) * 0.18)),
        });
        setTilt(p, Math.round((rand() - 0.5) * 50));
        p.el.style.zIndex = '';
      });
      pieces.forEach(p => p.el.classList.remove('differs'));
      KM.clearReveal(scene);
      extraOn = false;
      layout();
      kit.log({ event: 'mix', n: pieces.length });
    }

    check.addEventListener('click', () => {
      kit.sound.unlock();
      const groups = [];
      pieces.forEach(p => p.el.classList.remove('differs'));
      for (let i = 0; i < spotCount(); i += 1) {
        const inSpot = pieces.filter(p => p.zone === `spot${i}`);
        if (!inSpot.length) continue;
        groups.push({ els: inSpot.map(p => p.el), n: inSpot.length, tone: i % 2 });
        if (current().clear) {
          const tally = {};
          inSpot.forEach(p => { const v = current().by(p.thing); tally[v] = (tally[v] || 0) + 1; });
          const most = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
          inSpot.filter(p => String(current().by(p.thing)) !== most).forEach(p => p.el.classList.add('differs'));
        }
      }
      KM.reveal(scene, groups, kit);
      kit.log({ event: 'sort-check', sort: sortId, spots: groups.map(g => g.n), differs: pieces.filter(p => p.el.classList.contains('differs')).map(p => p.thing.id) });
      kit.sound.tap();
    });

    const observer = KM.watchSize(scene, layout);
    mix();
    return {
      setAmount() {},
      again: mix,
      action(id) { if (id === 'mix') mix(); },
      setting(id, value) {
        if (id !== 'sort' || value === sortId) return;
        sortId = value;
        extraOn = false;
        KM.clearReveal(scene);
        pieces.forEach(p => p.el.classList.remove('differs'));
        layout();
        kit.log({ event: 'sort-by', sort: value });
      },
      destroy() { observer.disconnect(); scene.remove(); },
      pieces,
      get sort() { return sortId; },
      get spots() { return spotCount(); },
    };
  };

  KM.oddOne = function oddOne(stage, kit, { rounds, className = '' }) {
    const scene = KM.makeScene(stage, `odd-one ${className}`.trim());
    const bed = KM.surface(scene, 'odd-bed');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let round = 0;
    let items = [];
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W || !items.length) return;
      const things = items.map(item => item.thing);
      const units = things.reduce((s, t) => s + t.w, 0) + 0.6 * (things.length + 1);
      const tall = Math.max(...things.map(t => t.h));
      const unit = Math.min(W / units, H * 0.62 / tall, 120);
      let x = (W - units * unit) / 2 + 0.6 * unit;
      const base = H * 0.42 + tall * unit / 2;
      KM.fit(bed, { x: W * 0.04, y: base - tall * unit - unit * 0.3, w: W * 0.92, h: tall * unit + unit * 0.6 });
      items.forEach(item => {
        const t = item.thing;
        const box = { x, y: base - t.h * unit, w: t.w * unit, h: t.h * unit };
        KM.fit(item.el, box);
        item.el.style.setProperty('--apart', `${Math.min(H - base - 8, unit * 0.9)}px`);
        x += t.w * unit + 0.6 * unit;
      });
    }
    function build(value) {
      round = value ?? 0;
      items.forEach(item => item.el.remove());
      KM.clearReveal(scene);
      items = rounds[round].things.map((thing, i) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'odd-thing';
        el.dataset.index = i;
        el.setAttribute('aria-label', thing.label);
        el.innerHTML = thing.upright
          ? `<svg viewBox="0 0 ${thing.box[1]} ${thing.box[0]}" aria-hidden="true"><g transform="translate(0 ${thing.box[0]}) rotate(-90)">${thing.html}</g></svg>`
          : `<svg viewBox="0 0 ${thing.box[0]} ${thing.box[1]}" aria-hidden="true">${thing.html}</svg>`;
        el.addEventListener('click', () => {
          kit.sound.unlock();
          KM.clearReveal(scene);
          const apart = !el.classList.contains('apart');
          items.forEach(other => other.el.classList.remove('apart'));
          el.classList.toggle('apart', apart);
          kit.sound.tap();
          kit.log({ event: apart ? 'apart' : 'back', index: i, odd: i === rounds[round].odd });
        });
        scene.insertBefore(el, row);
        return { el, thing: thing.upright ? { ...thing, w: thing.h, h: thing.w } : thing };
      });
      layout();
      kit.log({ event: 'odd-round', round });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const odd = rounds[round].odd;
      items.forEach((item, i) => item.el.classList.toggle('apart', i === odd));
      setTimeout(() => KM.reveal(scene, [{ els: items.filter((_, i) => i !== odd).map(item => item.el) }], kit), 420 / kit.drawPace());
      kit.sound.tap();
      kit.log({ event: 'odd-check', odd });
    });
    const observer = KM.watchSize(scene, layout);
    return {
      setAmount: build,
      again() { build(round); },
      destroy() { observer.disconnect(); scene.remove(); },
      get items() { return items; },
    };
  };
})();
