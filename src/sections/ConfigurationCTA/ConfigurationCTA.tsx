import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import useReveal from "../../hooks/useReveal";
import "./ConfigurationCTA.css";

export default function ConfigurationCTA() {
    const divRef = useReveal<HTMLDivElement>()

    return (
        <section className="configuration-cta">
            <div ref={divRef} className="configuration-cta__content reveal">
                <p className="configuration-cta__eyebrow">
                    THE ART OF PERSONALISATION
                </p>

                <h2 className="configuration-cta__title">
                    Make it yours.
                </h2>

                <p className="configuration-cta__description">
                    Choose your model. Define every detail.
                    Create an AUREN that is uniquely yours.
                </p>

                <Link
                    to="/configurator"
                    className="configuration-cta__button"
                >
                    Start configuring
                    <ChevronRight size={20} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}