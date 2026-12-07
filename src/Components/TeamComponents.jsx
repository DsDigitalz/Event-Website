const sessions = [
  {
    time: "10:00 AM - 11:00 AM",
    title: "The Future of Digital Innovation",
    description:
      "A look at emerging technologies and the ways they are changing how we work, create, and connect.",
    speaker: "Make Toretio",
  },
  {
    time: "11:15 AM - 12:30 PM",
    title: "Trends in AI and Machine Learning",
    description:
      "Explore practical uses of AI, from intelligent automation to more personal digital experiences.",
    speaker: "David Brown",
  },
  {
    time: "12:30 PM - 2:00 PM",
    title: "Lunch break and networking",
    description: "Take a break, meet fellow attendees, and continue the conversation.",
    speaker: "Community session",
  },
  {
    time: "2:00 PM - 3:00 PM",
    title: "Digital Marketing for a New Era",
    description:
      "Discover new approaches to reaching audiences in a changing digital landscape.",
    speaker: "Jennifer Moore",
  },
  {
    time: "3:00 PM - 4:00 PM",
    title: "Introduction to Blockchain",
    description:
      "Understand the fundamentals of decentralized ledgers and where the technology is finding use.",
    speaker: "Emily Davis",
  },
];

export default function TeamComponents() {
  return (
    <section className="section section--light schedule-list" aria-label="Day one schedule">
      <div className="container">
        <div className="agenda" data-reveal>
          <div className="agenda-heading">
            <strong>Day one - Wednesday, December 15</strong>
            <span>Innovation and technology</span>
          </div>
          <ol className="agenda-list">
            {sessions.map((session) => (
              <li className="agenda-item" data-reveal key={session.title}>
                <span className="agenda-time">{session.time}</span>
                <div>
                  <h3>{session.title}</h3>
                  <p>{session.description}</p>
                </div>
                <span className="agenda-speaker">{session.speaker}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
