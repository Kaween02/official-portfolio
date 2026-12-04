"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.classList.remove("is-locked");
      done.current();
    };

    if (reduced) {
      finish();
      return;
    }

    document.body.classList.add("is-locked");
    const state = { value: 0 };

    const tl = gsap.timeline({ onComplete: finish });

    tl.to(state, {
      value: 100,
      duration: 1.35,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(state.value);
        if (counter.current) counter.current.textContent = String(v).padStart(3, "0");
        if (bar.current) bar.current.style.width = `${v}%`;
      },
    })
      .to(".preloader__content", { yPercent: -24, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, "-=0.1")
      .to(root.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.25");

    // If animation frames are throttled (e.g. a background tab), never leave
    // the page covered by the loader.
    const failsafe = window.setTimeout(() => {
      if (root.current) gsap.set(root.current, { yPercent: -100, autoAlpha: 0 });
      finish();
    }, 3200);

    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
      document.body.classList.remove("is-locked");
    };
  }, []);

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader__content flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="label">Kaween Dissanayake</span>
          <span className="label label-accent">Portfolio / 2026</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <span
            ref={counter}
            className="display text-[clamp(3.5rem,14vw,12rem)] leading-none text-[#f3f0ea]"
          >
            000
          </span>
          <span className="mono pb-3 text-[#6b665f]">Loading assets</span>
        </div>
      </div>

      <div className="preloader__bar" role="presentation">
        <span ref={bar} />
      </div>
    </div>
  );
}
