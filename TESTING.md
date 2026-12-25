# V11.0 validation

Performed in the development environment:

- Node syntax check of all JS files.
- Loaded every app script in a Node VM with a lightweight DOM/storage mock, rendered all seven screens and verified all 248 recipe entries have numbered methods.
- Exercised timer start, pause, resume, cancel, reset and expiry, guided workout progression and logging, recipe serving logging and ingredient scaling, recipe filtering, and weekly meal generation.
- Parsed the generated HTML for seven screens: checked duplicate IDs and compiled all 273 inline event handlers.

These are logic and markup checks, not a real browser or physical iPhone test. Browser binaries were unavailable in the environment. The responsive layout is designed to fit narrow Safari screens, but actual rendering, camera, OCR, API, service-worker updating and full touch interaction have not been verified on a real iPhone.

Suggested device acceptance checks:

1. Open in Safari in portrait and landscape; check every tab and expand recipe and workout cards. No horizontal overflow or clipped controls should be present.
2. Start a 1-minute timer, switch to another page, return using the timer shortcut, pause/resume and cancel. Start again and allow it to expire.
3. Change recipe servings, log the meal, check diary totals, generate a week and a shopping list.
4. Start a guided workout and log completion. Check settings, backup and restore with a disposable test profile.
5. Reopen online and verify cache diagnostics. Test offline use, then reconnect for food lookups.
