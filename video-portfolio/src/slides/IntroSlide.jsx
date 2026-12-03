import { motion } from "framer-motion";
import { ArrowRight, Download, Github, MapPin, Play, Sparkles } from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { KineticText } from "../components/KineticText";
import { Magnetic } from "../components/Magnetic";
import { profile, stats } from "../data/portfolio";

export function IntroSlide({ slide, index, total, onNext, onRestart, reducedMotion }) {
  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="flex h-full flex-col justify-center gap-5 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.06] px-3 py-1"
          >
            <Sparkles size={10} className="text-cyan" />
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-cyan/80">
              Open to internships · 2026
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.9rem,8.4vw,6.4rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.055em] text-white">
            <KineticText text="Vikitha" delay={0.12} />
            <span
              className="mt-1 block text-transparent"
              style={{ WebkitTextStroke: `1.2px ${slide.accent}` }}
            >
              <KineticText text="A S" delay={0.28} />
            </span>
          </h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-4 max-w-xl"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-magenta/80 sm:text-[10px]">
              {profile.role}
            </p>
            <p className="mt-2 font-display text-lg font-medium leading-snug text-white/80 sm:text-xl">
              {profile.tagline}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/40">
              <MapPin size={11} className="text-amber/70" />
              {profile.location} · Building at the edge of AI and interface.
            </p>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            <Magnetic>
              <button
                type="button"
                onClick={onNext}
                data-cursor-label="PLAY"
                className="group flex items-center gap-2 rounded-md bg-cyan px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-white"
              >
                <Play size={13} fill="currentColor" />
                Explore the reel
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </Magnetic>
            <Magnetic strength={9}>
              <a
                href={profile.resumeUrl}
                download
                data-cursor-label="RESUME"
                className="flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/65 transition hover:border-amber/50 hover:text-amber"
              >
                <Download size={12} />
                Resume
              </a>
            </Magnetic>
            <Magnetic strength={9}>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="GITHUB"
                className="flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/65 transition hover:border-magenta/50 hover:text-magenta"
              >
                <Github size={12} />
                GitHub
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-5 grid max-w-xl grid-cols-2 gap-x-3 gap-y-2 border-t border-white/10 pt-3 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl font-bold text-white sm:text-2xl">
                  {stat.value}
                  <span className="text-cyan">{stat.suffix}</span>
                </p>
                <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/30">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 40, rotate: 1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden min-w-0 md:block"
        >
          <div className="relative mx-auto w-full max-w-[330px]">
            <div className="absolute -left-3 top-8 z-20 flex flex-col gap-3">
              {Array.from({ length: 7 }).map((_, hole) => (
                <span
                  key={hole}
                  className="h-2.5 w-1.5 rounded-[1px] border border-white/15 bg-ink/80"
                />
              ))}
            </div>

            <div className="panel relative overflow-hidden rounded-lg p-2.5">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-magenta">
                  <span className="rec-dot h-1.5 w-1.5 rounded-full bg-magenta" />
                  rec
                </span>
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                  SUBJECT 01
                </span>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-white/10 bg-gradient-to-br from-cyan/10 via-panel to-magenta/10">
                <img
                  src={profile.avatar}
                  alt="Vikitha A S"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <span className="absolute left-2 top-2 h-4 w-4 border-l border-t border-white/50" />
                <span className="absolute right-2 top-2 h-4 w-4 border-r border-t border-white/50" />
                <span className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-white/50" />
                <span className="absolute bottom-2 right-2 h-4 w-4 border-b border-r border-white/50" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-display text-lg font-bold leading-none text-white">
                    Vikitha A S
                  </p>
                  <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.18em] text-cyan/75">
                    AIML · Full-stack · Bengaluru
                  </p>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between px-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white/30">
                <span>ISO 400 · f/1.8</span>
                <span className="text-cyan/60">24 FPS</span>
                <span>REC.709</span>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 rounded border border-amber/30 bg-ink/90 px-2.5 py-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-amber shadow-lg">
              take 01 · portfolio
            </div>
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
}
