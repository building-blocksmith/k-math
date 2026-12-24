/* The Unit 7 workbook pages (81 to 88), in the same form as pages.js. Lengths, orders and answers are the
   book's (Guide answer keys, pp. 287 and 300); the drawings and layouts are our own. On the measuring pages
   (81 to 84) one inch is IN = 120 of the sheet's units, and things are drawn to their true length in inches,
   so squares (1 inch) and clips (1.25 inches) measure them right. KMArt7 holds the drawings, which Week 22's
   screens use too. */
const KMArt7 = (() => {
  const n = v => +(+v).toFixed(1);
  const at = (x, y, s, inner, extra = '') => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})"${extra}>${inner}</g>`;
  const LINE = 'stroke="#4a4038" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';

  // --- Animals, each drawn standing on the ground at (0, 0), about 100 units tall unless said ---
  const animals = {
    // A big shaggy dog, sitting, tongue out. 120 tall, 110 wide.
    dog: () => `<ellipse cx="0" cy="-2" rx="52" ry="6" fill="#5a432d" opacity="0.12"/>
      <path d="M-30 0 Q-40 -40 -26 -70 Q-6 -84 18 -70 Q44 -50 44 -20 Q46 0 30 0 Z" fill="#c8935a" ${LINE}/>
      <path d="M40 -8 Q60 -14 58 -36" fill="none" stroke="#b07b45" stroke-width="9" stroke-linecap="round"/>
      <rect x="-26" y="-48" width="13" height="48" rx="6" fill="#c8935a" ${LINE}/><rect x="-8" y="-48" width="13" height="48" rx="6" fill="#c8935a" ${LINE}/>
      <circle cx="-10" cy="-92" r="27" fill="#c8935a" ${LINE}/>
      <path d="M-34 -104 Q-46 -86 -38 -66 Q-28 -72 -28 -96 Z M14 -106 Q26 -90 18 -68 Q8 -74 8 -98 Z" fill="#8f5f33" ${LINE}/>
      <ellipse cx="-12" cy="-80" rx="15" ry="11" fill="#ecd3ae" ${LINE}/><ellipse cx="-12" cy="-88" rx="5" ry="3.6" fill="#3f3529"/>
      <path d="M-15 -72 Q-13 -60 -7 -63 Q-5 -68 -8 -71" fill="#e58fb0" stroke="#b9607f" stroke-width="1.5"/>
      <circle cx="-21" cy="-100" r="3" fill="#3f3529"/><circle cx="-2" cy="-100" r="3" fill="#3f3529"/>
      <path d="M-20 -40 l4 6 M-2 -56 l3 6 M12 -40 l4 6 M24 -60 l4 5" stroke="#9c6a3c" stroke-width="2" stroke-linecap="round"/>`,
    // A guinea pig, lying down. 30 tall, 50 wide.
    guineaPig: () => `<ellipse cx="0" cy="-1" rx="26" ry="3" fill="#5a432d" opacity="0.12"/>
      <path d="M-24 0 Q-28 -26 -4 -30 Q20 -32 26 -14 Q28 0 18 0 Z" fill="#e4c193" ${LINE}/>
      <path d="M-6 -30 Q4 -18 -2 0 L-24 0 Q-28 -26 -6 -30 Z" fill="#8a5a36" opacity="0.85"/>
      <circle cx="18" cy="-18" r="2.4" fill="#3f3529"/><path d="M14 -28 q4 -4 8 0" fill="#d9a77a" stroke="#4a4038" stroke-width="1.5"/>
      <path d="M25 -10 l6 -1 M25 -8 l6 2" stroke="#4a4038" stroke-width="1"/>`,
    // A small tabby kitten, sitting. 50 tall.
    kitten: () => `<ellipse cx="0" cy="-1" rx="22" ry="3" fill="#5a432d" opacity="0.12"/>
      <path d="M14 -4 Q30 -6 28 -22" fill="none" stroke="#d39b5c" stroke-width="5" stroke-linecap="round"/>
      <path d="M-16 0 Q-20 -24 -8 -32 Q8 -36 14 -22 Q18 -4 12 0 Z" fill="#e2ab6a" ${LINE}/>
      <circle cx="0" cy="-40" r="13" fill="#e2ab6a" ${LINE}/>
      <path d="M-11 -47 L-12 -58 L-4 -52 Z M5 -52 L12 -58 L11 -47 Z" fill="#e2ab6a" ${LINE}/>
      <path d="M-6 -30 Q0 -20 -2 -12 M6 -30 Q4 -20 6 -10 M-12 -16 Q-4 -18 -2 -12" stroke="#b9783d" stroke-width="2" fill="none"/>
      <circle cx="-5" cy="-41" r="1.8" fill="#3f3529"/><circle cx="5" cy="-41" r="1.8" fill="#3f3529"/>
      <path d="M-1.5 -36 l1.5 1.5 l1.5 -1.5" stroke="#4a4038" stroke-width="1.2" fill="none"/>`,
    // A big dark grown cat, sitting tall. 110 tall.
    cat: () => `<ellipse cx="0" cy="-2" rx="40" ry="5" fill="#5a432d" opacity="0.12"/>
      <path d="M26 -8 Q56 -10 52 -50" fill="none" stroke="#3f4650" stroke-width="10" stroke-linecap="round"/>
      <path d="M-32 0 Q-40 -50 -18 -70 Q10 -80 26 -56 Q38 -20 28 0 Z" fill="#535c68" ${LINE}/>
      <circle cx="-2" cy="-86" r="24" fill="#535c68" ${LINE}/>
      <path d="M-22 -98 L-24 -120 L-8 -106 Z M4 -106 L20 -120 L18 -98 Z" fill="#535c68" ${LINE}/>
      <path d="M-18 0 V-30 M2 0 V-30" stroke="#4a4038" stroke-width="2"/>
      <ellipse cx="-10" cy="-88" rx="3" ry="4" fill="#e8d36a"/><ellipse cx="6" cy="-88" rx="3" ry="4" fill="#e8d36a"/>
      <path d="M-4 -78 l2 2 l2 -2" stroke="#d9a0a0" stroke-width="2" fill="none"/>
      <path d="M-14 -76 l-14 -2 M-14 -74 l-14 3 M8 -76 l14 -2 M8 -74 l14 3" stroke="#c9ccd1" stroke-width="1"/>`,
    // A hamster, standing on its back legs. 40 tall.
    hamster: () => `<ellipse cx="0" cy="-1" rx="16" ry="3" fill="#5a432d" opacity="0.12"/>
      <ellipse cx="0" cy="-18" rx="14" ry="18" fill="#e9b77a" ${LINE}/>
      <ellipse cx="0" cy="-14" rx="8" ry="11" fill="#f7e6cc"/>
      <circle cx="0" cy="-36" r="10" fill="#e9b77a" ${LINE}/>
      <circle cx="-8" cy="-44" r="3.5" fill="#e9b77a" ${LINE}/><circle cx="8" cy="-44" r="3.5" fill="#e9b77a" ${LINE}/>
      <circle cx="-3.5" cy="-37" r="1.6" fill="#3f3529"/><circle cx="3.5" cy="-37" r="1.6" fill="#3f3529"/>
      <path d="M-6 -24 q2 4 4 2 M6 -24 q-2 4 -4 2" stroke="#4a4038" stroke-width="1.6" fill="none"/>`,
    // A white rabbit, sitting up, long ears. 80 tall.
    rabbit: () => `<ellipse cx="0" cy="-1" rx="28" ry="4" fill="#5a432d" opacity="0.12"/>
      <circle cx="22" cy="-12" r="7" fill="#fbf7ee" ${LINE}/>
      <path d="M-20 0 Q-26 -34 -4 -42 Q20 -44 24 -20 Q26 0 16 0 Z" fill="#fbf7ee" ${LINE}/>
      <circle cx="-6" cy="-52" r="14" fill="#fbf7ee" ${LINE}/>
      <path d="M-12 -62 Q-20 -86 -12 -92 Q-4 -86 -6 -64 Z M0 -64 Q4 -90 12 -90 Q16 -82 4 -62 Z" fill="#fbf7ee" ${LINE}/>
      <path d="M-11 -66 Q-15 -82 -12 -86 M3 -66 Q8 -82 10 -84" stroke="#e9b2be" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="-11" cy="-53" r="2" fill="#3f3529"/><circle cx="-18" cy="-48" r="2" fill="#e58fb0"/>`,
    // A turtle, walking, with a big dark domed shell. 50 tall, 120 wide.
    turtle: () => `<ellipse cx="0" cy="-1" rx="56" ry="5" fill="#5a432d" opacity="0.12"/>
      <path d="M-36 0 V-14 M-16 0 V-12 M18 0 V-12 M36 0 V-14" stroke="#8aa05a" stroke-width="11" stroke-linecap="round"/>
      <path d="M44 -20 Q66 -34 62 -14 Q58 -6 44 -10 Z" fill="#9db466" ${LINE}/><circle cx="56" cy="-20" r="2.2" fill="#3f3529"/>
      <path d="M-52 -12 Q-50 -56 0 -58 Q50 -56 52 -12 Z" fill="#4e6a3a" ${LINE}/>
      <path d="M-30 -14 L-22 -38 L0 -46 L22 -38 L30 -14 M-22 -38 L-44 -26 M22 -38 L44 -26 M0 -46 V-56" stroke="#7d9a5c" stroke-width="3" fill="none"/>
      <path d="M-52 -12 H52" stroke="#3b5229" stroke-width="5" stroke-linecap="round"/>
      <path d="M-56 -14 L-66 -10" stroke="#8aa05a" stroke-width="6" stroke-linecap="round"/>`,
    // A goldfish in a small round bowl of water. 54 tall.
    goldfish: () => `<ellipse cx="0" cy="-1" rx="24" ry="3" fill="#5a432d" opacity="0.12"/>
      <path d="M-14 -2 Q-30 -22 -20 -42 L20 -42 Q30 -22 14 -2 Z" fill="#d8eef2" stroke="#8fb7c0" stroke-width="2.5"/>
      <path d="M-24 -32 Q0 -28 24 -32 L20 -42 Q0 -40 -20 -42 Z" fill="#fff" opacity="0.4"/>
      <path d="M-18 -46 Q0 -50 18 -46 Q20 -42 18 -40 Q0 -44 -18 -40 Q-20 -42 -18 -46 Z" fill="#cfe5ea" stroke="#8fb7c0" stroke-width="2"/>
      <ellipse cx="0" cy="-20" rx="9" ry="6" fill="#ef8a35"/><path d="M8 -20 L15 -26 L15 -14 Z" fill="#ef8a35"/><circle cx="-4" cy="-21" r="1.4" fill="#3f3529"/>`,
  };

  // --- Containers, each standing on the ground at (0, 0), its size given ---
  const containers = {
    // A cup, short and a little flared, w wide and h tall.
    cup: (w, h, color) => `<path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${w * 0.38} 0 L${-w * 0.38} 0 Z" fill="${color}" ${LINE}/>
      <path d="M${w * 0.44} ${-h * 0.78} Q${w * 0.8} ${-h * 0.7} ${w * 0.42} ${-h * 0.3}" fill="none" stroke="#4a4038" stroke-width="${n(Math.max(3, w * 0.08))}"/>
      <path d="M${w * 0.44} ${-h * 0.78} Q${w * 0.8} ${-h * 0.7} ${w * 0.42} ${-h * 0.3}" fill="none" stroke="${color}" stroke-width="${n(Math.max(1.5, w * 0.05))}"/>
      <ellipse cx="0" cy="${-h}" rx="${w / 2}" ry="${n(w * 0.08)}" fill="#fffdf6" ${LINE}/>`,
    // A tumbler or glass: straight sides.
    glass: (w, h, color) => `<path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${w * 0.44} 0 L${-w * 0.44} 0 Z" fill="${color}" ${LINE}/>
      <path d="M${-w * 0.3} ${-h * 0.86} L${-w * 0.26} ${-h * 0.14}" stroke="#fff" stroke-opacity="0.6" stroke-width="${n(Math.max(2, w * 0.07))}" stroke-linecap="round"/>
      <ellipse cx="0" cy="${-h}" rx="${w / 2}" ry="${n(w * 0.09)}" fill="#fffdf6" ${LINE}/>`,
    // A pail with a handle arching over it.
    pail: (w, h, color, handle = 0.7) => `<path d="M${-w * 0.42} ${-h} Q0 ${-h - w * handle * 1.1} ${w * 0.42} ${-h}" fill="none" stroke="#6f6a64" stroke-width="${n(Math.max(2.5, w * 0.04))}"/>
      <path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${w * 0.38} 0 L${-w * 0.38} 0 Z" fill="${color}" ${LINE}/>
      <path d="M${-w * 0.47} ${-h * 0.8} L${w * 0.47} ${-h * 0.8}" stroke="#4a4038" stroke-opacity="0.35" stroke-width="2.5"/>
      <ellipse cx="0" cy="${-h}" rx="${w / 2}" ry="${n(w * 0.1)}" fill="#5f5a55" ${LINE}/>`,
    // A bowl, wide and round-bottomed, with an optional band or flowers.
    bowl: (w, h, color, trim = '') => `<path d="M${-w / 2} ${-h} Q${-w / 2} 0 0 0 Q${w / 2} 0 ${w / 2} ${-h} Z" fill="${color}" ${LINE}/>
      ${trim === 'band' ? `<path d="M${-w * 0.47} ${-h * 0.66} Q0 ${-h * 0.52} ${w * 0.47} ${-h * 0.66}" stroke="#8a5a36" stroke-width="${n(Math.max(3, h * 0.12))}" fill="none"/>` : ''}
      ${trim === 'flowers' ? [-0.25, 0, 0.25].map(f => `<circle cx="${n(w * f)}" cy="${n(-h * 0.55)}" r="${n(h * 0.09)}" fill="#fff"/><circle cx="${n(w * f)}" cy="${n(-h * 0.55)}" r="${n(h * 0.035)}" fill="#f0c531"/>`).join('') : ''}
      <ellipse cx="0" cy="${-h}" rx="${w / 2}" ry="${n(Math.max(3, h * 0.14))}" fill="#fffdf6" ${LINE}/>`,
    // A pot: a lid and either two loop handles or one long handle.
    pot: (w, h, color, { lid = true, handles = 'two' } = {}) => `${handles === 'long'
      ? `<path d="M${w * 0.48} ${-h * 0.82} L${w * 1.25} ${-h * 1.02}" stroke="#4a4038" stroke-width="${n(Math.max(6, h * 0.16))}" stroke-linecap="round"/><path d="M${w * 0.48} ${-h * 0.82} L${w * 1.25} ${-h * 1.02}" stroke="${color}" stroke-width="${n(Math.max(3, h * 0.1))}" stroke-linecap="round"/>`
      : handles === 'two' ? `<path d="M${-w * 0.5} ${-h * 0.8} q${-w * 0.14} 0 ${-w * 0.14} ${h * 0.16} q0 ${h * 0.12} ${w * 0.12} ${h * 0.1} M${w * 0.5} ${-h * 0.8} q${w * 0.14} 0 ${w * 0.14} ${h * 0.16} q0 ${h * 0.12} ${-w * 0.12} ${h * 0.1}" fill="none" stroke="#4a4038" stroke-width="${n(Math.max(3, w * 0.035))}"/>` : ''}
      <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="${n(w * 0.06)}" fill="${color}" ${LINE}/>
      <path d="M${-w * 0.36} ${-h * 0.84} V${-h * 0.18}" stroke="#fff" stroke-opacity="0.45" stroke-width="${n(Math.max(2, w * 0.05))}" stroke-linecap="round"/>
      ${lid ? `<path d="M${-w * 0.53} ${-h} Q0 ${-h - h * 0.3} ${w * 0.53} ${-h} Z" fill="${color}" ${LINE}/><circle cx="0" cy="${n(-h - h * 0.2)}" r="${n(Math.max(3, w * 0.05))}" fill="#4a4038"/>` : `<ellipse cx="0" cy="${-h}" rx="${w / 2}" ry="${n(w * 0.08)}" fill="#fffdf6" ${LINE}/>`}`,
    // A tall canister with a lid and knob, or a side handle.
    canister: (w, h, color, { lidColor = '#3d6fc0', side = false } = {}) => `${side ? `<path d="M${w * 0.5} ${-h * 0.8} q${w * 0.3} 0 ${w * 0.3} ${h * 0.25} q0 ${h * 0.25} ${-w * 0.3} ${h * 0.25}" fill="none" stroke="#4a4038" stroke-width="${n(Math.max(3, w * 0.07))}"/>` : ''}
      <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="${n(w * 0.08)}" fill="${color}" ${LINE}/>
      <path d="M${-w * 0.3} ${-h * 0.82} V${-h * 0.18}" stroke="#fff" stroke-opacity="0.5" stroke-width="${n(Math.max(2, w * 0.07))}" stroke-linecap="round"/>
      <rect x="${-w * 0.54}" y="${n(-h - h * 0.1)}" width="${n(w * 1.08)}" height="${n(h * 0.12)}" rx="3" fill="${lidColor}" ${LINE}/>
      <circle cx="0" cy="${n(-h - h * 0.14)}" r="${n(Math.max(3, w * 0.07))}" fill="${lidColor}" ${LINE}/>`,
  };

  // --- Measuring pages ---
  // A ribbon from x = 0 to len, centered on y = 0: a swallowtail at the left, a square-cut right end.
  function ribbon(len, color, edge) {
    const h = 44;
    return `<path d="M0 ${-h / 2} Q${len * 0.25} ${-h / 2 - 4} ${len * 0.5} ${-h / 2} T${len} ${-h / 2} L${len} ${h / 2} Q${len * 0.75} ${h / 2 + 4} ${len * 0.5} ${h / 2} T0 ${h / 2} L16 0 Z"
      fill="${color}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M22 ${-h / 2 + 7} Q${len * 0.5} ${-h / 2 + 3} ${len - 6} ${-h / 2 + 7}" stroke="#fff" stroke-opacity="0.45" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  // Animals lying along a level line, tail at x = 0, head at x = len, their bottom at y = 0.
  const longAnimals = {
    worm: len => `<path d="M6 -14 Q${len * 0.12} -26 ${len * 0.25} -14 T${len * 0.5} -14 T${len * 0.75} -14 T${len - 16} -16" fill="none" stroke="#c99a9a" stroke-width="22" stroke-linecap="round"/>
      <path d="M6 -14 Q${len * 0.12} -26 ${len * 0.25} -14 T${len * 0.5} -14 T${len * 0.75} -14 T${len - 16} -16" fill="none" stroke="#dbb2ae" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 18"/>
      <circle cx="${len - 12}" cy="-18" r="12" fill="#c99a9a"/><circle cx="${len - 8}" cy="-21" r="2.6" fill="#3f3529"/>
      <path d="M${len * 0.6} -26 v24 M${len * 0.63} -26 v24" stroke="#b27f80" stroke-width="2"/>`,
    grasshopper: len => `<path d="M${len * 0.36} -26 L${len * 0.12} -60 L${len * 0.02} -4" fill="none" stroke="#5f8f3a" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
      <ellipse cx="${len * 0.48}" cy="-26" rx="${len * 0.4}" ry="15" fill="#7cb24a" ${LINE}/>
      <path d="M${len * 0.6} -14 L${len * 0.58} -2 M${len * 0.74} -14 L${len * 0.78} -2" stroke="#5f8f3a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="${len * 0.88}" cy="-30" r="14" fill="#7cb24a" ${LINE}/><circle cx="${len * 0.92}" cy="-34" r="3" fill="#3f3529"/>
      <path d="M${len * 0.9} -42 Q${len * 0.96} -80 ${len} -76 M${len * 0.86} -42 Q${len * 0.88} -78 ${len * 0.95} -82" stroke="#4a4038" stroke-width="2" fill="none"/>
      <path d="M${len * 0.2} -32 Q${len * 0.48} -46 ${len * 0.76} -30" stroke="#5f8f3a" stroke-width="4" fill="none"/>`,
    caterpillar: len => {
      const k = 6, r = len / (k * 2);
      let s = '';
      for (let i = 0; i < k; i += 1) s += `<circle cx="${n(r + i * 2 * r * 0.98)}" cy="${n(-r * 1.1)}" r="${n(r * 1.12)}" fill="${i % 2 ? '#e8892f' : '#8a5a36'}" ${LINE}/>`;
      return `${s}<circle cx="${n(len - r * 0.95)}" cy="${n(-r * 1.3)}" r="${n(r * 1.15)}" fill="#8a5a36" ${LINE}/>
        <circle cx="${n(len - r * 0.6)}" cy="${n(-r * 1.5)}" r="3" fill="#fbf7ee"/>
        <path d="M${n(len - r)} ${n(-r * 2.3)} q-4 -16 -12 -16 M${n(len - r * 0.5)} ${n(-r * 2.3)} q4 -16 10 -18" stroke="#4a4038" stroke-width="2" fill="none"/>`;
    },
    inchworm: len => `<path d="M4 -6 Q${len * 0.18} -6 ${len * 0.3} -30 Q${len * 0.5} -66 ${len * 0.7} -30 Q${len * 0.82} -6 ${len - 10} -8" fill="none" stroke="#a9cf6a" stroke-width="16" stroke-linecap="round"/>
      <circle cx="${len - 9}" cy="-10" r="9" fill="#a9cf6a"/><circle cx="${len - 6}" cy="-12" r="2" fill="#3f3529"/>`,
  };
  // A bare twig from (0, 0) to (len, 0), knobbly, with a few bark lines.
  function stick(len) {
    return `<path d="M0 0 L${len} 0" stroke="#6f5a48" stroke-width="20" stroke-linecap="round"/>
      <path d="M0 0 L${len} 0" stroke="#8d7562" stroke-width="13" stroke-linecap="round"/>
      <path d="M${len * 0.3} -6 L${len * 0.36} -24 M${len * 0.7} 6 L${len * 0.76} 20" stroke="#6f5a48" stroke-width="7" stroke-linecap="round"/>
      ${[0.15, 0.45, 0.6, 0.85].map(f => `<path d="M${n(len * f)} -4 q10 2 18 0" stroke="#5c4a3b" stroke-width="2" fill="none"/>`).join('')}
      <circle cx="${len * 0.52}" cy="-2" r="6" fill="#6f5a48"/>`;
  }
  // Paper cut-outs, standing on the floor at (0, 0), height h.
  const cutouts = {
    girl: h => { const s = h / 200; return `<g transform="scale(${n(s)})">
      <path d="M-12 -62 L-22 0 L-10 0 L-2 -60 Z M12 -62 L22 0 L10 0 L2 -60 Z" fill="#8a5bb0"/>
      <path d="M-20 -130 L-48 -74 L-40 -70 L-14 -112 Z M20 -130 L48 -74 L40 -70 L14 -112 Z" fill="#8a5bb0"/>
      <path d="M-22 -134 Q0 -142 22 -134 L44 -56 Q0 -44 -44 -56 Z" fill="#8a5bb0"/>
      <rect x="-7" y="-150" width="14" height="18" fill="#8a5bb0"/>
      <path d="M-30 -160 Q-32 -200 0 -200 Q32 -200 30 -160 Q30 -146 20 -144 L-20 -144 Q-30 -146 -30 -160 Z" fill="#8a5bb0"/></g>`; },
    bear: h => { const s = h / 120; return `<g transform="scale(${n(s)})">
      <ellipse cx="-24" cy="-10" rx="18" ry="11" fill="#6f9a52"/><ellipse cx="24" cy="-10" rx="18" ry="11" fill="#6f9a52"/>
      <ellipse cx="0" cy="-38" rx="34" ry="34" fill="#6f9a52"/>
      <path d="M-30 -56 L-56 -48 L-52 -36 L-28 -40 Z M30 -56 L56 -48 L52 -36 L28 -40 Z" fill="#6f9a52"/>
      <circle cx="0" cy="-92" r="26" fill="#6f9a52"/><circle cx="-21" cy="-112" r="9" fill="#6f9a52"/><circle cx="21" cy="-112" r="9" fill="#6f9a52"/></g>`; },
    monster: h => { const s = h / 160; return `<g transform="scale(${n(s)})">
      <path d="M-20 -56 L-26 0 L-10 0 L-4 -56 Z M20 -56 L26 0 L10 0 L4 -56 Z" fill="#7fb6d6"/>
      <path d="M-26 -116 L-40 -50 L-30 -48 L-20 -100 Z M26 -116 L40 -50 L30 -48 L20 -100 Z" fill="#7fb6d6"/>
      <rect x="-26" y="-118" width="52" height="66" rx="6" fill="#7fb6d6"/>
      <rect x="-8" y="-126" width="16" height="10" fill="#7fb6d6"/><rect x="-14" y="-124" width="5" height="6" fill="#7fb6d6"/><rect x="9" y="-124" width="5" height="6" fill="#7fb6d6"/>
      <rect x="-22" y="-160" width="44" height="36" rx="3" fill="#7fb6d6"/></g>`; },
  };

  return { at, animals, containers, ribbon, longAnimals, stick, cutouts, LINE };
})();

(() => {
  const IN = 120;
  const { at, animals, containers } = KMArt7;
  const n = v => +(+v).toFixed(1);
  const rule = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#d9cdb8" stroke-width="2"/>`;
  const word = (x, y, text, size = 26) => `<text x="${x}" y="${y}" font-family="${KMArt.ROUND}" font-size="${size}" font-weight="600" fill="#6d6457">${text}</text>`;
  // A writing box with room for one number, 1 inch wide.
  const writeBox = { w: 104, h: 132 };
  // The example number on page 81, gray and dashed, to trace.
  function example(api, id, box, num) {
    const g = KMTrace.el('g', { class: 'example-number' });
    const h = Math.min(box.h, box.w * 1.4);
    KMTrace.faintGlyph(g, num, { x: box.x, y: box.y + (box.h - h) / 2, w: box.w, h });
    return g.innerHTML;
  }

  // Page 81 (21.1c): how many paper clips long is each ribbon? 2 (the example), 3, 1 and 4.
  const RIBBONS = [[2, '#ec9fb6', '#c4708b'], [3, '#f0a860', '#c47d39'], [1, '#8cc07a', '#5f9150'], [4, '#7fa7d8', '#4f78ad']];
  KMPages[81] = {
    page: 81, numbers: [11, 12, 13, 14, 15], writes: true, sheet: [1000, 760], label: 'four ribbons with paper clips under them',
    build(api) {
      RIBBONS.forEach(([clips, color, edge], row) => {
        const top = row * 190;
        if (row) api.art(rule(30, top, 970, top));
        const len = clips * 1.25 * IN;
        api.art(at(90, top + 62, 1, KMArt7.ribbon(len, color, edge)));
        for (let k = 0; k < clips; k += 1) api.art(at(90 + k * 1.25 * IN, top + 128, 3, KMMeasure.draw('clip', 50)));
        const box = { x: 800, y: top + (190 - writeBox.h) / 2, ...writeBox };
        api.box(`ribbon${row + 1}`, box, { answer: clips, write: true, dashed: row === 0 ? example(api, 'ex', box, 2) : '' });
      });
    },
    key: {},
  };

  // Squares on a page: a tray under the sheet, and measuring lines.
  function squaresPage(lines, more, supply = 12) {
    return KMMeasure.pageSquares({ lines, u: IN, supply, turn: more });
  }

  // Page 82 (21.2c): how long is each animal, in square blocks? Worm 5, grasshopper 2, caterpillar 3, inchworm 1.
  const LONG = [['worm', 5, 'an earthworm'], ['grasshopper', 2, 'a grasshopper'], ['caterpillar', 3, 'a caterpillar'], ['inchworm', 1, 'an inchworm']];
  const ROW82 = 230;
  KMPages[82] = {
    page: 82, numbers: [16, 17, 18, 19, 20], writes: true, sheet: [1000, ROW82 * 4], label: 'four small animals to measure with squares',
    build(api) {
      LONG.forEach(([name, len, label], row) => {
        const top = row * ROW82;
        if (row) api.art(rule(30, top, 970, top));
        const base = top + 82;
        api.target(name, { x: 40, y: base - 70, w: len * IN, h: 70 }, { html: at(40, base, 1, KMArt7.longAnimals[name](len * IN)), label });
        const box = { x: 720, y: top + (ROW82 - writeBox.h) / 2, ...writeBox };
        api.box(`${name}-blocks`, box, { answer: len, write: true });
        api.art(word(box.x + box.w + 12, box.y + box.h * 0.6, 'blocks'));
      });
    },
    extend: squaresPage(LONG.map(([name, len], row) => ({ id: name, start: { x: 40, y: row * ROW82 + 82 + 0.15 * IN - 2 }, length: len * IN, show: false }))),
    key: {},
  };

  // Page 83 (21.3c): how long is each stick? 5, 3, 6 and 4. Tapping a stick turns the page so it lies level.
  // Positions are the book's, in inches from the practice area's top left; each stick starts at its left end.
  // The tray holds 20 squares here, so all four sticks can stay measured for Check.
  const STICKS = [
    { id: 'top', from: [1.1, 0.6], to: [5.9, 0.3], len: 5, tag: [3.1, 1.45] },
    { id: 'left', from: [0.8, 4.8], to: [1.8, 2.0], len: 3, tag: [2.9, 3.6] },
    { id: 'right', from: [4.6, 0.75], to: [6.3, 6.2], len: 6, tag: [6.65, 3.0] },
    { id: 'bottom', from: [1.3, 6.7], to: [5.0, 6.0], len: 4, tag: [3.4, 5.45] },
  ];
  const OX = 20, OY = 50;
  const P = ([x, y]) => [OX + x * IN, OY + y * IN];
  STICKS.forEach(s => {
    const [x0, y0] = P(s.from), [x1, y1] = P(s.to);
    s.angle = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    s.start = { x: x0, y: y0 };
    const a = s.angle * Math.PI / 180;
    s.end = { x: x0 + Math.cos(a) * s.len * IN, y: y0 + Math.sin(a) * s.len * IN };
    s.mid = { x: (x0 + s.end.x) / 2, y: (y0 + s.end.y) / 2 };
  });
  KMPages[83] = {
    page: 83, numbers: [11, 12, 13, 14, 15], writes: true, sheet: [960, 980], label: 'four sticks with tags, to measure with squares',
    build(api) {
      STICKS.forEach(s => {
        const [tx, ty] = P(s.tag);
        const tag = { x: tx - 118, y: ty - 66, w: 236, h: 132 };
        // The string, from the stick to the tag's hole.
        const a = s.angle * Math.PI / 180;
        const tie = [s.start.x + Math.cos(a) * s.len * IN * 0.5, s.start.y + Math.sin(a) * s.len * IN * 0.5];
        const hole = [tag.x + 20, tag.y + tag.h / 2];
        api.art(`<path d="M${n(tie[0])} ${n(tie[1])} Q${n((tie[0] + hole[0]) / 2)} ${n((tie[1] + hole[1]) / 2 + 30)} ${n(hole[0])} ${n(hole[1])}" stroke="#b59f7c" stroke-width="2.5" fill="none"/>`);
        api.target(`stick-${s.id}`, { x: Math.min(s.start.x, s.end.x) - 12, y: Math.min(s.start.y, s.end.y) - 12, w: Math.abs(s.end.x - s.start.x) + 24, h: Math.abs(s.end.y - s.start.y) + 24 },
          { html: `<g transform="translate(${n(s.start.x)} ${n(s.start.y)}) rotate(${n(s.angle)})">${KMArt7.stick(s.len * IN)}</g>`, label: `a stick ${s.len} squares long` });
        api.art(`<path d="M${tag.x} ${tag.y + 20} L${tag.x + 30} ${tag.y} H${tag.x + tag.w} V${tag.y + tag.h} H${tag.x + 30} L${tag.x} ${tag.y + tag.h - 20} Z" fill="#f6ecd2" stroke="#c8b48c" stroke-width="2.5"/>
          <circle cx="${hole[0]}" cy="${hole[1]}" r="7" fill="#fffdf6" stroke="#c8b48c" stroke-width="2"/>`);
        const box = { x: tag.x + 42, y: tag.y + 4, w: 92, h: 124 };
        api.box(`stick-${s.id}-blocks`, box, { answer: s.len, write: true });
        api.art(word(box.x + box.w + 8, box.y + box.h * 0.62, 'blocks', 24));
      });
    },
    extend: squaresPage(STICKS.map(s => ({ id: s.id, start: s.start, angle: s.angle, length: s.len * IN, hidden: true })), ({ svg, tools, kit, d }) => {
      // A tap on a stick turns the practice sheet so that stick lies level; a second tap turns it back.
      let turned = null;
      // Squares on the other sticks rest faintly and let her write on the tags under them.
      const show = id => Object.values(tools.lines).forEach(line => {
        line.hidden = line.id !== id;
        line.g.style.display = line.hidden ? 'none' : '';
        line.list.forEach(u => u.g.classList.toggle('resting', line.id !== id));
      });
      tools.onLay(() => show(turned));
      function fit() {
        if (!turned) { svg.style.transform = ''; return; }
        const s = STICKS.find(t => t.id === turned);
        const a = -s.angle * Math.PI / 180;
        const w = svg.clientWidth, h = svg.clientHeight;
        const bw = Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a));
        const bh = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a));
        const scale = Math.min(1, w / bw, h / bh);
        svg.style.transform = `rotate(${n(-s.angle)}deg) scale(${n(scale)})`;
      }
      function turn(id) {
        turned = turned === id ? null : id;
        show(turned);
        fit();
        kit.sound.tap();
        kit.log({ event: 'page-turn', stick: turned });
      }
      // A tap on a stick turns the page; it leaves no line.
      STICKS.forEach(s => {
        const g = svg.querySelector(`.target[data-id="stick-${s.id}"]`);
        d.drag(g, { tap: () => turn(s.id), start() {}, move() {}, drop() {} });
      });
      svg.classList.add('turning-sheet');
      return {
        layout: fit,
        again() { turned = null; show(null); fit(); },
        api: { turn, get turned() { return turned; } },
      };
    }, 20),
    key: {},
  };

  // Page 84 (21.4c): how tall is each paper cut-out? Girl 5, bear 3, monster 4 (squares stack upward).
  const CUTS = [['girl', 5, 170, 'a paper girl'], ['bear', 3, 176, 'a paper teddy bear'], ['monster', 4, 150, 'a paper monster']];
  const FLOOR = 690;
  KMPages[84] = {
    page: 84, numbers: [16, 17, 18, 19, 20], writes: true, sheet: [960, 880], label: 'three paper cut-outs to measure with squares',
    build(api) {
      api.art(rule(320, 20, 320, 860) + rule(640, 20, 640, 860) + `<path d="M20 ${FLOOR} H940" stroke="#b9ab92" stroke-width="3"/>`);
      CUTS.forEach(([name, tall, wide, label], col) => {
        const x0 = col * 320, cx = x0 + 10 + wide / 2;
        const h = tall * IN;
        api.target(name, { x: cx - wide / 2, y: FLOOR - h, w: wide, h },
          { html: `<g transform="translate(${cx + 5} ${FLOOR + 3})" opacity="0.18">${KMArt7.cutouts[name](h)}</g><g transform="translate(${cx} ${FLOOR})" stroke="#3f3529" stroke-width="2">${KMArt7.cutouts[name](h)}</g>`, label });
        const box = { x: x0 + 70, y: FLOOR + 30, w: 92, h: 130 };
        api.box(`${name}-blocks`, box, { answer: tall, write: true });
        api.art(word(box.x + box.w + 10, box.y + box.h * 0.62, 'blocks'));
      });
    },
    extend: squaresPage(CUTS.map(([name, tall, wide], col) => ({ id: name, start: { x: col * 320 + 10 + wide + 6, y: FLOOR }, angle: -90, length: tall * IN, show: false }))),
    key: {},
  };

  // Page 85 (22.1c): circle the heavier animal, cross out the lighter, in each pair.
  const PAIRS85 = [
    [['dog', 1.5, 'a big dog'], ['guineaPig', 1.3, 'a guinea pig']],
    [['kitten', 1.6, 'a kitten'], ['cat', 1.45, 'a grown cat']],
    [['hamster', 1.6, 'a hamster'], ['rabbit', 1.6, 'a rabbit']],
    [['turtle', 1.5, 'a turtle'], ['goldfish', 1.7, 'a goldfish in a bowl']],
  ];
  // How wide and tall each animal is drawn, before scaling, from its ground point.
  const SIZE = { dog: [120, 124], guineaPig: [64, 34], kitten: [48, 62], cat: [100, 124], hamster: [36, 50], rabbit: [60, 96], turtle: [140, 62], goldfish: [56, 52] };
  function grid(api, pairs, draw, sizes) {
    api.art(rule(500, 20, 500, 740) + rule(20, 380, 980, 380));
    pairs.forEach((pair, i) => {
      const bx = (i % 2) * 500, by = Math.floor(i / 2) * 380;
      const ground = by + 320;
      api.art(`<path d="M${bx + 40} ${ground} H${bx + 460}" stroke="#d9cdb8" stroke-width="3"/>`);
      pair.forEach(([id, scale, label, ...rest], side) => {
        const [w, h] = sizes(id, rest);
        const cx = bx + (side ? 340 : 160);
        api.target(id, { x: cx - w * scale / 2, y: ground - h * scale, w: w * scale, h: h * scale }, { html: at(cx, ground, scale, draw(id, rest)), label });
      });
    });
  }
  KMPages[85] = {
    page: 85, numbers: [11, 12, 13, 14, 15], sheet: [1000, 760], label: 'four pairs of animals, one heavier and one lighter',
    build(api) { grid(api, PAIRS85, id => animals[id](), id => SIZE[id]); },
    key: { circle: ['dog', 'cat', 'rabbit', 'turtle'], cross: ['guineaPig', 'kitten', 'hamster', 'goldfish'] },
  };

  // Page 86 (22.2d): draw something heavy, and something light. No Check: many answers are right.
  KMPages[86] = {
    page: 86, numbers: [16, 17, 18, 19, 20], sheet: [1000, 760], label: 'two boxes to draw in: something heavy and something light',
    build(api) {
      // Small cues: a hand pushed low under a heavy weight, and a hand held high under a feather.
      api.box('heavy', { x: 40, y: 20, w: 920, h: 340 });
      api.art(`<g transform="translate(70 300) scale(0.55)" opacity="0.7">${KMMeasure.openHand(1)}</g><rect x="40" y="246" width="72" height="44" rx="6" fill="#8f877c" opacity="0.7"/>`);
      api.box('light', { x: 40, y: 400, w: 920, h: 340 });
      api.art(`<g transform="translate(70 470) scale(0.55)" opacity="0.7">${KMMeasure.openHand(1)}</g><path d="M50 452 Q70 420 106 424 Q86 436 50 452 Z M58 446 L96 428" fill="#f4efe4" stroke="#8f877c" stroke-width="2" opacity="0.8"/>`);
    },
    extend({ scene }) {
      const check = scene.querySelector('.practice-half .check-button');
      if (check) check.hidden = true;
      return {};
    },
    key: {},
  };

  // Page 87 (22.3c): circle the container that holds more, cross out the one that holds less, in each pair.
  const C = containers;
  const DRAW87 = {
    cup: () => C.cup(60, 56, '#7fa7d8'),
    tumbler: () => C.glass(110, 120, '#a58bc8'),
    saucepan: () => C.pot(70, 50, '#b9bfc6', { handles: 'long' }),
    stockpot: () => C.pot(130, 120, '#9aa3ad', { handles: 'two' }),
    shortGlass: () => C.glass(64, 64, '#f2e3a0'),
    tallGlass: () => C.glass(64, 140, '#b8d7ea'),
    bigPail: () => C.pail(120, 110, '#a77b52', 0.75),
    smallPail: () => C.pail(60, 54, '#7fa7d8', 0.6),
  };
  const SIZE87 = { cup: [80, 62], tumbler: [112, 132], saucepan: [160, 66], stockpot: [170, 158], shortGlass: [66, 72], tallGlass: [66, 148], bigPail: [122, 200], smallPail: [62, 94] };
  KMPages[87] = {
    page: 87, numbers: [11, 12, 13, 14, 15], sheet: [1000, 760], label: 'four pairs of containers, one holding more and one less',
    build(api) {
      grid(api, [
        [['cup', 1.3, 'a small cup'], ['tumbler', 1.3, 'a large glass']],
        [['saucepan', 1.2, 'a small saucepan'], ['stockpot', 1.3, 'a large stockpot']],
        [['shortGlass', 1.3, 'a short glass'], ['tallGlass', 1.3, 'a tall glass']],
        [['bigPail', 1.3, 'a large pail'], ['smallPail', 1.3, 'a small pail']],
      ], id => DRAW87[id](), id => SIZE87[id]);
    },
    key: { circle: ['tumbler', 'stockpot', 'tallGlass', 'bigPail'], cross: ['cup', 'saucepan', 'shortGlass', 'smallPail'] },
  };

  // Page 88 (22.4c): circle the container that holds the most, cross out the one that holds the least, in each row.
  const ROWS88 = [
    ['bowl', [
      [() => C.bowl(130, 70, '#7fb07a', 'flowers'), [132, 76], 'a medium green bowl'],
      [() => C.bowl(84, 32, '#7fa7d8'), [86, 36], 'a small shallow bowl'],
      [() => C.bowl(110, 58, '#f1e4c6', 'band'), [112, 64], 'a cream bowl with a brown band'],
      [() => C.bowl(190, 100, '#4fa3a0'), [192, 108], 'a large mixing bowl'],
    ]],
    ['pot', [
      [() => C.pot(150, 110, '#9cc3dc'), [190, 140], 'a big pot with two handles'],
      [() => C.pot(52, 34, '#9a6a44', { lid: false, handles: 'long' }), [112, 48], 'a small pan with a long handle'],
      [() => C.canister(70, 92, '#c9ced4', { lidColor: '#3d6fc0' }), [76, 108], 'a silver canister with a blue lid'],
      [() => C.pot(120, 56, '#9cc3dc', { lid: false }), [156, 64], 'a shallow pot with two handles'],
    ]],
    ['pail', [
      [() => C.canister(64, 120, '#9cc3dc', { lidColor: '#7fa7d8', side: true }), [96, 136], 'a tall canister with a handle'],
      [() => C.pail(76, 70, '#3d6fc0', 0.6), [78, 118], 'a small blue pail'],
      [() => C.pail(140, 128, '#8a5bb0', 0.7), [142, 236], 'a big purple bucket'],
      [() => C.pot(46, 40, '#c4d66a', { lid: false }), [62, 46], 'a tiny pail with two little handles'],
    ]],
  ];
  KMPages[88] = {
    page: 88, numbers: [16, 17, 18, 19, 20], sheet: [1000, 840], label: 'three rows of containers: bowls, pots and pails',
    build(api) {
      ROWS88.forEach(([kind, items], row) => {
        const top = row * 280, ground = top + 250;
        if (row) api.art(rule(30, top, 970, top));
        items.forEach(([draw, [w, h], label], i) => {
          const cx = 130 + i * 245;
          api.target(`${kind}${i + 1}`, { x: cx - w / 2, y: ground - h, w, h }, { html: at(cx, ground, 1, draw()), label });
        });
      });
    },
    key: { circle: ['bowl4', 'pot1', 'pail3'], cross: ['bowl2', 'pot2', 'pail4'] },
  };
})();
