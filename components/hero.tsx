"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

const NAME = "KAWEEN".split("");

/**
 * The entrance is CSS-driven (the `is-in` class lands once the preloader
 * finishes) so the composition is never left hidden if frames are throttled.
 * GSAP only layers pointer parallax on top, on wide, fine-pointer viewports.
 */
export default function Hero({ start }: { start: boolean }) {
  const portraitRef = useRef<HTMLElement>(null);
  const surnameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const portrait = portraitRef.current;
        const surname = surnameRef.current;
        if (!portrait || !surname) return;

        const px = gsap.quickTo(portrait, "x", { duration: 1, ease: "power3.out" });
        const py = gsap.quickTo(portrait, "y", { duration: 1, ease: "power3.out" });
        const sx = gsap.quickTo(surname, "x", { duration: 1.3, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          px(nx * 26);
          py(ny * 18);
          sx(nx * -16);
        };

        window.addEventListener("pointermove", onMove, { passive: true });

        return () => {
          window.removeEventListener("pointermove", onMove);
          gsap.set([portrait, surname], { clearProps: "transform" });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="top" className={`hero shell ${start ? "is-in" : ""}`}>
      <div className="hero__rules" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="hero__meta">
        <span className="label label-accent">Portfolio — 2026</span>
        <span className="label hero__meta-mid">Colombo, Sri Lanka</span>
        <span className="label hero__status">
          <i aria-hidden="true" />
          Open to opportunities
        </span>
      </div>

      <div className="hero__stage">
        <div className="hero__intro">
          <p className="hero__kicker">
            <b>01</b>
            <span className="hero__kicker-line" aria-hidden="true" />
            Computer Science · Network Security &amp; Forensics
          </p>

          <h1 className="sr-only">Kaween Dissanayake</h1>

          <span className="hero__word" aria-hidden="true">
            {NAME.map((char, index) => (
              <span
                key={`${char}-${index}`}
                className="hero__char"
                style={{ "--i": index } as React.CSSProperties}
              >
                {char}
              </span>
            ))}
          </span>

          <p className="hero__tagline">
            Computer Science undergraduate in Network Security &amp; Forensics —
            exploring cybersecurity, software engineering and creative
            technology.
          </p>
        </div>

        <figure className="hero__portrait" ref={portraitRef}>
          <span className="hero__portrait-ghost" aria-hidden="true" />

          <div className="hero__portrait-frame">
            <Image
              src="/kaween-photo.jpg"
              alt="Portrait of Kaween Dissanayake"
              fill
              sizes="(max-width: 900px) 92vw, 30vw"
              priority
              className="hero__portrait-img"
            />
            <span className="hero__portrait-scan" aria-hidden="true" />
          </div>

          <figcaption className="hero__caption">
            <span>Fig. 01</span>
            <span>Kaween — 2026</span>
          </figcaption>

          <div className="hero__seal" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <path
                  id="hero-seal-path"
                  d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                />
              </defs>
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(243,240,234,0.13)"
                strokeWidth="1"
              />
              <text>
                <textPath
                  href="#hero-seal-path"
                  startOffset="0"
                  textLength="232"
                  lengthAdjust="spacing"
                >
                  OPEN TO OPPORTUNITIES · SECURITY · SOFTWARE ·
                </textPath>
              </text>
              <circle className="hero__seal-dot" cx="50" cy="50" r="3" />
            </svg>
          </div>
        </figure>

        <div className="hero__surname" aria-hidden="true" ref={surnameRef}>
          {"DISSANAYAKE".split("").map((char, index) => (
            <span key={`${char}-${index}`}>{char}</span>
          ))}
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__actions">
          <a href="#work" className="arrow-link text-[#f3f0ea]">
            Selected work <ArrowUpRight size={14} />
          </a>
          <a href="#contact" className="arrow-link text-[#8a857d]">
            Get in touch <ArrowUpRight size={14} />
          </a>
        </div>

        <span className="hero__scroll" aria-hidden="true">
          <span className="hero__scroll-line" />
          Scroll
        </span>

        <div className="hero__socials">
          <a
            href="https://github.com/Kaween02"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/kaween-dissanayake-1617533a8/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="mailto:cskgdiss@gmail.com">Email ↗</a>
        </div>
      </div>
    </section>
  );
}
