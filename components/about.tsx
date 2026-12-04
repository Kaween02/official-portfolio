import { ArrowUpRight } from "lucide-react";

const facts = [
  { label: "Based in", value: "Sri Lanka" },
  { label: "Studying", value: "BSc (Hons) Computer Science" },
  { label: "Specialisation", value: "Network Security & Forensics" },
  { label: "Institution", value: "CINEC Campus" },
  { label: "Focus", value: "SOC / Cybersecurity Engineering" },
  { label: "Status", value: "Open to internships" },
];

export default function About() {
  return (
    <section id="about" className="section shell">
      <div className="section-head">
        <div className="flex items-start gap-4 md:gap-10">
          <span className="index-mark">01</span>
          <h2 className="display h-section" data-reveal data-reveal-item>
            About
          </h2>
        </div>
        <span className="label hidden md:block pt-3">Who I am</span>
      </div>

      <div className="about__grid" data-reveal>
        <div>
          <p className="about__lead" data-reveal-item>
            I study how systems are put together — and what happens when they
            fail. Then I build things with that perspective.
          </p>

          <div className="about__copy body-copy" data-reveal-item>
            <p>
              I&apos;m Kaween, a Computer Science undergraduate at CINEC Campus in
              Sri Lanka, specialising in Network Security and Forensics. Most of
              my time goes into understanding the layers underneath the software
              I use: the network, the operating system, the database, the thing
              that quietly breaks at 2am.
            </p>
            <p>
              That curiosity runs in two directions. One is security — network
              defence, digital forensics, the analyst work that happens in a
              security operations centre. The other is building: full-stack web
              applications, interfaces, motion and the small details that make
              software feel considered.
            </p>
            <p>
              I&apos;m working towards a career as a SOC engineer while continuing
              to ship code. I learn best by making something real, watching it
              fail, and fixing it properly.
            </p>
          </div>

          <div className="about__sig" data-reveal-item>
            <strong>Kaween Dissanayake</strong>
            <br />
            Computer Science Undergraduate · CINEC Campus
            <br />
            <a href="#contact" className="arrow-link mt-4 text-[#f3f0ea]">
              Work with me <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div data-reveal-item>
          <dl className="about__facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-[0.8rem] leading-relaxed text-[#6e6962]">
            Currently looking for internship and junior opportunities in security
            operations, network security and software engineering.
          </p>
        </div>
      </div>
    </section>
  );
}
