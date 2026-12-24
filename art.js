/* K Math's own drawings, in code, in TK Math's look: soft light from the upper left, warm wood and
   linen colors, a little grain. None of them traces the book's pictures.

   Each drawing is SVG markup in its own local box, placed on a sheet or scene with KMArt.place().
   Drawings that hold a target (the 1 on a sign, a ball in a box) also return where it sits. */
const KMArt = (() => {
  const ROUND = "ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', system-ui, sans-serif";
  const n = v => +v.toFixed(1);
  const text = (x, y, size, value, { fill = '#3f3529', weight = 700, anchor = 'middle', family = ROUND, extra = '' } = {}) =>
    `<text x="${n(x)}" y="${n(y)}" font-size="${n(size)}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" font-family="${family}" ${extra}>${value}</text>`;
  // Where a numeral of a font size sits, for a target box around it: x is its center, y its baseline.
  const digitBox = (x, y, size, chars = 1) => ({ x: x - size * 0.3 * chars, y: y - size * 0.74, w: size * 0.6 * chars, h: size * 0.8 });

  // Place local drawing html (in a box w by h) into a box on a sheet. Returns html and a mapper for points.
  function place(html, local, box) {
    const scale = Math.min(box.w / local.w, box.h / local.h);
    const dx = box.x + (box.w - local.w * scale) / 2;
    const dy = box.y + (box.h - local.h * scale) / 2;
    const map = b => ({ x: dx + b.x * scale, y: dy + b.y * scale, w: b.w * scale, h: b.h * scale });
    return { html: `<g transform="translate(${n(dx)} ${n(dy)}) scale(${n(scale * 1000) / 1000})">${html}</g>`, map, scale };
  }

  const defs = `<defs>
    <linearGradient id="ka-paper" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f1e9da"/></linearGradient>
    <linearGradient id="ka-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8a5e"/><stop offset="1" stop-color="#3a6e49"/></linearGradient>
    <linearGradient id="ka-door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f5a3a"/><stop offset="0.5" stop-color="#a8704b"/><stop offset="1" stop-color="#8a5637"/></linearGradient>
    <linearGradient id="ka-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d690"/><stop offset="1" stop-color="#b8913f"/></linearGradient>
    <linearGradient id="ka-kraft" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#e9cf9f"/><stop offset="1" stop-color="#d1b07a"/></linearGradient>
    <linearGradient id="ka-clock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5a4a"/><stop offset="1" stop-color="#4a3d31"/></linearGradient>
    <linearGradient id="ka-post" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c8f8a"/><stop offset="0.5" stop-color="#c4c6c0"/><stop offset="1" stop-color="#7d807a"/></linearGradient>
    <linearGradient id="ka-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b680"/><stop offset="1" stop-color="#c08d58"/></linearGradient>
    <radialGradient id="ka-shadow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#3b2a1c" stop-opacity="0.32"/><stop offset="1" stop-color="#3b2a1c" stop-opacity="0"/></radialGradient>
  </defs>`;

  const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ka-shadow)"/>`;

  // --- Workbook page 1: the number 1 out in the world ---

  // A green road sign on a post, with a route number.
  function roadSign() {
    const html = `${shadow(100, 192, 40, 6)}
      <rect x="94" y="96" width="12" height="96" rx="3" fill="url(#ka-post)"/>
      <rect x="40" y="14" width="120" height="96" rx="14" fill="#f4f1e8"/>
      <rect x="46" y="20" width="108" height="84" rx="10" fill="url(#ka-green)"/>
      <rect x="52" y="26" width="96" height="72" rx="7" fill="none" stroke="#f4f1e8" stroke-width="3"/>
      ${text(100, 88, 64, '1', { fill: '#f4f1e8', extra: 'class="the-one"' })}`;
    return { html, w: 200, h: 200 };
  }

  // A front door with its house number above the knocker.
  function frontDoor() {
    const html = `${shadow(100, 194, 70, 6)}
      <rect x="34" y="8" width="132" height="186" rx="6" fill="#e9dfcc"/>
      <rect x="44" y="18" width="112" height="176" rx="4" fill="url(#ka-door)"/>
      <rect x="56" y="78" width="40" height="46" rx="3" fill="#000" fill-opacity="0.09"/>
      <rect x="104" y="78" width="40" height="46" rx="3" fill="#000" fill-opacity="0.09"/>
      <rect x="56" y="134" width="40" height="46" rx="3" fill="#000" fill-opacity="0.09"/>
      <rect x="104" y="134" width="40" height="46" rx="3" fill="#000" fill-opacity="0.09"/>
      <circle cx="138" cy="128" r="6" fill="url(#ka-brass)"/>
      <rect x="64" y="28" width="72" height="42" rx="6" fill="#f6efdf" stroke="#b8913f" stroke-width="2"/>
      ${text(88, 63, 38, '1', { extra: 'class="the-one"' })}${text(112, 63, 38, '7')}`;
    // The house number is 17.
    return { html, w: 200, h: 200 };
  }

  // A kraft-paper price tag on a string.
  function priceTag() {
    const html = `${shadow(104, 168, 62, 7)}
      <path d="M100 26 Q86 6 70 18" fill="none" stroke="#8a7457" stroke-width="2.4"/>
      <path d="M48 50 L100 26 L168 26 Q178 26 178 36 L178 150 Q178 160 168 160 L58 160 Q48 160 48 150 Z" fill="url(#ka-kraft)" stroke="#a88a5a" stroke-width="1.6"/>
      <circle cx="92" cy="40" r="6" fill="#f6efdf" stroke="#a88a5a" stroke-width="1.6"/>
      ${text(108, 128, 60, '$', { anchor: 'end' })}${text(112, 128, 66, '1', { anchor: 'start', extra: 'class="the-one"' })}`;
    return { html, w: 200, h: 180 };
  }

  // A small digital clock on a shelf.
  function digitalClock() {
    const html = `${shadow(100, 158, 80, 7)}
      <rect x="18" y="40" width="164" height="112" rx="18" fill="url(#ka-clock)"/>
      <rect x="32" y="56" width="136" height="70" rx="8" fill="#2c2620"/>
      ${text(62, 110, 50, '1', { fill: '#f2b766', anchor: 'end', family: "ui-monospace, 'SF Mono', Menlo, monospace", weight: 600, extra: 'class="the-one"' })}${text(64, 110, 50, ':00', { fill: '#f2b766', anchor: 'start', family: "ui-monospace, 'SF Mono', Menlo, monospace", weight: 600 })}
      <rect x="40" y="152" width="22" height="8" rx="3" fill="#4a3d31"/><rect x="138" y="152" width="22" height="8" rx="3" fill="#4a3d31"/>`;
    return { html, w: 200, h: 170 };
  }

  // A folded newspaper with its date at the top.
  function newspaper() {
    const lines = Array.from({ length: 6 }, (_, i) => `<rect x="${i % 2 ? 106 : 30}" y="${96 + Math.floor(i / 2) * 18}" width="64" height="6" rx="3" fill="#b9b2a4"/>`).join('');
    const html = `${shadow(100, 186, 82, 7)}
      <path d="M22 26 L178 20 L182 178 L18 182 Z" fill="#f7f4ec" stroke="#cfc7b6" stroke-width="1.6"/>
      <rect x="30" y="36" width="140" height="22" rx="3" fill="#3f3a33" fill-opacity="0.85"/>
      <rect x="30" y="64" width="140" height="2" fill="#3f3a33" fill-opacity="0.5"/>
      ${text(108, 88, 22, 'MAY', { fill: '#3f3a33', weight: 700, anchor: 'end', family: 'Georgia, serif', extra: 'letter-spacing="1"' })}${text(116, 88, 22, '1', { fill: '#3f3a33', weight: 700, anchor: 'start', family: 'Georgia, serif', extra: 'class="the-one"' })}
      ${lines}
      <rect x="30" y="152" width="140" height="18" rx="3" fill="#d9d2c4"/>`;
    return { html, w: 200, h: 200 };
  }

  // --- Week 1 objects ---

  // One child's sneaker seen from the side, toe to the right (flip for the other foot).
  function shoe(flip = false, color = '#c0503d') {
    const html = `<g ${flip ? 'transform="translate(160 0) scale(-1 1)"' : ''}>
      ${shadow(80, 104, 66, 6)}
      <path d="M14 92 L14 58 Q14 40 32 38 L58 36 Q66 36 70 44 L82 60 Q90 66 108 68 L132 72 Q152 76 152 92 Z" fill="${color}"/>
      <path d="M14 92 L152 92 Q152 102 140 102 L22 102 Q14 102 14 92 Z" fill="#f4efe4" stroke="#d8cfbe" stroke-width="1.5"/>
      <path d="M58 36 Q66 36 70 44 L82 60 Q90 66 108 68 L104 76 Q84 74 74 64 L62 48 Z" fill="#fff" fill-opacity="0.18"/>
      <path d="M68 50 L92 46 M74 58 L98 54 M80 66 L104 62" stroke="#f4efe4" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 58 Q14 40 32 38 L40 38 Q26 46 26 62 L26 92 L14 92 Z" fill="#000" fill-opacity="0.12"/>
      <path d="M118 92 Q140 90 150 86" stroke="#000" stroke-opacity="0.12" stroke-width="3" fill="none"/>
    </g>`;
    return { html, w: 160, h: 112 };
  }

  // A wooden pull-along dog, side-on, with all four legs showing: a near pair and a far pair.
  // Its legs are .leg elements with data-pair front or back, so a tap can light a pair.
  function dog() {
    const leg = (x, far, pair) => `<g class="leg" data-pair="${pair}"><rect x="${x}" y="98" width="15" height="48" rx="6" fill="${far ? '#b07c4f' : '#d9a970'}" stroke="#7a5233" stroke-opacity="0.45" stroke-width="1.5"/>
      <circle cx="${x + 7.5}" cy="150" r="9" fill="${far ? '#7d5638' : '#9a6a45'}"/><circle cx="${x + 7.5}" cy="150" r="3" fill="#e9cf9f"/></g>`;
    const html = `${shadow(120, 162, 92, 7)}
      ${leg(66, true, 'back')}${leg(168, true, 'front')}
      <path d="M40 74 Q22 66 16 52" stroke="#9a6a45" stroke-width="9" stroke-linecap="round" fill="none"/>
      <rect x="44" y="64" width="150" height="46" rx="22" fill="url(#ka-wood)" stroke="#7a5233" stroke-opacity="0.45" stroke-width="1.5"/>
      <path d="M58 72 Q120 66 186 72" stroke="#fff" stroke-opacity="0.25" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="168" y="22" width="58" height="52" rx="20" fill="url(#ka-wood)" stroke="#7a5233" stroke-opacity="0.45" stroke-width="1.5"/>
      <path d="M214 46 Q236 46 236 58 Q236 68 220 68 L208 68 Z" fill="#d9a970" stroke="#7a5233" stroke-opacity="0.45" stroke-width="1.5"/>
      <circle cx="234" cy="56" r="5" fill="#3f3529"/>
      <circle cx="204" cy="40" r="4.5" fill="#3f3529"/><circle cx="205.5" cy="38.5" r="1.4" fill="#fff"/>
      <path d="M176 24 Q160 30 162 58 Q174 54 182 34 Z" fill="#8a5a3a" stroke="#6b4a31" stroke-opacity="0.5" stroke-width="1.5"/>
      <rect x="166" y="72" width="34" height="7" rx="3.5" fill="#c0503d"/>
      ${leg(84, false, 'back')}${leg(186, false, 'front')}
      <path d="M232 150 Q252 150 262 132" stroke="#c9b48f" stroke-width="2.5" fill="none"/>`;
    return { html, w: 270, h: 172 };
  }

  // An apple, red or green, with a leaf on some.
  function apple(x, y, r, tone = 0, leaf = false) {
    const fills = [['#d4553f', '#a8342a'], ['#93b957', '#6e9440'], ['#c7c24f', '#9b9a36']][tone % 3];
    const id = `ka-apple-${tone % 3}`;
    return `<defs><radialGradient id="${id}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.45"/><stop offset="0.25" stop-color="${fills[0]}"/><stop offset="1" stop-color="${fills[1]}"/></radialGradient></defs>
      <g transform="translate(${n(x)} ${n(y)}) scale(${n(r / 50 * 1000) / 1000})">
        <path d="M0 -34 C-14 -46 -50 -46 -50 -6 C-50 30 -24 50 -10 46 C-4 44 4 44 10 46 C24 50 50 30 50 -6 C50 -46 14 -46 0 -34 Z" fill="url(#${id})" stroke="#5a3a26" stroke-opacity="0.35" stroke-width="2"/>
        <path d="M0 -32 Q2 -46 8 -54" stroke="#6b4a31" stroke-width="5" stroke-linecap="round" fill="none"/>
        ${leaf ? '<path d="M6 -46 Q24 -62 40 -50 Q24 -38 6 -46 Z" fill="#5f8f45"/>' : ''}
      </g>`;
  }

  // A tall knit sock. tone picks its color.
  function sock(tone = '#8c6a4a', stripe = '#f2ead8') {
    return `<path d="M30 4 L66 4 L66 74 Q66 84 74 90 L96 104 Q112 116 102 130 Q92 142 74 132 L34 108 Q26 102 28 90 Z" fill="${tone}" stroke="#3f3529" stroke-opacity="0.35" stroke-width="2"/>
      <rect x="30" y="4" width="36" height="14" rx="3" fill="${stripe}" fill-opacity="0.9"/>
      <path d="M78 96 Q96 104 102 118 Q108 130 96 134 Q84 136 74 128 Z" fill="#000" fill-opacity="0.13"/>`;
  }

  function clothes() {
    const pair = (one, two) => `<g>${one}</g><g transform="translate(34 12)">${two}</g>`;
    return {
      socks: { html: pair(sock('#9a7350'), sock('#9a7350')), w: 150, h: 150 },
      oddSock: { html: `<g transform="translate(20 0)">${sock('#a99ac2', '#9cc46a')}</g>`, w: 150, h: 150 },
      scarf: { html: `<path d="M40 10 Q60 30 90 26 L100 46 Q70 56 52 40 L62 120 L40 124 Z" fill="#c0503d" stroke="#3f3529" stroke-opacity="0.35" stroke-width="2"/>
        <path d="M44 60 L60 58 M46 80 L61 78 M48 100 L62 98" stroke="#e3b23c" stroke-width="5"/>
        <path d="M40 124 L36 140 M46 123 L44 140 M52 122 L52 140 M58 121 L60 138" stroke="#c0503d" stroke-width="3" stroke-linecap="round"/>`, w: 140, h: 150 },
      glove: { html: `<path d="M44 140 L44 104 Q28 92 30 74 L34 48 Q36 40 42 42 Q48 44 46 54 L46 70 L48 24 Q48 16 55 16 Q62 16 62 24 L62 66 L66 12 Q66 4 73 4 Q80 4 80 12 L78 66 L84 22 Q85 14 92 15 Q99 16 98 24 L94 70 L100 42 Q102 34 108 36 Q114 38 112 46 L104 96 Q100 108 92 112 L92 140 Z" fill="#6d6b3d" stroke="#3f3529" stroke-opacity="0.4" stroke-width="2"/>
        <path d="M44 128 L92 128 M44 134 L92 134" stroke="#55532e" stroke-width="2"/>`, w: 150, h: 150 },
      shoes: { html: `<g transform="translate(6 30) scale(0.78)">${shoe(false, '#c0503d').html}</g><g transform="translate(22 56) scale(0.78)">${shoe(false, '#b2473a').html}</g>`, w: 150, h: 150 },
      hat: { html: `<path d="M24 112 Q22 52 75 44 Q128 52 126 112 Z" fill="#a8693f" stroke="#3f3529" stroke-opacity="0.35" stroke-width="2"/>
        <path d="M44 106 Q46 70 60 54 M75 104 L75 48 M106 106 Q104 70 90 54" stroke="#8a5233" stroke-width="2" fill="none"/>
        <rect x="18" y="104" width="114" height="26" rx="10" fill="#f2ead8" stroke="#3f3529" stroke-opacity="0.3" stroke-width="2"/>
        <circle cx="75" cy="38" r="14" fill="#c99a62"/>`, w: 150, h: 150 },
      mittens: { html: [0, 1].map(i => `<g transform="translate(${i * 52} ${i * 10})"><path d="M30 136 L30 100 Q14 86 18 66 Q22 52 32 58 L34 66 L34 36 Q36 16 56 16 Q76 16 76 38 L76 100 L76 136 Z" fill="#5f9a5a" stroke="#3f3529" stroke-opacity="0.35" stroke-width="2"/>
        <path d="M30 120 L76 120 M30 128 L76 128" stroke="#4a7d46" stroke-width="3"/></g>`).join(''), w: 150, h: 150 },
    };
  }

  // An open cardboard box seen from above, with its inside floor where balls are drawn.
  function openBox(w = 220, h = 140) {
    const inset = 30;
    return {
      html: `<path d="M0 0 H${w} V${h} H0 Z" fill="#a88560"/>
        <path d="M0 0 L${inset} ${inset} H${w - inset} L${w} 0 Z" fill="#8f6e4c"/>
        <path d="M0 0 L${inset} ${inset} V${h - inset} L0 ${h} Z" fill="#b6946d"/>
        <path d="M${w} 0 L${w - inset} ${inset} V${h - inset} L${w} ${h} Z" fill="#9c7a56"/>
        <path d="M0 ${h} L${inset} ${h - inset} H${w - inset} L${w} ${h} Z" fill="#c4a37c"/>
        <rect x="${inset}" y="${inset}" width="${w - 2 * inset}" height="${h - 2 * inset}" fill="#fbf7ee"/>
        <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#5a4330" stroke-width="3"/>`,
      w, h, floor: { x: inset, y: inset, w: w - 2 * inset, h: h - 2 * inset },
    };
  }

  // Things to collect at the park (1.3c, 1.3d), each in a 100 by 100 box.
  const park = {
    acorn: `<path d="M50 44 Q24 46 28 72 Q34 94 50 96 Q66 94 72 72 Q76 46 50 44 Z" fill="#b5834e" stroke="#6b4a31" stroke-opacity="0.5" stroke-width="2"/>
      <path d="M40 64 Q44 86 50 90" stroke="#fff" stroke-opacity="0.25" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M22 48 Q26 26 50 24 Q74 26 78 48 Q50 56 22 48 Z" fill="#7d5a3a" stroke="#5a3d26" stroke-opacity="0.5" stroke-width="2"/>
      <path d="M30 40 L36 46 M42 36 L46 44 M54 36 L56 44 M66 38 L64 46" stroke="#5a3d26" stroke-opacity="0.5" stroke-width="2"/>
      <path d="M50 24 Q52 14 58 10" stroke="#5a3d26" stroke-width="5" stroke-linecap="round"/>`,
    leaf: `<path d="M50 92 L50 78 M50 78 Q14 70 14 40 Q30 34 34 18 Q44 26 50 8 Q56 26 66 18 Q70 34 86 40 Q86 70 50 78 Z" fill="#d48a3a" stroke="#9a5a26" stroke-opacity="0.6" stroke-width="2" stroke-linejoin="round"/>
      <path d="M50 78 L50 20 M50 56 L30 40 M50 56 L70 40 M50 40 L38 28 M50 40 L62 28" stroke="#9a5a26" stroke-opacity="0.6" stroke-width="2" fill="none"/>`,
    pinecone: `<path d="M50 6 Q74 20 76 52 Q76 84 50 96 Q24 84 24 52 Q26 20 50 6 Z" fill="#8a5d3b"/>
      ${[[50, 20], [38, 34], [62, 34], [50, 46], [34, 52], [66, 52], [42, 64], [58, 64], [50, 78], [36, 76], [64, 76]].map(([x, y]) => `<path d="M${x - 9} ${y} Q${x} ${y + 12} ${x + 9} ${y} Q${x} ${y + 5} ${x - 9} ${y} Z" fill="#6b4529" stroke="#c9a77c" stroke-opacity="0.5" stroke-width="1.2"/>`).join('')}`,
    stick: `<path d="M8 74 L90 28" stroke="#7a5638" stroke-width="9" stroke-linecap="round"/>
      <path d="M58 46 L66 30" stroke="#7a5638" stroke-width="6" stroke-linecap="round"/>
      <path d="M14 70 L84 31" stroke="#a37a52" stroke-width="2.5" stroke-linecap="round"/>`,
  };

  // A small drawstring cloth bag.
  function clothBag() {
    return `${shadow(80, 150, 62, 7)}
      <path d="M38 40 Q26 60 22 96 Q18 142 80 146 Q142 142 138 96 Q134 60 122 40 Z" fill="#e6dac2" stroke="#a8936d" stroke-width="2"/>
      <path d="M38 40 Q80 54 122 40 Q118 30 80 30 Q42 30 38 40 Z" fill="#cdbc9c"/>
      <path d="M40 48 Q80 60 120 48" stroke="#9c6a45" stroke-width="3" fill="none"/>
      <path d="M78 52 Q70 70 62 74 M82 52 Q92 72 100 72" stroke="#9c6a45" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M44 70 Q38 100 46 128" stroke="#fff" stroke-opacity="0.35" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  }

  function install() {
    if (!document.querySelector('.ka-defs')) {
      document.body.insertAdjacentHTML('afterbegin', `<svg class="ka-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">${defs}</svg>`);
    }
  }

  return { install, defs, place, shoe, dog, apple, sock, clothes, openBox, park, clothBag, text, digitBox, ROUND, shadow, roadSign, frontDoor, priceTag, digitalClock, newspaper };
})();
