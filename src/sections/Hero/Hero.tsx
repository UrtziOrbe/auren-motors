import { ChevronRight, ChevronDown } from "lucide-react";
import heroImage from "../../assets/images/auren-gt-hero.webp";
import { Link } from "react-router";
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__background" aria-hidden="true">
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          className="hero__background-image"
        />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <span className="hero__eyebrow">
            The next expression of performance
          </span>

          <h1 id="hero-title" className="hero__title">
            Beyond the
            <br />
            ordinary.
          </h1>

          <p className="hero__description">
            An uncompromising expression of power,
            precision and design.
          </p>

          <a href="#models" className="hero__cta">
            Explore the collection
            <ChevronRight size={20} aria-hidden="true" />
          </a>
        </div>

        <div className="hero__bottom">
          <Link
            to="/#models"
            className="hero__scroll"
            aria-label="Scroll to discover"
          >
            <ChevronDown size={24} aria-hidden="true" />
            <span>Scroll to discover</span>
          </Link>

          <span className="hero__model">
            01 / AUREN GT
          </span>
        </div>
      </div>
    </section>
  );
}