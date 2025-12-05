// src/components/Skills.jsx
import { useEffect } from "react";
import gsap from "gsap";
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiFirebase,
  SiPython,
  SiFigma,
  SiNextdotjs,
} from "react-icons/si"; // Best for tech logos

export default function Skills() {

  const skills = [
    { name: "React", percent: 90, icon: SiReact },
    // { name: "Next.js", percent: 88, icon: SiNextdotjs },
    { name: "Node.js / Express", percent: 88, icon: SiNodedotjs },
    { name: "Tailwind CSS", percent: 95, icon: SiTailwindcss },
    { name: "MongoDB", percent: 85, icon: SiMongodb },
    { name: "Firebase", percent: 85, icon: SiFirebase },
    { name: "Python", percent: 78, icon: SiPython },
    // { name: "Figma", percent: 70, icon: SiFigma },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target.querySelector(".skill-fill");
            const text = entry.target.querySelector(".skill-percent");
            const targetPercent = bar.getAttribute("data-percent");

            gsap.to(bar, {
              width: targetPercent + "%",
              duration: 2.2,
              ease: "power4.out",
            });

            gsap.to(text, {
              innerText: targetPercent,
              duration: 2.2,
              ease: "power4.out",
              snap: { innerText: 1 },
              onUpdate: function () {
                text.innerText = Math.round(text.innerText) + "%";
              },
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    document.querySelectorAll(".skill-item").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-32 px-6 bg-gray-50 dark:bg-gray-900/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20 fade-up">
          My Skills
        </h2>

        <div className="space-y-10">
          {skills.map((skill, i) => {
            const Icon = skill.icon;

            return (
              <div key={i} className="skill-item group">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-4">
                    <Icon className="w-8 h-8 text-primary" />
                    <span className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                      {skill.name}
                    </span>
                  </div>
                  <span className="skill-percent text-xl font-bold text-primary">0%</span>
                </div>

                <div className="relative h-12 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden shadow-lg">
                  <div
                    className="skill-fill absolute inset-0 bg-gradient-to-r from-primary to-orange-500 rounded-full flex items-center justify-end pr-6"
                    data-percent={skill.percent}
                    style={{ width: "0%" }}
                  >
                    <span className="text-white font-bold text-lg drop-shadow-md">
                      {skill.percent}%
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-white/20 blur-xl scale-150"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}