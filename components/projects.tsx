"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";

type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  status: string;
  live?: boolean;
  image: string;
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    id: "ultron",
    index: "01",
    title: "ULTRON",
    subtitle: "AI Recognition Workspace",
    description:
      "A Python-based workspace driven by continuous voice recognition and a custom wake word, with hand-gesture control and OpenGL-rendered 3D objects you can create and manipulate on a Windows desktop. Still in development.",
    tech: ["Python", "OpenGL", "Computer Vision", "Voice Recognition"],
    status: "In development",
    image: "/projects/ultron.jpg",
    github: "https://github.com/Kaween02/ai-gesture-recognition-",
  },
  {
    id: "url-threat",
    index: "02",
    title: "AI URL Threat Analyzer",
    subtitle: "Security tooling",
    description:
      "A team-built tool that inspects URLs and flags likely threats. A Next.js and TypeScript interface talks to a Python and FastAPI analysis service. Represents an early stage of ongoing work.",
    tech: ["Next.js", "TypeScript", "FastAPI", "Python"],
    status: "In progress",
    image: "/projects/url-threat.jpg",
    github: "https://github.com/Kaween02/url_threat_analyzer",
  },
  {
    id: "dashboard",
    index: "03",
    title: "Business Management Dashboard",
    subtitle: "Full-stack application",
    description:
      "A full-stack business dashboard covering authentication, records and operational data, built on a type-safe PostgreSQL layer with a Next.js front end.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM"],
    status: "Live",
    live: true,
    image: "/projects/dashboard.jpg",
    github: "https://github.com/Kaween02/sashen-buisness-dashboard",
    demo: "https://sashen-buisness-dashboard.vercel.app",
  },
  {
    id: "chat",
    index: "04",
    title: "Real-Time Chat Application",
    subtitle: "Realtime systems",
    description:
      "A messaging application exploring live presence, realtime synchronisation and database-level access rules, with Supabase handling the realtime layer on top of PostgreSQL.",
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "RLS"],
    status: "Source",
    image: "/projects/chat.jpg",
    github: "https://github.com/Kaween02/real-time-chat-application",
  },
];

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = preview.current;
    if (!el) return;
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
  };

  return (
    <section id="work" className="section shell">
      <div className="section-head">
        <div className="flex items-start gap-4 md:gap-10">
          <span className="index-mark">03</span>
          <div>
            <h2 className="display h-section" data-reveal data-reveal-item>
              Selected work
            </h2>
            <p className="mt-5 max-w-md text-[0.85rem] leading-relaxed text-[#837d75]" data-reveal-item>
              Software, security experiments and interfaces built through
              hands-on development. Every entry links to the real repository.
            </p>
          </div>
        </div>
        <span className="label hidden md:block pt-3">Projects</span>
      </div>

      <div
        className="projects__list"
        data-reveal
        onMouseMove={move}
        onMouseLeave={() => setActive(null)}
      >
        {projects.map((project) => (
          <article
            key={project.id}
            className="project"
            data-reveal-item
            onMouseEnter={() => setActive(project)}
          >
            <span className="project__idx mono">{project.index}</span>

            <div>
              <div className="project__title">
                <h3>{project.title}</h3>
                <span className={`project__status ${project.live ? "is-live" : ""}`}>
                  {project.status}
                </span>
              </div>
              <p className="label mt-2 text-[0.6rem]">{project.subtitle}</p>
              <p className="project__desc">{project.description}</p>

              <div className="project__thumb">
                <Image
                  src={project.image}
                  alt={`${project.title} — project artwork`}
                  fill
                  sizes="(max-width: 900px) 90vw, 0px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="project__aside">
              <ul className="project__tech">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="project__links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github size={12} /> Source
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    Live <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        ref={preview}
        className={`project-preview ${active ? "is-visible" : ""}`}
        aria-hidden="true"
      >
        {active && (
          <Image
            src={active.image}
            alt=""
            fill
            sizes="320px"
            className="object-cover"
          />
        )}
      </div>
    </section>
  );
}
