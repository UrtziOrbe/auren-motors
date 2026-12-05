import { useState } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Models', href: '#models' },
  { label: 'Philosophy', href: '#philosophy' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar" id="top">
      <div className="navbar__container">
        <a
          href="#top"
          className="navbar__logo"
          aria-label="Auren Motors — Home"
          onClick={closeMenu}
        >
          AUREN
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}

          <span aria-hidden="true">
            {isMenuOpen ? '✕' : '☰'}
          </span>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`navbar__navigation ${
            isMenuOpen ? 'navbar__navigation--open' : ''
          }`}
        >
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#configure"
            className="navbar__cta"
            onClick={closeMenu}
          >
            Configure
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}