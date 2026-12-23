# CampusDash

A mobile-first web application with authentication, security headers, and a
test → production CI/CD pipeline.

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Auth:** Clerk (passwords, MFA, OAuth, sessions)
- **Mobile:** responsive UI + installable PWA manifest
- **CI/CD:** GitHub Actions → Vercel (test and production environments)

## Live environments

| Environment | URL | How it deploys |
| --- | --- | --- |
| Production | <https://dormdash-dusky.vercel.app> | Manual: Actions → Deploy to Production → Run workflow |
| Test | Vercel preview URL, shown in each Actions run | Push to the `test` branch |

Both currently run Clerk **development** keys. See "Clerk production keys"
below before treating production as real.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Local setup

```bash
npm install
cp .env.example .env.local   # then fill in Clerk keys and DATABASE_URL
npx prisma dev --detach --name dormdash   # local Postgres; copy its URL
npx prisma migrate deploy
npm run dev
```

Open <http://localhost:3000>.

If you do not have Clerk keys yet, run the Clerk CLI from the project root. It
can provision temporary development keys without an account:

```bash
npx clerk@latest init --accountless --framework next
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `next typegen && tsc --noEmit` |
| `npm test` | Unit tests (Vitest) |
| `npm run test:watch` | Unit tests in watch mode |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:migrate` | Create/apply a migration locally |
| `npm run db:deploy` | Apply migrations (CI/production) |
| `npm run db:studio` | Browse the database in Prisma Studio |

## Project structure

```
src/
├── app/
│   ├── dashboard/          Parent/student dashboard, add-child page
│   ├── sign-in/            Clerk sign-in route
│   ├── sign-up/            Two-tab registration + server action
│   ├── layout.tsx          Root layout, metadata, PWA wiring
│   ├── manifest.ts         Web app manifest
│   └── page.tsx            Public landing page
├── components/             Header, mobile tab bar, footer, forms
├── data/                   Generated California college/major dataset
├── lib/                    Validation, Prisma, registration queries
│   └── generated/          Prisma client output (gitignored)
└── proxy.ts                Clerk middleware + route protection
prisma/                     Schema and migrations
scripts/                    College Scorecard dataset generator
tests/                      Vitest unit tests
.github/workflows/          CI, CodeQL, test deploy, prod deploy
```

> **Next.js 16 note:** the file that used to be `middleware.ts` is now
> `proxy.ts`, and `params` / `searchParams` / `cookies()` / `headers()` are
> async. The version-matched docs live in `node_modules/next/dist/docs/`.

## Authentication and authorization

Clerk handles credentials, MFA, OAuth, and session tokens. This app enforces
authorization in the server code itself:

- `src/proxy.ts` runs `clerkMiddleware()` to establish the auth context and add
  the Content-Security-Policy. It deliberately does **not** decide access.
- `src/app/dashboard/page.tsx` calls `await auth.protect()` before rendering.

Clerk deprecated path-based middleware checks (`createRouteMatcher`) because
path matching can drift from how Next.js routes requests. Check authorization in
every page, layout, route handler, and Server Action that touches protected
data — do not rely on the proxy alone.

Public routes: `/`, `/sign-in`, `/sign-up`. Everything under `/dashboard`
requires a session.

Registration is part of authorization: a signed-in user with no `Parent` row is
sent to `/sign-up` to finish onboarding. `completeRegistration` checks that the
Clerk primary email matches the Parent 1 email on the form, so the login id is
always the parent's email. Adding a student re-checks the session and that the
family already has a registration.

## CI/CD

### Continuous integration — `.github/workflows/ci.yml`

Runs on every push to `main`/`test` and every pull request:

1. `npm ci`
2. Lint
3. Typecheck
4. Unit tests
5. Production build
6. `npm audit --audit-level=high`

### Test environment — `.github/workflows/deploy-test.yml`

On push to the `test` branch: pull the Vercel preview environment, build,
deploy, then smoke test the URL. Every pull request also gets its own Vercel
preview URL through the Vercel GitHub integration.

### Production — `.github/workflows/deploy-prod.yml`

Production is a **manual** deploy. Merging to `main` runs CI but does not ship.
To release: **Actions → Deploy to Production → Run workflow**. The workflow
builds with `--prod`, deploys, then smoke tests the URL.

This is deliberate. GitHub Free does not allow required reviewers on private
repos, so a manual trigger is the gate that works on every plan. On a paid plan
you can add a required reviewer to the `production` environment for a second
approval step without changing the workflow.

### Required repository secrets

| Secret | Used by | Notes |
| --- | --- | --- |
| `VERCEL_TOKEN` | both deploy workflows | Vercel → Account → Tokens |
| `VERCEL_ORG_ID` | both deploy workflows | From `vercel link` / project settings |
| `VERCEL_PROJECT_ID` | both deploy workflows | From `vercel link` / project settings |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | CI build | Safe to expose; still keep it in secrets |
| `CLERK_SECRET_KEY` | CI build, deploys | **Never** commit this |
| `DATABASE_URL` | CI build, deploys | Postgres connection string (Neon) |

Set them under **Settings → Secrets and variables → Actions**. Scope the Vercel
ones to the `test` and `production` environments so production values are only
readable after deployment is triggered.

Until `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` exist, the deploy
workflows skip themselves with a notice instead of failing. CI keeps running.

### Vercel environment variables

The deploy workflows run `vercel pull` and then `vercel build`, so every runtime
variable must exist in the Vercel project (Production **and** Preview), not only
in GitHub.

> **Gotcha:** `vercel env add` marks values *sensitive* by default. A sensitive
> variable cannot be pulled back, so `vercel pull` writes `[SENSITIVE]` and the
> deployed app gets a broken value. Add app variables with `--no-sensitive`:
>
> ```bash
> vercel env add CLERK_SECRET_KEY --environment production,preview --no-sensitive
> ```

Required in Vercel: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, the
four `NEXT_PUBLIC_CLERK_*` redirect variables, and `DATABASE_URL`.

### One-time setup

1. Create the GitHub repository and push this code.
2. Import the repository into Vercel and copy the project/org IDs.
3. Add the secrets above.
4. Create the `test` and `production` environments in GitHub.
5. Create a `test` branch (`git checkout -b test && git push -u origin test`).
6. Turn off Vercel Deployment Protection for the test environment, or add a
   bypass token to the smoke test, otherwise the check receives HTTP 401.

### Branch protection

`main` is protected by a ruleset named `protect-main`:

- no deletion and no force-push;
- the `Lint, typecheck, test, build` check must pass, and the branch must be up
  to date before merging.

That means changes land through a pull request, not a direct push. Rulesets and
required reviewers require a public repo or a paid plan.

### Rollback

Vercel keeps every deployment. Promote the previous one from the Vercel
dashboard. Keep database migrations backwards compatible (expand/contract) so a
rollback does not break the previous code.

## Clerk production keys

The keys in `.env.local` are **accountless development** keys. They work
everywhere, including the live deployments, but Clerk shows a "Development mode"
badge and caps usage. Before real traffic:

1. Create a free account at <https://dashboard.clerk.com>.
2. Claim this app with the token in `.clerk/keyless.json`. That file is
   gitignored and is the only copy of the claim token — do not delete it.
3. Create a Production instance and copy its `pk_live_…` and `sk_live_…` keys.
4. Update them in Vercel (Production environment) and in GitHub secrets, then
   redeploy. Do not put `pk_live_` values in this repository.

## Database

### Event waiting lists

Creators can enable a waiting list when creating or editing an event. Its optional
maximum accepts nonnegative whole numbers; blank means unlimited and zero allows
no waiting entries. The creator initially counts as an accepted participant.
Once accepted capacity is reached, additional responses join the waiting list.
Withdrawing frees a place for the earliest waiting response, ordered by its stored
`joinedAt` timestamp (then participant ID for ties). Promotion preserves that time.
Increasing capacity also promotes waiting users. Edits cannot remove existing
waiting users or reduce capacity below the accepted count.

The participant export includes acceptance status and response time in UTC.
Apply migrations before running the updated app. Integration tests are opt-in:
set `DORMDASH_TEST_DATABASE_URL` to a development/test database with migrations
applied, then run `npm test`. These tests create temporary users/events and remove
them afterward. Never point this test variable at production.

The app stores registrations in PostgreSQL through Prisma 7 (`prisma/schema.prisma`):

- `Parent` — one row per Clerk user, keyed by the Parent 1 email that signs in.
- `Student` — many rows per parent (up to 10).

For local development, Prisma Postgres runs without Docker:

```bash
npx prisma dev --detach --name dormdash   # prints a postgres:// URL
# put that URL in .env as DATABASE_URL
npx prisma migrate deploy
```

For production, create a Neon (or any Postgres) database and set `DATABASE_URL`
in Vercel (Production and Preview) and in the GitHub `production` environment.
Prefer Neon's direct, non-pooled host for migrations. Apply migrations with
`npm run db:deploy` before deploying new code.

### California colleges and majors

`src/data/california-colleges.json` is generated from the U.S. Department of
Education College Scorecard bulk downloads (public domain). It contains every
California institution that awards undergraduate credentials, plus the
undergraduate majors each one offers. The registration form searches it with a
combobox and the server re-validates every college/major pair.

Regenerate it after downloading `Most-Recent-Cohorts-Institution.csv` and
`Most-Recent-Cohorts-Field-of-Study.csv` from
<https://collegescorecard.ed.gov/data/>:

```bash
node scripts/fetch-california-colleges.mjs path/to/institution.csv path/to/field-of-study.csv
```

## PWA notes

`src/app/manifest.ts` makes the app installable. `public/icons/icon.svg` is a
placeholder — add 192×192 and 512×512 PNG icons (plus an `apple-touch-icon.png`)
before shipping to iOS, which does not accept SVG icons.
