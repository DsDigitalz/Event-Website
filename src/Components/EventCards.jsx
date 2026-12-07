const highlights = [
  {
    image: "/eventcard1.png",
    category: "Fresh perspectives",
    title: "Ideas that move industries",
  },
  {
    image: "/eventcard2.png",
    category: "Real connection",
    title: "Meet people who build",
  },
  {
    image: "/eventcard3.png",
    category: "Hands-on learning",
    title: "Take inspiration into action",
  },
];

export default function EventCards() {
  return (
    <section className="section highlights" id="experience">
      <div className="container">
        <div className="highlights-header" data-reveal>
          <div>
            <p className="eyebrow">More than a conference</p>
            <h2 className="section-title">Make room for a new perspective.</h2>
          </div>
          <p className="section-copy">
            Big ideas are only the beginning. The best moments happen when
            inspiration meets conversation and hands-on discovery.
          </p>
        </div>
        <div className="highlights-grid">
          {highlights.map((item) => (
            <article className="highlight-card" data-reveal key={item.title}>
              <img src={item.image} alt="" loading="lazy" />
              <div className="highlight-copy">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
