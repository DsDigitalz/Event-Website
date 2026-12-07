import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Brand from "./Brand";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Speakers", href: "#speakers" },
  { label: "Schedule", href: "#schedule" },
  { label: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Brand onClick={closeMenu} />

        <nav id="mobile-navigation" aria-label="Main navigation">
          <ul className={`nav-links${menuOpen ? " nav-links--open" : ""}`}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>{link.label}</a>
              </li>
            ))}
            <li className="mobile-ticket-link">
              <a href="#tickets" onClick={closeMenu}>Ticket information</a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <a className="button button--primary" href="#tickets">Ticket information</a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
