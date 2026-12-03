import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const bootLines = [
  { text: "initializing VIKITHA_PORTFOLIO.prproj", status: "OK" },
  { text: "loading neural modules", status: "OK" },
  { text: "mounting timeline", status: "OK" },
  { text: "calibrating color grade", status: "REC.709" },
  { text: "indexing 16 projects", status: "OK" },
  { text: "connecting Bengaluru, IN", status: "ONLINE" },
  { text: "rendering live demo reel", status: "24 FPS" }
];

export function BootSequence({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [phase, setPhase] = useState("boot");
  const [count, setCount] = useState(3);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (phase !== "boot") return undefined;
    if (visibleLines < bootLines.length) {
      const delay = reducedMotion ? 40 : visibleLines === 0 ? 240 : 270;
      const timer = setTimeout(
        () => setVisibleLines((current) => current + 1),
        delay
      );
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => setPhase("countdown"), reducedMotion ? 80 : 520);
    return () => clearTimeout(timer);
  }, [phase, reducedMotion, visibleLines]);

  useEffect(() => {
    if (phase !== "countdown") return undefined;
    if (count > 1) {
      const timer = setTimeout(
        () => setCount((current) => current - 1),
        reducedMotion ? 120 : 680
      );
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(
      () => setPhase("rolling"),
      reducedMotion ? 120 : 700
    );
    return () => clearTimeout(timer);
  }, [count, phase, reducedMotion]);

  useEffect(() => {
    if (phase !== "rolling") return undefined;
    const timer = setTimeout(onComplete, reducedMotion ? 80 : 760);
    return () => clearTimeout(timer);
  }, [onComplete, phase, reducedMotion]);

  const progress = Math.round((visibleLines / bootLines.length) * 100);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col overflow-hidden bg-[#07070b]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.4 }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio boot sequence"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(0,240,255,0.09),transparent_42%),radial-gradient(circle_at_20%_80%,rgba(255,46,147,0.06),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="scanlines opacity-40" aria-hidden="true" />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
            system / boot
          </span>
        </div>
        <button
          type="button"
          onClick={onComplete}
          data-cursor-label="SKIP"
          className="rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 transition hover:border-cyan/50 hover:text-cyan"
        >
          Skip intro
        </button>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center p-4 sm:p-8">
        <AnimatePresence mode="wait">
          {phase === "boot" && (
            <motion.div
              key="boot"
              className="w-full max-w-2xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: reducedMotion ? 0 : 0.35 }}
            >
              <div className="panel relative p-4 sm:p-6">
                <span className="crop-mark crop-mark--tl" />
                <span className="crop-mark crop-mark--tr" />
                <span className="crop-mark crop-mark--bl" />
                <span className="crop-mark crop-mark--br" />

                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="ui-label text-[9px] text-cyan">AIML // BOOTLOADER</p>
                    <p className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                      Starting the reel
                    </p>
                  </div>
                  <div className="text-right font-mono text-[10px] text-mist">
                    <p>SEQ 01</p>
                    <p className="text-cyan">{progress}%</p>
                  </div>
                </div>

                <div
                  className="min-h-[190px] font-mono text-[11px] leading-7 text-white/70 sm:text-xs"
                  aria-live="polite"
                >
                  {bootLines.slice(0, visibleLines).map((line, index) => (
                    <motion.div
                      key={line.text}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.18 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-magenta">&gt;</span>
                      <span className="flex-1">{line.text}</span>
                      <span className="text-cyan/60">...</span>
                      <span className="min-w-[54px] text-right text-cyan">
                        {line.status}
                      </span>
                    </motion.div>
                  ))}
                  {visibleLines === bootLines.length && (
                    <p className="mt-2 flex items-center gap-2 text-cyan">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                      ready
                      <span className="boot-cursor" />
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
                    <span>loading sequence</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan via-cyan to-magenta"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === "countdown" && (
            <motion.div
              key="countdown"
              className="relative flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
            >
              <p className="ui-label mb-4 text-[10px] text-magenta">
                stand by / recording
              </p>
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={count}
                  initial={{ scale: 0.55, opacity: 0, filter: "blur(16px)" }}
                  animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                  exit={{ scale: 1.45, opacity: 0, filter: "blur(12px)" }}
                  transition={{ duration: reducedMotion ? 0 : 0.34 }}
                  className="font-display text-[38vw] font-extrabold leading-none text-white sm:text-[22vw] lg:text-[260px]"
                  style={{ textShadow: "0 0 80px rgba(0,240,255,0.28)" }}
                >
                  {count}
                </motion.div>
              </AnimatePresence>
              <div className="mt-4 h-px w-40 bg-gradient-to-r from-transparent via-cyan to-transparent" />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                camera ready
              </p>
            </motion.div>
          )}

          {phase === "rolling" && (
            <motion.div
              key="rolling"
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.22 }}
            >
              <p className="ui-label mb-3 text-center text-[10px] text-cyan">
                sequence 01 / live demo
              </p>
              <h2 className="fx-glitch relative font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-7xl">
                Rolling
              </h2>
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                AI/ML portfolio · 24 fps
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30 sm:px-7">
        <span>VIKITHA_PORTFOLIO.prproj</span>
        <span className="hidden sm:inline">press skip to jump the line</span>
        <span>1080P / REC.709</span>
      </div>
    </motion.div>
  );
}
