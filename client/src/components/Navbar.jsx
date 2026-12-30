
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Nagarjuna Jogi - Home"
        >
          NJ<span>.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          className={`navbar-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="navbar-link"
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}

          <a
            href="mailto:nagarjunajogi08@gmail.com"
            className="navbar-mobile-contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </nav>

        {/* RIGHT ACTION */}
        <a
          href="mailto:nagarjunajogi08@gmail.com"
          className="navbar-contact"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
