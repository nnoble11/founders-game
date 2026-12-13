# CLAUDE.md — Founders Game Website

## What this project is
Founders Game hosts invite-only, no-buy-in poker nights that put
startup founders and investors at the same table. Players never pay
anything; revenue comes from sponsorships and dealflow. This repo is a
single-page marketing site. It is NOT a poker app — no gameplay, no
payments, no gambling functionality of any kind.

Note on naming: the brand on this site is "Founders Game" (hero reads
FOUNDERS / GAME around the chips). Domains owned: foundersgame.com and
founderspoker.com.

## The site is ONE page: hero, one line of copy, past events, email signup

### 1. Hero — the scroll-driven chips (the signature element)
- Full-viewport hero. Center: three 3D poker chips, delivered as a rendered
  video (public/test01.mp4) scrubbed by scroll position.
- Scroll behavior: as the user scrolls through the hero, one chip rises,
  one chip descends, the third stays anchored (so as the user scrolls the video "plays").
  Motion is bound directly to scroll position (scrubbed, not
  time-triggered) so scrolling back reverses it.
- Flanking the chips in a modern, very bold sans-serif: "FOUNDERS" on
  the left, "GAME" on the right. Huge type — each word roughly 12–15vw,
  vertically centered, tight tracking. On mobile, stack: FOUNDERS above
  the chips, GAME below.

### 2. The statement (2026-12-10)
One line, large readable type, nothing under it:
"We host poker nights for people in tech."
Owner wants copy simple, straightforward and not AI-sounding: plain
sentences, no fragment triplets, no "not X, it's Y" lines.

The previous copy, for reference:
"Invite-only poker for founders and investors." / "There's no buy-in.
Games are intentionally small, two or three tables max. Games are
tournament style, with a prize for the winner. The point is to get
interesting people at a table and start interesting conversations."
Don't add more copy without the owner.

Earlier iterations carried event details (Game 001 copy, "Doors at six.
Cards at seven."), season positioning ("Nine seats a table."), a sponsors
section, and email CTAs — all were deliberately removed. The page offers
no contact path; invitations and sponsor outreach happen off-site.

### 3. Past events (2026-12-10, owner's request)
Heading "Past events", then one square photo collage per game: "SF Game 1"
and "NY Game 1" (components/PastEvents.tsx, components/Collage.tsx). Photos
are the owner's own event stills in public/events/<game>/. Each collage
packs its photos unevenly into a 12×12 grid; the layouts in PastEvents.tsx
tile the square exactly. On hover a tile grows slightly and the others dim
(.collage styles in globals.css); off under reduced motion and on touch.

### 4. Email signup (2026-12-10, owner's request)
"Stay up to date on future events." with an email field and a Subscribe
button (components/Subscribe.tsx, `subscribe` in app/actions.ts). Signups
go to a Google Sheet: the action posts { email, secret } to a Google Apps
Script web app (scripts/signup-sheet.gs, setup steps at its top), which
appends new addresses to a "Signups" tab. Config: SIGNUP_SHEET_URL and
SIGNUP_SHEET_SECRET (.env.local, and Vercel for production). Without them,
development only logs the address and production shows an error instead
of a false thank-you.

Footer: removed entirely (2026-12-10). The /rules and /privacy pages still
exist but nothing links to them. No contact email on the page.

Invite page: parked. The code lives in app/_invite (a private folder, so
Next.js doesn't route it); rename it back to app/invite to restore /invite.

## Application form (DORMANT — not on the page)
The site is invite-only for now; there is no application. The form
below was built and still lives in the repo (components/ApplicationForm.tsx,
app/actions.ts) but is unmounted and has no persistence integration. Keep it
compiling; it may return as a
request-an-invite form. If it comes back:
Structured fields only, no resume uploads. All applicants:
- Full name, email, LinkedIn URL, city
- Role: founder / investor / operator (branches the form)

If founder: company name + URL, one-line description, stage (pre-seed /
seed / Series A / Series B+ / bootstrapped), student founder? (y/n),
currently raising? (y/n + round size), and one sentence: "What would
make this table valuable for you?"

If investor: firm (or "angel") + URL, check size range and stage focus,
sectors of interest (multi-select), actively deploying? (y/n)

If operator: company and role, one sentence on what they bring to a table.

Under 2 minutes to complete. Conditional fields, not separate pages.
Every field maps to a clean column — this data feeds curation.


## Prizes (context for copy)
Prizes are sponsor-funded. Cash prizes are permitted and are stated
flat, as fact — "$1,000 to first place" — never with hype and
never framed as gambling proceeds. Luxury never acts surprised by its
own generosity: no exclamation points, no "win big," no "up to."
Grants, credits, trophies, and charity donations remain fine where they
fit. Still never: "winnings," "prize money," "prize pool," "jackpot,"
"cash out." Prize figures are placeholders until the sponsor is locked;
swap in the real number, keep the flat delivery.

## Brand and voice
- Vibe: modern and bold, private-game energy. Confident and spare —
  scarcity and understatement over hype. Not casino, not corporate.
  Insiders know; that's the point. The page says "we're not selling you
  anything" without ever saying it.
- Copy is short, sentence case, no exclamation points.
- Words we like: table, seat, the game, the standing game, the season,
  dealflow, the room, one winner.
- BANNED from the page forever — if any of these appear, the illusion
  dies: exclusive, luxury, premium, curated, elevated, unforgettable,
  experience. Also still avoid: bet, gamble, casino, jackpot, cash out,
  winnings, prize pool.
- "Networking" appears only to be dismissed ("Networking sucks. Poker
  doesn't.") — never as a description of what this is.
- Access framing: invite-only. "Seats are by invitation." Visible
  scarcity ("Nine seats a table.", "18 seats"). Never "sign up," "join
  the waitlist," or "apply" (the application is dormant). Withhold the
  venue: "Location shared with confirmed seats."
- Never mention data collection, graphs, or databases in user-facing
  copy — externally it's "every seat is decided."

## Visual design
- Direction: modern bold. Massive condensed/grotesque sans display type
  (e.g., Archivo Expanded/Black, Space Grotesk Bold, or similar — pick
  one with real weight at 900), clean sans for body. The FOUNDER/GAMES
  hero type sets the register for the whole page.
- Palette: Black background, white (#F5EFE0) type
- Generous whitespace, few decorations. The chips are the only
  illustration on the page; the only photos are the owner's own event
  stills in the past-events collages — no stock photos, no card-suit
  confetti, no neon.
- Spend the boldness in the hero; keep sections 2–4 quiet, disciplined,
  type-led.
- Mobile-first. The hero must feel just as intentional on a phone
  (stacked type, chips scaled down, same scroll scrub).

## Tech stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Hero chips are a rendered video (public/test01.mp4), scrubbed by scroll —
  no 3D/WebGL runtime. framer-motion drives the scroll progress that seeks it.
- framer-motion for scroll progress and section reveals (subtle only)
- Deploy: Vercel. Analytics: Vercel Web Analytics (`<Analytics />` in
  app/layout.tsx); it also has to be enabled in the Vercel project.
- Forms: the email signup is the only one mounted; it writes to a Google
  Sheet through an Apps Script web app. The application is dormant and its
  server action rejects submissions. No database, no CMS.

## Conventions
- Components in /components, PascalCase, one per file
- Server components by default; "use client" only for the hero scene,
  scroll hooks, and the form
- Tailwind for all styling; no CSS modules
- Minimal dependencies — question every new package
- Semantic HTML, accessible forms (labels, focus states), keyboard
  navigable, prefers-reduced-motion respected everywhere

## Copy guardrails (legal-sensitive)
- Always "free to attend" and "no buy-in"
- Never promise investment outcomes, returns, or introductions-for-fees
- Prize language per Prizes section — sponsor-funded, stated flat
- (Footer removed 2026-12-10 — the rules link and disclaimer below are
  off the page; flag before any prize copy goes live.) Stub a /rules page link in the footer (official contest rules:
  eligibility, no purchase necessary, prizes, tax note) — final text
  comes from a lawyer
- Footer disclaimer: events are private, invitation-based social
  events, free to attend, no buy-in. (The "not an offer of securities
  or investment advice" sentence was removed at the owner's request
  2026-08-03 — flag it for lawyer review before any fundraising-related
  copy appears on the site.)

## Definition of done
- Hero scroll scrub is smooth (60fps on a mid-tier laptop, no jank on
  iPhone), reverses cleanly, and has a reduced-motion static fallback
- Lighthouse 90+ mobile for performance and accessibility despite the 3D
- A cold visitor understands what this is within one screen of scrolling
  and knows seats are by invitation within 10 seconds
