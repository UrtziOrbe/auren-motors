import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import "./Navbar.css";

const navLinks = [
    { label: "Models", href: "#models" },
    { label: "Philosophy", href: "#philosophy" },
];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="navbar" id="top">
            <div className="navbar__container">
                <Link
                    to="/"
                    className="navbar__logo"
                    aria-label="Auren Motors — Home"
                    onClick={closeMenu}
                >
                    AUREN
                </Link>

                <button
                    type="button"
                    className="navbar__toggle"
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen(prev => !prev)}
                >
                    {isMenuOpen ? "Close" : "Menu"}

                    <span aria-hidden="true">
                        {isMenuOpen ? "✕" : "☰"}
                    </span>
                </button>

                <nav
                    id="primary-navigation"
                    aria-label="Main navigation"
                    className={`navbar__navigation ${
                        isMenuOpen ? "navbar__navigation--open" : ""
                    }`}
                >
                    <ul className="navbar__links">
                        {navLinks.map(link => (
                            <li key={link.href}>
                                <Link to={`/${link.href}`} onClick={closeMenu}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/configurator"
                        className="navbar__cta"
                        onClick={closeMenu}
                    >
                        Configure
                        <ChevronRight size={20} aria-hidden="true" />
                    </Link>
                </nav>
            </div>
        </header>
    );
}