"use client";

import { useState } from "react";
import Preloader from "../components/preloader";
import Nav from "../components/nav";
import Cursor from "../components/cursor";
import Motion from "../components/motion";
import Hero from "../components/hero";
import Marquee from "../components/marquee";
import About from "../components/about";
import Skills from "../components/skills";
import Projects from "../components/projects";
import Journey from "../components/journey";
import Explore from "../components/explore";
import Contact from "../components/contact";
import Footer from "../components/footer";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Motion />
      <Nav />

      <main>
        <Hero start={ready} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Explore />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
