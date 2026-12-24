/* Unit 9's drawings, in code: the workbook pages' things (beans, socks, stars and dots on ten-frames, mittens,
   bags of ten, cookies, tallies, boxes of ten, the dolphin and the leaf) and the screen's (clear zip bags, the
   supplies, pompoms, the park path). Each function returns SVG markup in its own units; KMArtU9.at places it. */
const KMArtU9 = (() => {
  const n = v => +(+v).toFixed(1);
  const at = (x, y, s, inner, turn = 0) => `<g transform="translate(${n(x)} ${n(y)})${turn ? ` rotate(${n(turn)})` : ''} scale(${n(s)})">${inner}</g>`;
  const ink = '#3f3529';

  // --- Things on the sheet's ten-frames ---
  // A two-color bean counter, red side up or white side up, lying a little on its side.
  function bean(cx, cy, r, red) {
    return red
      ? `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(r)}" ry="${n(r * 0.66)}" fill="#c44a3c" stroke="#7d2a20" stroke-width="1.5"/>
         <ellipse cx="${n(cx - r * 0.3)}" cy="${n(cy - r * 0.22)}" rx="${n(r * 0.36)}" ry="${n(r * 0.16)}" fill="#f2a08f" fill-opacity="0.7"/>`
      : `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(r)}" ry="${n(r * 0.66)}" fill="#fbf7ee" stroke="#8a8174" stroke-width="1.6"/>`;
  }
  function star(cx, cy, r, fill = '#4f9e9a') {
    const pts = [];
    for (let k = 0; k < 10; k += 1) {
      const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r;
      pts.push(`${n(cx + Math.cos(a) * rr)} ${n(cy + Math.sin(a) * rr)}`);
    }
    return `<path d="M${pts.join(' L')} Z" fill="${fill}" stroke="#2f6b67" stroke-width="1.3" stroke-linejoin="round"/>`;
  }
  const dot = (cx, cy, r) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="#2f3f6b"/>`;
  // A double ten-frame on the sheet with the first k boxes holding a thing; draw(cx, cy, r, i) draws one.
  function sheetDouble(x, y, cell, gap, k, draw) {
    const a = KMArt.sheetFrame(x, y, cell), b = KMArt.sheetFrame(x, y + cell + gap, cell);
    const centers = [...a.centers, ...b.centers];
    return a.html + b.html + centers.slice(0, k).map(([cx, cy], i) => draw(cx, cy, cell * 0.36, i)).join('');
  }
  // A dark number box with a white numeral, as the book prints the numbers to match.
  const numberBox = (b, value, fill = '#2f3d6b') => `<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="${n(b.w * 0.06)}" fill="${fill}"/>
    ${KMArt.text(b.x + b.w / 2, b.y + b.h * 0.72, b.h * 0.6, value, { fill: '#fffdf6' })}`;

  // --- Clothes in pairs ---
  // A sock, as KMArt.sock, with a pattern: 'stripes', 'dots', 'heel' (a colored heel and toe) or plain.
  function sock(tone, trim, pattern = 'plain') {
    const body = 'M30 4 L66 4 L66 74 Q66 84 74 90 L96 104 Q112 116 102 130 Q92 142 74 132 L34 108 Q26 102 28 90 Z';
    let extra = '';
    if (pattern === 'stripes') extra = [30, 50, 70].map(y => `<rect x="30" y="${y}" width="36" height="8" fill="${trim}" fill-opacity="0.85"/>`).join('');
    if (pattern === 'dots') extra = [[40, 34], [56, 46], [42, 60], [56, 76], [78, 108], [92, 120]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4" fill="${trim}"/>`).join('');
    if (pattern === 'heel') extra = `<path d="M28 90 Q26 102 34 108 L44 114 Q40 98 48 90 Z" fill="${trim}"/><path d="M84 96 L96 104 Q112 116 102 130 Q96 138 86 136 Q98 120 84 96 Z" fill="${trim}"/>`;
    return `<path d="${body}" fill="${tone}" stroke="${ink}" stroke-opacity="0.4" stroke-width="2"/>${extra}
      <rect x="30" y="4" width="36" height="14" rx="3" fill="${trim}" fill-opacity="0.95"/>`;
  }
  // A pair of socks, one a little behind the other: 150 by 150.
  const sockPair = style => `<g transform="translate(34 10)">${sock(...style)}</g><g>${sock(...style)}</g>`;
  const SOCKS = [['#5d8fb0', '#f2ead8', 'stripes'], ['#c9645a', '#f6e7c4', 'dots'], ['#9a948a', '#e3b23c', 'heel']];

  // A mitten: 100 by 130, the thumb out to the left (or right when flipped).
  function mitten(tone, cuff, band = null) {
    return `<path d="M30 118 L30 70 Q14 64 12 48 Q10 36 20 34 Q28 34 32 44 L34 50 L34 30 Q34 6 58 6 Q84 6 84 32 L84 118 Z" fill="${tone}" stroke="${ink}" stroke-opacity="0.4" stroke-width="2"/>
      ${band ? `<rect x="34" y="62" width="50" height="10" fill="${band}"/>` : ''}
      <rect x="26" y="106" width="62" height="20" rx="5" fill="${cuff}" stroke="${ink}" stroke-opacity="0.3" stroke-width="1.5"/>`;
  }
  const mittenPair = (style, single = false) => single ? `<g transform="translate(20 4)">${mitten(...style)}</g>`
    : `<g>${mitten(...style)}</g><g transform="translate(150 0) scale(-1 1)"><g transform="translate(8 0)">${mitten(...style)}</g></g>`;
  const MITTENS = { brown: ['#8a5e3e', '#d8c2a2'], blue: ['#4d76a8', '#e8d9a8', '#e0b443'], purple: ['#7f5c9a', '#e4d6ef'], red: ['#c04a3e', '#fbf7ee'] };

  // --- Bags of ten ---
  // A small clear zip bag, 120 by 120: the zip along the top, its contents inside.
  function zipBag(inner = '', { tint = '#dfeaf0' } = {}) {
    return `<path d="M10 22 L110 22 L106 112 Q106 118 100 118 L20 118 Q14 118 14 112 Z" fill="${tint}" fill-opacity="0.55" stroke="#8ea4b0" stroke-width="2.5"/>
      ${inner}
      <rect x="8" y="12" width="104" height="12" rx="4" fill="#c6d8e2" stroke="#7d95a3" stroke-width="2"/>
      <path d="M14 18 L106 18" stroke="#9db4c1" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M18 30 L22 104" stroke="#ffffff" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/>`;
  }
  // Ten marbles in a bag: blue, a few orange.
  const MARBLE_SPOTS = [[34, 98], [56, 100], [78, 98], [96, 96], [44, 78], [66, 80], [88, 76], [36, 58], [58, 60], [80, 56]];
  const marble = (cx, cy, fill) => `<circle cx="${cx}" cy="${cy}" r="10" fill="${fill}" stroke="#2f3f5e" stroke-opacity="0.5" stroke-width="1.2"/><circle cx="${cx - 3}" cy="${cy - 4}" r="3" fill="#fff" fill-opacity="0.7"/>`;
  const marbleBag = () => zipBag(MARBLE_SPOTS.map(([x, y], i) => marble(x, y, i === 2 || i === 7 ? '#e08a3c' : '#4a78b8')).join(''));
  // A cookie: 48 across.
  const cookie = (cx, cy, r = 24) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="#d9a560" stroke="#a8743a" stroke-width="2"/>
    ${[[-0.4, -0.3], [0.3, -0.4], [0.1, 0.1], [-0.3, 0.4], [0.45, 0.35]].map(([dx, dy]) => `<circle cx="${n(cx + dx * r)}" cy="${n(cy + dy * r)}" r="${n(r * 0.13)}" fill="#5a3a22"/>`).join('')}`;
  const COOKIE_SPOTS = [[34, 98], [60, 100], [86, 98], [46, 76], [74, 76], [34, 54], [60, 56], [86, 54], [48, 36], [74, 36]];
  const cookieBag = () => zipBag(COOKIE_SPOTS.map(([x, y]) => cookie(x, y, 13)).join(''), { tint: '#efe7da' });

  // --- Tally groups: four lines and a slash across, 80 by 90 ---
  const tallyGroup = () => `<g stroke="${ink}" stroke-width="5" stroke-linecap="round" fill="none">
    <path d="M14 10 L14 80 M30 10 L30 80 M46 10 L46 80 M62 10 L62 80"/><path d="M4 66 L74 22"/></g>`;

  // --- Boxes of ten: a square box, 120 by 120, with ten things in it ---
  const TEN_SPOTS = [[26, 34], [50, 30], [74, 34], [96, 30], [36, 60], [62, 58], [88, 62], [26, 88], [52, 92], [80, 90]];
  const berry = (cx, cy) => `${[[-4, -3], [4, -3], [0, 3], [-5, 5], [5, 5], [0, -8]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="4.6" fill="#2f2440" stroke="#1a1426" stroke-width="0.8"/>`).join('')}<circle cx="${cx - 2}" cy="${cy - 5}" r="1.4" fill="#b8a9d4"/>`;
  const BEADS = ['#d45a4a', '#e0b443', '#4f9e6a', '#4a78b8', '#9a5aa8'];
  const bead = (cx, cy, i) => `<circle cx="${cx}" cy="${cy}" r="9" fill="${BEADS[i % BEADS.length]}" stroke="${ink}" stroke-opacity="0.35" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="2.6" fill="#fbf7ee"/>`;
  const shell = (cx, cy) => `<path d="M${cx - 11} ${cy + 6} Q${cx - 12} ${cy - 10} ${cx} ${cy - 11} Q${cx + 12} ${cy - 10} ${cx + 11} ${cy + 6} Q${cx} ${cy + 10} ${cx - 11} ${cy + 6} Z" fill="#c9c4bc" stroke="#7d766d" stroke-width="1.3"/>
    <path d="M${cx} ${cy + 8} L${cx} ${cy - 9} M${cx} ${cy + 8} L${cx - 7} ${cy - 7} M${cx} ${cy + 8} L${cx + 7} ${cy - 7}" stroke="#7d766d" stroke-width="1"/>`;
  function tenBox(kind) {
    const things = TEN_SPOTS.map(([x, y], i) => (kind === 'berries' ? berry(x, y) : kind === 'beads' ? bead(x, y, i) : shell(x, y))).join('');
    return `<rect x="6" y="6" width="108" height="108" rx="6" fill="#f7f1e4" stroke="#8a7a62" stroke-width="3"/>${things}`;
  }

  // --- The screen's supplies (27.1c): one thing of each kind, 100 by 100, and the container it waits in ---
  const thing = {
    pasta: () => `<path d="M24 64 Q20 30 50 24 Q80 20 82 40 L66 46 Q62 36 50 38 Q36 42 40 62 Z" fill="#e8c46a" stroke="#b58b34" stroke-width="3" stroke-linejoin="round"/>
      <path d="M30 52 L42 50 M34 40 L46 42 M48 30 L52 40 M62 28 L60 40" stroke="#c99a3e" stroke-width="2"/>`,
    crayon: (i = 0) => { const c = ['#c94c3c', '#3f7fbf', '#e0b443', '#4f9e6a', '#8c5aa8', '#e07a3c'][i % 6];
      return `<g transform="rotate(-35 50 50)"><rect x="16" y="40" width="58" height="20" rx="3" fill="${c}"/><path d="M74 40 L90 50 L74 60 Z" fill="${c}"/>
      <rect x="28" y="40" width="30" height="20" fill="#fffdf6" fill-opacity="0.55"/><rect x="16" y="40" width="6" height="20" fill="#3f3529" fill-opacity="0.25"/></g>`; },
    button: (i = 0) => { const c = ['#c9645a', '#5d8fb0', '#e0b443', '#6f9a5e', '#9a7350'][i % 5];
      return `<circle cx="50" cy="50" r="34" fill="${c}" stroke="#3f3529" stroke-opacity="0.35" stroke-width="3"/><circle cx="50" cy="50" r="24" fill="none" stroke="#fffdf6" stroke-opacity="0.35" stroke-width="3"/>
      ${[[42, 42], [58, 42], [42, 58], [58, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#3f3529" fill-opacity="0.55"/>`).join('')}`; },
  };
  const box = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`;
  // A glass jar of pasta, a basket of blocks, a box of crayons, a tin of buttons on a blanket, a jar of pennies.
  const containers = {
    pasta: () => box(200, 200, `<ellipse cx="100" cy="188" rx="76" ry="9" fill="#3b2a1c" fill-opacity="0.18"/>
      <path d="M40 40 Q34 60 34 90 L34 168 Q34 186 56 186 L144 186 Q166 186 166 168 L166 90 Q166 60 160 40 Z" fill="#e6eef0" fill-opacity="0.75" stroke="#9bb0b8" stroke-width="3"/>
      ${[[60, 160], [96, 168], [130, 160], [70, 132], [110, 138], [142, 130], [56, 104], [92, 108], [128, 100], [80, 80], [118, 76]].map(([x, y], i) => `<g transform="translate(${x - 22} ${y - 22}) scale(0.44) rotate(${i * 47} 50 50)">${thing.pasta()}</g>`).join('')}
      <rect x="36" y="22" width="128" height="22" rx="6" fill="#b98a55" stroke="#8a5e34" stroke-width="2.5"/>`),
    blocks: () => box(220, 180, `<ellipse cx="110" cy="170" rx="96" ry="8" fill="#3b2a1c" fill-opacity="0.18"/>
      ${[[52, 74], [92, 64], [132, 70], [172, 78], [72, 50], [114, 44], [152, 52]].map(([x, y]) => `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="5" fill="#d9a86a" stroke="#8a5e34" stroke-opacity="0.5" stroke-width="2"/>`).join('')}
      <path d="M18 80 L202 80 L184 166 Q182 172 174 172 L46 172 Q38 172 36 166 Z" fill="#c9a06a" stroke="#8a6a3e" stroke-width="3"/>
      ${[96, 116, 136, 156].map(y => `<path d="M${22 + (y - 80) * 0.2} ${y} L${198 - (y - 80) * 0.2} ${y}" stroke="#a07a48" stroke-width="3"/>`).join('')}
      ${[50, 80, 110, 140, 170].map(x => `<path d="M${x} 82 L${x + (x - 110) * -0.08} 170" stroke="#a07a48" stroke-width="2.5"/>`).join('')}`),
    crayon: () => box(220, 160, `<ellipse cx="110" cy="150" rx="90" ry="8" fill="#3b2a1c" fill-opacity="0.18"/>
      ${['#c94c3c', '#3f7fbf', '#e0b443', '#4f9e6a', '#8c5aa8', '#e07a3c', '#c94c3c', '#3f7fbf'].map((c, i) => `<rect x="${36 + i * 19}" y="${22 + (i % 3) * 6}" width="15" height="60" rx="2" fill="${c}"/><path d="M${36 + i * 19} ${22 + (i % 3) * 6} L${43.5 + i * 19} ${8 + (i % 3) * 6} L${51 + i * 19} ${22 + (i % 3) * 6} Z" fill="${c}"/>`).join('')}
      <rect x="26" y="56" width="168" height="90" rx="8" fill="#e0b443" stroke="#a8802a" stroke-width="3"/>
      <path d="M26 82 L194 82" stroke="#3f7fbf" stroke-width="10"/><rect x="80" y="96" width="60" height="30" rx="6" fill="#fffdf6" fill-opacity="0.8"/>`),
    button: () => box(240, 170, `<path d="M6 120 L234 120 L222 166 L18 166 Z" fill="#c9645a"/>
      ${[30, 70, 110, 150, 190].map(x => `<rect x="${x}" y="120" width="20" height="46" fill="#fffdf6" fill-opacity="0.35"/>`).join('')}
      <path d="M6 136 L234 136 M6 152 L234 152" stroke="#fffdf6" stroke-opacity="0.35" stroke-width="10"/>
      <ellipse cx="120" cy="118" rx="70" ry="14" fill="#3b2a1c" fill-opacity="0.2"/>
      <path d="M52 64 L52 110 Q52 122 120 122 Q188 122 188 110 L188 64 Z" fill="#9aa7ad" stroke="#6d7a80" stroke-width="3"/>
      <ellipse cx="120" cy="64" rx="68" ry="16" fill="#c4cfd4" stroke="#6d7a80" stroke-width="3"/>
      ${[[96, 58], [120, 66], [144, 58], [108, 50], [134, 50]].map(([x, y], i) => `<g transform="translate(${x - 11} ${y - 11}) scale(0.22)">${thing.button(i)}</g>`).join('')}`),
    penny: () => box(200, 200, `<ellipse cx="100" cy="188" rx="70" ry="9" fill="#3b2a1c" fill-opacity="0.18"/>
      <path d="M44 46 Q38 70 38 100 L38 170 Q38 186 58 186 L142 186 Q162 186 162 170 L162 100 Q162 70 156 46 Z" fill="#e6eef0" fill-opacity="0.75" stroke="#9bb0b8" stroke-width="3"/>
      ${[[64, 170], [96, 174], [128, 170], [78, 154], [112, 156], [142, 150], [60, 140], [94, 138], [126, 134], [80, 120], [114, 118]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="7" fill="#c07a48" stroke="#8a5530" stroke-width="2"/>`).join('')}
      <path d="M40 30 L160 30 L156 48 L44 48 Z" fill="#d9c49a" stroke="#a8946a" stroke-width="2.5"/>`),
  };

  // --- Pompoms (28.2c): soft balls of yarn, several colors ---
  const POMS = ['#e07a7a', '#f0b45a', '#7fb0d8', '#9ac47a', '#c79ad8', '#f2d06a'];
  const pompom = (i = 0) => { const c = POMS[i % POMS.length];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="40" fill="${c}"/>
      <circle cx="50" cy="52" r="40" fill="none" stroke="#3f3529" stroke-opacity="0.12" stroke-width="6" stroke-dasharray="3 4"/>
      <circle cx="38" cy="38" r="14" fill="#fff" fill-opacity="0.28"/></svg>`; };

  // --- The park path (28.1c): things along the way, a child, a guess flag, footprints ---
  const park = {
    bench: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="34" rx="58" ry="7" fill="#3b2a1c" fill-opacity="0.15"/>
      <rect x="-52" y="-6" width="104" height="10" rx="3" fill="#a5754a"/><rect x="-52" y="-26" width="104" height="9" rx="3" fill="#a5754a"/>
      <rect x="-44" y="4" width="7" height="30" fill="#6d5a48"/><rect x="37" y="4" width="7" height="30" fill="#6d5a48"/><rect x="-44" y="-26" width="6" height="22" fill="#6d5a48"/><rect x="38" y="-26" width="6" height="22" fill="#6d5a48"/></g>`,
    tree: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="8" rx="46" ry="9" fill="#3b2a1c" fill-opacity="0.15"/>
      <path d="M-8 8 L-6 -50 L6 -50 L8 8 Z" fill="#7a5638"/>
      <circle cx="0" cy="-86" r="46" fill="#6f9a5e"/><circle cx="-30" cy="-62" r="30" fill="#7fa86c"/><circle cx="30" cy="-64" r="32" fill="#638c52"/><circle cx="6" cy="-112" r="28" fill="#86b072"/></g>`,
    swings: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="70" ry="8" fill="#3b2a1c" fill-opacity="0.12"/>
      <path d="M-62 6 L-46 -96 L46 -96 L62 6" fill="none" stroke="#c9645a" stroke-width="7" stroke-linejoin="round"/>
      <path d="M-26 -96 L-26 -26 M-8 -96 L-8 -26 M10 -96 L10 -30 M28 -96 L28 -30" stroke="#6d5a48" stroke-width="2"/>
      <rect x="-31" y="-28" width="28" height="7" rx="2" fill="#5d8fb0"/><rect x="5" y="-32" width="28" height="7" rx="2" fill="#e0b443"/></g>`,
    pond: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="78" ry="30" fill="#8fbcd0" stroke="#6d9bb0" stroke-width="3"/>
      <ellipse cx="-18" cy="-6" rx="30" ry="8" fill="#fff" fill-opacity="0.25"/><path d="M52 -10 q6 -24 2 -40 M60 -8 q10 -20 10 -34" stroke="#6f9a5e" stroke-width="3" fill="none"/></g>`,
    gate: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-44" y="-70" width="10" height="76" fill="#8a6a4a"/><rect x="34" y="-70" width="10" height="76" fill="#8a6a4a"/>
      ${[-24, -12, 0, 12, 24].map(gx => `<rect x="${gx - 3}" y="-56" width="6" height="56" fill="#b48a5e"/>`).join('')}
      <rect x="-34" y="-50" width="68" height="6" fill="#b48a5e"/><rect x="-34" y="-16" width="68" height="6" fill="#b48a5e"/></g>`,
    child: () => `<g class="pp-child"><ellipse cx="0" cy="2" rx="14" ry="4" fill="#3b2a1c" fill-opacity="0.2"/>
      <path d="M-5 0 L-4 -16 M5 0 L4 -16" stroke="#5a4a3a" stroke-width="4" stroke-linecap="round"/>
      <path d="M-11 -16 Q-12 -38 0 -40 Q12 -38 11 -16 Z" fill="#e0b443"/><circle cx="0" cy="-49" r="10" fill="#e8c6a0"/>
      <path d="M-10 -52 Q0 -64 10 -52 Q6 -58 0 -58 Q-6 -58 -10 -52 Z" fill="#6d4a30"/></g>`,
    flag: tone => `<g class="pp-flag tone-${tone}"><path d="M0 0 L0 -46" stroke="#6d5a48" stroke-width="3" stroke-linecap="round"/>
      <path d="M1 -46 L28 -38 L1 -30 Z" fill="${tone ? '#5d8fb0' : '#c9645a'}"/><ellipse cx="0" cy="1" rx="6" ry="2" fill="#3b2a1c" fill-opacity="0.25"/></g>`,
  };

  // --- The craft (28.2c): a wooden dish heaped with pompoms ---
  const pomDish = () => `<svg viewBox="0 0 240 150" aria-hidden="true"><ellipse cx="120" cy="134" rx="104" ry="12" fill="#3b2a1c" fill-opacity="0.16"/>
    ${[[64, 70], [98, 60], [134, 58], [170, 68], [80, 44], [118, 38], [154, 46], [100, 22], [138, 26], [58, 52], [184, 52], [120, 70]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="20" fill="${POMS[i % POMS.length]}"/><circle cx="${x - 6}" cy="${y - 6}" r="6" fill="#fff" fill-opacity="0.25"/>`).join('')}
    <path d="M14 70 Q20 132 120 132 Q220 132 226 70 Z" fill="#b98a55" stroke="#8a5e34" stroke-width="3"/>
    <path d="M14 70 Q120 92 226 70" fill="none" stroke="#d4a86e" stroke-width="5"/><path d="M40 96 Q120 114 200 96" fill="none" stroke="#a07040" stroke-width="2" stroke-opacity="0.6"/></svg>`;

  return { at, bean, star, dot, sheetDouble, numberBox, sock, sockPair, SOCKS, mitten, mittenPair, MITTENS, zipBag, marbleBag, cookie, cookieBag, tallyGroup, tenBox, thing, containers, pompom, POMS, park, pomDish };
})();
