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
                alt="Sayeed Sabit Zihan — Short-form video editor"
                loading="lazy"
                decoding="async"
              />
              <div className="photo-overlay" aria-hidden="true" />
            </div>
            <div className="stat-strip" role="list">
              <span className="strip-tag" role="listitem">Based in Dhaka</span>
              <span className="strip-tag" role="listitem">Available Worldwide</span>
              <span className="strip-tag" role="listitem">48hr Turnaround</span>
            </div>
          </div>

          {/* Text column */}
          <div className="about-text-col reveal" data-delay="1">
            <span className="eyebrow">About</span>
            <h2 className="display" id="about-heading">
              The operator<br /><span className="accent">behind the work.</span>
            </h2>

            <div className="about-body">
              <p>
                I&apos;m Zihan — a short-form video editor and content operator who spends his days
                obsessing over the things most edits ignore. Retention curves. Hook structure. Caption
                rhythm. The weight of a punch-in. Where sound design earns its keep. And the silence
                between cuts, which is almost always doing more work than the cuts themselves.
              </p>
              <p>
                Based in Dhaka, available worldwide. I work in 9:16 native — Reels, TikToks, Shorts —
                and deliver in 48 hours from a locked brief. Clear feedback loop, focused revisions, no
                endless back-and-forth. The system is built to be predictable enough to scale, flexible
                enough to serve a single founder or a full agency roster.
              </p>
              <p>Every project gets treated like it&apos;s my own. That&apos;s it.</p>
            </div>

            <div className="about-work-on">
              <span className="eyebrow">What I work on</span>
              <div className="work-on-tags" role="list">
                {['Reels','TikToks','Shorts','Podcast clips','Talking-head edits','Agency white-label'].map((t) => (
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
