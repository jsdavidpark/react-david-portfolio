import { useEffect, useLayoutEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { isBluePage } from "../../utils/bluePages.js";

// The word shown on the curtain for each page
const pageNames = {
  "/": "Home",
  "/about": "About",
  "/projects": "Projects",
  "/contact": "Contact",
};

// Draws the curtain as a shape. "bottom" is how far down it reaches (0 to 100).
// "sag" is how far its middle hangs below its sides.
const drawCurtain = (bottom, sag) => {
  return `M 0 0 H 100 V ${bottom} Q 50 ${bottom + sag} 0 ${bottom} Z`;
};

const open = drawCurtain(0, 0);
const halfway = drawCurtain(50, 26);
const closed = drawCurtain(100, 0);

// How long each part takes, in seconds
const dropTime = 0.6;
const liftTime = 0.65;
const nameTime = 0.95;
const gap = 0.12;

// One sheet of the curtain
const Sheet = ({ color, dropDelay, liftDelay, startsClosed }) => {
  return (
    <motion.path
      fill={color}
      initial={{ d: startsClosed ? closed : open }}
      // The new page arrives: the curtain lifts
      animate={{
        d: startsClosed ? [closed, halfway, open] : open,
        transition: {
          duration: liftTime,
          delay: liftDelay,
          ease: ["easeIn", "easeOut"],
        },
      }}
      // The old page leaves: the curtain drops
      exit={{
        d: [open, halfway, closed],
        transition: {
          duration: dropTime,
          delay: dropDelay,
          ease: ["easeIn", "easeOut"],
        },
      }}
    />
  );
};

// The page name. Each letter rises, waits, then leaves through the top.
const PageName = ({ name }) => {
  return (
    <p className="absolute inset-0 flex items-center justify-center text-[clamp(56px,12vw,220px)] leading-none font-bold tracking-tighter text-white [font-stretch:118%]">
      {name.split("").map((letter, index) => (
        <span key={index} className="overflow-hidden py-[0.12em]">
          <motion.span
            className="inline-block"
            initial={{ y: "130%" }}
            animate={{ y: ["130%", "0%", "0%", "-130%"] }}
            transition={{
              duration: nameTime,
              delay: index * 0.02,
              times: [0, 0.4, 0.68, 1],
              ease: ["circOut", "linear", "easeIn"],
            }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </p>
  );
};

// The very first page opens without a curtain
let isFirstVisit = true;

// Wraps a page, so the curtain plays whenever someone enters or leaves it
const Transition = (Page) => {
  const PageWithCurtain = (props) => {
    const { pathname } = useLocation();
    const prefersLessMotion = useReducedMotion();
    const [showCurtain] = useState(() => !isFirstVisit);

    // Remember that the first page has been shown
    useEffect(() => {
      isFirstVisit = false;
    }, []);

    // Start every page at the top
    useLayoutEffect(() => {
      window.scrollTo(0, 0);
    }, []);

    // Some people turn animations off on their computer. Respect that.
    if (prefersLessMotion) {
      return (
        <MotionConfig reducedMotion="always">
          <Page {...props} isFirstVisit={!showCurtain} />
        </MotionConfig>
      );
    }

    // The first sheet is white on blue pages, so it always stands out
    const firstColor = isBluePage(pathname) ? "white" : "var(--color-brand)";

    return (
      <>
        <Page {...props} isFirstVisit={!showCurtain} />

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* The bright sheet drops first and lifts last */}
            <Sheet
              color={firstColor}
              dropDelay={0}
              liftDelay={nameTime + gap}
              startsClosed={showCurtain}
            />

            {/* The dark sheet drops second and lifts first */}
            <Sheet
              color="var(--color-ink)"
              dropDelay={gap}
              liftDelay={nameTime}
              startsClosed={showCurtain}
            />
          </svg>

          {showCurtain && <PageName name={pageNames[pathname] ?? ""} />}
        </div>
      </>
    );
  };

  return PageWithCurtain;
};

export default Transition;
