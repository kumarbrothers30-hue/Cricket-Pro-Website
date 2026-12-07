# Cricket Pro Website — Demo Starter

Cricket Pro is a responsive, green-themed sports hub interface. The current repository is a static front-end demonstration.

## Preview locally
1. Download or clone this repository.
2. Open the folder.
3. Open `index.html` in Chrome or another modern browser.

No Node.js, npm, build command, or terminal is required for this static preview.

## Included
- Responsive green sports dashboard
- Clearly labelled sample cricket and football scorecards
- Admin / Master / User interface preview
- Demo user list
- Browser-local virtual coins (no cash value)
- Sports quiz and safe-engagement leaderboard
- Cricket match and tournament registration preview
- Lawful-services payment-record placeholder
- Admin settings and help page

## Important limitations
This is **not a production-ready secure website**. The current UI does not provide real account registration, mobile OTP login, server-side role enforcement, persistent user records, audit logs, payment processing, or a live sports data feed. The Supabase project URL and browser-safe publishable key are configured in `supabase-config.js`, but the front end is not yet connected to Supabase authentication or database operations.

All match scores and sample users are illustrative. Demo coins are only a browser interface feature and have no cash value. No real-money betting, wagering, deposits, withdrawals, transfers, or redemption are provided. Do not enter bank, card, UPI PIN, password, or OTP details on this demo.

## Vercel deployment
This is a plain static site. Import this GitHub repository into Vercel and use:
- Framework preset: **Other**
- Root directory: repository root
- Build command: leave empty
- Output directory: leave empty (or use `.` if the dashboard requires a value)

The entry page is `index.html`. A successful Vercel deployment will provide a public preview URL. Deployment still requires access to the owner's Vercel account and approval of the GitHub repository connection.

## Before production launch
Implement and test secure authentication, database access policies, server-side authorization, privacy and legal requirements, licensed sports-data integration, monitoring, and any lawful service/payment workflows. Never expose Supabase service-role keys in browser code.
