import { motion } from "framer-motion";
import { Cpu, Layers, Server, Wrench } from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { skills } from "../data/portfolio";

const groupIcons = {
  "AI / ML": Cpu,
  Frontend: Layers,
  "Backend & Data": Server,
  "Tools & Design": Wrench
};

const toneMap = {
  cyan: "#00f0ff",
  magenta: "#ff2e93",
  amber: "#ffb800"
};

export function SkillsSlide({ slide, index, total, reducedMotion }) {
  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="slide-scroll flex h-full flex-col pr-1">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="ui-label text-[8px] text-amber/80">Signal chain · 02</p>
            <h2 className="mt-1 font-display text-[clamp(1.8rem,4.6vw,3.4rem)] font-extrabold leading-none tracking-[-0.04em] text-white">
              Skill <span className="text-amber">stack</span>
            </h2>
          </div>
          <p className="max-w-xs text-[10px] leading-4 text-white/35">
            The tools I reach for when turning an idea into a working cut.
          </p>
        </div>

        <div className="grid flex-1 gap-2.5 sm:grid-cols-2">
          {skills.map((group, groupIndex) => {
            const Icon = groupIcons[group.group] || Cpu;
            const color = toneMap[group.tone] || slide.accent;
            return (
              <motion.div
                key={group.group}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 + groupIndex * 0.09 }}
                className="panel relative overflow-hidden rounded-md p-3"
              >
                <span
                  className="absolute inset-x-0 top-0 h-px"
                  style={{
                    background: `linear-gradient(90deg, ${color}, transparent)`
                  }}
                />
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded border"
                      style={{
                        borderColor: `${color}44`,
                        backgroundColor: `${color}12`,
                        color
                      }}
                    >
                      <Icon size={12} />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/75">
                        {group.group}
                      </p>
                      <p className="font-mono text-[6px] uppercase tracking-[0.16em] text-white/25">
                        channel {String(groupIndex + 1).padStart(2, "0")}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[7px] text-white/20">
                    {group.items.length} nodes
                  </span>
                </div>

                <div className="space-y-1.5">
                  {group.items.map((item, itemIndex) => (
                    <div key={item.name}>
                      <div className="mb-0.5 flex items-center justify-between font-mono text-[8px]">
                        <span className="text-white/45">{item.name}</span>
                        <span className="tabular-nums text-white/25">
                          {item.level}
                        </span>
                      </div>
                      <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${color}88, ${color})`
                          }}
                          initial={{ width: reducedMotion ? `${item.level}%` : 0 }}
                          animate={{ width: `${item.level}%` }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.7,
                            delay: reducedMotion ? 0 : 0.1 + itemIndex * 0.04
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-2 overflow-hidden rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <span className="shrink-0 font-mono text-[7px] uppercase tracking-[0.16em] text-cyan/60">
            also in the kit
          </span>
          <div className="flex min-w-0 gap-1.5 overflow-hidden">
            {[
              "Speech Recognition",
              "Prompt Engineering",
              "OpenCV",
              "Framer Motion",
              "Figma",
              "Git",
              "REST",
              "UX Research"
            ].map((tech) => (
              <span
                key={tech}
                className="shrink-0 rounded-sm border border-white/10 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.08em] text-white/35"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
