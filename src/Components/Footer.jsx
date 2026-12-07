import Brand from "./Brand";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Speakers", href: "#speakers" },
  { label: "Schedule", href: "#schedule" },
  { label: "Gallery", href: "#gallery" },
  { label: "Tickets", href: "#tickets" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <div>
            <Brand />
            <p className="footer-note">
              Three days of ideas, discovery, and connection.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="footer-links">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>Monks Event</span>
          <span>December 15-17, 2027 · National IT Hall</span>
        </div>
      </div>
    </footer>
  );
}
