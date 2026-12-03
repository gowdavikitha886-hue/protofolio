import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function useSlideController({ slides, autoPlay = true, enabled = true }) {
  const reducedMotion = Boolean(useReducedMotion());
  const totalDuration = useMemo(
    () => slides.reduce((sum, slide) => sum + slide.duration, 0),
    [slides]
  );

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(Boolean(autoPlay) && !reducedMotion);

  const indexRef = useRef(0);
  const slidesRef = useRef(slides);
  const elapsedRef = useRef(0);

  useEffect(() => {
    slidesRef.current = slides;
  }, [slides]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const navigate = useCallback((target, options = {}) => {
    const list = slidesRef.current;
    if (!list.length) return;

    const nextIndex = clamp(target, 0, list.length - 1);
    const nextProgress = clamp(options.progress ?? 0, 0, 100);
    const previousIndex = indexRef.current;
    const nextDirection =
      options.direction ?? (nextIndex >= previousIndex ? 1 : -1);

    setDirection(nextDirection);
    elapsedRef.current =
      (list[nextIndex]?.duration ?? 0) * (nextProgress / 100);
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    setProgress(nextProgress);

    if (options.playing !== undefined) {
      setIsPlaying(options.playing);
    }
  }, []);

  const next = useCallback(() => {
    const list = slidesRef.current;
    const target = indexRef.current + 1;
    if (target >= list.length) {
      setIsPlaying(false);
      return;
    }
    navigate(target, { direction: 1 });
  }, [navigate]);

  const prev = useCallback(() => {
    navigate(indexRef.current - 1, { direction: -1 });
  }, [navigate]);

  const seekGlobal = useCallback(
    (percent) => {
      const list = slidesRef.current;
      const clamped = clamp(percent, 0, 100);
      const total = list.reduce((sum, slide) => sum + slide.duration, 0);
      if (!total) return;

      let remaining = (clamped / 100) * total;
      let targetIndex = 0;
      let localProgress = 0;

      for (let i = 0; i < list.length; i += 1) {
        const duration = list[i].duration;
        if (remaining <= duration || i === list.length - 1) {
          targetIndex = i;
          localProgress = clamp((remaining / duration) * 100, 0, 100);
          break;
        }
        remaining -= duration;
      }

      navigate(targetIndex, {
        progress: localProgress,
        direction: targetIndex >= indexRef.current ? 1 : -1
      });
    },
    [navigate]
  );

  const seekSlide = useCallback(
    (percent) => {
      navigate(indexRef.current, { progress: clamp(percent, 0, 100) });
    },
    [navigate]
  );

  const togglePlay = useCallback(() => {
    const list = slidesRef.current;
    const atEnd =
      indexRef.current === list.length - 1 &&
      elapsedRef.current >= list[list.length - 1].duration - 0.05;

    if (!isPlaying && atEnd) {
      navigate(0, { progress: 0, direction: 1 });
    }

    setIsPlaying((playing) => !playing);
  }, [isPlaying, navigate]);

  useEffect(() => {
    if (!isPlaying || !enabled) return undefined;

    let frame = 0;
    let last = performance.now();
    let lastEmit = 0;

    const tick = (now) => {
      const dt = Math.min(0.2, (now - last) / 1000);
      last = now;

      const list = slidesRef.current;
      const current = list[indexRef.current];
      if (!current) return;

      elapsedRef.current += dt;
      const percent = Math.min(
        100,
        (elapsedRef.current / current.duration) * 100
      );

      if (now - lastEmit > 40 || percent >= 100) {
        setProgress(percent);
        lastEmit = now;
      }

      if (percent >= 100) {
        if (indexRef.current >= list.length - 1) {
          setProgress(100);
          setIsPlaying(false);
          return;
        }

        elapsedRef.current = 0;
        navigate(indexRef.current + 1, { direction: 1 });
        last = performance.now();
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled, isPlaying, navigate]);

  useEffect(() => {
    if (!enabled) return undefined;

    const onKeyDown = (event) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest(
          'input, textarea, select, [contenteditable="true"]'
        )
      ) {
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        prev();
      } else if (event.key === " " || event.code === "Space") {
        event.preventDefault();
        togglePlay();
      } else if (event.key === "Home") {
        event.preventDefault();
        navigate(0, { progress: 0, direction: -1 });
      } else if (event.key === "End") {
        event.preventDefault();
        const list = slidesRef.current;
        navigate(list.length - 1, { progress: 0, direction: 1 });
      }
    };

    const onWheel = (event) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("[data-no-nav]")
      ) {
        return;
      }

      const delta =
        Math.abs(event.deltaY) > Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;
      if (Math.abs(delta) < 20) return;

      const now = performance.now();
      if (now - (onWheel.last || 0) < 680) return;
      onWheel.last = now;

      if (delta > 0) next();
      else prev();
    };

    let touchStart = null;

    const onTouchStart = (event) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("[data-no-nav]")
      ) {
        touchStart = null;
        return;
      }
      const touch = event.touches[0];
      touchStart = {
        x: touch.clientX,
        y: touch.clientY,
        time: performance.now()
      };
    };

    const onTouchEnd = (event) => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x;
      const dy = touch.clientY - touchStart.y;
      const elapsed = performance.now() - touchStart.time;
      touchStart = null;

      if (elapsed > 900) return;
      if (Math.abs(dx) < 46 && Math.abs(dy) < 46) return;

      if (Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
      } else if (dy < 0) {
        next();
      } else {
        prev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [enabled, navigate, next, prev, togglePlay]);

  const current = slides[index] ?? slides[0];
  const elapsedBefore = useMemo(
    () => slides.slice(0, index).reduce((sum, slide) => sum + slide.duration, 0),
    [index, slides]
  );
  const globalProgress = totalDuration
    ? ((elapsedBefore + current.duration * (progress / 100)) / totalDuration) *
      100
    : 0;

  return {
    index,
    direction,
    progress,
    isPlaying,
    current,
    slides,
    totalDuration,
    globalProgress,
    elapsedTotal: (globalProgress / 100) * totalDuration,
    reducedMotion,
    goTo: navigate,
    next,
    prev,
    seekGlobal,
    seekSlide,
    togglePlay,
    setIsPlaying
  };
}
