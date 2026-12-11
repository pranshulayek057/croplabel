# Clothing Vision Label Cropper - PWA upgrade (upload-ready)

## Upload (GitHub Pages)
1. Open your repo (the one serving https://pranshulayek057.github.io/croplabel/).
2. Upload EVERYTHING in this folder to the repo root, keeping the structure:
   index.html, manifest.json, sw.js, favicon.ico, apple-touch-icon.png, icons/, lib/, screenshots/, tools/ (optional).
3. Commit. Wait 1-2 min for Pages to rebuild.
4. Keep the /croplabel/ path. If the URL changes, update APP_URL in index.html.
5. After any later edit run `python3 tools/stamp-version.py` (optional - the SW also revalidates in background).

## Check on a PC (2 min)
- Open /icons/icon-192.png, /icons/icon-512.png, /icons/icon-maskable-512.png, /apple-touch-icon.png, /favicon.ico -> all must show an image (HTTP 200).
- Chrome DevTools > Application > Manifest: no errors, 4 PNG icons. Service Workers: activated.
- Network tab "Offline" + reload: app still opens; crop a PDF.
- Install icon in the address bar -> Install; the installed window must not show the hero/Install button.

## Real-device checklist (Realme GT Neo 3T, Android) - NOT yet verified by me
1. Chrome: open the https link. Wait for the "ready offline" message.
2. Open the icon URLs above in the phone browser - all must load.
3. Tap Install App -> Install. 
4. Look in the APP DRAWER first (swipe up). Then long-press the icon -> Add to home screen.
5. If nothing was added: Settings > Apps > Chrome > Permissions (ColorOS wording varies) > "Home screen shortcuts" -> Allow. Then uninstall the app and install again.
6. Open the installed app: no hero/Install button, bottom nav visible, dark mode toggle works.
7. Crop a PDF, then Audit & Scan with live camera (needs https, works on Pages).
8. Deploy an update later and reopen the app twice: "New version ready - Reload" toast appears.

The home-screen icon fix must be treated as UNCONFIRMED until step 3-5 pass on a real phone.

## Also test: iPhone Safari (Share > Add to Home Screen uses apple-touch-icon.png), Chrome/Edge on PC.
