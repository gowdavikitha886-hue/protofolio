export const transitionLabels = {
  glitch: "RGB SPLIT / GLITCH",
  zoom: "ZOOM PUSH-IN",
  wipe: "HORIZONTAL WIPE",
  burn: "FILM BURN",
  parallax: "PARALLAX SLIDE",
  clip: "CLIP-PATH REVEAL",
  dissolve: "CROSS-DISSOLVE"
};

const enter = {
  duration: 0.62,
  ease: [0.22, 1, 0.36, 1]
};

const exit = {
  duration: 0.42,
  ease: [0.65, 0, 0.35, 1]
};

export const slideVariants = {
  glitch: {
    enter: (direction) => ({
      x: direction * 54,
      opacity: 0,
      scale: 1.025,
      filter: "blur(9px) brightness(1.7) saturate(2)"
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px) brightness(1) saturate(1)",
      transition: enter
    },
    exit: (direction) => ({
      x: -direction * 38,
      opacity: 0,
      scale: 0.985,
      filter: "blur(12px) hue-rotate(28deg) brightness(1.3)",
      transition: exit
    })
  },
  zoom: {
    enter: {
      scale: 1.16,
      opacity: 0,
      filter: "blur(14px)"
    },
    center: {
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
      transition: { ...enter, duration: 0.72 }
    },
    exit: {
      scale: 0.94,
      opacity: 0,
      filter: "blur(10px)",
      transition: exit
    }
  },
  wipe: {
    enter: (direction) => ({
      clipPath:
        direction > 0
          ? "inset(0 0 0 100%)"
          : "inset(0 100% 0 0)",
      x: direction * 18,
      opacity: 0.4
    }),
    center: {
      clipPath: "inset(0 0 0 0%)",
      x: 0,
      opacity: 1,
      transition: { ...enter, duration: 0.68 }
    },
    exit: (direction) => ({
      clipPath:
        direction > 0
          ? "inset(0 100% 0 0)"
          : "inset(0 0 0 100%)",
      x: -direction * 12,
      opacity: 0.35,
      transition: exit
    })
  },
  burn: {
    enter: {
      opacity: 0,
      scale: 1.08,
      filter: "brightness(2.6) sepia(0.8) saturate(2)"
    },
    center: {
      opacity: 1,
      scale: 1,
      filter: "brightness(1) sepia(0) saturate(1)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      filter: "brightness(0.6) sepia(0.5)",
      transition: exit
    }
  },
  parallax: {
    enter: (direction) => ({
      x: direction * 130,
      opacity: 0,
      scale: 1.04
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { ...enter, duration: 0.75 }
    },
    exit: (direction) => ({
      x: -direction * 90,
      opacity: 0,
      scale: 1.02,
      transition: exit
    })
  },
  clip: {
    enter: (direction) => ({
      clipPath:
        direction > 0
          ? "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)"
          : "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      opacity: 0.6
    }),
    center: {
      clipPath:
        "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      opacity: 1,
      transition: { ...enter, duration: 0.7 }
    },
    exit: (direction) => ({
      clipPath:
        direction > 0
          ? "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)"
          : "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      opacity: 0.4,
      transition: exit
    })
  },
  dissolve: {
    enter: {
      opacity: 0,
      scale: 1.035,
      filter: "blur(18px)"
    },
    center: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { ...enter, duration: 0.7 }
    },
    exit: {
      opacity: 0,
      scale: 0.985,
      filter: "blur(14px)",
      transition: exit
    }
  }
};

export const reducedVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } }
};
