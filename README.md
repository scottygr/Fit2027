# Fit2027 V11.0

See INSTALL-IPHONE.md for the V11 upgrade and fresh installation. Older release notes are retained below for reference.

A dependency-free fitness PWA. No subscription, account, or paid API. Source files are plain HTML, CSS and JavaScript.

## Run locally on a computer
1. Extract the ZIP.
2. Install Python 3 if not already installed.
3. Open a terminal in the Fit2027 folder and run `python -m http.server 8000` (Windows may use `py -m http.server 8000`).
4. Open http://localhost:8000 in your browser. Keep the terminal open while using it. You can also open index.html directly for basic features, but installation and camera access may not work.

## Install on iPhone/iPad for free
Host the files on an HTTPS static host. GitHub Pages is one option: create a free GitHub account, create a public repository, upload the contents of the Fit2027 folder to its root, then Settings > Pages > Deploy from a branch > main / root > Save. Open the published URL in Safari, tap Share > Add to Home Screen. Do not upload personal backup files or photos to the repository. Free hosting terms can change. On Android use Chrome's Install app/Add to Home screen menu when available. On desktop use the browser's install option if offered.

## Features and limitations
- Barcode lookup and food search require internet and Open Food Facts availability. Native live camera barcode detection is browser-dependent and generally unavailable in iPhone Safari; type the barcode there. No AI photo calorie recognition: attach a meal photo and enter values manually. Check food labels; missing nutrient values are treated as zero in totals.
- Diary, habits, measurements, photos, training history, rest timer, 28-day rotating meal suggestions from 16 recipes, shopping checklist and local rule-based coaching work without paid services. Recipes are approximate, not nutritionally complete plans; shopping list is ingredients only, not quantities. Training is a beginner bodyweight programme with text instructions, not a gym-specific adaptive programme or illustrated videos. No automatic step tracking or Apple Health integration. Programme progression is time-based; reduce intensity as needed.
- Data stays in localStorage on the current browser/origin. No cloud sync or encryption beyond device/browser protections. Clearing site data can erase it. Photos are compressed but storage is limited. Export JSON backups regularly and keep them private. Restore only trusted backups. The offline cache is installed after first successful hosted visit. External food lookups do not work offline.
- Initial targets are editable estimates, not medical prescriptions. Seek professional advice for persistent fatigue or other symptoms before increasing exercise intensity.
- Source: Open Food Facts, https://world.openfoodfacts.org/ (ODbL). No bundled external libraries.
- Validation: JavaScript syntax checked with Node; live API, browser camera, PWA installation and device compatibility have not been tested on physical devices.

## Version 2.0 upgrade
Export a backup in v1 Settings before updating. Replace all hosted files with v2 files at the same URL to retain local data; close all old app windows and reopen to activate the new service worker. If necessary reload again. Restore backup if moving to a new origin/device. V2 adds 84 recipe variations (100 total), recipe search, guided exercise illustrations and rest countdowns, completion-based progression, weekly reports and milestones. Safari barcode fallback uses a pinned free ZXing library from jsDelivr, requiring internet on load and camera permission; manual lookup remains available. No automatic cloud sync: transfer backups manually. No AI meal photo estimation. Illustrations are simplified, not animated. Nutrition estimates require verification. Browser/device camera and live API behavior require real-device testing.

## Version 3 upgrade
Export a backup from V2 first. Replace all hosted files with these files at the same origin and path. Close all app tabs and reopen after the service worker updates. The local storage key is unchanged. New features: browser-side nutrition-label OCR (Tesseract.js CDN, internet required for initial loading), editable custom workouts, optional browser speech guidance, simple animated motion cues on existing exercise illustrations, body measurement charts, adult calorie estimate with explicit apply, and weekly meal prep checklist. OCR is not meal-photo recognition; verify per-100g values and manually correct multi-column labels. Supermarket preference does not retrieve retailer stock or prices. Apple Health integration and device sync are not included. No paid API required. Browser speech, OCR and camera depend on browser support. Syntax checked only; real-device and end-to-end testing still needed.

## V4 upgrade
Back up V2/V3 first, then replace all hosted files at the same URL. V4 fixes the missing V3 script reference in the previous HTML. The local storage key remains fit2027. New: 200 recipe ideas (variations), weekly target-based meal generator, serving preview, daily wellbeing challenges, workout calendar, articulated SVG exercise cues, weekly coaching insights, optional backup reminder on app opening. Calendar plans are not notifications. Step entry remains manual; no fasting timer or Apple Health integration. No cloud sync or automatic photo calorie recognition. OCR and barcode lookup require network access; external free services may change. Nutrition estimates and simplified exercise illustrations require user judgement. Backup reminders are checked at launch, not in the background. No paid service required. JavaScript syntax checked; physical devices and live APIs not tested.

## Version 5 upgrade
Back up from Settings before replacing every hosted file with this release. Keep the same HTTPS origin to retain local records. Close all old app windows and reopen online. V5 adds 250 recipe entries (including variations), adjustable servings, quantity aggregation for generated weekly plans, private side-by-side measurement photos, workout history, conservative recovery-based progression, a goal outlook, and a refreshed mobile style. Shopping quantities do not convert cooked to raw weights; unspecified amounts are flagged. Recipe fibre/sugar are not calculated. No automatic cloud sync or Apple Health integration. External barcode and OCR services still require connectivity. Core assets are cached by the V5 service worker; offline readiness can be checked in Settings. No paid API or subscription is required. Physical device testing is still needed.

## Version 6 upgrade
Back up V5 first, then replace all hosted files with this release at the same HTTPS address. Reopen online to refresh the service worker. The storage key remains `fit2027`.
V6 adds a calendar-based annual programme, paced repetition cues, local keyword-based coach, remaining-calorie meal suggestions, diary editing and copying, 7/30-day reports and print views. The annual plan is a general phased framework, not 365 unique workouts. The timer does not detect movement. No new paid dependencies. Existing food database and OCR require internet. Physical device testing remains necessary.

## Version 7
Adds a regional workout selector, date-specific 2027 template-based activity plans, monthly food diary calendar, personal records, light/dark themes and separate local profiles. Profiles are not security boundaries; back up each individually. Existing V6 data uses the same storage key. Export before upgrading. Recipe photographs, recalculated recipe nutrition, encrypted sync and automatic step counting are not included. No new paid services. Browser and physical-device testing still required.

## V8 upgrade
Back up each profile before replacing all hosted files. V8 retains the same storage keys. New features: ingredient-based recipe calculator (12 reference ingredients, estimated values), reusable meal templates, three extra exercises with static diagrams, guided difficulty selection, weekly review, and password-encrypted current-profile exports (AES-256-GCM, PBKDF2 SHA-256 600,000 iterations). HTTPS or localhost is required for encryption and camera access. The password cannot be recovered. Browser storage itself is not encrypted. Existing recipe estimates and camera implementation are unchanged. No recipe photos, native health integration or cloud sync are included. No new paid services. Real-device testing is required.

## Version 9 upgrade
Back up V8 before replacing all hosted files with this release. Keep the same origin to retain local records. V9 adds 42 reference ingredients, 32 exercises (23 new text-guided movements), a configurable 12-week plan, a cooking timer, editable weekly food cost estimates and 14-day nutrition charts. Default guided workouts remain six movements. The plan is advisory and does not automatically change guided sessions. No live prices, recipe photos, new camera decoder or Apple Health integration. New exercises are not animated. Browser testing was attempted but local navigation was blocked by the environment; physical device testing is still needed. All JavaScript files passed Node syntax checks.

## V10 update
See INSTALL-IPHONE.md for full deployment instructions. V10 adds onboarding, daily focus, guided plan integration, iPhone safe-area styling and icons, cache diagnostics and storage estimates. Existing V9 data key is retained. All JS syntax checked; Chromium DOM injection smoke test rendered seven pages without page errors. Local HTTP navigation blocked by environment, so service worker, camera, real iPhone and end-to-end tests remain outstanding. No new recipe photos, ingredient entries or exercise animations in V10.

## V11.0 — mobile interface and reliability update

- Rebuilt responsive layout for narrow phone screens, with safe-area spacing, wrapping controls, five bottom navigation tabs, and separate Coach and Settings shortcuts.
- Redesigned dark/light interface, dashboard, calorie and macro display, and recipe browsing.
- Fixed the common button renderer so actions containing quotation marks are encoded correctly. Cooking timer has dedicated Start, Pause, Resume and Cancel controls, plus a timer shortcut from recipes. Its deadline remains accurate while navigating in the running app. It does not guarantee alarms while the app is suspended or closed.
- All 248 existing recipe entries (including variations) now include ingredient quantities and numbered cooking instructions. The quantities scale with the selected servings. The 22 base recipes have individual methods and the remaining 226 variations have ingredient-specific generated methods. Existing nutrition estimates were retained; they have not been fully recalculated against the new quantities. Verify labels, ingredients, portion sizes and cooking doneness.
- Retains the V10 app features and storage keys. Backup each local profile before upgrading, and replace every hosted file.
- No new paid dependency, account or subscription. External food lookup, scanner and OCR functionality still depends on free external services and browser support.
- See TESTING.md for the checks performed and outstanding physical iPhone tests.
