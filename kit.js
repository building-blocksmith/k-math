/* What K Math's parts share: the registry of built parts, Count with me, the Check reveal that rings
   groups and shows how many, dragging pieces between zones, maple and walnut blocks, the book's one-row
   ten-frame, the paper cover, and direction cards.

   Each built part is KM.registry[id] = {
     amounts   the amount picker: { label, min, max (or values), sequence, names }. sequence is the
               Guide's order, which Next round steps through.
     settings  rows of chips in the panel: [{ id, label, choices: [[value, name]...], value, key }].
               key shares a setting across parts (such as Peek length).
     toggles   on-off buttons in the panel: [{ id, label, value }].
     actions   adult buttons in the panel: [{ id, label }], which call handle.action(id).
     mount(stage, kit, { part, settings }) draws the part and returns
               { setAmount(n), setting(id, value), action(id), again(), destroy() }.
   }
   A direction card needs only { icon }.
   Started from TK Math's activities.js and parts.js (commit 9afc585). */
const KM = (() => {
  const registry = {};
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const SVG = 'http://www.w3.org/2000/svg';

  // "Count with me": each item lights in turn, one count apart, with a soft wooden tap. After the last,
  // the whole group glows together for a moment, because the last number counted is how many.
  function makeCountAlong(kit) {
    let run = 0;
    async function countAlong(scene, items, { sound = 'tap' } = {}) {
      const id = ++run;
      const pace = kit.pace();
      scene.classList.add('counting');
      items.forEach(item => item.classList.remove('lit', 'now'));
      kit.log({ event: 'count-start', count: items.length });
      for (let index = 0; index < items.length; index += 1) {
        if (id !== run) return false;
        const item = items[index];
        items.forEach(other => other.classList.remove('now'));
        item.classList.add('lit', 'now');
        kit.sound[sound]();
        kit.log({ event: 'lit', index, label: item.getAttribute('aria-label') });
        await wait(pace);
      }
      if (id !== run) return false;
      items.forEach(item => item.classList.remove('now'));
      if (items.length) {
        scene.classList.add('all-lit');
        kit.log({ event: 'all-lit', count: items.length });
      }
      await wait(pace * 1.4);
      if (id !== run) return false;
      scene.classList.remove('all-lit', 'counting');
      items.forEach(item => item.classList.remove('lit'));
      kit.log({ event: 'count-end' });
      return true;
    }
    countAlong.cancel = () => { run += 1; };
    return countAlong;
  }

  // --- Scenes and the child's buttons ---

  function makeScene(stage, className) {
    const el = document.createElement('div');
    el.className = 'scene ' + className;
    stage.append(el);
    return el;
  }

  function watchSize(el, layout) {
    const observer = new ResizeObserver(() => { if (el.clientWidth) layout(); });
    observer.observe(el);
    return observer;
  }

  function childButton(label, className = '', icon = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `child-button ${className}`.trim();
    button.innerHTML = `${icon}<span class="child-label">${label}</span>`;
    return button;
  }

  const countIcon = '<span class="count-icon" aria-hidden="true"><i></i><i></i><i></i></span>';
  const checkIcon = '<span class="check-icon" aria-hidden="true"></span>';
  const countButton = () => childButton('Count with me', 'count-along', countIcon);
  const checkButton = () => childButton('Check', 'check-button', checkIcon);

  // A row of the child's buttons along the bottom of a scene. Returns the row and its height.
  function buttonRow(scene, buttons) {
    const row = document.createElement('div');
    row.className = 'child-row';
    row.append(...buttons);
    scene.append(row);
    return row;
  }

  // --- Check: a soft ring around each group, with how many it holds ---

  // groups: [{ box: {x, y, w, h} in scene pixels, n, tone, side }], or { els: [...] } to ring elements.
  function reveal(scene, groups, kit) {
    clearReveal(scene);
    const sceneBox = scene.getBoundingClientRect();
    const layer = document.createElement('div');
    layer.className = 'reveal';
    layer.setAttribute('aria-hidden', 'true');
    groups.forEach((group, index) => {
      let box = group.box;
      if (!box && group.els?.length) {
        const rects = group.els.map(el => el.getBoundingClientRect());
        const x0 = Math.min(...rects.map(r => r.left)) - sceneBox.left;
        const y0 = Math.min(...rects.map(r => r.top)) - sceneBox.top;
        const x1 = Math.max(...rects.map(r => r.right)) - sceneBox.left;
        const y1 = Math.max(...rects.map(r => r.bottom)) - sceneBox.top;
        box = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      }
      if (!box) box = { x: sceneBox.width / 2 - 40, y: sceneBox.height / 2 - 40, w: 80, h: 80 };
      const pad = Math.max(8, Math.min(box.w, box.h) * 0.12);
      const ring = document.createElement('div');
      ring.className = `reveal-ring tone-${group.tone || index % 2}`;
      Object.assign(ring.style, {
        left: (box.x - pad) + 'px', top: (box.y - pad) + 'px', width: (box.w + 2 * pad) + 'px', height: (box.h + 2 * pad) + 'px',
      });
      if (group.round) ring.classList.add('round');
      layer.append(ring);
      if (group.n !== undefined && group.n !== null) {
        const badge = document.createElement('div');
        badge.className = 'reveal-num';
        badge.textContent = group.label ?? group.n;
        const size = Math.max(44, Math.min(78, Math.max(box.w, box.h) * 0.42));
        badge.style.setProperty('--size', size + 'px');
        const below = box.y + box.h + pad + size + 6 < sceneBox.height;
        // side: true puts the number beside the ring (right, else left, else above), for a ring with another
        // ring just under it, such as the top of two stacked ten-frames.
        const right = box.x + box.w + pad + 6, left = box.x - pad - size - 6;
        const midY = box.y + box.h / 2 - size / 2;
        if (group.side && right + size <= sceneBox.width) Object.assign(badge.style, { left: right + 'px', top: midY + 'px' });
        else if (group.side && left >= 0) Object.assign(badge.style, { left: left + 'px', top: midY + 'px' });
        else Object.assign(badge.style, {
          left: Math.max(0, Math.min(sceneBox.width - size, box.x + box.w / 2 - size / 2)) + 'px',
          top: (below && !group.side ? box.y + box.h + pad + 6 : Math.max(0, box.y - pad - size - 6)) + 'px',
        });
        layer.append(badge);
      }
    });
    scene.append(layer);
    kit?.log({ event: 'reveal', groups: groups.map(group => group.n ?? null) });
    return layer;
  }

  function clearReveal(scene) {
    scene.querySelectorAll('.reveal').forEach(layer => layer.remove());
  }

  // --- Pieces she drags between zones ---

  // Each piece sits in a named zone, a rectangle of the scene, at a fraction of the zone's width and height,
  // so it keeps its place when the iPad turns or the script panel opens. layout() sets the zones.
  function board(scene) {
    const zones = {};
    const pieces = [];
    scene.kmZones = zones;
    const inside = (point, zone, room = 0) => zone && point.x >= zone.x - room && point.x <= zone.x + zone.w + room
      && point.y >= zone.y - room && point.y <= zone.y + zone.h + room;
    function position(piece) {
      const zone = zones[piece.zone];
      if (!zone) return;
      const { w, h } = piece.size(piece.zone);
      piece.el.style.width = w + 'px';
      piece.el.style.height = h + 'px';
      // A piece that fits in its zone stays wholly inside it, wherever its spot was worked out.
      const keep = (start, size, from, room) => size <= room ? Math.min(from + room - size, Math.max(from, start)) : start;
      piece.el.style.left = keep(zone.x + piece.fx * zone.w - w / 2, w, zone.x, zone.w) + 'px';
      piece.el.style.top = keep(zone.y + piece.fy * zone.h - h / 2, h, zone.y, zone.h) + 'px';
    }
    return {
      zones,
      pieces,
      inside,
      zoneAt(point, names, room = 0) {
        return names.find(name => inside(point, zones[name], room)) || null;
      },
      add(piece) {
        pieces.push(piece);
        scene.append(piece.el);
        if (piece.zone) piece.el.dataset.zone = piece.zone;
        position(piece);
        return piece;
      },
      place(piece, zone, fx, fy) {
        Object.assign(piece, { zone, fx, fy });
        piece.el.dataset.zone = zone;
        position(piece);
      },
      // The fraction of a zone at a point, kept far enough in that the whole piece stays inside.
      fraction(point, zone, piece) {
        const box = zones[zone];
        const { w, h } = piece.size(zone);
        const clamp = (value, half) => Math.min(1 - half, Math.max(half, value));
        return {
          fx: clamp((point.x - box.x) / box.w, Math.min(0.5, w / 2 / box.w)),
          fy: clamp((point.y - box.y) / box.h, Math.min(0.5, h / 2 / box.h)),
        };
      },
      relayout() { pieces.forEach(position); },
      remove(piece) {
        piece.el.remove();
        pieces.splice(pieces.indexOf(piece), 1);
      },
      clear() {
        pieces.splice(0).forEach(piece => piece.el.remove());
      },
    };
  }

  // Drag with a finger, the Pencil or the mouse. drop gets the piece's center in scene coordinates.
  // A tap without a drag calls tap(piece), if given.
  function draggable(piece, scene, kit, { can = () => true, pick = () => {}, drop, tap }) {
    const el = piece.el;
    el.classList.add('movable');
    el.addEventListener('pointerdown', event => {
      if (!can(piece) || scene.classList.contains('counting')) return;
      if (scene.kmPointer && scene.kmPointer !== event.pointerId) return;
      event.preventDefault();
      kit.sound.unlock();
      scene.kmPointer = event.pointerId;
      try { el.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers can't always be captured. */ }
      clearReveal(scene);
      const sceneBox = scene.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const grab = { x: event.clientX - box.left, y: event.clientY - box.top };
      const start = { x: event.clientX, y: event.clientY };
      let moved = false;
      el.classList.add('dragging');
      pick(piece);
      const follow = move => {
        if (move.pointerId !== event.pointerId) return;
        if (Math.hypot(move.clientX - start.x, move.clientY - start.y) > 6) moved = true;
        el.style.left = (move.clientX - sceneBox.left - grab.x) + 'px';
        el.style.top = (move.clientY - sceneBox.top - grab.y) + 'px';
      };
      const release = up => {
        if (up.pointerId !== event.pointerId) return;
        el.removeEventListener('pointermove', follow);
        el.removeEventListener('pointerup', release);
        el.removeEventListener('pointercancel', release);
        el.classList.remove('dragging');
        scene.kmPointer = null;
        const now = el.getBoundingClientRect();
        const center = { x: now.left - sceneBox.left + now.width / 2, y: now.top - sceneBox.top + now.height / 2 };
        if (moved) {
          // A mouse drag ends with a click on the piece; once the piece has really moved, that click is swallowed.
          const swallow = click => {
            if (el.contains(click.target)) { click.stopPropagation(); click.preventDefault(); }
          };
          scene.addEventListener('click', swallow, true);
          setTimeout(() => scene.removeEventListener('click', swallow, true), 400);
          drop(piece, center, up.type === 'pointercancel');
        } else if (tap) {
          tap(piece);
          drop(piece, null, true);
        } else {
          drop(piece, center, up.type === 'pointercancel');
        }
      };
      el.addEventListener('pointermove', follow);
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
    });
  }

  // A block, as in Block Tray: maple, or walnut where the Guide asks for a second color.
  function block(tone = 'maple', label) {
    const el = document.createElement('div');
    el.className = `piece block ${tone}`;
    el.dataset.tone = tone;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', label || `${tone} block`);
    return el;
  }

  // A piece drawn as SVG: a toy, a penny, a shoe.
  function svgPiece(html, label, className = '') {
    const el = document.createElement('div');
    el.className = `piece ${className}`.trim();
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', label);
    el.innerHTML = html;
    return el;
  }

  function surface(scene, className, html = '') {
    const el = document.createElement('div');
    el.className = className;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = html;
    scene.append(el);
    return el;
  }

  function fit(el, zone) {
    Object.assign(el.style, { left: zone.x + 'px', top: zone.y + 'px', width: zone.w + 'px', height: zone.h + 'px' });
  }

  // A small random that comes out the same for the same seed.
  function seeded(seed) {
    let s = Math.abs(Math.floor(seed) * 9301 + 49297) % 233280 || 1;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }

  // n spots in a w by h box, as fractions, with centers at least `apart` from each other.
  const scatter = (...args) => TKParts.scatter(...args);

  function shuffle(list, rand = Math.random) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // The Guide's order: a first amount, then the rest in random order (the same each visit).
  function guideOrder(first, rest, seed = 1) {
    return [first, ...shuffle(rest, seeded(seed))];
  }

  // --- The book's ten-frame: one row of ten boxes, with a thick line after the fifth ---

  function tenFrame(className = '') {
    const el = document.createElement('div');
    el.className = `ten-frame ${className}`.trim();
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'ten-frame');
    el.innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="cell${i === 4 ? ' fifth' : ''}"></i>`).join('');
    return el;
  }
  // The frame's size for a box size, and box i's center within the frame (pixels).
  const frameSize = cell => ({ w: cell * 10 + cell * 0.24 + 6, h: cell + cell * 0.24 });
  const cellCenter = (cell, i) => ({ x: cell * 0.12 + 3 + (i + 0.5) * cell + (i >= 5 ? 6 : 0) - (i >= 5 ? 6 : 0), y: cell * 0.12 + cell / 2 });

  // A plain sheet of paper that covers blocks for a quick look. It lifts up and away.
  function paper(className = '') {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `paper-cover ${className}`.trim();
    el.setAttribute('aria-label', 'paper');
    return el;
  }

  // --- Direction cards for parts done away from the screen ---

  const cardIcons = {
    fingers: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M38 112 L36 76 Q30 66 26 56 Q23 49 29 47 Q35 46 39 55 L44 64 L44 24 Q44 17 50 17 Q56 17 56 24 L56 56
        L57 14 Q57 7 63 7 Q69 7 69 14 L69 56 L71 20 Q71 13 77 13 Q83 13 83 20 L83 60 L85 32 Q85 26 91 26 Q97 26 96 33
        L94 82 Q92 100 80 112 Z" fill="url(#tk-maple)" stroke="#6b4a31" stroke-opacity="0.45" stroke-width="1.6"
        stroke-linejoin="round"/></svg>`,
  };

  function directionCard(stage, part, icon = 'fingers') {
    const card = document.createElement('div');
    card.className = 'scene direction-card';
    card.innerHTML = `<div class="card">
      <div class="card-icon">${cardIcons[icon] || cardIcons.fingers}</div>
      <p class="card-kicker">Away from the screen</p>
      <h2 class="card-title"></h2>
      <p class="card-purpose"></p>
      <p class="card-note">Set the screen aside and follow the script.</p>
    </div>`;
    card.querySelector('.card-title').textContent = part.title;
    card.querySelector('.card-purpose').textContent = part.purpose || '';
    stage.append(card);
    return { setAmount() {}, again() {}, destroy() { card.remove(); } };
  }

  // Walnut blocks are the maple block, darkened, so the two tones match in shape and light.
  const defs = `<svg class="km-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
    <defs>
      <filter id="km-pencil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="grain"/>
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.25" result="holes"/>
        <feComposite in="SourceGraphic" in2="holes" operator="in"/>
      </filter>
    </defs></svg>`;
  function install() {
    if (!document.querySelector('.km-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  // The least size for a piece she drags or taps: on a phone (480 px or less across or tall, as in
  // styles.css) the part's own smaller size; on an iPad or Mac at least 44 px, so a tight screen such as
  // the 9.7 inch iPad's keeps her pieces as large as on the others. KM.least(34) in place of a bare 34.
  const phone = () => matchMedia('(max-width: 480px), (max-height: 480px)').matches;
  const least = (small, big = 44) => (phone() ? small : Math.max(small, big));

  return {
    registry, install, wait, SVG, makeCountAlong, makeScene, watchSize, childButton, countButton, checkButton, buttonRow,
    reveal, clearReveal, board, draggable, block, svgPiece, surface, fit, seeded, scatter, shuffle, guideOrder,
    tenFrame, frameSize, cellCenter, paper, directionCard, cardIcons, phone, least,
  };
})();
