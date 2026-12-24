/* Addition War (17.3b, 17.4b), on Unit 4's War (KM.war in cardtable.js). Four sets of cards 0 to 5, dealt into
   two face-down piles of twelve. Each player taps their own pile twice to turn two cards over; she drags all
   four to the won pile of whoever has the greater total (the app never refuses a pile). Equal totals: each turns
   two more on top, and if a pile has run out, each takes back their own cards. Won piles grow; there is no
   score. Subtraction War (Unit 8) can use the same helper.

   KM.additionWar(stage, kit, { helpers, seed }) → War's handle.
     helpers   1: one helper ten-frame between the piles, for her (17.3b); 2: one for each player, the adult's
               on top (17.4b). A helper is KM.blockFrame: a tap on its maple or walnut pile puts a block in.
   Check writes each pair's equation over its cards (3 + 2 = 5) and lays her pair (or, with two helpers, each
   pair) on the helper ten-frame, the first card in maple and the second in walnut.
   KM.warHelpers(count, { combine }) → the helper factory War takes as its helper option.
   KM.subtractionWar(stage, kit, { most, helpers, seed }) → Subtraction War (Unit 8): four sets of 0 to most. */
(() => {
  const FOUR_SETS = [0, 1, 2, 3, 4, 5].flatMap(n => [n, n, n, n]);

  // The last k blocks on a helper frame rise off its right end and stay there, faint (Subtraction War).
  function liftOff(frame, k) {
    frame.blocks().slice(frame.count() - k).forEach((b, i) => {
      b.classList.add('lifted-off');
      b.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-78%)', opacity: 0.32 }],
        { duration: 520, delay: 380 + i * 160, easing: 'ease-out', fill: 'forwards' });
    });
  }

  KM.warHelpers = function warHelpers(count, { combine = 'add' } = {}) {
    return (scene, kit) => {
      const frames = Array.from({ length: count }, (_, i) => {
        const who = count === 2 && i === 0 ? 'adult' : 'her';
        return KM.blockFrame(scene, kit, { className: `war-helper ${who}-helper`, label: who === 'her' ? 'her helper ten-frame' : 'my helper ten-frame' });
      });
      const byWho = who => (count === 2 ? frames[who === 'adult' ? 0 : 1] : who === 'her' ? frames[0] : null);
      return {
        frames,
        place(box) {
          if (count === 1) { frames[0].place(box); return; }
          const h = (box.h - 8) / 2;
          frames.forEach((f, i) => f.place({ x: box.x, y: box.y + i * (h + 8), w: box.w, h }));
        },
        clear() { frames.forEach(f => f.clear()); },
        show({ adult, her }, t) {
          const layer = KM.reveal(scene, [], kit);
          [['adult', adult], ['her', her]].forEach(([who, list]) => {
            if (list.length < 2) return;
            // Subtracting: the greater number first, and the lesser lifts off the frame's right end.
            const [a, b] = combine === 'subtract' ? [Math.max(...list), Math.min(...list)] : list;
            const total = combine === 'subtract' ? a - b : a + b;
            byWho(who)?.set(a, combine === 'subtract' ? 0 : b);
            if (combine === 'subtract' && byWho(who)) liftOff(byWho(who), b);
            const z = t.zones[`${who}-play`];
            const size = Math.max(32, Math.min(56, t.cw * 0.5));
            const eq = document.createElement('div');
            eq.className = 'reveal-num war-equation';
            eq.dataset.who = who;
            eq.textContent = `${a} ${combine === 'subtract' ? '−' : '+'} ${b} = ${total}`;
            eq.style.setProperty('--size', size + 'px');
            Object.assign(eq.style, { left: z.x + z.w / 2 + 'px', top: Math.max(0, z.y - size - 4) + 'px' });
            layer.append(eq);
          });
          kit.log({ event: 'war-check', adult, her });
        },
      };
    };
  };

  KM.additionWar = function additionWar(stage, kit, { helpers = 1, seed } = {}) {
    return KM.war(stage, kit, { cards: 2, combine: 'add', deck: FOUR_SETS, seed, helper: KM.warHelpers(helpers), tieBack: true });
  };

  // Subtraction War (25.3b with four sets of 0 to 5, 25.4b with four sets of 0 to 10): the same game, taking the
  // lesser card from the greater; Check writes each equation (5 − 2 = 3) and lifts the lesser off each frame.
  KM.subtractionWar = function subtractionWar(stage, kit, { most = 5, helpers = 2, seed } = {}) {
    const deck = Array.from({ length: most + 1 }, (_, n) => [n, n, n, n]).flat();
    return KM.war(stage, kit, { cards: 2, combine: 'subtract', deck, seed, helper: KM.warHelpers(helpers, { combine: 'subtract' }), tieBack: true });
  };
})();
