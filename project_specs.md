# Project Specs — Zihan Portfolio (v2)

## What This App Does
A premium, dark, cinematic portfolio website for Sayeed Sabit Zihan — a **video editor & designer**. Short-form and long-form editing get equal billing; design (brand identity, banners, thumbnails) is a supporting skill. It is his primary lead-generation tool targeting creators, brands, and agencies worldwide.

## Who Uses It
- Target client: someone with a real budget, looking for a professional video editor (short-form or long-form) with design support
- Visitors browse work, read about services, view testimonials, and contact Zihan

## Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS + custom CSS variables
- **Animations**: GSAP 3 (hero entrance) + IntersectionObserver reveals
- **Fonts**: Google Fonts via next/font (Bebas Neue, DM Sans, Caveat, JetBrains Mono)
- **Deployment**: Vercel

## Positioning (v2 changes vs v1)
- The phrase "content operator" is fully removed — metadata, OG tags, copy, alt text, JSON-LD
- New identity line everywhere: **"Video Editor & Designer"**
- Title tag: `Zihan — Video Editor & Designer`
- Turnaround policy site-wide: short-form 48hr, long-form 3–5 days (never a bare "48hr")

## Pages and User Flows
Single-page layout with anchor navigation (nav: Work · Services · About · Proof · Contact):
1. Loading screen → Hero (kicker "Video Editor & Designer", headline names both formats)
2. Short-Form Work (`#work` — 5-video 9:16 carousel with YouTube lightbox)
3. Long-Form Work (`#longform` — 16:9 grid, 2-col desktop / 1-col mobile, 16:9 lightbox; placeholder IDs `LONGFORM_ID_1…6`)
4. Design Work (`#design` — 10-slot gallery with image lightbox; assets expected at `/public/assets/design/design-01.jpg…design-10.jpg`)
5. Services (`#services` — 2 lanes: Short-Form + Long-Form, plus a design-support strip; white-label folded into Short-Form card)
6. About (`#about` — max 3 sentences, photo + chips: Based in Dhaka · Available Worldwide · Fast Turnaround)
7. Proof (`#proof` — exactly 3 testimonials: Donley featured 10/10, Armanicuts, Client Review)
8. Contact (`#contact` — card: Sayeed Sabit Zihan — Video Editor & Designer; tags Short-Form · Long-Form · Design · Agency Support; stats ★4.8+ · 48hr Shorts · 3–5d Long-Form)

**Removed in v2:** "Why Me" (5 principles) and "Process" (5 steps) sections — folded into single lines in About. Do not recreate them.

## Data Models
No database. All content lives in a single config file: `lib/content.ts` — short-form video IDs, long-form video IDs (placeholders), design image paths, testimonials. Future edits touch config, not components.

## Third-Party Services
- YouTube (thumbnails via i.ytimg.com, embeds via youtube.com)
- cal.com (booking link), Instagram, email

## What "Done" Looks Like
- Zero instances of "content operator" or short-form-only positioning in rendered output or metadata
- Long-Form section renders 16:9 grid with working 16:9 lightbox (placeholder IDs fine)
- Design gallery renders 10 placeholder slots with working image lightbox
- Why Me and Process fully removed; nav updated; no anchors 404
- Services shows 2 lanes + design support strip
- About ≤ 3 sentences; Proof shows exactly 3 testimonials
- All content driven from `lib/content.ts`
- Responsive at 1100px and 760px; reveal animations work on all new sections
- `npm run build` passes with no TypeScript errors
