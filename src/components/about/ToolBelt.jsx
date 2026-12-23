import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useVelocity,
} from "framer-motion";
import { tools } from "../../content/journey.js";

const pixelsPerSecond = 90;

const ToolNames = () => {
  return (
    <span className="flex shrink-0 items-center">
      {tools.map((tool) => (
        <span key={tool} className="flex items-center">
          {tool}
          <span className="mx-[0.42em] h-[0.5em] w-[0.34em] rounded-r-full bg-brand" />
        </span>
      ))}
    </span>
  );
};

// Tool names that slide past without end, and faster while you scroll
const ToolBelt = () => {
  const firstCopy = useRef(null);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollSpeed = useVelocity(scrollY);
  const prefersLessMotion = useReducedMotion();

  useAnimationFrame((time, millisecondsPassed) => {
    const width = firstCopy.current?.offsetWidth;

    if (prefersLessMotion || !width) {
      return;
    }

    const extraSpeed = Math.min(1200, Math.abs(scrollSpeed.get()) * 0.4);
    const secondsPassed = Math.min(50, millisecondsPassed) / 1000;
    const distance = (pixelsPerSecond + extraSpeed) * secondsPassed;

    // Two copies sit side by side. After one full copy, start over unnoticed.
    x.set((x.get() - distance) % width);
  });

  return (
    <section
      aria-label="Tools I use"
      className="overflow-hidden bg-ink py-8 text-white"
    >
      <motion.div
        style={{ x }}
        className="flex w-max text-[clamp(40px,6.6vw,104px)] leading-[1.1] font-bold tracking-tight whitespace-nowrap [font-stretch:118%]"
      >
        <span ref={firstCopy}>
          <ToolNames />
        </span>
        <span aria-hidden="true">
          <ToolNames />
        </span>
      </motion.div>
    </section>
  );
};

export default ToolBelt;
