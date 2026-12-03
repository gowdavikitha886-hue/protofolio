import { Clapperboard, Download, Pause, Play, PanelRight } from "lucide-react";

const menus = ["File", "Edit", "Sequence", "Clip", "Export"];

export function TopBar({
  current,
  index,
  total,
  isPlaying,
  onTogglePlay,
  onToggleInspector,
  inspectorOpen,
  onExport,
  onHome
}) {
  return (
    <header
      data-no-nav
      className="safe-top relative z-40 flex h-[58px] shrink-0 items-center gap-2 border-b border-white/10 px-2.5 hud-blur sm:gap-3 sm:px-4"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="hidden gap-1.5 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>

        <button
          type="button"
          onClick={onHome}
          aria-label="Back to intro"
          data-cursor-label="HOME"
          className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cyan/25 bg-cyan/10 text-cyan transition hover:border-cyan/60 hover:bg-cyan/15"
        >
          <Clapperboard size={16} strokeWidth={1.8} />
        </button>

        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] font-medium tracking-[0.04em] text-white/85 sm:text-[11px]">
            VIKITHA_PORTFOLIO.prproj
          </p>
          <p className="truncate font-mono text-[8px] uppercase tracking-[0.18em] text-white/35 sm:text-[9px]">
            SEQ 01 · {current.label} · {String(index + 1).padStart(2, "0")}/
            {String(total).padStart(2, "0")}
          </p>
        </div>
      </div>

      <nav className="ml-2 hidden items-center gap-0.5 lg:flex" aria-label="Application menu">
        {menus.map((menu) => (
          <button
            key={menu}
            type="button"
            onClick={menu === "Export" ? onExport : undefined}
            className="rounded px-2.5 py-1.5 font-mono text-[10px] tracking-wide text-white/45 transition hover:bg-white/5 hover:text-white/85"
          >
            {menu}
          </button>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <div className="hidden items-center gap-2 rounded-sm border border-white/10 bg-white/[0.03] px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] sm:flex">
          <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#ff3b30]" />
          <span className="text-white/55">Live demo</span>
        </div>

        <div className="hidden items-center gap-2 rounded-sm border border-magenta/25 bg-magenta/5 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-magenta md:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-magenta" />
          REC
          <span className="text-white/30">00:{String(index + 1).padStart(2, "0")}</span>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause reel" : "Play reel"}
          data-cursor-label={isPlaying ? "PAUSE" : "PLAY"}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-cyan/40 hover:text-cyan sm:hidden"
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <button
          type="button"
          onClick={onExport}
          aria-label="Jump to contact and export"
          data-cursor-label="EXPORT"
          className="hidden h-8 items-center gap-1.5 rounded-md border border-amber/30 bg-amber/10 px-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-amber transition hover:border-amber/60 hover:bg-amber/15 sm:flex"
        >
          <Download size={12} />
          Export
        </button>

        <button
          type="button"
          onClick={onToggleInspector}
          aria-label="Toggle inspector"
          aria-pressed={inspectorOpen}
          data-cursor-label={inspectorOpen ? "CLOSE" : "INSPECT"}
          className={`flex h-8 w-8 items-center justify-center rounded-md border transition ${
            inspectorOpen
              ? "border-cyan/60 bg-cyan/15 text-cyan"
              : "border-white/10 bg-white/[0.03] text-white/60 hover:border-cyan/40 hover:text-cyan"
          }`}
        >
          <PanelRight size={15} />
        </button>
      </div>
    </header>
  );
}
