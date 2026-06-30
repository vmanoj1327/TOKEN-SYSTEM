# E-SEVA KENDRA TOKEN MANAGEMENT SYSTEM — VANDAVASI COURT EDITION

Pure HTML, CSS, and JavaScript static website (no PHP/MySQL). Data persists in the browser via localStorage.

## Structure
- index.html — Home: District/Taluk selection with live clock and language switch.
- login.html — Login: Username/Password (client-side auth for demo).
- visitor.html — Visitor Token Page: token creation, daily-reset counter, printable receipt.
- admin.html — Admin/Staff Portal: live queue, start/complete/cancel, search, simple analytics.
- display.html — Public Display: now serving + next 3 tokens, auto-refresh.
- assets/css/styles.css — Theme (Royal Red & Light Cream), responsive UI.
- assets/js/app.js — App state, auth, token generation, utilities.
- assets/js/data.js — Tamil Nadu Districts and Taluks dataset.
- assets/js/i18n.js — Language toggle (EN/TA/HI).
- assets/img/mhc-bg.jpg — Background image (add your image here).

## How to run
Just open index.html in a modern browser (Chrome/Edge/Firefox). No server needed.

## Credentials
- USERNAME: yuvaraj
- PASSWORD: yuvaraj123

## Features implemented
- Title everywhere: "MADRAS HIGH COURT JUDICIAL DEPARTMENT" with subheading "E-SEVA KENDRA TOKEN MANAGEMENT SYSTEM".
- District -> Taluk selection and session persistence.
- Login guard for Visitor/Admin pages.
- Visitor token generation (T-001 daily reset), confirmation, printable receipt.
- Admin queue: start/complete/cancel, search by ID/Mobile, refresh every few seconds.
- Public display: now serving, next 3, live date/time.
- Language switch: English/Tamil/Hindi.
- Responsive layout, Madras High Court style theme.

## Notes
- Notifications (SMS/WhatsApp/Email) are simulated with alerts in this static version.
- To change languages by default, set localStorage `lang` to `en`/`ta`/`hi` or use the header buttons.
- To use a real background, put an image named `mhc-bg.jpg` in `assets/img/`.

## Resetting data
- Clear browser localStorage for this site to reset tokens and counters.
