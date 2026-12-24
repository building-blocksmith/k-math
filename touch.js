/* Touch rounds (9.3a Touch the Shape, 9.4a Touch the Number; later 11.1a, 22.1a and 31.4a): a row of targets
   and two drawn hands below them, palms down, the left on the left tinted yellow and the right tinted red,
   like her Left and Right sign. Each round is a target and a hand; the panel shows it for the adult to read.
   She touches the target with her real hand. Any touch on a target makes it glow; the app can't tell which
   hand she used, so it judges nothing. Check rings the round's target and lights the named hand.

   KM.touchHands() → an element with the two drawn hands (.touch-hand[data-side="left"|"right"]).
   KM.touchRounds(stage, kit, { targets, rounds, note, className, ratio }) → the part's handle.
     targets  [{ id, label, html, w, h }]: html fills a box w by h (any units; only the shape counts)
     rounds   [[targetId, 'left' | 'right'], ...]; setAmount(i) shows round i (0-based); -1 shows none
     note     (target, side) → the panel's line for a round (kit.roundNote)
     keep     true: a touched target keeps a soft mark, so the adult sees which are done (11.1a); Again clears them
     check    false: no Check button (11.1a, where the adult names the touches aloud and there are no rounds)
     drag     true (22.1a, 31.4a): she can also drag a drawn hand onto a target; it rests there a moment, the
              target glows, and the hand slides home. Either hand may touch anything; nothing is judged.
   The handle adds round (the current round's [id, side]), touched (ids) and screen(id) for the test. */
(() => {
  KM.touchHands = function touchHands() {
    KMArt.install();
    KMArtU3.install();
    const box = document.createElement('div');
    box.className = 'touch-hands';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = ['left', 'right'].map(side => `<div class="touch-hand" data-side="${side}">
      <svg viewBox="0 0 300 370">${KMArtU3.tintedHand(side)}</svg></div>`).join('');
    return box;
  };

  KM.touchRounds = function touchRounds(stage, kit, { targets, rounds, note = () => '', className = '', keep = false, check: withCheck = true, drag = false }) {
    const scene = KM.makeScene(stage, 'touch-rounds ' + className);
    const row = document.createElement('div');
    row.className = 'touch-row';
    scene.append(row);
    const els = {};
    targets.forEach(t => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'touch-target';
      button.dataset.id = t.id;
      button.setAttribute('aria-label', t.label);
      button.innerHTML = t.html;
      button.addEventListener('click', () => touch(t.id));
      row.append(button);
      els[t.id] = button;
    });
    function touch(id, hand) {
      const button = els[id];
      kit.sound.unlock();
      button.classList.remove('glow');
      void button.offsetWidth;
      button.classList.add('glow');
      setTimeout(() => button.classList.remove('glow'), 1300);
      if (keep) button.classList.add('touched');
      kit.sound.tap();
      kit.log({ event: 'touched', id, ...(hand ? { hand } : {}) });
    }
    const hands = KM.touchHands();
    scene.append(hands);
    let targetH = 100;
    if (drag) {
      hands.classList.add('draggable');
      hands.querySelectorAll('.touch-hand').forEach(hand => {
        hand.setAttribute('aria-label', `${hand.dataset.side} hand`);
        hand.addEventListener('pointerdown', event => dragHand(event, hand));
      });
    }
    // A drawn hand follows her finger, smaller, with its fingertips under her finger; let go over a target and it
    // rests there a moment, then slides home.
    function dragHand(event, hand) {
      if (hand.classList.contains('resting') || hand.classList.contains('dragging')) return;
      event.preventDefault();
      kit.sound.unlock();
      const home = hand.getBoundingClientRect();
      const hc = { x: home.left + home.width / 2, y: home.top + home.height / 2 };
      const s = Math.max(0.3, Math.min(1, (targetH * 1.5) / home.height));
      const at = (x, y) => `translate(${x - hc.x}px, ${y + home.height * s * 0.3 - hc.y}px) scale(${s})`;
      hand.classList.add('dragging');
      hand.style.transform = at(event.clientX, event.clientY);
      const move = e => { if (e.pointerId === event.pointerId) hand.style.transform = at(e.clientX, e.clientY); };
      const up = e => {
        if (e.pointerId !== event.pointerId) return;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        hand.classList.remove('dragging');
        const hit = targets.find(t => {
          const b = els[t.id].getBoundingClientRect(), pad = b.height * 0.25;
          return e.clientX > b.left - pad && e.clientX < b.right + pad && e.clientY > b.top - pad && e.clientY < b.bottom + pad;
        });
        if (!hit || e.type === 'pointercancel') { hand.style.transform = ''; return; }
        const b = els[hit.id].getBoundingClientRect();
        hand.classList.add('resting');
        hand.style.transform = at(b.left + b.width / 2, b.top + b.height * 0.45);
        touch(hit.id, hand.dataset.side);
        setTimeout(() => { hand.style.transform = ''; hand.classList.remove('resting'); }, 900 / kit.drawPace());
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }
    const check = KM.checkButton();
    const buttons = KM.buttonRow(scene, withCheck ? [check] : []);
    let round = -1;

    function layout() {
      const w = scene.clientWidth, h = scene.clientHeight - buttons.offsetHeight - 14;
      // The targets take the top, the hands the rest; each target keeps its own shape.
      const gap = 0.18;
      const sumW = targets.reduce((s, t) => s + t.w / t.h, 0) + gap * (targets.length - 1);
      const th = Math.min(h * 0.42, (w * 0.96) / sumW, 150);
      targetH = th;
      let x = (w - sumW * th) / 2;
      const top = Math.max(4, h * 0.06);
      targets.forEach(t => {
        const tw = th * t.w / t.h;
        KM.fit(els[t.id], { x, y: top, w: tw, h: th });
        x += tw + gap * th;
      });
      const handTop = top + th + Math.max(12, h * 0.06);
      const hh = Math.max(60, Math.min(h - handTop, w * 0.42 * 370 / 300 / 1.0, 360));
      KM.fit(hands, { x: 0, y: handTop, w, h: hh });
      hands.style.setProperty('--hand-h', hh + 'px');
    }
    function setRound(i) {
      round = i ?? -1;
      KM.clearReveal(scene);
      hands.querySelectorAll('.touch-hand').forEach(hand => hand.classList.remove('lit'));
      const r = rounds[round];
      kit.roundNote(r ? note(targets.find(t => t.id === r[0]), r[1]) : '');
      kit.log({ event: 'touch-round', round, target: r?.[0] ?? null, side: r?.[1] ?? null });
    }
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const r = rounds[round];
      if (!r) return;
      hands.querySelectorAll('.touch-hand').forEach(hand => hand.classList.toggle('lit', hand.dataset.side === r[1]));
      KM.reveal(scene, [{ els: [els[r[0]]], round: false }], kit);
      kit.sound.tap();
      kit.log({ event: 'touch-check', target: r[0], side: r[1] });
    });
    const observer = KM.watchSize(scene, layout);
    layout();
    return {
      setAmount: setRound,
      again() { scene.querySelectorAll('.touch-target.touched').forEach(b => b.classList.remove('touched')); setRound(round); },
      destroy() { observer.disconnect(); scene.remove(); },
      scene,
      get round() { return rounds[round] || null; },
      get touched() { return [...scene.querySelectorAll('.touch-target.touched')].map(b => b.dataset.id); },
      screen(id) { const b = els[id].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
      hand(side) { const b = hands.querySelector(`.touch-hand[data-side="${side}"]`).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    };
  };
})();
