/* Week 32: review and celebrate. The calendar review, clocks, the look-back album, the review choosers, and
   pages 125 to 128. */
(() => {
  const R = KM.registry;
  const rings = [['today', 'Today'], ['yesterday', 'Yesterday'], ['tomorrow', 'Tomorrow']].map(([id, label]) => ({ id, label }));
  const { digitalScene, clockWrite } = KMClock.scenes;

  // 32.1a: the calendar review on its own.
  R['32.1a'] = {
    actions: rings,
    mount(stage, kit) {
      const cal = KMCal.wall(stage, kit);
      return { cal, setAmount() {}, action: id => cal.action(id), again: () => cal.reset(), destroy: () => cal.destroy() };
    },
  };

  // Look back: her pages, as she did them, for each lesson's ranges.
  const lookBack = ranges => ({
    actions: [{ id: 'look', label: 'Look back' }],
    mount(stage, kit) {
      const album = KMReview.album(stage, kit, { ranges });
      return { album, setAmount() {}, action: id => album.action(id), again: () => album.again(), destroy: () => album.destroy() };
    },
  });
  R['32.1b'] = lookBack([[1, 16], [41, 68], [89, 100]]);
  R['32.2b'] = lookBack([[17, 40], [81, 88], [113, 124]]);
  R['32.3b'] = lookBack([[69, 80], [101, 112]]);

  // The review choosers.
  const NUMBERS10 = [['4.4b', 'Make 10 Memory', 'cards'], ['7.3a', 'Make 10 Go Fish', 'cards'], ['13.2c', 'Least to Greatest', 'cards'],
    ['13.4c', 'Greatest to Least', 'cards'], ['12.4c', 'War', 'cards'], ['17.3b', 'Addition War', 'cards'], ['25.3b', 'Subtraction War', 'cards']];
  const SHAPES = [['8.2b', 'Symmetric Designs', 'blocks'], ['7.2b', 'Copy Designs', 'blocks'], ['10.1b', 'Patterns: Extend', 'pattern'],
    ['10.4b', 'Patterns: Missing', 'pattern'], ['15.1a', 'Simon Says', 'hands'], ['22.1a', 'Touch the Shape', 'blocks'],
    ['24.2a', 'Secret Object', 'hunt'], ['28.2a', 'Shape Scavenger Hunt', 'hunt'], ['7.1b', 'Free Play', 'blocks']];
  const NUMBERS100 = [['18.1c', 'Hide and Seek', 'hide'], ['28.4b', 'Hidden Numbers', 'chart'], ['20.3c', 'Memory', 'cards'],
    ['20.4c', 'Store', 'coins'], ['27.1c', 'Scavenger Hunt', 'hunt'], ['28.2c', 'Ten Tens', 'ten']];
  const chooser = (id, groups) => ({
    mount(stage, kit) {
      const c = KMReview.chooser(stage, kit, { groups, back: id });
      return { chooser: c, setAmount() {}, again() {}, destroy: () => c.destroy() };
    },
  });
  R['32.1c'] = chooser('32.1c', [{ tiles: NUMBERS10 }]);
  R['32.2c'] = chooser('32.2c', [{ tiles: SHAPES }]);
  R['32.3c'] = chooser('32.3c', [{ tiles: NUMBERS100 }]);
  R['32.4b'] = chooser('32.4b', [{ title: 'Numbers to 10', tiles: NUMBERS10 }, { title: 'Shapes, patterns and directions', tiles: SHAPES }, { title: 'Numbers to 100', tiles: NUMBERS100 }]);

  // 32.2a: the digital clock at 6:00, 8:00, 11:00, 1:00 and 4:00.
  R['32.2a'] = {
    amounts: { label: 'Time', values: [6], sequence: [6, 8, 11, 1, 4] },
    mount(stage, kit) {
      const s = digitalScene(stage, kit);
      return Object.assign(s, { setAmount(a) { s.set(a); } });
    },
  };
  R['32.3a'] = clockWrite([5, 7, 10, 11, 1, 3]);
  R['32.4a'] = clockWrite([6, 8, 9, 12, 2, 4]);

  R['32.1d'] = KMPage.definition(125, '32.1');
  R['32.2d'] = KMPage.definition(126, '32.2');
  R['32.3d'] = KMPage.definition(127, '32.3');
  R['32.4c'] = KMPage.definition(128, '32.4');
})();
