// src/App.jsx
import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";
gsap.registerPlugin(ScrollTrigger);

// import Navbar from "./Components/Navbar";
// import Hero from "./components/Hero";
// import Services from "./components/Services";
// import About from "./components/About";
// import Skills from "./components/Skills";
// import Projects from "./components/Projects";
// import Testimonials from "./components/Testimonials";
// import Contact from "./components/Contact";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // GSAP Animations
  useEffect(() => {
    gsap.utils.toArray(".fade-up").forEach((el) => {
      gsap.fromTo(el, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%" }
      });
    });

    gsap.utils.toArray(".card").forEach((card, i) => {
      gsap.from(card, {
        y: 100, opacity: 0, duration: 0.7, delay: i * 0.1,
        scrollTrigger: { trigger: card, start: "top 85%" }
      });
    });

    gsap.utils.toArray(".skill-bar").forEach((bar) => {
      const percent = bar.getAttribute("data-percent");
      gsap.to(bar, {
        width: percent,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: bar, start: "top 80%" }
      });
    });
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <Hero scrollYProgress={scrollYProgress} />
      <Services />
      <About />
      <Skills />
      <Projects />
      {/* <Testimonials /> */}
      <Contact />
    </div>
  );
}