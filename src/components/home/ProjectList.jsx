import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import MovingPicture from "../ui/MovingPicture.jsx";
import { comingSoon } from "../../content/comingSoon.js";
import { projects } from "../../content/projects.js";

const previewWidth = 340;
const previewHeight = 230;

// A big list of project names. A moving preview follows the mouse.
const ProjectList = () => {
  const [activeProject, setActiveProject] = useState(null);

  // The spring makes the preview trail slightly behind the mouse
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const previewX = useSpring(pointerX, { stiffness: 170, damping: 24 });
  const previewY = useSpring(pointerY, { stiffness: 170, damping: 24 });

  const handlePointerMove = (event, project) => {
    // Fingers can't hover, so the preview is only for a mouse
    if (event.pointerType !== "mouse") {
      return;
    }

    // Stay in the right half of the screen, so names are never covered
    const half = window.innerWidth / 2;
    const progress = event.clientX / window.innerWidth;
    const x = half + progress * (half - previewWidth - 32);
    const y = event.clientY - previewHeight / 2;

    pointerX.set(x);
    pointerY.set(y);

    // Appear at the mouse instead of flying in from a corner
    if (activeProject === null) {
      previewX.jump(x);
      previewY.jump(y);
    }

    setActiveProject(project);
  };

  return (
    <>
      <ul
        className="group/list mt-9 border-b-2 border-ink"
        onPointerLeave={() => setActiveProject(null)}
      >
        {projects.map((project) => (
          <li key={project.name} className="border-t-2 border-ink">
            <Link
              to="/projects"
              state={{ project: project.name }}
              onPointerMove={(event) => handlePointerMove(event, project)}
              className="group flex items-center justify-between gap-6 py-[clamp(18px,2.2vw,32px)]"
            >
              <span className="shrink-0 text-[clamp(28px,5.6vw,92px)] leading-none font-bold tracking-[-0.035em] whitespace-nowrap transition-all duration-600 ease-smooth [font-stretch:88%] group-hover/list:opacity-55 group-hover:translate-x-4.5 group-hover:font-extrabold group-hover:opacity-100! group-hover:[font-stretch:112%]">
                {project.name}
              </span>
            </Link>
          </li>
        ))}

        {/* Plain text, because there is nothing to open yet */}
        <li className="border-t-2 border-ink py-[clamp(18px,2.2vw,32px)] text-[clamp(28px,5.6vw,92px)] leading-none font-bold tracking-[-0.035em] text-ink/75 [font-stretch:88%]">
          {comingSoon.name}
        </li>
      </ul>

      {activeProject && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30 overflow-hidden rounded-r-[115px]"
          style={{
            x: previewX,
            y: previewY,
            width: previewWidth,
            height: previewHeight,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <MovingPicture art={activeProject.art} />
        </motion.div>
      )}
    </>
  );
};

export default ProjectList;
