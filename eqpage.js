/* Equations on workbook pages (Unit 5 on; Unit 8 adds −): writing boxes with printed + and = between them,
   boxes with a gray number to trace, printed equations followed by an answer box, and the Counters helper.

   KMEqPage.row(api, id, x, y, h, items) lays a row of boxes and signs from x, with boxes h tall, and returns
     its width. items: { gray: n } (a box with a gray number to trace, part of the page), { answer: n } (a box
     she writes in; Check lays n faintly in it), a sign '+', '=' or '−' printed in black on the middle line, or
     { space: k } (an empty gap k box-heights wide).
     Box i is named `${id}-${i}`.
   KMEqPage.rowWidth(h, items) is that width, for centering.
   KMEqPage.printed(api, id, x, y, h, a, b, answer, { sign }) prints `a+b=` large in black and one answer box
     after it; returns the width. KMEqPage.printedWidth(h, a, b).
   KMEqPage.counters({ both }) → an extend(context) for page.js: Counters (a panel action) slides out a strip
     below the page with a one-row ten-frame and a pile of maple and a pile of walnut blocks (KM.blockFrame); a tap
     on a pile adds a block, a tap on a block sends it back. Again clears it. Nothing there touches the page.
     both: [[a, b], ...] adds Both ways, the double ten-frame with a then b on top and b then a below, ringed with
     the total; each tap on Both ways steps to the next pair. */
const KMEqPage = (() => {
  const n = v => +(+v).toFixed(1);
  const BW = 0.78;   // a writing box's width for its height (two digits fit)
  const SIGN_W = 0.5;
  const signText = (x, cy, h, sign) => KMArt.text(x, cy + h * 0.16, h * 0.46, sign, { weight: 600, fill: '#2f2a24', extra: 'class="printed-sign"' });

  function grayBox(api, id, box, value) {
    const g = api.box(id, box, { html: `<rect x="${n(box.x)}" y="${n(box.y)}" width="${n(box.w)}" height="${n(box.h)}" rx="10" class="write-box gray-box"/>` });
    const lines = KMTrace.el('g', { class: 'writing-lines' }, g);
    const lh = Math.min(box.h, box.w * 1.4);
    const inner = { x: box.x + 8, y: box.y + (box.h - lh) / 2, w: box.w - 16, h: lh };
    KMTrace.writingLines(lines, inner);
    KMTrace.faintGlyph(KMTrace.el('g', { class: 'gray-trace' }, g), value, { x: box.x, y: box.y + (box.h - lh) / 2, w: box.w, h: lh });
    g.dataset.gray = value;
    return g;
  }
  const itemW = (h, item) => (typeof item === 'string' ? h * SIGN_W : item.space !== undefined ? h * item.space : h * BW);
  const rowWidth = (h, items) => items.reduce((s, item) => s + itemW(h, item), 0);
  function row(api, id, x, y, h, items) {
    let cx = x;
    items.forEach((item, i) => {
      const w = itemW(h, item);
      if (item.space !== undefined) { cx += w; return; }
      if (typeof item === 'string') api.art(signText(cx + w / 2, y + h / 2, h, item));
      else if (item.gray !== undefined) grayBox(api, `${id}-${i}`, { x: cx + 4, y, w: w - 8, h }, item.gray);
      else api.box(`${id}-${i}`, { x: cx + 4, y, w: w - 8, h }, { answer: item.answer ?? null, write: true });
      cx += w;
    });
    return cx - x;
  }
  // A printed equation: each number and sign as its own text, so they sit evenly.
  const printedWidth = (h, a, b) => (String(a).length + String(b).length) * h * 0.42 + 2 * h * 0.5 + h * BW;
  function printed(api, id, x, y, h, a, b, answer, { sign = '+' } = {}) {
    const size = h * 0.62, base = y + h / 2 + size * 0.35;
    let cx = x;
    [[String(a), 0.42 * String(a).length], [sign, 0.5], [String(b), 0.42 * String(b).length], ['=', 0.5]].forEach(([t, k]) => {
      api.art(KMArt.text(cx + h * k / 2, base, size, t, { weight: 600, fill: '#2f2a24', extra: 'class="printed-eq"' }));
      cx += h * k;
    });
    api.box(id, { x: cx + 4, y, w: h * BW - 8, h }, { answer, write: true });
    return cx + h * BW - x;
  }

  // --- The Counters helper beside a page ---
  function counters({ both = null } = {}) {
    return context => {
      const { kit } = context;
      const strip = document.createElement('div');
      strip.className = 'page-counters';
      strip.hidden = true;
      context.insert(strip);
      const bf = KM.blockFrame(strip, kit, { className: 'page-helper' });
      let df = null, pairIndex = -1;
      const height = () => (strip.hidden ? 0 : strip.offsetHeight + 8);
      function size() {
        const w = context.sheet.clientWidth || 600;
        const h = df ? Math.max(120, Math.min(220, w * 0.3)) : Math.max(64, Math.min(110, w * 0.11));
        strip.style.height = h + 'px';
        if (df) df.place({ x: 4, y: 4, w: strip.clientWidth - 8, h: h - 8 });
        else bf.place({ x: 4, y: 4, w: strip.clientWidth - 8, h: h - 8 });
      }
      function showBoth() {
        if (!both) return;
        strip.hidden = false;
        pairIndex = (pairIndex + 1) % both.length;
        const [a, b] = both[pairIndex];
        bf.el.hidden = true;
        if (!df) df = KM.doubleFrame(strip, kit, { className: 'page-both' });
        df.el.hidden = false;
        df.clear();
        df.add(0, a); df.add(0, b, 'walnut');
        df.add(1, b); df.add(1, a, 'walnut');
        size();
        context.layout();
        df.check([0, 1]);
        kit.sound.tap();
        kit.log({ event: 'both-ways', pair: [a, b] });
      }
      return {
        action(id) {
          if (id === 'counters') {
            KM.clearReveal(strip);
            if (df) { df.el.remove(); df = null; }
            bf.el.hidden = false;
            strip.hidden = !strip.hidden;
            if (!strip.hidden) size();
            context.layout();
            kit.sound.tap();
            kit.log({ event: strip.hidden ? 'counters-closed' : 'counters-open' });
          } else if (id === 'both') showBoth();
        },
        again() { bf.clear(); KM.clearReveal(strip); },
        height,
        layout() { if (!strip.hidden) size(); },
        get helper() { return bf; },
        get both() { return df; },
        get open() { return !strip.hidden; },
      };
    };
  }

  return { row, rowWidth, printed, printedWidth, counters, grayBox, BW };
})();
