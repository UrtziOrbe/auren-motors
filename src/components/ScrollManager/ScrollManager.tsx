import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollManager() {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "instant"
            });

            return;
        }

        const element = document.getElementById(hash.slice(1));

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        element?.focus({ preventScroll: true });

        element?.scrollIntoView({
            behavior: prefersReducedMotion ? "instant" : "smooth",
            block: "start"
        });

    }, [pathname, hash, key]);

    return null;
}