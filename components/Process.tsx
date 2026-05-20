const STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We define the goal, audience, platform, and content angle before a single cut is made.',
  },
  {
    num: '02',
    title: 'Structure',
    desc: 'I build the edit around hook, pacing, clarity, and retention — not just aesthetics.',
  },
  {
    num: '03',
    title: 'Edit',
    desc: 'Cuts, captions, rhythm, sound design, motion, and full polish to export-ready quality.',
  },
  {
    num: '04',
    title: 'Review',
    desc: 'Clean feedback loop. Focused revisions. No endless back-and-forth.',
  },
  {
    num: '05',
    title: 'Deliver',
    desc: 'Platform-ready exports for Reels, TikTok, Shorts, or client use. On time, every time.',
  },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">Process</span>
            <h2 className="display reveal" data-delay="1" id="process-heading">How the work moves.</h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Five steps. Same shape every project. Predictable enough to scale, flexible enough to
              adapt to any brief — from a single Reel to a full short-form content operation.
            </p>
          </div>
        </div>

        <div className="process-list" id="processList" role="list">
          <div className="process-line" id="processLine" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <article
              key={step.num}
              className="step reveal"
              data-delay={String(i + 1)}
              role="listitem"
            >
              <span className="num-circle" aria-hidden="true">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
