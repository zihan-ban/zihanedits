import { FEATURED_TESTIMONIAL, GRID_TESTIMONIALS } from '@/lib/content';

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
              Real feedback from real projects — delivered on time, every time.
            </p>
          </div>
        </div>

        {/* Featured testimonial */}
        <article className="testimonial featured reveal" aria-label={`Featured testimonial from ${FEATURED_TESTIMONIAL.name}`}>
          <div className="featured-left">
            <Stars />
            <p className="quote featured-quote">
              <span className="qmark" aria-hidden="true">&ldquo;</span>
              {FEATURED_TESTIMONIAL.quote}
            </p>
            <div className="t-foot featured-foot">
              <div className="avatar avatar-letter">{FEATURED_TESTIMONIAL.letter}</div>
              <div className="who">
                <div className="n">{FEATURED_TESTIMONIAL.name}</div>
                <div className="r">
                  <span className="cc">{FEATURED_TESTIMONIAL.role}</span> · {FEATURED_TESTIMONIAL.date}{' '}
                  <span className="verified-pill">Verified</span>
                </div>
              </div>
            </div>
          </div>
          <div className="featured-right">
            <div className="score-big">
              <span className="score-num">{FEATURED_TESTIMONIAL.score.num}</span>
              <span className="score-den">{FEATURED_TESTIMONIAL.score.den}</span>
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
