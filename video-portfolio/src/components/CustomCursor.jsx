import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return undefined;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const position = { x: mouse.x, y: mouse.y };
    let hoverScale = 1;
    let pressed = false;
    let visible = false;
    let frame = 0;

    const setVisible = (next) => {
      visible = next;
      dot.style.opacity = next ? "1" : "0";
      ring.style.opacity = next ? "1" : "0";
      label.style.opacity = next && label.textContent ? "1" : "0";
    };

    const onMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!visible) setVisible(true);
    };

    const onOver = (event) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("a, button, [data-cursor]")
          : null;

      if (target) {
        hoverScale = 1.75;
        label.textContent = target.getAttribute("data-cursor-label") || "";
        label.style.opacity = label.textContent ? "1" : "0";
      } else {
        hoverScale = 1;
        label.textContent = "";
        label.style.opacity = "0";
      }
    };

    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const onLeave = () => setVisible(false);

    const loop = () => {
      position.x += (mouse.x - position.x) * 0.16;
      position.y += (mouse.y - position.y) * 0.16;

      const scale = (pressed ? 0.82 : 1) * hoverScale;

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      label.style.transform = `translate3d(${position.x + 18}px, ${
        position.y + 18
      }px, 0)`;

      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[120] hidden overflow-hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan opacity-0 shadow-cyan"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-cyan/70 opacity-0 mix-blend-screen transition-[border-color] duration-200"
        style={{ boxShadow: "0 0 18px rgba(0,240,255,0.24)" }}
      />
      <div
        ref={labelRef}
        className="absolute left-0 top-0 rounded-sm border border-white/10 bg-ink/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan opacity-0"
      />
    </div>
  );
}
