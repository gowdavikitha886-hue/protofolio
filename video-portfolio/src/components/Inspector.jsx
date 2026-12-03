import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Download,
  ExternalLink,
  Film,
  Github,
  Mail,
  MapPin,
  X
} from "lucide-react";
import { profile } from "../data/portfolio";
import { transitionLabels } from "./transitions/slideTransitions";
import { withAlpha } from "../lib/format";

const effectRows = ["Film grain", "Scanlines", "Chromatic glow", "Neural particles"];
const swatches = ["#00f0ff", "#ff2e93", "#ffb800", "#f5f5fa"];

export function Inspector({ open, onClose, slide, index, total }) {
  const project = slide.kind === "project" ? slide.project : null;
  const rows = [
    ["Clip", slide.title],
    ["Track", slide.track || "V1"],
    ["Duration", `${slide.duration.toFixed(1)} sec`],
    ["Transition", transitionLabels[slide.transition] || "CUT"],
    ["Format", "1080p · 24 fps"],
    ["Colour", "REC.709"],
    ["Position", `${index + 1} / ${total}`]
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close inspector"
            className="absolute inset-0 z-20 bg-black/50 backdrop-blur-[2px] sm:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            data-no-nav
            className="absolute bottom-0 right-0 top-0 z-30 flex w-full flex-col border-l border-white/10 bg-[#0d0d13]/95 backdrop-blur-xl sm:w-[330px]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Clip inspector"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <Film size={14} className="text-cyan" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan">
                    Inspector
                  </p>
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                    clip properties
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inspector"
                data-cursor-label="CLOSE"
                className="flex h-7 w-7 items-center justify-center rounded border border-white/10 text-white/50 transition hover:border-white/30 hover:text-white"
              >
                <X size={13} />
              </button>
            </div>

            <div className="inspector-scroll flex-1 overflow-y-auto px-4 py-4">
              <div
                className="relative mb-4 overflow-hidden rounded-md border border-white/10"
                style={{
                  background: `linear-gradient(135deg, ${withAlpha(
                    slide.accent,
                    0.18
                  )}, rgba(8,8,13,0.9))`
                }}
              >
                <div className="flex items-center justify-between px-3 py-2.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/45">
                    SEQ 01 / {slide.track || "V1"}
                  </span>
                  <span
                    className="font-mono text-[8px] uppercase tracking-[0.18em]"
                    style={{ color: slide.accent }}
                  >
                    online
                  </span>
                </div>
                <div className="px-3 pb-3">
                  <p className="font-display text-lg font-bold leading-tight text-white">
                    {slide.title}
                  </p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                    {slide.kind} · {slide.duration}s
                  </p>
                </div>
                <div className="flex h-1">
                  <span
                    className="flex-1"
                    style={{ backgroundColor: slide.accent }}
                  />
                  <span className="flex-1 bg-magenta/40" />
                  <span className="flex-1 bg-white/10" />
                </div>
              </div>

              <section className="mb-5">
                <h3 className="mb-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                  Clip properties
                </h3>
                <div className="space-y-1.5">
                  {rows.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-start justify-between gap-3 border-b border-white/[0.055] pb-1.5 font-mono text-[9px]"
                    >
                      <span className="text-white/35">{label}</span>
                      <span className="max-w-[62%] text-right leading-4 text-white/75">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {project && (
                <section className="mb-5">
                  <div className="project-preview mb-2 aspect-video rounded-md border border-white/10">
                    <img src={project.image} alt="" />
                  </div>
                  <p className="text-[11px] leading-5 text-white/55">
                    {project.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-white/10 bg-white/[0.035] px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-white/45"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor-label="OPEN"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded border border-white/10 bg-white/[0.04] px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/70 transition hover:border-cyan/40 hover:text-cyan"
                    >
                      <Github size={10} />
                      Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor-label="OPEN"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded border border-cyan/20 bg-cyan/5 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-cyan/80 transition hover:border-cyan/50"
                    >
                      <ExternalLink size={10} />
                      Demo
                    </a>
                  </div>
                </section>
              )}

              {slide.kind === "contact" && (
                <section className="mb-5 space-y-2">
                  <h3 className="mb-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                    Contact
                  </h3>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 font-mono text-[9px] text-white/60 transition hover:text-cyan"
                  >
                    <Mail size={11} className="text-cyan/70" />
                    {profile.email}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 font-mono text-[9px] text-white/60 transition hover:text-cyan"
                  >
                    <ExternalLink size={11} className="text-magenta/70" />
                    LinkedIn profile
                  </a>
                  <p className="flex items-center gap-2 font-mono text-[9px] text-white/45">
                    <MapPin size={11} className="text-amber/70" />
                    {profile.location}
                  </p>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="mt-2 flex items-center justify-center gap-1.5 rounded border border-amber/30 bg-amber/10 px-2 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-amber transition hover:border-amber/60"
                  >
                    <Download size={10} />
                    Download resume
                  </a>
                </section>
              )}

              {!project && slide.kind !== "contact" && (
                <section className="mb-5">
                  <h3 className="mb-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                    Source
                  </h3>
                  <p className="text-[11px] leading-5 text-white/50">
                    {slide.kind === "intro" &&
                      "Opening title card for the live AI/ML portfolio reel."}
                    {slide.kind === "about" &&
                      "Story clip introducing Vikitha, her focus and what she is building."}
                    {slide.kind === "skills" &&
                      "Skill stack clip — machine learning, frontend, backend and tools."}
                    {slide.kind === "experience" &&
                      "Journey clip covering the AIML internship and academic path."}
                    {slide.kind === "achievements" &&
                      "Achievement montage covering hackathons and certifications."}
                  </p>
                </section>
              )}

              <section className="mb-5">
                <h3 className="mb-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                  Colour grade
                </h3>
                <div className="flex gap-1.5">
                  {swatches.map((swatch) => (
                    <span
                      key={swatch}
                      title={swatch}
                      className="h-6 flex-1 rounded-sm border border-white/15"
                      style={{ backgroundColor: swatch }}
                    />
                  ))}
                </div>
                <p className="mt-1.5 font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                  Cinematic teal · magenta · amber
                </p>
              </section>

              <section>
                <h3 className="mb-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                  Effects
                </h3>
                <div className="space-y-1">
                  {effectRows.map((effect) => (
                    <div
                      key={effect}
                      className="flex items-center justify-between rounded-sm border border-white/[0.06] bg-white/[0.02] px-2 py-1.5 font-mono text-[8px]"
                    >
                      <span className="text-white/50">{effect}</span>
                      <span className="flex items-center gap-1 text-cyan/65">
                        <Check size={9} />
                        ON
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
