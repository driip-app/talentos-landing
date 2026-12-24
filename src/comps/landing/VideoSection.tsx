export default function VideoSection() {
  return (
    <section className="video-section" id="product">
      <div className="video-section-inner">
        <h2 className="platform-title syne">
          One person, <em>hiring like a team.</em>
        </h2>
        <p className="platform-sub">See how Driip&apos;s agents take a role from job post to interview</p>
        <video
          className="video-frame"
          src="/videos/driip-promo.mp4"
          poster="/videos/driip-promo-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label="Driip product overview video"
        />
      </div>
    </section>
  );
}
