import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export default function ScrollManager() {
    const { pathname, hash, search, key } = useLocation();

    const previousLocation = useRef({
        pathname,
        hash,
        search
    });

    useEffect(() => {
        const previous = previousLocation.current;

        previousLocation.current = {
            pathname,
            hash,
            search
        };

        const onlySearchChanged =
            previous.pathname === pathname &&
            previous.hash === hash &&
            previous.search !== search;

        if (onlySearchChanged) return;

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

    }, [pathname, hash, search, key]);

    return null;
}