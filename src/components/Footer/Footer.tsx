import { Link } from "react-router";
import "./Footer.css";

const footerLinks = [
    { label: "Models", to: "/#models" },
    { label: "Philosophy", to: "/#philosophy" },
    { label: "Configure", to: "/configurator" }
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__main">
                    <Link
                        to="/#top"
                        className="footer__logo"
                        aria-label="Auren Motors — Home"
                    >
                        AUREN
                    </Link>

                    <nav aria-label="Footer navigation">
                        <ul className="footer__links">
                            {footerLinks.map(link => (
                                <li key={link.to}>
                                    <Link to={link.to}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <hr />

                <div className="footer__copyright">
                    <p>© {new Date().getFullYear()} AUREN Motors.</p>
                    <p>An independent automotive concept.</p>
                </div>
            </div>
        </footer>
    );
}