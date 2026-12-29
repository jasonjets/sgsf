# SUPERGirls SHINE Foundation website

The public website for SGSF: Next.js 15 (App Router) on Vercel, with Neon Postgres for form submissions. It replaces the old Wix site.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional locally
npm run dev                  # http://localhost:3000
```

- **Without `DATABASE_URL`**, the pages work but forms show a friendly "not available" error.
- **Without Turnstile keys**, spam protection is skipped. This only happens outside production.
- **Without `RESEND_API_KEY`**, emails are skipped and a warning is logged.

## Where things live

| What | Where |
| --- | --- |
| Site name, contact info, nav, socials, announcement bar | `content/site.ts` |
| Programs | `content/programs.ts` |
| Mission, history, founder, board, sponsors, impact numbers | `content/about.ts` |
| Events, news, photo galleries | `content/events.ts` |
| Photos and their alt text | `content/images.ts` → files in `public/images/` |
| Pages | `app/(site)/…` |
| Forms (fields) | `components/forms/forms.tsx` |
| Form validation (shared by browser and server) | `lib/forms/schemas.ts` |
| Form submission: Turnstile → Neon → Resend | `lib/forms/submit.ts` |
| Database schema / migrations | `lib/db/schema.ts`, `db/migrations/` |
| Old Wix URL redirects | `next.config.ts` |
| Submissions admin (Basic Auth, `ADMIN_PASSWORD`) | `/admin/submissions`, CSV at `/admin/submissions/export` |

Content is in typed files for now, so a missing field fails the build. When SGSF picks a CMS, it replaces the `content/` files without changing the pages.

## Add an event flyer

An event with a flyer automatically gets a thumbnail on its card and its own page at `/events/<slug>`. Events without one stay as plain cards.

1. Save the flyer as a JPG (about 1600 px wide) in `public/images/flyers/`.
2. Add it to `flyerImages` in `content/images.ts`, with its size and alt text covering what the flyer says.
3. In `content/events.ts`, set `flyer` on the event. Optional: `details` (paragraphs and a bulleted list), `panelists` (name, role, LinkedIn link) and `registerUrl`.

## Database

```bash
npm run db:generate   # after changing lib/db/schema.ts
npm run db:migrate    # apply to the database in DATABASE_URL
```

Run `db:migrate` against each Neon branch (production and preview) before forms are used there.

## Constant Contact

Every form also adds the person to a Constant Contact list (`lib/constant-contact.ts`). The newsletter and IMPACT Report sign-ups are added as explicit opt-ins; other forms are added with implicit permission. It stays off until these are set, and a Constant Contact error never blocks a form.

1. Someone who can sign in to SGSF's Constant Contact account creates an app at https://app.constantcontact.com/pages/dma/portal/ ("Authorization Code Flow and Implicit Flow"), adds the Redirect URI `http://localhost:3999/callback`, and copies the API Key and Client Secret.
2. Put them in `.env.local` as `CTCT_CLIENT_ID` and `CTCT_CLIENT_SECRET`.
3. Run `node --env-file=.env.local scripts/constant-contact-connect.mjs` and approve access in the browser. The script saves `CTCT_REFRESH_TOKEN` to `.env.local` and lists your Constant Contact lists with their IDs.
4. In Vercel (Production), set `CTCT_CLIENT_ID`, `CTCT_CLIENT_SECRET`, `CTCT_REFRESH_TOKEN` and one `CTCT_LIST_*` ID per form (see `.env.example`), run `db:migrate` (it adds the `integration_tokens` table), and redeploy.

Constant Contact issues a new refresh token on every refresh; the site saves the latest in `integration_tokens`. If the connection ever stops (logged as `[constant-contact] token refresh failed`), run step 3 again and update `CTCT_REFRESH_TOKEN`.

## Checks

```bash
npm run typecheck && npm run lint && npm run build
npm run start &                                  # then:
npm run check:links                              # crawl localhost:3000
CHECK_EXTERNAL=1 node scripts/check-site.mjs https://<preview-url>
```

The link checker fails on:
- broken internal links
- `#` or empty links
- leftover Wix template text
- images with no alt text
- old Wix URLs that don't redirect

## Deploy (Vercel)

1. Import the GitHub repo into Vercel.
2. Add the Neon integration. It sets `DATABASE_URL` and creates a database branch for each preview.
3. Set the other variables from `.env.example` for Production and Preview.
4. Run the migrations.
5. Review on the preview URL.
6. Only after the owner approves, connect supergirlsshine.com. Its DNS is currently at Bluehost and points to a GoHighLevel page.

See `CONTENT-TODO.md` for what SGSF still needs to confirm.
