# TaskCash NG — MVP

Mobile-first microtask/rewards PWA starter.

## Run
npm install
npm run dev

## Supabase
Create `.env.local`:
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...

The current UI uses demo data until a Supabase project is connected. Do not put a Supabase service-role key in the browser.

## Next production work
- Supabase Auth
- RLS-protected profiles/tasks/submissions/wallet ledger/withdrawals
- Admin dashboard
- Funded task provider integrations
- Verified Nigerian payout provider
- Fraud controls and audit logs
