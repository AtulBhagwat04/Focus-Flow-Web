# FocusFlow — marketing site & Play compliance portal

The public website for **FocusFlow**, an Android focus timer, app blocker, Shorts blocker and
quiet study-room app. It is also the Google Play compliance surface: privacy policy, terms,
accessibility disclosure, and the mandatory account/data deletion portal.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Radix primitives, and Firebase.
The marketing and legal routes are **statically exported**; the deletion portal authenticates
in the browser and delegates privileged work to a callable Cloud Function.

---

## Quick start

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Nothing is required to view the site. Empty configuration degrades gracefully:

- Store buttons render disabled instead of linking to a dead listing.
- `/delete-account` explains that instant deletion is not connected yet and offers the email route.
- `/.well-known/assetlinks.json` is omitted entirely.
- Legal pages keep bracketed placeholders for entity details.

To build the exact static output that ships:

```powershell
npm run build   # writes ./out
npm start       # serves ./out on http://localhost:3000
```

> **Static export note:** every `NEXT_PUBLIC_*` value is inlined at build time. Changing `.env`
> requires a rebuild and redeploy — a file upload alone will not pick up new values.

---

## Configuration

Copy `.env.example` to `.env.local`. All values are public build inputs; never put secrets here.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, sitemap, OG URLs, Auth authorized domain |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Google Play listing. Empty = disabled store CTAs, no QR card |
| `NEXT_PUBLIC_ANDROID_PACKAGE` | Application ID for Digital Asset Links |
| `NEXT_PUBLIC_ANDROID_CERT_SHA256` | Play App Signing SHA-256 fingerprint(s), comma separated |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support / privacy / deletion contact |
| `NEXT_PUBLIC_LEGAL_ENTITY` | Publisher name in the policies and schema |
| `NEXT_PUBLIC_LEGAL_ADDRESS` | Registered address shown in policies |
| `NEXT_PUBLIC_JURISDICTION` | Governing law for the terms |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase web config (not a secret) |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Optional, for avatar storage |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Optional |
| `NEXT_PUBLIC_APP_CHECK_KEY` | reCAPTCHA Enterprise site key for App Check |
| `NEXT_PUBLIC_FUNCTIONS_REGION` | Callable region, default `asia-south1` |
| `NEXT_PUBLIC_USE_FIREBASE_EMULATOR` | `true` connects auth/functions to localhost |

Two guards:

```powershell
npm run check:env       # warnings only
npm run check:launch    # exits non-zero when launch-critical values are missing
```

`check:launch` is intended for CI before a production deploy. `npm run build` runs the warning
version automatically so local previews never break.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page: hero, trust signals, problem/solution, 5-tab feature explorer, quotes, free vs Pro, permissions + OEM battery guide, FAQ |
| `/privacy` | Privacy policy with the three-bucket data table and DPDP/GDPR rights |
| `/terms` | Terms of service, productivity disclaimer, rooms, billing, liability |
| `/accessibility` | Prominent Accessibility service disclosure for users and Play reviewers |
| `/delete-account` | Google Play–required deletion portal (instant + email request) |
| `/.well-known/assetlinks.json` | Generated at build only when package + fingerprint are set |
| `/opengraph-image` | 1200×630 OG card, generated at build |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Generated at build |

---

## Project layout

```
src/
  app/                 layout, routes, globals.css, metadata files
  components/
    brand/             wordmark, wave underline, sprout mark
    ui/                buttons, badge, layout, QR, store badge, icon map
    landing/           page sections
    mockups/           interactive focus dial, phone frame, floating cards
    legal/             shared legal layout + callout
    account/           deletion sign-in flow + manual request form
  content/             typed copy for landing sections
  config/site.ts       env-driven site configuration
  lib/
    firebase/client.ts lazy Firebase init, App Check, emulator switch
    deletion.ts        callable wrappers with friendly error mapping
functions/             callable Cloud Functions (Node 22, Admin SDK)
tests/                 Playwright + axe suites
scripts/               env checks and assetlinks generation
```

Design tokens live at the top of `src/app/globals.css`. The palette is the canonical brand list:
`#1B4E36`, `#286D4D`, `#52B788`, `#F7FAF8`, `#14221B`, `#41564D` and their semantic siblings.
Dark-mode variables are present under `[data-theme="dark"]` but no toggle is shipped in v1.

Fonts: **Outfit** (UI), **Lora** (editorial serif), **JetBrains Mono** (timer digits). JetBrains
Mono replaces DM Mono from the original spec because DM Mono has no 700 weight; the timer needs
real bold tabular figures.

---

## Account deletion backend

The portal has three routes, all documented on `/delete-account`:

1. **Instant, signed in** — Google Sign-In → explicit checkbox → callable `deleteAccountData`.
2. **Email request** — callable `submitDeletionRequest` writes to `deletionRequests` for manual
   ownership verification, with a 30-day target.
3. **In-app** — Profile → Help & Account Settings → Delete Account & Data.

`deleteAccountData` deletes, in order:

1. `users/{uid}` via Firestore `recursiveDelete` (includes sessions, tasks, settings, buddies).
2. UID-keyed documents in `leaderboard`, `publicProfiles`, `buddyInvites`.
3. Realtime Database presence at `presence/{uid}`.
4. The Firebase Authentication user.

Auth deletion is last, so a partial failure can be retried by the still-authenticated user.
Both endpoints enforce App Check by default. Retry is idempotent.

**Adjust `UID_KEYED_COLLECTIONS` in `functions/src/index.ts` to match your real schema.** If
leaderboards use a different document ID or store the uid in a field, add a query-based cleanup
there before relying on deletion completeness.

### Deploying the backend

Cloud Functions require the Blaze plan.

```powershell
Copy-Item .firebaserc.example .firebaserc   # then set your project id
Copy-Item functions/.env.example functions/.env

cd functions; npm install; npm run build; cd ..

firebase deploy --only firestore:rules,storage,database,functions
```

In the Firebase console:

1. Enable **Google** as an Authentication provider.
2. Create Firestore (production mode) and a Realtime Database instance.
3. Add your hosting domains under **Authentication → Settings → Authorized domains**.
4. Register a web app, copy the config into `.env.local`.
5. Register the web app with **App Check → reCAPTCHA Enterprise**, put the site key in
   `NEXT_PUBLIC_APP_CHECK_KEY`, then enforce App Check for Cloud Functions.
6. Keep `ENFORCE_APP_CHECK=true` in `functions/.env` for production. Set it to `false` only while
   testing locally.

### Emulator testing

```powershell
firebase emulators:start
npm run build
# with NEXT_PUBLIC_USE_FIREBASE_EMULATOR=true and ENFORCE_APP_CHECK=false
npm run dev
```

The manual request form writes to the Firestore emulator, so you can verify the full flow without
touching production. An email confirmation sender is intentionally not included: process
`deletionRequests` manually or wire your transactional email provider before launch.

---

## Android App Links

Set `NEXT_PUBLIC_ANDROID_PACKAGE` and `NEXT_PUBLIC_ANDROID_CERT_SHA256`, then build. The prebuild
script regenerates `public/.well-known/assetlinks.json`; if either value is missing, the file is
removed rather than shipped invalid.

Use the **Play App Signing** certificate fingerprint from Play Console → Release → Setup → App
signing. Debug fingerprints do not verify production installs.

---

## Accessibility & QA

```powershell
npm run typecheck
npm run lint
npm run build
npm run test:install   # one-time Chromium download
npm run test           # Playwright: desktop + Pixel 7
npm run test:a11y      # axe, serious/critical only
npx --yes @lhci/cli autorun   # optional Lighthouse CI
```

Covered behaviours: hero and trust signals, tab switching, dial keyboard control (Home/End/arrows),
OEM guide switching, FAQ expansion, disabled store fallback, both deletion routes, form validation,
and axe scans of all five routes in two viewports.

Manual checks still worth doing: a real Google sign-in against your Firebase project, actual
Android App Links verification, and Lighthouse on the deployed origin (CSP and headers differ from
the local `serve` run).

Accessibility implementation notes:

- 48px minimum hit targets on primary controls; global `:focus-visible` ring.
- The focus dial is a real `role="slider"` with `aria-valuetext` and full keyboard support.
- Timer digits use tabular figures so they never jitter.
- Rotating quotes pause on hover/focus, expose manual controls, and stop under
  `prefers-reduced-motion`.
- Radix handles focus trapping for the mobile menu and QR dialog.
- Semantic landmarks, one `h1` per page, and a skip link.

---

## Deploying the site

```powershell
npm run check:launch
npm run build
firebase deploy --only hosting
```

`firebase.json` sets clean URLs, immutable caching for `/_next/static`, HSTS, `X-Frame-Options`,
COOP (`same-origin-allow-popups`, required for the Google popup), Permissions-Policy, and a CSP
allowlisting Firebase and Google auth origins. The CSP permits `'unsafe-inline'` scripts because
Next.js emits inline hydration bootstrap code in a static export; tighten with hashes/nonces if
you move to a server runtime.

Custom domain: add it in Firebase Hosting, then update `NEXT_PUBLIC_SITE_URL` and rebuild, and add
the domain to Firebase Auth authorized domains.

---

## Play Console mapping

| Play Console field | URL |
| --- | --- |
| Privacy policy | `https://focusflow-app.web.app/privacy` |
| Account deletion | `https://focusflow-app.web.app/delete-account` |
| Accessibility disclosure | `https://focusflow-app.web.app/accessibility` |

The deletion URL is public, works without the app installed, and requires no login to reach the
email-request route.

---

## Pre-launch checklist

- [ ] Fill every launch-critical value in the hosting build environment, then run `npm run check:launch`.
- [ ] Set the real Play Store listing URL so store CTAs and the QR card activate.
- [ ] Replace `[Name and contact to be published]` (grievance officer) in `/privacy`.
- [ ] Have the privacy policy and terms reviewed by counsel for your entity and jurisdiction.
- [ ] Add the production signing fingerprint; verify `assetlinks.json` on the deployed domain.
- [ ] Deploy Firestore/Storage/RTDB rules and the two callable functions; test a real deletion
      with a throwaway Google account.
- [ ] Enforce App Check and confirm the portal still works with a valid token.
- [ ] Add the custom domain to Firebase Auth authorized domains if you use one.
- [ ] Replace the text-based Google Play badge with official badge artwork if brand guidelines
      require it.
- [ ] Run axe + Lighthouse against the deployed origin, not only the local server.
- [ ] Confirm the legal entity name, address, jurisdiction, and support mailbox are real.

---

## Deliberate decisions

- **Static export instead of SSR.** The only authenticated workflow is deletion, and it is fully
  client-side plus a callable function. This keeps hosting free and cacheable.
- **Dial range 1–100 minutes.** The original brief asked for a 1–60 minute dial but 25/50/100
  presets. The 100-minute preset wins so the widget and the app's presets agree.
- **No iOS affordances.** Android only in v1; there is no App Store badge anywhere.
- **No invented social proof.** No testimonials, ratings, download counts, or fake urgency.
- **Safety copy is literal.** Emergency calling, the dialer, settings, launcher and FocusFlow
  itself are described as never blocked, and emergency passes as never paywalled.
