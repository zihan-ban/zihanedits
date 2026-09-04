export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="wrap">
        <div className="about-grid">

          {/* Photo column */}
          <div className="about-photo-col reveal">
            <div className="photo-frame">
              <img
                src="/assets/zihan-profile.jpg"
                alt="Sayeed Sabit Zihan — Video editor and designer"
                loading="lazy"
                decoding="async"
              />
              <div className="photo-overlay" aria-hidden="true" />
            </div>
            <div className="stat-strip" role="list">
              <span className="strip-tag" role="listitem">Based in Dhaka</span>
              <span className="strip-tag" role="listitem">Available Worldwide</span>
              <span className="strip-tag" role="listitem">Fast Turnaround</span>
            </div>
          </div>

          {/* Text column */}
          <div className="about-text-col reveal" data-delay="1">
            <span className="eyebrow">About</span>
            <h2 className="display" id="about-heading">
              The editor<br /><span className="accent">behind the work.</span>
            </h2>

            <div className="about-body">
              <p>
                I&apos;m Zihan — a video editor and designer based in Dhaka, working with creators,
                brands, and agencies worldwide. I obsess over what keeps people watching: retention,
                pacing, hooks, and the silence between cuts. Fast turnaround, clean feedback loop,
                no endless back-and-forth.
              </p>
            </div>

            <div className="about-work-on">
              <span className="eyebrow">What I work on</span>
              <div className="work-on-tags" role="list">
                {['Shorts / Reels / TikToks','YouTube long-form','Talking-head','Podcast clips','Thumbnails & brand design','Agency white-label'].map((t) => (
                  <span key={t} className="t" role="listitem">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
