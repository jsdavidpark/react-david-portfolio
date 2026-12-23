import { useEffect, useRef } from "react";
import { motion, useTransform } from "framer-motion";
import Button from "./Button.jsx";
import MovingPicture from "./MovingPicture.jsx";
import TextLink from "./TextLink.jsx";

// The cards take turns with these colours
const cardColors = ["bg-brand", "bg-white", "bg-ink text-white", "bg-brand"];

// One project that fills the screen. The next card slides over it.
const ProjectCard = ({ project, index, stackProgress, shouldOpen }) => {
  const card = useRef(null);
  const color = cardColors[index % cardColors.length];
  const isDark = color.includes("bg-ink");

  // 0 when this card is on top, 1 when the next card covers it completely
  const covered = useTransform(stackProgress, [index, index + 1], [0, 1]);

  // Jump here when the visitor picked this project on the Home page
  useEffect(() => {
    if (shouldOpen) {
      card.current.scrollIntoView();
    }
  }, [shouldOpen]);

  return (
    <motion.article
      ref={card}
      style={{ "--covered": covered }}
      className={`grid items-center gap-x-[clamp(28px,5vw,90px)] gap-y-11 overflow-hidden py-16 pl-[clamp(20px,4.4vw,72px)] min-[941px]:min-h-svh min-[941px]:grid-cols-[1fr_1.15fr] min-[941px]:pt-21 min-[941px]:pb-15 stack:sticky stack:top-0 ${color}`}
    >
      {/* The text drifts up while the next card covers it */}
      <div className="pr-[clamp(20px,4.4vw,72px)] min-[941px]:pr-0 motion-safe:stack:translate-y-[calc(var(--covered)*-90px)]">
        <h2 className="text-[clamp(40px,5.7vw,100px)] leading-[0.98] tracking-[-0.04em] text-balance">
          {project.name}
        </h2>
        <p className="mt-6 mb-4.5 max-w-[27em] text-[clamp(18px,1.5vw,22px)] leading-normal">
          {project.text}
        </p>
        <p className="mb-8.5 text-base font-semibold">{project.tools}</p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {project.code && (
            <Button href={project.code} color={isDark ? "white" : "ink"}>
              View code
            </Button>
          )}

          {project.demo && <TextLink href={project.demo}>See it live</TextLink>}

          {/* Shown until the project has a link */}
          {!project.code && !project.demo && (
            <span className="inline-flex h-16 items-center rounded-r-[32px] border-2 border-current px-6 text-[19px] font-bold tracking-tight [font-stretch:118%]">
              Links go here
            </span>
          )}
        </div>
      </div>

      {/* The picture drifts right, off the edge of the screen */}
      <div className="h-75 overflow-hidden rounded-l-full min-[941px]:h-[min(68svh,660px)] motion-safe:stack:translate-x-[calc(var(--covered)*70px)]">
        <MovingPicture art={project.art} />
      </div>
    </motion.article>
  );
};

export default ProjectCard;
