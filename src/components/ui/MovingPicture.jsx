import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const farAway = { x: -9999, y: -9999 };

// Runs one of the pictures from art.js. It only works while it is on screen.
const MovingPicture = ({ art, className = "" }) => {
  const canvas = useRef(null);
  const prefersLessMotion = useReducedMotion();

  useEffect(() => {
    const element = canvas.current;
    const pen = element.getContext("2d");
    let pointer = farAway;
    let frame = null;

    const draw = (milliseconds) => {
      const width = element.clientWidth;
      const height = element.clientHeight;

      // Use extra pixels on sharp screens, so the picture isn't blurry
      const sharpness = Math.min(window.devicePixelRatio, 2);
      const pixelWidth = Math.round(width * sharpness);
      const pixelHeight = Math.round(height * sharpness);

      if (element.width !== pixelWidth || element.height !== pixelHeight) {
        element.width = pixelWidth;
        element.height = pixelHeight;
      }

      if (width > 0 && height > 0) {
        pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
        art(pen, width, height, milliseconds / 1000, pointer);
      }

      // Ask for the next frame, unless the visitor prefers a still picture
      frame = prefersLessMotion ? null : requestAnimationFrame(draw);
    };

    // Start when the picture appears and stop when it leaves
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);

      if (entry.isIntersecting) {
        frame = requestAnimationFrame(draw);
      }
    });

    const handlePointerMove = (event) => {
      const area = element.getBoundingClientRect();
      pointer = { x: event.clientX - area.left, y: event.clientY - area.top };
    };

    const handlePointerLeave = () => {
      pointer = farAway;
    };

    observer.observe(element);
    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [art, prefersLessMotion]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
};

export default MovingPicture;
