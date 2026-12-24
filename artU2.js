/* K Math's drawings for Unit 2 (Weeks 5 to 8), in the same look as art.js and art2.js: markers, crayons
   and colored pencils, spoons, lids, autumn things for the workbook's sorting pages, a cat with rectangles,
   pictures to fold for symmetry, a child to draw on, her hands lying flat, and a mirror with a girl and a
   grown-up. Each returns SVG markup for a local box, or an object with the markup and the geometry a part
   needs (a lid's rim, a hand's outline, the cat's rectangles, each person's middle line). */
(() => {
  const n = v => +(+v).toFixed(1);
  const { shadow } = KMArt;
  const LINE = '#5f554a';
  const pt = p => `${n(p[0])} ${n(p[1])}`;

  const defs = `<linearGradient id="ku-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3f4"/><stop offset="0.45" stop-color="#c3c9ce"/><stop offset="1" stop-color="#8e979f"/></linearGradient>
    <radialGradient id="ku-steel-r" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#f4f6f7"/><stop offset="0.6" stop-color="#c4cacf"/><stop offset="1" stop-color="#99a2aa"/></radialGradient>
    <linearGradient id="ku-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9a76d"/><stop offset="0.5" stop-color="#e8bf88"/><stop offset="1" stop-color="#bf8a52"/></linearGradient>
    <linearGradient id="ku-wood2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9744a"/><stop offset="0.5" stop-color="#c08b5c"/><stop offset="1" stop-color="#93613a"/></linearGradient>
    <linearGradient id="ku-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9eff0"/><stop offset="1" stop-color="#cfdadc"/></linearGradient>`;
  const baseInstall = KMArt.install;
  KMArt.install = () => {
    baseInstall();
    if (!document.querySelector('.ku-defs')) {
      document.body.insertAdjacentHTML('afterbegin', `<svg class="ku-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute"><defs>${defs}</defs></svg>`);
    }
  };

  const COLORS = {
    red: ['#d2473b', '#922f25', '#e98378'], yellow: ['#f0c531', '#a8851a', '#f8de7c'], blue: ['#3d6fc0', '#264a85', '#7fa2db'],
  };

  // --- 1. Markers, crayons and colored pencils, lying down, tip to the right. 240 by 60. ---
  function utensil(type, color) {
    const [fill, edge, light] = COLORS[color] || COLORS.red;
    const e = `stroke="${edge}" stroke-width="2" stroke-linejoin="round"`;
    if (type === 'marker') {
      return `${shadow(120, 52, 112, 5)}
        <rect x="10" y="13" width="152" height="34" rx="9" fill="${light}" stroke="${edge}" stroke-width="2"/>
        <rect x="10" y="13" width="18" height="34" rx="8" fill="${fill}" ${e}/>
        <rect x="50" y="21" width="84" height="18" rx="4" fill="#fbf7ee" fill-opacity="0.85"/><rect x="58" y="27" width="40" height="6" rx="3" fill="${fill}"/>
        <path d="M150 11 L214 13 Q230 14 231 30 Q230 46 214 47 L150 49 Z" fill="${fill}" ${e}/>
        <path d="M156 17 L212 18" stroke="${light}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.8"/>
        <rect x="168" y="7" width="44" height="7" rx="3" fill="${fill}" ${e}/>`;
    }
    if (type === 'crayon') {
      return `${shadow(122, 50, 90, 4)}
        <rect x="36" y="19" width="142" height="24" rx="5" fill="${fill}" ${e}/>
        <rect x="52" y="19" width="110" height="24" fill="${light}" fill-opacity="0.55"/>
        <path d="M56 19 L56 43 M158 19 L158 43" stroke="${edge}" stroke-width="2"/>
        <path d="M62 27 L152 27 M62 35 L130 35" stroke="${edge}" stroke-opacity="0.45" stroke-width="2"/>
        <path d="M178 21 L203 28 Q207 31 203 34 L178 41 Z" fill="${fill}" ${e}/>`;
    }
    return `${shadow(120, 44, 112, 3)}
      <path d="M8 23 L194 23 L194 37 L8 37 Z" fill="${fill}" ${e}/>
      <path d="M10 27 L192 27" stroke="${light}" stroke-width="3" stroke-opacity="0.8"/>
      <rect x="6" y="23" width="9" height="14" rx="2" fill="${edge}"/>
      <path d="M194 23 L224 29 L224 31 L194 37 Z" fill="#e6c48f" stroke="#a9825a" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M220 28 L234 30 L220 32 Z" fill="${fill}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"/>`;
  }

  // --- 2. Spoons, upright, bowl at the top, standing on one line at y 295. 100 by 300. ---
  const steel = 'fill="url(#ku-steel)" stroke="#7b848c" stroke-width="2"';
  const plastic = 'fill="#f8f6f0" stroke="#aaa294" stroke-width="2"';
  const shine = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" fill-opacity="0.55"/>`;
  function handle(top, w0, w1, paint, bottom = 293) {
    return `<path d="M${50 - w0 / 2} ${top} L${50 - w1 / 2} ${bottom - w1 / 2} Q50 ${bottom + 2} ${50 + w1 / 2} ${bottom - w1 / 2} L${50 + w0 / 2} ${top} Z" ${paint}/>`;
  }
  const grain = (x0, y0, y1) => `<path d="M${x0} ${y0} Q${x0 + 2} ${(y0 + y1) / 2} ${x0 - 1} ${y1} M${x0 + 5} ${y0 + 20} Q${x0 + 6} ${(y0 + y1) / 2 + 20} ${x0 + 4} ${y1 - 10}" stroke="#8a5a32" stroke-opacity="0.35" stroke-width="1.5" fill="none"/>`;
  function spoon(kind) {
    const base = shadow(50, 296, 22, 3);
    switch (kind) {
      case 'ladle':
        return `${base}${handle(78, 9, 12, steel, 286)}<circle cx="50" cy="284" r="4" fill="#fffdf6" stroke="#7b848c" stroke-width="1.5"/>
          <circle cx="50" cy="44" r="36" ${steel}/><ellipse cx="50" cy="44" rx="27" ry="25" fill="#aeb5bb" fill-opacity="0.6"/>${shine(40, 32, 10, 6)}`;
      case 'serving':
        return `${base}${handle(92, 9, 15, steel)}<ellipse cx="50" cy="58" rx="25" ry="38" ${steel}/><ellipse cx="50" cy="56" rx="17" ry="28" fill="#b3bac0" fill-opacity="0.5"/>${shine(42, 44, 7, 12)}`;
      case 'slotted':
        return `${base}${handle(92, 11, 16, plastic)}<ellipse cx="50" cy="56" rx="27" ry="40" ${plastic}/>
          ${[38, 50, 62].map(x => `<rect x="${x - 3}" y="34" width="6" height="40" rx="3" fill="#cfc8bb"/>`).join('')}`;
      case 'wooden':
        return `${base}${handle(80, 11, 14, 'fill="url(#ku-wood)" stroke="#9a6a3c" stroke-width="2"')}${grain(48, 100, 280)}
          <ellipse cx="50" cy="46" rx="23" ry="36" fill="url(#ku-wood)" stroke="#9a6a3c" stroke-width="2"/><ellipse cx="50" cy="44" rx="15" ry="26" fill="#c99560" fill-opacity="0.5"/>`;
      case 'wooden2':
        return `${base}${handle(70, 10, 15, 'fill="url(#ku-wood2)" stroke="#6f4627" stroke-width="2"')}${grain(48, 90, 280)}
          <path d="M30 70 Q26 30 50 8 Q74 30 70 70 Q60 80 50 80 Q40 80 30 70 Z" fill="url(#ku-wood2)" stroke="#6f4627" stroke-width="2"/>${grain(46, 22, 70)}`;
      case 'measuring': {
        const sizes = [[-11, 20, 150], [-4, 17, 160], [4, 14, 170], [11, 11, 180]];
        return `${base}${sizes.map(([deg, r, cy]) => `<g transform="rotate(${deg} 50 286)">${handle(cy + r - 3, 8, 8, steel, 286)}
            <circle cx="50" cy="${cy}" r="${r}" ${steel}/>${shine(45, cy - r * 0.35, r * 0.35, r * 0.25)}</g>`).join('')}
          <circle cx="50" cy="286" r="7" fill="none" stroke="#7b848c" stroke-width="3"/>`;
      }
      case 'teaspoon':
        return `${base}${handle(178, 6, 11, steel)}<ellipse cx="50" cy="164" rx="13" ry="20" ${steel}/>${shine(46, 158, 4, 7)}`;
      case 'soup':
        return `${base}${handle(168, 7, 12, steel)}<circle cx="50" cy="150" r="19" ${steel}/>${shine(44, 143, 6, 5)}`;
      case 'baby':
      default:
        return `${base}${handle(178, 11, 15, plastic)}<ellipse cx="50" cy="166" rx="11" ry="16" ${plastic}/><ellipse cx="50" cy="166" rx="6" ry="10" fill="#e6e0d4"/>`;
    }
  }

  // --- 3. Lids, seen from above, centered at (100, 100) in a 200 by 200 box. Returns { html, shape }. ---
  function lid(kind) {
    if (kind === 'rect') {
      const shape = { kind: 'rect', x: 5, y: 40, w: 190, h: 120, rx: 18 };
      return { shape, html: `${shadow(104, 166, 92, 7)}<rect x="5" y="40" width="190" height="120" rx="18" fill="#a9c99a" stroke="#6f8f62" stroke-width="2.5"/>
        <rect x="17" y="52" width="166" height="96" rx="12" fill="#bcd6af" stroke="#89a97c" stroke-width="2"/>
        <rect x="175" y="88" width="20" height="24" rx="5" fill="#a9c99a" stroke="#6f8f62" stroke-width="2"/>
        <path d="M28 62 L80 62" stroke="#fff" stroke-opacity="0.5" stroke-width="5" stroke-linecap="round"/>` };
    }
    const r = { pot: 95, plastic: 70, jar: 50 }[kind] || 70;
    const shape = { kind: 'circle', cx: 100, cy: 100, r };
    if (kind === 'pot') {
      return { shape, html: `<circle cx="104" cy="106" r="95" fill="#3b2a1c" fill-opacity="0.18"/><circle cx="100" cy="100" r="95" fill="url(#ku-steel-r)" stroke="#7b848c" stroke-width="2.5"/>
        <circle cx="100" cy="100" r="82" fill="none" stroke="#8e979f" stroke-width="2" stroke-opacity="0.7"/>
        <path d="M45 52 Q70 30 102 26" stroke="#fff" stroke-opacity="0.7" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="102" cy="104" r="21" fill="#2b241e" fill-opacity="0.25"/><circle cx="100" cy="100" r="19" fill="#4a3a2e" stroke="#2b241e" stroke-width="2"/>
        <circle cx="94" cy="94" r="6" fill="#fff" fill-opacity="0.25"/>` };
    }
    if (kind === 'jar') {
      return { shape, html: `<circle cx="103" cy="104" r="50" fill="#3b2a1c" fill-opacity="0.18"/><circle cx="100" cy="100" r="50" fill="url(#ka-brass)" stroke="#8a6a24" stroke-width="2.5"/>
        ${Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2; return `M${n(100 + Math.cos(a) * 44)} ${n(100 + Math.sin(a) * 44)} L${n(100 + Math.cos(a) * 49)} ${n(100 + Math.sin(a) * 49)}`; }).reduce((s, d) => s + d + ' ', '<path d="') + '" stroke="#8a6a24" stroke-opacity="0.6" stroke-width="1.5"/>'}
        <circle cx="100" cy="100" r="38" fill="none" stroke="#a8862f" stroke-width="2"/><path d="M76 78 Q88 66 104 64" stroke="#fff" stroke-opacity="0.6" stroke-width="5" stroke-linecap="round" fill="none"/>` };
    }
    return { shape, html: `<circle cx="103" cy="104" r="70" fill="#3b2a1c" fill-opacity="0.18"/><circle cx="100" cy="100" r="70" fill="#7fa8c9" stroke="#557d9e" stroke-width="2.5"/>
      <circle cx="100" cy="100" r="58" fill="#94b8d4" stroke="#6b93b3" stroke-width="2"/>
      <path d="M62 68 Q78 50 100 46" stroke="#fff" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round" fill="none"/>` };
  }

  // --- 4. Autumn things for the workbook's sorting pages. Each 160 by 160. ---
  const shrink = (html, s, cx = 80, cy = 152) => `<g transform="translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})">${html}</g>`;
  function pumpkin(small = false) {
    const o = 'fill="#e8892f" stroke="#a85a1d" stroke-width="3"';
    const art = `${shadow(80, 152, 62, 6)}<ellipse cx="44" cy="104" rx="32" ry="44" ${o}/><ellipse cx="116" cy="104" rx="32" ry="44" ${o}/>
      <ellipse cx="80" cy="104" rx="38" ry="48" ${o}/><path d="M66 70 Q62 104 68 140 M94 70 Q98 104 92 140" stroke="#a85a1d" stroke-opacity="0.5" stroke-width="2.5" fill="none"/>
      <path d="M78 60 Q76 44 84 34 L92 38 Q86 48 88 60 Z" fill="#6b7a3a" stroke="#4a5528" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="62" cy="86" rx="10" ry="16" fill="#fff" fill-opacity="0.2"/>`;
    return small ? shrink(art, 0.55) : art;
  }
  function apple(color = 'red') {
    const [fill, edge] = color === 'green' ? ['#8fbf4d', '#5f8a2e'] : ['#d2473b', '#922f25'];
    return `${shadow(80, 146, 50, 5)}<path d="M80 52 C60 38 24 46 26 88 C28 126 58 148 80 138 C102 148 132 126 134 88 C136 46 100 38 80 52 Z" fill="${fill}" stroke="${edge}" stroke-width="3"/>
      <path d="M80 52 Q78 36 86 24" stroke="#6b4a2e" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M86 34 Q104 18 122 28 Q104 42 86 34 Z" fill="#6f9a3c" stroke="#4a6a28" stroke-width="2"/>
      <ellipse cx="52" cy="78" rx="10" ry="18" fill="#fff" fill-opacity="0.28" transform="rotate(20 52 78)"/>`;
  }
  // A leaf drawn as a symmetric outline from its right half: [x offset from 80, y] points, top to bottom.
  function leafPath(half, cx = 80) {
    const right = half.map(([dx, y]) => [cx + dx, y]);
    const left = half.slice().reverse().map(([dx, y]) => [cx - dx, y]);
    return 'M' + [...right, ...left].map(pt).join(' L') + ' Z';
  }
  function oakLeaf() {
    // Rounded lobes, three a side.
    const lobe = (y, w, next) => `Q${80 + w + 8} ${y - 10} ${80 + w} ${y + 8} Q${80 + next} ${y + 14} ${80 + next} ${y + 18}`;
    const right = `M80 16 Q96 18 98 34 ${lobe(42, 30, 14)} ${lobe(70, 40, 16)} ${lobe(98, 36, 14)} Q${80 + 26} 126 ${80 + 12} 134 L80 136`;
    const mirror = right.replace(/(-?\d+(\.\d+)?) (-?\d+(\.\d+)?)/g, (m, x, _a, y) => `${160 - +x} ${y}`);
    return `${shadow(80, 154, 30, 3)}<path d="${right} L80 136 Z" fill="#4f7a3a" stroke="#33522a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="${mirror} L80 136 Z" fill="#4f7a3a" stroke="#33522a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M80 22 L80 152 M80 60 L104 48 M80 60 L56 48 M80 88 L110 78 M80 88 L50 78 M80 114 L102 108 M80 114 L58 108" stroke="#2f4a24" stroke-width="2" stroke-linecap="round"/>`;
  }
  function redMaple() {
    const half = [[0, 12], [9, 40], [22, 32], [19, 60], [44, 42], [39, 66], [66, 70], [42, 92], [50, 108], [18, 102], [6, 118], [0, 114]];
    return `${shadow(80, 154, 32, 3)}<path d="${leafPath(half)}" fill="#d2473b" stroke="#932f26" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M80 30 L80 152 M80 92 L118 58 M80 92 L42 58 M80 100 L118 98 M80 100 L42 98" stroke="#8a2a20" stroke-width="2" stroke-linecap="round"/>`;
  }
  function rake(color = 'green') {
    const [fill, edge] = color === 'red' ? ['#c64a3a', '#8a2e22'] : ['#5e9a4c', '#3b6a2e'];
    const b = [56, 100];
    const tines = Array.from({ length: 7 }, (_, i) => {
      const a = (135 - 42 + i * 14) * Math.PI / 180;
      return `M${b[0]} ${b[1]} L${n(b[0] + Math.cos(a) * 44)} ${n(b[1] + Math.sin(a) * 44)}`;
    }).join(' ');
    const a0 = (135 - 42) * Math.PI / 180, a1 = (135 + 42) * Math.PI / 180; // the tines' crossbar
    return `<path d="M56 100 L150 8" stroke="${edge}" stroke-width="10" stroke-linecap="round"/><path d="M56 100 L150 8" stroke="${fill}" stroke-width="6" stroke-linecap="round"/>
      <path d="${tines}" stroke="${fill}" stroke-width="4" stroke-linecap="round"/>
      <path d="M${n(b[0] + Math.cos(a0) * 26)} ${n(b[1] + Math.sin(a0) * 26)} A26 26 0 0 1 ${n(b[0] + Math.cos(a1) * 26)} ${n(b[1] + Math.sin(a1) * 26)}" stroke="${edge}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="${b[0]}" cy="${b[1]}" r="6" fill="${fill}" stroke="${edge}" stroke-width="2"/>`;
  }
  const leafColors = ['#c9783a', '#d9a03c', '#b8563a', '#9a6a3a', '#cf8f3a'];
  const smallLeaf = (x, y, r, a, i) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${r}" ry="${n(r * 0.55)}" transform="rotate(${a} ${n(x)} ${n(y)})" fill="${leafColors[i % 5]}" stroke="#7a4a26" stroke-opacity="0.5" stroke-width="1"/>`;
  function leafPile(small = false) {
    if (small) {
      const leaves = Array.from({ length: 7 }, (_, i) => smallLeaf(58 + i * 7.5, 140 - (i % 3) * 4, 9, i * 47, i)).join('');
      return `${shadow(80, 150, 40, 4)}<path d="M46 148 Q80 126 114 148 Z" fill="#c07a3e" stroke="#7a4a26" stroke-width="2"/>${leaves}`;
    }
    const leaves = [];
    let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 34; i += 1) {
      const x = 22 + r() * 116;
      const top = 140 - 76 * Math.sin(Math.PI * (x - 14) / 132);
      leaves.push(smallLeaf(x, top + 6 + r() * (142 - top - 8), 10, Math.round(r() * 180), i));
    }
    return `${shadow(80, 150, 70, 6)}<path d="M12 146 Q22 92 60 70 Q80 58 100 70 Q138 92 148 146 Z" fill="#c07a3e" stroke="#7a4a26" stroke-width="2.5"/>
      ${leaves.join('')}${smallLeaf(8, 152, 8, 20, 1)}${smallLeaf(152, 150, 8, 140, 2)}${smallLeaf(140, 128, 7, 60, 3)}`;
  }
  function pinecone(round = false) {
    const [cy, rx, ry] = round ? [110, 34, 36] : [86, 22, 60];
    const scales = [];
    for (let row = 0; row < (round ? 6 : 9); row += 1) {
      const y = cy - ry + 14 + row * (round ? 10 : 12.5);
      const t = (y - cy) / ry;
      const w = rx * Math.sqrt(Math.max(0, 1 - t * t));
      const k = Math.max(2, Math.round(w / 9));
      for (let j = 0; j < k; j += 1) {
        const x = 80 - w + (2 * w) * (j + 0.5 + (row % 2) * 0.25) / (k + 0.25);
        scales.push(`M${n(x - 8)} ${n(y)} Q${n(x)} ${n(y + 11)} ${n(x + 8)} ${n(y)}`);
      }
    }
    return `${shadow(80, cy + ry + 6, rx + 8, 4)}<path d="M80 ${cy - ry} L80 ${cy - ry - 14}" stroke="#5a3e26" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="80" cy="${cy}" rx="${rx}" ry="${ry}" fill="#7a5434" stroke="#4a301c" stroke-width="2.5"/>
      <path d="${scales.join(' ')}" stroke="#4a301c" stroke-width="2" fill="none"/><ellipse cx="${80 - rx * 0.4}" cy="${cy - ry * 0.4}" rx="${rx * 0.2}" ry="${ry * 0.2}" fill="#fff" fill-opacity="0.12"/>`;
  }
  function acorn() {
    return `${shadow(80, 148, 30, 4)}<path d="M52 74 Q50 124 80 146 Q110 124 108 74 Z" fill="#a8703f" stroke="#6b4423" stroke-width="2.5"/>
      <ellipse cx="66" cy="98" rx="5" ry="14" fill="#fff" fill-opacity="0.2"/>
      <path d="M44 78 Q46 46 80 44 Q114 46 116 78 Q80 88 44 78 Z" fill="#8c7a5a" stroke="#5f523a" stroke-width="2.5"/>
      <path d="M54 62 L106 62 M50 72 L110 72 M64 50 L70 80 M80 46 L80 82 M96 50 L90 80" stroke="#5f523a" stroke-opacity="0.45" stroke-width="1.5"/>
      <path d="M80 44 Q80 34 86 28" stroke="#5f523a" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  }
  function acornCap() {
    return `${shadow(80, 142, 26, 3)}<path d="M56 112 Q58 140 80 140 Q102 140 104 112 Z" fill="#8c7f6a" stroke="#5f523a" stroke-width="2.5"/>
      <ellipse cx="80" cy="112" rx="24" ry="7" fill="#4f4535" stroke="#5f523a" stroke-width="2"/>
      <path d="M64 124 L96 124 M70 116 L72 138 M88 116 L86 138" stroke="#5f523a" stroke-opacity="0.45" stroke-width="1.5"/>
      <path d="M80 140 Q80 150 86 154" stroke="#5f523a" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  }

  // --- 5. A cat with ten rectangles on it (page 23). 900 by 560. Returns { html, rects }. ---
  function cat() {
    const f = [[0.60, 0.65, 0.12, 0.19], [0.79, 0.84, 0.12, 0.23], [0.74, 0.77, 0.28, 0.31], [0.86, 0.89, 0.27, 0.29], [0.80, 0.85, 0.38, 0.42],
      [0.26, 0.40, 0.26, 0.39], [0.41, 0.55, 0.42, 0.50], [0.04, 0.21, 0.56, 0.62], [0.08, 0.13, 0.70, 0.78], [0.31, 0.45, 0.64, 0.74]];
    const rects = f.map(([x0, x1, y0, y1], i) => ({ id: `rect${i + 1}`, x: n(x0 * 900), y: n(y0 * 560), w: n((x1 - x0) * 900), h: n((y1 - y0) * 560) }));
    const fur = '#ecd9bd', far = '#dcc5a4';
    const o = `stroke="${LINE}" stroke-width="4" stroke-linejoin="round"`;
    const stripe = (x, y, a) => `<path d="M${x} ${y} l14 -4 l-10 14 Z" fill="#c9a27a" transform="rotate(${a} ${x} ${y})"/>`;
    const html = `${shadow(330, 548, 300, 10)}
      <path d="M70 236 C14 200 4 110 46 66 C76 36 116 50 108 88 C100 112 72 100 82 84" stroke="${LINE}" stroke-width="40" stroke-linecap="round" fill="none"/>
      <path d="M70 236 C14 200 4 110 46 66 C76 36 116 50 108 88 C100 112 72 100 82 84" stroke="${fur}" stroke-width="32" stroke-linecap="round" fill="none"/>
      ${stripe(26, 140, 20)}${stripe(30, 100, -30)}${stripe(58, 62, -70)}
      <path d="M178 420 L182 528 Q182 542 196 542 L220 542 Q232 540 230 526 L226 424 Z" fill="${far}" ${o}/>
      <path d="M452 420 L458 528 Q460 542 474 542 L496 542 Q508 540 506 526 L500 418 Z" fill="${far}" ${o}/>
      <path d="M590 286 C604 350 584 400 566 432 L568 524 Q570 544 548 544 L520 544 Q502 544 504 528 L504 440
        C440 446 330 448 214 436 L164 432 L162 526 Q162 544 142 544 L100 544 Q80 544 82 526 L64 404
        C14 362 12 262 58 206 C104 150 250 124 400 126 C480 128 540 136 590 150 Z" fill="${fur}" ${o}/>
      ${stripe(120, 470, 10)}${stripe(124, 500, 0)}${stripe(530, 470, 0)}${stripe(532, 500, 10)}
      <path d="M560 92 L586 8 L644 46 Z M716 40 L792 4 L804 84 Z" fill="${fur}" ${o}/>
      <path d="M574 70 L589 26 L620 48 Z M738 42 L784 20 L790 66 Z" fill="#e6b4a4"/>
      <ellipse cx="672" cy="166" rx="162" ry="148" fill="${fur}" ${o}/>
      <ellipse cx="680" cy="165" rx="27" ry="21" fill="#f6efdc" stroke="${LINE}" stroke-width="3"/>
      <ellipse cx="787" cy="157" rx="25" ry="18" fill="#f6efdc" stroke="${LINE}" stroke-width="3"/>
      <path d="M742 236 L742 252 M742 252 Q726 268 708 258 M742 252 Q758 268 776 258" stroke="${LINE}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M700 238 L604 222 M700 248 L600 256 M786 236 L880 216 M786 246 L884 250" stroke="${LINE}" stroke-opacity="0.7" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M520 538 L520 524 M536 540 L536 526 M98 538 L98 524 M116 540 L116 526" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round"/>
      ${rects.map(r => `<rect class="cat-rect" data-id="${r.id}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="#fffdf6" stroke="#2f2a25" stroke-width="4"/>`).join('')}`;
    return { html, rects };
  }

  // --- 6. Page 29's pictures, upright, each 200 by 200. The symmetric ones mirror exactly about x = 100. ---
  function kite() {
    return `<path d="M100 12 L100 80 L40 80 Z M100 12 L100 80 L160 80 Z" fill="#4d7fc4"/><path d="M40 80 L100 80 L100 168 Z M160 80 L100 80 L100 168 Z" fill="#f0c531"/>
      <path d="M100 12 L160 80 L100 168 L40 80 Z" fill="none" stroke="#5f554a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 12 L100 168 M40 80 L160 80" stroke="#8a5a36" stroke-width="3.5"/>
      <path d="M100 168 L100 198" stroke="#5f554a" stroke-width="2.5"/>
      <path d="M100 180 L88 174 L88 186 Z M100 180 L112 174 L112 186 Z M100 194 L90 189 L90 199 Z M100 194 L110 189 L110 199 Z" fill="#d2473b" stroke="#922f25" stroke-width="1.5" stroke-linejoin="round"/>`;
  }
  function scissors() {
    return `<path d="M100 112 L84 22 Q86 8 94 10 L106 108 Z" fill="url(#ku-steel)" stroke="#6b737a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M98 112 L108 14 Q114 10 118 20 L106 112 Z" fill="url(#ku-steel)" stroke="#6b737a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M100 110 L82 140 M104 110 L120 136" stroke="#c64a3a" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="66" cy="160" rx="30" ry="26" fill="none" stroke="#c64a3a" stroke-width="12"/>
      <ellipse cx="128" cy="150" rx="17" ry="15" fill="none" stroke="#c64a3a" stroke-width="10"/>
      <circle cx="102" cy="108" r="5" fill="#8e979f" stroke="#5f666c" stroke-width="2"/>`;
  }
  function bowTie() {
    return `<path d="M100 100 L28 52 Q14 100 28 148 Z M100 100 L172 52 Q186 100 172 148 Z" fill="#d2473b" stroke="#922f25" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 76 Q60 92 80 96 M40 124 Q60 108 80 104 M160 76 Q140 92 120 96 M160 124 Q140 108 120 104" stroke="#922f25" stroke-opacity="0.5" stroke-width="2" fill="none"/>
      <rect x="86" y="82" width="28" height="36" rx="8" fill="#b83a2f" stroke="#922f25" stroke-width="3"/>`;
  }
  function daisy() {
    const petals = Array.from({ length: 12 }, (_, i) => `<ellipse cx="100" cy="56" rx="15" ry="40" transform="rotate(${i * 30} 100 100)" fill="#fffdf6" stroke="#b9b2a6" stroke-width="2"/>`).join('');
    return `${petals}<circle cx="100" cy="100" r="26" fill="#f0c531" stroke="#b8901a" stroke-width="2.5"/><circle cx="100" cy="100" r="16" fill="#e5a92a" fill-opacity="0.6"/>`;
  }
  function heart() {
    return `<path d="M100 170 C40 125 15 90 30 58 C45 28 85 30 100 62 C115 30 155 28 170 58 C185 90 160 125 100 170 Z" fill="#d2473b" stroke="#922f25" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 152 C54 118 36 92 46 66 M100 152 C146 118 164 92 154 66" stroke="#e98378" stroke-opacity="0.6" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  function key() {
    const brass = 'fill="url(#ka-brass)" stroke="#8a6a24" stroke-width="2.5"';
    return `<circle cx="100" cy="46" r="32" fill="none" stroke="#8a6a24" stroke-width="17"/><circle cx="100" cy="46" r="32" fill="none" stroke="#d9b65c" stroke-width="12"/>
      <rect x="93" y="76" width="14" height="112" rx="4" ${brass}/>
      <path d="M107 150 L138 150 L138 162 L107 162 Z M107 170 L130 170 L130 186 L107 186 Z" ${brass} stroke-linejoin="round"/>
      <circle cx="100" cy="82" r="10" ${brass}/>`;
  }
  function butterfly() {
    const wing = `<path d="M100 92 C80 40 40 20 22 38 C8 54 26 92 100 100 Z" fill="#e8892f" stroke="#8f4f1a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 104 C60 108 32 130 42 158 C54 182 86 160 100 112 Z" fill="#e8892f" stroke="#8f4f1a" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="46" cy="52" r="9" fill="#fffdf6" stroke="#8f4f1a" stroke-width="2"/><circle cx="60" cy="138" r="7" fill="#fffdf6" stroke="#8f4f1a" stroke-width="2"/>
      <path d="M100 96 C80 70 60 56 40 48" stroke="#8f4f1a" stroke-opacity="0.45" stroke-width="2" fill="none"/>`;
    return `${wing}<g transform="translate(200 0) scale(-1 1)">${wing}</g>
      <ellipse cx="100" cy="104" rx="7" ry="44" fill="#5a4636"/><circle cx="100" cy="58" r="8" fill="#5a4636"/>
      <path d="M97 52 Q88 30 76 24 M103 52 Q112 30 124 24" stroke="#5a4636" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  function leaf() {
    return `<path d="M70 160 Q56 178 44 194" stroke="#4a6a28" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M70 160 C28 112 68 38 156 22 C154 88 132 152 70 160 Z" fill="#6f9a3c" stroke="#4a6a28" stroke-width="3" stroke-linejoin="round"/>
      <path d="M70 160 Q102 98 154 24 M92 118 L72 100 M106 96 L86 72 M118 74 L104 50 M92 118 L124 112 M106 96 L138 84 M118 74 L146 58" stroke="#4a6a28" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  }

  // --- 7. A plain child to draw on (page 31), symmetric about x = 300. 600 by 800. ---
  function child() {
    const o = `fill="#fffdf6" stroke="${LINE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    // One arm and hand, drawn on the left and mirrored.
    // The arm runs out and down from under the sleeve; the hand's fingers fan around the arm's direction.
    const H = [126, 506], dir = Math.atan2(506 - 352, 126 - 214);
    const fingers = [-26, -9, 8, 25, 62].map((a, i) => { const r = dir + a * Math.PI / 180; const len = i === 4 ? 32 : i === 0 ? 38 : 44; return [H[0] + Math.cos(r) * len, H[1] + Math.sin(r) * len]; });
    const arm = grow => { const c = grow ? LINE : '#fffdf6'; return `<path d="M214 352 L${H.join(' ')}" stroke="${c}" stroke-width="${28 + grow}" stroke-linecap="round"/>
      ${fingers.map(f => `<path d="M${H.join(' ')} L${pt(f)}" stroke="${c}" stroke-width="${11 + grow}" stroke-linecap="round"/>`).join('')}
      <circle cx="${H[0]}" cy="${H[1]}" r="${24 + grow / 2}" fill="${c}"/>`; };
    const side = `${arm(8)}${arm(0)}`;
    return `<path d="M215 430 L385 430 L397 718 L313 718 L300 520 L287 718 L203 718 Z" ${o}/>
      <path d="M190 740 Q190 716 245 716 Q290 716 290 740 Q290 758 240 758 Q190 758 190 740 Z M410 740 Q410 716 355 716 Q310 716 310 740 Q310 758 360 758 Q410 758 410 740 Z" ${o}/>
      ${side}<g transform="translate(600 0) scale(-1 1)">${side}</g>
      <path d="M268 252 Q300 270 332 252 L392 270 L432 336 L392 362 L382 336 L386 444 L214 444 L218 336 L208 362 L168 336 L208 270 Z" ${o}/>
      <path d="M382 336 L392 290 M218 336 L208 290" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M280 224 L280 254 Q300 264 320 254 L320 224" ${o}/>
      <ellipse cx="214" cy="156" rx="15" ry="24" ${o}/><ellipse cx="386" cy="156" rx="15" ry="24" ${o}/>
      <circle cx="300" cy="150" r="86" ${o}/>
      <circle cx="270" cy="146" r="6.5" fill="${LINE}"/><circle cx="330" cy="146" r="6.5" fill="${LINE}"/>
      <path d="M276 186 Q300 202 324 186" stroke="${LINE}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }

  // --- 8. Her hand lying flat, palm down, as she sees it. 300 by 360. Returns { html, outline, ell }. ---
  // Built for the left hand (thumb on its right); the right hand is its mirror image.
  const FINGERS = [ // [base, tip, half width]: little, ring, middle, index, thumb
    [[96, 214], [62, 128], 15], [[130, 198], [116, 70], 17], [[163, 194], [166, 52], 18], [[197, 202], [214, 82], 17], [[222, 266], [266, 204], 20],
  ];
  function handPath(grow, mirror) {
    const X = p => (mirror ? [300 - p[0], p[1]] : p);
    const sweep = mirror ? 0 : 1;
    const parts = [];
    let d = `M${pt(X([104 - grow * 0.5, 358]))} L${pt(X([90 - grow, 290]))}`;
    FINGERS.forEach(([b, t, w0], i) => {
      const w = w0 + grow;
      const len = Math.hypot(t[0] - b[0], t[1] - b[1]);
      const dx = (t[0] - b[0]) / len, dy = (t[1] - b[1]) / len;
      const L = [dy, -dx], R = [-dy, dx];
      const tip = [t[0] + dx * grow * 0.6, t[1] + dy * grow * 0.6];
      const at = (p, s) => [p[0] + s[0] * w, p[1] + s[1] * w];
      const start = at(b, L);
      if (i === 0) d += ` L${pt(X(start))}`;
      else {
        const prev = parts[i - 1];
        d += ` Q${pt(X([(prev[0] + start[0]) / 2, Math.max(prev[1], start[1]) + 12]))} ${pt(X(start))}`;
      }
      d += ` L${pt(X(at(tip, L)))} A${n(w)} ${n(w)} 0 0 ${sweep} ${pt(X(at(tip, R)))} L${pt(X(at(b, R)))}`;
      parts.push(at(b, R));
    });
    d += ` L${pt(X([232 + grow * 0.7, 312]))} L${pt(X([200 + grow * 0.5, 358]))} Z`;
    return d;
  }
  function capsule([b, t, w], mirror) {
    const X = p => (mirror ? [300 - p[0], p[1]] : p);
    const len = Math.hypot(t[0] - b[0], t[1] - b[1]);
    const dx = (t[0] - b[0]) / len, dy = (t[1] - b[1]) / len;
    const at = (p, s) => [p[0] + s[0] * w, p[1] + s[1] * w];
    const L = [dy, -dx], R = [-dy, dx];
    return `M${pt(X(at(b, L)))} L${pt(X(at(t, L)))} A${w} ${w} 0 0 ${mirror ? 0 : 1} ${pt(X(at(t, R)))} L${pt(X(at(b, R)))} Z`;
  }
  function hand(side = 'left') {
    const mirror = side === 'right';
    const body = handPath(0, mirror);
    const outline = handPath(9, mirror);
    const [index, thumb] = [FINGERS[3], FINGERS[4]];
    const X = p => (mirror ? [300 - p[0], p[1]] : p);
    const web = [[183, 206], [212, 206], [238, 246], [210, 282], [190, 250]];
    const ell = `${capsule(index, mirror)} ${capsule(thumb, mirror)} M${web.map(p => pt(X(p))).join(' L')} Z`;
    const nails = FINGERS.map(([b, t, w]) => {
      const len = Math.hypot(t[0] - b[0], t[1] - b[1]);
      const dx = (t[0] - b[0]) / len, dy = (t[1] - b[1]) / len;
      const c = X([t[0] - dx * w * 0.55, t[1] - dy * w * 0.55]);
      const a = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      return `<ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="${n(w * 0.55)}" ry="${n(w * 0.7)}" transform="rotate(${n(mirror ? -a : a)} ${n(c[0])} ${n(c[1])})" fill="#f6dcc6" stroke="#b98a6a" stroke-opacity="0.5" stroke-width="1.2"/>`;
    }).join('');
    const knuckles = FINGERS.slice(0, 4).map(([b, t]) => {
      const m = X([b[0] + (t[0] - b[0]) * 0.42, b[1] + (t[1] - b[1]) * 0.42]);
      return `<path d="M${n(m[0] - 7)} ${n(m[1])} Q${n(m[0])} ${n(m[1] - 3)} ${n(m[0] + 7)} ${n(m[1])}" stroke="#a9765a" stroke-opacity="0.4" stroke-width="1.5" fill="none"/>`;
    }).join('');
    const html = `<path d="${body}" transform="translate(4 6)" fill="#3b2a1c" fill-opacity="0.14"/>
      <path d="${body}" fill="url(#ka-skin)" stroke="#a9765a" stroke-opacity="0.75" stroke-width="2.5" stroke-linejoin="round"/>${nails}${knuckles}`;
    return { html, outline, ell };
  }

  // --- 9. A tall mirror with a girl and a grown-up in it. 1000 by 700. Returns { html, people }. ---
  const SKIN = 'fill="url(#ka-skin)" stroke="#a9765a" stroke-opacity="0.7" stroke-width="2"';
  const part = (name, side, who, inner, hit = '') => `<g class="body-part" data-part="${name}" data-side="${side}" data-person="${who}">${hit}${inner}</g>`;
  const pad = (cx, cy, rx, ry) => `<ellipse class="hit-pad" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="transparent"/>`;

  function face(who, cx, cy, r) {
    const ry = r * 1.15;
    const girl = who === 'girl';
    const hairFill = girl ? '#7a4f2e' : '#4a3a2e';
    const sides = [['left', -1], ['right', 1]];
    const bottom = 676;
    const hairBack = girl ? `<path d="M${n(cx - r * 1.12)} ${n(cy + ry * 0.9)} Q${n(cx - r * 1.25)} ${n(cy - ry * 1.1)} ${n(cx)} ${n(cy - ry * 1.12)} Q${n(cx + r * 1.25)} ${n(cy - ry * 1.1)} ${n(cx + r * 1.12)} ${n(cy + ry * 0.9)} Z" fill="${hairFill}"/>` : '';
    const shoulders = `<path d="M${n(cx - r * 0.32)} ${n(cy + ry * 0.8)} L${n(cx - r * 0.32)} ${n(cy + ry * 1.25)} Q${n(cx - r * 1.5)} ${n(cy + ry * 1.3)} ${n(cx - r * 1.7)} ${bottom} L${n(cx + r * 1.7)} ${bottom} Q${n(cx + r * 1.5)} ${n(cy + ry * 1.3)} ${n(cx + r * 0.32)} ${n(cy + ry * 1.25)} L${n(cx + r * 0.32)} ${n(cy + ry * 0.8)} Z" ${SKIN}/>
      <path d="M${n(cx - r * 1.7)} ${bottom} Q${n(cx - r * 1.5)} ${n(cy + ry * 1.4)} ${n(cx - r * 0.5)} ${n(cy + ry * 1.3)} Q${n(cx)} ${n(cy + ry * 1.55)} ${n(cx + r * 0.5)} ${n(cy + ry * 1.3)} Q${n(cx + r * 1.5)} ${n(cy + ry * 1.4)} ${n(cx + r * 1.7)} ${bottom} Z" fill="${girl ? '#c98a8a' : '#7f9a8a'}"/>`;
    const ears = sides.map(([s, k]) => part('ear', s, who, `<ellipse cx="${n(cx + k * r * 0.98)}" cy="${n(cy + r * 0.08)}" rx="${n(r * 0.16)}" ry="${n(r * 0.27)}" ${SKIN}/>`, pad(cx + k * r, cy + r * 0.08, r * 0.24, r * 0.34))).join('');
    const head = `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${n(ry)}" ${SKIN}/>`;
    const hairTop = girl
      ? `<path d="M${n(cx - r * 1.02)} ${n(cy - ry * 0.1)} Q${n(cx - r * 1.05)} ${n(cy - ry * 1.12)} ${n(cx)} ${n(cy - ry * 1.08)} Q${n(cx + r * 1.05)} ${n(cy - ry * 1.12)} ${n(cx + r * 1.02)} ${n(cy - ry * 0.1)} Q${n(cx + r * 0.7)} ${n(cy - ry * 0.75)} ${n(cx)} ${n(cy - ry * 0.62)} Q${n(cx - r * 0.7)} ${n(cy - ry * 0.75)} ${n(cx - r * 1.02)} ${n(cy - ry * 0.1)} Z" fill="${hairFill}"/>`
      : `<path d="M${n(cx - r * 1.0)} ${n(cy - ry * 0.25)} Q${n(cx - r * 1.02)} ${n(cy - ry * 1.15)} ${n(cx)} ${n(cy - ry * 1.08)} Q${n(cx + r * 1.02)} ${n(cy - ry * 1.15)} ${n(cx + r * 1.0)} ${n(cy - ry * 0.25)} Q${n(cx + r * 0.85)} ${n(cy - ry * 0.7)} ${n(cx + r * 0.3)} ${n(cy - ry * 0.72)} Q${n(cx)} ${n(cy - ry * 0.68)} ${n(cx - r * 0.3)} ${n(cy - ry * 0.72)} Q${n(cx - r * 0.85)} ${n(cy - ry * 0.7)} ${n(cx - r * 1.0)} ${n(cy - ry * 0.25)} Z" fill="${hairFill}"/>`;
    const features = sides.map(([s, k]) => {
      const ex = cx + k * r * 0.38, ey = cy - r * 0.05;
      return part('cheek', s, who, `<circle cx="${n(cx + k * r * 0.5)}" cy="${n(cy + r * 0.34)}" r="${n(r * 0.17)}" fill="#e7a08e" fill-opacity="0.45"/>`, pad(cx + k * r * 0.5, cy + r * 0.34, r * 0.22, r * 0.2))
        + part('eye', s, who, `<ellipse cx="${n(ex)}" cy="${n(ey)}" rx="${n(r * 0.17)}" ry="${n(r * 0.1)}" fill="#fbf8f2" stroke="#7d5a44" stroke-width="1.5"/>
          <circle cx="${n(ex)}" cy="${n(ey)}" r="${n(r * 0.075)}" fill="${girl ? '#6b4a2e' : '#4f6a5a'}"/><circle cx="${n(ex)}" cy="${n(ey)}" r="${n(r * 0.035)}" fill="#1f1a16"/>`, pad(ex, ey, r * 0.22, r * 0.14))
        + part('eyebrow', s, who, `<path d="M${n(ex - k * r * 0.16)} ${n(cy - r * 0.27)} Q${n(ex)} ${n(cy - r * 0.36)} ${n(ex + k * r * 0.18)} ${n(cy - r * 0.26)}" stroke="${hairFill}" stroke-width="${n(r * 0.06)}" stroke-linecap="round" fill="none"/>`, pad(ex, cy - r * 0.3, r * 0.22, r * 0.09));
    }).join('');
    const nose = part('nose', 'both', who, `<path d="M${n(cx - r * 0.04)} ${n(cy + r * 0.02)} Q${n(cx - r * 0.12)} ${n(cy + r * 0.28)} ${n(cx - r * 0.1)} ${n(cy + r * 0.3)} Q${n(cx)} ${n(cy + r * 0.36)} ${n(cx + r * 0.1)} ${n(cy + r * 0.3)}" stroke="#a9765a" stroke-width="2" fill="none" stroke-linecap="round"/>`, pad(cx, cy + r * 0.2, r * 0.14, r * 0.2));
    const mouth = part('mouth', 'both', who, `<path d="M${n(cx - r * 0.22)} ${n(cy + r * 0.58)} Q${n(cx)} ${n(cy + r * 0.7)} ${n(cx + r * 0.22)} ${n(cy + r * 0.58)}" stroke="#b5604f" stroke-width="${n(r * 0.05)}" fill="none" stroke-linecap="round"/>`, pad(cx, cy + r * 0.62, r * 0.28, r * 0.12));
    const freckle = girl ? '' : part('freckle', 'right', who, `<circle cx="${n(cx + r * 0.62)}" cy="${n(cy + r * 0.22)}" r="${n(r * 0.04)}" fill="#8a5a3a"/>`, pad(cx + r * 0.62, cy + r * 0.22, r * 0.07, r * 0.07));
    return { html: `${hairBack}${shoulders}${ears}${head}${hairTop}${features}${nose}${mouth}${freckle}`, top: cy - ry * 1.12, bottom };
  }

  function figure(who, cx, top, H) {
    const girl = who === 'girl';
    const hr = girl ? H * 0.105 : H * 0.072;
    const neckY = top + hr * 2.1, shY = neckY + H * (girl ? 0.025 : 0.035);
    const sh = H * (girl ? 0.12 : 0.13), hipY = shY + H * (girl ? 0.3 : 0.33), hip = H * 0.1;
    const footY = top + H - H * 0.03;
    const shirt = girl ? '#c98a8a' : '#7f9a8a', pants = girl ? '#6f86a8' : '#5f5a54';
    const sides = [['left', -1], ['right', 1]];
    const lw = H * 0.075;
    const legs = sides.map(([s, k]) => {
      const lx = cx + k * hip * 0.5;
      return part('leg', s, who, `<path d="M${n(lx - lw / 2)} ${n(hipY - 4)} L${n(lx - lw / 2 + k * 2)} ${n(footY)} L${n(lx + lw / 2 + k * 2)} ${n(footY)} L${n(lx + lw / 2)} ${n(hipY - 4)} Z" fill="${girl ? 'url(#ka-skin)' : pants}" stroke="#7a6a5a" stroke-opacity="0.6" stroke-width="2"/>`, pad(lx, (hipY + footY) / 2, lw * 0.8, (footY - hipY) / 2))
        + part('foot', s, who, `<ellipse cx="${n(lx + k * lw * 0.45)}" cy="${n(footY + H * 0.012)}" rx="${n(lw * 0.85)}" ry="${n(H * 0.022)}" fill="${girl ? '#c0503d' : '#4a3a2e'}" stroke="#3b2a1c" stroke-opacity="0.6" stroke-width="2"/>`, pad(lx + k * lw * 0.45, footY + H * 0.012, lw * 1.1, H * 0.035));
    }).join('');
    const skirt = girl ? `<path d="M${n(cx - hip * 1.1)} ${n(hipY - H * 0.04)} L${n(cx - hip * 1.6)} ${n(hipY + H * 0.12)} L${n(cx + hip * 1.6)} ${n(hipY + H * 0.12)} L${n(cx + hip * 1.1)} ${n(hipY - H * 0.04)} Z" fill="${shirt}" stroke="#8f5a5a" stroke-opacity="0.6" stroke-width="2"/>` : '';
    const torso = `<path d="M${n(cx - sh)} ${n(shY + H * 0.02)} Q${n(cx - sh)} ${n(shY)} ${n(cx - sh * 0.7)} ${n(shY)} L${n(cx + sh * 0.7)} ${n(shY)} Q${n(cx + sh)} ${n(shY)} ${n(cx + sh)} ${n(shY + H * 0.02)} L${n(cx + hip * 1.1)} ${n(hipY)} L${n(cx - hip * 1.1)} ${n(hipY)} Z" fill="${shirt}" stroke="#6a5a4a" stroke-opacity="0.5" stroke-width="2"/>`;
    const aw = H * 0.048;
    const arms = sides.map(([s, k]) => {
      const ax = cx + k * (sh - aw * 0.3), ay = shY + H * 0.02;
      const hx = cx + k * (sh + H * 0.07), hy = hipY + H * 0.03;
      const shoulder = part('shoulder', s, who, `<ellipse cx="${n(cx + k * (sh - aw * 0.5))}" cy="${n(shY + H * 0.018)}" rx="${n(aw * 0.95)}" ry="${n(H * 0.028)}" fill="${shirt}"/>`, pad(cx + k * (sh - aw * 0.5), shY + H * 0.018, aw * 1.1, H * 0.035));
      return part('arm', s, who, `<path d="M${n(ax)} ${n(ay)} L${n(hx)} ${n(hy)}" stroke="#a9765a" stroke-opacity="0.6" stroke-width="${n(aw + 3)}" stroke-linecap="round"/><path d="M${n(ax)} ${n(ay)} L${n(hx)} ${n(hy)}" stroke="#e2b38f" stroke-width="${n(aw)}" stroke-linecap="round"/>
          <path d="M${n(ax)} ${n(ay)} L${n(ax + (hx - ax) * 0.3)} ${n(ay + (hy - ay) * 0.3)}" stroke="${shirt}" stroke-width="${n(aw + 6)}" stroke-linecap="round"/>`, pad((ax + hx) / 2, (ay + hy) / 2, aw * 1.3, (hy - ay) / 2))
        + shoulder
        + part('hand', s, who, `<ellipse cx="${n(hx + k * 2)}" cy="${n(hy + H * 0.02)}" rx="${n(aw * 0.62)}" ry="${n(H * 0.032)}" ${SKIN}/>`, pad(hx, hy + H * 0.02, aw, H * 0.045));
    }).join('');
    const neck = `<rect x="${n(cx - hr * 0.35)}" y="${n(neckY - hr * 0.3)}" width="${n(hr * 0.7)}" height="${n(shY - neckY + hr * 0.4)}" ${SKIN}/>`;
    const hcy = top + hr;
    const hair = girl
      ? `<path d="M${n(cx - hr * 1.1)} ${n(hcy + hr * 1.2)} Q${n(cx - hr * 1.3)} ${n(top - hr * 0.1)} ${n(cx)} ${n(top - hr * 0.08)} Q${n(cx + hr * 1.3)} ${n(top - hr * 0.1)} ${n(cx + hr * 1.1)} ${n(hcy + hr * 1.2)} Z" fill="#7a4f2e"/>`
      : '';
    const head = `<circle cx="${cx}" cy="${n(hcy)}" r="${n(hr)}" ${SKIN}/>
      <path d="M${n(cx - hr * 1.0)} ${n(hcy - hr * 0.1)} Q${n(cx - hr)} ${n(top - hr * 0.12)} ${n(cx)} ${n(top - hr * 0.06)} Q${n(cx + hr)} ${n(top - hr * 0.12)} ${n(cx + hr * 1.0)} ${n(hcy - hr * 0.1)} Q${n(cx)} ${n(hcy - hr * 0.7)} ${n(cx - hr * 1.0)} ${n(hcy - hr * 0.1)} Z" fill="${girl ? '#7a4f2e' : '#4a3a2e'}"/>
      <circle cx="${n(cx - hr * 0.36)}" cy="${n(hcy + hr * 0.05)}" r="${n(hr * 0.08)}" fill="#3f3529"/><circle cx="${n(cx + hr * 0.36)}" cy="${n(hcy + hr * 0.05)}" r="${n(hr * 0.08)}" fill="#3f3529"/>
      <path d="M${n(cx - hr * 0.22)} ${n(hcy + hr * 0.45)} Q${cx} ${n(hcy + hr * 0.58)} ${n(cx + hr * 0.22)} ${n(hcy + hr * 0.45)}" stroke="#b5604f" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    return { html: `${hair}${legs}${skirt}${torso}${arms}${neck}${head}`, top: top - hr * 0.1, bottom: footY + H * 0.035 };
  }

  function mirror(view = 'face') {
    const frame = `${shadow(500, 694, 340, 8)}<rect x="160" y="4" width="680" height="688" rx="26" fill="url(#ka-wood)" stroke="#8a5e3c" stroke-width="3"/>
      <rect x="186" y="30" width="628" height="636" rx="12" fill="url(#ku-glass)" stroke="#9c7a58" stroke-width="2"/>`;
    const sheen = '<path d="M210 120 L330 40 M220 180 L380 60" stroke="#fff" stroke-opacity="0.35" stroke-width="10" stroke-linecap="round"/>';
    let people, art;
    if (view === 'body') {
      const girl = figure('girl', 390, 300, 340), adult = figure('adult', 630, 86, 568);
      art = `<rect x="186" y="560" width="628" height="106" fill="#d8cdb8" fill-opacity="0.55"/>${girl.html}${adult.html}`;
      people = [{ who: 'girl', cx: 390, top: n(girl.top), bottom: n(girl.bottom) }, { who: 'adult', cx: 630, top: n(adult.top), bottom: n(adult.bottom) }];
    } else {
      const girl = face('girl', 375, 330, 100), adult = face('adult', 628, 290, 122);
      art = `${girl.html}${adult.html}`;
      people = [{ who: 'girl', cx: 375, top: n(girl.top), bottom: 666 }, { who: 'adult', cx: 628, top: n(adult.top), bottom: 666 }];
    }
    const html = `${frame}<svg x="186" y="30" width="628" height="636" viewBox="186 30 628 636" overflow="hidden">${art}${sheen}</svg>`;
    return { html, people };
  }

  window.KMArtU2 = {
    utensil, spoon, lid, pumpkin, apple, oakLeaf, redMaple, rake, leafPile, pinecone, acorn, acornCap, cat,
    kite, scissors, bowTie, daisy, heart, key, butterfly, leaf, child, hand, mirror, figure,
  };
})();
