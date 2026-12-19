import { useRef, useEffect } from "react";

export default function useReveal<T extends HTMLElement>() {
    const elRef = useRef<T>(null);


    useEffect(()=> {
        if (!elRef.current) return;
        const el = elRef.current;

        const option = {
            threshold: 0.15,
        };

        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

        if (mediaQuery.matches) return;
        if (!("IntersectionObserver" in window)) return;

        el.classList.add("reveal-ready")

        const observer = new IntersectionObserver((entries, observer) => { 

            entries.forEach((entry)=> {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
                    entry.target.classList.add("is-visible")
                    observer.unobserve(entry.target);
                }
            })
        }, option);

        observer.observe(el)

        return () => {
            observer.disconnect();
            el.classList.remove("reveal-ready")
        }

    },[])

    return elRef;
}