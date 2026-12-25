# Fit2027 V10 — iPhone installation

1. Download Fit2027-v10-source.zip and save it to Files. Tap the ZIP in Files to extract it.
2. In Safari open https://github.com/signup and create a free account. Verify your email. Do not purchase a plan.
3. Open https://github.com/new. Name the repository Fit2027, select Public, add a README, and create it. For an upgrade use your existing repository instead, after exporting a backup.
4. In the repository choose Add file > Upload files (request Desktop Website in Safari if necessary). Choose Browse in the file picker, open the extracted folder and select the application files inside it, not the ZIP or folder itself. Commit changes to main. You can also do this step on a computer.
5. Open repository Settings > Pages. Under Build and deployment choose Deploy from a branch, main, / (root), then Save. Wait for deployment and use Visit site. The address is normally https://YOUR-USERNAME.github.io/Fit2027/ (replace YOUR-USERNAME with your actual username).
6. Open that HTTPS address in Safari on iPhone. Tap Share (or page menu then Share), Add to Home Screen, enable Open as Web App if shown, and tap Add.
7. Launch Fit2027 from its new home-screen icon. Complete setup and review your targets. Import an existing backup if necessary. Allow camera access when scanning food. Manual barcode entry is available.
8. In Settings check offline cache, then test opening the app in airplane mode. Online food lookup and initial external scanner/OCR library loading need internet.

Keep backups in Files or iCloud Drive, not in the public GitHub repository. The repository contains public source code, not your diary. Browser data is local, may be cleared by iOS, and Safari and home-screen app storage may differ. Export before upgrades or deleting the app. For upgrades keep the same URL, upload all new files, wait for deployment, close and reopen the app online (possibly twice). Do not clear site data without a backup.

Troubleshooting: 404 means check deployment and that index.html is at repository root. If Pages is missing, check repository visibility and settings. If camera fails, verify HTTPS and camera permission, then try manual barcode entry. If Add to Home Screen is missing, scroll to Edit Actions. No live website has been deployed for you.

Apple guide: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/27/ios/27
