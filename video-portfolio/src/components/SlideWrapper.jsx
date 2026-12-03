import { motion } from "framer-motion";
import {
  reducedVariants,
  slideVariants
} from "./transitions/slideTransitions";

export function SlideWrapper({ slide, direction, reducedMotion, children }) {
  const variants = reducedMotion
    ? reducedVariants
    : slideVariants[slide.transition] || slideVariants.dissolve;

  const effectClass = reducedMotion
    ? ""
    : slide.transition === "glitch"
      ? "fx-glitch"
      : slide.transition === "burn"
        ? "fx-burn"
        : "";

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className={`absolute inset-0 overflow-hidden ${effectClass}`}
      style={{
        willChange: "transform, opacity, filter, clip-path",
        transformStyle: "preserve-3d"
      }}
      data-slide={slide.id}
    >
      {children}
    </motion.div>
  );
}
