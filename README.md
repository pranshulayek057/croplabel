# Clothing Vision Label Cropper & Dispatch Scanner v9.10.4

**Crop marketplace shipping labels, pick the right products, and check every parcel before the courier takes it.** Made for Indian online sellers. Free, runs in the browser on a phone or computer, and works offline after the first visit.

**Open the app:** https://pranshulayek057.github.io/croplabel/

<p>
  <img src="./1-crop-desktop.png" alt="Crop section on a computer: labels grouped by product, each with its own PDF" width="760">
</p>
<p>
  <img src="./2-box-picking.png" alt="Box Picking: box 01, pick up 3 products for 2 orders" width="220">
  <img src="./3-audit-scan.png" alt="Audit and Scan: 4 of 14 parcels verified" width="220">
  <img src="./4-audit-complete.png" alt="Audit complete: 14 of 14 parcels scanned" width="220">
</p>
<p>
  <img src="./5-link-devices.png" alt="Link devices: connect the PC and phones once" width="220">
  <img src="./6-festival-dark.png" alt="Dark mode with the Diwali festival look" width="220">
</p>

*The screenshots use made-up demo orders.*

## How it works

| Step | Section | What you do |
|---|---|---|
| 1 | **Crop** | Upload the label PDFs. Print the cropped labels, product by product. |
| 2 | **Box Picking** | Scan a box. The app says how many products to pick up from it. |
| 3 | **Audit & Scan** | Scan every packed parcel. Missing and repeated labels are found before dispatch. |

## Features

### Crop
- Reads label PDFs from **Flipkart, Shopsy, Meesho, Amazon and Myntra**, including mixed uploads. Other PDFs can be cropped by hand.
- Prints on 4 × 6 or 3 × 5 inch thermal paper, at the exact cropped size, or on A4 (1, 2 or 4 labels per sheet).
- Makes a separate PDF for each product, and sorts by marketplace, courier, SKU or box number.
- **All labels combined:** one PDF with every cropped label, with Download, Open and Print.
- Shows which parcels need more than 1 product.
- Optional order and SKU summary page, and a CSV export.

### Box Picking
- Scan the QR sticker on a box to see and hear how many products to pick up.
- Items without a box, such as shirts and kurtas, are shown one by one with name and size.
- Scan a shipping label to find out which box or item it is for.
- The box list is set up for Clothing Vision's own products. For any other seller, every product is listed by name and size.

### Audit & Scan
- Scan with the phone camera, a photo or a USB scanner, or type the last 6 to 7 digits of the order number.
- Warns about repeated labels and parcels that need more than 1 product.
- Lists every label that was not scanned, ready to print again.
- Voice in English or Hindi, live progress, and a CSV report.

### Link devices (optional)
- Link the PC and phones once with a QR code. After that, labels cropped on the PC reach Box Picking and Audit & Scan on the phones by themselves.
- Picked and verified marks stay in step on all linked devices.

### Device approval (Pranshu Layek Admin)
- When the owner turns **Lock** on, a new phone or PC asks for approval once: name, business, and PC or Mobile. A phone can also ask by scanning the PC's link QR.
- The owner approves, rejects, revokes or removes devices in **Pranshu Layek Admin** (https://pranshulayek057.github.io/admin/), a separate app for phone and PC with the same live data on both.
- Plans (weekly, monthly, yearly, day-wise, custom date or lifetime), work reports, notifications and optional messages.

### Looks
- Light and dark themes, 8 colours, and festival looks that turn on by themselves on their dates.

## Privacy

- Label PDFs are read **on your own device** and are never uploaded. There are no accounts.
- **Link devices** sends only the day's list: order number, AWB, SKU, product, size, colour, courier and quantity. Customer names, phone numbers and addresses are not sent.
- That list is encrypted on the PC. The key is only inside the link QR, so the cloud service cannot read the list.
- The list is deleted when you tap **Dispatch done**. If you do not, a linked device deletes it once 5 hours have passed.
- **Device approval** saves only what is needed to approve a device and show work reports: the name and business typed on the device, PC or Mobile, the system and browser name, when the app was opened and closed, and how many labels, boxes and parcels were done. No label contents and no customer details. It is stored in the admin's Google Firebase project, only the admin can see it, and work records are deleted after about 35 days. Users can ask the admin to remove their details.

## Install

1. Open https://pranshulayek057.github.io/croplabel/ in Chrome or Edge.
2. Tap **Install App**.
3. It opens like a normal app. Updates install by themselves and show what changed.

## For the owner

- [HOW-TO-UPLOAD.txt](HOW-TO-UPLOAD.txt): how to upload a new version, and small text edits.
- [FIREBASE-LINK-SETUP.txt](FIREBASE-LINK-SETUP.txt): one-time cloud setup for Link devices.
- Pranshu Layek Admin: open https://pranshulayek057.github.io/admin/ and set the admin PIN once.

## Licence

© 2026 Pranshu Layek. All rights reserved. The source code is visible here only because the app is hosted on GitHub Pages. It may not be copied, modified, sold or hosted elsewhere without written permission. See [LICENSE.txt](LICENSE.txt). Third-party components keep their own licences: see [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt).

Flipkart, Shopsy, Meesho, Valmo, Amazon and Myntra are trademarks of their owners. This is an independent tool and is not affiliated with any of them.
