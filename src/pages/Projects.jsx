import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { useLocation } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import StretchText from "../components/StretchText.jsx";
import Transition from "../components/Transition.jsx";
import { projects } from "../projects.js";

const Projects = ({ isFirstVisit }) => {
  const stack = useRef(null);

  // The Home page sends along the name of the project that was clicked
  const { state } = useLocation();

  // Wait for the curtain to lift, unless this is the first page
  const start = isFirstVisit ? 0.2 : 1.1;

  // Turn scrolling into a card number: 0 is the first card, 1 the second...
  const { scrollYProgress } = useScroll({
    target: stack,
    offset: ["start start", "end end"],
  });
  const stackProgress = useTransform(
    scrollYProgress,
    [0, 1],
    [0, projects.length - 1],
  );

  return (
    <>
      <main>
        <section className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 px-[clamp(20px,4.4vw,72px)] pt-[clamp(120px,15vw,210px)] pb-[clamp(40px,5vw,80px)]">
          <StretchText
            text="Projects"
            delay={start}
            className="-ml-[0.04em] text-[clamp(66px,14.6vw,270px)] leading-[0.9] tracking-[-0.05em]"
          />
          <p className="text-xl">Things I’ve built, broken and fixed.</p>
        </section>

        <div ref={stack} className="relative">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
              stackProgress={stackProgress}
              shouldOpen={project.name === state?.project}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Transition(Projects);
