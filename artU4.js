/* K Math's drawings for Unit 4 (Weeks 11 to 14), in the same look as art.js and artU2.js: soft light from the
   upper left, warm wood and linen, plant-dye colors, no lettering. Each returns SVG markup in its own local
   units; most stand on (0, 0) (feet or base at the origin, growing up) or lie from (0, 0) to the right.

   Things to compare: books, stuffed animals, writing tools, straws, tape, a span of thumb and finger.
   Things to count: crayons in an open hand, story pictures, bananas, crayon boxes, toy bricks, oranges, fish
   crackers, marbles, block towers, ribbons, number tiles, drawn children for the age cards. */
const KMArtU4 = (() => {
  const n = v => +(+v).toFixed(1);
  const LINE = '#5f554a';
  const ROUND = "ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', system-ui, sans-serif";
  const shade = (hex, k) => {
    const c = parseInt(hex.slice(1), 16);
    const f = v => Math.max(0, Math.min(255, Math.round(v * k)));
    return '#' + [f(c >> 16), f((c >> 8) & 255), f(c & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  };
  const floorShadow = (w, y = 0) => `<ellipse cx="0" cy="${n(y)}" rx="${n(w)}" ry="${n(Math.max(3, w * 0.12))}" fill="#3b2a1c" fill-opacity="0.16"/>`;

  // --- Books: standing upright, spine toward her, base at (0, 0), t wide and h tall ---
  const BOOK_COLORS = ['#b8695a', '#5f86a8', '#7d9a62', '#c9a24a', '#8a6fa0', '#c98a5a'];
  function book(h, t, color = BOOK_COLORS[0]) {
    const dark = shade(color, 0.72), light = shade(color, 1.18);
    return `${floorShadow(t * 0.6)}
      <rect x="${n(-t / 2)}" y="${n(-h)}" width="${n(t)}" height="${n(h)}" rx="${n(t * 0.12)}" fill="${color}" stroke="${dark}" stroke-width="2"/>
      <rect x="${n(-t / 2 + t * 0.12)}" y="${n(-h + 4)}" width="${n(t * 0.14)}" height="${n(h - 8)}" fill="${light}" opacity="0.6"/>
      <path d="M${n(-t / 2)} ${n(-h + h * 0.12)} H${n(t / 2)} M${n(-t / 2)} ${n(-h + h * 0.17)} H${n(t / 2)} M${n(-t / 2)} ${n(-h * 0.12)} H${n(t / 2)} M${n(-t / 2)} ${n(-h * 0.17)} H${n(t / 2)}" stroke="${dark}" stroke-width="2.4" opacity="0.8"/>
      <rect x="${n(-t * 0.28)}" y="${n(-h * 0.62)}" width="${n(t * 0.56)}" height="${n(h * 0.2)}" rx="3" fill="#f4ead6" opacity="0.85"/>`;
  }

  // --- Stuffed animals, sitting or standing, feet at (0, 0), h tall ---
  // Each is drawn in a 200-tall box (x from -100 to 100) and scaled.
  const plushes = {
    bear: { name: 'bear', body: '#b98a5e', art: c => `
      <ellipse cx="0" cy="-58" rx="56" ry="58" fill="${c}"/>
      <ellipse cx="-34" cy="-8" rx="24" ry="14" fill="${shade(c, 0.85)}"/><ellipse cx="34" cy="-8" rx="24" ry="14" fill="${shade(c, 0.85)}"/>
      <ellipse cx="-50" cy="-74" rx="15" ry="28" fill="${shade(c, 0.9)}" transform="rotate(20 -50 -74)"/><ellipse cx="50" cy="-74" rx="15" ry="28" fill="${shade(c, 0.9)}" transform="rotate(-20 50 -74)"/>
      <ellipse cx="0" cy="-52" rx="30" ry="34" fill="#e6c9a2"/>
      <circle cx="-34" cy="-178" r="18" fill="${c}"/><circle cx="34" cy="-178" r="18" fill="${c}"/>
      <circle cx="-34" cy="-178" r="9" fill="#e6c9a2"/><circle cx="34" cy="-178" r="9" fill="#e6c9a2"/>
      <circle cx="0" cy="-146" r="46" fill="${c}"/>
      <ellipse cx="0" cy="-130" rx="20" ry="15" fill="#e6c9a2"/><ellipse cx="0" cy="-136" rx="7" ry="5" fill="#4a3528"/>
      <circle cx="-16" cy="-154" r="4.5" fill="#3f3529"/><circle cx="16" cy="-154" r="4.5" fill="#3f3529"/>` },
    bunny: { name: 'bunny', body: '#e9e1d4', art: c => `
      <ellipse cx="0" cy="-50" rx="46" ry="50" fill="${c}" stroke="#cfc3ae" stroke-width="2"/>
      <ellipse cx="-30" cy="-6" rx="20" ry="11" fill="${c}" stroke="#cfc3ae" stroke-width="2"/><ellipse cx="30" cy="-6" rx="20" ry="11" fill="${c}" stroke="#cfc3ae" stroke-width="2"/>
      <ellipse cx="-20" cy="-178" rx="13" ry="42" fill="${c}" stroke="#cfc3ae" stroke-width="2" transform="rotate(-8 -20 -178)"/>
      <ellipse cx="20" cy="-178" rx="13" ry="42" fill="${c}" stroke="#cfc3ae" stroke-width="2" transform="rotate(8 20 -178)"/>
      <ellipse cx="-20" cy="-176" rx="6" ry="30" fill="#efc3c3" transform="rotate(-8 -20 -176)"/><ellipse cx="20" cy="-176" rx="6" ry="30" fill="#efc3c3" transform="rotate(8 20 -176)"/>
      <circle cx="0" cy="-122" r="36" fill="${c}" stroke="#cfc3ae" stroke-width="2"/>
      <circle cx="-13" cy="-126" r="4" fill="#3f3529"/><circle cx="13" cy="-126" r="4" fill="#3f3529"/>
      <path d="M-5 -112 L5 -112 L0 -106 Z" fill="#d98c8c"/>` },
    owl: { name: 'owl', body: '#9a7b5a', art: c => `
      <path d="M-50 -6 Q-62 -60 -46 -96 L-40 -118 L-22 -100 Q0 -108 22 -100 L40 -118 L46 -96 Q62 -60 50 -6 Q0 8 -50 -6 Z" fill="${c}"/>
      <ellipse cx="0" cy="-36" rx="30" ry="30" fill="#e6d2b0"/>
      <path d="M-22 -40 Q-14 -34 -6 -40 M6 -40 Q14 -34 22 -40 M-14 -24 Q-6 -18 2 -24 M8 -24 Q14 -18 20 -24" stroke="#b99c74" stroke-width="2" fill="none"/>
      <circle cx="-20" cy="-78" r="15" fill="#f6efe2"/><circle cx="20" cy="-78" r="15" fill="#f6efe2"/>
      <circle cx="-20" cy="-78" r="6" fill="#3f3529"/><circle cx="20" cy="-78" r="6" fill="#3f3529"/>
      <path d="M-6 -66 L6 -66 L0 -56 Z" fill="#d9a04a"/>` },
    cat: { name: 'cat', body: '#9aa3a8', art: c => `
      <ellipse cx="0" cy="-48" rx="44" ry="48" fill="${c}"/>
      <path d="M40 -20 Q76 -30 70 -70" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <ellipse cx="-26" cy="-6" rx="18" ry="10" fill="${shade(c, 0.88)}"/><ellipse cx="26" cy="-6" rx="18" ry="10" fill="${shade(c, 0.88)}"/>
      <path d="M-34 -138 L-28 -168 L-8 -148 Z M34 -138 L28 -168 L8 -148 Z" fill="${c}"/>
      <circle cx="0" cy="-118" r="36" fill="${c}"/>
      <circle cx="-13" cy="-122" r="4" fill="#3f3529"/><circle cx="13" cy="-122" r="4" fill="#3f3529"/>
      <path d="M-4 -110 L4 -110 L0 -105 Z" fill="#d98c8c"/><path d="M-28 -108 H-12 M28 -108 H12" stroke="#6f777c" stroke-width="1.6"/>` },
    giraffe: { name: 'giraffe', body: '#e2b45a', art: c => `
      <path d="M-34 -4 L-30 -70 Q-30 -96 0 -98 Q30 -96 30 -70 L34 -4 Z" fill="${c}"/>
      <path d="M-10 -96 L-12 -172 L12 -172 L10 -96 Z" fill="${c}"/>
      ${[[-18, -70], [8, -58], [-6, -34], [18, -30], [-2, -126], [2, -152], [-20, -14]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="#b9813c" opacity="0.7"/>`).join('')}
      <ellipse cx="6" cy="-180" rx="28" ry="18" fill="${c}"/><ellipse cx="22" cy="-176" rx="12" ry="10" fill="#e9cf9a"/>
      <path d="M-6 -194 L-8 -206 M8 -196 L8 -208" stroke="#9a6a2c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-8" cy="-207" r="4" fill="#9a6a2c"/><circle cx="8" cy="-209" r="4" fill="#9a6a2c"/>
      <circle cx="0" cy="-184" r="3.6" fill="#3f3529"/>` },
    frog: { name: 'frog', body: '#7fa45a', art: c => `
      <ellipse cx="0" cy="-40" rx="54" ry="40" fill="${c}"/>
      <ellipse cx="-40" cy="-6" rx="24" ry="10" fill="${shade(c, 0.85)}"/><ellipse cx="40" cy="-6" rx="24" ry="10" fill="${shade(c, 0.85)}"/>
      <ellipse cx="0" cy="-30" rx="30" ry="22" fill="#cfe0a8"/>
      <circle cx="-24" cy="-82" r="16" fill="${c}"/><circle cx="24" cy="-82" r="16" fill="${c}"/>
      <circle cx="-24" cy="-84" r="8" fill="#f6efe2"/><circle cx="24" cy="-84" r="8" fill="#f6efe2"/>
      <circle cx="-24" cy="-84" r="4" fill="#3f3529"/><circle cx="24" cy="-84" r="4" fill="#3f3529"/>
      <path d="M-20 -58 Q0 -48 20 -58" stroke="#4f6e36" stroke-width="3" fill="none" stroke-linecap="round"/>` },
    kangaroo: { name: 'kangaroo', body: '#c48a5a', art: c => `
      <path d="M24 -14 Q78 -6 96 -36" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-62" rx="40" ry="62" fill="${c}"/>
      <ellipse cx="0" cy="-44" rx="22" ry="26" fill="#e9c9a2"/>
      <ellipse cx="-22" cy="-6" rx="30" ry="9" fill="${shade(c, 0.85)}"/><ellipse cx="22" cy="-6" rx="30" ry="9" fill="${shade(c, 0.85)}"/>
      <ellipse cx="-14" cy="-186" rx="8" ry="20" fill="${c}"/><ellipse cx="14" cy="-186" rx="8" ry="20" fill="${c}"/>
      <ellipse cx="4" cy="-148" rx="30" ry="28" fill="${c}"/><ellipse cx="22" cy="-140" rx="14" ry="10" fill="#e9c9a2"/>
      <circle cx="-4" cy="-154" r="4" fill="#3f3529"/><circle cx="16" cy="-154" r="4" fill="#3f3529"/>` },
  };
  // Heights in the 200-unit box (the drawings' own tops), so h scales them truly.
  const PLUSH_TOP = { bear: 196, bunny: 220, owl: 118, cat: 168, giraffe: 213, frog: 100, kangaroo: 206 };
  function plush(kind, h) {
    const p = plushes[kind];
    const s = h / PLUSH_TOP[kind];
    return `${floorShadow(60 * s)}<g transform="scale(${n(s)})">${p.art(p.body)}</g>`;
  }
  const plushWidth = (kind, h) => h / PLUSH_TOP[kind] * (kind === 'kangaroo' ? 200 : kind === 'frog' ? 130 : 120);
  // A plush's face alone, for small pictures (story rows, the hopping contest). About 100 across, centered.
  function plushFace(kind) {
    const top = PLUSH_TOP[kind];
    return `<g transform="translate(0 ${n(top * 0.62)}) scale(0.62)">${plushes[kind].art(plushes[kind].body)}</g>`;
  }

  // --- A drawn grown-up and girl, standing, feet at (0, 0), h tall (11.1c's Me and you) ---
  function person(who, h) {
    const f = KMArtU2.figure(who === 'girl' ? 'girl' : 'grown-up', 0, -h, h);
    return `${floorShadow(h * 0.12)}${f.html}`;
  }

  // --- Writing tools lying flat, from (0, 0) to the right, centered on y = 0, L long ---
  function tool(kind, L) {
    const r = { pen: 7, pencil: 7, colored: 6.5, crayon: 8.5, marker: 11 }[kind];
    if (kind === 'pen') {
      return `<rect x="0" y="${-r}" width="${n(L * 0.82)}" height="${2 * r}" rx="${r}" fill="#3e5f8a" stroke="#2a4466" stroke-width="1.5"/>
        <rect x="${n(L * 0.05)}" y="${-r - 3}" width="${n(L * 0.3)}" height="4" rx="2" fill="#9ea6ad"/>
        <path d="M${n(L * 0.82)} ${-r + 1} L${n(L * 0.97)} -2 L${n(L * 0.97)} 2 L${n(L * 0.82)} ${r - 1} Z" fill="#c7ccd0" stroke="#8e969c" stroke-width="1.2"/>
        <path d="M${n(L * 0.97)} -1.5 L${L} 0 L${n(L * 0.97)} 1.5 Z" fill="#3f3a36"/>
        <path d="M6 ${-r + 3} H${n(L * 0.78)}" stroke="#8aa6c8" stroke-width="2" stroke-opacity="0.7"/>`;
    }
    if (kind === 'pencil' || kind === 'colored') {
      const body = kind === 'pencil' ? '#e8b93c' : '#6f9a5a', end = kind === 'pencil' ? '#e59a9a' : '#6f9a5a', tip = kind === 'pencil' ? '#3f3a36' : '#4f7a3e';
      return `${kind === 'pencil' ? `<rect x="0" y="${-r}" width="16" height="${2 * r}" rx="4" fill="${end}"/><rect x="14" y="${-r - 0.5}" width="11" height="${2 * r + 1}" fill="#b9b2a2"/>` : ''}
        <path d="M${kind === 'pencil' ? 25 : 0} ${-r} L${n(L - 28)} ${-r} L${n(L - 28)} ${r} L${kind === 'pencil' ? 25 : 0} ${r} Z" fill="${body}" stroke="${shade(body, 0.75)}" stroke-width="1.2"/>
        <path d="M${kind === 'pencil' ? 27 : 2} ${-r + 3.5} L${n(L - 30)} ${-r + 3.5}" stroke="${shade(body, 1.2)}" stroke-width="2"/>
        <path d="M${n(L - 28)} ${-r} L${n(L - 5)} -1.4 L${n(L - 5)} 1.4 L${n(L - 28)} ${r} Z" fill="#e7c9a0"/>
        <path d="M${n(L - 9)} -2.2 L${L} 0 L${n(L - 9)} 2.2 Z" fill="${tip}"/>`;
    }
    if (kind === 'crayon') {
      return `<rect x="0" y="${-r}" width="${n(L - 18)}" height="${2 * r}" rx="3" fill="#d2473b" stroke="#922f25" stroke-width="1.5"/>
        <rect x="${n(L * 0.12)}" y="${-r}" width="${n(L * 0.62)}" height="${2 * r}" fill="#e98378" fill-opacity="0.55"/>
        <path d="M${n(L - 18)} ${-r + 1} L${L} -2 L${L} 2 L${n(L - 18)} ${r - 1} Z" fill="#d2473b" stroke="#922f25" stroke-width="1.2"/>`;
    }
    return `<rect x="0" y="${-r}" width="${n(L * 0.7)}" height="${2 * r}" rx="${r * 0.6}" fill="#f8f6f0" stroke="#aaa294" stroke-width="1.5"/>
      <rect x="0" y="${-r}" width="${n(L * 0.08)}" height="${2 * r}" rx="4" fill="#3d6fc0"/>
      <path d="M${n(L * 0.66)} ${-r - 1} L${n(L * 0.93)} ${-r + 2} Q${L} ${-r + 4} ${L} 0 Q${L} ${r - 4} ${n(L * 0.93)} ${r - 2} L${n(L * 0.66)} ${r + 1} Z" fill="#3d6fc0" stroke="#264a85" stroke-width="1.5"/>
      <rect x="${n(L * 0.2)}" y="${-r * 0.45}" width="${n(L * 0.3)}" height="${n(r * 0.9)}" rx="2" fill="#3d6fc0" opacity="0.6"/>`;
  }
  const TOOL_NAMES = { pen: 'pen', pencil: 'pencil', colored: 'colored pencil', crayon: 'crayon', marker: 'marker' };

  // --- A straw lying from (0, 0) to the right, centered on y = 0 ---
  function straw(L, color = '#e9a3a3', w = 12) {
    const stripe = shade(color, 0.86);
    const stripes = Array.from({ length: Math.floor(L / 22) }, (_, i) => `<path d="M${n(8 + i * 22)} ${n(w / 2)} L${n(18 + i * 22)} ${n(-w / 2)}" stroke="${stripe}" stroke-width="5"/>`).join('');
    return `<g><clipPath id="sc${Math.round(L * 7 + w)}"><rect x="0" y="${n(-w / 2)}" width="${n(L)}" height="${w}" rx="${w / 2}"/></clipPath>
      <rect x="0" y="${n(-w / 2)}" width="${n(L)}" height="${w}" rx="${w / 2}" fill="#fbf4ec"/>
      <g clip-path="url(#sc${Math.round(L * 7 + w)})">${stripes}</g>
      <rect x="0" y="${n(-w / 2)}" width="${n(L)}" height="${w}" rx="${w / 2}" fill="none" stroke="#00000030" stroke-width="1.2"/>
      <path d="M${w * 0.7} ${n(-w * 0.2)} H${n(L - w * 0.7)}" stroke="#fff" stroke-opacity="0.6" stroke-width="${n(w * 0.2)}" stroke-linecap="round"/></g>`;
  }
  // A strip of tape centered at (0, 0), across something lying along x.
  const tape = (w = 34, h = 22) => `<rect x="${n(-w / 2)}" y="${n(-h / 2)}" width="${w}" height="${h}" rx="2" fill="#f3ead2" fill-opacity="0.78" stroke="#d8c9a4" stroke-width="1.2"/>
    <path d="M${n(-w / 2)} ${n(-h / 2 + 3)} l3 -3 l3 3 l3 -3 l3 3" stroke="#d8c9a4" stroke-width="1" fill="none"/>`;

  // --- A thumb and forefinger joined at a hand, for measuring with a span (11.2c) ---
  // a and b are the thumb tip and finger tip; the hand sits off to one side of the line between them.
  function span(a, b) {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.max(1, Math.hypot(dx, dy));
    const px = -dy / len, py = dx / len;
    const off = 70 + len * 0.18;
    const w = { x: mx + px * off, y: my + py * off };
    const skin = '#e9c2a0', edge = '#b98a68';
    const digit = (t, width) => {
      const c = { x: (w.x + t.x) / 2 + px * 8, y: (w.y + t.y) / 2 + py * 8 };
      return `<path d="M${n(w.x)} ${n(w.y)} Q${n(c.x)} ${n(c.y)} ${n(t.x)} ${n(t.y)}" stroke="${edge}" stroke-width="${width + 3}" stroke-linecap="round" fill="none"/>
        <path d="M${n(w.x)} ${n(w.y)} Q${n(c.x)} ${n(c.y)} ${n(t.x)} ${n(t.y)}" stroke="${skin}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;
    };
    const palm = `<ellipse cx="${n(w.x + px * 30)}" cy="${n(w.y + py * 30)}" rx="46" ry="40" fill="${skin}" stroke="${edge}" stroke-width="2"/>`;
    const tip = t => `<circle class="span-tip" cx="${n(t.x)}" cy="${n(t.y)}" r="9" fill="#f3d6bd" stroke="${edge}" stroke-width="1.6"/>`;
    return { html: `${palm}${digit(a, 22)}${digit(b, 18)}${tip(a)}${tip(b)}`, wrist: w };
  }

  // --- Crayons (12.1b): one crayon lying from (0, 0) to the right, 120 long ---
  const CRAYONS = ['#d2473b', '#3d6fc0', '#f0c531', '#4f9a4a', '#8a5bb0', '#e8892f', '#e58fb0', '#8a5a36', '#3a8a8a', '#c9a24a'];
  function crayon(color, L = 120, r = 9) {
    const dark = shade(color, 0.7);
    return `<rect x="0" y="${-r}" width="${L - 20}" height="${2 * r}" rx="3" fill="${color}" stroke="${dark}" stroke-width="1.5"/>
      <rect x="${n(L * 0.14)}" y="${-r}" width="${n(L * 0.55)}" height="${2 * r}" fill="#ffffff" fill-opacity="0.22"/>
      <path d="M${n(L * 0.14)} ${-r} V${r} M${n(L * 0.69)} ${-r} V${r}" stroke="${dark}" stroke-width="1.2" opacity="0.7"/>
      <path d="M${L - 20} ${-r + 1} L${L} -2.5 L${L} 2.5 L${L - 20} ${r - 1} Z" fill="${color}" stroke="${dark}" stroke-width="1.2"/>`;
  }
  // An open hand, palm up, seen from above: fingers up, centered at (0, 0), about 240 by 300.
  function openPalm(side = 'left') {
    const flip = side === 'right' ? ' transform="scale(-1 1)"' : '';
    const skin = '#ecc7a8', edge = '#b98a68';
    const finger = (x, top, w, tilt) => `<g transform="rotate(${tilt} ${x} 10)"><rect x="${n(x - w / 2)}" y="${top}" width="${w}" height="${n(20 - top)}" rx="${n(w / 2)}" fill="${skin}" stroke="${edge}" stroke-width="1.8"/>
      <path d="M${n(x - w * 0.3)} ${n(top + 34)} Q${x} ${n(top + 38)} ${n(x + w * 0.3)} ${n(top + 34)}" stroke="${edge}" stroke-opacity="0.45" stroke-width="1.4" fill="none"/></g>`;
    return `<g${flip}>
      <path d="M-50 150 Q-46 120 -44 100 L52 100 Q50 124 52 150 Z" fill="${skin}" stroke="${edge}" stroke-width="1.8"/>
      ${finger(-52, -128, 30, -8)}${finger(-18, -150, 32, -2)}${finger(16, -146, 31, 3)}${finger(48, -112, 27, 10)}
      <path d="M-82 -8 Q-84 -42 -64 -46 L72 -44 Q92 -40 90 -6 Q88 60 62 104 Q30 126 -6 122 Q-56 118 -72 80 Q-84 46 -82 -8 Z" fill="${skin}" stroke="${edge}" stroke-width="1.8"/>
      <path d="M-82 20 Q-130 10 -138 -34 Q-142 -54 -126 -56 Q-110 -56 -104 -36 Q-98 -10 -74 0" fill="${skin}" stroke="${edge}" stroke-width="1.8"/>
      <path d="M-56 30 Q0 60 60 20 M-40 72 Q0 88 44 66" stroke="${edge}" stroke-opacity="0.35" stroke-width="2" fill="none"/></g>`;
  }

  // --- Story pictures (12.3c): about 100 across, centered on (0, 0) ---
  const story = {
    books: () => `<rect x="-40" y="10" width="80" height="18" rx="3" fill="#5f86a8"/><rect x="-36" y="-10" width="72" height="20" rx="3" fill="#b8695a"/>
      <rect x="-42" y="-30" width="84" height="20" rx="3" fill="#7d9a62"/><path d="M-36 -24 H30 M-30 -4 H28 M-34 16 H32" stroke="#f4ead6" stroke-width="3" opacity="0.8"/>`,
    dandelions: () => `${[-22, 0, 22].map((x, i) => `<path d="M${x} 44 Q${x + 4} 10 ${x} ${-8 - i * 4}" stroke="#6f9a4a" stroke-width="4" fill="none"/>
      <circle cx="${x}" cy="${-16 - i * 4}" r="16" fill="#f0c531"/><circle cx="${x}" cy="${-16 - i * 4}" r="8" fill="#e8a52f"/>`).join('')}`,
    basketballs: () => `<circle cx="0" cy="0" r="40" fill="#e0823c" stroke="#9a4f1e" stroke-width="3"/>
      <path d="M-40 0 H40 M0 -40 V40 M-28 -28 Q-10 0 -28 28 M28 -28 Q10 0 28 28" stroke="#6b3a18" stroke-width="3" fill="none"/>`,
    stickers: () => `<rect x="-40" y="-40" width="80" height="80" rx="10" fill="#fffdf6" stroke="#cdbfa6" stroke-width="2"/>
      <path d="M0 -28 L8 -9 L28 -8 L12 5 L18 25 L0 13 L-18 25 L-12 5 L-28 -8 L-8 -9 Z" fill="#e8b93c" stroke="#b98a28" stroke-width="2" stroke-linejoin="round"/>`,
    leaves: () => `<path d="M-34 34 Q-40 -30 30 -38 Q40 24 -34 34 Z" fill="#c9783a" stroke="#9a5424" stroke-width="2"/>
      <path d="M-30 30 Q0 0 26 -32" stroke="#9a5424" stroke-width="3" fill="none"/>`,
  };

  // --- Workbook things ---
  // A block of a tower: a box in a soft color with a lighter top and a darker side. (x, y) its front's bottom left.
  const BLOCK_COLORS = ['#8fb7b4', '#c9b45a', '#7fa45a', '#d99a6a', '#9a8fc0'];
  function towerBlock(x, y, w, h, color, depth = 10) {
    const top = shade(color, 1.18), side = shade(color, 0.78);
    return `<path d="M${n(x)} ${n(y - h)} L${n(x + depth)} ${n(y - h - depth * 0.6)} L${n(x + w + depth)} ${n(y - h - depth * 0.6)} L${n(x + w)} ${n(y - h)} Z" fill="${top}" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${n(x + w)} ${n(y - h)} L${n(x + w + depth)} ${n(y - h - depth * 0.6)} L${n(x + w + depth)} ${n(y - depth * 0.6)} L${n(x + w)} ${n(y)} Z" fill="${side}" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="${n(x)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="${color}" stroke="${LINE}" stroke-width="2"/>`;
  }
  // A tower from a list of [width, height] blocks, centered on x = 0, standing on y = 0.
  function tower(blocks, seed = 0) {
    let y = 0;
    return blocks.map(([w, h], i) => {
      const html = towerBlock(-w / 2 + ((i * 7 + seed) % 3 - 1) * 3, y, w, h, BLOCK_COLORS[(i + seed) % BLOCK_COLORS.length]);
      y -= h;
      return html;
    }).join('');
  }
  // A ribbon strip from (0, 0) to the right, h tall, its left end notched.
  const ribbon = (L, h = 34, color = '#d98c8c') => `<path d="M0 ${n(-h / 2)} L${n(L)} ${n(-h / 2)} L${n(L)} ${n(h / 2)} L0 ${n(h / 2)} L${n(h * 0.35)} 0 Z" fill="${color}" stroke="${shade(color, 0.7)}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M${n(h * 0.5)} ${n(-h * 0.25)} H${n(L - 6)}" stroke="#fff" stroke-opacity="0.4" stroke-width="3"/>`;
  // A bunch of k bananas, centered on (0, 0), about 160 wide.
  const banana = k => Array.from({ length: k }, (_, i) => `<path d="M-70 ${-20 + i * 16} Q0 ${40 + i * 16} 70 ${-26 + i * 14} Q72 ${-14 + i * 14} 64 ${-12 + i * 14} Q0 ${26 + i * 16} -62 ${-10 + i * 16} Z" fill="#f0cf4a" stroke="#a8851a" stroke-width="2.4" stroke-linejoin="round"/>`).join('')
    + `<path d="M-76 -26 L-64 -8" stroke="#6b5a2a" stroke-width="7" stroke-linecap="round"/>`;
  // An open crayon box with k crayons standing in it, about 120 wide, base at y = 0.
  const crayonBox = k => `${Array.from({ length: k }, (_, i) => `<g transform="translate(${-42 + i * (84 / Math.max(1, k - 1 || 1)) * (k > 1 ? 1 : 0) + (k === 1 ? 42 : 0)} -70) rotate(-90)">${crayon(CRAYONS[i % CRAYONS.length], 70, 8)}</g>`).join('')}
    <path d="M-58 -78 L58 -78 L52 0 L-52 0 Z" fill="#e8b93c" stroke="#a8851a" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-58 -78 Q0 -52 58 -78 L58 -66 Q0 -40 -58 -66 Z" fill="#3a8a5a" stroke="#2a6a42" stroke-width="2"/>`;
  // A toy brick with studs, (x, y) its bottom left, w by h.
  const brick = (x, y, w, h, color) => `<rect x="${n(x)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="${color}" stroke="${shade(color, 0.7)}" stroke-width="2"/>
    ${[0.25, 0.75].map(f => `<rect x="${n(x + w * f - w * 0.14)}" y="${n(y - h - h * 0.22)}" width="${n(w * 0.28)}" height="${n(h * 0.24)}" rx="2" fill="${color}" stroke="${shade(color, 0.7)}" stroke-width="2"/>`).join('')}
    <path d="M${n(x + 4)} ${n(y - h + 5)} H${n(x + w - 4)}" stroke="#fff" stroke-opacity="0.4" stroke-width="3"/>`;
  // A plate of k oranges, centered on (0, 0), about 170 wide.
  const orangePlate = k => `<ellipse cx="0" cy="24" rx="84" ry="24" fill="#f4efe6" stroke="#c9bda8" stroke-width="2.5"/>
    <ellipse cx="0" cy="22" rx="58" ry="14" fill="none" stroke="#e2d8c6" stroke-width="2"/>
    ${Array.from({ length: k }, (_, i) => {
      const x = (i - (k - 1) / 2) * 36, y = 4 - (i % 2) * 6;
      return `<circle cx="${n(x)}" cy="${n(y)}" r="20" fill="#e8892f" stroke="#b9661d" stroke-width="2"/><circle cx="${n(x - 6)}" cy="${n(y - 7)}" r="5" fill="#fff" fill-opacity="0.3"/><path d="M${n(x)} ${n(y - 20)} l3 -5" stroke="#4f7a3e" stroke-width="3"/>`;
    }).join('')}`;
  // A fish cracker, centered on (0, 0), about 50 wide.
  const fishCracker = () => `<path d="M-24 0 Q-8 -16 14 -6 L26 -14 L24 0 L26 14 L14 6 Q-8 16 -24 0 Z" fill="#e8892f" stroke="#b9661d" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="-12" cy="-3" r="2.5" fill="#7a3f1e"/><path d="M-4 -4 Q0 0 -4 4" stroke="#b9661d" stroke-width="1.5" fill="none"/>`;
  // A marble, centered on (0, 0), r 22: dark blue, light blue or an orange swirl.
  const MARBLES = [['#2f4f8a', '#6f8fc8'], ['#7fb0d8', '#c8e0f0'], ['#e8892f', '#f8d4a0']];
  const marble = tone => {
    const [a, b] = MARBLES[tone % 3];
    return `<circle cx="0" cy="0" r="22" fill="${a}" stroke="${shade(a, 0.7)}" stroke-width="1.6"/>
      <path d="M-14 8 Q0 -14 16 -4 Q4 2 -14 8 Z" fill="${b}" opacity="0.8"/><circle cx="-8" cy="-9" r="5" fill="#fff" fill-opacity="0.55"/>`;
  };
  // A square number tile, (x, y) its top left, s across, with its numeral in white.
  const TILE_COLORS = ['#5f86a8', '#7d9a62', '#b8695a', '#c9a24a', '#8a6fa0'];
  const tile = (x, y, s, value, color) => `<rect x="${n(x)}" y="${n(y)}" width="${n(s)}" height="${n(s)}" rx="${n(s * 0.14)}" fill="${color}" stroke="${shade(color, 0.72)}" stroke-width="2"/>
    <text x="${n(x + s / 2)}" y="${n(y + s * 0.72)}" font-size="${n(s * (String(value).length > 1 ? 0.56 : 0.64))}" font-weight="700" fill="#fffdf6" text-anchor="middle" font-family="${ROUND}">${value}</text>`;

  // --- Drawn children for the age cards (13.3b): a head and shoulders, centered at (0, 0), about 100 across ---
  const KIDS = [
    { skin: '#f0cdaa', hair: '#6b4a31', shirt: '#8f7bb0', style: 'bob' },
    { skin: '#c98e62', hair: '#2f2620', shirt: '#7f9a62', style: 'short' },
    { skin: '#e9c2a0', hair: '#c9873a', shirt: '#c9783a', style: 'pigtails' },
    { skin: '#8a5a3c', hair: '#211a16', shirt: '#5f86a8', style: 'puffs' },
    { skin: '#f3d6bd', hair: '#e0b860', shirt: '#b8695a', style: 'short' },
    { skin: '#b98060', hair: '#3a2a20', shirt: '#c9a24a', style: 'long' },
  ];
  function kid(i) {
    const k = KIDS[i % KIDS.length];
    const hair = {
      bob: `<path d="M-34 4 Q-40 -44 0 -46 Q40 -44 34 4 L26 6 Q28 -28 0 -30 Q-28 -28 -26 6 Z" fill="${k.hair}"/>`,
      short: `<path d="M-30 -10 Q-32 -44 0 -44 Q32 -44 30 -10 Q20 -30 0 -32 Q-20 -30 -30 -10 Z" fill="${k.hair}"/>`,
      pigtails: `<path d="M-30 -8 Q-32 -44 0 -44 Q32 -44 30 -8 Q18 -30 0 -32 Q-18 -30 -30 -8 Z" fill="${k.hair}"/><circle cx="-38" cy="-2" r="11" fill="${k.hair}"/><circle cx="38" cy="-2" r="11" fill="${k.hair}"/>`,
      puffs: `<circle cx="-24" cy="-38" r="15" fill="${k.hair}"/><circle cx="24" cy="-38" r="15" fill="${k.hair}"/><path d="M-30 -10 Q-30 -42 0 -42 Q30 -42 30 -10 Q16 -30 0 -30 Q-16 -30 -30 -10 Z" fill="${k.hair}"/>`,
      long: `<path d="M-34 30 Q-42 -46 0 -46 Q42 -46 34 30 L24 30 Q28 -26 0 -30 Q-28 -26 -24 30 Z" fill="${k.hair}"/>`,
    }[k.style];
    return `<path d="M-44 56 Q-42 30 -20 26 L20 26 Q42 30 44 56 Z" fill="${k.shirt}"/>
      <rect x="-8" y="14" width="16" height="16" fill="${k.skin}"/>
      ${k.style === 'long' ? hair : ''}<circle cx="0" cy="-6" r="28" fill="${k.skin}"/>${k.style === 'long' ? '' : hair}
      ${k.style === 'long' ? `<path d="M-28 -12 Q-26 -40 0 -40 Q26 -40 28 -12 Q14 -30 0 -32 Q-14 -30 -28 -12 Z" fill="${k.hair}"/>` : ''}
      <circle cx="-10" cy="-6" r="3" fill="#3f3529"/><circle cx="10" cy="-6" r="3" fill="#3f3529"/>
      <path d="M-8 8 Q0 14 8 8" stroke="#a8684f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  }
  const star = (r = 16) => `<path d="${Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${n(Math.cos(a) * rr)} ${n(Math.sin(a) * rr)}`;
  }).join(' ')} Z" fill="#e8b93c" stroke="#b98a28" stroke-width="1.6" stroke-linejoin="round"/>`;

  // A woven basket, front view, centered on x = 0, its rim at y = 0, about 200 wide and 90 deep.
  const basket = (w = 200) => {
    const s = w / 200;
    return `<g transform="scale(${n(s)})"><ellipse cx="0" cy="84" rx="92" ry="9" fill="#3b2a1c" fill-opacity="0.18"/>
      <path d="M-96 0 L96 0 L78 80 L-78 80 Z" fill="#c99a62" stroke="#7a5534" stroke-width="3" stroke-linejoin="round"/>
      ${[16, 32, 48, 64].map(y => `<path d="M${n(-96 + y * 0.22)} ${y} L${n(96 - y * 0.22)} ${y}" stroke="#a87a48" stroke-width="3"/>`).join('')}
      ${[-60, -30, 0, 30, 60].map(x => `<path d="M${x} 2 L${n(x * 0.82)} 78" stroke="#a87a48" stroke-width="2.4"/>`).join('')}
      <ellipse cx="0" cy="0" rx="96" ry="10" fill="#8a5a3a" fill-opacity="0.45"/></g>`;
  };
  // A small dish, centered on (0, 0), about 160 wide.
  const dish = () => `<ellipse cx="0" cy="8" rx="80" ry="26" fill="#e9e1d4" stroke="#b9ab92" stroke-width="2.5"/>
    <ellipse cx="0" cy="4" rx="58" ry="16" fill="#f6f1e7" stroke="#d6cab4" stroke-width="2"/>`;

  // Shape icons for 14.4a's drawing spaces, centered on (0, 0), about 60 across.
  const shapeIcon = kind => ({
    circle: '<circle cx="0" cy="0" r="26" fill="none" stroke="#5f554a" stroke-width="4"/>',
    triangle: '<path d="M0 -26 L28 22 L-28 22 Z" fill="none" stroke="#5f554a" stroke-width="4" stroke-linejoin="round"/>',
    square: '<rect x="-24" y="-24" width="48" height="48" fill="none" stroke="#5f554a" stroke-width="4"/>',
    rectangle: '<rect x="-32" y="-18" width="64" height="36" fill="none" stroke="#5f554a" stroke-width="4"/>',
  })[kind];

  // --- Things lying flat (11.3b), from (0, 0) to (L, 0), centered on y = 0 ---
  const lying = {
    spoon: L => `<path d="M0 -4 L${n(L * 0.66)} -3 L${n(L * 0.66)} 3 L0 4 Q-3 0 0 -4 Z" fill="url(#ku-steel)" stroke="#7b848c" stroke-width="1.5"/>
      <ellipse cx="${n(L * 0.83)}" cy="0" rx="${n(L * 0.17)}" ry="${n(Math.max(9, L * 0.08))}" fill="url(#ku-steel-r)" stroke="#7b848c" stroke-width="1.5"/>`,
    fork: L => KMMeasure.art.fork.html(L),
    comb: L => KMMeasure.art.comb.html(L),
    pencil: L => tool('pencil', L),
    marker: L => tool('marker', L),
    crayon: L => crayon('#4f9a4a', L),
    carrot: L => `<path d="M0 -14 Q${n(L * 0.2)} -16 ${L} 0 Q${n(L * 0.2)} 16 0 14 Q-4 0 0 -14 Z" fill="#e8892f" stroke="#b9661d" stroke-width="2"/>
      ${[0.25, 0.45, 0.65].map(f => `<path d="M${n(L * f)} ${n(-12 * (1 - f))} l6 6" stroke="#b9661d" stroke-width="1.6"/>`).join('')}
      <path d="M0 -6 L-26 -20 M0 0 L-30 0 M0 6 L-26 20" stroke="#4f9a4a" stroke-width="5" stroke-linecap="round"/>`,
    banana: L => `<path d="M0 -4 Q${n(L / 2)} 30 ${L} -6 Q${n(L - 4)} 6 ${n(L - 10)} 4 Q${n(L / 2)} 22 6 4 Z" fill="#f0cf4a" stroke="#a8851a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-6 -6 L4 -2" stroke="#6b5a2a" stroke-width="6" stroke-linecap="round"/>`,
    book: L => `<rect x="0" y="-26" width="${L}" height="52" rx="4" fill="#5f86a8" stroke="#3d5f80" stroke-width="2"/>
      <rect x="6" y="-20" width="${n(L - 12)}" height="40" rx="2" fill="#fbf5e6"/><rect x="0" y="-26" width="16" height="52" rx="3" fill="#3d5f80"/>
      <path d="M${n(L * 0.35)} -6 H${n(L * 0.8)} M${n(L * 0.35)} 6 H${n(L * 0.7)}" stroke="#c9bda8" stroke-width="3"/>`,
    box: L => `<rect x="0" y="-34" width="${L}" height="68" rx="4" fill="#e8b93c" stroke="#a8851a" stroke-width="2"/>
      <circle cx="${n(L * 0.3)}" cy="0" r="18" fill="#d2473b" opacity="0.8"/><path d="M${n(L * 0.5)} -12 H${n(L * 0.88)} M${n(L * 0.5)} 4 H${n(L * 0.8)}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    car: L => `<path d="M0 10 L0 -6 Q4 -12 ${n(L * 0.22)} -12 L${n(L * 0.34)} -28 L${n(L * 0.7)} -28 L${n(L * 0.84)} -12 Q${L} -10 ${L} 0 L${L} 10 Z" fill="#d2473b" stroke="#922f25" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${n(L * 0.38)} -24 L${n(L * 0.5)} -24 L${n(L * 0.5)} -13 L${n(L * 0.3)} -13 Z M${n(L * 0.55)} -24 L${n(L * 0.68)} -24 L${n(L * 0.78)} -13 L${n(L * 0.55)} -13 Z" fill="#cfe5ea"/>
      <circle cx="${n(L * 0.22)}" cy="12" r="${n(Math.max(8, L * 0.09))}" fill="#3f3529"/><circle cx="${n(L * 0.78)}" cy="12" r="${n(Math.max(8, L * 0.09))}" fill="#3f3529"/>`,
    shoe: L => `<path d="M0 14 L0 -14 Q0 -24 12 -24 L${n(L * 0.36)} -24 Q${n(L * 0.5)} -6 ${n(L * 0.8)} -4 Q${L} 0 ${L} 14 Z" fill="#7d9a62" stroke="#4f6e36" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 10 H${L}" stroke="#f4ead6" stroke-width="6"/><path d="M${n(L * 0.4)} -18 l14 8 M${n(L * 0.48)} -14 l14 8" stroke="#f4ead6" stroke-width="3"/>`,
    sock: L => `<path d="M0 -14 L${n(L * 0.62)} -14 L${n(L * 0.62)} 0 Q${n(L * 0.66)} 4 ${n(L * 0.86)} 4 Q${L} 6 ${L} 16 Q${L} 26 ${n(L * 0.84)} 26 L${n(L * 0.5)} 26 Q${n(L * 0.38)} 26 ${n(L * 0.36)} 14 L0 14 Z" fill="#e58fb0" stroke="#b9607f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8 -14 V14 M16 -14 V14" stroke="#fff" stroke-opacity="0.6" stroke-width="3"/>`,
    brush: L => `<rect x="0" y="-8" width="${n(L * 0.55)}" height="16" rx="8" fill="#8a5bb0" stroke="#5f3d80" stroke-width="2"/>
      <rect x="${n(L * 0.52)}" y="-22" width="${n(L * 0.48)}" height="44" rx="14" fill="#8a5bb0" stroke="#5f3d80" stroke-width="2"/>
      ${Array.from({ length: 6 }, (_, i) => `<path d="M${n(L * 0.58 + i * L * 0.07)} -16 V16" stroke="#e9e1d4" stroke-width="3" stroke-dasharray="2 3"/>`).join('')}`,
    stick: L => `<path d="M0 -5 Q${n(L * 0.5)} -9 ${L} -3 L${L} 4 Q${n(L * 0.5)} 9 0 5 Z" fill="#8a5a36" stroke="#5c3b22" stroke-width="2"/>
      <path d="M${n(L * 0.4)} -6 l20 -18 M${n(L * 0.7)} -5 l14 -12" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>`,
    leaf: L => `<path d="M0 0 Q${n(L * 0.45)} -${n(L * 0.28)} ${L} 0 Q${n(L * 0.45)} ${n(L * 0.28)} 0 0 Z" fill="#7d9a3a" stroke="#4f6e26" stroke-width="2"/>
      <path d="M0 0 H${n(L * 0.92)}" stroke="#4f6e26" stroke-width="2"/>`,
    shovel: L => `<rect x="0" y="-6" width="${n(L * 0.6)}" height="12" rx="6" fill="#3d6fc0" stroke="#264a85" stroke-width="2"/>
      <path d="M${n(L * 0.58)} -26 Q${L} -26 ${L} 0 Q${L} 26 ${n(L * 0.58)} 26 Z" fill="#f0c531" stroke="#a8851a" stroke-width="2"/>`,
    feather: L => `<path d="M0 0 Q${n(L * 0.5)} -26 ${L} -4 Q${n(L * 0.5)} 22 0 0 Z" fill="#e9e1d4" stroke="#b9ab92" stroke-width="2"/>
      <path d="M-10 2 Q${n(L * 0.5)} -2 ${L} -4" stroke="#8a7f6c" stroke-width="2" fill="none"/>`,
  };
  // A pair of scissors pointing down, the tips of its blades at (0, 0), the handles above.
  const scissorsFlat = () => `<g transform="rotate(180) translate(-101 -14)">${KMArtU2.scissors()}</g>`;

  return {
    lying, scissorsFlat, shade, book, BOOK_COLORS, plush, plushWidth, plushFace, PLUSH_TOP, plushes, person, tool, TOOL_NAMES, straw, tape, span,
    crayon, CRAYONS, openPalm, story, towerBlock, tower, ribbon, banana, crayonBox, brick, orangePlate, fishCracker,
    marble, tile, TILE_COLORS, kid, star, basket, dish, shapeIcon, ROUND, LINE,
  };
})();
