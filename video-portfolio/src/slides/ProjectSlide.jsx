import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Layers, Play } from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { withAlpha } from "../lib/format";

export function ProjectSlide({ slide, index, total, reducedMotion }) {
  const project = slide.project;
  const number = String(index).padStart(2, "0");

  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="slide-scroll grid h-full gap-4 pr-1 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <div
            className="project-preview group relative aspect-video max-h-[40vh] rounded-lg border border-white/10"
            style={{ boxShadow: `0 24px 70px ${withAlpha(slide.accent, 0.08)}` }}
          >
            <img src={project.image} alt={`${project.title} preview`} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <span className="absolute left-3 top-2.5 font-mono text-[8px] uppercase tracking-[0.2em] text-white/45">
              P{number} / {project.year}
            </span>
            <span
              className="absolute right-3 top-2.5 flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.14em]"
              style={{
                borderColor: withAlpha(slide.accent, 0.3),
                color: slide.accent,
                backgroundColor: withAlpha(slide.accent, 0.08)
              }}
            >
              <Play size={8} fill="currentColor" />
              preview
            </span>
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
              <p className="font-display text-sm font-bold text-white/85 sm:text-base">
                {project.short}
              </p>
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/35">
                click to open
              </span>
            </div>
            <span className="crop-mark crop-mark--tl" />
            <span className="crop-mark crop-mark--br" />
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-white/10 bg-white/[0.03] px-1.5 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="min-w-0"
        >
          <div className="mb-2 flex items-center gap-2">
            <span
              className="h-px w-6"
              style={{ backgroundColor: slide.accent }}
            />
            <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-white/35">
              Case study · {number}
            </p>
          </div>

          <h2 className="font-display text-[clamp(1.8rem,4.6vw,3.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-white">
            {project.title}
          </h2>

          <p className="mt-3 max-w-lg text-[11px] leading-5 text-white/50 sm:text-xs sm:leading-6">
            {project.description}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-white/10 py-2.5">
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                Role
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-white/65">
                Build + ship
              </p>
            </div>
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                Year
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-white/65">
                {project.year}
              </p>
            </div>
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                Track
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-white/65">
                {slide.track}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="CODE"
              className="group flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-white/70 transition hover:border-cyan/50 hover:text-cyan"
            >
              <Github size={11} />
              View code
              <ArrowUpRight
                size={10}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="DEMO"
              className="flex items-center gap-2 rounded-md border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] transition hover:brightness-125"
              style={{
                borderColor: withAlpha(slide.accent, 0.35),
                color: slide.accent,
                backgroundColor: withAlpha(slide.accent, 0.07)
              }}
            >
              <ExternalLink size={11} />
              Live demo
            </a>
            <span className="ml-auto hidden items-center gap-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white/20 sm:flex">
              <Layers size={9} />
              next cut ready
            </span>
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
}
