import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../components/ui/Button.jsx";
import Footer from "../components/layout/Footer.jsx";
import Journey from "../components/about/Journey.jsx";
import MovingPicture from "../components/ui/MovingPicture.jsx";
import StretchText from "../components/ui/StretchText.jsx";
import ToolBelt from "../components/about/ToolBelt.jsx";
import Transition from "../components/layout/Transition.jsx";
import { settlingDots } from "../utils/art.js";

// Write about the person you want to become here
const whoIWantToBecome = `I want to become someone who looks beyond the surface of data, driven by curiosity to understand the patterns, systems, and ideas hidden beneath. My passion lies at the intersection of mathematics, technology, and problem solving, where abstract ideas become something tangible and meaningful.

I am naturally curious, persistent, and drawn to challenges that require deeper thinking. I enjoy breaking complex problems into smaller pieces, questioning assumptions, and learning through building. More than simply working with data, I want to understand how information flows, how systems are designed, and how ideas can be transformed into reliable solutions.

Ultimately, I aspire to become an engineer who combines analytical thinking with creativity, and technical depth with sound judgement, and curiosity with the descipline for continuous learning.`;

const About = ({ isFirstVisit }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Wait for the curtain to lift, unless this is the first page
  const start = isFirstVisit ? 0.2 : 1.1;

  return (
    <>
      <main>
        <section className="flex min-h-svh flex-col justify-between gap-12 px-[clamp(20px,4.4vw,72px)] pt-28 pb-[clamp(28px,5vh,56px)]">
          {/* Two lines that end at the same place. The picture fills the gap. */}
          <h1 className="my-auto w-fit max-w-full text-[17.4vw] leading-[1.02] tracking-[-0.05em] sm:text-[clamp(50px,10.2vw,200px)]">
            <StretchText
              as="span"
              text="Curious by nature."
              delay={start}
              className="block"
            />

            <span className="flex flex-wrap items-baseline gap-x-[0.2em]">
              <StretchText as="span" text="Driven by" delay={start + 0.3} />

              {/* These two stay together, also when a phone needs a new line */}
              <span className="flex flex-1 items-baseline gap-x-[0.2em]">
                <StretchText as="span" text="data." delay={start + 0.6} />

                <span className="h-[0.7em] min-w-[0.8em] flex-1 overflow-hidden rounded-r-[0.35em]">
                  <MovingPicture art={settlingDots} />
                </span>
              </span>
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
            <p className="text-[clamp(19px,1.6vw,24px)]">
              Applied Mathematics and Engineering, Queen’s University.
            </p>

            <Button
              arrow={isOpen ? "up" : "down"}
              aria-expanded={isOpen}
              aria-controls="read-more"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? "Read less" : "Read more"}
            </Button>
          </div>
        </section>

        {/* Opens and closes with the button above */}
        <motion.section
          id="read-more"
          inert={!isOpen}
          className="overflow-hidden bg-ink text-white"
          initial={false}
          animate={{ height: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid gap-x-[clamp(28px,5vw,90px)] gap-y-7 px-[clamp(20px,4.4vw,72px)] py-[clamp(70px,9vw,140px)] min-[941px]:grid-cols-[1fr_1.5fr]">
            <h2 className="text-[clamp(28px,3.4vw,52px)]">
              Who I want to become
            </h2>
            <p className="text-[clamp(19px,1.8vw,28px)] leading-[1.45] font-medium tracking-tight whitespace-pre-line">
              {whoIWantToBecome}
            </p>
          </div>
        </motion.section>

        <Journey />
        <ToolBelt />
      </main>

      <Footer />
    </>
  );
};

export default Transition(About);

