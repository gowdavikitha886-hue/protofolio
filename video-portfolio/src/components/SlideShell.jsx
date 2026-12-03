import { pad } from "../lib/format";

export function SlideShell({ slide, index, total, children, className = "" }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden px-4 pb-3 pt-5 sm:px-7 sm:pt-6 lg:px-12 ${className}`}
    >
      <span className="crop-mark crop-mark--tl hidden sm:block" />
      <span className="crop-mark crop-mark--tr hidden sm:block" />
      <span className="crop-mark crop-mark--bl hidden sm:block" />
      <span className="crop-mark crop-mark--br hidden sm:block" />

      <div className="mb-3 flex shrink-0 items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="h-px w-7 sm:w-10"
            style={{ backgroundColor: slide.accent }}
          />
          <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-white/35 sm:text-[9px]">
            SEQ {pad(index + 1)}
          </span>
          <span
            className="font-mono text-[8px] uppercase tracking-[0.2em] sm:text-[9px]"
            style={{ color: slide.accent }}
          >
            {slide.label}
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/25 sm:text-[9px]">
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>

      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}
