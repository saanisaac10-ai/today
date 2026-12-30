// ---- Your plan. Change it here. ----
const LIFTS = { squat: ['Smith squat', 5], dead: ['Hex deadlift', 5], press: ['Smith press', 2.5], row: ['Smith row', 2.5] };   // name, kg added after a clean session
const PLAN = {                                                  // a: 5 rounds, one move a minute, then a minute off. Reps in a list go up every four weeks. b: 5 rounds, a minute each then a minute off.
  // Push-ups, a squat and the farmer's walk are in all three. Wednesday has fewer push-ups because of the press.
  1: { name: 'Squat & push', a: [['Smith squat', 5, 'squat'], ['Push-ups', [10, 12, 14, 16]], ['Kettlebell swings', [15, 18, 20, 22]]], b: [['Battle ropes'], ['Plank'], ['Farmer’s walk']] },
  2: { name: 'Lift & press', a: [['Hex deadlift', 5, 'dead'], ['Smith press', 8, 'press'], ['Push-ups', [8, 8, 10, 10]]], b: [['Air squats'], ['Crunches'], ['Farmer’s walk']] },
  3: { name: 'Pull & core', a: [['Smith row', 8, 'row'], ['Push-ups', [10, 12, 14, 16]], ['Goblet squats', [10, 12, 14, 16]]], b: [['Crunches'], ['Side plank', 'Switch sides halfway'], ['Farmer’s walk']] },
  4: { name: 'Boxing' },
  5: { name: 'Cindy test' }
};
// How to do each move. Tap a move in a workout list to read it.
const HOW = {
  'Smith squat': 'Chest up, back flat, push through your heels',
  'Push-ups': 'Body in one line, chest near the floor',
  'Kettlebell swings': 'Snap your hips, arms only guide',
  'Hex deadlift': 'Back flat, push the floor away',
  'Smith press': 'Glutes tight, don’t lean back',
  'Smith row': 'Back flat, pull to your stomach',
  'Goblet squats': 'Bell at your chest, heels down',
  'Air squats': 'Heels down, knees over toes',
  'Battle ropes': 'Soft knees, small fast waves',
  'Plank': 'Elbows under shoulders, hips level',
  'Side plank': 'Hips high, body in one line',
  'Crunches': 'Shoulders up, don’t pull your neck',
  'Farmer’s walk': 'Stand tall, short quick steps',
  'Jab, cross, hook': 'Hands back to your chin',
  'Light and fast': 'Half power, keep moving'
};
const BOX = 4, CINDY = 5, OFF = { 0: 'Open day', 2: 'Rest day' }, CLASS = { 4: 'Class, 7 to 8 am', 6: 'Sparring' };
const WARM = ['Arm circles', 'Easy squats', 'Shadow box', 'Hip hinges', 'Shadow box'], COOL = ['Slow breaths', 'Hip stretch', 'Chest stretch', 'Hamstrings', 'Slow breaths'];
const RAMP = [.6, .8, 1, 1, 1], WORK = [30, 35, 40, 30, 35, 40, 45, 30, 40, 45, 50, 30];
// Each habit has a clear finish line. The numbers are yours to change in the app, under "Set your standard".
const HABITS = [['early', 'Up early'], ['pray', 'Pray & Bible'], ['work', 'Focus & work hard'], ['clean', 'Eat clean'], ['water', 'Water'], ['read', 'Read Folio'], ['scroll', 'No doomscrolling']];
const BEFORE = ['early', 'top', 'clean', 'water', 'read', 'pray', 'grateful', 'hopeful'];      // the eight until 30 December 2026: full days from then stay full
const GOALS = { work: 3, food: 'Protein first. No sugar.', water: 4, pray: 5 };

// ---- The day, hour by hour. [start (8.5 is half past eight, 24 is midnight), what, note, kind, 1 for an alert]. After a change here, run: node calendar.mjs
const shift = (h, away, night = 'No phone') => [[h, 'Shift', '', 'work'], [h + 3.5, 'Snack', 'Protein and fruit, 10 min walk', 'food', 1], [h + 3.75, 'Shift', '', 'work'], [h + 6, 'Dinner', away ? 'Packed from home' : 'Protein, vegetables, less rice', 'food', 1], [h + 6.5, 'Shift', '', 'work'],
  ...(away ? [[h + 9, 'Go home', '', ''], [h + 10, 'Wind down', night, '', 1], [h + 10.75, 'Sleep', '', '']] : [[h + 9, 'Wind down', night, '', 1], [h + 10, 'Sleep', '', '']])];
const WAKE = 'Water, pray & Bible', PROTEIN = '30 to 40 g protein', FOLIO = 'Folio, focus block';
const ROUTINE = {
  1: [[8, 'Wake up', WAKE, ''], [8.5, 'Banana, coffee', '', 'food'], [9, 'Gym', '', 'gym', 1], [10, 'Shower', '', ''], [10.5, 'Breakfast', PROTEIN, 'food', 1], [11, 'Focus time', FOLIO, ''], [13, 'Lunch', PROTEIN, 'food', 1], [13.5, 'Get ready', '', ''], ...shift(14)],
  2: [[8, 'Wake up', WAKE, ''], [8.5, 'Breakfast', PROTEIN, 'food', 1], [9, 'Easy walk', '20 minutes', '', 1], [9.5, 'Focus time', FOLIO, ''], [11.5, 'Get ready', 'Shower, pack dinner', '', 1], [12.25, 'Lunch', PROTEIN, 'food', 1], [13, 'Leave for work', '', '', 1], ...shift(14, true)],
  3: [[8, 'Wake up', WAKE, ''], [8.5, 'Banana, coffee', '', 'food'], [9, 'Gym', '', 'gym', 1], [10, 'Shower', '', ''], [10.5, 'Breakfast', PROTEIN, 'food', 1], [11, 'Focus time', FOLIO, ''], [12.25, 'Lunch', PROTEIN, 'food', 1], [12.75, 'Get ready', '', ''], ...shift(13, false, 'Pack your boxing bag')],
  4: [[6.25, 'Wake up', 'Water, banana, coffee', ''], [6.5, 'Go to boxing', '', '', 1], [7, 'Boxing', 'Full-body cardio', 'gym'], [8, 'Go home', 'Shower', ''], [8.75, 'Breakfast', PROTEIN, 'food', 1], [9.5, 'Pray & Bible', 'Then Folio', ''], [10.5, 'Nap', 'One hour, set an alarm', '', 1], [11.5, 'Get ready', 'Pack dinner', '', 1], [12.25, 'Lunch', PROTEIN, 'food', 1], [13, 'Leave for work', '', '', 1], ...shift(14, true)],
  5: [[8.75, 'Wake up', WAKE, ''], [9.25, 'Banana, coffee', '', 'food'], [9.75, 'Gym', '', 'gym', 1], [10.75, 'Shower', '', ''], [11, 'Breakfast', PROTEIN, 'food', 1], [11.5, 'Focus time', FOLIO, ''], [13.25, 'Lunch', PROTEIN, 'food', 1], [13.75, 'Get ready', '', ''], ...shift(14)],
  6: [[8, 'Wake up', WAKE, ''], [8.25, 'Light breakfast', '', 'food', 1], [8.75, 'Free time', 'Folio', ''], [10, 'Go to sparring', '', '', 1], [10.5, 'Sparring', '', 'gym'], [11.5, 'Go home', 'Shower', ''], [12.25, 'Lunch', 'Full meal, protein and rice', 'food', 1], [13, 'Rest', 'Free time', ''], [17, 'Snack', 'Protein and fruit', 'food', 1], [17.25, 'Free time', '', ''], [20, 'Dinner', PROTEIN, 'food', 1], [20.5, 'Free time', '', ''], [23, 'Wind down', 'No phone', '', 1], [24, 'Sleep', '', '']],
  0: [[8.5, 'Wake up', WAKE, ''], [9, 'Breakfast', PROTEIN, 'food', 1], [9.5, 'Free time', 'Folio', ''], [13, 'Lunch', PROTEIN, 'food', 1], [13.75, 'Rest', '', ''], [15, 'Cook for the week', '', '', 1], [16.5, 'Long walk', '', '', 1], [17.5, 'Snack', 'Protein and fruit', 'food', 1], [17.75, 'Free time', '', ''], [20, 'Dinner', PROTEIN, 'food', 1], [20.5, 'Free time', '', ''], [23, 'Wind down', 'No phone', '', 1], [24, 'Sleep', '', '']]
};
// ---- End of the day plan.

// One line a day, the main thought and what goes under it. The day after a miss it is always FALL.
const WORDS = `Be strong and courageous; do not be afraid or discouraged.|Joshua 1:9
Discipline creates freedom.|Consistent daily habits give you control over your time and outcomes.
Own everything in your world.|Stop blaming circumstances or others; take full responsibility for the solution.
You can handle any circumstance through the strength given to you.|Philippians 4:13
Standards are defined by what you tolerate.|Accepting poor performance makes it the new normal.
Those who wait and trust will renew their strength and keep moving forward without growing weary.|Isaiah 40:31
Action beats overthinking.|Stop debating every angle and start executing.
Prioritize and execute.|Tackle your biggest problem first instead of trying to fix everything at once.
You were given a spirit of power, love, and self-discipline—not fear.|2 Timothy 1:7
Detach to gain perspective.|Step back from stress so you can make calm, logical decisions.
Stand firm in your convictions, act with courage, and stay strong.|1 Corinthians 16:13
Win the first test of the day.|Getting out of bed on time builds momentum for harder choices later.
Growth happens outside comfort.|Progress requires voluntarily choosing difficult work.
Whatever you do, work at it with your whole heart and full effort.|Colossians 3:23
Turn adversity into purpose.|Use past setbacks as fuel to become stronger and more capable.
Diligent effort leads to progress, while cutting corners leads to lack.|Proverbs 21:5
Preparation beats raw talent.|Study your challenges and plan for every contingency.
Actions define who you are.|Intentions matter less than what you consistently do.
Commit your work to a higher purpose, and your plans will find direction.|Proverbs 16:3
Fall down to learn how to rise.|Every failure is data that prepares you for the next attempt.
Discipline feels difficult in the moment, but it produces stability and growth later.|Hebrews 12:11
Master your fear.|Acknowledge what scares you, then move forward anyway.
Outwork the odds.|When you lack natural advantages, rely on relentless effort and skill.
Faithfulness in small responsibilities prepares you for larger ones.|Luke 16:10
Stay disciplined in the dark.|Keep your standards high even when no one is watching.
Suffering produces perseverance; perseverance builds character; character creates hope.|Romans 5:3–4
True strength is used to serve.|Power has value when it protects and lifts others.
Choose hope over cynicism.|Expecting better outcomes gives you the energy to build them.
Do not grow tired of doing what is right—consistent effort yields results in time.|Galatians 6:9
Character is shown through restraint.|Knowing when not to use force is as important as having it.
Testing of your resolve builds endurance, which develops maturity and completeness.|James 1:2–4
Small acts of kindness matter.|Everyday integrity shapes the world more than grand gestures.
Lead by example.|People follow what you model, not just what you say.
Even if you fall seven times, get back up.|Proverbs 24:16
Stay grounded in your values.|External success should never erode your core principles.
Hardship may press you on every side, but it does not have to crush you.|2 Corinthians 4:8–9
Never give up on people.|Believe in the capacity for others—and yourself—to improve.
Walk by faith, not just by sight.|Trust the process even when the full path is not yet visible.
Focus on today’s responsibilities instead of worrying about tomorrow.|Matthew 6:34
Perseverance builds character.|Enduring hardship develops patience, resilience, and hope.
Guard your heart and mind, because everything you do flows from them.|Proverbs 4:23
Serve with humility.|Put the needs of others ahead of your own ego.
Work with excellence.|Treat every task, large or small, as worth your best effort.
Replace anxiety with gratitude and prayer to maintain inner peace.|Philippians 4:6–7
Strength is found in surrender.|Admitting your limits opens the door to deeper resilience.
Trust in wisdom beyond your own understanding, and your path will become clear.|Proverbs 3:5–6
Guard your mind and heart.|What you consistently focus on shapes the direction of your life.
Do not grow weary of doing good.|Consistent right action produces results in its proper time.
Let your actions be guided by love and integrity in everything you do.|1 Corinthians 16:14
Love is the highest standard.|Measure your success by how well you treat the people around you.`.split('\n').map(l => l.split('|'));
const FALL = WORDS.find(w => w[1] === 'Proverbs 24:16');

// ---- Saved on this phone. A day: { w: workout, x: { workout: [ticks] }, h: [habits], c: { habit: how many so far }, kg: { lift: weight }, ok: every rep done } ----
const $ = id => document.getElementById(id);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { alert('This could not be saved. Private Browsing may be on.'); } };
let log = read('today.v1', {}), checks = read('today.checks', {}), goals = { ...GOALS, ...read('today.goals', {}) };
if (!read('today.goals', {}).work) goals.water = GOALS.water;                               // targets saved before 4 litres became the standard
const save = () => write('today.v1', log);

// ---- Dates. A new day starts at 4 am, a week on Monday. ----
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dateOf = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (k, n) => { const d = dateOf(k); d.setDate(d.getDate() + n); return iso(d); };
const now = () => { const d = new Date(); d.setHours(d.getHours() - 4); return iso(d); };
const monday = k => plus(k, -((dateOf(k).getDay() + 6) % 7));
const days = (a, b) => Math.round((dateOf(b) - dateOf(a)) / 864e5);
let today = now(), at = today;
// Moves on to the new day after a night in the background, but never in the middle of a workout or an open question.
function roll() { if (Run.on || $('sheet').open || now() === today) return; document.activeElement?.blur(); today = at = now(); draw(); }

// ---- The logic ----
const did = k => { const e = log[k]; return e && Object.keys(e.x || {}).find(w => e.x[w].length) | 0; };        // which workout was done, or 0
const ticked = k => HABITS.filter(h => log[k]?.h?.includes(h[0])).length;
const habitsDone = k => ticked(k) === HABITS.length || BEFORE.every(id => log[k]?.h?.includes(id));
const first = () => Object.keys(log).filter(did).sort()[0];
const weekFor = k => { const f = first(); return f && f < k ? days(monday(f), monday(k)) / 7 + 1 : 1; };
const easy = k => weekFor(k) % 4 === 0;                         // every fourth week is lighter
const point = k => weekFor(k) < 5 ? 0 : weekFor(k) < 11 ? 1 : 2;
// Due in weeks 1, 9 and 13, or the week after if it was missed.
const testDue = k => [1, 2, 9, 10, 13, 14].includes(weekFor(k)) && !checks[point(k)]?.cindy && !Array.from({ length: 14 }, (_, n) => plus(monday(k), n - 7)).some(d => did(d) === CINDY);
// The plan decides. Mon and Wed: 1 and 2 in turn (the Cindy test comes first in check-in weeks). Thu and Sat: boxing. Fri: 3. Tue and Sun: nothing.
function turn(k) { const last = Object.keys(log).filter(d => d < k && [1, 2].includes(did(d))).sort().pop(); return last && did(last) === 1 ? 2 : 1; }
function planned(k) {
  const day = dateOf(k).getDay();
  return OFF[day] ? 0 : day === 5 ? 3 : CLASS[day] ? BOX : testDue(k) ? CINDY : turn(k);
}
// A day ahead: what the plan will ask for if every workout before it gets done.
function ahead(k) {
  let w = 0, last = 0, tested = false;
  for (let d = today; d <= k; d = plus(d, 1)) {
    w = did(d) || log[d]?.w || planned(d);
    if (d > today && [1, 2, CINDY].includes(w)) w = testDue(d) && !tested ? CINDY : last ? 3 - last : turn(d);
    if (w === 1 || w === 2) last = w; if (w === CINDY) tested = true;
  }
  return w;
}
const workoutFor = k => did(k) || log[k]?.w || (k > today ? ahead(k) : planned(k));
// Sunday is the buffer: offer the first gym workout missed this week, if any.
function missed(k) {
  const f = first(); if (dateOf(k).getDay() || !f) return 0;
  const gaps = [0, 1, 2, 3, 4, 5].map(n => plus(monday(k), n)).filter(d => d >= f && !did(d) && planned(d)).map(d => planned(d) < 3 ? turn(k) : planned(d));
  return gaps.find(w => w !== BOX) || gaps[0] || 0;
}
const repsFor = (n, k) => Array.isArray(n) ? n[easy(k) ? 0 : Math.min(n.length - 1, Math.floor((weekFor(k) - 1) / 4))] : n;      // easy weeks go back to the first number
const plates = n => Math.max(2.5, Math.round(n / 2.5) * 2.5);
function weightFor(lift, k) {
  if (log[k]?.kg?.[lift]) return log[k].kg[lift];
  const last = Object.keys(log).filter(d => d < k && did(d) && log[d].kg?.[lift] && !easy(d)).sort().pop();
  if (!last) return 20;
  const kg = log[last].kg[lift];
  return easy(k) ? plates(kg * .65) : kg + (log[last].ok ? LIFTS[lift][1] : 0);
}
const known = (lift, k) => Object.keys(log).some(d => d < k && did(d) && log[d].kg?.[lift]);
const lifts = w => (PLAN[w]?.a || []).filter(m => m[2]).map(m => m[2]);
const entry = () => log[at] ??= { x: {}, h: [] };

function swap(w) { const e = entry(); if (w) e.w = w; else delete e.w; save(); $('sheet').open && $('sheet').close(); draw(); }
function nudge(lift, by) { const kg = Math.max(2.5, weightFor(lift, at) + by); (entry().kg ??= {})[lift] = kg; save(); draw(); if ($('sheet').open) moves(workoutFor(at)); }
// Prayer and Bible, focus blocks, meals and water are counted, the rest are one tap.
const parts = id => id === 'pray' ? 2 : id === 'clean' ? 3 : id === 'work' ? goals.work : id === 'water' ? Math.ceil(goals.water / .5) : 0;
const has = id => !!log[at]?.h?.includes(id);
const count = id => has(id) ? parts(id) : Math.min(log[at]?.c?.[id] || 0, parts(id));
function mark(id, on) { const e = entry(); e.h = e.h.filter(x => x !== id).concat(on ? [id] : []); save(); draw(); }
function step(id, by) { const n = Math.max(0, count(id) + by), e = entry(); (e.c ??= {})[id] = Math.min(n, parts(id)); mark(id, n >= parts(id)); }
function habit(id) {
  if (parts(id)) return step(id, has(id) ? -1 : 1);
  mark(id, !has(id));
}
function standard() {
  const row = (k, l, type, unit) => `<label class="goal"><span>${l}</span><input ${type} data-k="${k}" onchange="goal(this)">${unit ? `<i>${unit}</i>` : ''}</label>`, num = 'inputmode="decimal"';
  sheet(`<h2 tabindex="-1" autofocus>Your standard</h2>${row('work', 'Work', num, 'blocks')}${row('water', 'Water', num, 'litres')}${row('pray', 'Pray', num, 'min')}${row('food', 'Food', 'maxlength="44"')}<div class="act"><button class="start" onclick="shut()">Done</button></div>`);
  document.querySelectorAll('.goal input').forEach(el => el.value = goals[el.dataset.k]);
}
function goal(el) {
  const k = el.dataset.k, v = el.value.trim(), n = parseFloat(v.replace(',', '.')), max = k === 'water' ? 5 : k === 'work' ? 8 : 180, words = k === 'food';
  if (words ? v : n > 0) {
    const was = count(k); goals[k] = words ? v : k === 'water' ? Math.min(max, Math.max(.5, Math.round(n * 2) / 2)) : Math.min(max, Math.round(n) || 1);
    if (parts(k) && log[at]) { (log[at].c ??= {})[k] = was; log[at].h = log[at].h.filter(x => x !== k).concat(was >= parts(k) ? [k] : []); save(); }
  }
  el.value = goals[k]; write('today.goals', goals); draw();
}
// Cindy rounds, typed or tapped in on the panel. Entering them also ticks the workout off.
function rounds(by) {
  const n = Math.min(99, Math.max(0, (parseInt($('count').value) || 0) + by));
  $('count').value = n || ''; (checks[point(at)] ??= {}).cindy = n || undefined; write('today.checks', checks);
  if (n && did(at) !== CINDY) finish(CINDY); else progress();
}
function finish(w) {
  const e = entry(); e.w = w;
  lifts(w).forEach(l => (e.kg ??= {})[l] = weightFor(l, at));
  e.x[w] = PLAN[w].a ? [0, 1, 2, 3, 4] : [0];
  save(); draw();
  if (lifts(w).length) sheet(`<h2>Got every rep?</h2><div class="act"><button class="start quiet" onclick="reps(false)">Not quite</button><button class="start" onclick="reps(true)">Yes</button></div>`);
}
function reps(ok) { entry().ok = ok; save(); $('sheet').close(); draw(); }
function toggleDone(w) { if (did(at) === w) { const e = entry(); delete e.x[w]; delete e.ok; if (w !== CINDY) delete e.w; save(); draw(); } else finish(w); }

// ---- Screens ----
const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const shade = k => { const w = did(k), h = habitsDone(k); return w && h ? 'b' : w ? 'w' : h ? 'h' : ''; };
const speak = k => dateOf(k).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }) + (did(k) ? ', workout done' : '') + (habitsDone(k) ? ', all habits done' : '');
function sheet(html) { $('sheet').innerHTML = html; $('sheet').open || $('sheet').showModal(); }
const shut = () => { document.activeElement?.blur(); $('sheet').close(); };                  // leaving the box first saves what was typed
function show(tab) {
  document.activeElement?.blur();
  if (tab === 'home') at = today;
  ['home', 'progress'].forEach(t => $(t).hidden = t !== tab);
  document.querySelectorAll('#tabs button').forEach(b => b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  scrollTo(0, 0); draw();
}
function openDay(k) { show('home'); at = k; draw(); }

function panel() {
  const w = workoutFor(at), p = PLAN[w], done = did(at) === w && w;
  if (at > today) return `<div class="title"><span>${p ? p.name : OFF[dateOf(at).getDay()]}</span><small>${w === BOX ? CLASS[dateOf(at).getDay()] : w === CINDY ? '40 min' : p ? `${easy(at) ? 'Easy week' : 'Week ' + weekFor(at)}, 50 min` : ''}</small></div>${p && w !== BOX ? `<p class="tip">Tap a move to see how</p><div class="board">${board(w, at)}</div>` : ''}`;
  if (!p) { const m = missed(at); return `<div class="title"><span>${OFF[dateOf(at).getDay()]}</span></div>${m ? `<div class="act"><button class="start quiet" onclick="swap(${m})">Make up ${PLAN[m].name}</button></div>` : ''}`; }
  const saved = read('today.run', 0), resume = saved && saved.k === at && saved.w === w, go = (t, quiet) => `<button class="start ${quiet ? 'quiet' : ''}" onclick="Run.start(${w})">${resume ? 'Resume' : t}</button>`;
  const check = `<button class="done" aria-pressed="${!!done}" aria-label="Workout done" onclick="toggleDone(${w})">${icon('check')}</button>`;
  const title = (n, t) => `<button class="title" onclick="moves(${w})" aria-label="${n}, see the whole workout"><span>${n}${icon('list')}</span><small>${t}</small></button>`;
  if (w === BOX) return `${title('Boxing', CLASS[dateOf(at).getDay()] || 'Class or sparring')}<div class="act">${check}${done ? '<div class="start quiet mid1">Done</div>' : go('No class? Start bag', true)}</div>`;
  if (w === CINDY) return `${title('Cindy test', '40 min')}<div class="lift"><span>Rounds</span><div><button onclick="rounds(-1)" aria-label="One round less">−</button><input id="count" inputmode="numeric" maxlength="3" aria-label="Rounds done" placeholder="0" value="${checks[point(at)]?.cindy || ''}" onchange="rounds(0)"><button onclick="rounds(1)" aria-label="One round more">+</button></div></div><div class="act">${check}${done ? '<div class="start quiet mid1">Done</div>' : go('Start')}</div>`;
  return title(p.name, `${easy(at) ? 'Easy week' : 'Week ' + weekFor(at)}, 50 min`)
    + lifts(w).map(l => lift(l, !done && !known(l, at))).join('')
    + `<div class="act">${check}${done ? `<button class="start quiet" onclick="moves(${w})">Done</button>` : go('Start')}</div>`;
}
// The first weight is yours to set. After that the app does it, and you can still correct it from the list of moves.
const lift = (l, set) => `<div class="lift ${set ? '' : 'set'}"><span>${LIFTS[l][0]}</span><div>${set ? `<button onclick="nudge('${l}', -2.5)" aria-label="Less weight">−</button>` : ''}<b>${weightFor(l, at)} <i>kg</i></b>${set ? `<button onclick="nudge('${l}', 2.5)" aria-label="More weight">+</button>` : ''}</div></div>`;
// The whole workout as one list: reps, moves, weights and times. Each row's id matches the steps in script().
function board(w, k) {
  const p = PLAN[w], steps = script(w, k), row = (id, n, name, sub, kg) => `<div data-row="${id}" data-how="${name}"><b>${n}</b><span>${name}${sub ? `<small ${kg ? `data-kg="${id}"` : ''}>${sub}</small>` : ''}</span></div>`;
  const mins = f => Math.round(steps.filter(x => f(x.at || '')).reduce((a, x) => a + x.s, 0) / 60), head = (t, m) => `<h3><span>${t}</span><span>${m} min</span></h3>`;
  const loose = (id, t, names) => `${head(t + ', 1 min each', names.length)}<div data-row="${id}" class="loose"><span>${names.join(', ')}</span></div>`;
  let mid;
  if (w === BOX) mid = head('11 rounds, 1 min rest', mins(a => a[0] === 'a')) + row('a0', '2m', 'Jab, cross, hook', 'Rounds 1, 3, 5, 7, 9, 11') + row('a1', '2m', 'Light and fast', 'Rounds 2, 4, 6, 8, 10');
  else if (w === CINDY) mid = head('5 times: 4 min, then 2:30 rest', 30) + row('a0', 10, 'Push-ups') + row('a0', 15, 'Air squats');
  else {
    const secs = WORK[(weekFor(k) - 1) % 12], kg = i => { const all = steps.filter(x => x.at === 'a' + i).map(x => x.kg); return all[0] ? (all[0] === all[4] ? all[0] : `${all[0]}, ${all[1]}, then ${all[4]}`) + ' kg' : ''; };
    mid = head('5 rounds, 1 min each, 1 off', mins(a => a[0] === 'a')) + p.a.map((m, i) => row('a' + i, repsFor(m[1], k), m[0], kg(i), true)).join('')
      + head(`5 rounds, ${60 - secs}s off, 1 min rest`, 19) + p.b.map(([n, tip], i) => row('b' + i, secs + 's', n, tip)).join('');
  }
  return loose('w', 'Warm-up', WARM) + mid + loose('c', 'Cool-down', COOL);
}
// Opens or closes the how-to under a move. Not during a guided workout, where the whole list has to stay in view.
document.addEventListener('click', e => {
  const r = e.target.closest?.('#sheet [data-how], #panel [data-how]'); if (!r || !HOW[r.dataset.how]) return;
  const open = r.nextElementSibling?.classList.contains('how'); document.querySelectorAll('.how').forEach(p => p.remove());
  if (!open) { const p = document.createElement('p'); p.className = 'how'; p.textContent = HOW[r.dataset.how]; r.after(p); p.scrollIntoView({ block: 'nearest' }); }
});
function moves(w) {
  const open = did(at) !== w, l = lifts(w).filter(l => known(l, at)), swapped = log[at]?.w;
  sheet(`<p class="tip">Tap a move to see how</p><div class="board">${board(w, at)}</div>` + (open ? l.map(l => lift(l, true)).join('') : '')
    + (open && (swapped || w !== BOX) ? `<div class="act"><button class="start quiet" onclick="${swapped ? 'swap()' : `$('sheet').close(); finish(BOX)`}">${swapped ? 'Back to plan' : 'I boxed instead'}</button></div>` : ''));
}
function line(id) {
  const many = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
  return { early: `Up at ${clockTime(ROUTINE[dateOf(at).getDay()][0][0])}. No snooze.`, pray: `Pray ${many(goals.pray, 'minute')}. Read 1 chapter.`, work: `Stay calm. ${many(goals.work, 'focus block')}, 50 min.`, clean: goals.food, water: `${many(goals.water, 'litre')}, 500 ml at a time`, read: 'One full article, start to finish', scroll: 'No YouTube feed. No Shorts.' }[id];
}
// ---- The day view: a bar from waking up to sleep with a line at the time it is now, and the full list behind it ----
const clockTime = h => `${Math.floor(h) % 12 || 12}:${String(Math.round(h % 1 * 60)).padStart(2, '0')} ${h % 24 < 12 ? 'am' : 'pm'}`;
const hour = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60; return h < 4 ? h + 24 : h; };
const nowAt = (list, h = hour()) => list.findLastIndex(e => e[0] <= h);                      // -1 before waking up
const called = (e, k) => e[1] === 'Gym' && PLAN[workoutFor(k)]?.name || e[1];
// On home days the shift can start an hour earlier or later. Lunch and everything after it move along.
const away = k => ROUTINE[dateOf(k).getDay()].some(e => e[1] === 'Leave for work'), begins = list => list.find(e => e[3] === 'work')?.[0];
function routine(k) {
  const list = ROUTINE[dateOf(k).getDay()], by = begins(list) && !away(k) && read('today.shifts', {})[k] || 0, lunch = list.findIndex(e => e[1] === 'Lunch');
  return by ? list.map((e, i) => i < lunch ? e : [e[0] + by, ...e.slice(1)]) : list;
}
function moveShift(n, by) {
  const k = plus(monday(at), n), all = read('today.shifts', {}), start = begins(routine(k)) + by; if (start < 13 || start > 15) return;
  all[k] = (all[k] || 0) + by; if (!all[k]) delete all[k]; write('today.shifts', all);
  const y = $('sheet').scrollTop; day(n); $('sheet').scrollTop = y; draw();
}
function strip() {
  const list = routine(at), from = list[0][0], to = list.at(-1)[0], live = at === today, i = live ? nowAt(list) : -1, next = list[i + 1];
  $('bar').innerHTML = list.slice(0, -1).map((e, n) => `<i class="${e[3]}" style="flex:${list[n + 1][0] - e[0]}"></i>`).join('') + (live ? `<u style="left:${Math.min(100, Math.max(0, (hour() - from) / (to - from) * 100))}%"></u>` : '');
  $('doing').textContent = !live ? 'Day plan' : i < 0 ? 'Sleep' : called(list[i], at);
  $('until').textContent = !live ? `${clockTime(from)} to ${clockTime(to)}` : next ? `${called(next, at)} ${clockTime(next[0])}` : `Wake up ${clockTime(routine(plus(at, 1))[0][0])}`;
}
function hours(k) {
  const list = routine(k), i = k === today ? nowAt(list) : -1;
  return list.map((e, j) => `<div class="${e[3]} ${j === i ? 'at' : j < i ? 'past' : ''}" ${j === i ? 'aria-current="time"' : ''}><span>${clockTime(e[0])}</span><b>${called(e, k)}</b>${e[2] ? `<small>${e[2]}</small>` : ''}</div>`).join('');
}
function day(n = (dateOf(at).getDay() + 6) % 7) {
  const k = plus(monday(at), n), start = begins(routine(k)), turnBy = (by, sign, label) => `<button onclick="moveShift(${n}, ${by})" ${start + by < 13 || start + by > 15 ? 'disabled' : ''} aria-label="${label}">${sign}</button>`;
  sheet(`<div class="pick">${[0, 1, 2, 3, 4, 5, 6].map(d => `<button ${d === n ? 'aria-current="date" autofocus' : ''} aria-label="${dateOf(plus(monday(at), d)).toLocaleDateString(undefined, { weekday: 'long' })}" onclick="day(${d})">${'MTWTFSS'[d]}</button>`).join('')}</div>
    <div class="hours">${hours(k)}</div>${start && !away(k) && k >= today ? `<div class="lift"><span>Shift starts</span><div>${turnBy(-.5, '−', 'Half an hour earlier')}<b>${clockTime(start)}</b>${turnBy(.5, '+', 'Half an hour later')}</div></div>` : ''}
    <a class="start quiet mid1" href="webcal://${location.host}${location.pathname.replace(/[^/]*$/, '')}forge.ics">Get alerts on iPhone</a>`);
  $('sheet').scrollTop = 0; document.querySelector('.hours .at')?.scrollIntoView({ block: 'nearest' });
}
function draw() {
  const d = dateOf(at), mon = monday(at);
  $('date').textContent = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  $('weekday').textContent = d.toLocaleDateString(undefined, { weekday: 'long' });
  $('score').textContent = `${ticked(at)}/${HABITS.length}`;
  $('week').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(n => { const k = plus(mon, n); return `<button class="${shade(k)} ${k > today ? 'later' : ''}" ${k === at ? 'aria-current="date"' : ''} aria-label="${speak(k)}" onclick="at = '${k}'; draw()">${'MTWTFSS'[n]}${k === at ? '<svg class="ring" viewBox="0 0 60 60" preserveAspectRatio="none"><path pathLength="1" d="M44 9C28 1 5 8 4 29c-1 20 18 27 33 24 17-3 23-19 17-32C49 9 32 4 17 9"/></svg>' : ''}</button>`; }).join('')
    + (mon === monday(today) ? `<button class="turn" aria-label="Next week" onclick="at = plus(monday(today), 7); draw()">${icon('next')}</button>` : `<button class="turn ${mon > today ? 'back' : ''}" aria-label="Back to today" onclick="at = today; draw()">${icon('next')}</button>`);
  const later = at > today;                                                                  // a day ahead shows its routine and workout, nothing to tick
  ['score', 'words', 'habits', 'standard'].forEach(id => $(id).hidden = later); $('hours').hidden = !later; $('hours').innerHTML = later ? hours(at) : ''; $('now').disabled = later;
  $('panel').innerHTML = panel();
  $('panel').className = PLAN[workoutFor(at)] ? '' : 'off';
  const y = plus(at, -1), slipped = at === today && log[y]?.h?.length;                       // a habit you keep but missed yesterday is pointed out today
  HABITS.forEach(([id], i) => {
    const r = $('habits').children[i], b = r.firstElementChild, on = has(id), n = parts(id), c = count(id), miss = slipped && !on && !log[y].h.includes(id) && Object.keys(log).some(d => d < y && log[d].h?.includes(id));
    b.setAttribute('aria-checked', on); r.classList.toggle('miss', !!miss);
    r.querySelector('small').textContent = line(id);
    r.querySelector('em').textContent = miss ? 'Missed yesterday' : '';
    if (n) { r.querySelector('.parts').innerHTML = Array.from({ length: n }, (_, j) => `<i class="${j < c ? 'on' : ''}"></i>`).join(''); r.lastElementChild.hidden = !c; b.setAttribute('aria-label', `${HABITS[i][1]}, ${c} of ${n}, ${line(id)}`); }
  });
  const [say, from] = slipped && ticked(y) < HABITS.length ? FALL : WORDS[Math.abs(days('2026-12-28', at)) % WORDS.length];
  $('words').firstElementChild.textContent = say; $('words').lastElementChild.textContent = from;
  strip(); progress();
}
function progress() {
  const n = weekFor(today), began = Object.keys(log).sort()[0] || today, start = plus(monday(today), -7 * (Math.min(n, 13) - 1)), done = Object.keys(log).filter(did);
  $('weekNo').textContent = n; $('of').hidden = n > 13;
  $('grid').innerHTML = Array.from({ length: 91 }, (_, i) => { const k = plus(start, i); return `<button class="${shade(k)} ${k === today ? 'now' : ''}" ${k > today ? 'disabled' : ''} aria-label="${speak(k)}" onclick="openDay('${k}')"></button>`; }).join('');
  const span = Math.max(1, Math.min(7, days(began, today) + 1)), ticks = Array.from({ length: span }, (_, i) => i ? Math.min(log[plus(today, -i)]?.h?.length || 0, HABITS.length) : ticked(today)).reduce((a, b) => a + b, 0);
  const inWeek = done.filter(k => k >= monday(today)).length;
  $('stats').innerHTML = `<div><b>${inWeek}/5</b><span>This week</span></div><div><b>${done.length}</b><span>Workouts</span></div><div><b>${Math.round(100 * ticks / span / HABITS.length)}%</b><span>Habits, 7 days</span></div>`;
  $('checks').innerHTML = ['Start', 'Day 60', 'Day 90'].map((t, i) => `<div class="${point(today) === i ? 'on' : ''}"><h2>${t}</h2>${[['kg', 'Weight, kg'], ['waist', 'Waist, cm'], ['cindy', 'Cindy rounds']].map(([f, l]) => `<label>${l}<input inputmode="decimal" placeholder="–" value="${checks[i]?.[f] ?? ''}" onchange="check(${i}, '${f}', this)"></label>`).join('')}</div>`).join('');
}
function check(i, f, el) { const v = parseFloat(el.value.replace(',', '.')); (checks[i] ??= {})[f] = v > 0 && v < 1000 ? v : undefined; el.value = checks[i][f] ?? ''; write('today.checks', checks); }

// ---- The guided workout ----
// Every workout runs 40 to 50 minutes, with a rest after every two or three sets.
function script(w, k) {
  const list = (names, at) => names.map(n => ({ n, s: 60, t: 'prep', at })), out = list(WARM, 'w');
  if (w === BOX) for (let r = 0; r < 11; r++) out.push({ n: r % 2 ? 'Light and fast' : 'Jab, cross, hook', s: 120, t: 'work', r, of: 11, at: 'a' + r % 2 }, { n: 'Rest', s: 60, t: 'rest', r, of: 11, at: 'a' });
  else if (w === CINDY) for (let r = 0; r < 5; r++) out.push({ n: '10\u00a0push\u2011ups, 15\u00a0squats', s: 240, t: 'work', count: true, at: 'a0', r, of: 5 }, { n: 'Rest', s: 150, t: 'rest', r, of: 5, at: 'a', tap: true });
  else {
    const p = PLAN[w], secs = WORK[(weekFor(k) - 1) % 12];
    for (let r = 0; r < 5; r++) { p.a.forEach(([n, reps, l], i) => out.push({ n, reps: repsFor(reps, k), s: 60, t: 'work', at: 'a' + i, r, of: 5, kg: l && (i ? weightFor(l, k) : plates(weightFor(l, k) * RAMP[r])) })); r < 4 && out.push({ n: 'Rest', s: 60, t: 'rest', r, of: 5, at: 'a' }); }
    out.push({ n: 'Rest', s: 120, t: 'rest', at: 'a' });
    for (let r = 0; r < 5; r++) { p.b.forEach(([n], i) => out.push({ n, s: secs, t: 'work', at: 'b' + i, r, of: 5 }, { n: 'Rest', s: 60 - secs, t: 'rest', r, of: 5 })); r < 4 && out.push({ n: 'Rest', s: 60, t: 'rest', r, of: 5 }); }
  }
  while (out.at(-1).t === 'rest') out.pop();
  out.push(...list(COOL, 'c'));
  return out.reduce((a, s) => { const l = a.at(-1); l && l.t === 'rest' && s.t === 'rest' ? l.s += s.s : a.push(s); return a; }, []);      // back-to-back rests become one
}
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const Run = {
  on: false, playing: false, list: [], i: 0, end: 0, left: 0, rounds: 0, heard: 0,
  start(w) {
    const old = read('today.run', 0), same = old && old.k === at && old.w === w;
    this.w = w; this.k = at; this.list = script(w, at); this.on = true;
    this.i = same ? Math.min(old.i, this.list.length - 1) : 0; this.left = Math.min(same ? old.left : Infinity, this.list[this.i].s * 1000); this.rounds = same ? old.rounds : 0;
    $('rows').innerHTML = board(w, at); this.row = this.dots = null;
    $('run').hidden = false; document.body.style.overflow = 'hidden';
    try { navigator.audioSession && (navigator.audioSession.type = 'transient'); this.audio ??= new (window.AudioContext || webkitAudioContext)(); this.audio.resume(); } catch {}
    this.play();
  },
  play() { this.end = Date.now() + this.left; this.playing = true; this.heard = 0; clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 100); this.awake(); this.paint(); },
  pause() { this.left = Math.max(0, this.end - Date.now()); this.playing = false; clearInterval(this.timer); this.lock?.release?.().catch(() => {}); this.lock = null; this.keep(); this.paint(); },
  toggle() { this.playing ? this.pause() : this.play(); },
  async awake() { try { const lock = await navigator.wakeLock?.request('screen'); if (this.playing && !this.lock) { this.lock = lock; lock?.addEventListener?.('release', () => this.lock === lock && (this.lock = null)); } else lock?.release(); } catch {} },
  keep() { write('today.run', { k: this.k, w: this.w, i: this.i, left: this.left, rounds: this.rounds }); },
  // Only two sounds: a beep for each of the last 5 seconds, and a longer tone when a set starts.
  beep(f, s) { const a = this.audio; if (!a || a.state !== 'running') return; const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g).connect(a.destination); g.gain.setValueAtTime(.35, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + s); o.start(); o.stop(a.currentTime + s); },
  tick() {
    this.left = this.end - Date.now();
    if (this.left < -180000) { this.end = Date.now() + this.list[this.i].s * 1000; return this.pause(); }                 // phone was away a long time: wait here
    while (this.left <= 0) {                                                            // catches up after a short screen lock
      if (this.i === this.list.length - 1) return this.finish();
      this.i++; this.left += this.list[this.i].s * 1000; this.heard = 0;
      if (this.left > 0) { this.end = Date.now() + this.left; this.list[this.i].t === 'work' && this.beep(990, .5); this.keep(); }
    }
    const s = Math.ceil(this.left / 1000); if (s <= 5 && s !== this.heard) { this.heard = s; this.beep(660, .12); }
    this.paint();
  },
  go(by) {
    if (by > 0 && this.i === this.list.length - 1) return this.finish();
    if (by < 0 && this.list[this.i].s * 1000 - this.left > 3000) by = 0;                // first tap restarts this move, next goes back
    this.i = Math.max(0, this.i + by); this.left = this.list[this.i].s * 1000; this.end = Date.now() + this.left; this.heard = 0; this.keep(); this.paint();
  },
  count() { this.rounds++; this.keep(); this.paint(); },
  paint() {
    const s = this.list[this.i], secs = Math.max(0, Math.ceil(this.left / 1000)), set = (id, t) => $(id).textContent === t || ($(id).textContent = t);
    $('run').className = s.t; $('level').style.transform = `scaleY(${Math.max(0, this.left) / 1000 / s.s})`;
    set('left', clock(secs)); set('say', s.count ? `${this.rounds} rounds` : s.t === 'work' ? `Round ${s.r + 1}\u00a0of\u00a0${s.of}` : s.n);
    const to = s.t === 'rest' ? this.list.slice(this.i).find(x => x.t !== 'rest') : s, mark = to.at + s.t;                              // in a rest, the row that comes next is outlined
    if (this.row !== mark) { this.row = mark; document.querySelectorAll('#rows [data-row]').forEach(el => el.className = `${el.classList.contains('loose') ? 'loose' : ''} ${el.dataset.row === to.at ? (s.t === 'rest' ? 'next' : 'now') : ''}`); }
    document.querySelectorAll('#rows [data-kg]').forEach(el => { const x = this.list.slice(this.i).find(x => x.at === el.dataset.kg); if (x && el.textContent !== `${x.kg} kg`) el.textContent = `${x.kg} kg`; });      // the weight for the next set of each lift
    $('tap').hidden = !s.count && !s.tap;
    set('total', `${Math.ceil((this.left / 1000 + this.list.slice(this.i + 1).reduce((a, x) => a + x.s, 0)) / 60)} min`);
    const r = `${s.of || 0}-${s.r}`; if (this.dots !== r) { this.dots = r; $('rounds').innerHTML = s.of ? Array.from({ length: s.of }, (_, i) => `<i class="${i <= s.r ? 'on' : ''}"></i>`).join('') : ''; }
    if (this.icon !== this.playing) { this.icon = this.playing; $('play').innerHTML = icon(this.playing ? 'pause' : 'play'); $('play').setAttribute('aria-label', this.playing ? 'Pause' : 'Play'); }
    document.querySelector('meta[name=theme-color]').content = getComputedStyle($('run')).getPropertyValue(secs >= s.s ? '--full' : '--pale').trim();
  },
  close() { if (this.playing) this.pause(); this.hide(); draw(); roll(); },
  hide() { this.on = false; $('run').hidden = true; document.body.style.overflow = ''; document.querySelector('meta[name=theme-color]').content = '#0B0B0D'; },
  finish() {
    this.playing && this.pause(); this.hide(); localStorage.removeItem('today.run'); at = this.k;
    if (this.w === CINDY && this.rounds) { (checks[point(at)] ??= {}).cindy = this.rounds; write('today.checks', checks); }
    finish(this.w);
  }
};

$('habits').innerHTML = HABITS.map(([id, n]) => `<div class="row"><button role="checkbox" data-id="${id}" onclick="habit('${id}')"><span class="box">${icon('check')}</span><span class="txt"><b>${n}</b><small></small><em></em>${parts(id) ? '<span class="parts"></span>' : ''}</span></button>${parts(id) ? `<button class="less" aria-label="One less, ${n}" onclick="step('${id}', -1)">−</button>` : ''}</div>`).join('');
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => show(b.dataset.tab));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (Run.playing) { Run.left = Run.end - Date.now(); Run.keep(); } return; }
  strip();
  if (Run.playing) { Run.awake(); Run.audio?.resume?.(); return; }
  roll();
});
show('home');
setInterval(() => document.hidden || strip(), 20000);
navigator.storage?.persist?.();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
