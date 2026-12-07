const speakers = [
  {
    name: "Sarah Johnson",
    detail: "Keynote speaker",
    date: "December 15, 2027",
    time: "10:00 AM - 11:30 AM",
    image: "/speakerimg.png",
    alt: "Sarah Johnson speaking at an event",
  },
  {
    name: "Christopher Wilson",
    detail: "Featured speaker",
    date: "December 17, 2027",
    time: "12:00 PM - 2:00 PM",
    image: "/speakerimg2.png",
    alt: "Christopher Wilson at a technology event",
  },
];

export default function SpeakersSection() {
  return (
    <section className="section speakers">
      <div className="container speaker-grid">
        {speakers.map((speaker) => (
          <article className="speaker-card" data-reveal key={speaker.name}>
            <img src={speaker.image} alt={speaker.alt} loading="lazy" />
            <div>
              <p className="eyebrow">{speaker.detail}</p>
              <h3>{speaker.name}</h3>
              <p>{speaker.date}</p>
              <p>{speaker.time}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
