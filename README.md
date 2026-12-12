# Clothing Vision Label Cropper - upload-ready (FLAT folder, no sub-folders)

All 22 files sit in ONE folder on purpose: no folders to lose while uploading.

## Upload to GitHub (web)
1. Repo -> "Add file" -> "Upload files".
2. Open this folder on your computer, press Ctrl+A (select all 22 files) and DRAG them into the GitHub page.
   Do NOT drag the folder itself, and do NOT upload the ZIP - upload the files inside.
3. Same names overwrite the old ones. Commit. Wait 1-2 minutes.
4. Files that must exist at https://pranshulayek057.github.io/croplabel/ :
   index.html sw.js manifest.json favicon.ico apple-touch-icon.png favicon-32.png favicon-48.png logo.svg
   icon-192.png icon-512.png icon-maskable-192.png icon-maskable-512.png
   pdf.min.js pdf.worker.min.js pdf-lib.min.js zxing.min.js screenshot-narrow.png screenshot-wide.png
   font-display.woff2 font-body.woff2 font-mono-500.woff2 font-mono-600.woff2

## Verify (1 minute)
Open each in the browser - must show an image / code, not 404:
.../icon-192.png   .../icon-512.png   .../sw.js   .../pdf.min.js   .../pdf.worker.min.js
If the app says "[Missing: xyz.js ...]" that file was not uploaded.

## Phone (Android)
1. Chrome -> open the link. Wait for "Ready to work offline".
2. Install App -> Install. Look in the APP DRAWER, long-press -> Add to home screen.
3. Not appearing? Settings > Apps > Chrome > Permissions > "Home screen shortcuts" -> Allow, reinstall.
4. Old design still showing? Chrome > site settings > Clear & reset data for the site, reload twice.

Home-screen icon behaviour is NOT confirmed until tested on a real phone.
