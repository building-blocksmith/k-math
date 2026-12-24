/* Number examples (Blackline Master 5), from Lesson 20.4 on: a reference sheet of 1 to 10 on writing lines,
   each with its starting dot and numbered arrows, drawn from the tracing tool's own glyphs, so it matches
   Show me. The Number examples button in the panel opens it beside the workbook page (at the right on a wide
   screen, above the page on a tall one) and closes it again. It shows only 1 to 10, as the Guide's sheet does.

   KMExamples.applies(lessonId) is true from 20.4 on; KMExamples.wrap(definition) adds the toggle (id
   'examples') to a workbook part's definition and lays the page and the sheet side by side. The page's own
   handle passes through, so everything it offers (cells, marks, half...) is unchanged. */
const KMExamples = (() => {
  const applies = lessonId => {
    const [week, lesson] = String(lessonId).split('.').map(Number);
    return week > 20 || (week === 20 && lesson >= 4);
  };

  // The ten numbers, each a copy of a tracing cell with its dot and arrows, not for drawing on.
  function sheet(kit) {
    const el = document.createElement('div');
    el.className = 'number-examples';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'number examples, 1 to 10, with starting dots and arrows');
    for (let n = 1; n <= 10; n += 1) {
      const cell = KMTrace.cell({ n, kit, index: -1 });
      const copy = cell.model();
      copy.setAttribute('class', 'example-svg');
      const wrap = document.createElement('div');
      wrap.className = 'example-cell';
      wrap.dataset.n = n;
      wrap.append(copy);
      el.append(wrap);
    }
    return el;
  }

  function wrap(definition) {
    return {
      ...definition,
      toggles: [...(definition.toggles || []), { id: 'examples', label: 'Number examples', value: false }],
      mount(stage, kit, options) {
        const holder = document.createElement('div');
        holder.className = 'examples-wrap';
        const host = document.createElement('div');
        host.className = 'examples-host';
        holder.append(host);
        stage.append(holder);
        const inner = definition.mount(host, kit, options);
        let panel = null;
        let on = false;
        function layout() {
          const w = holder.clientWidth, h = holder.clientHeight;
          if (!w) return;
          if (!on || !panel) {
            Object.assign(host.style, { left: '0px', top: '0px', width: w + 'px', height: h + 'px' });
            return;
          }
          const cells = [...panel.children];
          const wide = w > h * 1.15;
          let cols, pw, ph;
          if (wide) {
            cols = 2;
            pw = Math.min(w * 0.24, h * 0.46, 260);
            ph = h;
            Object.assign(host.style, { left: '0px', top: '0px', width: w - pw - 14 + 'px', height: h + 'px' });
            KM.fit(panel, { x: w - pw, y: 0, w: pw, h: ph });
          } else {
            // One row of ten above the page (two rows of five on a very narrow one), at most a fifth of the height.
            cols = w / h > 0.62 ? 10 : 5;
            pw = w;
            const rows = 10 / cols;
            ph = Math.min(h * 0.2, (w / cols) * 1.15 * rows);
            Object.assign(host.style, { left: '0px', top: ph + 12 + 'px', width: w + 'px', height: h - ph - 12 + 'px' });
            KM.fit(panel, { x: 0, y: 0, w: pw, h: ph });
          }
          const rows = Math.ceil(10 / cols);
          const pad = 6;
          const cw = (pw - pad * 2) / cols, chh = (ph - pad * 2) / rows;
          cells.forEach((cell, i) => {
            const svg = cell.querySelector('svg');
            const [, , vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number);
            const s = Math.min(cw * 0.94 / vw, chh * 0.94 / vh);
            const c = i % cols, r = Math.floor(i / cols);
            Object.assign(cell.style, { left: pad + c * cw + (cw - vw * s) / 2 + 'px', top: pad + r * chh + (chh - vh * s) / 2 + 'px', width: vw * s + 'px', height: vh * s + 'px' });
          });
        }
        function set(value) {
          on = !!value;
          if (on && !panel) { panel = sheet(kit); holder.append(panel); }
          if (panel) panel.hidden = !on;
          layout();
          kit.log({ event: on ? 'examples-open' : 'examples-closed' });
        }
        const observer = new ResizeObserver(layout);
        observer.observe(holder);
        if (options?.settings?.examples) set(true);
        else layout();
        return new Proxy(inner, {
          get(target, key) {
            if (key === 'setting') return (id, value) => (id === 'examples' ? set(value) : target.setting?.(id, value));
            if (key === 'destroy') return () => { target.destroy(); observer.disconnect(); holder.remove(); };
            if (key === 'examples') return on;
            return Reflect.get(target, key);
          },
        });
      },
    };
  }

  return { applies, wrap, sheet };
})();
