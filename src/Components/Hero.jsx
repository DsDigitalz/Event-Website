import { FiArrowRight, FiCalendar, FiMapPin } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Monks Event presents</p>
          <h1>
            Tech, ideas, <span>what&apos;s next.</span>
          </h1>
          <p className="hero-intro">
            Three days for the curious minds shaping tomorrow&apos;s technology.
            Find fresh perspectives, practical ideas, and your people.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#tickets">
              Explore ticket information <FiArrowRight aria-hidden="true" />
            </a>
            <a className="button button--outline" href="#schedule">
              View the schedule
            </a>
          </div>
          <div className="hero-meta" aria-label="Event details">
            <span><FiCalendar aria-hidden="true" /> December 15–17, 2027</span>
            <span><FiMapPin aria-hidden="true" /> National IT Hall</span>
          </div>
        </div>
        <div className="hero-art">
          <img
            className="hero-image"
            src="/heroimg.png"
            alt="Collage of event speakers and a live audience"
            fetchPriority="high"
          />
          <div className="hero-note">
            <strong>Three days</strong>
            <span>of ideas, discovery, and connection</span>
          </div>
        </div>
      </div>
    </section>
  );
}
