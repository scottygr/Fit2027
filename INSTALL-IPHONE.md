# Fit2027 V11.0 — installation and upgrade for iPhone

## Already using V10? Upgrade at the same address

1. Open your existing Fit2027 app. In Settings, export a backup. If you use multiple local profiles, switch to each one and export separately. Store backups privately in Files or iCloud Drive.
2. Download Fit2027-v11-source.zip. Save it in Files and tap the ZIP to extract it.
3. Sign in to GitHub and open your existing Fit2027 repository (the same one used for V10). Select **Add file > Upload files**. In Safari you may need Request Desktop Website; alternatively use a computer.
4. Browse to the extracted folder, select ALL files inside it, and upload to the same published folder as V10 (usually the repository root). Commit the changes to the existing published branch (usually main). Select the contents, not the ZIP itself. In particular, index.html, style.css, app.js, recipes11.js, v11.js and sw.js must all be replaced or added.
5. Wait for the GitHub Pages deployment to complete. Open the existing HTTPS address in Safari while online. Close all old Fit2027 tabs/app windows and reopen. The update may require another close and reopen after the service worker downloads the new cache.
6. Check the top-left brand shows **V11.0**. Your existing home-screen icon can be kept. The same URL and storage keys are designed to preserve existing records; no reinstallation should be necessary. If records are missing, restore your backup in Settings. Do not clear Safari website data or delete the home-screen app without first exporting your records.
7. Open Meals > Kitchen tools, start the cooking timer, pause, resume and cancel. Try a recipe in Meals > Recipes; adjust servings and check that ingredients change. Check the bottom navigation and Settings buttons fit your phone.

## First installation (free)

1. Extract the ZIP in Files or on a computer. Create a free GitHub account at https://github.com/signup and verify your email.
2. Open https://github.com/new, create a public repository named Fit2027, and initialise it.
3. In the repository choose Add file > Upload files. Upload all the extracted application files to the root and commit them to main. Do not upload personal backups, diaries or photographs.
4. Open Settings > Pages. Choose Deploy from a branch, main, / (root), and Save. Wait for the deployment and open Visit site. The address is normally https://YOUR-USERNAME.github.io/Fit2027/ (substitute your own username and repository name).
5. Open that HTTPS URL in Safari on iPhone. Tap Share (or the page menu then Share), scroll to Add to Home Screen, enable Open as Web App if shown, and tap Add. Launch Fit2027 from the new icon. The app can also be used directly in Safari.
6. Complete setup, check your profile and targets, and allow camera access only when needed. Manual barcode entry is available.
7. While online, check the offline cache in Settings; then test reopening in airplane mode. Core screens can work offline when cached. Food lookup and initial external scanner/OCR library loading need internet.

## Notes

- No app subscription, paid API or Apple Developer membership required; external free hosting/services can change their terms.
- Public GitHub hosting exposes source code. The inherited default example profile includes a name and example measurements/preferences; edit the defaults in app.js before public hosting if you do not want those defaults visible. Do not upload personal data or backups.
- Fit2027 stores data locally rather than syncing to the cloud. Safari and home-screen app storage may differ. Export from the app you actually use; restore only a trusted backup. Clearing site data or deleting an app can lose records.
- New timer controls work during an active app session. Keep the app open for reliable countdown updates; alarms while locked, closed or suspended are not guaranteed.
- If you see a 404, confirm that Pages deployed successfully and index.html is in the published directory. If the camera fails, test HTTPS and permissions, or type the barcode.
- Physical iPhone and live external-service testing remain outstanding. No website has been deployed on your behalf in this package.
