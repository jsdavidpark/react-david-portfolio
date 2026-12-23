import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Archivo can be drawn at any width from 62 to 125
const normalWidth = 108;
const narrowest = 66;
const widest = 125;

// We measure each letter at these widths, then estimate the ones in between
const testWidths = [66, 80, 94, 108, 125];

const keepBetween = (value, low, high) => Math.min(high, Math.max(low, value));

// Wider letters are also bolder
const styleLetter = (letter, width) => {
  const weight = Math.round(560 + (width - 74) * 6.4);

  letter.style.fontVariationSettings = `"wdth" ${width.toFixed(1)}, "wght" ${weight}`;
};

// How many pixels a letter takes up at a given font width
const pixelsAt = (sizes, width) => {
  let next = 1;

  while (next < testWidths.length - 1 && width > testWidths[next]) {
    next += 1;
  }

  const previous = next - 1;
  const distance = testWidths[next] - testWidths[previous];
  const progress = (width - testWidths[previous]) / distance;

  return sizes[previous] + (sizes[next] - sizes[previous]) * progress;
};

const addUp = (numbers) => numbers.reduce((total, number) => total + number, 0);

// Measure one word, then lock its size so the text around it can never move
const measureWord = (box) => {
  const letters = [...box.querySelectorAll("[data-letter]")];
  const sizes = letters.map(() => []);

  box.style.width = "";

  testWidths.forEach((width) => {
    letters.forEach((letter) => styleLetter(letter, width));

    letters.forEach((letter, index) => {
      sizes[index].push(letter.getBoundingClientRect().width);
    });
  });

  letters.forEach((letter) => styleLetter(letter, normalWidth));
  box.style.width = `${Math.ceil(box.getBoundingClientRect().width)}px`;

  return {
    box,
    letters,
    sizes,
    widths: letters.map(() => normalWidth),
    totalPixels: addUp(sizes.map((size) => pixelsAt(size, normalWidth))),
  };
};

// Decide how wide each letter in a word should be for this pointer position
const chooseWidths = (word, pointer) => {
  if (!pointer) {
    return word.letters.map(() => normalWidth);
  }

  const area = word.box.getBoundingClientRect();
  const middleY = area.top + area.height / 2;
  const sameLine = Math.exp(-(((middleY - pointer.y) / area.height) ** 4));

  // 1 means the pointer is right on the letter, 0 means it is far away
  let left = area.left;
  const closeness = word.sizes.map((size) => {
    const pixels = pixelsAt(size, normalWidth);
    const middleX = left + pixels / 2;
    const distance = (middleX - pointer.x) / (area.height * 0.95);

    left += pixels;

    return sameLine * Math.exp(-(distance ** 2));
  });

  // Close letters grow. The rest shrink until the word is its normal size again.
  // We try the middle of a range, then keep the half that gets us nearer.
  let low = -90;
  let high = 90;
  let widths = [];

  for (let attempt = 0; attempt < 14; attempt += 1) {
    const change = (low + high) / 2;

    widths = closeness.map((close) =>
      keepBetween(normalWidth + change + close * 60, narrowest, widest),
    );

    const pixels = addUp(
      widths.map((width, index) => pixelsAt(word.sizes[index], width)),
    );

    if (pixels > word.totalPixels) {
      high = change;
    } else {
      low = change;
    }
  }

  // Fade the effect out for words the pointer is not near
  const strength = Math.max(...closeness);

  return widths.map((width) => normalWidth + (width - normalWidth) * strength);
};

// Big text. Its letters rise in, then stretch near the pointer.
// It is an h1 unless you choose another tag with "as".
// To place a picture between two words, pass "picture" and "pictureAfter".
const StretchText = ({
  as: Tag = "h1",
  text,
  delay = 0,
  className = "",
  picture,
  pictureAfter,
}) => {
  const heading = useRef(null);
  const prefersLessMotion = useReducedMotion();
  const words = text.split(" ");

  useEffect(() => {
    if (prefersLessMotion) {
      return;
    }

    const element = heading.current;
    let measuredWords = [];
    let pointer = null;
    let frame = null;

    const measure = () => {
      const boxes = [...element.querySelectorAll("[data-word]")];
      measuredWords = boxes.map(measureWord);
    };

    // Move every letter a little closer to its goal, once per frame
    const moveLetters = () => {
      let isStillMoving = false;

      measuredWords.forEach((word) => {
        const goals = chooseWidths(word, pointer);

        goals.forEach((goal, index) => {
          const difference = goal - word.widths[index];

          if (Math.abs(difference) > 0.15) {
            word.widths[index] += difference * 0.14;
            isStillMoving = true;
          } else {
            word.widths[index] = goal;
          }

          styleLetter(word.letters[index], word.widths[index]);
        });
      });

      frame = isStillMoving ? requestAnimationFrame(moveLetters) : null;
    };

    const startMoving = () => {
      if (frame === null) {
        frame = requestAnimationFrame(moveLetters);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "mouse") {
        pointer = { x: event.clientX, y: event.clientY };
        startMoving();
      }
    };

    const handlePointerLeave = () => {
      pointer = null;
      startMoving();
    };

    // Measure now, again once the font has loaded, and when the window resizes
    measure();
    document.fonts.ready.then(measure);

    window.addEventListener("resize", measure);
    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [text, prefersLessMotion]);

  // Letters are numbered across the whole heading, so they rise in order
  let letterNumber = 0;

  return (
    <Tag ref={heading} className={className}>
      {/* Screen readers get the whole text instead of single letters */}
      <span className="sr-only">{text}</span>

      {words.map((word, wordIndex) => (
        <span key={wordIndex} aria-hidden="true">
          <span
            data-word
            className="inline-block align-top whitespace-nowrap contain-layout"
          >
            {word.split("").map((letter, index) => {
              const letterDelay = delay + letterNumber * 0.045;
              letterNumber += 1;

              return (
                <span
                  key={index}
                  className="-mb-[0.12em] inline-block overflow-y-clip pb-[0.12em] align-top"
                >
                  <motion.span
                    data-letter
                    className="inline-block"
                    initial={{ y: "115%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.95,
                      delay: letterDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {letter}
                  </motion.span>
                </span>
              );
            })}
          </span>{" "}
          {wordIndex + 1 === pictureAfter && <>{picture} </>}
        </span>
      ))}
    </Tag>
  );
};

export default StretchText;
