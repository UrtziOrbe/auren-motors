import {
    ChevronRight,
    ChevronDown,
    Play,
    Pause
} from "lucide-react";

import { Link } from "react-router";
import { useState, useEffect } from "react";

import aurenGT from "../../assets/images/auren-gt-hero.webp";
import aurenRS from "../../assets/images/auren-rs-hero.webp";
import aurenEON from "../../assets/images/auren-eon-hero.webp";

import "./Hero.css";

const heroSlides = [
    {
        id: "auren-gt",
        name: "AUREN GT",
        image: aurenGT
    },
    {
        id: "auren-rs",
        name: "AUREN RS",
        image: aurenRS
    },
    {
        id: "auren-eon",
        name: "AUREN EON",
        image: aurenEON
    }
];

export default function Hero() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [requestedIndex, setRequestedIndex] = useState(0);
    const [loadedIndices, setLoadedIndices] = useState<number[]>([]);

    const [isPlaying, setIsPlaying] = useState(true);
    const [isPageVisible, setIsPageVisible] = useState(!document.hidden);

    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const [cycle, setCycle] = useState(0);
    const [error, setError] = useState("");

    const activeSlide = heroSlides[activeIndex];

    const isRotating =
      isPlaying &&
      isPageVisible &&
      !prefersReducedMotion &&
      requestedIndex === activeIndex &&
      loadedIndices.includes(activeIndex);

    /* User preferences and page visibility */

    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        function handleMotionChange() {
            setPrefersReducedMotion(mediaQuery.matches);

            if (mediaQuery.matches) {
                setIsPlaying(false);
            }
        }

        function handleVisibilityChange() {
            setIsPageVisible(!document.hidden);
        }

        mediaQuery.addEventListener("change", handleMotionChange);

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        return () => {
            mediaQuery.removeEventListener(
                "change",
                handleMotionChange
            );

            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, []);

    /* Slide selection */

    function selectSlide(index: number) {
        setError("");
        setRequestedIndex(index);

        if (index === activeIndex) {
            setCycle(prev => prev + 1);
            return;
        }

        if (loadedIndices.includes(index)) {
            setActiveIndex(index);
        }
    }

    /* Image loading */

    function handleImageLoad(index: number) {
        setLoadedIndices(prev =>
            prev.includes(index)
                ? prev
                : [...prev, index]
        );

        if (requestedIndex === index) {
            setActiveIndex(index);
        }
    }

    function handleImageError(index: number) {
        if (requestedIndex !== index) return;

        setRequestedIndex(activeIndex);
        setIsPlaying(false);
        setCycle(prev => prev + 1);

        setError("Unable to load the image. Please try again.");
    }

    /* Automatic navigation */

    function handleSlideEnd() {
        if (!isRotating) return;

        const nextIndex =
            (activeIndex + 1) % heroSlides.length;

        selectSlide(nextIndex);
    }

    return (
        <section
            className={`hero ${isRotating ? "hero--rotating" : ""}`}
            aria-labelledby="hero-title"
            onFocusCapture={event => {
                if (event.target.matches(":focus-visible")) {
                    setIsPlaying(false);
                }
            }}
        >
            {/* Background images */}

            <div className="hero__background" aria-hidden="true">
                {heroSlides.map((slide, index) => {
                    const shouldLoad =
                        index === 0 ||
                        index === requestedIndex ||
                        loadedIndices.includes(index);

                    return (
                        <img
                            key={slide.id}
                            src={shouldLoad ? slide.image : undefined}
                            alt=""
                            fetchPriority={index === 0 ? "high" : "low"}
                            className={`hero__background-image ${
                                index === activeIndex
                                    ? "hero__background-image--active"
                                    : ""
                            }`}
                            onLoad={() => handleImageLoad(index)}
                            onError={() => handleImageError(index)}
                        />
                    );
                })}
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

                    <Link to="/#models" className="hero__cta">
                        Explore the collection
                        <ChevronRight size={20} aria-hidden="true" />
                    </Link>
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

                    {/* Slider controls */}

                    <div className="hero__controls">
                        <div className="hero__slider">
                            <div className="hero__slider-info">
                                <span className="hero__counter">
                                    {(activeIndex + 1)
                                        .toString()
                                        .padStart(2, "0")}
                                    {" / "}
                                    {heroSlides.length
                                        .toString()
                                        .padStart(2, "0")}
                                </span>

                                <span className="hero__model">
                                    {activeSlide.name}
                                </span>
                            </div>

                            <div
                                className="hero__indicators"
                                role="group"
                                aria-label="Select vehicle"
                            >
                                {heroSlides.map((slide, index) => (
                                    <button
                                        key={slide.id}
                                        type="button"
                                        className={`hero__indicator ${
                                            index === activeIndex
                                                ? "hero__indicator--active"
                                                : ""
                                        }`}
                                        aria-pressed={index === activeIndex}
                                        aria-label={`Show ${slide.name}`}
                                        onClick={() => selectSlide(index)}
                                    >
                                        <span
                                            key={
                                                index === activeIndex
                                                    ? `${slide.id}-${cycle}`
                                                    : slide.id
                                            }
                                            className="hero__indicator-progress"
                                            aria-hidden="true"
                                            onAnimationEnd={handleSlideEnd}
                                        />
                                    </button>
                                ))}
                            </div>

                            {error && (
                                <p className="hero__error" role="status">
                                    {error}
                                </p>
                            )}
                        </div>

                        {!prefersReducedMotion && (
                            <button
                                type="button"
                                className="hero__playback"
                                aria-label={
                                    isPlaying
                                        ? "Pause slideshow"
                                        : "Play slideshow"
                                }
                                onClick={() =>
                                    setIsPlaying(prev => !prev)
                                }
                            >
                                {isPlaying ? (
                                    <Pause size={18} aria-hidden="true" />
                                ) : (
                                    <Play size={18} aria-hidden="true" />
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}