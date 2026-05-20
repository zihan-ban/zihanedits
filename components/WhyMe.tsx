const PRINCIPLES = [
  {
    num: '01',
    title: 'Hook-first\nstructure',
    desc: 'The first 1.5 seconds decide everything. The edit is built backwards from it.',
  },
  {
    num: '02',
    title: 'No wasted\nframes',
    desc: "If a frame doesn't move the viewer forward, it gets cut. Restraint over flourish.",
  },
  {
    num: '03',
    title: 'Caption\nhierarchy',
    desc: 'Captions read at a glance. Type, weight, and rhythm match the spoken cadence.',
  },
  {
    num: '04',
    title: 'Sound for\nmomentum',
    desc: 'Sound design is propulsion — risers, drops, silence — placed to keep watch-time alive.',
  },
  {
    num: '05',
    title: 'Platform-native\npacing',
    desc: 'Reels, TikTok, and Shorts each reward different rhythms. Edits are tuned per platform.',
  },
];

export default function WhyMe() {
  return (
    <section className="why" aria-labelledby="why-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">Why Me</span>
            <h2 className="display reveal" data-delay="1" id="why-heading">
              Good editing is not effects.<br />It is <span className="accent">control.</span>
            </h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Retention is built through pacing, structure, tension, timing, captions, rhythm, and
              restraint. Every cut has a job. Every frame either earns attention or loses it.
            </p>
          </div>
        </div>

        <div className="principles" role="list">
          {PRINCIPLES.map((p, i) => (
            <article
              key={p.num}
              className="principle reveal"
              data-delay={String(i + 1)}
              role="listitem"
            >
              <span className="num" aria-hidden="true">{p.num}</span>
              <div>
                <h3>
                  {p.title.split('\n').map((line, j) => (
                    <span key={j}>
                      {line}
                      {j === 0 && <br />}
                    </span>
                  ))}
                </h3>
                <p>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
