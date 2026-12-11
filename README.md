[![GitHub stars](https://img.shields.io/github/stars/mrabr381/Hidden-Chat?style=social)](https://github.com/mrabr381/Hidden-Chat) [![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/muhammadabubakar)

# 🕵️ Hidden Chat

Send secret messages hidden inside ordinary emojis and photos.

🌐 **Live site:** [https://get-hidden-chat.netlify.app/](https://get-hidden-chat.netlify.app/)

![Live demo — the Hidden Chat live stego chat](assets/screenshot.png)

*Screenshot of the live site — the stego chat room with encrypted messages hidden inside innocent cover phrases.*

**Hidden Chat** is a privacy-first, real-time messenger and steganography studio by [**@mrabr381**](https://github.com/mrabr381). It hides password-encrypted messages, original-quality photos, voice notes, and secret documents inside ordinary emojis and casual everyday phrases (zero-width carriers) or inside image pixels, and lets you chat in real time inside password-bound hashed rooms — the server stores ciphertext plus minimal presence metadata, never plaintext or passwords.

## ✨ What it does

- **💬 Real-time encrypted chat, two modes:** Stego Mode hides your encrypted message inside an innocent cover phrase (e.g. `[🤖] Aaj mausam kafi acha hai!`) or an emoji-only carrier; Simple Chat works like a clean direct chat while keeping every message encrypted in the background.
- **🟢 Live presence & typing indicator:** shows the active room member count; presence/typing payloads are encrypted with the room key (the server sees only timestamps).
- **↩️ Encrypted replies & single-message delete:** quote-reply to any message, or delete individual messages for everyone (sender, room owner, or claimed admin — enforced by Firebase rules, not just the UI).
- **🔗 Zero-knowledge invite links:** shareable `#room=...` links — the room name stays in the URL hash fragment and is never sent to any web server. Room paths are derived from name **and** password, so a room cannot even be located without its password.
- **👑 Room Admin protection:** the room creator receives a one-time **Admin Secret**; admin rights are claimed on any device by proving that secret (verified server-side against a PBKDF2 verifier that is never readable). `Nickname#pin` only sets a portable display ID.
- **👥 Same-nickname disambiguation:** every user gets a unique ID tag (e.g. `Ali #A9F2C3`), and messages carry an ECDSA signature shown as ✓ verified / ⚠ unverified.
- **🚨 Report, block & real moderation:** report any message (optionally sharing the decrypted evidence you choose) and block users (blocks persist on the server and hide new messages too, with an Unblock option). Room owners/admins get an **Admin Reports panel** to review reports, delete reported messages (including media), block users, and dismiss reports. Joining requires accepting the community rules.
- **🔥 Burn-on-Read:** optional self-destruct messages — after a receiver first reads one, a 10-second countdown deletes the message and its media from Firebase. Honest limit: screenshots or copies already saved on another device cannot be recalled.
- **🎭 Decoy / dual password (duress mode):** attach a secondary fake password and fake message; if forced to reveal a password, the decoy unlocks a harmless cover message while the real secret stays hidden. This protects against a casual password demand, not against forensic analysis.
- **🛡️ Auto tab-blur & panic stealth:** the chat blurs the instant you switch tabs or click outside the window; pressing `Esc` (or 15 minutes of inactivity) switches all bubbles back to innocent cover text.
- **🖼️ Image-in-image steganography:** a dedicated tab hides password-encrypted messages inside the RGB pixel Least Significant Bits (LSB) of any PNG/JPG image and exports a lossless Stego PNG.
- **🎙️ Voice notes & 📄 documents in emoji:** record up to 15-second voice notes (encrypted with `AES-256-GCM`) or hide `.pdf`, `.txt`, `.zip`, `.doc/.docx`, `.csv`, or `.json` files (up to 1 MB, magic-byte verified) inside an emoji carrier. Photos are downscaled before encryption to save bandwidth.
- **📲 Installable app (PWA):** Web App Manifest (`manifest.json`) with dossier-style PNG icons (incl. maskable), a branded boot splash, and an offline Service Worker (`sw.js`) let you install Hidden Chat on Android, iOS, Windows, or macOS.
- **🌐 Bilingual UI (Roman Urdu + English):** a header toggle switches the whole interface — app, guides, and legal pages — between Roman Urdu and English; the choice persists and `?lang=en` / `?lang=ur` links work for sharing.
- **📱 Mobile chat-first layout:** on phones the composer and Send button stay visible without scrolling; templates and emoji carriers open as bottom sheets, and join fields collapse after you enter a room.
- **⚡ Cost-aware sync:** delta polling fetches only new messages after the first load (with periodic full reconciliation so deletes and burns are never missed), keeping Realtime Database download small as rooms grow.
- **🛡️ Password-locked encryption:** keys are derived with `PBKDF2` (210,000 SHA-256 iterations) and messages sealed with `AES-256-GCM` before hiding. Honest limit: **without a password, hiding is only encoding** — anyone with a decoder can reveal it. Set a strong password (10+ characters) for real protection.

## 📋 Requirements

1. **A modern web browser:** Chrome, Edge, Brave, Firefox, or Safari (supports the native Web Crypto API `window.crypto.subtle` and `MediaRecorder`).
2. **A free Firebase account (optional):** [Firebase Spark Plan (free tier)](https://console.firebase.google.com/) for Realtime Database live multi-device sync. Without Firebase configured, the app automatically runs in **Instant Local / Multi-Tab Demo Mode**.
3. **Node.js v18+ (optional):** only needed to deploy from your terminal using `firebase-tools` or `netlify-cli`. No Node.js is required for **Netlify Drag & Drop** or **GitHub Pages**.

## ⚡ Quick clone & run locally

```bash
git clone https://github.com/mrabr381/Hidden-Chat.git
cd Hidden-Chat
# Open index.html directly in your browser or serve locally:
npx serve .
```

## 🗄️ Free Firebase Realtime Database setup

1. Open the [Firebase Console](https://console.firebase.google.com/) and create a project (you can disable Google Analytics for faster setup).
2. Go to **Build > Realtime Database**, click **Create Database**, pick a region and choose **Start in test mode**, then click **Enable**.
3. In **Authentication > Sign-in method**, enable **Anonymous** sign-in — the security rules require an authenticated (anonymous) user for every read/write.
4. The live site ships with its Firebase web config embedded (public web identifiers only). Self-hosting with your own project? Replace the `DEFAULT_FIREBASE_CONFIG` values in `index.html` with your project config (Project settings > General > Your apps), connect via **🌐 Custom Server** in the top bar, or inject `window.__HIDDEN_CHAT_FIREBASE_CONFIG__` at deploy time.
5. In the Firebase Console, open **Realtime Database > Rules**, paste the contents of [`database.rules.json`](./database.rules.json) from this repository, and click **Publish**. Recommended: also enable **App Check** and set a **budget alert**.


## 🛠️ Run your own

This public repo ships with **placeholder** Firebase config — the app runs in Local Demo mode until you connect your own Firebase project (free Spark tier is enough):

1. Create a project at the [Firebase Console](https://console.firebase.google.com/) (Google Analytics optional).
2. **Build > Realtime Database > Create Database** — pick a region, start in locked mode.
3. **Authentication > Sign-in method** — enable **Anonymous** sign-in (the rules require it).
4. **Realtime Database > Rules** — paste the contents of [`database.rules.json`](./database.rules.json) and click **Publish**.
5. **Project settings > General > Your apps** — register a Web app and copy its config. Replace the `YOUR_...` placeholder values in `DEFAULT_FIREBASE_CONFIG` (and the module-script copy) in `index.html` with your config — or connect at runtime via the **🌐 Custom Server** button, or inject `window.__HIDDEN_CHAT_FIREBASE_CONFIG__` at deploy time.
6. Optional but recommended: register **App Check** (reCAPTCHA Enterprise) for your web app, put your site key in `appCheckSiteKey` in `index.html`, add your domains to the key, and set the App Check **token TTL to 7 days** (the maximum) to minimize reCAPTCHA assessments. Keep enforcement OFF until you confirm tokens flow, then enforce.
7. Serve the folder (`npx serve .`) or deploy to Netlify/Firebase Hosting/GitHub Pages as above.

The hosted live demo runs the same code against the maintainer's own Firebase project.

## 🚀 Deployment

- **Netlify (recommended — like the live demo):** import the repo at [Netlify](https://app.netlify.com/) (build command blank, publish directory `.`), or drag and drop the folder onto [Netlify Drop](https://app.netlify.com/drop). `netlify.toml` configures the production security headers automatically.
- **Firebase Hosting:** `npm install -g firebase-tools`, `firebase login`, `firebase use --add`, `firebase deploy`.
- **GitHub Pages:** push to your repo, then **Settings > Pages > Deploy from a branch**, choose `main` and `/ (root)`. Note: Pages is not enabled on this repo yet — until it is, `https://mrabr381.github.io/Hidden-Chat/` returns 404.
- **Cloudflare Pages:** connect the repository in the Cloudflare dashboard (the GitHub app works with private repos), leave the build command empty, and set the output directory to the repo root. The included `_headers` file mirrors `netlify.toml` exactly (CSP + cache rules) and `_redirects` is ready for a future www→apex redirect. After switching a custom domain, update: Firebase Auth authorized domains, App Check domains, your GCP API-key referrer restrictions, and the canonical/OG/sitemap base URL in the HTML files.

## 🔒 Security highlights

- **Auth-bound database rules:** Firebase Anonymous Auth + create-only writes, owner/admin-gated deletes, a non-readable PBKDF2 admin verifier, encrypted presence, room-scoped media with 128-bit random IDs, and report/block support — all enforced server-side in [`database.rules.json`](./database.rules.json).
- **No keys in this public repo:** the shipped config is placeholder-only. Real security is enforced server-side by Anonymous Auth, auth-bound rules, and App Check on your own Firebase project.
- **Strict file upload verification:** validates binary magic bytes for images (`PNG`, `JPEG`, `GIF`, `WEBP`) and documents (`PDF`, `ZIP`/`DOCX`, text formats) with strict MIME allowlists, blocking SVG/HTML/script uploads disguised with fake extensions.
- **XSS & injection defense:** all dynamic values are HTML-escaped, input lengths are strictly bounded, and media previews only render verified base64 data URIs.
- **SSRF protection:** custom database connections validate HTTPS and allow only official `*.firebaseio.com` and `*.firebasedatabase.app` domains.
- **Production security headers:** pre-configured `Content-Security-Policy`, `Strict-Transport-Security` (HSTS), `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`, and `Referrer-Policy` in `netlify.toml` and `firebase.json`.

## 📚 Guides & legal pages

The site ships bilingual guides — [About](https://get-hidden-chat.netlify.app/about.html), [How it works](https://get-hidden-chat.netlify.app/how-it-works.html), [What is steganography](https://get-hidden-chat.netlify.app/what-is-steganography.html), [AES-256 explained](https://get-hidden-chat.netlify.app/aes-256-encryption-explained.html), [Hide a message in an emoji](https://get-hidden-chat.netlify.app/hide-message-in-emoji.html), [FAQ](https://get-hidden-chat.netlify.app/faq.html), [Contact](https://get-hidden-chat.netlify.app/contact.html) — plus [Privacy Policy](https://get-hidden-chat.netlify.app/privacy.html), [Terms of Use](https://get-hidden-chat.netlify.app/terms.html), and [Child Safety Standards](https://get-hidden-chat.netlify.app/child-safety.html). Messages are end-to-end encrypted: the operator cannot read, decrypt, or recover message content or passwords, and users are solely responsible for what they send.

## 🧩 Reserved layout slots

The layout reserves a few clearly marked `[data-ad-slot]` areas (leaderboard, mobile banner, sidebar on very wide screens, and one per content page). They currently show rotating Hidden Chat tips — no third-party code runs in them. To enable a network later: insert its code inside those elements, extend the CSP deliberately, add the standard advertising-cookies disclosure to the privacy page first, and never give any network access to message content (the end-to-end encryption claim must stay intact).

## 📜 License & copyright

Copyright © 2026 [**mrabr381**](https://github.com/mrabr381). All rights reserved.
Licensed under the **Non-Commercial Personal & Educational Use License** — commercial use, monetization, or sale of this software is strictly prohibited. See [`LICENSE`](./LICENSE) for full details.

## ⚖️ Disclaimer

This project is developed for personal privacy, cryptographic research, and educational purposes. Users are solely responsible for complying with local laws and regulations.
