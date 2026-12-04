import { ArrowUp } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Explore", href: "#explore" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="footer shell">
      <div className="footer__top">
        <div>
          <p className="label label-accent">Kaween Dissanayake</p>
          <p className="mt-3 text-[0.85rem] leading-relaxed text-[#7d7871] max-w-xs">
            Computer Science undergraduate — Network Security &amp; Forensics.
            Sri Lanka.
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#top" className="arrow-link text-[#b4afa7] self-start">
          Back to top <ArrowUp size={13} />
        </a>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        Kaween
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Kaween Dissanayake</span>
        <span>Designed &amp; built in Sri Lanka</span>
        <a href="mailto:cskgdiss@gmail.com">cskgdiss@gmail.com</a>
      </div>
    </footer>
  );
}
