/* K Math's drawings for Weeks 2 to 4, in the same look as art.js: hands showing fingers, cents cards, farm
   animals, leaves, an egg carton, a calendar week, a stop sign, a tic-tac-toe grid, a crab, pompoms,
   buttons and connecting blocks. Each returns SVG markup for a local box. */
(() => {
  const n = v => +v.toFixed(1);
  const { shadow, text } = KMArt;

  const skin = `<linearGradient id="ka-skin" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#efcaa9"/><stop offset="1" stop-color="#d6a07c"/></linearGradient>`;
  const edge = 'stroke="#a9765a" stroke-opacity="0.6" stroke-width="2"';

  // A child's hand, palm toward us, holding up `up` fingers (1 to 5). With 5 the thumb is out; below 5 it
  // folds across the palm, and the fingers that aren't up curl down. 160 by 200.
  function hand(up) {
    const fingers = [
      { x: 58, top: 40, w: 22, tilt: -8 }, // index
      { x: 82, top: 28, w: 23, tilt: -2 }, // middle
      { x: 105, top: 36, w: 22, tilt: 4 }, // ring
      { x: 126, top: 56, w: 19, tilt: 10 }, // little
    ];
    const raised = up >= 5 ? 4 : up;
    const finger = (f, isUp) => isUp
      ? `<g transform="rotate(${f.tilt} ${f.x} 104)"><rect x="${f.x - f.w / 2}" y="${f.top}" width="${f.w}" height="${110 - f.top}" rx="${f.w / 2}" fill="url(#ka-skin)" ${edge}/>
          <path d="M${f.x - f.w * 0.3} ${f.top + 30} Q${f.x} ${f.top + 33} ${f.x + f.w * 0.3} ${f.top + 30}" stroke="#a9765a" stroke-opacity="0.45" stroke-width="1.5" fill="none"/></g>`
      : `<rect x="${f.x - f.w / 2}" y="86" width="${f.w}" height="34" rx="${f.w / 2}" fill="url(#ka-skin)" ${edge}/>
         <path d="M${f.x - f.w * 0.35} 100 Q${f.x} 106 ${f.x + f.w * 0.35} 100" stroke="#a9765a" stroke-opacity="0.5" stroke-width="1.5" fill="none"/>`;
    const thumbOut = up >= 5;
    const thumb = thumbOut
      ? `<path d="M46 132 Q22 120 16 96 Q12 84 22 82 Q32 82 36 94 Q42 110 54 116" fill="url(#ka-skin)" ${edge}/>`
      : `<path d="M44 128 Q40 112 54 108 Q78 104 96 112 Q104 118 96 124 Q76 126 58 132 Z" fill="url(#ka-skin)" ${edge}/>`;
    return `${shadow(84, 196, 52, 5)}
      <path d="M60 196 L58 160 L120 160 L118 196 Z" fill="url(#ka-skin)" ${edge}/>
      ${fingers.map((f, i) => finger(f, i < raised)).join('')}
      <path d="M44 104 Q42 90 56 88 L132 90 Q146 92 144 110 Q144 150 126 166 Q100 178 74 170 Q50 160 46 138 Z" fill="url(#ka-skin)" ${edge}/>
      ${fingers.map((f, i) => (i < raised ? '' : `<rect x="${f.x - f.w / 2}" y="90" width="${f.w}" height="26" rx="${f.w / 2}" fill="url(#ka-skin)" ${edge}/>`)).join('')}
      ${thumb}
      <path d="M70 140 Q92 134 118 142" stroke="#a9765a" stroke-opacity="0.35" stroke-width="2" fill="none"/>`;
  }

  // A cents card: cream index card with an amount like 3¢.
  function centsCard(value, { w = 120, h = 84 } = {}) {
    return `<rect x="2" y="4" width="${w - 4}" height="${h - 6}" rx="8" fill="#5a4330" fill-opacity="0.18"/>
      <rect x="0" y="0" width="${w - 4}" height="${h - 6}" rx="8" fill="#fffdf6" stroke="#d6c9b0" stroke-width="1.5"/>
      <line x1="10" y1="${h * 0.24}" x2="${w - 14}" y2="${h * 0.24}" stroke="#d98f8f" stroke-opacity="0.5" stroke-width="1.2"/>
      ${text((w - 4) / 2, h * 0.72, h * 0.5, `${value}¢`)}`;
  }

  // A maple leaf, green or golden, for page 6. 100 by 100.
  function mapleLeaf(tone = 0) {
    const fill = ['#9fb34a', '#c9a640', '#7f9a46'][tone % 3];
    return `<path d="M50 96 L50 80" stroke="#5e4a2a" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 80 L40 70 L20 76 L26 62 L8 50 L22 44 L16 28 L34 34 L38 16 L50 30 L62 16 L66 34 L84 28 L78 44 L92 50 L74 62 L80 76 L60 70 Z"
        fill="${fill}" stroke="#5e6a2a" stroke-opacity="0.6" stroke-width="2" stroke-linejoin="round"/>
      <path d="M50 78 L50 34 M50 60 L30 48 M50 60 L70 48 M50 46 L38 32 M50 46 L62 32" stroke="#5e6a2a" stroke-opacity="0.5" stroke-width="1.6" fill="none"/>`;
  }

  // Farm animals for page 8, side-on, each in a 140 by 110 box.
  function hen(flip = false) {
    return `<g ${flip ? 'transform="translate(140 0) scale(-1 1)"' : ''}>${shadow(70, 104, 40, 5)}
      <path d="M50 92 L46 104 M74 92 L78 104" stroke="#c99a3a" stroke-width="4" stroke-linecap="round"/>
      <path d="M30 60 Q24 36 40 30 Q52 26 58 40 Q70 30 92 38 Q118 26 122 50 Q126 76 104 90 Q80 102 54 94 Q32 86 30 60 Z" fill="#fbf6ea" stroke="#a89a80" stroke-width="2"/>
      <path d="M96 40 Q114 26 122 50 Q110 44 100 52 Z" fill="#efe6d2"/>
      <path d="M62 62 Q78 54 94 64 Q82 78 64 74 Z" fill="#ece2cc" stroke="#a89a80" stroke-opacity="0.6" stroke-width="1.5"/>
      <path d="M38 26 Q40 16 46 22 Q48 12 54 20 Q58 14 58 26 Z" fill="#c64a3a"/>
      <path d="M30 42 L20 46 L30 50 Z" fill="#e0a23a"/>
      <path d="M33 52 Q30 60 36 60 Q38 54 35 50 Z" fill="#c64a3a"/>
      <circle cx="40" cy="40" r="3" fill="#3f3529"/></g>`;
  }
  function horse(tone = '#8a5a3a', flip = false) {
    return `<g ${flip ? 'transform="translate(140 0) scale(-1 1)"' : ''}>${shadow(70, 106, 52, 5)}
      <path d="M38 70 L34 104 M50 72 L52 104 M92 72 L90 104 M104 70 L108 104" stroke="${tone}" stroke-width="8" stroke-linecap="round"/>
      <path d="M34 102 L34 106 M52 102 L52 106 M90 102 L90 106 M108 102 L108 106" stroke="#3f3529" stroke-width="8" stroke-linecap="round"/>
      <path d="M30 50 Q30 38 46 38 L96 38 Q112 38 112 54 L112 66 Q112 78 96 78 L46 78 Q30 78 30 66 Z" fill="${tone}"/>
      <path d="M100 44 Q104 24 112 14 L130 26 Q134 32 128 36 L118 36 Q114 46 112 56 Z" fill="${tone}"/>
      <path d="M104 18 Q100 30 98 44" stroke="#3f3529" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M110 14 L112 6 L116 14" fill="${tone}" stroke="#3f3529" stroke-opacity="0.4"/>
      <circle cx="118" cy="22" r="2.6" fill="#1f1a16"/>
      <path d="M30 48 Q16 54 18 76" stroke="#3f3529" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
  }
  function pig(flip = false) {
    return `<g ${flip ? 'transform="translate(140 0) scale(-1 1)"' : ''}>${shadow(70, 104, 46, 5)}
      <path d="M44 82 L44 102 M58 84 L58 102 M88 84 L88 102 M100 82 L100 102" stroke="#d99a96" stroke-width="9" stroke-linecap="round"/>
      <path d="M26 62 Q26 36 60 34 L92 34 Q122 36 120 64 Q118 90 88 90 L56 90 Q26 90 26 62 Z" fill="#efb8b2" stroke="#b97a76" stroke-width="2"/>
      <path d="M104 40 Q112 30 118 36 Q116 46 108 48 Z" fill="#e2a19c"/>
      <ellipse cx="122" cy="62" rx="9" ry="11" fill="#e2a19c" stroke="#b97a76" stroke-width="2"/>
      <circle cx="120" cy="59" r="1.8" fill="#8a4a46"/><circle cx="120" cy="66" r="1.8" fill="#8a4a46"/>
      <circle cx="108" cy="52" r="2.6" fill="#3f3529"/>
      <path d="M26 56 Q16 52 18 44 Q22 40 24 48" stroke="#b97a76" stroke-width="2.5" fill="none"/></g>`;
  }
  function duck(flip = false) {
    return `<g ${flip ? 'transform="translate(140 0) scale(-1 1)"' : ''}>
      <path d="M14 86 Q40 80 70 86 Q100 92 126 86" stroke="#8fb0c4" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M26 64 Q24 46 46 44 L80 46 Q86 30 98 26 Q114 24 116 38 Q116 46 108 50 Q104 60 104 66 Q100 84 70 84 L46 84 Q26 82 26 64 Z" fill="#7a6a4e" stroke="#4a3f2e" stroke-width="2"/>
      <path d="M86 32 Q98 22 112 30 Q110 44 100 48 Q92 46 86 40 Z" fill="#3f6a4a"/>
      <path d="M112 36 L128 40 L112 44 Z" fill="#e0a23a"/>
      <circle cx="104" cy="34" r="2.6" fill="#1f1a16"/>
      <path d="M40 58 Q60 52 82 62 Q64 72 44 68 Z" fill="#5e5038"/></g>`;
  }

  // A wooden dish, empty, seen at a slight angle (2.2b). 240 by 120.
  function woodDish() {
    return `${shadow(120, 108, 108, 9)}
      <path d="M14 46 Q22 106 120 106 Q218 106 226 46 Z" fill="url(#ka-wood)" stroke="#7a5233" stroke-opacity="0.5" stroke-width="2"/>
      <ellipse cx="120" cy="46" rx="106" ry="28" fill="#c79a66" stroke="#7a5233" stroke-opacity="0.5" stroke-width="2"/>
      <ellipse cx="120" cy="50" rx="92" ry="20" fill="#a8774a"/>
      <path d="M40 44 Q120 18 200 44" stroke="#fff" stroke-opacity="0.3" stroke-width="3" fill="none"/>`;
  }


  // An open egg carton, two rows of six cups, seen from above at a slight angle (3.1b). 640 by 300.
  // Each cup has class cup and data-row, so Count with me can light one row.
  function eggCarton() {
    const cups = [];
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 6; c += 1) {
        const cx = 90 + c * 92, cy = 92 + r * 104;
        cups.push(`<g class="cup count-item" data-row="${r}" aria-label="cup">
          <ellipse cx="${cx}" cy="${cy}" rx="40" ry="38" fill="#cdbfa6"/>
          <ellipse cx="${cx}" cy="${cy + 3}" rx="33" ry="31" fill="#b8a888"/>
          <ellipse cx="${cx - 6}" cy="${cy - 6}" rx="16" ry="12" fill="#d8ccb4" fill-opacity="0.7"/></g>`);
      }
    }
    return `${shadow(320, 284, 300, 12)}
      <rect x="20" y="30" width="600" height="244" rx="26" fill="#ddd2bd" stroke="#a99a7d" stroke-width="3"/>
      <path d="M44 148 H596" stroke="#bfb196" stroke-width="5"/>
      ${cups.join('')}`;
  }

  // A month page of a calendar, with one week lit for counting (3.2b). 720 by 500. The lit week's seven
  // day squares are .day.
  function calendarWeek() {
    const rows = 5, firstDay = 3, lit = 1;
    const cells = [];
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const date = r * 7 + c - firstDay + 1;
        const x = 30 + c * 94, y = 96 + r * 78;
        const real = date >= 1 && date <= 31;
        const inWeek = r === lit;
        cells.push(`<g class="${inWeek ? 'day count-item' : 'date'}"${inWeek ? ` aria-label="day ${c + 1}"` : ''}>
          <rect x="${x}" y="${y}" width="88" height="72" rx="5" fill="${inWeek ? '#fff8e6' : '#fffdf6'}" stroke="${inWeek ? '#c9a36a' : '#d8ccb4'}" stroke-width="${inWeek ? 3 : 2}"/>
          ${real ? text(x + 74, y + 26, 20, date, { anchor: 'end', fill: inWeek ? '#5a4a36' : '#a89a84' }) : ''}</g>`);
      }
    }
    return `<rect x="16" y="20" width="688" height="470" rx="12" fill="#f3ead9" stroke="#bda98a" stroke-width="2.5"/>
      <rect x="16" y="20" width="688" height="60" rx="12" fill="#b9705a"/><rect x="16" y="60" width="688" height="20" fill="#b9705a"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${74 + i * 94}" cy="50" r="7" fill="#f3ead9" fill-opacity="0.85"/>`).join('')}
      <rect x="22" y="${96 + lit * 78 - 6}" width="676" height="84" rx="10" fill="#f1d796" fill-opacity="0.45"/>
      ${cells.join('')}`;
  }

  // A stop sign: a red octagon with a white rim, on a post (3.3b). 400 by 400. Each side is a .side line.
  function stopSign() {
    const R = 150, cx = 200, cy = 180;
    const corner = i => [cx + R * Math.cos((i * 45 + 22.5) * Math.PI / 180), cy + R * Math.sin((i * 45 + 22.5) * Math.PI / 180)];
    const pts = Array.from({ length: 8 }, (_, i) => corner(i));
    const inner = Array.from({ length: 8 }, (_, i) => [cx + (R - 14) * Math.cos((i * 45 + 22.5) * Math.PI / 180), cy + (R - 14) * Math.sin((i * 45 + 22.5) * Math.PI / 180)]);
    const sides = pts.map((p, i) => {
      const q = pts[(i + 1) % 8];
      return `<line class="side count-item" x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(q[0])}" y2="${n(q[1])}" stroke="#7a1f18" stroke-width="9" stroke-linecap="round" aria-label="side"/>`;
    }).join('');
    return `<rect x="190" y="300" width="20" height="100" fill="#9b9b94"/>
      <polygon points="${pts.map(p => p.map(n).join(',')).join(' ')}" fill="#fbf7ee"/>
      <polygon points="${inner.map(p => p.map(n).join(',')).join(' ')}" fill="#c4372c"/>
      ${sides}`;
  }

  // A tic-tac-toe grid drawn in pencil on paper (3.4b). 360 by 360. Each of the nine boxes is a .square.
  function ticTacToe() {
    const squares = Array.from({ length: 9 }, (_, i) => {
      const x = 40 + (i % 3) * 96, y = 40 + Math.floor(i / 3) * 96;
      return `<rect class="square count-item" x="${x + 6}" y="${y + 6}" width="84" height="84" rx="6" fill="#fffdf6" aria-label="box"/>`;
    }).join('');
    return `<rect x="10" y="10" width="340" height="340" rx="6" fill="#fffdf6" stroke="#e0d6c4" stroke-width="2"/>
      ${squares}
      <path d="M136 36 Q138 180 135 324 M232 34 Q230 180 233 326 M36 136 Q180 133 324 137 M34 232 Q180 235 326 231"
        stroke="#4a4a50" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  }

  // A connecting block seen from above at a slight angle, in one of two colors (page 12). 100 by 100.
  function connectingBlock(tone = 0) {
    const [top, side, stud] = tone ? ['#7f9bb3', '#5f7c95', '#9cb5c9'] : ['#c7765e', '#a85c46', '#dc927b'];
    return `<path d="M14 40 L50 24 L86 40 L86 70 L50 86 L14 70 Z" fill="${side}"/>
      <path d="M14 40 L50 24 L86 40 L50 56 Z" fill="${top}"/>
      <path d="M50 56 L86 40 L86 70 L50 86 Z" fill="#000" fill-opacity="0.12"/>
      ${[[50, 30], [36, 40], [64, 40], [50, 49]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 2}" rx="7" ry="4" fill="${side}"/><ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${stud}"/>`).join('')}`;
  }

  // A one-row ten-frame drawn on the workbook sheet, with a thick line after the fifth box. Returns the
  // markup and each box's center.
  function sheetFrame(x, y, cell) {
    const centers = Array.from({ length: 10 }, (_, i) => [x + (i + 0.5) * cell, y + cell / 2]);
    const html = `<rect x="${x}" y="${y}" width="${cell * 10}" height="${cell}" fill="#fffdf6" stroke="#5f554a" stroke-width="2"/>
      ${Array.from({ length: 9 }, (_, i) => `<line x1="${x + (i + 1) * cell}" y1="${y}" x2="${x + (i + 1) * cell}" y2="${y + cell}" stroke="#5f554a" stroke-width="${i === 4 ? 6 : 2}"/>`).join('')}`;
    return { html, centers };
  }

  Object.assign(KMArt, { eggCarton, calendarWeek, stopSign, ticTacToe, connectingBlock, sheetFrame });


  // A crab seen from above, with up to five legs on each side (4.1b). 520 by 340. Legs are .leg, with
  // data-side 0 (left) or 1 (right), front to back.
  // A crab whose ten legs she adds, five on each side (4.1b). As in the Guide, there are no extra claws: the
  // top leg on each side curves up like an arm and ends in a small pincer, so every limb is one of the ten.
  // 520 by 340.
  function crab(left = 0, right = 0) {
    const leg = (side, i) => {
      const sx = side ? 1 : -1;
      const X = v => 260 + sx * v;
      if (i === 0) {
        return `<g class="leg count-item" data-side="${side}" aria-label="leg">
          <path d="M${X(112)} 138 Q${X(176)} 116 ${X(184)} 70" stroke="#c4553a" stroke-width="14" stroke-linecap="round" fill="none"/>
          <path d="M${X(184)} 74 Q${X(168)} 40 ${X(184)} 26 Q${X(196)} 46 ${X(190)} 60 Q${X(212)} 40 ${X(222)} 52 Q${X(214)} 78 ${X(184)} 74 Z"
            fill="#d6654a" stroke="#9a3d27" stroke-width="3" stroke-linejoin="round"/></g>`;
      }
      const y = 162 + (i - 1) * 34;
      const x0 = X(124), x1 = X(192), x2 = X(222);
      return `<path class="leg count-item" data-side="${side}" d="M${x0} ${y} Q${x1} ${y - 24} ${x2} ${y + 18 + i * 6}"
        stroke="#c4553a" stroke-width="13" stroke-linecap="round" fill="none" aria-label="leg"/>`;
    };
    const legs = [...Array.from({ length: left }, (_, i) => leg(0, i)), ...Array.from({ length: right }, (_, i) => leg(1, i))].join('');
    return `${shadow(260, 300, 200, 18)}${legs}
      <ellipse cx="260" cy="196" rx="138" ry="96" fill="#d6654a" stroke="#9a3d27" stroke-width="4"/>
      <ellipse cx="240" cy="168" rx="80" ry="40" fill="#e98c6c" fill-opacity="0.55"/>
      <path d="M226 116 L220 90 M294 116 L300 90" stroke="#9a3d27" stroke-width="5" stroke-linecap="round"/>
      <circle cx="220" cy="86" r="10" fill="#fbf7ee" stroke="#3f3529" stroke-width="2"/><circle cx="221" cy="86" r="5" fill="#1f1a16"/>
      <circle cx="300" cy="86" r="10" fill="#fbf7ee" stroke="#3f3529" stroke-width="2"/><circle cx="301" cy="86" r="5" fill="#1f1a16"/>
      <path d="M238 220 Q260 236 282 220" stroke="#9a3d27" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }

  // A pompom: a soft fuzzy ball (page 14). 100 by 100.
  function pompom(tone = 0) {
    const [fill, edge] = [['#e07a8f', '#b9566b'], ['#e9b44c', '#c08d2a'], ['#7fa8c9', '#5a84a6']][tone % 3];
    const fuzz = Array.from({ length: 22 }, (_, i) => {
      const a = i / 22 * Math.PI * 2;
      return `${n(50 + Math.cos(a) * 38)},${n(50 + Math.sin(a) * 38)} ${n(50 + Math.cos(a + 0.14) * 43)},${n(50 + Math.sin(a + 0.14) * 43)}`;
    }).join(' ');
    return `<polygon points="${fuzz}" fill="${fill}" stroke="${edge}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="34" fill="${fill}"/><circle cx="40" cy="40" r="14" fill="#fff" fill-opacity="0.25"/>`;
  }

  // A sewing button with four holes, in one of two colors (page 15). 100 by 100.
  function sewingButton(tone = 0) {
    const [fill, edge] = tone ? ['#c7765e', '#8f4a36'] : ['#8fb0c4', '#5a7d93'];
    return `<circle cx="50" cy="50" r="40" fill="${fill}" stroke="${edge}" stroke-width="3"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="${edge}" stroke-opacity="0.5" stroke-width="2"/>
      ${[[41, 41], [59, 41], [41, 59], [59, 59]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${edge}"/>`).join('')}`;
  }

  // A butterfly outline for the dot-to-dot (page 13): the body and antennae are drawn; the wings are the dots.
  function butterflyBody(cx, cy) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="70" fill="#6b5a48"/>
      <circle cx="${cx}" cy="${cy - 80}" r="14" fill="#6b5a48"/>
      <path d="M${cx - 4} ${cy - 92} Q${cx - 30} ${cy - 140} ${cx - 48} ${cy - 142} M${cx + 4} ${cy - 92} Q${cx + 30} ${cy - 140} ${cx + 48} ${cy - 142}" stroke="#6b5a48" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="${cx - 48}" cy="${cy - 142}" r="6" fill="#6b5a48"/><circle cx="${cx + 48}" cy="${cy - 142}" r="6" fill="#6b5a48"/>`;
  }

  Object.assign(KMArt, { crab, pompom, sewingButton, butterflyBody });

  // The skin gradient joins KMArt's shared defs, so each hand doesn't repeat it.
  const baseInstall = KMArt.install;
  KMArt.install = () => {
    baseInstall();
    if (!document.querySelector('.ka-defs2')) {
      document.body.insertAdjacentHTML('afterbegin', `<svg class="ka-defs2" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute"><defs>${skin}</defs></svg>`);
    }
  };

  Object.assign(KMArt, { hand, centsCard, mapleLeaf, hen, horse, pig, duck, woodDish });
})();
