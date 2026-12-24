/* The ordinal line (9.4b Introduce Ordinal Numbers; later the Ordinal Numbers warm-ups 14.1a, 15.2a, 18.3a
   and 22.4a): a drawn slide (a big book propped on two blocks) at the left and a line of stuffed animals
   facing it, so the one nearest the slide is first. No words or numerals appear.

   A tap on the animal at the front sends it up the book and down the slide, and it sits at the bottom; the
   line moves up. A tap on any other animal in line makes it wiggle (not its turn yet). Mix up brings every
   animal back and lines them up in a new order, never the same as the last. Check lights each animal in
   line in turn from the front, about a second apart, for the adult to name its place.

   KM.ordinalLine(stage, kit, { animals, seed }) → the part's handle. animals: [{ id, label, html }], html
   a drawing in a 120 by 120 box facing left, in the line's first order. The handle adds line (ids in line,
   front first), down (ids at the bottom, in the order they went), screen(id) and busy, for the test.

   KM.toyLine(stage, kit, { toys, check, seed }) (the Ordinal Numbers warm-ups: 14.1a, 15.2a; later 18.3a and
   22.4a): toys in a line on the mat, facing left, so the left one is first. A tap lifts the toy a little (she
   names its place; nothing is judged). toys: [{ id, label, html }], html a drawing in a 120 by 120 box.
     check  'numbers' (14.1a, 22.4a): Check shows 1 to 5 faintly under the toys from the left
            'light' (15.2a): Check lights the toys one at a time from the left, about a second apart
            'named' (18.3a): Check lights the toy in the place handle.ask(k) names (0 is first)
   Mix up (action 'mix') stands the toys in a new order; the places stay left to right. The handle adds
   line (ids from the left), ask(k), mix() and screen(id). */
(() => {
  KM.ordinalLine = function ordinalLine(stage, kit, { animals, seed = 94 }) {
    KMArtU3.install();
    const scene = KM.makeScene(stage, 'ordinal-line');
    const slide = KM.surface(scene, 'ord-slide', KMArtU3.bookSlide());
    const floor = KM.surface(scene, 'ord-floor');
    const els = {};
    animals.forEach(a => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ord-animal';
      button.dataset.id = a.id;
      button.setAttribute('aria-label', a.label);
      button.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">${a.html}</svg>`;
      button.addEventListener('click', () => tap(a.id));
      scene.append(button);
      els[a.id] = button;
    });
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let line = animals.map(a => a.id);
    let down = [];
    let mixes = 0;
    let busy = false;
    let lighting = 0;
    let geo = null;

    function measure() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const size = Math.min(w * 0.115, h * 0.3, 140);
      const ground = h * 0.56;
      const slideBox = { x: 0, y: ground - size * 1.55, w: Math.min(w * 0.4, size * 3.4), h: size * 1.75 };
      // The book's top end (over the blocks, right) and its foot (left), from the drawing's 400 by 200 box.
      const at = (fx, fy) => ({ x: slideBox.x + fx * slideBox.w, y: slideBox.y + fy * slideBox.h });
      geo = {
        w, h, size, ground, slideBox,
        top: at(0.86, 0.18), foot: at(0.06, 0.8),
        slot: i => ({ x: slideBox.x + slideBox.w + size * 0.25 + i * size * 1.08, y: ground - size }),
        sit: k => ({ x: Math.max(0, slideBox.x - size * 0.1 + k * size * 0.78), y: Math.min(h - size, ground + size * 0.45) }),
      };
      return geo;
    }
    function place(id, p) { KM.fit(els[id], { x: p.x, y: p.y, w: geo.size, h: geo.size }); }
    function layout() {
      measure();
      KM.fit(slide, geo.slideBox);
      KM.fit(floor, { x: 0, y: geo.ground - 4, w: geo.w, h: geo.h - geo.ground + 4 });
      line.forEach((id, i) => place(id, geo.slot(i)));
      down.forEach((id, k) => place(id, geo.sit(k)));
    }
    function wiggle(id) {
      els[id].animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(0)' }],
        { duration: 600 / kit.drawPace(), easing: 'ease-in-out' });
    }
    function tap(id) {
      kit.sound.unlock();
      if (busy) return;
      KM.clearReveal(scene);
      if (line[0] !== id) {
        wiggle(id);
        kit.sound.tap();
        kit.log({ event: 'not-yet', id, place: line.indexOf(id) + 1 });
        return;
      }
      busy = true;
      line.shift();
      const k = down.length;
      down.push(id);
      const el = els[id];
      const s = geo.size;
      const from = { x: el.offsetLeft, y: el.offsetTop };
      const top = { x: geo.top.x - s * 0.5, y: geo.top.y - s * 0.86 };
      const foot = { x: geo.foot.x - s * 0.45, y: geo.foot.y - s * 0.86 };
      const sit = geo.sit(k);
      const pace = kit.drawPace();
      el.style.transition = 'none';
      el.classList.add('sliding');
      const move = (p, extra = '') => ({ transform: `translate(${p.x - from.x}px, ${p.y - from.y}px) ${extra}` });
      const run = el.animate([move(from), move(top, 'rotate(8deg)'), move(top, 'rotate(-24deg)'), move(foot, 'rotate(-24deg)'), move(sit)],
        { duration: 2600 / pace, easing: 'ease-in-out', offset: undefined });
      kit.sound.tap();
      kit.log({ event: 'slide', id, place: k + 1 });
      // The line moves up while it slides.
      line.forEach((other, i) => place(other, geo.slot(i)));
      run.finished.then(() => {
        place(id, sit);
        void el.offsetWidth;
        el.style.transition = '';
        el.classList.remove('sliding');
        busy = false;
        kit.sound.tap();
        kit.log({ event: 'slid', id, down: down.slice() });
      }).catch(() => { busy = false; });
    }
    function mix() {
      lighting += 1;
      scene.querySelectorAll('.ord-animal').forEach(a => a.classList.remove('lit'));
      KM.clearReveal(scene);
      const last = line.length === animals.length ? line.join() : null;
      const ids = animals.map(a => a.id);
      let next = ids;
      for (let tries = 0; tries < 20; tries += 1) {
        mixes += 1;
        next = KM.shuffle(ids, KM.seeded(seed + mixes * 13));
        if (next.join() !== (last || animals.map(a => a.id).join()) && next.join() !== line.concat(down).join()) break;
      }
      line = next;
      down = [];
      busy = false;
      layout();
      kit.sound.tap();
      kit.log({ event: 'mix', line: line.slice() });
    }
    // Check lights each animal in line from the front, one at a time.
    check.addEventListener('click', async () => {
      kit.sound.unlock();
      const id = ++lighting;
      const order = line.slice();
      kit.log({ event: 'order-start', line: order });
      for (const a of order) {
        if (id !== lighting) return;
        scene.querySelectorAll('.ord-animal').forEach(el => el.classList.toggle('lit', el.dataset.id === a));
        kit.sound.tap();
        kit.log({ event: 'lit', id: a, place: order.indexOf(a) + 1 });
        await KM.wait(kit.pace());
      }
      if (id !== lighting) return;
      scene.querySelectorAll('.ord-animal').forEach(el => el.classList.remove('lit'));
      kit.log({ event: 'order-end' });
    });
    function reset() {
      lighting += 1;
      line = animals.map(a => a.id);
      down = [];
      busy = false;
      scene.querySelectorAll('.ord-animal').forEach(el => { el.classList.remove('lit', 'sliding'); el.getAnimations().forEach(x => x.cancel()); });
      layout();
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount() {},
      again: reset,
      action(id) { if (id === 'mix') mix(); },
      destroy() { lighting += 1; observer.disconnect(); scene.remove(); },
      get line() { return line.slice(); },
      get down() { return down.slice(); },
      get busy() { return busy; },
      screen(id) { const b = els[id].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    };
  };

  KM.toyLine = function toyLine(stage, kit, { toys, check: kind = 'numbers', seed = 141, className = '' }) {
    const scene = KM.makeScene(stage, `toy-line ${className}`.trim());
    const shelf = KM.surface(scene, 'toy-line-shelf');
    const els = {};
    toys.forEach(t => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'line-toy';
      button.dataset.id = t.id;
      button.setAttribute('aria-label', t.label);
      button.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">${t.html}</svg>`;
      button.addEventListener('click', () => tap(t.id));
      scene.append(button);
      els[t.id] = button;
    });
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    let line = toys.map(t => t.id);
    let asked = 1;
    let mixes = 0;
    let lighting = 0;
    let size = 100;
    const spot = i => {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      const gap = size * 0.28;
      const x0 = (w - line.length * size - (line.length - 1) * gap) / 2;
      return { x: x0 + i * (size + gap), y: h * 0.5 - size * 0.62, w: size, h: size };
    };
    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - row.offsetHeight - 14;
      size = Math.max(44, Math.min((w * 0.94) / (line.length * 1.28), h * 0.42, 170));
      line.forEach((id, i) => KM.fit(els[id], spot(i)));
      const first = spot(0), last = spot(line.length - 1);
      KM.fit(shelf, { x: first.x - size * 0.3, y: first.y + size * 0.86, w: last.x - first.x + size * 1.6, h: size * 0.18 });
    }
    function tap(id) {
      kit.sound.unlock();
      KM.clearReveal(scene);
      const el = els[id];
      el.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-size * 0.16}px)` }, { transform: 'translateY(0)' }],
        { duration: 520 / kit.drawPace(), easing: 'ease-out' });
      kit.sound.tap();
      kit.log({ event: 'toy-tap', id, place: line.indexOf(id) + 1 });
    }
    const lightOnly = id => scene.querySelectorAll('.line-toy').forEach(el => el.classList.toggle('lit', el.dataset.id === id));
    check.addEventListener('click', async () => {
      kit.sound.unlock();
      const run = ++lighting;
      KM.clearReveal(scene);
      lightOnly(null);
      if (kind === 'numbers') {
        const layer = document.createElement('div');
        layer.className = 'reveal toy-places';
        layer.setAttribute('aria-hidden', 'true');
        line.forEach((id, i) => {
          const b = spot(i);
          const num = document.createElement('div');
          num.className = 'reveal-num toy-place';
          num.textContent = i + 1;
          const s = Math.max(36, Math.min(64, size * 0.5));
          num.style.setProperty('--size', s + 'px');
          Object.assign(num.style, { left: b.x + (b.w - s) / 2 + 'px', top: b.y + b.h * 1.1 + 'px' });
          layer.append(num);
        });
        scene.append(layer);
        kit.sound.tap();
        kit.log({ event: 'reveal', groups: line.map((_, i) => i + 1) });
        return;
      }
      if (kind === 'named') {
        lightOnly(line[asked]);
        kit.sound.tap();
        kit.log({ event: 'lit', id: line[asked], place: asked + 1 });
        return;
      }
      kit.log({ event: 'order-start', line: line.slice() });
      for (const [i, id] of line.entries()) {
        if (run !== lighting) return;
        lightOnly(id);
        kit.sound.tap();
        kit.log({ event: 'lit', id, place: i + 1 });
        await KM.wait(kit.pace());
      }
      if (run !== lighting) return;
      lightOnly(null);
      kit.log({ event: 'order-end' });
    });
    function mix() {
      lighting += 1;
      lightOnly(null);
      KM.clearReveal(scene);
      const before = line.join();
      for (let tries = 0; tries < 20 && line.join() === before; tries += 1) {
        mixes += 1;
        line = KM.shuffle(toys.map(t => t.id), KM.seeded(seed + mixes * 13));
      }
      layout();
      kit.sound.tap();
      kit.log({ event: 'mix', line: line.slice() });
    }
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount() {},
      again: mix,
      action(id) { if (id === 'mix') mix(); },
      destroy() { lighting += 1; observer.disconnect(); scene.remove(); },
      mix, scene,
      ask(k) { asked = k; lighting += 1; lightOnly(null); KM.clearReveal(scene); },
      get line() { return line.slice(); },
      screen(id) { const b = els[id].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    };
  };
})();
