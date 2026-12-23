import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../components/Button.jsx";
import Footer from "../components/Footer.jsx";
import Journey from "../components/Journey.jsx";
import MovingPicture from "../components/MovingPicture.jsx";
import StretchText from "../components/StretchText.jsx";
import ToolBelt from "../components/ToolBelt.jsx";
import Transition from "../components/Transition.jsx";
import { settlingDots } from "../art.js";

// Write about the person you want to become here
const whoIWantToBecome =
  "This part is yours. Write about the person you want to become.";

const About = ({ isFirstVisit }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Wait for the curtain to lift, unless this is the first page
  const start = isFirstVisit ? 0.2 : 1.1;

  return (
    <>
      <main>
        <section className="flex min-h-svh flex-col justify-between gap-12 px-[clamp(20px,4.4vw,72px)] pt-28 pb-[clamp(28px,5vh,56px)]">
          <StretchText
            text="I make data make sense"
            delay={start}
            className="my-auto text-[clamp(64px,13vw,236px)] leading-[0.96] tracking-[-0.05em]"
            pictureAfter={2}
            picture={
              <span className="mx-[0.06em] inline-block h-[0.7em] w-[1.5em] overflow-hidden rounded-r-[0.35em] align-[-0.02em]">
                <MovingPicture art={settlingDots} />
              </span>
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
            <p className="text-[clamp(19px,1.6vw,24px)]">
              Applied math and engineering, Queen’s University.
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
            <p className="text-[clamp(24px,2.7vw,42px)] leading-[1.3] font-medium tracking-tight whitespace-pre-line">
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
