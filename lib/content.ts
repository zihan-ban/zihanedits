// =========================================================
// ZIHAN — Site Content Config
// Single source of truth for all portfolio content.
// Edit here; components render from these arrays.
// =========================================================

export type WorkVideo = {
  videoId: string;
  tag: string;
  title: string;
  desc: string;
  alt: string;
};

export type DesignPiece = {
  src: string;
  title: string;
  alt: string;
};

export type Testimonial = {
  letter: string;
  name: string;
  quote: string;
  meta: { cc: string; country: string; role: string };
};

// ---------------------------------------------------------
// Short-Form Work (9:16 carousel)
// ---------------------------------------------------------
export const SHORT_FORM_VIDEOS: WorkVideo[] = [
  {
    videoId: 'YFxIHP_t-H0',
    tag: 'Featured Drop',
    title: 'Featured Drop',
    desc: 'Flagship YouTube Short — hook-first, clean payoff.',
    alt: 'Featured YouTube Short by Zihan — flagship hook-driven edit',
  },
  {
    videoId: 'rlUiR-QDzL0',
    tag: 'Retention Edit',
    title: 'Retention Edit',
    desc: 'Pacing tuned for watch-time, no wasted frames.',
    alt: 'Retention-focused short-form edit by Zihan',
  },
  {
    videoId: 'HbC2eY89vKQ',
    tag: 'Short-Form System',
    title: 'Short-Form System',
    desc: 'Series-level edit. Repeatable, scales cleanly.',
    alt: 'Short-form video editing system by Zihan — series-level work',
  },
  {
    videoId: 'PSPW_NB1zqA',
    tag: 'Talking Head',
    title: 'Talking Head',
    desc: 'Punch-ins, precision captions, authority pacing.',
    alt: 'Retention-focused talking-head edit by Zihan',
  },
  {
    videoId: '_fnWI1yHh0A',
    tag: 'Creator Edit',
    title: 'Creator Edit',
    desc: 'Feed-native rhythm. Emphasis, zooms.',
    alt: 'Creator-style short-form edit by Zihan — rhythm and emphasis',
  },
];

// ---------------------------------------------------------
// Long-Form Work (16:9 grid)
// PLACEHOLDER IDs — swap LONGFORM_ID_1…6 with real YouTube
// video IDs when available. One edit here updates the site.
// ---------------------------------------------------------
export const LONG_FORM_VIDEOS: WorkVideo[] = [
  {
    videoId: 'mgEUcGor0H0',
    tag: 'Full Edit',
    title: 'YouTube Full Edit',
    desc: 'End-to-end edit — structure, pacing, sound design.',
    alt: 'Full-length YouTube video edited by Zihan',
  },
  {
    videoId: 'm6ynIUfSjg8',
    tag: 'Retention Cut',
    title: 'Retention Cut',
    desc: 'Long-form retention editing tuned for watch-time.',
    alt: 'Retention-focused long-form YouTube edit by Zihan',
  },
  {
    videoId: 'U9h_fgIy6RI',
    tag: 'Story Structure',
    title: 'Story Structure',
    desc: 'Narrative pacing built from raw footage to publish.',
    alt: 'Story-driven long-form video edit by Zihan',
  },
  {
    videoId: 'TLBDhTbiU6Y',
    tag: 'Creator Series',
    title: 'Creator Series',
    desc: 'Repeatable long-form system for a creator channel.',
    alt: 'Long-form creator series edited by Zihan',
  },
  {
    videoId: 'E8ASgeJWFU8',
    tag: 'Podcast Edit',
    title: 'Explainer sports video',
    desc: 'Explainer video edit about sports.',
    alt: 'explainer video edited by Zihan',
  },
  {
    videoId: '7rJ4HTEBQTo',
    tag: 'Gaming Video',
    title: 'Minecraft Most viewed edit',
    desc: 'I did a full edit and footage of a Minecraft video that got 160K views on YouTube.',
    alt: 'Gaming-style long-form edit by Zihan',
  },
];

// ---------------------------------------------------------
// Design Work (static gallery)
// PLACEHOLDER assets — drop images into /public/assets/design/
// as design-01.png … design-05.png and they appear here.
// ---------------------------------------------------------
export const DESIGN_PIECES: DesignPiece[] = [
  { src: '/assets/design/design-01.png', title: 'Brand Identity', alt: 'Brand identity design by Zihan' },
  { src: '/assets/design/design-02.png', title: 'Channel Banner', alt: 'YouTube channel banner design by Zihan' },
  { src: '/assets/design/design-03.png', title: 'Thumbnail Set', alt: 'YouTube thumbnail set designed by Zihan' },
  { src: '/assets/design/design-04.png', title: 'Social Graphics', alt: 'Social media graphics designed by Zihan' },
  { src: '/assets/design/design-05.png', title: 'Campaign Graphic', alt: 'Campaign graphic designed by Zihan' },
];

// ---------------------------------------------------------
// Testimonials (Proof section — exactly 3)
// ---------------------------------------------------------
export const FEATURED_TESTIMONIAL = {
  letter: 'D',
  name: 'DONLEY',
  quote:
    'Incredible at communication, and even better at the actual editing. Has done a very good job on every single video we have made so far — earned himself work from me for a long time. 10/10 recommend to anyone. Very clean system that we have built together.',
  role: 'SHORT-FORM CONTENT CLIENT',
  date: 'APRIL 2026',
  score: { num: '10', den: '/10' },
};

export const GRID_TESTIMONIALS: Testimonial[] = [
  {
    letter: 'A',
    name: 'ARMANICUTS',
    quote: "Took his time, made the process easy, and I'll definitely be working with him again.",
    meta: { cc: 'US', country: 'UNITED STATES', role: 'SOCIAL MEDIA VIDEO CLIENT' },
  },
  {
    letter: 'C',
    name: 'CLIENT REVIEW',
    quote: 'One of my favorite people to work with. Great communication, fast delivery, and very talented.',
    meta: { cc: 'US', country: 'UNITED STATES', role: 'SOCIAL MEDIA VIDEO CLIENT' },
  },
];
