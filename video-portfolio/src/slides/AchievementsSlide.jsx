import { motion } from "framer-motion";
import { Award, BadgeCheck, Medal, Sparkles, Star, Trophy, Zap } from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { achievements } from "../data/portfolio";

const icons = [Trophy, Zap, Medal, Award, Star, BadgeCheck];

export function AchievementsSlide({ slide, index, total, reducedMotion }) {
  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="slide-scroll flex h-full flex-col pr-1">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="ui-label text-[8px] text-magenta/80">Signal boosters · 04</p>
            <h2 className="mt-1 font-display text-[clamp(1.8rem,4.6vw,3.4rem)] font-extrabold leading-none tracking-[-0.04em] text-white">
              Achieve<span className="text-magenta">ments</span>
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-white/30">
            <Sparkles size={10} className="text-amber/70" />
            <span className="font-mono text-[7px] uppercase tracking-[0.16em]">
              {achievements.length} highlights · 2025—26
            </span>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {achievements.map((achievement, itemIndex) => {
            const Icon = icons[itemIndex % icons.length];
            return (
              <motion.article
                key={achievement.title}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.06 + itemIndex * 0.06
                }}
                className="group panel relative overflow-hidden rounded-md p-3 transition hover:border-magenta/30"
              >
                <span className="absolute right-2 top-2 font-mono text-[7px] text-white/15">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded border border-amber/25 bg-amber/[0.08] text-amber transition group-hover:border-magenta/40 group-hover:text-magenta">
                    <Icon size={13} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-[12px] font-bold leading-tight text-white/85">
                      {achievement.title}
                    </h3>
                    <p className="truncate font-mono text-[6px] uppercase tracking-[0.1em] text-magenta/60">
                      {achievement.meta}
                    </p>
                  </div>
                </div>
                <p className="text-[9px] leading-4 text-white/40">
                  {achievement.description}
                </p>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-magenta to-transparent transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-2 rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <span className="h-1 w-1 animate-pulse rounded-full bg-cyan" />
          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/35">
            Next mission: more hackathons, deeper ML systems, better products.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
