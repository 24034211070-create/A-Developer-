"use client";

import { useState } from "react";

const links = [
  { label: "Home", href: "#home", number: "01" },
  { label: "Work", href: "#work", number: "02" },
  { label: "About", href: "#about", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          A<span>.</span>DEVELOPER<span>.</span>
        </a>

        <div className="header-right">
          <span className="header-caption">INDEPENDENT DEVELOPER</span>

          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <div className="menu-icon">
              <i />
              <i />
            </div>
          </button>
        </div>
      </header>

      <div className={`menu-overlay ${menuOpen ? "open" : ""}`}>
        <div className="menu-content">
          <p className="menu-label">NAVIGATION / 2026</p>

          <nav>
            {links.map((link) => (
              <a
                key={link.number}
                href={link.href}
                onClick={closeMenu}
                className="menu-link"
              >
                <span className="menu-number">{link.number}</span>
                <span>{link.label}</span>
                <span className="menu-arrow">↗</span>
              </a>
            ))}
          </nav>

          <p className="menu-footer">A.DEVELOPER. — DIGITAL PORTFOLIO</p>
        </div>
      </div>
    </>
  );
}
