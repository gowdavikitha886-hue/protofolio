import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Download,
  FileVideo,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RotateCcw
} from "lucide-react";
import { SlideShell } from "../components/SlideShell";
import { profile } from "../data/portfolio";

const exportRows = [
  { label: "Format", value: "H.264 · MP4" },
  { label: "Resolution", value: "3840 × 2160" },
  { label: "Frame rate", value: "24 fps" },
  { label: "Colour", value: "REC.709" },
  { label: "Audio", value: "AAC · stereo" }
];

export function ContactSlide({ slide, index, total, onRestart, reducedMotion }) {
  return (
    <SlideShell slide={slide} index={index} total={total}>
      <div className="slide-scroll grid h-full gap-4 pr-1 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
        <div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/[0.06] px-2.5 py-1"
          >
            <Check size={10} className="text-cyan" />
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cyan/75">
              Export complete
            </span>
          </motion.div>

          <h2 className="mt-3 font-display text-[clamp(2rem,5.6vw,4.4rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-white">
            Let&apos;s build
            <span className="block text-amber">something intelligent.</span>
          </h2>

          <p className="mt-3 max-w-lg text-[11px] leading-5 text-white/50 sm:text-xs sm:leading-6">
            I&apos;m looking for internships, collaborations and teams working on
            useful AI products. If you have a problem worth solving, let&apos;s
            cut it together.
          </p>

          <div className="mt-4 space-y-1.5">
            <a
              href={`mailto:${profile.email}`}
              data-cursor-label="EMAIL"
              className="group flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 transition hover:border-cyan/40 hover:bg-cyan/[0.05]"
            >
              <span className="flex items-center gap-2.5">
                <Mail size={13} className="text-cyan/75" />
                <span>
                  <span className="block font-mono text-[7px] uppercase tracking-[0.16em] text-white/25">
                    Email
                  </span>
                  <span className="block text-[10px] text-white/70">
                    {profile.email}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                size={12}
                className="text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
              />
            </a>

            <div className="grid gap-1.5 sm:grid-cols-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="GITHUB"
                className="group flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 transition hover:border-magenta/40 hover:bg-magenta/[0.04]"
              >
                <span className="flex items-center gap-2">
                  <Github size={12} className="text-magenta/70" />
                  <span>
                    <span className="block font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                      GitHub
                    </span>
                    <span className="block text-[9px] text-white/60">
                      gowdavikitha886-hue
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={11}
                  className="text-white/20 transition group-hover:text-magenta"
                />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="LINKEDIN"
                className="group flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 transition hover:border-cyan/40 hover:bg-cyan/[0.05]"
              >
                <span className="flex items-center gap-2">
                  <Linkedin size={12} className="text-cyan/70" />
                  <span>
                    <span className="block font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                      LinkedIn
                    </span>
                    <span className="block text-[9px] text-white/60">
                      vikitha-gowda
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={11}
                  className="text-white/20 transition group-hover:text-cyan"
                />
              </a>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={profile.resumeUrl}
              download
              data-cursor-label="RESUME"
              className="flex items-center gap-1.5 rounded-md bg-amber px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-white"
            >
              <Download size={11} />
              Download resume
            </a>
            <a
              href={`mailto:${profile.email}?subject=Let%27s%20build%20something`}
              data-cursor-label="SAY HI"
              className="flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-white/60 transition hover:border-cyan/40 hover:text-cyan"
            >
              <Mail size={11} />
              Say hello
            </a>
            <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white/25">
              <MapPin size={9} className="text-amber/60" />
              {profile.location}
            </span>
          </div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="relative min-w-0"
        >
          <div className="panel relative overflow-hidden rounded-lg p-3.5">
            <span className="absolute right-0 top-0 h-24 w-24 bg-[radial-gradient(circle_at_top_right,rgba(255,184,0,0.16),transparent_65%)]" />

            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded border border-amber/25 bg-amber/[0.08] text-amber">
                  <FileVideo size={13} />
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/60">
                    AI_ML_REEL_FINAL.mp4
                  </p>
                  <p className="font-mono text-[6px] uppercase tracking-[0.14em] text-white/25">
                    sequence 01 · master
                  </p>
                </div>
              </div>
              <span className="rounded-sm border border-cyan/25 bg-cyan/[0.06] px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.12em] text-cyan/70">
                ready
              </span>
            </div>

            <div className="relative mb-3 overflow-hidden rounded-md border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(0,240,255,0.14),transparent_60%),#0b0b11] px-3 py-4">
              <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.14em] text-white/25">
                <span>final cut</span>
                <span>00:01:38:00</span>
              </div>
              <div className="mt-2 flex h-10 items-center gap-[2px]">
                {Array.from({ length: 56 }).map((_, bar) => (
                  <span
                    key={bar}
                    className="flex-1 rounded-full bg-gradient-to-t from-cyan/30 to-amber/70"
                    style={{
                      height: `${18 + Math.abs(Math.sin((bar + 1) * 0.61)) * 80}%`
                    }}
                  />
                ))}
              </div>
              <div className="mt-1 flex justify-between font-mono text-[6px] uppercase tracking-[0.12em] text-white/20">
                <span>in</span>
                <span>neural ambience</span>
                <span>out</span>
              </div>
            </div>

            <div className="mb-1 flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.14em]">
              <span className="text-white/30">rendering</span>
              <span className="text-cyan">100%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan via-amber to-magenta"
                initial={{ width: reducedMotion ? "100%" : 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: reducedMotion ? 0 : 1.1,
                  delay: reducedMotion ? 0 : 0.2,
                  ease: [0.22, 1, 0.36, 1]
                }}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
              {exportRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between border-b border-white/[0.055] pb-1 font-mono text-[7px]"
                >
                  <span className="text-white/25">{row.label}</span>
                  <span className="text-white/55">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between rounded border border-cyan/20 bg-cyan/[0.05] px-2.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-cyan/70">
                  master delivered
                </span>
              </div>
              <span className="font-mono text-[7px] text-white/25">24.8 MB</span>
            </div>

            <button
              type="button"
              onClick={onRestart}
              data-cursor-label="REPLAY"
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded border border-white/10 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/45 transition hover:border-white/25 hover:text-white/80"
            >
              <RotateCcw size={10} />
              Replay the reel
            </button>
          </div>

          <p className="mt-2 text-center font-mono text-[7px] uppercase tracking-[0.16em] text-white/20">
            Made with intent · Bengaluru, India
          </p>
        </motion.div>
      </div>
    </SlideShell>
  );
}
