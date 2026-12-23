import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const secondsPerRole = 2.9;
const smooth = [0.22, 1, 0.36, 1];

// Rolls through a list of roles inside a D shape that resizes to fit each one
const RoleSwitcher = ({ roles }) => {
  const [current, setCurrent] = useState(0);
  const [width, setWidth] = useState("auto");
  const hiddenCopy = useRef(null);
  const prefersLessMotion = useReducedMotion();
  const role = roles[current];

  // Move to the next role every few seconds, and start again after the last one
  useEffect(() => {
    if (prefersLessMotion) {
      return;
    }

    const timer = setInterval(() => {
      setCurrent((number) => (number + 1) % roles.length);
    }, secondsPerRole * 1000);

    return () => clearInterval(timer);
  }, [roles.length, prefersLessMotion]);

  // Measure the hidden copy of the role, so the shape knows how wide to be
  useLayoutEffect(() => {
    const measure = () => setWidth(hiddenCopy.current?.offsetWidth ?? "auto");

    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);

    return () => window.removeEventListener("resize", measure);
  }, [role]);

  return (
    <span className="relative inline-block overflow-hidden rounded-r-[2em] bg-ink py-[0.26em] pr-[0.62em] pl-[0.34em] text-white">
      {/* Screen readers get every role at once instead of a moving word */}
      <span className="sr-only">{roles.join(", ")}</span>

      <span
        ref={hiddenCopy}
        aria-hidden="true"
        className="invisible absolute whitespace-pre"
      >
        {role}
      </span>

      <motion.span
        aria-hidden="true"
        className="block whitespace-pre"
        initial={false}
        animate={{ width }}
        // Wait for the old word to leave before changing size
        transition={{ duration: 0.6, delay: 0.35, ease: smooth }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={role}
            className="inline-block"
            exit={{ opacity: 1 }}
          >
            {role.split("").map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block whitespace-pre"
                initial={{ y: "150%" }}
                animate={{
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: index * 0.024,
                    ease: smooth,
                  },
                }}
                exit={{
                  y: "-150%",
                  transition: {
                    duration: 0.3,
                    delay: index * 0.018,
                    ease: "easeIn",
                  },
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
};

export default RoleSwitcher;
