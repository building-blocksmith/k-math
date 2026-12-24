/* The card table: number-card games for two players, first used in Unit 4 and reused by later units
   (Addition War, Subtraction War, Tally War). Card games show piles, never scores, and never name a winner.

   KM.cardTable(stage, kit, { className, buttons, layout }) → t, the table the games are built on:
     t.scene, t.row                 the scene and the row of her buttons
     t.add(n, where, { faceUp, make }) a card (a TKNumbers card, or make(n) for another kind) at a named place
     t.move(card, where, { faceUp }) moves a card to a place (it goes on top there)
     t.of(where), t.top(where)       the cards at a place, bottom to top, and the top one
     t.zone(where, box, kind)        where a place is, in scene pixels, and how its cards lie:
                                     'pile' a face-down pile, 'stack' a won pile whose height grows with each card,
                                     'fan' a hand, 'row' the middle row from the left, 'spot' cards on one place,
                                     'pairs' box.per cards side by side, each later set on top
     t.mat(where, box), t.glow(where) soft mats under places; the one whose turn it is glows
     t.cw, t.place(), t.clear(), t.deck(values, seed), t.onPress(fn(card, event))
     t.drag(card, event, drop(centerPoint))  drag one card with her finger; a drop with no move is a tap

   Games:
   KM.war(stage, kit, { cards, combine, seed }) War (12.4c). Two sets of cards 0 to 10 in two face-down piles,
     hers at the bottom and the adult's at the top. Each taps their own pile to turn its top card over; she drags
     the cards to the won pile of whoever had the greater card (the app never refuses a pile). Equal cards: each
     turns another on top. cards: 2 turns two each, and combine 'add' or 'subtract' says how Check shows them
     (later units). Check shows each player's card on the helper double ten-frame (the adult's on top).
     deck: the card values in place of two sets of 0 to 10; helper(scene, kit): a helper in place of the double
     ten-frame, with place(box), clear() and show({ adult, her }, t) for Check (Addition War, addwar.js);
     tieBack: equal cards when a pile has run out go back to each player's own won pile.
     decks: { her, adult }, each player's own card values (Tally War, 19.3a), in place of one shared deck;
     faces: { her, adult }, make(n) for a player's cards of another kind (an element that turns with the
     face-up and face-down classes), in place of number cards.
   KM.orderGame(stage, kit, { direction: 'up' | 'down', seed }) Least to Greatest (13.2c) and Greatest to Least
     (13.4c): four cards each, her hand face up and the adult's face down (pressed to peek), a draw pile, and the
     row. A tap plays a card onto the row and the hand draws automatically. Pass, and after two passes the row
     goes to whoever played its last card. Check lights the cards she can play.
   KM.racePile(scene, kit, { cards, face, seed }) the face-down pile of 1-and-2 index cards for the races
     (14.1c to 14.4b): flip() turns the top card face up beside the pile; played cards are shuffled into a new
     pile when it runs out. place(box), current, reset().
   KM.indexCardFace(n, lines) the face of an index card: her own lines, or a printed numeral.
   KM.flipAnswer(stage, kit, { op: 'more' | 'less', passes }) 1 or 2 more (14.2c) and less (14.4c): a face-down
     stack she taps to turn its top card; Check builds the card on a ten-frame in maple, then adds walnut blocks
     (more) or lifts blocks off the right (less) and shows the new number. Next round turns the next card; when
     the stack is done it comes back for the next pass. */
(() => {
  const ROUND_FONT = "ui-rounded, 'SF Pro Rounded', system-ui, sans-serif";

  KM.cardTable = function cardTable(stage, kit, { className = '', buttons = [], layout: layoutFn } = {}) {
    const scene = KM.makeScene(stage, `card-table ${className}`.trim());
    const row = KM.buttonRow(scene, buttons);
    const cards = [];
    const zones = {};
    const mats = {};
    let seq = 0;
    let pressFn = () => {};
    const t = {
      scene, row, cards, zones, mats, cw: 60,
      add(n, where, { faceUp = false, make } = {}) {
        const el = make ? make(n) : TKNumbers.card(n, { faceUp, className: 'ct-card' });
        el.classList.add('ct-card');
        const card = { el, n, where, order: ++seq, faceUp };
        el.dataset.where = where;
        if (!make) TKNumbers.turn(el, faceUp);
        scene.insertBefore(el, row);
        el.addEventListener('pointerdown', event => pressFn(card, event));
        cards.push(card);
        return card;
      },
      move(card, where, { faceUp } = {}) {
        card.where = where;
        card.order = ++seq;
        card.el.dataset.where = where;
        card.el.classList.remove('lifted', 'lit', 'playable');
        if (faceUp !== undefined) t.turn(card, faceUp);
      },
      turn(card, faceUp) {
        card.faceUp = faceUp;
        if (card.el.classList.contains('num-card')) TKNumbers.turn(card.el, faceUp);
        else { card.el.classList.toggle('face-up', faceUp); card.el.classList.toggle('face-down', !faceUp); }
      },
      of: where => cards.filter(c => c.where === where).sort((a, b) => a.order - b.order),
      top: where => t.of(where).slice(-1)[0] || null,
      zone(where, box, kind = 'spot') { zones[where] = { ...box, kind }; },
      mat(where, box, label = '') {
        if (!mats[where]) {
          mats[where] = KM.surface(scene, 'ct-mat');
          mats[where].dataset.mat = where;
          scene.insertBefore(mats[where], scene.firstChild);
        }
        mats[where].setAttribute('aria-label', label);
        KM.fit(mats[where], box);
      },
      glow(where) { Object.entries(mats).forEach(([name, m]) => m.classList.toggle('turn', name === where)); },
      deck(values, seed) { return KM.shuffle(values, KM.seeded(seed)); },
      onPress(fn) { pressFn = fn; },
      clear() { cards.splice(0).forEach(c => c.el.remove()); },
      // Lay every card at its place.
      place() {
        const cw = t.cw, ch = cw * 1.35;
        const groups = {};
        cards.forEach(c => (groups[c.where] = groups[c.where] || []).push(c));
        Object.entries(groups).forEach(([where, list]) => {
          list.sort((a, b) => a.order - b.order);
          const z = zones[where];
          if (!z) { list.forEach(c => { c.el.hidden = true; }); return; }
          list.forEach((c, i) => {
            c.el.hidden = false;
            let x = z.x + (z.w - cw) / 2, y = z.y + (z.h - ch) / 2;
            if (z.kind === 'pile') {
              const k = Math.min(i, 5);
              x -= k * 1.2; y -= k * 1.6;
            } else if (z.kind === 'stack') {
              // A won pile: each card adds a little height, so the pile with more cards is taller.
              const step = Math.min(cw * 0.06, (z.h - ch) / Math.max(1, 21));
              y = z.y + z.h - ch - i * step;
            } else if (z.kind === 'fan' || z.kind === 'row') {
              const step = Math.min(cw * 1.1, (z.w - cw) / Math.max(1, list.length - 1));
              const x0 = z.kind === 'row' ? z.x : z.x + (z.w - (step * (list.length - 1) + cw)) / 2;
              x = x0 + i * step;
              if (c.el.classList.contains('lifted')) y -= ch * 0.15;
            } else if (z.kind === 'spot') {
              x += i * cw * 0.12; y += i * cw * 0.16;
            } else if (z.kind === 'pairs') {
              // Turned over z.per at a time, side by side; a later turn (equal totals) lies on top.
              const per = z.per || 2, g = Math.floor(i / per);
              x = z.x + (z.w - (per * 1.08 - 0.08) * cw) / 2 + (i % per) * cw * 1.08 + g * cw * 0.12;
              y += g * cw * 0.16;
            }
            KM.fit(c.el, { x, y, w: cw, h: ch });
            c.el.style.zIndex = 2 + i;
          });
        });
      },
      // Her finger drags one card; drop(center) gets where it ended, or null for a tap.
      drag(card, event, drop) {
        event.preventDefault();
        kit.sound.unlock();
        KM.clearReveal(scene);
        const el = card.el;
        const sb = scene.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        const grab = { x: event.clientX - box.left, y: event.clientY - box.top };
        const start = { x: event.clientX, y: event.clientY };
        let moved = false;
        try { el.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers. */ }
        el.classList.add('dragging');
        const follow = e => {
          if (e.pointerId !== event.pointerId) return;
          if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) moved = true;
          el.style.left = e.clientX - sb.left - grab.x + 'px';
          el.style.top = e.clientY - sb.top - grab.y + 'px';
        };
        const up = e => {
          if (e.pointerId !== event.pointerId) return;
          el.removeEventListener('pointermove', follow);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          el.classList.remove('dragging');
          const now = el.getBoundingClientRect();
          drop(moved ? { x: now.left - sb.left + now.width / 2, y: now.top - sb.top + now.height / 2 } : null);
        };
        el.addEventListener('pointermove', follow);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      },
      inside: (p, where, room = 0) => { const z = zones[where] || mats[where]; return !!z && p.x > z.x - room && p.x < z.x + z.w + room && p.y > z.y - room && p.y < z.y + z.h + room; },
      relayout() {
        const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
        if (!W) return;
        layoutFn?.(W, H, t);
        t.place();
      },
    };
    const observer = KM.watchSize(scene, () => t.relayout());
    t.destroy = () => { observer.disconnect(); scene.remove(); };
    return t;
  };

  // Mats are boxes in scene pixels; a mat box around a zone, with room.
  const around = (z, pad) => ({ x: z.x - pad, y: z.y - pad, w: z.w + pad * 2, h: z.h + pad * 2 });

  // --- War ---
  KM.war = function war(stage, kit, { cards: per = 1, combine = null, seed, deck = null, helper = null, tieBack = false, decks = null, faces = {} } = {}) {
    const check = KM.checkButton();
    let frames = null;
    let deals = 0;
    let state = 'flip';
    const t = KM.cardTable(stage, kit, {
      className: 'war', buttons: [check],
      layout(W, H) {
        const frameH = Math.min(H * 0.3, 150);
        const rise = 0.5;
        const cw = Math.max(30, Math.min(W / 7.2, (H - frameH - 30) / (2 * 1.35 + rise * 2), 110));
        const ch = cw * 1.35;
        t.cw = cw;
        const bandH = ch * (1 + rise);
        const col = [W * 0.04, W * 0.5 - cw / 2, W * 0.96 - cw * 1.2];
        const bands = { adult: 0, her: H - bandH };
        ['adult', 'her'].forEach(who => {
          const y = bands[who];
          t.zone(`${who}-pile`, { x: col[0], y: y + bandH - ch, w: cw * 1.2, h: ch }, 'pile');
          t.zone(`${who}-play`, { x: col[1] - cw * 0.6, y: y + bandH - ch, w: cw * 2.2, h: ch, per }, per > 1 ? 'pairs' : 'spot');
          t.zone(`${who}-won`, { x: col[2], y, w: cw * 1.2, h: bandH }, 'stack');
          t.mat(`${who}-pile`, around(t.zones[`${who}-pile`], cw * 0.12), who === 'her' ? 'her pile' : 'my pile');
          t.mat(`${who}-won`, around(t.zones[`${who}-won`], cw * 0.1), who === 'her' ? 'her won cards' : 'my won cards');
        });
        frames.place({ x: W * 0.12, y: bandH + 6, w: W * 0.76, h: H - bandH * 2 - 12 });
        t.glow(state !== 'flip' ? null : needs('her') ? 'her-pile' : needs('adult') ? 'adult-pile' : null);
      },
    });
    frames = helper ? helper(t.scene, kit) : KM.doubleFrame(t.scene, kit, { className: 'helper-frames' });
    const value = cards => {
      const v = cards.map(c => c.n);
      // Subtracting takes the lesser card from the greater (Subtraction War, Unit 8).
      if (combine === 'subtract') return Math.abs(v[0] - (v[1] || 0));
      return v.reduce((a, b) => a + b, 0);
    };
    // Cards showing on each side: the top `per` cards of its played spot.
    const showing = who => t.of(`${who}-play`).slice(-per);
    const needs = who => t.of(`${who}-play`).length % per !== 0 || t.of(`${who}-play`).length < round * per;
    let round = 1;

    function deal() {
      deals += 1;
      t.clear();
      const from = seed ?? (Date.now() % 10000) + deals;
      if (decks) ['her', 'adult'].forEach((who, k) => t.deck(decks[who], from + k * 7).forEach(n => t.add(n, `${who}-pile`, { make: faces[who] })));
      else t.deck(deck || [...Array(11).keys(), ...Array(11).keys()], from).forEach((n, i) => t.add(n, i % 2 ? 'adult-pile' : 'her-pile'));
      round = 1;
      state = 'flip';
      frames.clear();
      KM.clearReveal(t.scene);
      t.relayout();
      kit.log({ event: 'deal', her: t.of('her-pile').length, adult: t.of('adult-pile').length });
    }
    function flip(who) {
      if (state !== 'flip' || !needs(who)) return;
      const top = t.top(`${who}-pile`);
      if (!top) return;
      t.move(top, `${who}-play`, { faceUp: true });
      kit.sound.tap();
      kit.log({ event: 'flip', who, n: top.n });
      if (!needs('her') && !needs('adult')) {
        const a = value(showing('adult')), b = value(showing('her'));
        if (a === b && t.of('adult-pile').length >= per && t.of('her-pile').length >= per) {
          // Equal: each turns over another on top, and whoever's new card is greater takes them all.
          round += 1;
          kit.log({ event: 'equal', n: a });
        } else if (a === b && tieBack) {
          // Equal, and a pile has run out: each player takes back their own cards.
          ['adult', 'her'].forEach(w => t.of(`${w}-play`).forEach(c => t.move(c, `${w}-won`, { faceUp: false })));
          round = 1;
          kit.log({ event: 'tie-back', n: a });
          if (!t.of('her-pile').length && !t.of('adult-pile').length) state = 'over';
        } else {
          state = 'take';
          kit.log({ event: 'both-up', adult: a, her: b });
        }
      }
      t.relayout();
    }
    function take(to) {
      const middle = [...t.of('adult-play'), ...t.of('her-play')];
      middle.forEach(c => t.move(c, `${to}-won`, { faceUp: false }));
      kit.sound.tap();
      kit.log({ event: 'took', who: to, cards: middle.length, won: { her: t.of('her-won').length, adult: t.of('adult-won').length } });
      round = 1;
      state = 'flip';
      frames.clear();
      if (!t.of('her-pile').length && !t.of('adult-pile').length) {
        state = 'over';
        kit.log({ event: 'game-over', her: t.of('her-won').length, adult: t.of('adult-won').length });
      }
      t.relayout();
    }
    t.onPress((card, event) => {
      if (card.where === 'her-pile' || card.where === 'adult-pile') {
        event.preventDefault();
        kit.sound.unlock();
        KM.clearReveal(t.scene);
        flip(card.where.split('-')[0]);
        return;
      }
      if (state === 'take' && card.where.endsWith('-play')) {
        t.drag(card, event, point => {
          if (point) {
            const to = ['her', 'adult'].find(who => t.inside(point, `${who}-won`, t.cw * 0.4));
            if (to) { take(to); return; }
          }
          t.relayout();
        });
      }
    });
    check.addEventListener('click', () => {
      kit.sound.unlock();
      const a = showing('adult'), b = showing('her');
      if (!a.length && !b.length) return;
      if (helper) { frames.show({ adult: a.map(c => c.n), her: b.map(c => c.n) }, t); kit.sound.tap(); return; }
      [[0, a], [1, b]].forEach(([i, list]) => {
        frames.set(i, 0);
        if (!list.length) return;
        if (combine === 'add' && list.length > 1) { frames.add(i, list[0].n); frames.add(i, list[1].n, 'walnut'); }
        else if (combine === 'subtract' && list.length > 1) { frames.set(i, list[0].n); frames.remove(i, list[1].n); frames.ghost(i, Math.min(list[1].n, list[0].n)); }
        else frames.set(i, value(list));
      });
      frames.check([a.length ? 0 : null, b.length ? 1 : null].filter(i => i !== null));
      kit.sound.tap();
    });
    deal();
    return {
      setAmount() {},
      again: deal,
      nextRound: deal,
      destroy: t.destroy,
      flip, take,
      get state() { return state; },
      get piles() { return Object.fromEntries(['her-pile', 'adult-pile', 'her-play', 'adult-play', 'her-won', 'adult-won'].map(w => [w, t.of(w).map(c => c.n)])); },
      table: t, frames,
    };
  };

  // --- Least to Greatest and Greatest to Least ---
  KM.orderGame = function orderGame(stage, kit, { direction = 'up', seed } = {}) {
    const check = KM.checkButton();
    const pass = KM.childButton('Pass', 'pass-button', '<span class="pass-icon" aria-hidden="true"></span>');
    let turnOf = 'adult';
    let passes = 0;
    let lastBy = null;
    let deals = 0;
    let showing = false;
    let over = false;
    let hideTimer = null;
    const t = KM.cardTable(stage, kit, {
      className: 'order-game', buttons: [pass, check],
      layout(W, H) {
        const cw = Math.max(30, Math.min(W / 9.5, H / (3 * 1.35 + 1.1), 100));
        const ch = cw * 1.35;
        t.cw = cw;
        const gap = (H - ch * 3 - cw * 0.6) / 2;
        const wonW = cw * 1.5;
        const handW = Math.min(W - wonW - cw * 0.8, cw * 5.2);
        const hx = (W - wonW - handW) / 2;
        const ys = { adult: cw * 0.6 * 0.5, row: ch + gap + cw * 0.3, her: H - ch };
        t.zone('adult', { x: hx, y: ys.adult, w: handW, h: ch }, 'fan');
        t.zone('her', { x: hx, y: ys.her, w: handW, h: ch }, 'fan');
        t.zone('adult-won', { x: W - wonW, y: 0, w: wonW, h: ch * 1.45 }, 'stack');
        t.zone('her-won', { x: W - wonW, y: H - ch * 1.45, w: wonW, h: ch * 1.45 }, 'stack');
        t.zone('pile', { x: 4, y: ys.row, w: cw * 1.2, h: ch }, 'pile');
        t.zone('row', { x: cw * 1.6, y: ys.row, w: W - cw * 1.8, h: ch }, 'row');
        t.mat('adult', around(t.zones.adult, cw * 0.12), 'my hand');
        t.mat('her', around(t.zones.her, cw * 0.12), 'her hand');
        t.mat('row', around(t.zones.row, cw * 0.1), 'the row');
        t.glow(over ? null : turnOf);
      },
    });
    const better = (a, b) => (direction === 'up' ? a > b : a < b);
    const last = () => t.top('row');
    const playable = who => t.of(who).filter(c => {
      const end = last();
      if (!end) {
        const values = t.of(who).map(x => x.n);
        return c.n === (direction === 'up' ? Math.min(...values) : Math.max(...values));
      }
      return better(c.n, end.n);
    });

    function deal() {
      deals += 1;
      t.clear();
      const values = t.deck([...Array(11).keys(), ...Array(11).keys()], seed ?? (Date.now() % 10000) + deals);
      values.forEach((n, i) => t.add(n, i < 4 ? 'her' : i < 8 ? 'adult' : 'pile', { faceUp: i < 4 }));
      turnOf = 'adult';
      passes = 0;
      lastBy = null;
      over = false;
      KM.clearReveal(t.scene);
      t.relayout();
      kit.log({ event: 'deal', her: t.of('her').map(c => c.n), adult: t.of('adult').map(c => c.n) });
    }
    function draw(who) {
      const top = t.top('pile');
      if (top) t.move(top, who, { faceUp: who === 'her' || showing });
    }
    function nextTurn() {
      turnOf = turnOf === 'her' ? 'adult' : 'her';
      if (!t.of('her').length && !t.of('adult').length) finish();
      t.relayout();
      kit.log({ event: 'turn', who: turnOf });
    }
    function finish() {
      over = true;
      kit.log({ event: 'game-over', her: t.of('her-won').length, adult: t.of('adult-won').length });
    }
    function play(card) {
      if (over || card.where !== turnOf) return;
      t.move(card, 'row', { faceUp: true });
      lastBy = turnOf;
      passes = 0;
      kit.sound.tap();
      kit.log({ event: 'played', who: turnOf, n: card.n, row: t.of('row').map(c => c.n) });
      draw(turnOf);
      nextTurn();
    }
    function passTurn() {
      if (over) return;
      kit.sound.unlock();
      KM.clearReveal(t.scene);
      passes += 1;
      kit.log({ event: 'pass', who: turnOf, passes });
      if (passes >= 2) {
        const rowCards = t.of('row');
        if (rowCards.length && lastBy) {
          // Both passed: the row goes to whoever played its last card, and the other starts the next row.
          rowCards.forEach(c => t.move(c, `${lastBy}-won`, { faceUp: false }));
          kit.log({ event: 'row-won', who: lastBy, cards: rowCards.length });
          turnOf = lastBy === 'her' ? 'adult' : 'her';
          passes = 0;
          lastBy = null;
          kit.sound.tap();
          t.relayout();
          return;
        }
        // Both passed on an empty row: no one can play.
        finish();
        t.relayout();
        return;
      }
      nextTurn();
    }
    pass.addEventListener('click', passTurn);
    function show(on) {
      clearTimeout(hideTimer);
      if (on) {
        showing = true;
        t.of('adult').forEach(c => t.turn(c, true));
        kit.log({ event: 'my-cards', shown: true });
      } else {
        hideTimer = setTimeout(() => {
          showing = false;
          t.of('adult').forEach(c => t.turn(c, false));
          kit.log({ event: 'my-cards', shown: false });
        }, 1500);
      }
    }
    // The adult presses their hand to peek; while it shows, a tap plays a card.
    t.onPress((card, event) => {
      kit.sound.unlock();
      KM.clearReveal(t.scene);
      if (card.where === 'her') { event.preventDefault(); if (turnOf === 'her') play(card); return; }
      if (card.where === 'adult') {
        event.preventDefault();
        const wasShowing = showing;
        show(true);
        const up = () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); show(false); if (wasShowing && turnOf === 'adult') play(card); };
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
      }
    });
    const release = KM.holdButton('my-cards', { down: () => show(true), up: () => show(false) });
    check.addEventListener('click', () => {
      kit.sound.unlock();
      t.cards.forEach(c => c.el.classList.remove('playable'));
      const can = playable('her');
      can.forEach(c => c.el.classList.add('playable'));
      if (can.length) KM.reveal(t.scene, [{ els: can.map(c => c.el) }], kit);
      kit.log({ event: 'playable', cards: can.map(c => c.n) });
      kit.sound.tap();
    });
    deal();
    return {
      setAmount() {},
      again: deal,
      nextRound: deal,
      action(id) { if (id === 'my-cards' && !showing) { show(true); show(false); } },
      destroy() { clearTimeout(hideTimer); release(); t.destroy(); },
      play: n => { const c = t.of(turnOf).find(x => x.n === n); if (c) play(c); },
      pass: passTurn, show,
      get turn() { return turnOf; },
      get over() { return over; },
      get hands() { return { her: t.of('her').map(c => c.n), adult: t.of('adult').map(c => c.n), row: t.of('row').map(c => c.n), pile: t.of('pile').length, herWon: t.of('her-won').length, adultWon: t.of('adult-won').length }; },
      playable: () => playable('her').map(c => c.n),
      table: t,
    };
  };

  // --- The 1-and-2 index cards ---
  // An index card's face: her own lines (in the card's 140 by 120 units), or a printed numeral.
  KM.indexCardFace = function indexCardFace(n, lines) {
    const ink = lines && lines.length
      ? lines.map(points => `<path d="${KMTrace.inkPath(points)}" class="ic-ink"/>`).join('')
      : (() => {
        const { glyph } = KMTrace.geometry(n);
        const s = 92 / 152;
        return `<g class="ic-print" transform="translate(${70 - glyph.w * s / 2} ${4 + 26 * s}) scale(${s})">${glyph.strokes.map(st => `<path d="${KMTrace.strokeD(st)}"/>`).join('')}</g>`;
      })();
    return `<svg viewBox="0 0 140 120" aria-hidden="true"><rect class="ic-face" x="1" y="1" width="138" height="118" rx="6"/>
      <path class="ic-rule" d="M10 24 H130"/>${ink}</svg>`;
  };
  function indexCard(n, lines) {
    const el = document.createElement('div');
    el.className = 'race-card face-down';
    el.dataset.n = n;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'index card, face down');
    el.innerHTML = `<span class="rc-front">${KM.indexCardFace(n, lines)}</span><span class="rc-back"></span>`;
    return el;
  }

  KM.racePile = function racePile(scene, kit, { cards = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2], lines = () => null, seed = 141, onFlip = () => {} } = {}) {
    let pile = [];
    let played = [];
    let shuffles = 0;
    let box = { x: 0, y: 0, w: 100, h: 60 };
    const els = cards.map((n, i) => {
      const el = indexCard(n, lines(i));
      el.dataset.card = i;
      scene.append(el);
      el.addEventListener('click', () => { if (pile.includes(i) && pile[pile.length - 1] === i) flip(); });
      return el;
    });
    const mat = KM.surface(scene, 'race-mat');
    scene.insertBefore(mat, els[0]);
    function shuffle() {
      shuffles += 1;
      pile = KM.shuffle(cards.map((_, i) => i), KM.seeded(seed + shuffles * 17));
      played = [];
      els.forEach(el => { el.classList.add('face-down'); el.classList.remove('face-up'); el.setAttribute('aria-label', 'index card, face down'); });
      place();
      kit.log({ event: 'race-shuffle', cards: pile.map(i => cards[i]) });
    }
    function place(b = box) {
      box = b;
      const cw = Math.min(b.w / 2.4, b.h / 0.95), ch = cw * 120 / 140;
      const px = b.x + (b.w - cw * 2.25) / 2, py = b.y + (b.h - ch) / 2;
      KM.fit(mat, { x: px - 6, y: py - 8, w: cw + 12, h: ch + 16 });
      pile.forEach((i, k) => {
        const s = Math.min(k, 5);
        KM.fit(els[i], { x: px - s * 1.2, y: py - s * 1.5, w: cw, h: ch });
        els[i].style.zIndex = 3 + k;
      });
      played.forEach((i, k) => {
        KM.fit(els[i], { x: px + cw * 1.25 + Math.min(k, 6) * 2, y: py + Math.min(k, 6) * 1.5, w: cw, h: ch });
        els[i].style.zIndex = 3 + k;
      });
    }
    function flip() {
      if (!pile.length) shuffle();
      const i = pile.pop();
      played.push(i);
      const el = els[i];
      el.classList.remove('face-down');
      el.classList.add('face-up');
      el.setAttribute('aria-label', `index card ${cards[i]}`);
      place();
      kit.sound.unlock();
      kit.sound.tap();
      kit.log({ event: 'race-flip', n: cards[i], left: pile.length });
      onFlip(cards[i]);
      return cards[i];
    }
    shuffle();
    return {
      place, flip, shuffle, els, mat,
      reset: shuffle,
      glow(on) { mat.classList.toggle('turn', on); },
      get current() { return played.length ? cards[played[played.length - 1]] : null; },
      get left() { return pile.length; },
      destroy() { els.forEach(el => el.remove()); mat.remove(); },
    };
  };

  // --- 1 or 2 more, 1 or 2 less, with number cards ---
  KM.flipAnswer = function flipAnswer(stage, kit, { op = 'more', passes, onPass = () => {} } = {}) {
    const scene = KM.makeScene(stage, 'flip-answer');
    const check = KM.checkButton();
    const row = KM.buttonRow(scene, [check]);
    const frame = KM.tenFrame('fa-frame');
    scene.append(frame);
    const stackBed = KM.surface(scene, 'fa-bed');
    let pass = 0;
    let deck = [];
    let turned = null;
    let cards = [];
    let cw = 60;
    function build(p = 0, first = null) {
      pass = p;
      const values = passes[pass].deck;
      const rest = KM.shuffle(values.filter(v => v !== first), KM.seeded(1400 + pass * 7));
      // The top of the stack is the last card: the Guide's first card goes there.
      deck = first === null ? rest : [...rest, first];
      cards.forEach(c => c.remove());
      cards = deck.map(n => {
        const el = TKNumbers.card(n, { faceUp: false, className: 'fa-card' });
        scene.insertBefore(el, row);
        el.addEventListener('click', () => { if (el === cards[cards.length - 1 - deckIndex()] && !el.classList.contains('face-up')) turnTop(); });
        return el;
      });
      turned = null;
      frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
      KM.clearReveal(scene);
      layout();
      kit.log({ event: 'stack', pass, by: passes[pass].by, cards: deck.slice() });
      onPass(pass);
    }
    // Cards still face down are the first ones in `cards` order reversed: the top of the stack is the last.
    let used = 0;
    const deckIndex = () => used;
    function turnTop() {
      if (used >= cards.length) return null;
      kit.sound.unlock();
      KM.clearReveal(scene);
      frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
      const el = cards[cards.length - 1 - used];
      used += 1;
      TKNumbers.turn(el, true);
      turned = +el.dataset.n;
      layout();
      kit.sound.tap();
      kit.log({ event: 'turned', n: turned, by: passes[pass].by, op });
      return turned;
    }
    function layout() {
      const W = scene.clientWidth, H = scene.clientHeight - row.offsetHeight - 14;
      if (!W) return;
      const cell = Math.min(W * 0.86 / 10.4, H * 0.16, 84);
      frame.style.setProperty('--cell', cell + 'px');
      const fh = cell * 1.24;
      cw = Math.max(40, Math.min(W / 5, (H - fh - 40) / 1.35 * 0.9, 150));
      const ch = cw * 1.35;
      const top = Math.max(0, (H - fh - ch - 30) / 2);
      const sx = W / 2 - cw * 1.2;
      KM.fit(stackBed, { x: sx - 8, y: top - 8, w: cw * 2.5 + 16, h: ch + 16 });
      cards.forEach((el, i) => {
        const fromTop = cards.length - 1 - i;
        const up = fromTop < used;
        if (up) {
          const k = used - 1 - fromTop;
          KM.fit(el, { x: sx + cw * 1.3 + Math.min(k, 5) * 1.5, y: top + Math.min(k, 5) * 1.5, w: cw, h: ch });
          el.style.zIndex = 30 - k;
        } else {
          const k = Math.min(i, 6);
          KM.fit(el, { x: sx - k * 1.2, y: top - k * 1.4 + 6, w: cw, h: ch });
          el.style.zIndex = 2 + i;
        }
      });
      KM.placeFrame(frame, { x: 0, y: H - fh, w: W, h: fh });
    }
    check.addEventListener('click', () => {
      if (turned === null) return;
      kit.sound.unlock();
      const by = passes[pass].by;
      const cells = [...frame.querySelectorAll('.cell')];
      cells.forEach(c => c.replaceChildren());
      const start = cells.slice(0, turned).map(c => { const b = KM.block('maple'); c.append(b); return b; });
      kit.sound.tap();
      const answer = op === 'more' ? turned + by : turned - by;
      setTimeout(() => {
        const groups = [];
        if (op === 'more') {
          const added = cells.slice(turned, turned + by).map(c => { const b = KM.block('walnut'); c.append(b); return b; });
          const all = [...start, ...added];
          groups.push({ els: all, n: answer, tone: 0 }, { els: added, tone: 1 });
        } else {
          const lifted = start.slice(Math.max(0, turned - by));
          lifted.forEach(b => b.classList.add('lifted-off'));
          const left = start.slice(0, Math.max(0, turned - by));
          groups.push(left.length ? { els: left, n: answer, tone: 0 } : { els: [cells[0]], n: answer, tone: 0 }, { els: lifted, tone: 1 });
        }
        kit.sound.tap();
        KM.reveal(scene, groups, kit);
        kit.log({ event: 'answer', n: turned, by, op, answer });
      }, 500 / kit.drawPace());
    });
    function next() {
      if (used >= cards.length) {
        // The stack is done: it comes back for the next pass (or the first again).
        used = 0;
        build((pass + 1) % passes.length, passes[(pass + 1) % passes.length].first ?? null);
        return;
      }
      frame.querySelectorAll('.cell').forEach(c => c.replaceChildren());
      KM.clearReveal(scene);
      turned = null;
      layout();
      kit.log({ event: 'next-card', left: cards.length - used });
    }
    const observer = KM.watchSize(scene, layout);
    used = 0;
    build(0, passes[0].first ?? null);
    let opened = false;
    return {
      // The picker chooses a card: it comes to the top of the stack and turns over.
      setAmount(value) {
        if (!opened) { opened = true; return; }
        const i = cards.findIndex((el, k) => +el.dataset.n === value && cards.length - 1 - k >= used);
        if (i < 0) return;
        const [el] = cards.splice(i, 1);
        cards.splice(cards.length - used, 0, el);
        turnTop();
      },
      setting(id, value) { if (id === 'pass' && value !== pass) { used = 0; build(value, null); } },
      nextRound: next,
      again() { used = 0; build(pass, passes[pass].first ?? null); },
      destroy() { observer.disconnect(); scene.remove(); },
      turnTop,
      get turned() { return turned; },
      get pass() { return pass; },
      get left() { return cards.length - used; },
      get deck() { return cards.map(el => +el.dataset.n); },
    };
  };
  void ROUND_FONT;
})();
