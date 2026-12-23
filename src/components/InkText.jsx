import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const pale = "#8ba3b0";
const ink = "#1f2a30";

// One word. It darkens while the scroll progress moves from start to end.
const Word = ({ progress, start, end, children }) => {
  const color = useTransform(progress, [start, end], [pale, ink]);

  return <motion.span style={{ color }}>{children} </motion.span>;
};

// A big sentence that fills with ink, word by word, as you scroll
const InkText = ({ text }) => {
  const paragraph = useRef(null);
  const words = text.split(" ");

  // 0 when the text enters near the bottom, 1 when it reaches the middle
  const { scrollYProgress } = useScroll({
    target: paragraph,
    offset: ["start 0.9", "end 0.55"],
  });

  return (
    <p
      ref={paragraph}
      className="max-w-[22em] text-[clamp(28px,4.1vw,66px)] leading-[1.16] font-semibold tracking-tight [font-stretch:108%]"
    >
      {words.map((word, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          start={index / words.length}
          end={(index + 1) / words.length}
        >
          {word}
        </Word>
      ))}
    </p>
  );
};

export default InkText;
