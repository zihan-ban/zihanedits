# Project Specs — Zihan Portfolio

## What This App Does
A premium, dark, cinematic portfolio website for Sayeed Sabit Zihan — a short-form video editor and content operator. It is his primary lead-generation tool targeting creators, personal brands, and agencies worldwide.

## Who Uses It
- Target client: someone with a real budget, looking for a professional short-form video editor
- Visitors browse work, read about services, view testimonials, and contact Zihan

## Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS + custom CSS variables
- **Animations**: GSAP 3 with ScrollTrigger
- **Fonts**: Google Fonts via next/font (Bebas Neue, DM Sans, Caveat, JetBrains Mono)
- **Deployment**: Vercel

## Pages and User Flows
Single-page layout with anchor navigation:
1. Loading screen → Hero
2. Selected Work (5-video carousel with YouTube lightbox)
3. What I Do (4 service cards)
4. Why Me (5 principles)
5. About Me (photo + bio)
6. Proof (testimonials)
7. Process (5 steps)
8. Contact card

## Data Models
No database. All content is static (portfolio site).

## Third-Party Services
- YouTube (video thumbnails + embeds via iframe)
- cal.com (booking link)
- Google Fonts (via next/font)

## What "Done" Looks Like
- All sections rendered with correct design from index.html
- Carousel works with smooth CSS transitions (data-pos approach)
- Video modal opens YouTube in 9:16 lightbox on play click
- GSAP ScrollTrigger animates all .reveal elements on scroll
- GSAP animates hero entrance
- Responsive at 1100px and 760px breakpoints
- Nav scroll state updates correctly
- Build passes with no TypeScript errors
