/* Unit 8's own drawings (KMArtU8), in code, in K Math's calm style: the workbook's treats, stars, suns, moons,
   rockets, balloons, popsicles, cups of pencils, fish crackers, butterflies, blueberries and jelly beans; the
   dime; tally cards; and the sock, candy, cookie and book outlines for 24.4b. Each drawing is centered on
   (0, 0) and about 100 across unless it says otherwise; place it with at(x, y, scale, svg). */
const KMArtU8 = (() => {
  const n = v => +(+v).toFixed(1);
  const at = (x, y, s, inner, turn = 0) => `<g transform="translate(${n(x)} ${n(y)})${turn ? ` rotate(${n(turn)})` : ''} scale(${n(s)})">${inner}</g>`;
  const shadow = (w = 40, y = 44) => `<ellipse cx="0" cy="${y}" rx="${w}" ry="5" fill="#3b2a1c" fill-opacity="0.1"/>`;

  // --- Page 89: donuts, cupcakes, chocolate bars and cookies ---
  const SPRINKLES = ['#f4f1ea', '#7fc3d9', '#f4d35e', '#e58fb0', '#9ad08a'];
  function donut(kind) {
    const icing = { chocolate: '#5a3a28', purple: '#9a5fb8', pink: '#e9a0c0', 'chocolate-sprinkles': '#5a3a28' }[kind] || '#5a3a28';
    const sprinkles = kind !== 'chocolate';
    const bits = sprinkles ? Array.from({ length: 14 }, (_, i) => {
      const a = i * 2.4, r = 22 + (i % 3) * 6;
      return `<rect x="${n(Math.cos(a) * r - 3)}" y="${n(Math.sin(a) * r * 0.62 - 1.2)}" width="6" height="2.4" rx="1.2" fill="${SPRINKLES[i % 5]}" transform="rotate(${(i * 53) % 180} ${n(Math.cos(a) * r)} ${n(Math.sin(a) * r * 0.62)})"/>`;
    }).join('') : '';
    return `${shadow(42, 30)}<ellipse cx="0" cy="8" rx="46" ry="26" fill="#d9a35f" stroke="#9c6a34" stroke-width="2"/>
      <path d="M-44 2 Q-46 -24 0 -26 Q46 -24 44 2 Q40 16 22 14 Q30 22 10 22 Q-6 26 -16 18 Q-34 20 -36 10 Q-46 12 -44 2 Z" fill="${icing}" stroke="${kind === 'pink' ? '#c9779c' : kind === 'purple' ? '#74428f' : '#3d271b'}" stroke-width="1.5"/>
      <ellipse cx="0" cy="-2" rx="12" ry="7" fill="#c98f4e" stroke="#9c6a34" stroke-width="1.5"/>${bits}
      <path d="M-30 -14 Q-16 -22 4 -21" stroke="#fff" stroke-opacity="0.3" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  // A cupcake about 80 wide and 96 tall, its foot at y = 44.
  function cupcake(frosting) {
    const top = frosting === 'chocolate' ? ['#5a3a28', '#3d271b'] : ['#f4ead2', '#cdbb8e'];
    return `${shadow(36, 46)}<path d="M-34 0 L-26 44 L26 44 L34 0 Z" fill="#f0ece4" stroke="#a49b8c" stroke-width="2"/>
      ${[-24, -14, -4, 6, 16, 26].map(x => `<path d="M${x} 2 L${n(x * 0.78)} 42" stroke="#c9c1b2" stroke-width="1.6"/>`).join('')}
      <path d="M-38 2 Q-40 -18 -22 -22 Q-26 -38 -6 -40 Q-2 -54 10 -48 Q24 -44 20 -30 Q38 -28 36 -12 Q42 -2 34 4 Q0 10 -38 2 Z" fill="${top[0]}" stroke="${top[1]}" stroke-width="2"/>
      <path d="M-26 -8 Q-4 -2 22 -12 M-14 -26 Q4 -20 16 -30" stroke="${top[1]}" stroke-opacity="0.6" stroke-width="2" fill="none"/>`;
  }
  // A chocolate bar lying on a slant, 112 by 46.
  const chocolateBar = () => `<g transform="rotate(-28)">${shadow(54, 26)}<rect x="-56" y="-23" width="112" height="46" rx="7" fill="#6a412c" stroke="#3d271b" stroke-width="2"/>
    ${[-28, 0, 28].map(x => `<path d="M${x} -21 V21" stroke="#4a2c1d" stroke-width="2.4"/>`).join('')}<path d="M-54 0 H54" stroke="#4a2c1d" stroke-width="2.4"/>
    <path d="M-50 -17 H48" stroke="#8d5c40" stroke-width="2.4" stroke-linecap="round"/></g>`;
  const cookie = () => `${shadow(44, 22)}<path d="M-48 2 Q-46 -24 -6 -26 Q40 -26 48 -4 Q50 18 10 22 Q-40 26 -48 2 Z" fill="#d9b06a" stroke="#a87b36" stroke-width="2"/>
    ${[[-26, -8], [-4, -14], [18, -6], [-14, 8], [10, 10], [30, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#4a2c1d"/>`).join('')}
    <path d="M-30 4 Q-26 0 -22 4 M2 0 Q6 -4 10 0" stroke="#a87b36" stroke-width="1.5" fill="none"/>`;

  // --- Page 90: a teal star, a sun with triangle rays, a crescent moon, a red rocket ---
  const star = () => `<path d="M0 -46 L13 -15 L46 -14 L20 7 L29 40 L0 21 L-29 40 L-20 7 L-46 -14 L-13 -15 Z" fill="#4fb3ad" stroke="#2f7f7a" stroke-width="2.5" stroke-linejoin="round"/>`;
  const sun = () => `${Array.from({ length: 10 }, (_, i) => `<path transform="rotate(${i * 36})" d="M-7 -30 L0 -46 L7 -30 Z" fill="#f2b632" stroke="#c98d1c" stroke-width="1.5" stroke-linejoin="round"/>`).join('')}
    <circle r="27" fill="#f6cd4a" stroke="#c98d1c" stroke-width="2.5"/>`;
  const moon = () => `<path d="M8 -42 Q-40 -34 -38 6 Q-34 44 12 42 Q-14 30 -14 0 Q-12 -30 8 -42 Z" fill="#f4d35e" stroke="#c2a032" stroke-width="2.5" stroke-linejoin="round"/>`;
  const rocket = () => `<path d="M0 -48 Q18 -30 16 14 L-16 14 Q-18 -30 0 -48 Z" fill="#d2473b" stroke="#8e2f26" stroke-width="2.5"/>
    <circle cx="0" cy="-14" r="7" fill="#cfe3ea" stroke="#8e2f26" stroke-width="2"/>
    <path d="M-16 0 L-28 22 L-14 18 Z M16 0 L28 22 L14 18 Z" fill="#b53a2f" stroke="#8e2f26" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-8 16 Q0 36 8 16 Z" fill="#f2b632" stroke="#c98d1c" stroke-width="1.5"/>`;

  // --- Page 91: balloons in columns of two on one string, red or black (a column is 50 wide, 150 tall) ---
  function balloon(color) {
    const fill = color === 'red' ? ['#d2473b', '#8e2f26'] : ['#3d3a38', '#1f1d1c'];
    return `<ellipse cx="0" cy="0" rx="22" ry="27" fill="${fill[0]}" stroke="${fill[1]}" stroke-width="2"/>
      <path d="M-4 27 L4 27 L0 33 Z" fill="${fill[1]}"/><path d="M-11 -14 Q-6 -20 2 -21" stroke="#fff" stroke-opacity="${color === 'red' ? 0.35 : 0.22}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  // The one string a column's balloons are tied on: the top balloon sits at y = -60, the bottom one at 0.
  const balloonString = (count = 2) => `<path d="M0 ${count === 2 ? 30 : -30} Q7 70 0 112" stroke="#8a8378" stroke-width="1.6" fill="none"/>${count === 2 ? '<path d="M0 -30 L0 -27" stroke="#8a8378" stroke-width="1.6"/>' : ''}`;

  // --- Page 92: popsicles and bare sticks (about 46 wide, 130 tall, the stick's end at y = 64) ---
  function popsicle(color, eaten = false) {
    const c = { pink: ['#e98aa8', '#b85f7c'], yellow: ['#f2cf52', '#c2a032'], red: ['#d2473b', '#8e2f26'] }[color];
    const stick = '<rect x="-7" y="0" width="14" height="66" rx="7" fill="#e8cfa0" stroke="#b08a52" stroke-width="1.6"/>';
    // A bare stick: the whole stick, with a little color left where the popsicle was.
    if (eaten) return `<rect x="-7" y="-46" width="14" height="112" rx="7" fill="#e8cfa0" stroke="#b08a52" stroke-width="1.6"/>
      <path d="M-7 -39 Q-7 -46 0 -46 Q7 -46 7 -39 L7 -30 Q0 -26 -7 -30 Z" fill="${c[0]}" opacity="0.9"/>`;
    return `${stick}<path d="M-22 18 L-22 -42 Q-22 -62 0 -62 Q22 -62 22 -42 L22 18 Q0 24 -22 18 Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/>
      <path d="M-12 -44 L-12 6" stroke="#fff" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>`;
  }

  // --- Page 93: a blue cup with yellow pencils standing in it (cup 70 wide; the pencils rise above it) ---
  function pencilCup(k) {
    const pencils = Array.from({ length: k }, (_, i) => {
      const x = (i - (k - 1) / 2) * 11, turn = (i - (k - 1) / 2) * 5;
      return `<g transform="translate(${n(x)} 6) rotate(${n(turn)})"><rect x="-4.5" y="-78" width="9" height="66" fill="#f2c13a" stroke="#b58a1c" stroke-width="1.2"/>
        <path d="M-4.5 -78 L0 -92 L4.5 -78 Z" fill="#e9cfa2" stroke="#8a6a3a" stroke-width="1"/><path d="M-1.6 -87 L0 -92 L1.6 -87 Z" fill="#3a3632"/></g>`;
    }).join('');
    return `${shadow(36, 44)}${pencils}<path d="M-34 -16 L-28 44 Q0 50 28 44 L34 -16 Z" fill="#5b8fd0" stroke="#3a62a0" stroke-width="2.5"/>
      <ellipse cx="0" cy="-16" rx="34" ry="7" fill="#4a7cbf" stroke="#3a62a0" stroke-width="2.5"/><path d="M-24 -4 L-20 36" stroke="#fff" stroke-opacity="0.3" stroke-width="5" stroke-linecap="round"/>`;
  }

  // --- Page 94 and 97 and 98: things in ten-frame boxes (each about 70 across) ---
  const fish = () => `<path d="M-30 0 Q-14 -22 12 -14 Q22 -10 26 -2 L36 -14 Q34 0 36 14 L26 2 Q22 10 12 14 Q-14 22 -30 0 Z" fill="#ef8a35" stroke="#b9661d" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="-16" cy="-3" r="2.6" fill="#5a3a28"/><path d="M-2 -8 Q2 0 -2 8" stroke="#b9661d" stroke-width="1.6" fill="none"/>`;
  const blueberry = () => `<circle r="26" fill="#4a5f9a" stroke="#2e3b66" stroke-width="2"/><path d="M-6 -20 L0 -14 L6 -20 M0 -14 L0 -22" stroke="#2e3b66" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-16 -4 Q-14 -14 -4 -16" stroke="#fff" stroke-opacity="0.28" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const BEANS = { green: ['#6aa84f', '#3f7a2e'], brown: ['#8a5a36', '#5a3a20'], black: ['#3a3632', '#1f1d1c'], red: ['#d2473b', '#8e2f26'], yellow: ['#f2cf52', '#c2a032'] };
  const jellyBean = color => `<path d="M-26 -4 Q-24 -20 -6 -18 Q4 -16 10 -20 Q28 -24 28 -4 Q28 18 4 16 Q-28 18 -26 -4 Z" fill="${BEANS[color][0]}" stroke="${BEANS[color][1]}" stroke-width="2"/>
    <path d="M-14 -8 Q-8 -12 0 -10" stroke="#fff" stroke-opacity="0.4" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  // A printed X (part of the picture on page 97), or a faint one.
  const printedX = (r = 26) => `<path d="M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}" stroke="#2f2a24" stroke-width="5" stroke-linecap="round"/>`;

  // --- Page 95: a butterfly, orange (a deep red-orange) or yellow ---
  function butterfly(color) {
    const c = color === 'orange' ? ['#e0603a', '#a8402a'] : ['#f2cf52', '#c2a032'];
    return `<path d="M0 -4 Q-30 -46 -44 -22 Q-50 -2 -6 2 Q-40 10 -34 32 Q-24 46 -2 12 Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 -4 Q30 -46 44 -22 Q50 -2 6 2 Q40 10 34 32 Q24 46 2 12 Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="-26" cy="-18" r="5" fill="#fff" fill-opacity="0.45"/><circle cx="26" cy="-18" r="5" fill="#fff" fill-opacity="0.45"/>
      <rect x="-3.5" y="-20" width="7" height="40" rx="3.5" fill="#3a3632"/><path d="M-2 -20 Q-8 -32 -12 -34 M2 -20 Q8 -32 12 -34" stroke="#3a3632" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  }

  // --- The dime (25.3a): silver, smaller than a penny, with a torch, no lettering ---
  const dimeDefs = `<defs><radialGradient id="u8-dime" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#f6f6f2"/><stop offset="0.55" stop-color="#cfd1cb"/><stop offset="1" stop-color="#94978f"/></radialGradient>
    <linearGradient id="u8-dime-rim" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#e8e9e3"/><stop offset="1" stop-color="#82857e"/></linearGradient></defs>`;
  const dime = () => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${dimeDefs}<ellipse cx="50" cy="91" rx="38" ry="6" fill="url(#sm-shadow)"/>
    <circle cx="50" cy="50" r="42" fill="url(#u8-dime-rim)"/><circle cx="50" cy="50" r="37" fill="url(#u8-dime)"/>
    <circle cx="50" cy="50" r="37" fill="none" stroke="#5d605b" stroke-opacity="0.35" stroke-width="1.2"/>
    <path d="M47 76 L46 42 L54 42 L53 76 Z M42 42 Q50 36 58 42 Z" fill="#55585a" fill-opacity="0.28"/>
    <path d="M50 38 Q44 30 50 20 Q56 30 50 38 Z" fill="#55585a" fill-opacity="0.26"/>
    <path d="M36 66 Q30 52 36 38 M64 66 Q70 52 64 38" stroke="#55585a" stroke-opacity="0.22" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="38" cy="30" rx="14" ry="8" fill="#ffffff" fill-opacity="0.38" transform="rotate(-30 38 30)"/></svg>`;

  // --- 24.4b: outlines on the drawing sheet (drawn by the adult), in a box about 120 across ---
  const OUTLINE = 'fill="none" stroke="#5a4a3a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const outlines = {
    sock: `<path d="M-18 -56 L18 -56 L18 14 Q18 22 26 26 L44 36 Q58 46 48 60 Q40 70 24 62 L-10 44 Q-22 36 -20 20 Z" ${OUTLINE}/><path d="M-18 -44 L18 -44" ${OUTLINE}/>`,
    candy: `<rect x="-26" y="-18" width="52" height="36" rx="16" ${OUTLINE}/><path d="M-26 0 L-50 -18 L-50 18 Z M26 0 L50 -18 L50 18 Z" ${OUTLINE}/>`,
    cookie: `<circle r="40" ${OUTLINE}/>`,
    book: `<rect x="-34" y="-46" width="68" height="92" rx="4" ${OUTLINE}/><path d="M-24 -46 L-24 46" ${OUTLINE}/>`,
  };

  // --- Tally cards (24.4a): a landscape index card with neat tallies (150 by 100) ---
  function tallyCard(k) {
    const strokes = KMTally.strokes(k, { x: 14, y: 22, w: 122, h: 62 });
    return `<rect x="1" y="1" width="148" height="98" rx="6" fill="#fffdf6" stroke="#d6c9b0" stroke-width="1.5"/>
      <path d="M10 14 H140" stroke="#d98f8f" stroke-opacity="0.4" stroke-width="1.2"/>
      ${strokes.map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#3f3529" stroke-width="4.5" stroke-linecap="round"/>`).join('')}`;
  }

  return { at, donut, cupcake, chocolateBar, cookie, star, sun, moon, rocket, balloon, balloonString, popsicle, pencilCup, fish, blueberry, jellyBean, printedX, butterfly, dime, outlines, tallyCard, BEANS };
})();
