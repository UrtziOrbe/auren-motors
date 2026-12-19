import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import "./NotFoundPage.css";

export default function NotFoundPage() {
    return (
        <section className="not-found">
            <span className="not-found__number">404</span>

            <h1 className="not-found__title">
                Beyond the road.
            </h1>

            <p className="not-found__description">
                The page you are looking for could not be found.
            </p>

            <Link to="/" className="not-found__button">
                Back to home
                <ChevronRight size={20} aria-hidden="true" />
            </Link>
        </section>
    );
}