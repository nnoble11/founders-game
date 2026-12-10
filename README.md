# Founders Game — site

Single-page marketing site for Founders Game: application-based, no-buy-in
poker nights seating founders and investors at the same table.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4, framer-motion for the
hero's scroll scrub and section reveals. Deploys on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Notes

- The three hero chips are a rendered video (`public/test01.mp4`) scrubbed
  directly by scroll position, so scrolling back plays the motion in reverse.
- `prefers-reduced-motion` freezes the hero video at a static frame and
  disables reveals.

## Past events

Photos for the collages live in `public/events/<game>/`. Each game's layout
(which photo sits where on a 12×12 grid) is in `components/PastEvents.tsx`.

## Email signup

The "Stay up to date on future events" form saves addresses to the
"Signups" tab of the fg-emails Google Sheet, through a Google Apps Script
web app ("Founders Game signups", attached to that Sheet). One-time setup
steps are at the top of `scripts/signup-sheet.gs`; the deployed copy also
has the secret and the Sheet's ID filled in. The site needs two environment
variables, in `.env.local` and in Vercel:

- `SIGNUP_SHEET_URL`: the deployed web app URL (ends in `/exec`)
- `SIGNUP_SHEET_SECRET`: a long random string that matches `SECRET` in the
  script

Without them, `npm run dev` only logs the address and the live site shows an
error instead of saving it.

## Private invitation (parked)

The invitation lives in `app/_invite`. The leading underscore makes it a
private folder, so Next.js does not route it and the page is offline. To put
it back at `/invite`, rename the folder to `app/invite`.

The current Luma RSVP page is built in, and `NEXT_PUBLIC_LUMA_URL` can override
it for a future event. The supplied, cropped card artwork is stored at
`public/invite-card-face.png`; `INVITE_CARD_FACE_URL` can override it with an
absolute URL. The approved diamond back is stored at
`public/invite-card-back.png` and is also used for the link preview. The route
is excluded from search indexing so the unlisted invitation stays private.
Luma handles registration, confirmation email, calendar invites, mobile wallet
tickets, and event check-in after the handoff.
