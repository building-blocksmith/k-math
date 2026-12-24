/* Week 6: Shapes (Lessons 6.1 to 6.4). */
(() => {
  const R = KM.registry;
  const { triangle, hexagon, rect } = KM.strawShapes;
  const shape = KM.strawShape;

  // --- 6.1a Fast Fingers: away from the screen ---
  R['6.1a'] = { icon: 'fingers' };

  // --- The straws (6.1b, 6.2b, 6.3b, 6.4b) ---
  const strawPart = ({ shows, choices, actions, rounds = null, ...options }) => ({
    ...(rounds ? { amounts: { label: 'Shape', values: [0], sequence: rounds } } : {}),
    settings: [{ id: 'show', label: 'Show', choices, value: choices[0][0] }],
    actions,
    mount: (stage, kit, { settings }) => KM.straws(stage, kit, { shows, show: settings.show, ...options }),
  });
  const cutAction = { id: 'cut', label: 'Cut' };
  const cornerAction = { id: 'corner', label: 'Paper corner' };

  R['6.1b'] = strawPart({
    choices: [['triangle', 'Triangle'], ['hexagon', 'Hexagon'], ['rectangle', 'Rectangle'], ['free', 'Free']],
    actions: [cutAction],
    shows: {
      triangle: { straws: [triangle(2.4, 1.65)] },
      hexagon: { straws: [hexagon(2.4, 1.55)] },
      // Two whole straws for the long sides, two halves for the short ones.
      rectangle: { straws: [rect(2.4, 1.55, 1, 0.5)] },
      free: { straws: [], free: true },
    },
  });

  // 6.2b: three triangles and a square; the long side of the last triangle is a whole straw and a piece.
  R['6.2b'] = strawPart({
    choices: [['four', 'Four shapes'], ['free', 'Free']],
    actions: [cutAction],
    shows: {
      four: {
        groups: true, odd: 2,
        straws: [
          triangle(0.75, 1.5),
          shape(1.75, 1.5, [[0, -0.6], [0.2, 0.38], [-0.2, 0.38]]),
          rect(2.85, 1.5, 1, 1),
          shape(4.1, 1.5, [[-0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]], [null, null, [1, Math.SQRT2 - 1]]),
        ],
      },
      free: { straws: [], free: true },
    },
  });

  // 6.3b: three rectangles and a triangle; then shapes with no, two and four right angles, one per round.
  const rightAngleShapes = [
    [shape(2.4, 1.55, [[-0.65, -0.26], [0.35, -0.26], [0.65, 0.26], [-0.35, 0.26]])],
    [shape(2.4, 1.55, [[-0.5, -0.25], [0, -0.25], [0.5, 0.25], [-0.5, 0.25]])],
    [rect(2.4, 1.55, 1, 0.5)],
  ];
  R['6.3b'] = strawPart({
    choices: [['four', 'Four shapes'], ['right', 'Right angles'], ['free', 'Free']],
    actions: [cutAction, cornerAction],
    rounds: [0, 1, 2],
    rightMarks: true, corner: true,
    shows: {
      four: {
        groups: true, odd: 1,
        straws: [
          rect(0.65, 1.5, 1, 0.5),
          triangle(1.85, 1.55),
          rect(3.0, 1.5, 1, 1),
          rect(4.15, 1.5, 0.75, 1.5, [null, [1, 0.5], null, [0.5, 1]]),
        ],
      },
      right: { straws: round => rightAngleShapes[round] || rightAngleShapes[0] },
      free: { straws: [], free: true },
    },
  });

  // 6.4b: squares of four whole straws, four halves and four quarters.
  R['6.4b'] = strawPart({
    choices: [['three', 'Three squares'], ['free', 'Free']],
    actions: [cutAction, cornerAction],
    rightMarks: true, ticks: true, corner: true,
    shows: {
      three: { straws: [rect(1.1, 1.5, 1, 1), rect(2.5, 1.5, 0.5, 0.5), rect(3.6, 1.5, 0.25, 0.25)] },
      free: { straws: [], free: true },
    },
  });

  // --- 6.2a Number Relay ---
  R['6.2a'] = { mount: (stage, kit) => KM.relay(stage, kit) };

  // --- 6.3a What's the Missing Number? ---
  R['6.3a'] = {
    actions: [{ id: 'turn', label: 'Turn over' }],
    mount: (stage, kit) => KM.cardRow(stage, kit, { turnOver: true }),
  };

  // --- 6.4a Make 10 Memory: the 4.4b game ---
  R['6.4a'] = R['4.4b'];

  // --- Shape hunts ---
  R['6.2c'] = KM.huntPart('triangle');
  R['6.3c'] = KM.huntPart('rectangle', { actions: [cornerAction] });
  R['6.4c'] = KM.huntPart('square');

  // --- Workbook pages 21 to 24 ---
  R['6.1c'] = KMPage.definition(21, '6.1');
  R['6.2d'] = KMPage.definition(22, '6.2');
  R['6.3d'] = KMPage.definition(23, '6.3');
  R['6.4d'] = KMPage.definition(24, '6.4');
})();
