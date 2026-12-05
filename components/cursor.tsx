"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Minimal custom cursor — desktop pointers only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dotEl = dot.current;
    const ringEl = ring.current;
    if (!dotEl || !ringEl) return;

    // Hide the OS pointer only while this custom cursor is actually running,
    // so touch devices and reduced-motion users keep a usable native cursor.
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    gsap.set([dotEl, ringEl], { autoAlpha: 1 });
    const dotX = gsap.quickTo(dotEl, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dotEl, "y", { duration: 0.12, ease: "power2.out" });
    const ringX = gsap.quickTo(ringEl, "x", { duration: 0.42, ease: "power3.out" });
    const ringY = gsap.quickTo(ringEl, "y", { duration: 0.42, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      const interactive = (e.target as HTMLElement).closest("a, button, .project, .explore__cell");
      ringEl.classList.toggle("is-active", Boolean(interactive));
    };

    const hide = () => gsap.to([dotEl, ringEl], { autoAlpha: 0, duration: 0.3 });

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", hide);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true" />
    </>
  );
}
