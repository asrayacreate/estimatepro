EstimatePro ERP — Deployment Package
=====================================
By Asraya Create · WhatsApp 9801069733 · asrayacreate.ac@gmail.com

WHAT'S IN THIS FOLDER
---------------------
  index.html ................ The app (rename of "EstimatePro ERP.html").
  manifest.json ............. PWA manifest (install + icon + name).
  service-worker.js ......... Offline support (caches the app).
  icons/ .................... App icons (192, 512, maskable).
  _PRIVATE_key-generator.html  YOUR seller tool — see warning below.

HOW TO DEPLOY (GitHub Pages / any web host)
-------------------------------------------
1. Upload index.html, manifest.json, service-worker.js and the icons/ folder
   to the SAME directory (the web root).
2. Open the site over HTTPS (GitHub Pages is HTTPS by default).
   - PWA install + offline only work over HTTPS, not file://.
3. On a phone, the browser will offer "Add to Home Screen" / "Install".
4. After installing, the app works fully OFFLINE.

>>> Keep all files together. The app loads manifest.json, service-worker.js
    and icons/ by relative path. If you move one, fix the others.

!!! DO NOT UPLOAD _PRIVATE_key-generator.html TO YOUR PUBLIC SITE !!!
--------------------------------------------------------------------
This file generates valid license keys. Anyone who can open it can make
unlimited free keys. Keep it on YOUR computer only. Open it locally
(double-click) when you need to issue a key to a paying customer.

ISSUING A LICENSE (your workflow)
---------------------------------
1. Customer pays you.
2. Open _PRIVATE_key-generator.html on your computer.
3. Click "Generate Key" (optionally type the customer's name for your records).
4. Send the key via the WhatsApp button, or Copy and send it yourself.
5. Customer opens the app -> Profile -> License -> paste key -> Upgrade.
   (Or, after the 7-day trial ends, on the trial-expired screen.)

NOTES
-----
- Trial is 7 days from first open; then a key is required.
- Keys are validated by a private algorithm (checksum). No internet needed
  to activate. Legacy keys you already sold still work.
- This is offline licensing: strong against casual copying, but a determined
  user could still share a key. For full protection, add online activation
  later (a small server that checks each key) — ask Asraya Create.
- Customers should regularly Export a backup (Profile -> Data) to avoid
  losing data if they clear their browser.
