/* The ten-frame divider (Unit 8: 24.2b, 25.1b): a one-row ten-frame of blocks and a pencil that splits it.

   KM.pencilFrame(scene, kit, { pile, lift, onChange }) → f
     The pencil lies above the frame. She drags it anywhere; let go over the frame, it stands upright on the
     nearest line between two boxes (or at either end); let go elsewhere, it lies back down above the frame.
     The blocks never move with it.
     pile   true: a pile of maple blocks beside the frame; a tap puts a block in the next empty box (25.1b)
     lift   true: a tap on any block lifts the right-most one off the frame; it rests just above, faint, and a
            tap on it puts it back (taking away, 25.1b)
     pencil false: no pencil (30.1a, the story ten-frame)
     ring   true: a block taken off stays in its box as a dotted ring, and a tap on a ring puts it back (30.1a)
     fill   true: a tap on an empty box also puts a block in the next empty box (30.1a)
   f.place(box) lays the frame, the pencil and the pile out in a box of scene pixels
   f.set(n) n blocks on the frame (none lifted, the pencil lying down); f.count() blocks still on the frame;
   f.lifted how many are lifted off; f.split the line the pencil stands on (0 to 10) or null
   f.stand(k) stands the pencil on line k (null lays it down)
   f.check() Check: with the pencil standing, a ring and its number on each side of it; with blocks lifted off,
     the blocks left; otherwise all of them. Returns [the numbers it showed].
   f.pencilPoint(), f.linePoint(k), f.pilePoint(), f.blockPoint(i) page pixels, for the test */
(() => {
  // A yellow pencil, point to the right (lying) or down (standing), in a box 200 by 28 or 28 by 200.
  const pencilBody = `<rect x="4" y="5" width="22" height="18" rx="4" fill="#e59a9a"/><rect x="22" y="4" width="16" height="20" fill="#b9b2a2"/>
    <path d="M26 4 V24 M30 4 V24 M34 4 V24" stroke="#8f887a" stroke-width="1.2"/>
    <path d="M38 5 L160 5 L160 23 L38 23 Z" fill="#e8b93c"/><path d="M38 11 L160 11 M38 17 L160 17" stroke="#c8962a" stroke-width="1.4"/>
    <path d="M160 5 L192 12.5 L192 15.5 L160 23 Z" fill="#e7c9a0"/><path d="M184 11 L198 14 L184 17 Z" fill="#3f3a36"/>
    <path d="M42 8 L156 8" stroke="#fff" stroke-opacity="0.3" stroke-width="2"/>`;
  const LYING = `<svg viewBox="0 0 200 28" aria-hidden="true">${pencilBody}</svg>`;
  const STANDING = `<svg viewBox="0 0 28 200" aria-hidden="true"><g transform="translate(28 0) rotate(90)">${pencilBody}</g></svg>`;

  KM.pencilFrame = function pencilFrame(scene, kit, { pile: withPile = false, lift = false, pencil: withPencil = true, ring = false, fill = false, onChange = () => {} } = {}) {
    const frame = KM.tenFrame('divider-frame');
    scene.append(frame);
    const cells = [...frame.querySelectorAll('.cell')];
    const pileEl = withPile ? document.createElement('button') : null;
    if (pileEl) {
      pileEl.type = 'button';
      pileEl.className = 'bf-pile maple divider-pile';
      pileEl.setAttribute('aria-label', 'a pile of maple blocks');
      pileEl.innerHTML = [0, 1, 2].map(i => `<span class="block maple bf-stack" style="--i:${i}"></span>`).join('');
      scene.append(pileEl);
    }
    const pencil = { el: KM.svgPiece(LYING, 'pencil', 'divider-pencil lying') };
    scene.append(pencil.el);
    pencil.el.hidden = !withPencil;
    let n = 0, lifted = 0, split = null, box = { x: 0, y: 0, w: 600, h: 200 }, cell = 50, fb = null;

    function draw() {
      cells.forEach((c, i) => {
        c.replaceChildren();
        if (i < n) {
          const b = KM.block('maple');
          if (i >= n - lifted) b.classList.add(...(ring ? ['taken-ring'] : ['lifted-off', 'stays']));
          c.append(b);
        }
      });
    }
    // Box i's left and right edges, and line k's x, in scene pixels.
    function edges() {
      const sb = scene.getBoundingClientRect();
      return cells.map(c => { const r = c.getBoundingClientRect(); return [r.left - sb.left, r.right - sb.left]; });
    }
    function lineX(k) {
      const e = edges();
      if (k <= 0) return e[0][0];
      if (k >= 10) return e[9][1];
      return (e[k - 1][1] + e[k][0]) / 2;
    }
    function placePencil() {
      const L = Math.max(90, Math.min(cell * 2.9, 230)), t = Math.max(14, L * 0.14);
      pencil.el.classList.toggle('lying', split === null);
      pencil.el.classList.toggle('standing', split !== null);
      pencil.el.innerHTML = split === null ? LYING : STANDING;
      if (split === null) KM.fit(pencil.el, { x: fb.x + fb.w - L - cell * 0.2, y: Math.max(box.y, fb.y - cell * 1.55 - t), w: L, h: t });
      else {
        const h = fb.h + cell * 1.1;
        KM.fit(pencil.el, { x: lineX(split) - t / 2, y: fb.y - (h - fb.h) / 2 - cell * 0.12, w: t, h });
      }
    }
    function place(b) {
      box = b;
      const pileRoom = withPile ? 1.6 : 0;
      cell = Math.max(24, Math.min(b.w / (10.5 + pileRoom), b.h / 3.4, 86));
      frame.style.setProperty('--cell', cell + 'px');
      const fw = cell * 10.36, fh = cell * 1.24;
      const x = b.x + (b.w - fw - pileRoom * cell) / 2 + pileRoom * cell;
      // The frame a little below the middle: the pencil lies above it, and Check's numbers go below it.
      fb = { x, y: b.y + Math.max(withPencil ? cell * 1.9 : cell * 0.4, (b.h - fh) / 2 - cell * 0.1), w: fw, h: fh };
      KM.placeFrame(frame, { x: fb.x, y: fb.y, w: fw, h: fh });
      if (pileEl) KM.fit(pileEl, { x: fb.x - cell * 1.5, y: fb.y + (fh - cell * 1.3) / 2, w: cell * 1.3, h: cell * 1.3 });
      placePencil();
    }
    KM.draggable(pencil, scene, kit, {
      drop: (_, point) => {
        KM.clearReveal(scene);
        if (point) {
          const over = point.y > fb.y - cell * 1.2 && point.y < fb.y + fb.h + cell * 1.2 && point.x > fb.x - cell * 0.8 && point.x < fb.x + fb.w + cell * 0.8;
          if (over) {
            const e = edges();
            let best = 0;
            for (let k = 0; k <= 10; k += 1) if (Math.abs(lineX(k) - point.x) < Math.abs(lineX(best) - point.x)) best = k;
            void e;
            split = best;
          } else split = null;
          kit.sound.tap();
          kit.log({ event: 'pencil', split });
          onChange();
        }
        placePencil();
      },
    });
    function addBlock() {
      kit.sound.unlock();
      KM.clearReveal(scene);
      if (n - lifted >= 10 || lifted) return;
      n += 1;
      draw();
      kit.sound.tap();
      kit.log({ event: 'frame-block', n });
      onChange();
    }
    pileEl?.addEventListener('click', addBlock);
    frame.addEventListener('click', event => {
      const hit = event.target.closest('.block');
      if (!hit && fill && event.target.closest('.cell')) { addBlock(); return; }
      if (!hit || !lift) return;
      kit.sound.unlock();
      KM.clearReveal(scene);
      // A lifted block goes back; any other tap lifts the right-most block still on the frame.
      if (hit.classList.contains('lifted-off') || hit.classList.contains('taken-ring')) lifted = Math.max(0, lifted - 1);
      else if (lifted < n) lifted += 1;
      draw();
      kit.sound.tap();
      kit.log({ event: 'lift-off', left: n - lifted, lifted });
      onChange();
    });
    function check() {
      const blocks = cells.slice(0, n - lifted).map(c => c.firstChild);
      let groups;
      if (split !== null) {
        const left = blocks.slice(0, split), right = blocks.slice(split);
        groups = [left, right].map((els, k) => (els.length ? { els, n: els.length, tone: k }
          : { box: (() => { const x = lineX(split); return { x: x - cell * 0.3 + (k ? cell * 0.6 : -cell * 0.6), y: fb.y + cell * 0.1, w: cell * 0.6, h: cell }; })(), n: 0, tone: k }));
      } else groups = blocks.length ? [{ els: blocks, n: blocks.length, tone: 0 }] : [];
      const layer = KM.reveal(scene, groups, kit);
      // No room under the frame (a phone): the numbers go above it, where the pencil lay.
      if (box.y + box.h - (fb.y + fb.h) < 56) {
        layer.querySelectorAll('.reveal-num').forEach(badge => {
          const size = parseFloat(badge.style.getPropertyValue('--size')) || 44;
          badge.style.top = Math.max(0, fb.y - Math.max(8, cell * 0.15) - size - 6) + 'px';
        });
      }
      kit.sound.tap();
      kit.log({ event: 'divider-check', split, left: n - lifted, lifted });
      return groups.map(g => g.n);
    }
    const center = el => { const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
    return {
      place, check,
      set(k) { n = Math.max(0, Math.min(10, k)); lifted = 0; split = null; draw(); placePencil(); },
      stand(k) { split = k; placePencil(); kit.sound.tap(); kit.log({ event: 'pencil', split }); },
      count: () => n - lifted,
      get lifted() { return lifted; },
      get split() { return split; },
      get frame() { return frame; },
      pencilPoint: () => center(pencil.el),
      linePoint(k) { const s = scene.getBoundingClientRect(); return { x: s.left + lineX(k), y: s.top + fb.y + fb.h / 2 }; },
      pilePoint: () => (pileEl ? center(pileEl) : null),
      blockPoint(i) { const c = cells[i]; return c?.firstChild ? center(c.firstChild) : null; },
      destroy() { frame.remove(); pileEl?.remove(); pencil.el.remove(); },
    };
  };
})();
