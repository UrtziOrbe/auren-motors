import { ChevronRight, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import "./Navbar.css";

const navLinks = [
    { label: "Models", to: "/#models" },
    { label: "Philosophy", to: "/#philosophy" }
];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="navbar" id="top" tabIndex={-1}>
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
                        {isMenuOpen ? (
                            <X size={20} strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M3 8 H21 M12 16 H21" />
                            </svg>
                        )}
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
                            <li key={link.to}>
                                <Link to={link.to} onClick={closeMenu}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <NavLink
                        to="/configurator"
                        className={({ isActive }) =>
                            `navbar__cta ${isActive ? "navbar__cta--active" : ""}`
                        }
                        onClick={closeMenu}
                    >
                        Configure
                        <ChevronRight size={20} aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}