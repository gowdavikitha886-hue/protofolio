import { Activity, Radio } from "lucide-react";
import { transitionLabels } from "./transitions/slideTransitions";
import { formatTimecode } from "../lib/format";

export function NowPlaying({ slide, index, total, isPlaying, elapsedTotal }) {
  return (
    <div className="pointer-events-none absolute right-4 top-4 z-30 hidden w-[224px] md:block">
      <div className="rounded-md border border-white/10 bg-ink/55 p-2.5 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-magenta">
            <Radio size={10} />
            now playing
          </div>
          <span className="font-mono text-[8px] text-white/35">
            {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="py-2">
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-white/85">
            {slide.label}
          </p>
          <p className="mt-0.5 truncate font-mono text-[8px] uppercase tracking-[0.12em] text-cyan/65">
            FX · {transitionLabels[slide.transition] || "CUT"}
          </p>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="flex h-5 items-end gap-[2px]">
            {Array.from({ length: 22 }).map((_, bar) => (
              <span
                key={bar}
                className={`wave-bar w-[2px] rounded-full ${
                  isPlaying ? "bg-cyan/70" : "bg-white/15"
                }`}
                style={{
                  height: `${30 + Math.abs(Math.sin((bar + 1) * 1.7)) * 70}%`
                }}
              />
            ))}
          </div>
          <div className="text-right font-mono text-[7px] uppercase leading-4 tracking-[0.1em] text-white/30">
            <p>1080p · 24fps</p>
            <p>{formatTimecode(elapsedTotal)}</p>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[7px] uppercase tracking-[0.12em] text-white/30">
          <span className="flex items-center gap-1 text-cyan/55">
            <Activity size={8} />
            buffer ok
          </span>
          <span>{slide.track || "V1"} · REC.709</span>
        </div>
      </div>
    </div>
  );
}
