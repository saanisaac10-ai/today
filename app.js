// ---- Your plan. Change it here. ----
const LIFTS = { squat: ['Smith squat', 5], dead: ['Hex deadlift', 5], press: ['Smith press', 2.5], row: ['Smith row', 2.5] };   // name, kg added after a clean session
const PLAN = {                                                  // a: 5 rounds, one move a minute, then a minute off. b: 5 rounds, a minute each then a minute off.
  1: { name: 'Squat & push', a: [['Smith squat', 5, 'squat'], ['Push-ups', 10], ['Kettlebell swings', 15]], b: ['Battle ropes', 'Plank'] },
  2: { name: 'Lift & press', a: [['Hex deadlift', 5, 'dead'], ['Smith press', 10, 'press'], ['Air squats', 15]], b: ['Farmer’s walk', 'Rope slams'] },
  3: { name: 'Pull & core', a: [['Smith row', 5, 'row'], ['Glute bridges', 10], ['Sit-ups', 15]], b: ['Farmer’s walk', 'Plank'] },
  4: { name: 'Boxing' },
  5: { name: 'Cindy test' }
};
const BOX = 4, CINDY = 5, OFF = { 0: 'Open day', 4: 'Rest day' };
const WARM = ['Arm circles', 'Easy squats', 'Shadow box', 'Hip hinges', 'Shadow box'], COOL = ['Slow breaths', 'Hip stretch', 'Chest stretch', 'Hamstrings', 'Slow breaths'];
const RAMP = [.6, .8, 1, 1, 1], WORK = [30, 35, 40, 30, 35, 40, 45, 30, 40, 45, 50, 30];
// Each habit has a clear finish line. The numbers are yours to change in the app, under "Set your standard".
const HABITS = [['early', 'Up early'], ['pray', 'Pray & Bible'], ['work', 'Focus & work hard'], ['clean', 'Eat clean'], ['water', 'Water'], ['read', 'Read Folio'], ['scroll', 'No doomscrolling']];
const BEFORE = ['early', 'top', 'clean', 'water', 'read', 'pray', 'grateful', 'hopeful'];      // the eight until 30 December 2026: full days from then stay full
const GOALS = { up: '06:00', work: 3, food: 'Protein first. No sugar.', water: 4, pray: 5 };

// ---- Saved on this phone. A day: { w: workout, x: { workout: [ticks] }, h: [habits], c: { habit: how many so far }, kg: { lift: weight }, ok: every rep done, fix: what to do better tomorrow } ----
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
// The plan decides. Mon and Wed: 1 and 2 in turn (the Cindy test comes first in check-in weeks). Tue and Sat: boxing. Fri: 3. Thu and Sun: nothing.
function turn(k) { const last = Object.keys(log).filter(d => d < k && [1, 2].includes(did(d))).sort().pop(); return last && did(last) === 1 ? 2 : 1; }
function planned(k) {
  const day = dateOf(k).getDay();
  return OFF[day] ? 0 : day === 5 ? 3 : day === 2 || day === 6 ? BOX : testDue(k) ? CINDY : turn(k);
}
const workoutFor = k => did(k) || log[k]?.w || planned(k);
// Sunday is the buffer: offer the first gym workout missed this week, if any.
function missed(k) {
  const f = first(); if (dateOf(k).getDay() || !f) return 0;
  const gaps = [0, 1, 2, 3, 4, 5].map(n => plus(monday(k), n)).filter(d => d >= f && !did(d) && planned(d)).map(d => planned(d) < 3 ? turn(k) : planned(d));
  return gaps.find(w => w !== BOX) || gaps[0] || 0;
}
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
  sheet(`<h2 tabindex="-1" autofocus>Your standard</h2>${row('up', 'Up by', 'type="time"')}${row('work', 'Work', num, 'blocks')}${row('water', 'Water', num, 'litres')}${row('pray', 'Pray', num, 'min')}${row('food', 'Food', 'maxlength="44"')}<div class="act"><button class="start" onclick="shut()">Done</button></div>`);
  document.querySelectorAll('.goal input').forEach(el => el.value = goals[el.dataset.k]);
}
function goal(el) {
  const k = el.dataset.k, v = el.value.trim(), n = parseFloat(v.replace(',', '.')), max = k === 'water' ? 5 : k === 'work' ? 8 : 180, words = k === 'up' || k === 'food';
  if (words ? v : n > 0) {
    const was = count(k); goals[k] = words ? v : k === 'water' ? Math.min(max, Math.max(.5, Math.round(n * 2) / 2)) : Math.min(max, Math.round(n) || 1);
    if (parts(k) && log[at]) { (log[at].c ??= {})[k] = was; log[at].h = log[at].h.filter(x => x !== k).concat(was >= parts(k) ? [k] : []); save(); }
  }
  el.value = goals[k]; write('today.goals', goals); draw();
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
  if (!p) { const m = missed(at); return `<div class="title"><span>${OFF[dateOf(at).getDay()]}</span></div>${m ? `<div class="act"><button class="start quiet" onclick="swap(${m})">Make up ${PLAN[m].name}</button></div>` : ''}`; }
  const saved = read('today.run', 0), resume = saved && saved.k === at && saved.w === w, go = (t, quiet) => `<button class="start ${quiet ? 'quiet' : ''}" onclick="Run.start(${w})">${resume ? 'Resume' : t}</button>`;
  const check = `<button class="done" aria-pressed="${!!done}" aria-label="Workout done" onclick="toggleDone(${w})">${icon('check')}</button>`;
  const title = (n, t) => `<button class="title" onclick="moves(${w})" aria-label="${n}, see the whole workout"><span>${n}${icon('list')}</span><small>${t}</small></button>`;
  if (w === BOX) return `${title('Boxing', 'Class or sparring')}<div class="act">${check}${done ? '<div class="start quiet mid1">Done</div>' : go('No class? Start bag', true)}</div>`;
  if (w === CINDY) return `${title('Cindy test', '40 min')}<div class="act">${check}${done ? `<button class="start quiet" onclick="show('progress')">${checks[point(at)]?.cindy ? checks[point(at)].cindy + ' rounds' : 'Add rounds'}</button>` : go('Start')}</div>`;
  return title(p.name, `${easy(at) ? 'Easy week' : 'Week ' + weekFor(at)}, 45 min`)
    + lifts(w).map(l => lift(l, !done && !known(l, at))).join('')
    + `<div class="act">${check}${done ? `<button class="start quiet" onclick="moves(${w})">Done</button>` : go('Start')}</div>`;
}
// The first weight is yours to set. After that the app does it, and you can still correct it from the list of moves.
const lift = (l, set) => `<div class="lift ${set ? '' : 'set'}"><span>${LIFTS[l][0]}</span><div>${set ? `<button onclick="nudge('${l}', -2.5)" aria-label="Less weight">−</button>` : ''}<b>${weightFor(l, at)} <i>kg</i></b>${set ? `<button onclick="nudge('${l}', 2.5)" aria-label="More weight">+</button>` : ''}</div></div>`;
// The whole workout as one list: reps, moves, weights and times. Each row's id matches the steps in script().
function board(w, k) {
  const p = PLAN[w], steps = script(w, k), row = (id, n, name, sub, kg) => `<div data-row="${id}"><b>${n}</b><span>${name}${sub ? `<small ${kg ? `data-kg="${id}"` : ''}>${sub}</small>` : ''}</span></div>`;
  const mins = f => Math.round(steps.filter(x => f(x.at || '')).reduce((a, x) => a + x.s, 0) / 60), head = (t, m) => `<h3><span>${t}</span><span>${m} min</span></h3>`;
  const loose = (id, t, names) => `${head(t + ', 1 min each', names.length)}<div data-row="${id}" class="loose"><span>${names.join(', ')}</span></div>`;
  let mid;
  if (w === BOX) mid = head('11 rounds, 1 min rest', mins(a => a[0] === 'a')) + row('a0', '2m', 'Jab, cross, hook', 'Rounds 1, 3, 5, 7, 9, 11') + row('a1', '2m', 'Light and fast', 'Rounds 2, 4, 6, 8, 10');
  else if (w === CINDY) mid = head('5 times: 4 min, then 2:30 rest', 30) + row('a0', 5, 'Rows a side') + row('a0', 10, 'Push-ups') + row('a0', 15, 'Air squats');
  else {
    const secs = WORK[(weekFor(k) - 1) % 12], kg = i => { const all = steps.filter(x => x.at === 'a' + i).map(x => x.kg); return all[0] ? (all[0] === all[4] ? all[0] : `${all[0]}, ${all[1]}, then ${all[4]}`) + ' kg' : ''; };
    mid = head('5 rounds, 1 min each, 1 off', mins(a => a[0] === 'a')) + p.a.map((m, i) => row('a' + i, m[1], m[0], kg(i), true)).join('') + head('Rest', 2)
      + head(`5 rounds, ${60 - secs}s off, 1 min rest`, 14) + p.b.map((n, i) => row('b' + i, secs + 's', n)).join('');
  }
  return loose('w', 'Warm-up', WARM) + mid + loose('c', 'Cool-down', COOL);
}
function moves(w) {
  const open = did(at) !== w, l = lifts(w).filter(l => known(l, at)), swapped = log[at]?.w;
  sheet(`<div class="board">${board(w, at)}</div>` + (open ? l.map(l => lift(l, true)).join('') : '')
    + (open && (swapped || w !== BOX) ? `<div class="act"><button class="start quiet" onclick="${swapped ? 'swap()' : `$('sheet').close(); finish(BOX)`}">${swapped ? 'Back to plan' : 'I boxed instead'}</button></div>` : ''));
}
function line(id) {
  const many = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
  return { early: `Up at ${goals.up.replace(/^0/, '')}. No snooze.`, pray: `Pray ${many(goals.pray, 'minute')}. Read 1 chapter.`, work: `Stay calm. ${many(goals.work, 'focus block')}, 50 min.`, clean: goals.food, water: `${many(goals.water, 'litre')}, 500 ml at a time`, read: 'One full article, start to finish', scroll: 'No YouTube feed. No Shorts.' }[id];
}
function draw() {
  const d = dateOf(at), mon = monday(at);
  $('date').textContent = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  $('weekday').textContent = d.toLocaleDateString(undefined, { weekday: 'long' });
  $('score').textContent = `${ticked(at)}/${HABITS.length}`;
  $('week').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(n => { const k = plus(mon, n); return `<button class="${shade(k)}" ${k === at ? 'aria-current="date"' : ''} ${k > today ? 'disabled' : ''} aria-label="${speak(k)}" onclick="at = '${k}'; draw()">${'MTWTFSS'[n]}${k === at ? '<svg class="ring" viewBox="0 0 60 60" preserveAspectRatio="none"><path pathLength="1" d="M44 9C28 1 5 8 4 29c-1 20 18 27 33 24 17-3 23-19 17-32C49 9 32 4 17 9"/></svg>' : ''}</button>`; }).join('');
  $('panel').innerHTML = panel();
  $('panel').className = PLAN[workoutFor(at)] ? '' : 'off';
  const y = plus(at, -1), slipped = at === today && log[y]?.h?.length;                       // a habit you keep but missed yesterday is pointed out today
  HABITS.forEach(([id], i) => {
    const r = $('habits').children[i], b = r.firstElementChild, on = has(id), n = parts(id), c = count(id), miss = slipped && !on && !log[y].h.includes(id) && Object.keys(log).some(d => d < y && log[d].h?.includes(id));
    b.setAttribute('aria-checked', on); r.classList.toggle('miss', !!miss);
    r.querySelector('small').textContent = line(id);
    r.querySelector('em').textContent = `0${i + 1}${miss ? ' Missed yesterday' : ''}`;
    if (n) { r.querySelector('.parts').innerHTML = Array.from({ length: n }, (_, j) => `<i class="${j < c ? 'on' : ''}"></i>`).join(''); r.lastElementChild.hidden = !c; b.setAttribute('aria-label', `${HABITS[i][1]}, ${c} of ${n}, ${line(id)}`); }
  });
  const fix = log[plus(at, -1)]?.fix;                                                    // last night's line comes back in the morning
  $('fixed').hidden = !fix; $('fixed').lastElementChild.textContent = fix || '';
  const mine = log[at]?.fix || ''; if ($('fix').value.trim() !== mine) $('fix').value = mine;
  progress();
}
function fix(v) { v = v.trim(); if (!v && !log[at]) return; entry().fix = v || undefined; save(); }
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
// Every workout runs 40 to 45 minutes, with a rest after every two or three sets.
function script(w, k) {
  const list = (names, at) => names.map(n => ({ n, s: 60, t: 'prep', at })), out = list(WARM, 'w');
  if (w === BOX) for (let r = 0; r < 11; r++) out.push({ n: r % 2 ? 'Light and fast' : 'Jab, cross, hook', s: 120, t: 'work', r, of: 11, at: 'a' + r % 2 }, { n: 'Rest', s: 60, t: 'rest', r, of: 11, at: 'a' });
  else if (w === CINDY) for (let r = 0; r < 5; r++) out.push({ n: '5 rows a side, 10\u00a0push\u2011ups, 15\u00a0squats', s: 240, t: 'work', count: true, at: 'a0', r, of: 5 }, { n: 'Rest', s: 150, t: 'rest', r, of: 5, at: 'a', tap: true });
  else {
    const p = PLAN[w], secs = WORK[(weekFor(k) - 1) % 12];
    for (let r = 0; r < 5; r++) { p.a.forEach(([n, reps, l], i) => out.push({ n, reps, s: 60, t: 'work', at: 'a' + i, r, of: 5, kg: l && (i ? weightFor(l, k) : plates(weightFor(l, k) * RAMP[r])) })); r < 4 && out.push({ n: 'Rest', s: 60, t: 'rest', r, of: 5, at: 'a' }); }
    out.push({ n: 'Rest', s: 120, t: 'rest' });
    for (let r = 0; r < 5; r++) { p.b.forEach((n, i) => out.push({ n, s: secs, t: 'work', at: 'b' + i, r, of: 5 }, { n: 'Rest', s: 60 - secs, t: 'rest', r, of: 5 })); r < 4 && out.push({ n: 'Rest', s: 60, t: 'rest', r, of: 5 }); }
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
  hide() { this.on = false; $('run').hidden = true; document.body.style.overflow = ''; document.querySelector('meta[name=theme-color]').content = '#1F1D1D'; },
  finish() {
    this.playing && this.pause(); this.hide(); localStorage.removeItem('today.run'); at = this.k;
    if (this.w === CINDY) { (checks[point(at)] ??= {}).cindy = this.rounds || undefined; write('today.checks', checks); }
    finish(this.w);
  }
};

$('habits').innerHTML = HABITS.map(([id, n]) => `<div class="row"><button role="checkbox" data-id="${id}" onclick="habit('${id}')"><span class="box">${icon('check')}</span><span class="txt"><em></em><b>${n}</b><small></small>${parts(id) ? '<span class="parts"></span>' : ''}</span></button>${parts(id) ? `<button class="less" aria-label="One less, ${n}" onclick="step('${id}', -1)">−</button>` : ''}</div>`).join('');
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => show(b.dataset.tab));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (Run.playing) { Run.left = Run.end - Date.now(); Run.keep(); } return; }
  if (Run.playing) { Run.awake(); Run.audio?.resume?.(); return; }
  roll();
});
show('home');
navigator.storage?.persist?.();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
