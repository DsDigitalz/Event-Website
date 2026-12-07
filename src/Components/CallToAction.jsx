import { FiArrowRight } from "react-icons/fi";

export default function CallToAction() {
  return (
    <section className="ticket-section" id="tickets">
      <div className="container">
        <div className="ticket-panel" data-reveal>
          <div>
            <p className="eyebrow">Be part of what comes next</p>
            <h2 className="section-title">See you in December.</h2>
            <p className="section-copy">
              Monks Event takes place December 15-17, 2027 at National IT Hall.
              Ticket information will be shared here when registration opens.
            </p>
          </div>
          <div className="ticket-actions">
            <a className="button button--light" href="#schedule">
              Explore the schedule <FiArrowRight aria-hidden="true" />
            </a>
            <p>Ticket sales have not opened yet. Check back for updates.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
