// Writes forge.ics, the calendar with the alerts, from the day plan in app.js. Run: node calendar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const here = f => new URL(f, import.meta.url), js = readFileSync(here('app.js'), 'utf8');
const plan = new Function(js.slice(js.indexOf('const shift ='), js.indexOf('// ---- End of the day plan')) + 'return ROUTINE;')();
const two = n => String(n).padStart(2, '0'), text = t => t.replace(/[\\;,]/g, '\\$&'), out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Forge//Day plan//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Forge', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D'];
for (const [d, list] of Object.entries(plan)) list.forEach(([h, name, note, , alert], i) => {
  if (!alert) return;
  // Times carry no time zone, so they follow the phone. The first week starts on Monday 28 December 2026.
  const t = new Date(Date.UTC(2026, 11, 28 + (+d + 6) % 7, 0, Math.round(h * 60))), mins = Math.min(60, Math.round((list[i + 1][0] - h) * 60));
  out.push('BEGIN:VEVENT', `UID:${d}-${name.toLowerCase().replace(/\W+/g, '-')}@forge`, 'DTSTAMP:20261228T000000Z', `DTSTART:${t.getUTCFullYear()}${two(t.getUTCMonth() + 1)}${two(t.getUTCDate())}T${two(t.getUTCHours())}${two(t.getUTCMinutes())}00`, `DURATION:PT${mins}M`, 'RRULE:FREQ=WEEKLY', `SUMMARY:${text(name)}`, ...(note ? [`DESCRIPTION:${text(note)}`] : []), 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${text(name)}`, 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT');
});
writeFileSync(here('forge.ics'), [...out, 'END:VCALENDAR', ''].join('\r\n'));
