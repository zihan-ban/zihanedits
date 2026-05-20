const GRID_TESTIMONIALS = [
  {
    letter: 'N',
    name: 'NOZBBARBER',
    quote: 'Fast, efficient, and responsive.',
    meta: { cc: 'AU', country: 'AUSTRALIA', role: 'SOCIAL MEDIA VIDEO CLIENT' },
  },
  {
    letter: 'F',
    name: 'FADEDBYAVEN',
    quote: 'Very good and creative editor.',
    meta: { cc: 'US', country: 'UNITED STATES', role: 'SOCIAL MEDIA VIDEO CLIENT' },
  },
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

function Stars() {
  return (
    <div className="stars gold" aria-label="5 star rating">
      {['★','★','★','★','★'].map((s, i) => <span key={i}>{s}</span>)}
    </div>
  );
}

export default function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">Proof</span>
            <h2 className="display reveal" data-delay="1" id="proof-heading">
              Trust is built<br /><span className="accent">frame by frame.</span>
            </h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Client feedback, delivery consistency, and real project results — the layer that separates
              a portfolio from a serious content operator.
            </p>
          </div>
        </div>

        {/* Featured testimonial */}
        <article className="testimonial featured reveal" aria-label="Featured testimonial from Donley">
          <div className="featured-left">
            <Stars />
            <p className="quote featured-quote">
              <span className="qmark" aria-hidden="true">&ldquo;</span>
              Incredible at communication, and even better at the actual editing. Has done a very good
              job on every single video we have made so far — earned himself work from me for a long
              time. 10/10 recommend to anyone. Very clean system that we have built together.
            </p>
            <div className="t-foot featured-foot">
              <div className="avatar avatar-letter">D</div>
              <div className="who">
                <div className="n">DONLEY</div>
                <div className="r">
                  <span className="cc">SHORT-FORM CONTENT CLIENT</span> · APRIL 2026{' '}
                  <span className="verified-pill">Verified</span>
                </div>
              </div>
            </div>
          </div>
          <div className="featured-right">
            <div className="score-big">
              <span className="score-num">10</span>
              <span className="score-den">/10</span>
            </div>
            <div className="verified-client-pill">
              <span className="vc-dot" aria-hidden="true" />
              Verified Client
            </div>
          </div>
        </article>

        {/* Grid testimonials */}
        <div className="proof-grid" role="list">
          {GRID_TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              className="testimonial reveal"
              data-delay={String(i + 1)}
              role="listitem"
              aria-label={`Testimonial from ${t.name}`}
            >
              <Stars />
              <p className="quote">
                <span className="qmark" aria-hidden="true">&ldquo;</span>
                {t.quote}
              </p>
              <div className="t-divider" />
              <div className="t-foot">
                <div className="avatar avatar-letter">{t.letter}</div>
                <div className="who">
                  <div className="n">{t.name}</div>
                  <div className="r">
                    <span className="cc">{t.meta.cc}</span> {t.meta.country} · {t.meta.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
