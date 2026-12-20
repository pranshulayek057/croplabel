# Clothing Vision Label Cropper: upload-ready folder (v9.1)

There are 22 files in ONE folder, with no sub-folders. Keep it that way.

## 1. Upload to GitHub (every time)
1. Extract the ZIP on your computer.
2. GitHub repo -> "Add file" -> "Upload files".
3. Open the extracted folder, press Ctrl+A (select all files) and drag them into the GitHub page.
   Drag the files themselves, not the folder and not the ZIP.
4. Click "Commit changes". Wait 2-5 minutes.
5. Open the site on your phone. A "New version ready - Reload" message will come; tap Reload.

## 2. What is new
v9.8: Link devices. Link the PC and phones once (the link button at the top). Labels cropped on the PC then reach
Box Picking and Audit & Scan on the phones by themselves. Dispatch done clears the list on all devices; otherwise it is
removed 5 hours after it was sent. Audit list: newest scans on top. One-time cloud setup: see FIREBASE-LINK-SETUP.txt.

v9.1: centred section headings with icons (Crop, Audit & scan, How it works, Questions), neater FAQ, tidier phone buttons and filters, PC settings panel scrolls on its own.

v9:
- Live scan progress while scanning: a ring with %, "29 / 32 parcels scanned", Verified / Left / Duplicates,
  one small block per parcel (up to 60 parcels), and "Still to scan" chips when 5 or fewer are left.
- A big green "Verified - 4 of 10 done - 6 left" card on the live camera (red for a duplicate).
- Celebration (sound, vibration, confetti, voice) when the last parcel is scanned.
- Voice: English / Hindi / Off (next to "Sound & vibration").
- Look & feel button (the half-moon icon): Auto / Light / Dark, 5 colour themes,
  festival looks (Diwali, Holi, Tiranga, Christmas). "Auto" turns on a festival look by itself on those dates.
- New drawings in the upload boxes and on the "Audit complete" card.

## 3. Easy edits (open index.html in Notepad / VS Code, press Ctrl+F)
Change only the text inside the quotes '...' and keep the commas.

| What you want to change      | Search for (Ctrl+F)         |
|------------------------------|-----------------------------|
| Rotating quotes in the hero  | `var qs = [`                |
| Big title "Clothing Vision"  | `class="mega"`              |
| Hero paragraph               | `class="lead"`              |
| 4 stat cards (6 / 0 uploads) | `class="statrow"`           |
| Welcome pill text            | `Welcome, seller`           |
| Festival greeting lines      | `var FEST_MSG`              |
| Festival dates               | `var DIWALI =` AND `w(['2026-11-08'` (both places, same dates) |
| "Audit complete" messages    | `var AU_DONE_MSGS`          |
| Spoken words (voice)         | `function auSay`            |
| Colour theme colours         | `data-accent=sunset` (also ocean / forest / royal) |

### After ANY edit (so every user gets it)
1. Open `sw.js` and find the line `const VERSION = '...';`
2. Change the text inside the quotes to anything new, for example `'2027-01-05a'`.
3. Upload BOTH `index.html` and `sw.js` (or simply all files again).

## 4. Check after upload (1 minute)
- These must open (not 404): `.../icon-192.png`, `.../sw.js`, `.../pdf.min.js`, `.../font-display.woff2`
- If the app ever says "[Missing: xyz.js ...]", that file was not uploaded. Upload it next to index.html.

## 5. Phone install (Android, Chrome)
1. Open the link in Chrome and wait for "Ready to work offline".
2. Tap Install App -> Install. Look in the app drawer; long-press -> Add to home screen.
3. Icon not added? Settings > Apps > Chrome > Permissions > "Home screen shortcuts" -> Allow, then install again.

## Legal

- Privacy, terms and licences: open the app and tap **Privacy, terms & licences** at the bottom.
- Full open-source licence texts: `THIRD-PARTY-LICENSES.txt` (keep this file in the folder).
- Independent tool, not affiliated with Flipkart, Shopsy, Meesho, Valmo, Amazon or Myntra.
