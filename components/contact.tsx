"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

const EMAIL = "cskgdiss@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio enquiry${form.name ? ` — ${form.name}` : ""}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="contact shell">
      <div className="contact__head">
        <span className="index-mark">06</span>
        <span className="label">Contact</span>
      </div>

      <h2 className="display contact__title" data-reveal data-reveal-item>
        Let&apos;s build
        <br />
        <span className="text-accent">something.</span>
      </h2>

      <div className="contact__grid">
        <div>
          <p className="body-copy max-w-md">
            I&apos;m open to internships, junior security roles, freelance web work
            and conversations about forensics or interface design. The fastest
            way to reach me is email.
          </p>

          <a href={`mailto:${EMAIL}`} className="contact__mail mt-8">
            {EMAIL}
          </a>

          <div className="contact__socials">
            <a
              href="https://github.com/Kaween02"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span>github.com/Kaween02 ↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kaween-dissanayake-1617533a8/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span>Kaween Dissanayake ↗</span>
            </a>
            <a href="https://kaween.netlify.app/" target="_blank" rel="noopener noreferrer">
              Portfolio v1 <span>kaween.netlify.app ↗</span>
            </a>
          </div>
        </div>

        <div>
          <form onSubmit={submit} aria-label="Contact form">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="What are you working on?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="submit-btn">
              <span>Send message</span>
              <Send size={15} />
            </button>

            <p className="form-note">
              {sent
                ? "Your email client should have opened with the message ready to send."
                : "This opens your email client with the message prepared — no third-party form service involved."}
            </p>
          </form>

          <div className="mt-8 flex flex-wrap gap-6">
            <a href="https://github.com/Kaween02" target="_blank" rel="noopener noreferrer" className="arrow-link text-[#b4afa7]">
              Browse the code <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
