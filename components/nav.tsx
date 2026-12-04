"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const links = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Skills", href: "#skills" },
  { index: "03", label: "Work", href: "#work" },
  { index: "04", label: "Journey", href: "#journey" },
  { index: "05", label: "Explore", href: "#explore" },
  { index: "06", label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress.current) {
          progress.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
        }
        lastY.current = y;
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    };
  }, [open]);

  return (
    <>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />

      <header className={`nav ${solid ? "is-solid" : ""}`}>
        <a href="#top" className="nav__logo" aria-label="Kaween Dissanayake — back to top">
          Kaween<em>.</em>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              <span>{l.index}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <a
            href="#contact"
            className="nav__talk arrow-link text-[#b4afa7]"
          >
            Let&apos;s talk <ArrowUpRight size={13} />
          </a>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="flex flex-col">
              <i />
              <i />
            </span>
            Menu
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`menu-overlay ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="flex items-center justify-between">
          <span className="label label-accent">Navigation</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="label text-[#f3f0ea] hover:text-[#ff3e00] transition-colors"
            aria-label="Close menu"
          >
            Close
          </button>
        </div>

        <nav className="menu-overlay__links mt-8 flex-1" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              <span>{l.index}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 pt-8">
          <div className="flex flex-wrap gap-5">
            <a href="https://github.com/Kaween02" target="_blank" rel="noopener noreferrer" className="label">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/kaween-dissanayake-1617533a8/"
              target="_blank"
              rel="noopener noreferrer"
              className="label"
            >
              LinkedIn
            </a>
            <a href="mailto:cskgdiss@gmail.com" className="label">
              Email
            </a>
          </div>
          <span className="mono text-[#514d47]">Sri Lanka · GMT +5:30</span>
        </div>
      </div>
    </>
  );
}
