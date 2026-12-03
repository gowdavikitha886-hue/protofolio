import { motion } from "framer-motion";
import {
  BookOpen,
  Boxes,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles
} from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { profile, stats } from "../data/portfolio";

const quickFacts = [
  { icon: MapPin, label: "Based in", value: "Bengaluru, India" },
  {
    icon: GraduationCap,
    label: "Studying",
    value: "B.E. AIML · 2023—Present"
  },
  { icon: Cpu, label: "Focus", value: "AI/ML + full-stack" },
  { icon: Sparkles, label: "Status", value: "Open to internships" }
];

export function AboutSlide({ slide, index, total, reducedMotion }) {
  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="slide-scroll grid h-full gap-4 pr-1 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
        <div>
          <p className="ui-label text-[8px] text-magenta/80">The story · 01</p>
          <h2 className="mt-2 font-display text-[clamp(1.9rem,4.8vw,3.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-white">
            Cut from curiosity.
            <span className="block text-magenta">Coded for impact.</span>
          </h2>

          <div className="mt-4 max-w-xl space-y-2.5 text-[11px] leading-5 text-white/55 sm:text-xs sm:leading-6">
            <p>
              I&apos;m Vikitha, an Artificial Intelligence & Machine Learning
              student in Bengaluru who likes turning messy problems into clean,
              useful products.
            </p>
            <p>
              My work sits between models and interfaces: ML predictors,
              full-stack web apps, design systems and usability studies. I care
              about the whole cut — not just the algorithm, but how it feels to
              use.
            </p>
            <p className="border-l border-cyan/40 pl-3 text-white/70">
              Currently building with Python, React and Node, while exploring
              speech, NLP and practical AI products.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-2"
              >
                <p className="font-display text-lg font-bold text-white">
                  {stat.value}
                  <span className="text-cyan">{stat.suffix}</span>
                </p>
                <p className="font-mono text-[7px] uppercase leading-3 tracking-[0.12em] text-white/30">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="grid gap-3"
        >
          <div className="panel rounded-lg p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-cyan">
                currently
              </span>
              <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white/30">
                <span className="h-1 w-1 animate-pulse rounded-full bg-cyan" />
                live
              </span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {quickFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="flex items-start gap-2 rounded border border-white/[0.06] bg-white/[0.02] p-2"
                  >
                    <Icon size={12} className="mt-0.5 shrink-0 text-magenta/80" />
                    <div>
                      <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/30">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-4 text-white/70">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0b0b11] p-3.5">
            <span className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-cyan via-magenta to-amber" />
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
              <span className="ml-1 font-mono text-[7px] uppercase tracking-[0.16em] text-white/25">
                vikitha.config.js
              </span>
            </div>
            <pre className="overflow-x-auto font-mono text-[9px] leading-5 text-white/55 sm:text-[10px]">
              <code>
                <span className="text-magenta">const</span>{" "}
                <span className="text-cyan">vikitha</span> = {"{"}
                {"\n"}  focus: <span className="text-amber">&quot;AI + interfaces&quot;</span>,
                {"\n"}  stack: <span className="text-amber">&quot;Python / React / Node&quot;</span>,
                {"\n"}  next: <span className="text-amber">&quot;ship something useful&quot;</span>,
                {"\n"}  email: <span className="text-amber">&quot;{profile.email}&quot;</span>
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>

          <div className="flex items-center gap-2 rounded-md border border-amber/20 bg-amber/[0.05] px-3 py-2">
            <Boxes size={13} className="text-amber/80" />
            <p className="text-[10px] leading-4 text-white/50">
              <span className="text-amber/90">Now:</span> deep-diving into model
              evaluation, product thinking and accessible UI.
            </p>
            <BookOpen size={12} className="ml-auto shrink-0 text-white/20" />
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
}
