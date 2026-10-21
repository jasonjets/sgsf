# SUPERGirls SHINE Foundation: platform prototype

A clickable prototype by Blackshore for **SUPERGirls SHINE Foundation (SGSF)**, a Houston STEM nonprofit for girls ages 10–17. It is meant to be shown in the pitch and to become the foundation of the real build.

> Everything runs on **deterministic sample data**. No real people appear, mentors' employers are fictional, and every number is illustrative.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Start at **`/pitch`** for the guided walkthrough. The "Demo as" switcher in the top bar moves between the Admin, Mentee, Mentor and Parent views.

## What's inside

| Area | Route | Highlights |
| --- | --- | --- |
| Public site | `/`, `/programs`, `/get-involved`, `/events`, `/about`, `/donate` | Replaces the link tree. EN/ES toggle, Zeffy donate, mentor application, Ad Grants conversion events |
| Admin | `/admin` | Live ticker (SSE), KPIs, alerts |
| | `/admin/fundraising` | Zeffy analytics, donor retention vs. the 45% benchmark, lapsed donors, CSV export |
| | `/admin/engagement` | Weekly and monthly response rates, email vs. SMS, girls × weeks heatmap, at-risk list |
| | `/admin/campaigns` | AI automation builder for Constant Contact email and Twilio SMS, send calendar, reports |
| | `/admin/mentors` | Mentor pipeline following MENTOR's Elements of Effective Practice, matching, closure |
| | `/admin/scholarships`, `/admin/events` | Rubric scoring, budget, QR check-in |
| | `/admin/impact` | Mission goal (+25% in STEM), alumni pipeline, AI sponsor reports (PDF) |
| | `/admin/ask` | "Ask SGSF" assistant grounded in SGSF's data |
| | `/admin/consent`, `/admin/people`, `/admin/settings` | Consent Center (under-13, SMS opt-in), directory, integrations |
| Portal | `/portal/mentee`, `/portal/mentor`, `/portal/parent` | One-tap check-ins, touchpoint logging, e-consent, bilingual parent view |
| Check-in link | `/checkin/[token]` (try `ck_demo_maya`) | What a girl opens from email or SMS. Submitting it updates the admin ticker live |

## Architecture (built to carry into the real build)

```
lib/integrations/   zeffy · constantContact · twilio · ai
                    each has types.ts, mock.ts and live.ts behind one interface
lib/integrations/index.ts   getZeffy() / getConstantContact() / getTwilio() / getAI(), switched by USE_MOCKS
lib/fundraising     retention, recurring, campaign and donor analytics from Zeffy data
lib/engagement      response rates, channel comparison, engagement score, at-risk rules
lib/outcomes        mission goal and sponsor goal metrics
lib/data/seed.ts    deterministic demo dataset (DEMO_NOW = 2026-10-20)
lib/realtime        pub/sub hub and simulated webhooks → /api/stream (SSE)
app/api/webhooks    Zeffy and Twilio webhook stubs: where live events will land
```

### Integration notes from research

- **Zeffy API**
  - It's read-only and covers Payments, Contacts and Campaigns, with a Bearer key at `api.zeffy.com/api/v1`. It's marked Beta.
  - Real-time works like this: payment webhook → `/api/webhooks/zeffy` → database → realtime push.
  - Confirm the webhook events and rate limits in Zeffy's docs.
- **Constant Contact v3**
  - It reports sends, opens, clicks, bounces and opt-outs. It has **no reply tracking**, and **its API can't send SMS**.
  - That's why responses come in through SHINE check-in links and two-way SMS via Twilio.
- **SMS to minors:** requires parent opt-in, which the Consent Center captures, and A2P 10DLC registration.

## Real-build checklist

- [ ] Add a database and auth, for example Supabase (Postgres, Auth with role-based access, Realtime).
- [ ] Implement `live.ts` clients, OAuth for Constant Contact, and webhook verification.
- [ ] Replace the AI mock with a server-side LLM client using an SGSF voice guide.
- [ ] Have a legal review of the consent flows, and set data retention for minors.
- [ ] Swap `components/brand/sunburst.tsx` for the official logo file in `public/brand/`.
