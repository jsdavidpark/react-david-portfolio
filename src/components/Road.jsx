import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

const ink = "#1f2a30";
const brand = "#98c1d9";

// Below this width the road runs down the left side, like on a phone
const wideScreen = 860;

// Work out where the road bends and where each stop sits
const planRoad = (width, stopCount) => {
  const isWide = width >= wideScreen;
  const firstStop = isWide ? 270 : 190;
  const gap = isWide ? 390 : 250;
  const height = firstStop + gap * (stopCount - 1) + (isWide ? 270 : 190);
  const roadTop = isWide ? 60 : 34;

  // The road bends left for the first stop, right for the second, and so on
  const leftBend = isWide ? width * 0.38 : 26;
  const rightBend = isWide ? width * 0.62 : 52;
  const middle = isWide ? width * 0.5 : 40;

  const stops = [];

  for (let index = 0; index < stopCount; index += 1) {
    const isLeft = index % 2 === 0;

    stops.push({
      isLeft,
      x: isLeft ? leftBend : rightBend,
      y: firstStop + gap * index,
    });
  }

  // Start off screen on the right, then curve down to the first stop
  const curveStart = isWide ? width * 0.55 : 120;
  let path = `M ${width + 160} ${roadTop}`;
  path += ` C ${curveStart} ${roadTop} ${leftBend} ${roadTop + 20} ${leftBend} ${firstStop}`;

  // Curve through the other stops, then drive off the bottom
  let previous = stops[0];

  [...stops.slice(1), { x: middle, y: height + 80 }].forEach((point) => {
    const halfway = (previous.y + point.y) / 2;

    path += ` C ${previous.x} ${halfway} ${point.x} ${halfway} ${point.x} ${point.y}`;
    previous = point;
  });

  return { isWide, height, path, stops };
};

// The car, seen from above and facing right
const Car = () => {
  return (
    <g transform="translate(-36 -21)">
      {/* Wheels */}
      <rect x="8" y="-3" width="15" height="48" rx="3" fill={ink} />
      <rect x="49" y="-3" width="15" height="48" rx="3" fill={ink} />

      {/* Body and roof */}
      <rect
        y="2"
        width="72"
        height="38"
        rx="7"
        fill="white"
        stroke={ink}
        strokeWidth="3"
      />
      <rect
        x="15"
        y="8"
        width="31"
        height="26"
        rx="4"
        fill={brand}
        stroke={ink}
        strokeWidth="2.5"
      />

      {/* Windshield and headlights */}
      <path d="M50 8l7 3v20l-7 3z" fill={ink} />
      <circle cx="67" cy="10" r="2.6" fill={ink} />
      <circle cx="67" cy="32" r="2.6" fill={ink} />
    </g>
  );
};

const Stop = ({ stop, place, isWide, width, isReached }) => {
  let position = { top: place.y, left: 92, right: 0 };

  // On wide screens the text sits on the outside of each bend
  if (isWide && place.isLeft) {
    position = {
      top: place.y,
      right: width - place.x + 74,
      textAlign: "right",
    };
  } else if (isWide) {
    position = { top: place.y, left: place.x + 74 };
  }

  const yearWidth = isReached
    ? "font-extrabold [font-stretch:122%]"
    : "font-medium [font-stretch:68%]";

  return (
    <motion.li
      className="absolute"
      style={{ ...position, y: "-50%" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* The year grows wide when the car arrives */}
      <span
        className={`block text-[62px] leading-[0.9] tracking-[-0.05em] whitespace-nowrap transition-all duration-800 ease-smooth min-[941px]:text-[clamp(50px,8vw,136px)] ${yearWidth}`}
      >
        {stop.year}
      </span>
      <h3 className="mt-3.5 mb-1.5 text-[clamp(20px,1.9vw,28px)] leading-tight">
        {stop.title}
      </h3>
      <p>{stop.text}</p>
    </motion.li>
  );
};

// A winding road. The car drives along it as you scroll.
const Road = ({ stops }) => {
  const container = useRef(null);
  const roadLine = useRef(null);
  const car = useRef(null);
  const [width, setWidth] = useState(0);
  const [reachedCount, setReachedCount] = useState(0);
  const prefersLessMotion = useReducedMotion();

  const plan = planRoad(width, stops.length);

  // 0 when the road reaches the lower part of the screen, 1 at its end.
  // The spring makes the car speed up and slow down smoothly.
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.62", "end 0.62"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });
  const finished = useMotionValue(1);
  const progress = prefersLessMotion ? finished : smoothProgress;

  const moveCar = (value) => {
    const line = roadLine.current;

    if (!line || width === 0) {
      return;
    }

    // Keep a little road behind the car, so it is visible from the start
    const length = line.getTotalLength();
    const distance = Math.min(1, Math.max(0.02, value)) * length;

    // Look just behind and just ahead to find which way the road points
    const here = line.getPointAtLength(distance);
    const behind = line.getPointAtLength(distance - 2);
    const ahead = line.getPointAtLength(distance + 2);
    const radians = Math.atan2(ahead.y - behind.y, ahead.x - behind.x);
    const degrees = (radians * 180) / Math.PI;
    const size = plan.isWide ? 1.08 : 0.55;

    car.current.setAttribute(
      "transform",
      `translate(${here.x} ${here.y}) rotate(${degrees}) scale(${size})`,
    );

    // A stop counts as reached just before the car gets there
    const reached = plan.stops.filter((stop) => here.y >= stop.y - 40);
    setReachedCount(reached.length);
  };

  useMotionValueEvent(progress, "change", moveCar);

  // Keep track of how wide the road can be
  useLayoutEffect(() => {
    // Measure right away, so the first frame already has the right shape
    setWidth(container.current.clientWidth);

    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });

    observer.observe(container.current);

    return () => observer.disconnect();
  }, []);

  // Put the car back on the road whenever the road changes shape
  useLayoutEffect(() => {
    moveCar(progress.get());
  });

  const roadWidth = plan.isWide ? 62 : 30;

  return (
    <div
      ref={container}
      className="relative mt-8"
      style={{ height: plan.height }}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        {/* The road ahead, the road already driven, then the dashed line */}
        <path
          ref={roadLine}
          d={plan.path}
          stroke="white"
          strokeWidth={roadWidth}
        />
        <motion.path
          d={plan.path}
          stroke={ink}
          strokeWidth={roadWidth}
          style={{ pathLength: progress }}
        />
        <path
          d={plan.path}
          stroke={brand}
          strokeWidth={plan.isWide ? 4 : 2.5}
          strokeDasharray={plan.isWide ? "20 18" : "10 10"}
        />

        <g ref={car}>
          <Car />
        </g>
      </svg>

      <ol>
        {stops.map((stop, index) => (
          <Stop
            key={stop.title}
            stop={stop}
            place={plan.stops[index]}
            isWide={plan.isWide}
            width={width}
            isReached={index < reachedCount}
          />
        ))}
      </ol>
    </div>
  );
};

export default Road;
