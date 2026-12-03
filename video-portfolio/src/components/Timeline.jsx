import { useRef } from "react";
import {
  Maximize2,
  PanelRight,
  Pause,
  Play,
  SkipBack,
  SkipForward
} from "lucide-react";
import { formatShortTime, formatTimecode, withAlpha } from "../lib/format";

const tracks = [
  { id: "V3", height: 18 },
  { id: "V2", height: 18 },
  { id: "V1", height: 22 }
];

export function Timeline({
  slides,
  index,
  progress,
  isPlaying,
  globalProgress,
  elapsedTotal,
  totalDuration,
  onTogglePlay,
  onNext,
  onPrev,
  onGoTo,
  onSeekGlobal,
  onToggleInspector,
  inspectorOpen
}) {
  const areaRef = useRef(null);
  const dragRef = useRef(null);

  let accumulated = 0;
  const clips = slides.map((slide, clipIndex) => {
    const left = (accumulated / totalDuration) * 100;
    const width = (slide.duration / totalDuration) * 100;
    accumulated += slide.duration;
    return { ...slide, index: clipIndex, left, width };
  });

  const percentFromEvent = (clientX) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
  };

  const seek = (clientX) => {
    onSeekGlobal(percentFromEvent(clientX));
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType !== "touch") return;
    event.preventDefault();
    const wasPlaying = isPlaying;
    if (wasPlaying) onTogglePlay();
    dragRef.current = { pointerId: event.pointerId, wasPlaying };
    event.currentTarget.setPointerCapture(event.pointerId);
    seek(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    seek(event.clientX);
  };

  const endDrag = (event) => {
    if (!dragRef.current) return;
    const { pointerId, wasPlaying } = dragRef.current;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(pointerId)) {
      event.currentTarget.releasePointerCapture(pointerId);
    }
    if (wasPlaying) onTogglePlay();
  };

  return (
    <section
      data-no-nav
      className="safe-bottom relative z-40 shrink-0 border-t border-white/10 px-2 pb-2 pt-2 hud-blur sm:px-4"
      aria-label="Video timeline"
    >
      <div className="mb-2 flex items-center gap-2 border-b border-white/[0.07] pb-2 sm:gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous clip"
            data-cursor-label="PREV"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-white/55 transition hover:border-cyan/40 hover:text-cyan"
          >
            <SkipBack size={13} />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause reel" : "Play reel"}
            data-cursor-label={isPlaying ? "PAUSE" : "PLAY"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan text-ink shadow-cyan transition hover:bg-white"
          >
            {isPlaying ? (
              <Pause size={16} fill="currentColor" />
            ) : (
              <Play size={16} fill="currentColor" className="ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next clip"
            data-cursor-label="NEXT"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-white/55 transition hover:border-cyan/40 hover:text-cyan"
          >
            <SkipForward size={13} />
          </button>
        </div>

        <div className="flex min-w-0 items-baseline gap-2">
          <span className="font-mono text-[12px] font-medium tabular-nums tracking-tight text-cyan sm:text-[13px]">
            {formatTimecode(elapsedTotal)}
          </span>
          <span className="hidden font-mono text-[8px] tabular-nums text-white/25 sm:inline">
            / {formatTimecode(totalDuration)}
          </span>
        </div>

        <div className="ml-1 hidden min-w-0 items-center gap-2 xl:flex">
          <span className="h-3 w-px bg-white/10" />
          <span className="truncate font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">
            SEQ 01 · LIVE DEMO REEL
          </span>
        </div>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-white/25 md:inline">
            {Math.round(globalProgress)}% conformed
          </span>
          <button
            type="button"
            aria-label="Fit timeline"
            className="hidden h-7 w-7 items-center justify-center rounded border border-white/10 text-white/40 transition hover:border-white/30 hover:text-white sm:flex"
          >
            <Maximize2 size={11} />
          </button>
          <span className="rounded border border-white/10 px-1.5 py-1 font-mono text-[8px] text-white/35">
            100%
          </span>
          <button
            type="button"
            onClick={onToggleInspector}
            aria-label="Toggle inspector"
            aria-pressed={inspectorOpen}
            className={`flex h-7 w-7 items-center justify-center rounded border transition ${
              inspectorOpen
                ? "border-cyan/50 bg-cyan/10 text-cyan"
                : "border-white/10 text-white/45 hover:border-white/30 hover:text-white"
            }`}
          >
            <PanelRight size={11} />
          </button>
        </div>
      </div>

      <div className="flex gap-1.5 sm:gap-2">
        <div className="w-6 shrink-0 pt-4 sm:w-8">
          <div className="space-y-[2px]">
            {tracks.map((track) => (
              <div
                key={track.id}
                style={{ height: track.height }}
                className="flex items-center justify-end pr-0.5 font-mono text-[7px] text-white/25 sm:pr-1 sm:text-[8px]"
              >
                {track.id}
              </div>
            ))}
            <div className="flex h-4 items-center justify-end pr-0.5 font-mono text-[7px] text-white/25 sm:pr-1 sm:text-[8px]">
              A1
            </div>
          </div>
        </div>

        <div
          ref={areaRef}
          className="relative min-w-0 flex-1 touch-none select-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="relative h-4 border-b border-white/[0.08]">
            {Array.from({ length: 21 }).map((_, tick) => (
              <span
                key={tick}
                className="absolute bottom-0 w-px bg-white/10"
                style={{
                  left: `${tick * 5}%`,
                  height: tick % 4 === 0 ? "6px" : "3px"
                }}
              />
            ))}
            {Array.from({ length: 6 }).map((_, tick) => (
              <span
                key={`label-${tick}`}
                className="absolute top-0 font-mono text-[6px] tabular-nums text-white/20 sm:text-[7px]"
                style={{ left: `${tick * 20}%` }}
              >
                {formatShortTime((totalDuration * tick) / 5)}
              </span>
            ))}
          </div>

          <div className="mt-1 space-y-[2px]">
            {tracks.map((track) => (
              <div
                key={track.id}
                style={{ height: track.height }}
                className="relative overflow-hidden rounded-sm border border-white/[0.055] bg-white/[0.018] [background-image:repeating-linear-gradient(90deg,transparent,transparent_23px,rgba(255,255,255,0.035)_23px,rgba(255,255,255,0.035)_24px)]"
              >
                {clips
                  .filter((clip) => clip.track === track.id)
                  .map((clip) => {
                    const active = clip.index === index;
                    return (
                      <button
                        key={clip.id}
                        type="button"
                        title={clip.title}
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={() => onGoTo(clip.index)}
                        data-active={active}
                        data-cursor-label="CUT"
                        className="clip-block absolute inset-y-[1px] rounded-[2px] border border-white/15 text-left"
                        style={{
                          left: `${clip.left}%`,
                          width: `calc(${clip.width}% - 2px)`,
                          borderLeftColor: clip.accent,
                          borderLeftWidth: 2,
                          backgroundColor: withAlpha(
                            clip.accent,
                            active ? 0.16 : 0.065
                          ),
                          boxShadow: active
                            ? `0 0 18px ${withAlpha(clip.accent, 0.2)}`
                            : "none"
                        }}
                      >
                        {active && (
                          <span
                            className="absolute inset-y-0 left-0"
                            style={{
                              width: `${progress}%`,
                              backgroundColor: withAlpha(clip.accent, 0.22)
                            }}
                          />
                        )}
                        <span
                          className="relative z-10 block truncate px-1 font-mono text-[6px] uppercase tracking-[0.08em] text-white/70 sm:text-[7px]"
                          style={
                            active ? { color: clip.accent } : undefined
                          }
                        >
                          {clip.label}
                        </span>
                      </button>
                    );
                  })}
              </div>
            ))}

            <div className="relative h-4 overflow-hidden rounded-sm border border-magenta/20 bg-magenta/[0.045]">
              <div className="absolute inset-0 flex items-center gap-[1px] px-0.5 opacity-45">
                {Array.from({ length: 110 }).map((_, bar) => (
                  <span
                    key={bar}
                    className="h-full w-full rounded-full bg-magenta/60"
                    style={{
                      height: `${18 + Math.abs(Math.sin((bar + 1) * 0.73)) * 74}%`
                    }}
                  />
                ))}
              </div>
              <span className="absolute inset-0 flex items-center px-1.5 font-mono text-[6px] uppercase tracking-[0.14em] text-magenta/70 sm:text-[7px]">
                A1 · neural ambience
              </span>
            </div>
          </div>

          <div
            className="timeline-playhead"
            style={{ left: `${globalProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
