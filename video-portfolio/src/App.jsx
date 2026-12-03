import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { slides } from "./data/portfolio";
import { useSlideController } from "./hooks/useSlideController";
import { NeuralBackground } from "./components/NeuralBackground";
import { CustomCursor } from "./components/CustomCursor";
import { FilmOverlay } from "./components/FilmOverlay";
import { BootSequence } from "./components/BootSequence";
import { TopBar } from "./components/TopBar";
import { Timeline } from "./components/Timeline";
import { NowPlaying } from "./components/NowPlaying";
import { Inspector } from "./components/Inspector";
import { SlideWrapper } from "./components/SlideWrapper";
import { transitionLabels } from "./components/transitions/slideTransitions";
import { IntroSlide } from "./slides/IntroSlide";
import { AboutSlide } from "./slides/AboutSlide";
import { SkillsSlide } from "./slides/SkillsSlide";
import { ProjectSlide } from "./slides/ProjectSlide";
import { ExperienceSlide } from "./slides/ExperienceSlide";
import { AchievementsSlide } from "./slides/AchievementsSlide";
import { ContactSlide } from "./slides/ContactSlide";

const slideComponents = {
  intro: IntroSlide,
  about: AboutSlide,
  skills: SkillsSlide,
  project: ProjectSlide,
  experience: ExperienceSlide,
  achievements: AchievementsSlide,
  contact: ContactSlide
};

export default function App() {
  const [booted, setBooted] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const controller = useSlideController({
    slides,
    autoPlay: false,
    enabled: booted
  });

  const {
    current,
    index,
    direction,
    progress,
    isPlaying,
    totalDuration,
    globalProgress,
    elapsedTotal,
    reducedMotion,
    goTo,
    next,
    prev,
    seekGlobal,
    togglePlay,
    setIsPlaying
  } = controller;

  const handleBootComplete = useCallback(() => {
    setBooted(true);
    if (!reducedMotion) setIsPlaying(true);
  }, [reducedMotion, setIsPlaying]);

  const handleExplore = useCallback(() => {
    next();
    setIsPlaying(true);
  }, [next, setIsPlaying]);

  const handleRestart = useCallback(() => {
    goTo(0, { progress: 0, direction: -1 });
    setInspectorOpen(false);
    setIsPlaying(true);
  }, [goTo, setIsPlaying]);

  const handleHome = useCallback(() => {
    goTo(0, { progress: 0, direction: -1 });
    setIsPlaying(false);
  }, [goTo, setIsPlaying]);

  const handleExport = useCallback(() => {
    goTo(slides.length - 1, { progress: 0, direction: 1 });
    setIsPlaying(false);
  }, [goTo, setIsPlaying]);

  const toggleInspector = useCallback(() => {
    setInspectorOpen((open) => !open);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setInspectorOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const SlideContent = slideComponents[current.kind] || IntroSlide;
  const slideProps = {
    slide: current,
    index,
    total: slides.length,
    reducedMotion,
    onNext: handleExplore,
    onRestart: handleRestart
  };

  return (
    <div className="relative flex h-[100dvh] min-h-0 w-screen flex-col overflow-hidden bg-ink text-white">
      <NeuralBackground accent={current.accent} />
      <FilmOverlay />
      <CustomCursor />

      <div className="relative z-10 flex h-full min-h-0 flex-col">
        <TopBar
          current={current}
          index={index}
          total={slides.length}
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          onToggleInspector={toggleInspector}
          inspectorOpen={inspectorOpen}
          onExport={handleExport}
          onHome={handleHome}
        />

        <main className="relative min-h-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <SlideWrapper
              key={current.id}
              slide={current}
              direction={direction}
              reducedMotion={reducedMotion}
            >
              <SlideContent {...slideProps} />
            </SlideWrapper>
          </AnimatePresence>

          {!inspectorOpen && (
            <NowPlaying
              slide={current}
              index={index}
              total={slides.length}
              isPlaying={isPlaying}
              elapsedTotal={elapsedTotal}
            />
          )}

          <div className="pointer-events-none absolute bottom-2 left-4 z-30 hidden items-center gap-2.5 font-mono text-[7px] uppercase tracking-[0.16em] sm:flex">
            <span className="rounded-sm border border-white/10 bg-ink/60 px-1.5 py-1 text-white/40">
              scroll · swipe · ← →
            </span>
            <span className="text-white/20">to cut</span>
            <span className="h-3 w-px bg-white/10" />
            <span style={{ color: current.accent }} className="opacity-70">
              FX · {transitionLabels[current.transition] || "CUT"}
            </span>
          </div>

          <Inspector
            open={inspectorOpen}
            onClose={toggleInspector}
            slide={current}
            index={index}
            total={slides.length}
          />
        </main>

        <Timeline
          slides={slides}
          index={index}
          progress={progress}
          isPlaying={isPlaying}
          globalProgress={globalProgress}
          elapsedTotal={elapsedTotal}
          totalDuration={totalDuration}
          onTogglePlay={togglePlay}
          onNext={next}
          onPrev={prev}
          onGoTo={goTo}
          onSeekGlobal={seekGlobal}
          onToggleInspector={toggleInspector}
          inspectorOpen={inspectorOpen}
        />
      </div>

      <AnimatePresence>
        {!booted && <BootSequence onComplete={handleBootComplete} />}
      </AnimatePresence>
    </div>
  );
}
