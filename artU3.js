/* K Math's drawings for Unit 3 (Directions and Patterns), in the look of Units 1 and 2: wood, linen, felt and
   soft plant-dye colors. Each function returns SVG markup for its own box, given in its comment.
   KMArtU3.install() adds the shared gradients (and TK Math's and Unit 1's). */
const KMArtU3 = (() => {
  const n = v => +(+v).toFixed(1);
  const LINE = '#5f554a';
  const defs = `<svg class="k3-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute"><defs>
    <linearGradient id="k3-left" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#f6df8a"/><stop offset="1" stop-color="#e2bb48"/></linearGradient>
    <linearGradient id="k3-right" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#ec9a83"/><stop offset="1" stop-color="#cc5a44"/></linearGradient>
    <linearGradient id="k3-floor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9d3ad"/><stop offset="1" stop-color="#d9bb8a"/></linearGradient>
    <linearGradient id="k3-floor2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2c79b"/><stop offset="1" stop-color="#cfae7c"/></linearGradient>
    <linearGradient id="k3-book" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8a5f"/><stop offset="1" stop-color="#4f6744"/></linearGradient>
    <radialGradient id="k3-mud" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stop-color="#8a7258"/><stop offset="1" stop-color="#5e4a37"/></radialGradient>
    <radialGradient id="k3-ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#e98a6f"/><stop offset="1" stop-color="#b9503a"/></radialGradient>
  </defs></svg>`;
  function install() {
    if (typeof TKThings !== 'undefined') TKThings.install();
    KMArt.install();
    if (!document.querySelector('.k3-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  // --- Her hand lying flat, palm down, tinted like the Left and Right sign. 300 by 370. ---
  function tintedHand(side) {
    return KMArtU2.hand(side).html.replaceAll('url(#ka-skin)', `url(#k3-${side})`).replaceAll('#f6dcc6', side === 'left' ? '#fbeeb8' : '#f6c3b4');
  }

  // --- Direction card pictures ---
  // The Left and Right sign: her own colored sign if 8.4 kept one, else a yellow left hand and a red right hand.
  function signCard() {
    install();
    let sign = null;
    try { sign = JSON.parse(localStorage.getItem('k-math-sign')); } catch { sign = null; }
    if (sign?.lines?.length) return KM.signSvg(sign);
    const hand = side => `<g transform="translate(${side === 'left' ? 70 : 430} 40)">${tintedHand(side)}</g>`;
    return `<svg viewBox="0 0 800 520" aria-hidden="true"><rect x="10" y="10" width="780" height="500" rx="10" fill="#fffdf6" stroke="#d9cdb8" stroke-width="4"/>
      ${hand('left')}${hand('right')}</svg>`;
  }
  // Two footprints, a step forward, and a quarter turn.
  function stepsCard() {
    const t = KM.walkTiles;
    return `<svg viewBox="0 0 200 64" aria-hidden="true"><g transform="translate(0 0)">${t.forward.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <g transform="translate(68 0)">${t.back.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><g transform="translate(136 0)">${t.left.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`;
  }
  // Two hands, palms in: five fingers and three.
  function fingersCard() {
    install();
    return `<svg viewBox="0 0 340 210" aria-hidden="true"><g transform="translate(330 0) scale(-1 1)">${KMArt.hand(5)}</g><g transform="translate(170 0)">${KMArt.hand(3)}</g></svg>`;
  }

  // --- The walker's figures, seen from above, facing up, centered on (0, 0) ---
  // A wooden peg doll: her face and shoes toward the front, her hair at the back.
  function doll() {
    return `<ellipse cx="3" cy="6" rx="30" ry="26" fill="#3b2a1c" fill-opacity="0.16"/>
      <ellipse cx="-9" cy="-24" rx="7" ry="9" fill="#7a4f2e"/><ellipse cx="9" cy="-24" rx="7" ry="9" fill="#7a4f2e"/>
      <ellipse cx="0" cy="4" rx="29" ry="18" fill="#6f8a5f" stroke="#4f6744" stroke-width="2"/>
      <ellipse cx="-29" cy="2" rx="7" ry="9" fill="url(#tk-maple)" stroke="#9a6a3c" stroke-width="1.5"/>
      <ellipse cx="29" cy="2" rx="7" ry="9" fill="url(#tk-maple)" stroke="#9a6a3c" stroke-width="1.5"/>
      <circle cx="0" cy="-4" r="18" fill="url(#tk-maple)" stroke="#9a6a3c" stroke-width="2"/>
      <path d="M-18 -2 A18 18 0 0 0 18 -2 Q10 10 0 10 Q-10 10 -18 -2 Z" fill="#7a4f2e"/>
      <circle cx="-6" cy="-12" r="2.4" fill="#3d2b20"/><circle cx="6" cy="-12" r="2.4" fill="#3d2b20"/>
      <ellipse cx="0" cy="-21" rx="3.2" ry="2.6" fill="#d9a77c"/>
      <circle cx="-10" cy="-8" r="2.6" fill="#e3a796" fill-opacity="0.5"/><circle cx="10" cy="-8" r="2.6" fill="#e3a796" fill-opacity="0.5"/>`;
  }
  // A wooden teddy bear seen from above and behind: its round ears, and its snout pointing the way it faces.
  function bearTop() {
    return `<ellipse cx="3" cy="8" rx="30" ry="30" fill="#3b2a1c" fill-opacity="0.16"/>
      <ellipse cx="-14" cy="26" rx="9" ry="7" fill="url(#tk-cherry)"/><ellipse cx="14" cy="26" rx="9" ry="7" fill="url(#tk-cherry)"/>
      <ellipse cx="0" cy="12" rx="24" ry="20" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="1.5"/>
      <ellipse cx="-24" cy="4" rx="7" ry="10" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="1.2"/>
      <ellipse cx="24" cy="4" rx="7" ry="10" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="1.2"/>
      <circle cx="-15" cy="-26" r="8" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="1.2"/><circle cx="-15" cy="-26" r="4" fill="#e0bd8e"/>
      <circle cx="15" cy="-26" r="8" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="1.2"/><circle cx="15" cy="-26" r="4" fill="#e0bd8e"/>
      <circle cx="0" cy="-12" r="18" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="1.5"/>
      <ellipse cx="0" cy="-30" rx="8" ry="7" fill="#e0bd8e" stroke="#9a6a3c" stroke-width="1.2"/><ellipse cx="0" cy="-34" rx="3.5" ry="2.5" fill="#3d2b20"/>
      <circle cx="-7" cy="-21" r="2" fill="#3d2b20"/><circle cx="7" cy="-21" r="2" fill="#3d2b20"/>`;
  }

  // --- 9.1c: a room seen from above, 5 by 5 floor squares (500 by 500), and its things (±50) ---
  function roomFloor(rows, cols) {
    let s = `<rect x="-14" y="-14" width="${cols * 100 + 28}" height="${rows * 100 + 28}" rx="10" fill="#b9a58a"/>
      <rect x="-6" y="-6" width="${cols * 100 + 12}" height="${rows * 100 + 12}" rx="4" fill="#efe6d4"/>`;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        s += `<rect x="${c * 100 + 2}" y="${r * 100 + 2}" width="96" height="96" rx="5" fill="url(#k3-floor${(r + c) % 2 ? '2' : ''})" stroke="#c2a273" stroke-width="1.5"/>
          <path d="M${c * 100 + 14} ${r * 100 + 30} q30 -4 70 2 M${c * 100 + 10} ${r * 100 + 70} q34 4 78 -2" stroke="#b8935f" stroke-opacity="0.25" stroke-width="2" fill="none"/>`;
      }
    }
    return s;
  }
  const shade = (rx = 34, cy = 40) => `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="6" fill="#3b2a1c" fill-opacity="0.16"/>`;
  const ROOM = {
    lamp: `${shade(22)}<ellipse cx="0" cy="38" rx="20" ry="6" fill="#6b4a31"/><rect x="-3" y="-16" width="6" height="54" fill="#8a6446"/>
      <path d="M-26 -14 L-16 -42 L16 -42 L26 -14 Z" fill="#f1e4c4" stroke="#c9b48a" stroke-width="2"/><path d="M-26 -14 L26 -14" stroke="#c9b48a" stroke-width="3"/>`,
    books: `${shade(44)}<rect x="-44" y="-30" width="88" height="68" rx="4" fill="url(#tk-cherry)" stroke="#6b4a31" stroke-width="2"/>
      <rect x="-38" y="-24" width="76" height="26" fill="#5e3e28"/><rect x="-38" y="6" width="76" height="26" fill="#5e3e28"/>
      ${[['#c4553e', -36, 9], ['#e2b86c', -26, 7], ['#6f8a5f', -18, 10], ['#5e7586', -7, 8], ['#c97d5d', 2, 9], ['#f1eadc', 12, 6], ['#8a5bb0', 19, 8]].map(([c, x, w], i) => `<rect x="${x}" y="${i % 2 ? -22 : -20}" width="${w}" height="${i % 2 ? 24 : 22}" fill="${c}"/>`).join('')}
      ${[['#e2b86c', -36, 12], ['#6f8a5f', -23, 9], ['#c4553e', -13, 10], ['#5e7586', 10, 11], ['#c97d5d', 22, 9]].map(([c, x, w]) => `<rect x="${x}" y="9" width="${w}" height="23" fill="${c}"/>`).join('')}`,
    plant: `${shade(24)}<path d="M-18 6 L18 6 L13 40 L-13 40 Z" fill="#c97d5d" stroke="#8f4a34" stroke-width="2"/>
      <g fill="#6f8461" stroke="#4f6744" stroke-width="1.5"><ellipse cx="-14" cy="-14" rx="9" ry="20" transform="rotate(-30 -14 -14)"/><ellipse cx="14" cy="-14" rx="9" ry="20" transform="rotate(30 14 -14)"/>
      <ellipse cx="0" cy="-22" rx="9" ry="24"/><ellipse cx="-22" cy="0" rx="7" ry="15" transform="rotate(-60 -22 0)"/><ellipse cx="22" cy="0" rx="7" ry="15" transform="rotate(60 22 0)"/></g>`,
    ball: `${shade(26, 34)}<circle cx="0" cy="6" r="28" fill="url(#k3-ball)" stroke="#8f3a28" stroke-width="2"/>
      <path d="M-27 2 Q0 18 27 2 M-6 -21 Q-16 8 -4 33" stroke="#f3e2c4" stroke-width="5" fill="none"/>`,
    pencil: `${shade(30)}<rect x="-28" y="16" width="56" height="8" rx="3" fill="url(#tk-maple)" stroke="#9a6a3c" stroke-width="1.5"/>
      <rect x="-24" y="24" width="6" height="16" fill="#9a6a3c"/><rect x="18" y="24" width="6" height="16" fill="#9a6a3c"/>
      <g transform="rotate(14 0 0)"><rect x="-4" y="-44" width="9" height="50" fill="#f0c531" stroke="#b8902a" stroke-width="1.2"/>
      <path d="M-4 -44 L0.5 -54 L5 -44 Z" fill="#f1dcb8"/><path d="M-1 -50 L0.5 -54 L2 -50 Z" fill="#3a3632"/></g>
      <path d="M-14 -6 L14 -6 L11 16 L-11 16 Z" fill="#9fb3bf" stroke="#5e7586" stroke-width="2"/>`,
    clock: `${shade(30)}<rect x="-30" y="16" width="60" height="8" rx="3" fill="url(#tk-cherry)"/><rect x="-26" y="24" width="6" height="16" fill="#6b4a31"/><rect x="20" y="24" width="6" height="16" fill="#6b4a31"/>
      <circle cx="0" cy="-12" r="26" fill="#fffdf6" stroke="#6b4a31" stroke-width="4"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${n(Math.sin(a) * 19)}" cy="${n(-12 - Math.cos(a) * 19)}" r="1.8" fill="${LINE}"/>`; }).join('')}
      <path d="M0 -12 L0 -27 M0 -12 L10 -8" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/><rect x="-10" y="12" width="20" height="6" fill="#6b4a31"/>`,
    teddy: '',
    basket: `${shade(34)}<path d="M-36 -6 L36 -6 L28 38 L-28 38 Z" fill="#c99a62" stroke="#7a5534" stroke-width="2"/>
      ${[6, 18, 30].map(y => `<path d="M${-34 + (y + 6) * 0.18} ${y} L${34 - (y + 6) * 0.18} ${y}" stroke="#a87a48" stroke-width="2.5"/>`).join('')}
      <rect x="-26" y="-24" width="18" height="18" rx="2" fill="#c4553e"/><rect x="-6" y="-28" width="18" height="18" rx="2" fill="#e2b86c" transform="rotate(10 3 -19)"/>
      <rect x="10" y="-20" width="18" height="18" rx="2" fill="#5e7586"/><ellipse cx="0" cy="-6" rx="36" ry="5" fill="#8a5a3a" fill-opacity="0.4"/>`,
  };
  function roomThing(name) {
    if (name === 'teddy') return `${shade(30)}<svg x="-46" y="-56" width="92" height="92" viewBox="0 0 120 120">${TKThings.svg('bear').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
    return ROOM[name];
  }

  // --- 9.2b: sixteen index cards on the mat (4 by 4), a house drawn in pencil, mud puddles ---
  function cardMap(rows, cols) {
    let s = `<rect x="-14" y="-14" width="${cols * 100 + 28}" height="${rows * 100 + 28}" rx="16" fill="#efe6d4" stroke="#d9cdb8" stroke-width="2"/>`;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const x = c * 100 + 5, y = r * 100 + 8;
        s += `<g transform="rotate(${((r * 7 + c * 3) % 5 - 2) * 0.5} ${x + 45} ${y + 42})"><rect x="${x + 2}" y="${y + 3}" width="90" height="84" rx="3" fill="#5a432d" fill-opacity="0.12"/>
          <rect x="${x}" y="${y}" width="90" height="84" rx="3" fill="#fffdf6"/><path d="M${x} ${y + 18} H${x + 90}" stroke="#d98f8f" stroke-opacity="0.6" stroke-width="1.5"/>
          ${[34, 50, 66].map(d => `<path d="M${x} ${y + d} H${x + 90}" stroke="#9fb6cf" stroke-opacity="0.45" stroke-width="1"/>`).join('')}</g>`;
      }
    }
    return s;
  }
  const pencilHouse = `<g fill="none" stroke="#5b5a60" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-26 -2 L0 -26 L26 -2"/><path d="M-20 -6 L-20 26 L20 26 L20 -6"/><path d="M-6 26 L-6 8 L6 8 L6 26"/><path d="M8 -6 L14 -6 L14 4 L8 4 Z"/><path d="M12 -15 L12 -24 L18 -24 L18 -10"/></g>`;
  const puddle = (dx = 0, dy = 0) => `<path transform="translate(${dx} ${dy})" d="M-30 -6 Q-32 -24 -12 -26 Q0 -36 14 -26 Q32 -26 30 -8 Q38 8 22 18 Q14 32 -4 26 Q-22 30 -28 16 Q-40 6 -30 -6 Z" fill="url(#k3-mud)" fill-opacity="0.9"/>
    <path transform="translate(${dx} ${dy})" d="M-12 -14 Q0 -20 12 -12" stroke="#c9b496" stroke-opacity="0.5" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  // --- 9.3c: a wooden folding screen of three panels, 300 by 300 ---
  function foldingScreen() {
    const panel = (x, tone) => `<rect x="${x}" y="10" width="96" height="276" rx="8" fill="${tone}" stroke="#6b4a31" stroke-width="3"/>
      <rect x="${x + 12}" y="26" width="72" height="244" rx="5" fill="#efe1c6" stroke="#b08458" stroke-width="2"/>
      <path d="M${x + 20} 60 Q${x + 48} 50 ${x + 76} 62 M${x + 20} 150 Q${x + 48} 140 ${x + 76} 152 M${x + 20} 240 Q${x + 48} 230 ${x + 76} 242" stroke="#d8c3a0" stroke-width="2" fill="none"/>`;
    return `<svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">${panel(2, '#a8774f')}${panel(102, '#b98656')}${panel(202, '#a8774f')}
      ${[100, 200].map(x => `<rect x="${x - 3}" y="60" width="6" height="16" rx="2" fill="#7b848c"/><rect x="${x - 3}" y="220" width="6" height="16" rx="2" fill="#7b848c"/>`).join('')}</svg>`;
  }

  // --- 9.4b: a big flat book propped on two blocks, sloping down to the left. 400 by 200. ---
  function bookSlide() {
    return `<svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
      <ellipse cx="220" cy="186" rx="190" ry="10" fill="#3b2a1c" fill-opacity="0.14"/>
      <rect x="300" y="110" width="62" height="38" rx="3" fill="url(#tk-maple)" stroke="#9a6a3c" stroke-width="2"/>
      <rect x="300" y="148" width="62" height="38" rx="3" fill="url(#tk-maple)" stroke="#9a6a3c" stroke-width="2"/>
      <path d="M8 170 L364 32 L372 46 L16 184 Z" fill="#f4ecdc" stroke="#b9a886" stroke-width="2"/>
      <path d="M10 166 L364 28 L366 36 L12 174 Z" fill="url(#k3-book)" stroke="#3f5236" stroke-width="2"/>
      <path d="M30 168 L360 40" stroke="#d9cdb8" stroke-width="1.5"/></svg>`;
  }
  // --- Stuffed animals facing left, sitting, in a 120 by 120 box on a baseline at y 108 ---
  const soft = 'stroke="#5e4634" stroke-opacity="0.3" stroke-width="1"';
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#3d2b20"/><circle cx="${x - 0.8}" cy="${y - 0.9}" r="0.7" fill="#fff" fill-opacity="0.75"/>`;
  const base = body => `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="62" cy="109" rx="40" ry="5" fill="#3b2a1c" fill-opacity="0.15"/><g filter="url(#tk-felt)">${body}</g></svg>`;
  const ANIMALS = {
    dog: `<path d="M92 84 Q110 70 106 58" stroke="url(#tk-fawn)" stroke-width="7" stroke-linecap="round" fill="none"/>
      <ellipse cx="70" cy="84" rx="28" ry="22" fill="url(#tk-fawn)" ${soft}/><ellipse cx="54" cy="102" rx="12" ry="6" fill="url(#tk-fawn)" ${soft}/><ellipse cx="82" cy="103" rx="12" ry="6" fill="url(#tk-fawn)" ${soft}/>
      <circle cx="46" cy="50" r="20" fill="url(#tk-fawn)" ${soft}/><ellipse cx="28" cy="58" rx="12" ry="9" fill="url(#tk-fawn-light)" ${soft}/><ellipse cx="19" cy="55" rx="4" ry="3.2" fill="#3d2b20"/>
      <path d="M56 34 Q72 34 68 62 Q60 66 56 52 Z" fill="url(#tk-taupe)" ${soft}/>${eye(38, 46)}`,
    bear: `<ellipse cx="70" cy="84" rx="27" ry="23" fill="url(#tk-fawn)" ${soft}/><ellipse cx="62" cy="88" rx="14" ry="13" fill="url(#tk-fawn-light)"/>
      <ellipse cx="54" cy="103" rx="12" ry="6" fill="url(#tk-fawn)" ${soft}/><ellipse cx="84" cy="103" rx="12" ry="6" fill="url(#tk-fawn)" ${soft}/>
      <circle cx="58" cy="30" r="8" fill="url(#tk-fawn)" ${soft}/><circle cx="58" cy="30" r="4" fill="url(#tk-fawn-light)"/>
      <circle cx="50" cy="50" r="21" fill="url(#tk-fawn)" ${soft}/><ellipse cx="33" cy="57" rx="10" ry="8" fill="url(#tk-fawn-light)"/><ellipse cx="26" cy="54" rx="3.6" ry="2.8" fill="#3d2b20"/>${eye(41, 46)}`,
    pig: `<path d="M96 80 q8 -4 4 -9 q-5 -3 -4 4" stroke="#c98d7b" stroke-width="2.5" fill="none"/>
      <ellipse cx="70" cy="84" rx="28" ry="22" fill="url(#tk-blush)" ${soft}/><rect x="50" y="96" width="12" height="12" rx="4" fill="url(#tk-blush)" ${soft}/><rect x="78" y="96" width="12" height="12" rx="4" fill="url(#tk-blush)" ${soft}/>
      <path d="M52 30 L64 22 L64 40 Z" fill="url(#tk-blush)" ${soft}/><circle cx="48" cy="52" r="20" fill="url(#tk-blush)" ${soft}/>
      <ellipse cx="27" cy="56" rx="7" ry="9" fill="#e8b0a0" ${soft}/><circle cx="25" cy="53" r="1.6" fill="#8a5a4a"/><circle cx="25" cy="59" r="1.6" fill="#8a5a4a"/>${eye(40, 46)}`,
    cat: `<path d="M94 92 Q112 84 106 56" stroke="url(#tk-mist)" stroke-width="7" stroke-linecap="round" fill="none"/>
      <ellipse cx="70" cy="86" rx="25" ry="21" fill="url(#tk-mist)" ${soft}/><ellipse cx="54" cy="103" rx="11" ry="5.5" fill="url(#tk-mist)" ${soft}/><ellipse cx="82" cy="103" rx="11" ry="5.5" fill="url(#tk-mist)" ${soft}/>
      <path d="M40 38 L42 18 L54 32 Z M56 32 L66 18 L66 40 Z" fill="url(#tk-mist)" ${soft}/>
      <circle cx="50" cy="52" r="19" fill="url(#tk-mist)" ${soft}/><path d="M33 56 l3 -2 l3 2 z" fill="#c98d7b"/>
      <path d="M34 60 L18 58 M34 62 L19 65" stroke="#5e4634" stroke-opacity="0.5" stroke-width="1"/>${eye(41, 48)}`,
    elephant: `<ellipse cx="72" cy="84" rx="27" ry="22" fill="url(#tk-mist)" ${soft}/><rect x="52" y="92" width="15" height="15" rx="6" fill="url(#tk-mist)" ${soft}/><rect x="80" y="92" width="15" height="15" rx="6" fill="url(#tk-mist)" ${soft}/>
      <circle cx="48" cy="50" r="20" fill="url(#tk-mist)" ${soft}/>
      <path d="M32 56 Q22 64 22 82 Q22 92 30 92 Q34 90 30 86 Q28 74 40 64 Z" fill="url(#tk-mist)" ${soft}/>
      <ellipse cx="62" cy="50" rx="13" ry="17" fill="url(#tk-mist)" ${soft}/><ellipse cx="62" cy="51" rx="8" ry="11" fill="url(#tk-blush)" fill-opacity="0.55"/>${eye(41, 46)}`,
  };
  const animal = name => base(ANIMALS[name]).replace(/^<svg[^>]*>|<\/svg>$/g, '');

  // --- Workbook pictures. Each sits in a 100 by 100 box unless its comment says otherwise. ---
  // An oval counter (page 33): gold or green, with a soft highlight.
  const oval = (cx, cy, w, tone) => {
    const [c1, c2] = tone ? ['#7fae5c', '#4f7f3a'] : ['#f1cf5e', '#c99a2c'];
    return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(w / 2)}" ry="${n(w * 0.34)}" fill="${c1}" stroke="${c2}" stroke-width="2.5"/>
      <ellipse cx="${n(cx - w * 0.12)}" cy="${n(cy - w * 0.1)}" rx="${n(w * 0.16)}" ry="${n(w * 0.07)}" fill="#fff" fill-opacity="0.5"/>`;
  };
  // A candy corn, about 40 wide and 50 tall, centered on (cx, cy), tilted.
  const candyCorn = (cx, cy, s, tilt) => `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${tilt}) scale(${s})">
    <path d="M-20 22 Q0 28 20 22 Q18 4 0 -26 Q-18 4 -20 22 Z" fill="#e8892f" stroke="#a65c17" stroke-width="2"/>
    <path d="M-20 22 Q0 28 20 22 Q20 14 18 10 Q0 15 -18 10 Q-20 14 -20 22 Z" fill="#f0c531"/>
    <path d="M-7 -14 Q0 -12 7 -14 Q4 -21 0 -26 Q-4 -21 -7 -14 Z" fill="#fffdf6"/></g>`;
  // A dark number card with a big white numeral.
  const darkCard = (b, value) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.w * 0.12}" fill="#4f5a6b" stroke="#353d49" stroke-width="3"/>
    ${KMArt.text(b.x + b.w / 2, b.y + b.h * 0.72, b.h * 0.62, value, { fill: '#fffdf6' })}`;
  // The snail, facing up (page 34). ±40.
  const snail = `<ellipse cx="0" cy="30" rx="10" ry="16" fill="#c8b57a" stroke="#8a7a48" stroke-width="2"/>
    <path d="M-3 -10 L-10 -34 M3 -10 L10 -34" stroke="#6b5a34" stroke-width="2.5" stroke-linecap="round"/><circle cx="-10" cy="-35" r="3" fill="#6b5a34"/><circle cx="10" cy="-35" r="3" fill="#6b5a34"/>
    <ellipse cx="0" cy="-6" rx="8" ry="10" fill="#b7c99a" stroke="#6f8461" stroke-width="2"/>
    <circle cx="0" cy="14" r="22" fill="#b0834f" stroke="#6b4a31" stroke-width="2.5"/>
    <path d="M0 14 m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a12 12 0 1 1 -12 -12 a16 16 0 1 1 16 16" fill="none" stroke="#6b4a31" stroke-width="2.2"/>`;
  // A small house with an orange roof, a chimney, a door and a window. ±42.
  const house = `<rect x="22" y="-38" width="9" height="20" fill="#8a5a3a" stroke="#5e3e28" stroke-width="1.5"/>
    <rect x="-28" y="-6" width="56" height="44" fill="#f3e6c9" stroke="#8a7a62" stroke-width="2.5"/>
    <path d="M-38 -2 L0 -38 L38 -2 Z" fill="#e8892f" stroke="#a65c17" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="-18" y="12" width="14" height="26" fill="#6f9e5a" stroke="#3b6a2e" stroke-width="2"/><rect x="6" y="10" width="14" height="12" fill="#a9d0e0" stroke="#3b6a2e" stroke-width="2"/>`;
  // A dark green mud puddle (page 34). ±40.
  const pagePuddle = `<path d="M-30 -10 Q-34 -30 -12 -30 Q-2 -40 12 -30 Q34 -34 32 -12 Q42 2 30 16 Q28 36 6 32 Q-10 40 -22 28 Q-40 24 -34 6 Q-40 -2 -30 -10 Z" fill="#2f5a47" stroke="#22453a" stroke-width="2"/>
    <path d="M-14 -18 Q-2 -24 10 -18" stroke="#5f8a74" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  // Fruit (page 37), each in ±45.
  const FRUIT = {
    apple: `<path d="M0 -26 Q-2 -36 6 -42" stroke="#6b4a31" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 -34 Q18 -44 24 -32 Q12 -28 4 -34 Z" fill="#5f9e4d"/>
      <path d="M0 -24 Q-14 -36 -30 -22 Q-44 -6 -34 18 Q-24 42 -8 38 Q0 34 8 38 Q24 42 34 18 Q44 -6 30 -22 Q14 -36 0 -24 Z" fill="#9cc25a" stroke="#5f7f2e" stroke-width="2.5"/>
      <ellipse cx="-16" cy="-10" rx="7" ry="11" fill="#fff" fill-opacity="0.35"/>`,
    orange: `<circle cx="0" cy="4" r="36" fill="#f0952f" stroke="#b9671b" stroke-width="2.5"/><circle cx="0" cy="-30" r="3" fill="#6f8461"/>
      <path d="M2 -32 Q14 -42 20 -32 Q10 -28 2 -32 Z" fill="#5f9e4d"/>${[[-12, -8], [8, 10], [16, -12], [-14, 18], [0, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#c9701f"/>`).join('')}
      <ellipse cx="-14" cy="-10" rx="8" ry="11" fill="#fff" fill-opacity="0.3"/>`,
    banana: `<path d="M-30 36 Q-40 0 -10 -26 Q4 -36 8 -40" stroke="#6b5a34" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-34 34 Q-36 -6 6 -36 Q12 -30 8 -22 Q-20 0 -20 34 Z" fill="#f3e3a6" stroke="#b9a14a" stroke-width="2"/>
      <path d="M-20 34 Q-26 10 -8 -12 Q-18 18 -2 36 Z" fill="#f0c531" stroke="#b8902a" stroke-width="2"/>
      <path d="M-34 34 Q-46 16 -44 -4 Q-36 14 -26 26 Z M-20 34 Q-4 30 8 40 Q-8 42 -20 34 Z" fill="#f0c531" stroke="#b8902a" stroke-width="2"/>`,
    pear: `<path d="M0 -30 Q2 -40 8 -44" stroke="#6b4a31" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M0 -32 Q-14 -32 -14 -12 Q-14 0 -26 12 Q-36 30 -18 40 Q0 46 18 40 Q36 30 26 12 Q14 0 14 -12 Q14 -32 0 -32 Z" fill="#c9cf63" stroke="#8a8f2e" stroke-width="2.5"/>
      <ellipse cx="-10" cy="14" rx="6" ry="12" fill="#fff" fill-opacity="0.3"/>`,
    lemon: `<path d="M-38 4 Q-36 -26 0 -28 Q36 -26 38 4 Q36 32 0 32 Q-36 32 -38 4 Z" transform="rotate(-8)" fill="#f5d84a" stroke="#c4a524" stroke-width="2.5"/>
      <path d="M-44 6 L-38 3 L-38 8 Z M44 0 L38 -2 L38 4 Z" fill="#d9bb2c"/><ellipse cx="-12" cy="-10" rx="12" ry="6" fill="#fff" fill-opacity="0.35"/>`,
    lime: `<circle cx="0" cy="6" r="32" fill="#7fb24a" stroke="#4f7f2a" stroke-width="2.5"/><path d="M6 -26 Q22 -44 34 -30 Q20 -22 6 -26 Z" fill="#4f9a4a" stroke="#3b6a2e" stroke-width="1.5"/>
      <ellipse cx="-12" cy="-4" rx="8" ry="10" fill="#fff" fill-opacity="0.3"/>`,
    kiwi: `<ellipse cx="0" cy="2" rx="38" ry="32" fill="#8a6a44" stroke="#5e4630" stroke-width="2.5"/><ellipse cx="0" cy="2" rx="33" ry="27" fill="#8fbf4a"/>
      <ellipse cx="0" cy="2" rx="10" ry="8" fill="#f2efd2"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<ellipse cx="${n(Math.cos(a) * 16)}" cy="${n(2 + Math.sin(a) * 13)}" rx="2" ry="1.2" transform="rotate(${n(i * 30)} ${n(Math.cos(a) * 16)} ${n(2 + Math.sin(a) * 13)})" fill="#2f2a22"/>`; }).join('')}`,
    pineapple: `<g fill="#5f9e4d" stroke="#3b6a2e" stroke-width="1.5"><path d="M0 -14 L-8 -44 L0 -30 L4 -46 L6 -28 L18 -42 L8 -14 Z"/></g>
      <ellipse cx="0" cy="14" rx="24" ry="30" fill="#e2b13a" stroke="#a6781c" stroke-width="2.5"/>
      <path d="M-20 -2 L14 36 M-24 16 L2 44 M-12 -14 L22 22 M20 -2 L-14 36 M24 16 L-2 44 M12 -14 L-22 22" stroke="#a6781c" stroke-width="1.8"/>`,
  };

  // Weather pictures (page 39), ±42.
  const WEATHER = {
    sun: `<g stroke="#e2a92a" stroke-width="3" fill="#f5d04a">${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; const p = r => `${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}`; const q = (r, da) => `${n(Math.cos(a + da) * r)} ${n(Math.sin(a + da) * r)}`; return `<path d="M${q(22, -0.22)} L${p(40)} L${q(22, 0.22)} Z"/>`; }).join('')}</g>
      <circle cx="0" cy="0" r="22" fill="#f5d04a" stroke="#e2a92a" stroke-width="3"/>`,
    cloud: `<path d="M-34 18 Q-44 18 -42 6 Q-40 -6 -28 -4 Q-26 -22 -8 -22 Q6 -32 18 -18 Q34 -22 36 -4 Q46 0 42 12 Q40 20 30 18 Z" fill="#dfe3e6" stroke="#9aa3aa" stroke-width="2.5" stroke-linejoin="round"/>`,
    raindrop: `<path d="M0 -36 Q22 -6 22 12 Q22 34 0 34 Q-22 34 -22 12 Q-22 -6 0 -36 Z" fill="#b9d8ec" stroke="#3b6a8c" stroke-width="3"/><ellipse cx="-8" cy="10" rx="4" ry="9" fill="#fff" fill-opacity="0.6"/>`,
    snowflake: `<g stroke="#7fb0d6" stroke-width="4" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -36 L0 36" transform="rotate(${a})"/>`).join('')}
      ${[0, 60, 120, 180, 240, 300].map(a => `<path d="M-8 -30 L0 -22 L8 -30" fill="none" transform="rotate(${a})"/>`).join('')}</g>`,
    rainbow: `<g fill="none" stroke-width="6">${['#d2473b', '#e8892f', '#f0c531', '#4f9a4a', '#3d6fc0', '#8a5bb0'].map((c, i) => `<path d="M${-40 + i * 6} 22 A${40 - i * 6} ${40 - i * 6} 0 0 1 ${40 - i * 6} 22" stroke="${c}"/>`).join('')}</g>`,
  };

  return {
    install, tintedHand, signCard, stepsCard, fingersCard, doll, bearTop, roomFloor, roomThing, cardMap, pencilHouse, puddle,
    foldingScreen, bookSlide, animal, oval, candyCorn, darkCard, snail, house, pagePuddle, FRUIT, WEATHER,
  };
})();
