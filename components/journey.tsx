const phases = [
  {
    title: "Foundations",
    body: "First programs in C, Python and Java. Learning logic, memory and how to reason about a problem before writing it.",
  },
  {
    title: "The web",
    body: "HTML, CSS and JavaScript — then SCSS and Tailwind. Interfaces in the browser, and the beginning of an interest in design.",
  },
  {
    title: "Full-stack",
    body: "React, Next.js, Node and Express. Authentication, APIs, PostgreSQL and type-safe database layers.",
  },
  {
    title: "Security & forensics",
    body: "The degree specialisation: network security, digital forensics and the study of how systems are attacked.",
  },
  {
    title: "Now",
    body: "Building security-minded products, preparing for SOC work, and spending far too long on motion and typography.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="section shell">
      <div className="section-head">
        <div className="flex items-start gap-4 md:gap-10">
          <span className="index-mark">04</span>
          <div>
            <h2 className="display h-section" data-reveal data-reveal-item>
              Education &amp; journey
            </h2>
            <p className="mt-5 max-w-md text-[0.85rem] leading-relaxed text-[#837d75]" data-reveal-item>
              A formal computer science education, plus the self-directed work
              that actually taught me how to build.
            </p>
          </div>
        </div>
        <span className="label hidden md:block pt-3">Path</span>
      </div>

      <div className="journey__grid">
        <div className="edu-card" data-reveal>
          <div className="flex items-center justify-between" data-reveal-item>
            <span className="label label-accent">Undergraduate degree</span>
            <span className="mono text-[#6b665f]">CINEC</span>
          </div>

          <h3 className="edu-card__degree" data-reveal-item>
            BSc (Hons)
            <br />
            Computer Science
          </h3>
          <p className="edu-card__meta" data-reveal-item>
            Network Security &amp; Forensics
            <br />
            CINEC Campus, Malabe, Sri Lanka
          </p>

          <ul className="edu-card__list" data-reveal-item>
            <li>Network security and defensive operations</li>
            <li>Digital forensics and incident analysis</li>
            <li>Computer science fundamentals</li>
            <li>Software engineering practice</li>
          </ul>

          <p className="mt-6 text-[0.78rem] leading-relaxed text-[#6e6962]" data-reveal-item>
            Alongside coursework I&apos;m working towards a SOC engineer role,
            building the practical side through projects rather than slides.
          </p>
        </div>

        <div data-reveal>
          <div className="flex items-center justify-between pb-4">
            <span className="label text-[#f3f0ea]">Development path</span>
            <span className="label">Ongoing</span>
          </div>

          <div className="timeline">
            {phases.map((phase, i) => (
              <div className="timeline__row" key={phase.title} data-reveal-item>
                <span className="timeline__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="timeline__body">
                  <h4>{phase.title}</h4>
                  <p>{phase.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
