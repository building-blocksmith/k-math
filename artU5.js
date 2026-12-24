/* K Math's drawings for Unit 5 (Weeks 15 to 17), in the warm, plain look of the earlier units. Each returns
   SVG markup for a local box, its size in the comment. Wooden animal toys, the workbook's pictures (a snowman,
   cookies, a tower, a cake, snowflakes, birds, balloons, buttons on a ten-frame), apples, a vase of flowers,
   cracker jars and a plate, and a frosted or sprinkled cookie. */
const KMArtU5 = (() => {
  const n = v => +(+v).toFixed(1);
  const at = (x, y, s, inner) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${inner}</g>`;

  // --- Wooden animal toys, facing left, in a 120 by 120 box (Unit 3's animals, turned in wood) ---
  const WOOD = {
    dog: { 'tk-fawn': 'tk-maple', 'tk-fawn-light': 'tk-cream', 'tk-taupe': 'tk-walnut' },
    bear: { 'tk-fawn': 'tk-walnut', 'tk-fawn-light': 'tk-maple' },
    pig: { 'tk-blush': 'tk-cherry' },
    cat: { 'tk-mist': 'tk-ochre' },
    elephant: { 'tk-mist': 'tk-slate', 'tk-blush': 'tk-cherry' },
  };
  const ANIMALS = ['dog', 'bear', 'pig', 'cat', 'elephant'];
  function woodAnimal(name) {
    let html = KMArtU3.animal(name).replace(/ filter="url\(#tk-felt\)"/g, '');
    Object.entries(WOOD[name]).forEach(([from, to]) => { html = html.split(`url(#${from})`).join(`url(#${to})`); });
    // A little grain and a sheen, as on the wooden toys.
    return `${html}<g opacity="0.22" fill="none" stroke="#6b4a31" stroke-width="0.8"><path d="M50 80 Q70 76 92 82"/><path d="M48 90 Q70 87 94 92"/></g>`;
  }

  // --- Page 57 ---
  // A snowman with two buttons down its top ball, in a 200 by 260 box; the third button goes at (100, 128).
  const snowman = `<ellipse cx="100" cy="252" rx="70" ry="7" fill="#3b2a1c" fill-opacity="0.1"/>
    <circle cx="100" cy="196" r="56" fill="#fdfcf8" stroke="#8b8f99" stroke-width="3"/>
    <circle cx="100" cy="104" r="44" fill="#fdfcf8" stroke="#8b8f99" stroke-width="3"/>
    <circle cx="100" cy="40" r="30" fill="#fdfcf8" stroke="#8b8f99" stroke-width="3"/>
    <path d="M60 100 L18 76 M30 83 L22 66 M140 100 L182 76 M170 83 L178 66" stroke="#7a5236" stroke-width="4" stroke-linecap="round"/>
    <circle cx="90" cy="34" r="3.5" fill="#3a3632"/><circle cx="110" cy="34" r="3.5" fill="#3a3632"/>
    <path d="M100 42 L126 48 L100 49 Z" fill="#e8892f" stroke="#b5641f" stroke-width="1.5"/>
    <path d="M89 54 Q100 61 111 54" fill="none" stroke="#3a3632" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="100" cy="86" r="6" fill="#3a3632"/><circle cx="100" cy="106" r="6" fill="#3a3632"/>`;
  const button = (x, y) => `<circle cx="${x}" cy="${y}" r="6"/>`;
  // A plate with five cookies (300 by 200), and where two more fit.
  const cookie = (x, y, r = 22) => `<g transform="translate(${n(x)} ${n(y)})"><circle r="${r}" fill="#d9a35f" stroke="#9c6a34" stroke-width="2.5"/>
    <circle cx="${-r * 0.35}" cy="${-r * 0.2}" r="${r * 0.13}" fill="#5a3a24"/><circle cx="${r * 0.3}" cy="${-r * 0.35}" r="${r * 0.12}" fill="#5a3a24"/>
    <circle cx="${r * 0.15}" cy="${r * 0.35}" r="${r * 0.14}" fill="#5a3a24"/><circle cx="${-r * 0.4}" cy="${r * 0.4}" r="${r * 0.1}" fill="#5a3a24"/></g>`;
  const COOKIES = [[120, 62], [180, 62], [70, 104], [110, 148], [232, 112]];
  const MORE_COOKIES = [[170, 120], [220, 160]];
  const plate = `<ellipse cx="150" cy="108" rx="142" ry="90" fill="#f4f1ea" stroke="#9fa3ab" stroke-width="3"/>
    <ellipse cx="150" cy="108" rx="112" ry="68" fill="none" stroke="#c9ccd2" stroke-width="2"/>${COOKIES.map(([x, y]) => cookie(x, y)).join('')}`;
  // A tower of four cubes (90 wide), from the top red, green, yellow, green, standing on y = 0.
  const cube = (x, y, s, color, edge) => `<rect x="${n(x)}" y="${n(y)}" width="${s}" height="${s}" rx="4" fill="${color}" stroke="${edge}" stroke-width="2.5"/>
    <rect x="${n(x + s * 0.18)}" y="${n(y + s * 0.18)}" width="${n(s * 0.64)}" height="${n(s * 0.64)}" rx="3" fill="#fff" fill-opacity="0.16"/>`;
  const TOWER = [['#d2473b', '#8e2f26'], ['#4f9a4a', '#2f6a2e'], ['#f0c531', '#a88a1d'], ['#4f9a4a', '#2f6a2e']];
  const tower = s => TOWER.map(([c, e], i) => cube(0, -(TOWER.length - i) * s, s, c, e)).join('');
  // A two-layer birthday cake with five lit candles, 240 by 230, base on y = 230.
  const cake = `<ellipse cx="120" cy="226" rx="116" ry="8" fill="#3b2a1c" fill-opacity="0.1"/>
    <rect x="14" y="150" width="212" height="74" rx="10" fill="#f2d3c4" stroke="#b98a78" stroke-width="3"/>
    <path d="M14 166 Q40 184 66 166 Q92 184 118 166 Q144 184 170 166 Q196 184 226 166" fill="none" stroke="#fffaf6" stroke-width="7" stroke-linecap="round"/>
    <rect x="44" y="92" width="152" height="62" rx="9" fill="#f7e3d6" stroke="#b98a78" stroke-width="3"/>
    <path d="M44 106 Q63 122 82 106 Q101 122 120 106 Q139 122 158 106 Q177 122 196 106" fill="none" stroke="#fffaf6" stroke-width="6" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4].map(i => { const x = 62 + i * 29; return `<rect x="${x - 4}" y="52" width="8" height="40" rx="2" fill="${['#7fa4d8', '#e58fb0', '#f0c531', '#86c07e', '#c79ad8'][i]}" stroke="#7d746a" stroke-width="1.2"/>
      <path d="M${x} 50 Q${x - 7} 38 ${x} 26 Q${x + 7} 38 ${x} 50 Z" fill="#f6b34a" stroke="#d07c1f" stroke-width="1.2"/><path d="M${x} 47 Q${x - 3} 40 ${x} 34 Q${x + 3} 40 ${x} 47 Z" fill="#fff1b8"/>`; }).join('')}`;

  // --- Page 58: a snowflake, radius 1 (scale it) ---
  const snowflake = (x, y, r, turn = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${turn}) scale(${n(r)})" stroke="#4d86c8" stroke-width="${n(0.11)}" stroke-linecap="round" fill="none">
    ${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 -1 L0 1 M0 -0.62 L-0.28 -0.84 M0 -0.62 L0.28 -0.84 M0 0.62 L-0.28 0.84 M0 0.62 L0.28 0.84"/>`).join('')}
    <circle r="0.16" fill="#4d86c8" stroke="none"/></g>`;

  // --- Page 60: a small bird facing right, 60 by 50, feet on y = 50. Cardinal red, blue jay blue. ---
  function bird(kind, flip = false) {
    const red = kind === 'cardinal';
    const body = red ? '#c8372d' : '#3f6fc0', wing = red ? '#9a2a22' : '#2c5294', belly = red ? '#d9574a' : '#e9eef4';
    return `<g ${flip ? 'transform="translate(60 0) scale(-1 1)"' : ''}>
      <path d="M10 30 L0 20 L2 36 Z" fill="${wing}"/>
      <ellipse cx="28" cy="31" rx="18" ry="13" fill="${body}" stroke="${wing}" stroke-width="1.5"/>
      <ellipse cx="32" cy="36" rx="11" ry="7" fill="${belly}"/>
      <path d="M18 28 Q28 22 36 32 Q26 36 18 28 Z" fill="${wing}"/>
      <circle cx="44" cy="20" r="10" fill="${body}" stroke="${wing}" stroke-width="1.5"/>
      <path d="M40 12 L42 2 L48 12 Z" fill="${body}" stroke="${wing}" stroke-width="1.2"/>
      ${red ? '<path d="M45 18 L54 22 L46 26 Z" fill="#2e2320"/>' : '<path d="M38 24 Q44 30 50 24" fill="none" stroke="#2e2320" stroke-width="2"/>'}
      <path d="M52 20 L60 22 L52 25 Z" fill="${red ? '#e8892f' : '#3a3632'}"/>
      <circle cx="47" cy="18" r="1.8" fill="#1e1a18"/>
      <path d="M26 43 L24 50 M34 43 L34 50" stroke="#7a5a3a" stroke-width="2" stroke-linecap="round"/></g>`;
  }

  // --- Pages 62 and 63: a balloon, center (x, y), radius r; its string goes to (tx, ty) ---
  function balloon(x, y, r, color, { tx, ty, dots = false, edge = null } = {}) {
    const e = edge || shade(color, -0.35);
    const knot = `<path d="M${n(x - r * 0.12)} ${n(y + r * 1.14)} L${n(x)} ${n(y + r * 1.02)} L${n(x + r * 0.12)} ${n(y + r * 1.14)} Z" fill="${color}" stroke="${e}" stroke-width="1.5"/>`;
    const string = tx === undefined ? '' : `<path d="M${n(x)} ${n(y + r * 1.14)} Q${n((x + tx) / 2 + r * 0.2)} ${n((y + r + ty) / 2)} ${n(tx)} ${n(ty)}" fill="none" stroke="#7d746a" stroke-width="1.8"/>`;
    const spots = dots ? [[-0.4, -0.35], [0.3, -0.45], [0.05, 0.05], [-0.45, 0.35], [0.45, 0.3], [0, 0.65]].map(([a, b]) => `<circle cx="${n(x + a * r)}" cy="${n(y + b * r)}" r="${n(r * 0.11)}" fill="#fff"/>`).join('') : '';
    return `${string}<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * 0.86)}" ry="${n(r)}" fill="${color}" stroke="${e}" stroke-width="2"/>${spots}
      <ellipse cx="${n(x - r * 0.32)}" cy="${n(y - r * 0.4)}" rx="${n(r * 0.16)}" ry="${n(r * 0.26)}" fill="#fff" fill-opacity="0.35" transform="rotate(-24 ${n(x - r * 0.32)} ${n(y - r * 0.4)})"/>${knot}`;
  }
  // A bunch of k balloons around (cx, cy), strings gathered at (cx, cy + drop). sizes: one radius or a list.
  function bunch(cx, cy, k, color, { r = 26, drop = 90, dots = false, cross = false } = {}) {
    const spots = BUNCH[k] || BUNCH[5];
    const tie = { x: cx, y: cy + drop };
    const list = spots.map(([a, b], i) => ({ x: cx + a * r * 1.55, y: cy + b * r * 1.65, i }));
    list.sort((p, q) => p.y - q.y);
    const strings = list.map(p => balloon(p.x, p.y, r, color, { tx: cross ? cx + (cx - p.x) * 0.3 : tie.x, ty: tie.y, dots })).join('');
    return `${strings}<circle cx="${tie.x}" cy="${tie.y}" r="3" fill="#7d746a"/>`;
  }
  const BUNCH = {
    1: [[0, 0]],
    2: [[-0.55, 0], [0.55, 0.05]],
    3: [[-0.62, 0.1], [0.62, 0.1], [0, -0.45]],
    4: [[-0.62, 0.2], [0.62, 0.2], [-0.3, -0.45], [0.38, -0.42]],
    5: [[-0.9, 0.2], [0.9, 0.2], [0, 0.25], [-0.45, -0.45], [0.45, -0.45]],
  };
  // A color lighter or darker (k from -1 to 1).
  function shade(hex, k) {
    const c = parseInt(hex.slice(1), 16);
    const ch = [c >> 16, (c >> 8) & 255, c & 255].map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k));
    return '#' + ch.map(v => v.toString(16).padStart(2, '0')).join('');
  }

  // --- Page 65: a sewing button, radius 1 ---
  const sewButton = (x, y, r, color) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(r)})">
    <circle r="1" fill="${color}" stroke="${shade(color, -0.35)}" stroke-width="0.08"/><circle r="0.72" fill="none" stroke="${shade(color, -0.25)}" stroke-width="0.06"/>
    ${[[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="0.12" fill="${shade(color, -0.45)}"/>`).join('')}</g>`;

  // --- 16.1c's sample: an apple, radius 1 ---
  const apple = (x, y, r, color) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(r)})">
    <path d="M0 -0.72 Q0.95 -1.1 0.98 0 Q0.95 0.95 0.15 0.92 Q0 0.86 -0.15 0.92 Q-0.95 0.95 -0.98 0 Q-0.95 -1.1 0 -0.72 Z" fill="${color}" stroke="${shade(color, -0.35)}" stroke-width="0.07"/>
    <path d="M0 -0.7 Q0.05 -1 0.18 -1.18" stroke="#6b4a31" stroke-width="0.1" fill="none" stroke-linecap="round"/>
    <path d="M0.1 -0.95 Q0.5 -1.25 0.72 -0.98 Q0.4 -0.8 0.1 -0.95 Z" fill="#6fa14a"/>
    <ellipse cx="-0.42" cy="-0.3" rx="0.14" ry="0.26" fill="#fff" fill-opacity="0.3" transform="rotate(-20 -0.42 -0.3)"/></g>`;

  // --- 16.1b: a flower (radius 1) and a vase, 200 by 200 with its mouth at (100, 80) ---
  const flower = (color, center = '#f4d35e') => `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cx="0" cy="-0.56" rx="0.36" ry="0.5" fill="${color}" stroke="${shade(color, -0.3)}" stroke-width="0.05"/>`).join('')}
    <circle r="0.3" fill="${center}" stroke="${shade(center, -0.3)}" stroke-width="0.05"/></g>`;
  const vase = `<ellipse cx="100" cy="196" rx="54" ry="6" fill="#3b2a1c" fill-opacity="0.14"/>
    <path d="M70 80 Q60 96 64 120 Q50 150 62 182 Q70 196 100 196 Q130 196 138 182 Q150 150 136 120 Q140 96 130 80 Z" fill="#9db8c8" stroke="#6b8797" stroke-width="3"/>
    <path d="M66 80 L134 80" stroke="#6b8797" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 120 Q72 150 80 178" stroke="#fff" stroke-opacity="0.4" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  // --- 15.4c: crackers (pattern-block shapes), a jar, a plate and the counter ---
  const PB = () => KM.PB;
  function cracker(kind, unit = 40) { return PB().drawBlock(kind === 'square' ? 'square' : 'triangle', unit, 0); }
  const jar = (kind, shown = 6) => {
    const color = kind === 'square' ? PB().SHAPES.square.color : PB().SHAPES.triangle.color;
    const edge = kind === 'square' ? PB().SHAPES.square.edge : PB().SHAPES.triangle.edge;
    const inside = Array.from({ length: shown }, (_, i) => {
      const x = 34 + (i % 3) * 26, y = 112 - Math.floor(i / 3) * 24;
      return kind === 'square'
        ? `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="${color}" stroke="${edge}" stroke-width="1.5" transform="rotate(${(i * 23) % 30 - 15} ${x} ${y})"/>`
        : `<path d="M${x} ${y - 11} L${x + 12} ${y + 9} L${x - 12} ${y + 9} Z" fill="${color}" stroke="${edge}" stroke-width="1.5" transform="rotate(${(i * 37) % 40 - 20} ${x} ${y})"/>`;
    }).join('');
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="144" rx="46" ry="5" fill="#3b2a1c" fill-opacity="0.14"/>
      <rect x="30" y="8" width="60" height="16" rx="4" fill="url(#tk-walnut)"/>
      <path d="M24 26 Q14 30 14 46 L14 126 Q14 142 30 142 L90 142 Q106 142 106 126 L106 46 Q106 30 96 26 Z" fill="#eef4f3" fill-opacity="0.75" stroke="#9fb3b0" stroke-width="3"/>
      ${inside}<path d="M24 40 L24 120" stroke="#fff" stroke-opacity="0.7" stroke-width="5" stroke-linecap="round"/></svg>`;
  };

  // --- 16.2b: a cookie circle on the sheet, radius 1, plain, frosted or sprinkled ---
  function sprinkles(color, seed) {
    const rand = KM.seeded(seed);
    return Array.from({ length: 11 }, () => {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * 0.72, t = rand() * 180;
      const x = Math.cos(a) * d, y = Math.sin(a) * d;
      return `<rect x="${n(x - 0.1)}" y="${n(y - 0.03)}" width="0.2" height="0.06" rx="0.03" fill="${color}" transform="rotate(${n(t)} ${n(x)} ${n(y)})"/>`;
    }).join('');
  }

  return { ANIMALS, woodAnimal, snowman, button, cookie, COOKIES, MORE_COOKIES, plate, cube, tower, TOWER, cake, snowflake, bird, balloon, bunch, shade, sewButton, apple, flower, vase, cracker, jar, sprinkles, at };
})();
