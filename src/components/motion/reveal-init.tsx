"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function RevealInit() {
    const pathname = usePathname();

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const root = document.documentElement;

        if (reduced) {
            root.removeAttribute("data-reveal");
            document.querySelectorAll(".reveal").forEach((node) => node.classList.add("is-visible"));
            return;
        }

        root.setAttribute("data-reveal", "on");

        let observer: IntersectionObserver | null = null;
        let raf = 0;
        let timeout = 0;

        const revealVisible = (node: Element) => {
            node.classList.add("is-visible");
        };

        const scan = () => {
            const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));
            if (!nodes.length) {
                return;
            }

            observer?.disconnect();
            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            revealVisible(entry.target);
                            observer?.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
            );

            nodes.forEach((node) => {
                const rect = node.getBoundingClientRect();
                const inView = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
                if (inView) {
                    revealVisible(node);
                } else {
                    observer?.observe(node);
                }
            });
        };

        raf = window.requestAnimationFrame(() => {
            scan();
            timeout = window.setTimeout(scan, 150);
        });

        return () => {
            window.cancelAnimationFrame(raf);
            window.clearTimeout(timeout);
            observer?.disconnect();
            // Leave content visible while the next route mounts.
            root.removeAttribute("data-reveal");
        };
    }, [pathname]);

    return null;
}

export default RevealInit;
