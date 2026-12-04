"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Reveals are class-driven (IntersectionObserver) so content is never left
 * invisible if animation frames are throttled. GSAP ScrollTrigger handles the
 * scroll-linked parallax, and every effect is skipped for reduced motion.
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const html = document.documentElement;
    html.classList.add("js-motion");

    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal-item]")
    );

    const reveal = (el: Element) => {
      const index = items.indexOf(el as HTMLElement);
      (el as HTMLElement).style.transitionDelay = `${(index % 5) * 70}ms`;
      el.classList.add("is-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    items.forEach((el) => observer.observe(el));

    // Safety net: whatever is already on screen appears even if the observer
    // was never notified (e.g. a background tab that has not been painted).
    const fallback = window.setTimeout(() => {
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) reveal(el);
      });
    }, 2200);

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      window.clearTimeout(refresh);
      ctx.revert();
      html.classList.remove("js-motion");
    };
  }, []);

  return null;
}
