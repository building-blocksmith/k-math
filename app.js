/* The K Math shell: the play area, the adult's script panel, the contents menu and saved progress.
   Book text is in book.js. Each built part registers itself in KM.registry (week1.js and on).
   Started from TK Math's app.js (commit 9afc585) and reshaped for units, weeks, lessons and parts. */
const appRoot = document.querySelector('.app');
const stage = document.querySelector('#stage');
const matCanvas = document.querySelector('.mat');
const statusLine = document.querySelector('#status');
const $ = selector => document.querySelector(selector);

// --- The book: units hold weeks, weeks hold lessons, lessons hold parts ---
const units = K_BOOK.units;
const weeks = units.flatMap(unit => unit.weeks.map(week => Object.assign(week, { unit })));
const lessons = weeks.flatMap(week => week.lessons.map(lesson => Object.assign(lesson, { week, unit: week.unit })));
const parts = lessons.flatMap(lesson => lesson.parts.map((part, index) => Object.assign(part, { lesson, index })));
const byId = new Map(parts.map(part => [part.id, part]));
const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));
const registry = KM.registry;
const isBuilt = id => Object.hasOwn(registry, id);
const lessonBuilt = lesson => lesson.parts.every(part => isBuilt(part.id));
const built = parts.filter(part => isBuilt(part.id));
const required = lesson => lesson.parts.filter(part => !part.optional);

// --- Saved progress: the current part, finished parts, each part's step, settings, panel, sound and menu ---
const STORE = 'k-math-progress';
const defaults = () => ({ current: built[0].id, done: {}, steps: {}, settings: {}, panel: 'open', sound: true, open: {} });
let progress = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
    const value = { ...defaults(), ...(saved || {}) };
    if (!isBuilt(value.current)) value.current = built[0].id;
    return value;
  } catch {
    return defaults();
  }
}

function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(progress));
  } catch {
    // Private browsing can refuse storage. The app still works for this visit.
  }
}

const lessonDone = lesson => required(lesson).every(part => progress.done[part.id]);

// --- Test and debugging hooks ---
const K = {
  ready: false,
  pace: 1000,
  drawPace: 1,
  log: [],
  get progress() { return JSON.parse(JSON.stringify(progress)); },
  get current() { return currentId; },
  built: built.map(part => part.id),
  lessonDone: id => lessonDone(lessonById.get(id)),
};
window.K = K;
// The log keeps its last 800 entries. Each carries a running number, so a reader can ask for what came
// after a point even once older entries are gone.
let logSeq = 0;
const log = entry => {
  K.logSeq = ++logSeq;
  K.log.push({ ...entry, seq: logSeq, part: currentId, t: Math.round(performance.now()) });
  if (K.log.length > 800) K.log.shift();
};

const sound = TKWood.sound;
// Settings marked store: false (13.3b's Her age) are kept only while the app is open, never saved.
const visitSettings = {};
const kit = {
  sound, log,
  pace: () => K.pace,
  drawPace: () => K.drawPace,
  setting: (key, fallback) => (key in visitSettings ? visitSettings[key] : key in progress.settings ? progress.settings[key] : fallback),
};
kit.countAlong = KM.makeCountAlong(kit);
// A part can show its current round in the panel for the adult to read (a touch direction, the way to a
// secret object). Opening a part clears it.
kit.roundNote = text => {
  const note = $('#round-note');
  if (!note) return;
  note.textContent = text || '';
  note.hidden = !text;
};

// --- Script text: parts to the page, and back to the scripts file's own wording ---
const labels = { check: 'Check:', watch: 'Watch for:' };

function addAdultText(parent, text) {
  // **Button** names the app's buttons; _Title_ is a book's title.
  text.split(/(\*\*[^*]+\*\*|_[^_]+_)/).forEach(piece => {
    if (!piece) return;
    if (piece.startsWith('**')) {
      const name = document.createElement('b');
      name.className = 'button-name';
      name.textContent = piece.slice(2, -2);
      parent.append(name);
    } else if (piece.length > 2 && piece.startsWith('_') && piece.endsWith('_')) {
      const title = document.createElement('i');
      title.textContent = piece.slice(1, -1);
      parent.append(title);
    } else {
      parent.append(piece);
    }
  });
}

// Parts are joined by single spaces, except before punctuation that follows an answer or a quote.
const tight = piece => 'do' in piece && /^[,.;:!?]/.test(piece.do);

function renderParts(parent, lineParts) {
  lineParts.forEach((piece, index) => {
    if (index && !tight(piece)) parent.append(' ');
    if ('say' in piece) {
      const line = document.createElement('q');
      line.className = 'say';
      line.textContent = piece.say;
      parent.append(line);
    } else if ('answer' in piece) {
      const answer = document.createElement('span');
      answer.className = 'answer';
      answer.textContent = `(${piece.answer})`;
      parent.append(answer);
    } else {
      const doing = document.createElement('span');
      doing.className = 'do';
      addAdultText(doing, piece.do);
      parent.append(doing);
    }
  });
}

const partsText = lineParts => lineParts.map((piece, index) => (index && !tight(piece) ? ' ' : '') + ('say' in piece ? `"${piece.say}"`
  : 'answer' in piece ? `(${piece.answer})` : piece.do)).join('');

function headingMarkdown(part) {
  const tags = [part.kind, part.optional ? 'optional' : null, part.format === 'card' ? 'direction card' : 'on screen',
    part.guide, part.workbook];
  return `**${part.id} ${part.title}** · ${tags.filter(Boolean).join(' · ')}`;
}

// The parts and weeks the scripts file covers, in book order.
const scriptedParts = parts.filter(part => part.lines);
const scriptedWeeks = weeks.filter(week => week.extras);
K.scriptMarkdown = id => {
  const part = byId.get(id);
  if (!part.lines) return null;
  return [headingMarkdown(part), `_${part.purpose}_`, ...part.lines.map(line => {
    const label = labels[line.kind] ? labels[line.kind] + ' ' : '';
    return (line.n ? `${line.n}. ` : '- ') + label + partsText(line.parts);
  })].join('\n');
};
K.headings = () => scriptedParts.map(headingMarkdown);
K.lessonHeadings = () => scriptedWeeks.flatMap(week => week.lessons.map(lesson => `#### Lesson ${lesson.id} ${lesson.title}`));
K.weekLines = () => scriptedWeeks.flatMap(week => [`### Week ${week.number}: ${week.title}`, `**This week, if you like:** ${week.extras}`]);
K.checkpointMarkdown = (n = 1) => {
  const unit = units[n - 1];
  return unit.checkpoint.text ? [`**Unit ${n} Checkpoint** · ${unit.checkpoint.pages}`, unit.checkpoint.text].join('\n') : null;
};
K.outline = () => ({
  units: units.length, weeks: weeks.length, lessons: lessons.length,
  partsPerLesson: Object.fromEntries(lessons.map(lesson => [lesson.id, lesson.parts.map(part => `${part.kind}:${part.title}`)])),
});

// --- Opening a part ---
let currentId = null;
let handle = null;
let amount = null;
let amountIndex = 0;
let step = 0;

const steps = part => (part.lines || []).filter(line => line.n);
const notes = part => (part.lines || []).filter(line => !line.n);
// The nearest built part before or after this one, in book order, across lessons.
const neighbor = (id, direction) => {
  const index = parts.findIndex(part => part.id === id);
  for (let i = index + direction; i >= 0 && i < parts.length; i += direction) {
    if (isBuilt(parts[i].id)) return parts[i];
  }
  return null;
};
// Where a lesson picks up: its first unfinished required part, or its first part.
const resumePart = lesson => required(lesson).find(part => !progress.done[part.id]) || lesson.parts[0];

function settingKey(setting) {
  return setting.key || `${currentId}:${setting.id}`;
}

// preview opens a part that isn't built yet, for screenshots of its direction card.
function open(id, { preview = false } = {}) {
  const part = byId.get(id);
  if (!part || (!isBuilt(id) && !preview)) return false;
  kit.countAlong.cancel();
  handle?.destroy();
  stage.replaceChildren();
  currentId = id;
  if (!preview) {
    progress.current = id;
    save();
  }
  const definition = registry[id] || {};
  kit.roundNote('');
  step = Math.min(progress.steps[id] || 0, Math.max(0, steps(part).length - 1));
  amountIndex = 0;
  amount = definition.amounts ? definition.amounts.sequence[0] : null;
  const settings = {};
  (definition.settings || []).forEach(setting => { settings[setting.id] = kit.setting(settingKey(setting), setting.value); });
  (definition.toggles || []).forEach(toggle => { settings[toggle.id] = kit.setting(settingKey(toggle), toggle.value); });
  handle = part.format === 'card'
    ? KM.directionCard(stage, part, definition.icon)
    : definition.mount(stage, kit, { part, settings });
  Object.entries(settings).forEach(([key, value]) => handle.setting?.(key, value));
  if (amount !== null) handle.setAmount(amount);
  stage.dataset.part = id;
  stage.dataset.format = part.format;
  stage.dataset.kind = part.kind;
  renderPanel();
  statusLine.textContent = `${part.id} ${part.title}`;
  log({ event: 'open', id });
  return true;
}
K.open = open;
K.handle = () => handle;

function renderPanel() {
  const part = byId.get(currentId);
  const definition = registry[currentId] || {};
  const lesson = part.lesson;
  $('#where-number').textContent = `Week ${lesson.week.number} · Lesson ${lesson.id}`;
  $('#where-title').textContent = part.title;
  const kind = { 'warm-up': 'Warm-up', activity: 'Activity', workbook: 'Workbook' }[part.kind];
  const tags = [`${part.id} ${kind}`, part.optional ? 'Optional' : null, part.format === 'card' ? 'Off screen' : null,
    part.workbook, part.guide];
  $('#tags').textContent = tags.filter(Boolean).join(' · ');
  $('#purpose').textContent = part.purpose || '';

  // The lesson's parts, so the adult sees where this part sits and can move within the lesson.
  const strip = $('#lesson-parts');
  strip.replaceChildren();
  lesson.parts.forEach(other => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'adult-button part-pill';
    pill.dataset.id = other.id;
    pill.textContent = other.id.slice(-1);
    pill.title = `${other.id} ${other.title}`;
    pill.setAttribute('aria-label', `${other.id} ${other.title}${progress.done[other.id] ? ', finished' : ''}`);
    if (other.id === currentId) pill.setAttribute('aria-current', 'true');
    pill.classList.toggle('done', !!progress.done[other.id]);
    pill.classList.toggle('optional', !!other.optional);
    pill.disabled = !isBuilt(other.id);
    pill.addEventListener('click', () => { if (other.id !== currentId) open(other.id); });
    strip.append(pill);
  });

  const list = $('#steps');
  list.replaceChildren();
  steps(part).forEach((line, index) => {
    const item = document.createElement('li');
    item.className = 'step';
    item.dataset.kind = line.kind;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-button';
    button.dataset.index = index;
    const number = document.createElement('span');
    number.className = 'step-number';
    number.textContent = line.n;
    const text = document.createElement('span');
    text.className = 'step-text';
    if (labels[line.kind]) {
      const label = document.createElement('b');
      label.className = 'step-label';
      label.textContent = labels[line.kind];
      text.append(label, ' ');
    }
    renderParts(text, line.parts);
    button.append(number, text);
    button.addEventListener('click', () => setStep(index));
    item.append(button);
    list.append(item);
  });

  const noteBox = $('#notes');
  noteBox.replaceChildren();
  notes(part).forEach(line => {
    const note = document.createElement('p');
    note.className = 'note';
    if (labels[line.kind]) {
      const label = document.createElement('b');
      label.textContent = labels[line.kind];
      note.append(label, ' ');
    }
    renderParts(note, line.parts);
    noteBox.append(note);
  });
  // The week's optional extras, on its first part; the unit's checkpoint, on its last.
  const week = lesson.week;
  if (week.extras && week.lessons[0].parts[0] === part) {
    const note = document.createElement('p');
    note.className = 'note extras';
    const label = document.createElement('b');
    label.textContent = 'This week, if you like:';
    note.append(label, ' ');
    addAdultText(note, week.extras);
    noteBox.append(note);
  }
  const unit = lesson.unit;
  const unitParts = parts.filter(other => other.lesson.unit === unit);
  if (unit.checkpoint.text && unitParts[unitParts.length - 1] === part) {
    const note = document.createElement('p');
    note.className = 'note checkpoint';
    const label = document.createElement('b');
    label.textContent = `Unit ${unit.number} Checkpoint (${unit.checkpoint.pages}):`;
    note.append(label, ' ', unit.checkpoint.text);
    noteBox.append(note);
  }

  // Settings: rows of chips (such as Peek length or Tracing and Practice) and on-off buttons (Dots, Arrows).
  const settingsBox = $('#settings');
  settingsBox.replaceChildren();
  (definition.settings || []).forEach(setting => {
    const row = document.createElement('div');
    row.className = 'setting';
    row.dataset.setting = setting.id;
    const label = document.createElement('span');
    label.className = 'amounts-label';
    label.textContent = setting.label;
    const chips = document.createElement('div');
    chips.className = 'amount-chips';
    chips.setAttribute('role', 'radiogroup');
    chips.setAttribute('aria-label', setting.label);
    const value = kit.setting(settingKey(setting), setting.value);
    setting.choices.forEach(([choice, name]) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'adult-button chip named';
      chip.setAttribute('role', 'radio');
      chip.dataset.value = JSON.stringify(choice);
      chip.textContent = name;
      chip.setAttribute('aria-checked', String(choice === value));
      chip.addEventListener('click', () => changeSetting(setting, choice));
      chips.append(chip);
    });
    if (setting.label) row.append(label);
    row.append(chips);
    settingsBox.append(row);
  });
  (definition.toggles || []).forEach(toggle => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'adult-button text-button toggle-button';
    button.dataset.toggle = toggle.id;
    button.textContent = toggle.label;
    button.setAttribute('aria-pressed', String(!!kit.setting(settingKey(toggle), toggle.value)));
    button.addEventListener('click', () => {
      const on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      progress.settings[settingKey(toggle)] = on;
      save();
      log({ event: 'toggle', id: toggle.id, on });
      handle?.setting?.(toggle.id, on);
    });
    settingsBox.append(button);
  });
  settingsBox.hidden = !settingsBox.children.length;

  // The amount picker: a small row of amounts within the part's range.
  const amounts = definition.amounts;
  const picker = $('#amounts');
  const values = amounts ? (amounts.values || (amounts.pair ? [0, 1] : range(amounts.min, amounts.max))) : [];
  picker.hidden = !amounts || values.length < 2;
  const chips = $('#amount-chips');
  chips.replaceChildren();
  chips.classList.toggle('pair-chips', !!amounts?.pair);
  // A pair picker (Unit 5's two groups): a row of first numbers and a row of second numbers. Its amount is
  // first * 100 + second, and the pair never goes past amounts.pair.sum (nor b past a, with amounts.pair.under).
  if (amounts?.pair) {
    const { a, b, sum = Infinity, join = 'and', under = false } = amounts.pair;
    $('#amounts-label').textContent = amounts.label;
    chips.setAttribute('aria-label', amounts.label);
    [['a', a], ['b', b]].forEach(([which, [lo, hi]], k) => {
      const line = document.createElement('span');
      line.className = 'pair-row';
      chips.append(line);
      if (k) {
        const word = document.createElement('span');
        word.className = 'pair-join';
        word.textContent = join;
        line.append(word);
      }
      range(lo, hi).forEach(v => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'adult-button chip';
        chip.setAttribute('role', 'radio');
        chip.dataset.pair = which;
        chip.dataset.amount = v;
        chip.textContent = v;
        chip.addEventListener('click', () => {
          const now = amount ?? amounts.sequence[0];
          let first = Math.floor(now / 100), second = now % 100;
          if (which === 'a') first = v; else second = v;
          if (first + second > sum) { if (which === 'a') second = Math.max(b[0], sum - first); else first = Math.max(a[0], sum - second); }
          // under: the second number is never more than the first (Unit 8: how many go away from how many).
          if (under && second > first) { if (which === 'a') second = first; else first = Math.min(a[1], second); }
          setAmount(first * 100 + second);
        });
        line.append(chip);
      });
    });
  } else if (amounts) {
    $('#amounts-label').textContent = amounts.label;
    chips.setAttribute('aria-label', amounts.label);
    values.forEach(value => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'adult-button chip';
      chip.setAttribute('role', 'radio');
      chip.dataset.amount = value;
      chip.textContent = amounts.names ? amounts.names[value] : value;
      if (amounts.names) chip.classList.add('named');
      chip.addEventListener('click', () => setAmount(value));
      chips.append(chip);
    });
  }
  // The part's own adult buttons, such as Peek or Fold, sit before Again.
  document.querySelectorAll('#round-controls .action-button').forEach(button => button.remove());
  (definition.actions || []).forEach(({ id, label }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'adult-button text-button action-button';
    button.dataset.action = id;
    button.textContent = label;
    button.addEventListener('click', () => {
      log({ event: 'action', id });
      handle?.action?.(id);
    });
    $('#again').before(button);
  });
  $('#round-controls').hidden = part.format === 'card';
  $('#again').hidden = definition.again === false || part.format === 'card';
  $('#next-round').hidden = !definition.rounds && (!amounts || amounts.sequence.length < 2);
  syncAmount();
  syncSteps();

  const back = neighbor(currentId, -1);
  const next = neighbor(currentId, 1);
  const backButton = $('#activity-back');
  const nextButton = $('#activity-next');
  backButton.disabled = !back;
  nextButton.disabled = !next;
  backButton.textContent = back ? `‹ ${back.id}` : '‹ Previous';
  nextButton.textContent = next ? `${next.id} ›` : 'Next ›';
  backButton.setAttribute('aria-label', back ? `Previous part: ${back.id} ${back.title}` : 'No earlier part built yet');
  nextButton.setAttribute('aria-label', next ? `Next part: ${next.id} ${next.title}` : 'No later part built yet');
  // Start at the top, but on a short screen keep the current step in view rather than the purpose.
  $('#panel-body').scrollTop = 0;
  document.querySelector('#steps [aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
}

function range(min, max) {
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
}

function changeSetting(setting, value) {
  if (setting.store === false) visitSettings[settingKey(setting)] = value;
  else {
    progress.settings[settingKey(setting)] = value;
    save();
  }
  document.querySelectorAll(`#settings [data-setting="${setting.id}"] .chip`).forEach(chip => {
    chip.setAttribute('aria-checked', String(chip.dataset.value === JSON.stringify(value)));
  });
  log({ event: 'setting', id: setting.id, value });
  handle?.setting?.(setting.id, value);
}
K.setSetting = (id, value) => {
  const setting = (registry[currentId].settings || []).find(item => item.id === id);
  if (setting) return changeSetting(setting, value);
  // An on-off button: press it if it isn't already as asked.
  const button = document.querySelector(`#settings [data-toggle="${id}"]`);
  if (button && (button.getAttribute('aria-pressed') === 'true') !== !!value) button.click();
};

function syncAmount() {
  document.querySelectorAll('#amount-chips .chip').forEach(chip => {
    const value = chip.dataset.pair ? (chip.dataset.pair === 'a' ? Math.floor(amount / 100) : amount % 100) : amount;
    chip.setAttribute('aria-checked', String(amount !== null && Number(chip.dataset.amount) === value));
  });
}

function setAmount(value) {
  if (!handle || amount === value) return;
  amount = value;
  const sequence = registry[currentId]?.amounts?.sequence || [];
  if (sequence.includes(value)) amountIndex = sequence.indexOf(value);
  handle.setAmount(value);
  syncAmount();
  log({ event: 'amount', amount: value });
}
K.setAmount = setAmount;
K.amount = () => amount;

function setStep(index) {
  step = index;
  progress.steps[currentId] = index;
  save();
  syncSteps();
}

function syncSteps() {
  const part = byId.get(currentId);
  const total = steps(part).length;
  document.querySelectorAll('#steps .step').forEach((item, index) => {
    item.classList.toggle('past', index < step);
    const button = item.querySelector('.step-button');
    if (index === step) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  const last = step >= total - 1;
  const done = !!progress.done[currentId];
  const next = $('#step-next');
  $('#step-back').disabled = step === 0;
  next.textContent = last ? (done ? 'Done ✓' : 'Done') : 'Next step';
  next.dataset.action = last ? 'done' : 'step';
  next.classList.toggle('finished', last && done);
  next.setAttribute('aria-label', last ? (done ? 'Finished. Tap to keep it finished' : 'Done: mark this part finished') : 'Next step');
  $('#panel').classList.toggle('is-done', done);
  $('#activity-next').classList.toggle('suggested', done && !$('#activity-next').disabled);
  document.querySelectorAll('#lesson-parts .part-pill').forEach(pill => pill.classList.toggle('done', !!progress.done[pill.dataset.id]));
  document.querySelector('#steps [aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
}

function markDone(id, value) {
  if (value) progress.done[id] = true;
  else delete progress.done[id];
  save();
  log({ event: value ? 'done' : 'undone', id });
}

function markLesson(lesson, value) {
  lesson.parts.forEach(part => {
    if (value) progress.done[part.id] = true;
    else delete progress.done[part.id];
  });
  save();
  log({ event: value ? 'lesson-done' : 'lesson-undone', id: lesson.id });
}

// --- Panel controls ---
$('#step-back').addEventListener('click', () => setStep(Math.max(0, step - 1)));
$('#step-next').addEventListener('click', () => {
  if ($('#step-next').dataset.action === 'done') {
    markDone(currentId, true);
    const lesson = byId.get(currentId).lesson;
    statusLine.textContent = lessonDone(lesson) ? `Lesson ${lesson.id} is finished.` : `${currentId} is finished.`;
    syncSteps();
    return;
  }
  setStep(step + 1);
});
$('#activity-back').addEventListener('click', () => {
  const back = neighbor(currentId, -1);
  if (back) open(back.id);
});
$('#activity-next').addEventListener('click', () => {
  const next = neighbor(currentId, 1);
  if (next) open(next.id);
});
$('#again').addEventListener('click', () => {
  handle?.again();
  log({ event: 'again' });
});
$('#next-round').addEventListener('click', () => {
  // A part that keeps its own rounds (a new deal, the next card in a stack) takes Next round itself.
  if (handle?.nextRound) { log({ event: 'next-round' }); handle.nextRound(); return; }
  const sequence = registry[currentId]?.amounts?.sequence;
  if (!sequence) return;
  amountIndex = (amountIndex + 1) % sequence.length;
  amount = null;
  setAmount(sequence[amountIndex]);
});

function setPanel(state) {
  progress.panel = state;
  save();
  appRoot.dataset.panel = state;
  const isOpen = state === 'open';
  $('#collapse').setAttribute('aria-expanded', String(isOpen));
  $('#collapse').setAttribute('aria-label', isOpen ? 'Hide the script' : 'Show the script');
  if (isOpen) document.querySelector('#steps [aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
}
$('#collapse').addEventListener('click', () => setPanel(progress.panel === 'open' ? 'collapsed' : 'open'));

function syncSound() {
  const button = $('#sound');
  button.setAttribute('aria-pressed', String(sound.on));
  button.title = sound.on ? 'Turn off wooden sounds' : 'Turn on wooden sounds';
}
sound.subscribe(syncSound);
$('#sound').addEventListener('click', () => {
  if (sound.on) {
    sound.setEnabled(false);
    progress.sound = false;
  } else {
    sound.setEnabled(true);
    sound.unlock();
    sound.tap();
    progress.sound = true;
  }
  save();
  syncSound();
});
// iPad Safari starts sound only after a tap, so the first tap anywhere readies it.
document.addEventListener('pointerdown', () => sound.unlock(), { capture: true });
// Pinching never zooms the page: tracing and drawing need the page to hold still.
document.addEventListener('gesturestart', event => event.preventDefault());
document.addEventListener('dblclick', event => event.preventDefault());

// --- The contents menu: units that open and close, their weeks, lessons and parts ---
const menu = $('#menu');

function tagLine(part) {
  return [part.optional ? 'Optional' : null, part.format === 'card' ? 'Off screen' : null].filter(Boolean).join(' · ');
}

function buildMenu() {
  const list = $('#menu-list');
  list.replaceChildren();
  for (const unit of units) {
    const section = document.createElement('section');
    section.className = 'menu-unit';
    section.dataset.unit = unit.number;
    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'menu-unit-head';
    head.innerHTML = '<span class="unit-chevron" aria-hidden="true"></span><span class="unit-name"></span><span class="unit-count"></span>';
    head.querySelector('.unit-name').textContent = `Unit ${unit.number}: ${unit.title}`;
    head.addEventListener('click', () => {
      const isOpen = section.classList.toggle('open');
      progress.open[unit.number] = isOpen;
      save();
      head.setAttribute('aria-expanded', String(isOpen));
      log({ event: isOpen ? 'unit-open' : 'unit-close', unit: unit.number });
    });
    const body = document.createElement('div');
    body.className = 'menu-unit-body';
    const checkpoint = document.createElement('p');
    checkpoint.className = 'menu-checkpoint';
    const label = document.createElement('b');
    label.textContent = `Unit ${unit.number} Checkpoint`;
    checkpoint.append(label, ` · ${unit.checkpoint.pages}`);
    if (unit.checkpoint.text) checkpoint.append('. ' + unit.checkpoint.text);
    for (const week of unit.weeks) {
      if (week.after) body.append(checkpoint);
      const heading = document.createElement('h4');
      heading.className = 'menu-week';
      heading.textContent = `Week ${week.number}: ${week.title}` + (week.after ? ` (after Unit ${unit.number})` : '');
      body.append(heading);
      if (week.extras) {
        const extras = document.createElement('p');
        extras.className = 'menu-extras';
        const b = document.createElement('b');
        b.textContent = 'If you like:';
        extras.append(b, ' ');
        addAdultText(extras, week.extras);
        body.append(extras);
      }
      const rows = document.createElement('ol');
      rows.className = 'menu-lessons';
      for (const lesson of week.lessons) rows.append(lessonRow(lesson));
      body.append(rows);
    }
    if (!unit.weeks.some(week => week.after)) body.append(checkpoint);
    section.append(head, body);
    list.append(section);
  }
}

function lessonRow(lesson) {
  const row = document.createElement('li');
  row.className = 'menu-lesson';
  row.dataset.id = lesson.id;
  const line = document.createElement('div');
  line.className = 'menu-row lesson-row';
  const mark = document.createElement('button');
  mark.type = 'button';
  mark.className = 'menu-mark';
  mark.addEventListener('click', () => {
    if (!lessonDone(lesson) && !lesson.parts.some(part => progress.done[part.id])) return;
    markLesson(lesson, false);
    refreshMenu();
    if (lesson.parts.some(part => part.id === currentId)) syncSteps();
  });
  const openButton = document.createElement('button');
  openButton.type = 'button';
  openButton.className = 'menu-open';
  openButton.innerHTML = '<span class="menu-number"></span><span class="menu-title"></span><span class="menu-tags"></span>';
  openButton.querySelector('.menu-number').textContent = lesson.id;
  openButton.querySelector('.menu-title').textContent = lesson.title;
  const isLessonBuilt = lessonBuilt(lesson);
  openButton.querySelector('.menu-tags').textContent = isLessonBuilt ? '' : 'Not built yet';
  if (!isLessonBuilt) {
    openButton.disabled = true;
    row.classList.add('unbuilt');
  }
  openButton.addEventListener('click', () => {
    if (open(resumePart(lesson).id)) closeMenu();
  });
  line.append(mark, openButton);
  row.append(line);
  const partList = document.createElement('ol');
  partList.className = 'menu-parts';
  for (const part of lesson.parts) {
    const item = document.createElement('li');
    item.className = 'menu-row part-row';
    item.dataset.id = part.id;
    const partMark = document.createElement('button');
    partMark.type = 'button';
    partMark.className = 'menu-mark small';
    partMark.addEventListener('click', () => {
      if (!progress.done[part.id]) return;
      markDone(part.id, false);
      refreshMenu();
      if (part.id === currentId) syncSteps();
    });
    const partOpen = document.createElement('button');
    partOpen.type = 'button';
    partOpen.className = 'menu-open';
    partOpen.innerHTML = '<span class="menu-number"></span><span class="menu-title"></span><span class="menu-tags"></span>';
    partOpen.querySelector('.menu-number').textContent = part.id.slice(-1);
    const kind = part.kind === 'warm-up' ? 'Warm-up: ' : part.kind === 'workbook' ? `${part.workbook}: ` : '';
    partOpen.querySelector('.menu-title').textContent = kind + part.title;
    partOpen.querySelector('.menu-tags').textContent = tagLine(part);
    if (!isBuilt(part.id)) {
      partOpen.disabled = true;
      item.classList.add('unbuilt');
    }
    partOpen.addEventListener('click', () => {
      if (open(part.id)) closeMenu();
    });
    item.append(partMark, partOpen);
    partList.append(item);
  }
  row.append(partList);
  return row;
}

function refreshMenu() {
  const current = byId.get(currentId);
  document.querySelectorAll('.menu-lesson').forEach(row => {
    const lesson = lessonById.get(row.dataset.id);
    const done = lessonDone(lesson);
    const some = lesson.parts.some(part => progress.done[part.id]);
    row.classList.toggle('done', done);
    row.classList.toggle('started', some && !done);
    row.classList.toggle('current', lesson === current.lesson);
    const mark = row.querySelector('.lesson-row .menu-mark');
    mark.disabled = !some;
    mark.setAttribute('aria-label', done ? `Lesson ${lesson.id} is finished. Tap to uncheck it`
      : some ? `Lesson ${lesson.id} is started. Tap to uncheck its parts` : `Lesson ${lesson.id} is not finished`);
  });
  document.querySelectorAll('.part-row').forEach(row => {
    const { id } = row.dataset;
    const done = !!progress.done[id];
    row.classList.toggle('done', done);
    row.classList.toggle('current', id === currentId);
    const openButton = row.querySelector('.menu-open');
    if (id === currentId) openButton.setAttribute('aria-current', 'true');
    else openButton.removeAttribute('aria-current');
    const mark = row.querySelector('.menu-mark');
    mark.disabled = !done;
    mark.setAttribute('aria-label', done ? `${id} is finished. Tap to uncheck it` : `${id} is not finished`);
  });
  document.querySelectorAll('.menu-unit').forEach(section => {
    const unit = units[Number(section.dataset.unit) - 1];
    const unitLessons = unit.weeks.flatMap(week => week.lessons);
    const finished = unitLessons.filter(lessonDone).length;
    const isOpen = progress.open[unit.number] ?? unit === current.lesson.unit;
    section.classList.toggle('open', isOpen);
    section.classList.toggle('current', unit === current.lesson.unit);
    section.querySelector('.menu-unit-head').setAttribute('aria-expanded', String(isOpen));
    const weeksText = `Weeks ${unit.weeks[0].number}–${unit.weeks[unit.weeks.length - 1].number}`;
    section.querySelector('.unit-count').textContent = `${weeksText} · ${finished} of ${unitLessons.length} lessons`;
  });
}

function openMenu() {
  // The current part's unit is always open when the menu opens.
  progress.open[byId.get(currentId).lesson.unit.number] = true;
  save();
  refreshMenu();
  $('#reset-confirm').hidden = true;
  $('#reset').hidden = false;
  menu.hidden = false;
  document.querySelector('.part-row.current')?.scrollIntoView({ block: 'center' });
  $('#menu-close').focus();
}

function closeMenu() {
  menu.hidden = true;
  $('#menu-button').focus();
}

$('#menu-button').addEventListener('click', openMenu);
$('#menu-close').addEventListener('click', closeMenu);
menu.addEventListener('click', event => {
  if (event.target === menu) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) closeMenu();
});
$('#reset').addEventListener('click', () => {
  $('#reset').hidden = true;
  $('#reset-confirm').hidden = false;
});
$('#reset-cancel').addEventListener('click', () => {
  $('#reset-confirm').hidden = true;
  $('#reset').hidden = false;
});
$('#reset-yes').addEventListener('click', () => {
  const keep = { panel: progress.panel, sound: progress.sound, settings: progress.settings };
  progress = { ...defaults(), ...keep };
  save();
  log({ event: 'reset' });
  open(progress.current);
  refreshMenu();
  $('#reset-confirm').hidden = true;
  $('#reset').hidden = false;
});

// --- The linen mat fills the play area ---
new ResizeObserver(() => {
  const inset = TKWood.fillMat(matCanvas);
  appRoot.style.setProperty('--mat-inset', inset + 'px');
}).observe(matCanvas);

// --- Start ---
TKThings.install();
TKNumbers.install();
KM.install();
KMArt.install();
buildMenu();
setPanel(progress.panel);
sound.setEnabled(progress.sound);
syncSound();
open(progress.current);
K.ready = true;

// Offline use from the Home Screen, once the app is served over HTTPS (or at localhost on the Mac).
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
