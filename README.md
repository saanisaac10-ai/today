# Forge

A workout and daily habits app for iPhone. No account, works offline, everything stays on the phone.

- **Today:** tick each habit when you reach its target. Set your standard changes the targets. Press Start for a guided workout, minute by minute. Tap the workout's name for the full list. Tap a move to see how to do it.
- **Day view:** the bar shows what to do now and what comes next. Tap it for the whole day, any day of the week. Tap a day ahead, or the arrow for next week, to see its routine and workout. On home days, "Shift starts" moves lunch and everything after it (the Calendar alerts stay at the usual times). "Get alerts on iPhone" adds the routine to the Calendar app, which sends the alerts.
- **Weights:** set your first weight; after each session with every rep done, the next one goes up. Push-ups, swings and crunches go up every four weeks. Every fourth week is lighter.
- **Progress:** thirteen weeks of dots, and check-ins at the start, day 60 and day 90.

Open the page in Safari, tap Share, then Add to Home Screen. To change the plan or habits, edit the top of `app.js`. After changing the day plan, run `node calendar.mjs` to update `forge.ics`.
