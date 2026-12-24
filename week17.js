/* Week 17 (Unit 5): Addition Practice. Number cards 0 to 5 and 6 to 10 (as 4.3a), adding on the ten-frame
   (16.4b's model, with Onto frame), Race to 10 with equations, drawing tallies, Addition War (addwar.js),
   an AABB pattern with Hide, and workbook pages 65 to 68. */
(() => {
  const R = KM.registry;

  // --- 17.1a and 17.2a: more number cards, as 4.3a ---
  R['17.1a'] = { ...R['4.3a'], amounts: { label: 'Number', min: 0, max: 5, sequence: [0, 1, 2, 3, 4, 5] } };
  R['17.2a'] = { ...R['4.3a'], amounts: { label: 'Number', min: 6, max: 10, sequence: [6, 7, 8, 9, 10] } };

  // --- 17.1b Add on the Ten-Frame: 16.4b's paper and blocks, with Onto frame ---
  R['17.1b'] = KM.modelPart({ problems: [304, 206, 703, 405, 700], frame: true });
  R['17.1c'] = KMPage.definition(65, '17.1');

  // --- 17.2b Play Race to 10: 14.1's race with a deck of 0s, 1s and 2s, and each turn's equation ---
  R['17.2b'] = {
    rounds: true,
    mount: (stage, kit) => KM.frameRace(stage, kit, { op: 'more', deck: [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2], equation: true, seed: 172 }),
  };
  R['17.2c'] = KMPage.definition(66, '17.2');

  // --- 17.3a Draw Tallies: the number card stack, a blank index card, and her tally cards beside ---
  const TALLY_KEY = 'k-math-tally-cards';
  R['17.3a'] = {
    mount(stage, kit) {
      const check = KM.checkButton();
      const d = KM.drawn(stage, kit, { className: 'draw-tallies', buttons: [check] });
      const stackG = d.g('tally-stack');
      const turnedG = d.g('turned-card');
      const cardG = d.g('her-tally-card');
      const inkG = d.g('her-ink');
      const marks = d.g('check-marks');
      const keptG = d.g('kept-tally-cards');
      const papers = KMTally.papers(d, kit);
      let W = 1000, H = 560, wide = true, deck = [], turned = null, kept = [], deals = 0;
      const boxes = () => (wide
        ? { stack: { x: 40, y: 110, w: 170, h: 146 }, turned: { x: 40, y: 300, w: 170, h: 146 }, card: { x: 250, y: 40, w: 540, h: 460 }, kept: { x: 820, y: 110, w: 150, h: 129 } }
        : { stack: { x: 40, y: 30, w: 190, h: 163 }, turned: { x: 280, y: 30, w: 190, h: 163 }, card: { x: 40, y: 240, w: 680, h: 580 }, kept: { x: 540, y: 30, w: 180, h: 154 } });
      const tallyBox = () => { const c = boxes().card; return { x: c.x + 50, y: c.y + c.h * 0.24, w: c.w - 100, h: c.h * 0.52 }; };
      const cardRect = (b, cls) => `<rect class="${cls}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8"/>`;
      const hit = d.el('rect', { class: 'stack-hit', fill: 'transparent' }, d.svg);
      // Read from the pointer itself: the drawing surface under it takes over touches, so no click follows.
      hit.addEventListener('pointerdown', event => { event.preventDefault(); event.stopPropagation(); kit.sound.unlock(); turnNext(); });
      function draw() {
        const b = boxes();
        const left = deck.length;
        stackG.innerHTML = left
          ? Array.from({ length: Math.min(left, 5) }, (_, k) => cardRect({ ...b.stack, x: b.stack.x - k * 2, y: b.stack.y - k * 3 }, 'tally-back')).join('')
          : cardRect(b.stack, 'tally-empty');
        Object.entries({ x: b.stack.x - 10, y: b.stack.y - 20, width: b.stack.w + 20, height: b.stack.h + 30 }).forEach(([k, v]) => hit.setAttribute(k, v));
        turnedG.innerHTML = turned === null ? '' : `${cardRect(b.turned, 'tally-face')}${KMArt.text(b.turned.x + b.turned.w / 2, b.turned.y + b.turned.h * 0.74, b.turned.h * 0.6, String(turned), { weight: 600, fill: '#2f2a24' })}`;
        cardG.innerHTML = cardRect(b.card, 'tally-index-card');
        keptG.innerHTML = kept.map((k, i) => {
          const s = b.kept.w / b.card.w;
          const y = b.kept.y + i * Math.min(26, (H - b.kept.y - b.kept.h - 20) / 10);
          return `<g class="kept-card" data-n="${k.n}">${cardRect({ x: b.kept.x, y, w: b.kept.w, h: b.kept.h }, 'tally-index-card')}
            <g transform="translate(${b.kept.x} ${y}) scale(${s}) translate(${-b.card.x} ${-b.card.y})">${k.ink}</g></g>`;
        }).join('');
        d.svg.append(hit);
      }
      d.onLayout((w, h) => {
        wide = w / h > 1.1;
        W = wide ? 1000 : 760;
        H = wide ? 560 : 860;
        d.size(W, H);
        const paper = papers.list.hers || papers.add('hers', boxes().card, { parent: inkG });
        paper.box = boxes().card;
        draw();
      });
      function keep() {
        if (turned === null || !papers.lines('hers').length) return;
        kept.push({ n: turned, ink: inkG.innerHTML });
        try {
          const saved = JSON.parse(localStorage.getItem(TALLY_KEY) || '{}');
          saved[turned] = papers.lines('hers').map(l => l.path.getAttribute('d'));
          localStorage.setItem(TALLY_KEY, JSON.stringify(saved));
        } catch (e) { /* no storage: the cards stay on the screen only */ }
        kit.log({ event: 'tally-card-kept', n: turned, cards: kept.length });
      }
      function turnNext() {
        if (!deck.length) return;
        keep();
        papers.clear();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        turned = deck.pop();
        kit.sound.tap();
        kit.log({ event: 'tally-turn', n: turned, left: deck.length });
        draw();
      }
      function deal() {
        deals += 1;
        deck = KM.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], KM.seeded(173 + deals * 31));
        turned = null;
        kept = [];
        papers.clear();
        marks.replaceChildren();
        KM.clearReveal(d.scene);
        draw();
        kit.log({ event: 'tally-deal' });
      }
      check.addEventListener('click', () => {
        kit.sound.unlock();
        if (turned === null) return;
        kit.sound.tap();
        marks.replaceChildren();
        KMTally.faint(marks, turned, tallyBox());
        KM.reveal(d.scene, [{ box: d.toScene(tallyBox()), n: turned, tone: 1 }], kit);
        kit.log({ event: 'tally-check', n: turned, drawn: papers.lines('hers').length });
      });
      d.fit();
      deal();
      const toPage = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(d.svg.getScreenCTM()); return { x: p.x, y: p.y }; };
      return {
        setAmount() {},
        again: deal,
        destroy: d.destroy,
        get turned() { return turned; }, get left() { return deck.length; }, get kept() { return kept.map(k => k.n); },
        lines: () => papers.lines('hers').length,
        stackPoint() { const b = boxes().stack; return toPage(b.x + b.w / 2, b.y + b.h / 2); },
        herPoint(fx, fy) { const b = tallyBox(); return toPage(b.x + b.w * fx, b.y + b.h * fy); },
      };
    },
  };

  R['17.3b'] = { rounds: true, mount: (stage, kit) => KM.additionWar(stage, kit, { helpers: 1 }) };
  R['17.3c'] = KMPage.definition(67, '17.3');

  // --- 17.4a Extend an AABB Pattern: triangle, triangle, diamond, diamond; Hide covers a block ---
  const T = 'triangle', Bl = 'blue';
  R['17.4a'] = {
    actions: [{ id: 'hide', label: 'Hide' }],
    mount(stage, kit) {
      const h = KM.patternStrip(stage, kit, { patterns: [{ name: 'AABB', rule: [T, T, Bl, Bl], start: [T, T, Bl, Bl, T, T], extend: 14 }], hide: true, kinds: [T, Bl], turns: { blue: 4 } });
      h.setAmount(0);
      return { ...h, setAmount() {} , get kinds() { return h.kinds; }, get covered() { return h.covered; }, get laid() { return h.laid; }, get rings() { return h.rings; } };
    },
  };

  R['17.4b'] = { rounds: true, mount: (stage, kit) => KM.additionWar(stage, kit, { helpers: 2 }) };
  R['17.4c'] = KMPage.definition(68, '17.4');
})();
