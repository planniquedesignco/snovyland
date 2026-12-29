# Snovyland V1 — Cinematic Snow Wonderland

Complete source for a responsive attraction-ticket and physical-product storefront, with a CMS and admin dashboard. Designed for Cloudflare Pages + D1 + R2; no frontend framework/build step required. This is not a live deployment.

## Local preview (no Cloudflare account required)

1. Extract the ZIP and open its root folder in Terminal.
2. Install Node.js 22.13+ (Node 24 recommended). Run `npm run dev`.
3. Open http://localhost:8788. Admin: http://localhost:8788/admin. Local-only password: `snow-preview-2026`. Set the environment variable ADMIN_PASSWORD to override it.
4. Select a ticket and a future visit date, add it to your bag, checkout, and click **Simulate successful payment**. No external payment or email is sent.
5. Local records are stored in the ignored `.local/` folder. Stop the server and delete that folder to reset the preview. Never upload it to GitHub.

## GitHub + Cloudflare Pages deployment

Upload **all files and folders from inside the ZIP** to a new GitHub repository (including public/, functions/, migrations/, wrangler.toml). Do not use a Pages static-only drag-and-drop deployment; Pages Functions are required.

1. In Cloudflare Workers & Pages, create a Pages project connected to that repository. Use framework preset None, build command blank, build output directory **public** (or `./public`). Root directory is the repository root.
2. Create D1 database `snovyland-db` and R2 bucket `snovyland-media`. Replace the placeholder database ID in wrangler.toml with the D1 UUID. Set Pages D1 binding **DB** and R2 binding **MEDIA** for preview and production as applicable, matching the file. Keep the bucket private; /api/media serves uploaded catalogue media.
3. Apply both SQL migration files to the new D1 database in order. With Wrangler installed and authenticated, from the root:

   `npm install`

   `npx wrangler d1 migrations apply snovyland-db --remote`

   Alternatively, execute the SQL statements through D1 console in order. Do not run seed statements on an unrelated existing database.

4. In Pages Settings > Variables and Secrets configure:
   - ADMIN_PASSWORD: a **new strong random** password (never the local preview password).
   - BILLPLZ_MODE: sandbox
   - BILLPLZ_API_KEY, BILLPLZ_COLLECTION_ID, BILLPLZ_X_SIGNATURE: from the **sandbox** account.
   - PUBLIC_URL: canonical HTTPS site origin, without trailing path.
   - RESEND_API_KEY: secret API key.
   - EMAIL_FROM: verified sender identity, e.g. Snovyland KK <orders@yourdomain.com>.
   - OWNER_EMAIL: actual client email for order / contact alerts.
   - Do **not** set LOCAL_PREVIEW on Cloudflare.
5. Redeploy after binding and secret changes. Visit /admin, verify products and pricing, shipping, opening hours, policies and contact details. Set GA4 measurement ID if available. Add official attraction/product photos via R2 uploads.
6. The public seed starts with online sales **disabled** to avoid accepting unconfirmed promotions, dates or policies. Enable online ordering in Settings only after reviewing client details and configuring Billplz. Run a sandbox test end-to-end, including webhook, payment return, receipt logs and fulfilment. Do not enable production / switch Billplz mode until approved.
7. Billplz callbacks use /api/billplz-callback. Signed callback validation and server-side Get Bill verification check bill ID, collection, amount, paid amount and paid status. Browser redirect parameters are not trusted. Return page calls /api/order to verify server-side; /track works with order reference + email. Billplz sandbox account must have its X Signature setting enabled.
8. Resend: verify sending domain DNS, use a supported sender, run a checkout with a test customer email you control. Check **Email history** for delivery API result (accepted by API, not inbox-open/read). No API keys are embedded in the browser. Orders and email logs are separate so email failures do not reverse a payment. Retry emails in the admin order view.
9. If a bill could not be created, the pending order may reserve stock; admin can cancel pending orders without a recorded Billplz bill. For pending orders with a bill, reconcile/cancel the bill in Billplz first. V1 does not automatically expire reservations or reconcile orphaned bills. Review these records before releasing stock.
10. For production deployment, switch BILLPLZ_MODE and replace with production credentials only after sandbox QA and merchant approval. Verify merchant payment methods, legal terms, taxes, refund process, capacity and actual product shipping charges.

Official docs: https://support.billplz.com/guide/api-quick-start ; https://billplz.github.io/api_slate/ ; https://resend.com/docs/api-reference/emails/send-email ; https://developers.cloudflare.com/pages/functions/bindings/

## Features

- Five primary pages: Home, Explore Snovyland, Tickets & Shop, Plan Your Visit, Contact.
- Product detail, bag, checkout, tracking, order confirmation / printable reference, booking policies and admin.
- Original client bear artwork with exterior white background removed; transparent WebP. Self-hosted Nunito font with license. Cinematic generated frozen-lake background, slow camera movement, alternate supplied footage, independent desktop/mobile compressed video, reduced-motion handling, responsive layout, SVG icons, snow particles and pointer trail, animated menu and dropdown, scroll reveals, swipeable auto gallery.
- 14 ticket variants from official social posts (see SOURCES.md). Ticket dates and quantity, categories/search/sort, stock, physical products, pickup/shipping, optional one promotion code.
- Administrator password session, category rename, stock/visibility, product add/edit/archive/delete, media upload, homepage and business settings, enquiry list, customers, order fulfilment/redemption, dashboard/date-filtered CSV reports and email history.
- D1 migration and seed, R2 private upload binding; server-side pricing, transactional stock reservation trigger, restricted admin endpoints, same-origin POST check, rate limits, server-verified payments.
- No user account required. Receipt and booking reference emailed after payment when configured. V1 redemption is at order level in admin (not a QR scanning system). Variants are separate catalogue records rather than complex shared-stock bundles. No confirmed physical goods were seeded; admin can add them.

## Tests

Backend smoke test (requires a fresh local database; uses sample records, not a live site):

`npm run dev` in one terminal, then `node tests/api-smoke.mjs` in another.

Browser smoke test: install Playwright for Python (`pip install playwright`, `python -m playwright install chromium`), start the local preview, and run `python tests/browser-smoke.py`. It checks 1440px desktop and 390px mobile, menu, filter, cart, simulated checkout and admin product creation. It writes screenshots to your system temporary directory.

Actual backend test completed successfully in development. Actual Chromium rendering was attempted but the executable was missing and downloading it returned HTTP 403. Therefore desktop/mobile visual and interactive browser QA are pending; the included script is for completing that check. Live D1/R2, Billplz sandbox and Resend credentials were not supplied, so real external integrations are not claimed tested. The local server uses the same route code with SQLite and an R2-like file adapter.

Other launch considerations: add client-confirmed policies, import real venue photography for skating/5D, confirm that supplied snow footage is authorised and depicts the intended attraction, confirm scheduling/visitor capacity, configure spam protection as traffic grows, add pagination beyond the admin's latest 1000 orders / 500 enquiry and email records and establish backups. Product variants are independent records; shared stock bundles are not implemented. GA4 is optional and requires an appropriate privacy notice. This is V1 source ready to configure and QA, not a production certification.
