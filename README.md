# Studio booking system for a photography studio (demo copy)

A website, online booking with card deposits, and a private manager for **J Masocha Photography**, a photography, videography and printing studio in Pretoria Central. The real site is live at [jmasochaphoto.co.za](https://www.jmasochaphoto.co.za); this repository is a **demo copy** made for the Samsung Innovation Internship 2027 entry assignment. It runs on its own hosting, its own Google Sheet and Yoco **test** keys, and holds **made-up test data only**. Nothing done here reaches the real studio, its clients or its money.

## What it does

| Who | What they can do |
| --- | --- |
| **Client** (no login) | Browse the gallery by category, see sessions, packages and prices, book a session in four steps (session and package, open date and time, details, confirm), pay the deposit by card through Yoco, get a booking code and email confirmation, look a booking up again by its code, subscribe to specials with their birthday |
| **Owner** (password) | Website Manager at `/admin.html`: add, replace, reorder and delete gallery photos; change the home page slideshow; a booking calendar with open days and times; every booking with a status dropdown (Unpaid, Deposit paid, Paid in full, Cancelled); add walk-in and phone bookings; post specials and posters (emailed to subscribers); see and email subscribers; automatic birthday emails with a discount code |

## How it is built

- **Front end:** static HTML, CSS and plain JavaScript, no build step. `index.html` is the source for the home page and is copied into `gallery.html`, `services.html`, `sessions.html`, `packages.html`, `prints.html`, `about.html` and `contact.html` by `python3 tools/make-gallery-page.py`.
- **Content files:** `gallery.js`, `hero.js`, `site.js`, `packages.js` and `tips.js`. The manager edits them by committing to this repository through the GitHub API, so every change the owner makes is a commit and the host redeploys the site.
- **Bookings, subscribers and email:** a Google Apps Script web app (`newsletter/Code.gs`) bound to a Google Sheet. It serves open times, takes bookings, holds a time while a deposit is pending, talks to Yoco, and sends email from Gmail.
- **Payments:** Yoco online checkout, with a webhook that confirms the booking when the payment succeeds.
- **Cost:** free hosting, a free Google account and Yoco's pay-per-transaction pricing. No monthly fees.

## Security and data

- The manager keeps its GitHub key and the script's admin key in the browser, encrypted with the owner's password (AES-256-GCM, key from PBKDF2 with 600 000 rounds). For testers, the owner can share that encrypted login from Settings, so the password alone opens the manager on any device. The GitHub key only has access to this one repository.
- The Apps Script checks the admin key on every owner action. Clients can only subscribe, see open times, book, and look up their own booking by code.
- Demo copy only: WhatsApp, phone and email links show a note instead of contacting the studio; reviewers are shown by initials; the Google Sheet holds invented bookings and subscribers (`seedDemoData()`), and emails to `@example.com` addresses are skipped.

## Running the demo yourself

1. **Hosting:** import this repository into Netlify (no build command, publish directory `.`).
2. **Google script:** create a Google Sheet, open Extensions → Apps Script, paste `newsletter/Code.gs`, set the script property `SITE_URL` (the demo site address), run `setup` (the log shows the admin key) and `seedDemoData`, then Deploy → New deployment → Web app (execute as me, access: anyone).
3. **Manager:** open `/admin.html`, connect with a GitHub fine-grained key for this repository (Contents: read and write) and a password, then in Settings paste the web app URL and admin key, and press **Share this login**.
4. **Payments:** in the manager, Bookings → Opening hours & payments, paste a Yoco **test** secret key (`sk_test_…`).
