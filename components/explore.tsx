const interests = [
  {
    title: "Network Security",
    body: "Protocols, traffic and the ways networks are defended.",
  },
  {
    title: "Digital Forensics",
    body: "Evidence, artefacts and what remains after an incident.",
  },
  {
    title: "SOC Operations",
    body: "Detection, triage and the analyst workflow I'm working towards.",
  },
  {
    title: "Software Engineering",
    body: "Full-stack applications with typed, maintainable foundations.",
  },
  {
    title: "Artificial Intelligence",
    body: "Recognition, automation and practical model integration.",
  },
  {
    title: "Web Development",
    body: "Next.js, React and the craft of building for the browser.",
  },
  {
    title: "Creative Development",
    body: "GSAP, motion and interfaces with an actual point of view.",
  },
  {
    title: "UI / UX Design",
    body: "Hierarchy, rhythm and the details people feel before they notice.",
  },
  {
    title: "Linux",
    body: "Systems, shells and understanding what sits underneath.",
  },
];

export default function Explore() {
  return (
    <section id="explore" className="section shell">
      <div className="section-head">
        <div className="flex items-start gap-4 md:gap-10">
          <span className="index-mark">05</span>
          <div>
            <h2 className="display h-section" data-reveal data-reveal-item>
              What I explore
            </h2>
            <p className="mt-5 max-w-md text-[0.85rem] leading-relaxed text-[#837d75]" data-reveal-item>
              Security is the direction. Everything else is what keeps the work
              interesting.
            </p>
          </div>
        </div>
        <span className="label hidden md:block pt-3">Interests</span>
      </div>

      <div className="explore__grid" data-reveal>
        {interests.map((interest, i) => (
          <div className="explore__cell" key={interest.title} data-reveal-item>
            <span className="explore__num">
              {String(i + 1).padStart(2, "0")} / 09
            </span>
            <div>
              <h3>{interest.title}</h3>
              <p>{interest.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
