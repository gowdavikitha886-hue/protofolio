import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { experience } from "../data/portfolio";

export function ExperienceSlide({ slide, index, total, reducedMotion }) {
  const work = experience.slice(0, 2);
  const education = experience.slice(2);

  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="slide-scroll flex h-full flex-col pr-1">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="ui-label text-[8px] text-cyan/80">Journey · 03</p>
            <h2 className="mt-1 font-display text-[clamp(1.8rem,4.6vw,3.4rem)] font-extrabold leading-none tracking-[-0.04em] text-white">
              Journey &amp; <span className="text-cyan">education</span>
            </h2>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-cyan/20 bg-cyan/[0.05] px-2.5 py-1">
            <Sparkles size={9} className="text-cyan" />
            <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-cyan/70">
              still rolling
            </span>
          </div>
        </div>

        <div className="grid flex-1 gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-7">
          <div>
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">
              <Briefcase size={10} className="text-magenta/70" />
              Experience
            </div>
            <div className="relative space-y-3 border-l border-white/10 pl-4">
              {work.map((item, itemIndex) => (
                <motion.div
                  key={item.role}
                  initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 + itemIndex * 0.1 }}
                  className="relative rounded-md border border-white/[0.07] bg-white/[0.02] p-3"
                >
                  <span className="absolute -left-[21px] top-4 h-2 w-2 rounded-full border border-magenta/70 bg-ink">
                    <span className="absolute inset-0.5 rounded-full bg-magenta" />
                  </span>
                  <div className="flex flex-wrap items-start justify-between gap-1">
                    <div>
                      <p className="font-display text-sm font-bold leading-tight text-white">
                        {item.role}
                      </p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-magenta/75">
                        {item.org}
                      </p>
                    </div>
                    <span className="rounded-sm border border-white/10 px-1.5 py-0.5 font-mono text-[7px] text-white/40">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] leading-4 text-white/45">
                    {item.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-white/[0.04] px-1 py-0.5 font-mono text-[6px] uppercase tracking-[0.08em] text-white/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">
              <GraduationCap size={11} className="text-cyan/70" />
              Education
            </div>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="panel rounded-lg p-3"
            >
              <div className="space-y-3">
                {education.map((item, itemIndex) => (
                  <div
                    key={item.role}
                    className={`${
                      itemIndex > 0 ? "border-t border-white/[0.07] pt-2.5" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[10px] font-semibold leading-4 text-white/75 sm:text-[11px]">
                        {item.role}
                      </p>
                      <span className="shrink-0 font-mono text-[7px] text-cyan/50">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-white/30">
                      {item.org}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-start gap-2 rounded border border-amber/20 bg-amber/[0.05] p-2">
                <MapPin size={11} className="mt-0.5 shrink-0 text-amber/70" />
                <p className="text-[9px] leading-4 text-white/45">
                  Bengaluru, India — studying, building and joining hackathons
                  across the city and online.
                </p>
              </div>
            </motion.div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-2.5">
                <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/25">
                  Internship
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-white">
                  AIML
                </p>
                <p className="font-mono text-[7px] text-cyan/60">2026 · certified</p>
              </div>
              <div className="rounded-md border border-white/[0.07] bg-white/[0.02] p-2.5">
                <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/25">
                  Mode
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-white">
                  Remote + on-ground
                </p>
                <p className="font-mono text-[7px] text-magenta/60">open to more</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
