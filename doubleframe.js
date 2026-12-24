/* The double ten-frame (Blackline Master 4): two of the book's one-row ten-frames, one above the other.
   First used in Unit 4 (12.3b to 12.4d, 14.1c, 14.3c) and kept for the addition and subtraction units.

   KM.doubleFrame(scene, kit, { tap, pictures, className, onChange }) → df
     tap        'add' (a tap on a frame puts a block in its next empty box, from the left), 'remove' (a tap takes
                the right-most block off), 'both' (a tap on a box adds, a tap on a block removes), or null
     pictures   [html, html]: a small picture at the left of each frame (12.3c's story things), or none
     df.el, df.frames          the holder and its two KM.tenFrame elements (top is 0, bottom is 1)
     df.place(box)             lays the pair out in a box of scene pixels, as large as fits; returns its box
     df.count(i), df.set(i, n, tone), df.add(i, k, tone), df.remove(i, k), df.clear()
     df.blocks(i)              the blocks on frame i, left to right
     df.check(which)           Check: rings five and some more on each frame named (default both) and shows
                               each frame's number at its right
     df.glow(i)                the frame whose turn it is glows (null for none)
     df.ghost(i, k)            the last k blocks fade to ghosts (what was just taken off), for Check
   Blocks fill from the left without skipping a box and come off from the right (Guide p. 28). */
(() => {
  KM.doubleFrame = function doubleFrame(scene, kit, { tap = null, pictures = null, className = '', onChange = () => {} } = {}) {
    const el = document.createElement('div');
    el.className = `double-frame ${className}`.trim();
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'double ten-frame');
    scene.append(el);
    const frames = [0, 1].map(i => {
      const frame = KM.tenFrame('df-frame');
      frame.dataset.frame = i;
      frame.setAttribute('aria-label', i ? 'bottom ten-frame' : 'top ten-frame');
      el.append(frame);
      return frame;
    });
    const pics = (pictures || []).map((html, i) => {
      const pic = document.createElement('div');
      pic.className = 'df-picture';
      pic.dataset.frame = i;
      pic.innerHTML = html;
      el.append(pic);
      return pic;
    });
    let cell = 40;
    let ghosts = [[], []];
    const cells = i => [...frames[i].querySelectorAll('.cell')];
    const blocks = i => cells(i).map(c => c.querySelector('.block:not(.ghost)')).filter(Boolean);
    const count = i => blocks(i).length;

    function set(i, n, tone = 'maple') {
      clearGhosts(i);
      cells(i).forEach((c, k) => {
        c.replaceChildren();
        if (k < n) c.append(KM.block(tone));
      });
    }
    function add(i, k = 1, tone = 'maple') {
      clearGhosts(i);
      let added = 0;
      for (let j = 0; j < k; j += 1) {
        const free = cells(i).find(c => !c.querySelector('.block'));
        if (!free) break;
        free.append(KM.block(tone));
        added += 1;
      }
      return added;
    }
    function remove(i, k = 1) {
      clearGhosts(i);
      let taken = 0;
      for (let j = 0; j < k; j += 1) {
        const all = blocks(i);
        if (!all.length) break;
        all[all.length - 1].remove();
        taken += 1;
      }
      return taken;
    }
    function clearGhosts(i) {
      ghosts[i].forEach(g => g.remove());
      ghosts[i] = [];
    }
    // The k boxes just emptied show faint ghost blocks, so Check can show what came off.
    function ghost(i, k) {
      clearGhosts(i);
      const n = count(i);
      cells(i).slice(n, n + k).forEach(c => {
        const g = KM.block('maple', 'block taken off');
        g.classList.add('ghost');
        c.append(g);
        ghosts[i].push(g);
      });
      return ghosts[i];
    }

    if (tap) {
      frames.forEach((frame, i) => frame.addEventListener('click', event => {
        if (scene.classList.contains('counting') || el.classList.contains('locked')) return;
        kit.sound.unlock();
        KM.clearReveal(scene);
        const onBlock = !!event.target.closest('.block:not(.ghost)');
        let changed = 0;
        if (tap === 'add' || (tap === 'both' && !onBlock)) changed = add(i, 1);
        else if (tap === 'remove' || (tap === 'both' && onBlock)) changed = -remove(i, 1);
        if (!changed) return;
        kit.sound.tap();
        kit.log({ event: 'frame-tap', frame: i, n: count(i) });
        onChange(i, count(i), changed);
      }));
    }

    function place(box) {
      const picW = pics.length ? 1.5 : 0;
      // Ten boxes, the frame's edges, the picture and room for the number at the right.
      cell = Math.max(18, Math.min(box.w / (10.6 + picW + 1.5), (box.h - 10) / 2.7, 84));
      const fw = cell * 10 + cell * 0.24 + 6, fh = cell * 1.24;
      const gap = Math.max(8, cell * 0.22);
      const w = fw + picW * cell + cell * 1.5, h = fh * 2 + gap;
      const x = box.x + (box.w - w) / 2 + picW * cell, y = box.y + (box.h - h) / 2;
      frames.forEach((frame, i) => {
        frame.style.setProperty('--cell', cell + 'px');
        Object.assign(frame.style, { left: x + 'px', top: y + i * (fh + gap) + 'px' });
      });
      pics.forEach((pic, i) => KM.fit(pic, { x: x - picW * cell, y: y + i * (fh + gap), w: picW * cell - cell * 0.2, h: fh }));
      return { x: x - picW * cell, y, w, h, fw, fh, gap, cell, fx: x };
    }

    function frameBox(i) {
      const s = scene.getBoundingClientRect(), b = frames[i].getBoundingClientRect();
      return { x: b.left - s.left, y: b.top - s.top, w: b.width, h: b.height };
    }

    // Check: five and some more, ringed, and each frame's number at its right.
    function check(which = [0, 1], { label } = {}) {
      const groups = [];
      which.forEach(i => {
        const all = blocks(i);
        if (all.length) groups.push({ els: all.slice(0, 5), tone: 0 });
        if (all.length > 5) groups.push({ els: all.slice(5), tone: 1 });
      });
      const layer = KM.reveal(scene, groups, kit);
      which.forEach(i => {
        const b = frameBox(i);
        const size = Math.max(40, Math.min(70, b.h * 0.95));
        const badge = document.createElement('div');
        badge.className = 'reveal-num df-number';
        badge.textContent = label ? label(i, count(i)) : count(i);
        badge.style.setProperty('--size', size + 'px');
        const sw = scene.clientWidth;
        Object.assign(badge.style, { left: Math.min(sw - size - 2, b.x + b.w + cell * 0.2) + 'px', top: b.y + (b.h - size) / 2 + 'px' });
        layer.append(badge);
      });
      kit.log({ event: 'frames-check', n: which.map(count) });
      return layer;
    }

    function glow(i) {
      frames.forEach((frame, k) => frame.classList.toggle('turn', k === i));
    }

    return {
      el, frames, place, count, set, add, remove, ghost, blocks, check, glow, frameBox,
      clear() { set(0, 0); set(1, 0); },
      get cell() { return cell; },
    };
  };
})();
