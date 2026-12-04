const categories = [
  {
    title: "Languages",
    note: "The foundation — systems, scripting and the web.",
    items: ["C", "Python", "JavaScript", "TypeScript", "Java", "PHP"],
  },
  {
    title: "Frontend",
    note: "Layout, styling and component architecture.",
    items: ["HTML5", "CSS3", "SCSS", "Tailwind CSS", "React", "Next.js"],
  },
  {
    title: "Backend",
    note: "APIs, server logic and typed data layers.",
    items: ["Node.js", "Express.js", "Prisma", "Drizzle ORM"],
  },
  {
    title: "Databases",
    note: "Relational modelling and document storage.",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Motion",
    note: "Timelines, easing and interface choreography.",
    items: ["GSAP", "Anime.js", "Typed.js", "Motion"],
  },
  {
    title: "Tools",
    note: "The everyday environment.",
    items: ["Git", "GitHub", "Docker", "Linux", "VS Code"],
  },
  {
    title: "Security",
    note: "Studying defence, investigation and analysis.",
    items: [
      "Network Security",
      "Digital Forensics",
      "Security Analysis",
      "Threat Detection",
      "Linux Systems",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section shell">
      <div className="section-head">
        <div className="flex items-start gap-4 md:gap-10">
          <span className="index-mark">02</span>
          <div>
            <h2 className="display h-section" data-reveal data-reveal-item>
              Technical skills
            </h2>
            <p className="mt-5 max-w-md text-[0.85rem] leading-relaxed text-[#837d75]" data-reveal-item>
              No invented percentages or proficiency bars — just the tools I
              actually use and the areas I&apos;m actively studying.
            </p>
          </div>
        </div>
        <span className="label hidden md:block pt-3">Arsenal</span>
      </div>

      <div className="skills__list" data-reveal>
        {categories.map((category, i) => (
          <div className="skill-row" key={category.title} data-reveal-item>
            <span className="skill-row__idx mono">
              {String(i + 1).padStart(2, "0")}
            </span>

            <div>
              <h3 className="skill-row__title">
                <i aria-hidden="true" />
                {category.title}
              </h3>
              <p className="skill-row__note">{category.note}</p>
            </div>

            <ul className="chips">
              {category.items.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
