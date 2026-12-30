# Snovyland Smart Admission V2 — update only

Baseline: snovyland-main.zip plus Ticketing-Update, Catalogue-Ticket-Fix, Resend-Fix and Ticket-Layout-Update in that order. This archive is not a full website. No pricing, product media, Billplz, Resend credentials, PDF branding, or existing code identifiers are replaced.

## Deploy
1. Back up the production D1 database. Confirm the earlier admission table (migration 0004) and actual catalogue (0005) are already applied.
2. Apply ONLY the new migration, `migrations/0006_staff_admission.sql`, in Cloudflare D1 > snovyland-db > Console. Copy its complete contents and execute. Alternatively, if all earlier migrations are tracked in Wrangler, run `npx wrangler d1 migrations apply snovyland-db --remote` from repo root. Do not reapply manually applied historical catalogue seeds. This migration uses CREATE IF NOT EXISTS and does not delete or rewrite historical bookings.
3. Upload the archive files to their identical repository-relative paths (replace existing files; add the new ones). Keep existing files not in this ZIP. The browser decoder jsQR 1.4.0 and its Apache-2.0 license are bundled, so no new npm dependency or build step is required. Retain existing npm install build command, output public, and nodejs_compat.
4. Wait for deployment to succeed. Verify PUBLIC_URL remains the canonical HTTPS site origin (no extra path), because newly generated ticket QR links use it.
5. Hard refresh /admin/. Open Staff Management, create one staff account per person (strong, unique 12+ character password), share credentials privately. No default staff accounts exist.

## Everyday operation
Staff: open /staff/ on the same HTTPS site, sign in, grant rear-camera access. The camera attempts to start automatically; if the browser blocks it, tap Start camera. Scan a ticket, check the experience, booking holder, date, payment and group size, then Confirm admission. Scan next ticket returns to the camera. Manual code/URL or QR image upload and exact booking reference lookup are alternatives. History shows MYT admissions.
Install: iPhone Safari Share > Add to Home Screen; Android Chrome menu > Install app / Add to Home Screen (availability depends on browser). Camera permission, flashlight, sound and vibration depend on device support.
Owner: Staff Management can create accounts, disable/enable, reset passwords, and revoke all sessions. Admission History shows date-filtered MYT records with CSV export (up to 5,000 records/day; staff view last 200). The existing admin Ticket Scanner remains available and uses the same atomic redemption logic.
Public: ordinary camera scans new QR URLs to /verify/#<code>. Read-only status shows attraction/date/units and no holder or booking reference; customer cannot redeem. Refresh status rechecks the database. Old raw-code QR tickets continue working in the staff and admin scanners. To send URL QR tickets, use Download E-Ticket or Resend ticket/invoice on existing bookings; existing identifiers are retained.
All redemption endpoints require an authorised session. Staff sessions expire after 12 hours and are revocable. Passwords use salted PBKDF2-SHA256, session tokens are random and stored hashed, HTTP-only cookies use Strict SameSite and Secure on production. Login limits are per IP. Redemption uses a unique audit row and transactional SQLite triggers to validate paid/unused/date and record the timestamp. One group package redeems together. Historic redemptions without actor details are labelled accordingly. Do not use screenshots as proof of admission: check live status and eligibility. A copied ticket may still be presented by another person before the legitimate holder; staff should check eligibility/booking identity as appropriate.
Live internet is required. No ticket data is cached offline. Existing Cloudflare allowances still apply. No paid scanner, app-store membership or new subscription is added.

## Test before customer launch
- Create a disposable paid Sandbox booking valid today (MYT) with a group package and at least two individual tickets. Never use a real customer's ticket to test redemption.
- Download the PDF; scan using normal camera: only public read-only details should appear. Verify staff cannot access owner endpoints.
- Scan with staff app, confirm, then scan again from a second staff device: already redeemed. Test future date, random code and unpaid/cancelled bookings. Confirm history actor and time. Disable/revoke the staff account and test that it cannot redeem.
- Test iPhone Safari and Android Chrome separately, installed and regular browser, camera permission/restart, and flashlight if supported. Test actual customer email delivery via Resend, no new email/payment configuration was changed.

## QA performed
- All edited JS syntax checked; Wrangler Pages Functions build succeeded.
- Local Node SQLite preview + mobile Chromium: staff creation/login, owner staff/history pages, real QR decoded from rendered generated PDF, confirmation, public page showing redeemed, no public PII, staff denied owner routes, future date, group count, price, concurrent duplicate protection, session revocation/disable.
- Chromium simulated camera stream auto-detected QR after login; real camera hardware, iOS Safari, Android devices, actual installation, Cloudflare remote D1/Workers and actual Billplz/Resend were not tested. No production changes made.
- Optional local-only test script tests/smart-admission.py requires Node dependencies installed, Python httpx, pymupdf and playwright with Chromium available. Start disposable `node preview.mjs`, then `CHROMIUM_PATH=/path/to/chromium python tests/smart-admission.py`. It creates sample staff and paid test bookings; never point it to production.
