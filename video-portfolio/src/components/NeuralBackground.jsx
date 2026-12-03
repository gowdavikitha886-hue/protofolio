import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const parseColor = (hex) => {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
      : clean;
  const value = Number.parseInt(full, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255
  };
};

export function NeuralBackground({ accent = "#00f0ff" }) {
  const canvasRef = useRef(null);
  const accentRef = useRef(accent);
  const drawRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    accentRef.current = accent;
    if (reducedMotion) drawRef.current?.();
  }, [accent, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    let frame = 0;
    let last = performance.now();
    const mouse = { x: -9999, y: -9999 };

    const createNodes = () => {
      const count = Math.min(92, Math.max(26, Math.floor(width / 22)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        radius: Math.random() * 1.6 + 0.7,
        phase: Math.random() * Math.PI * 2
      }));
    };

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
      if (reducedMotion) render(0);
    };

    const render = (now) => {
      context.clearRect(0, 0, width, height);

      const { r, g, b } = parseColor(accentRef.current);
      const glow = context.createRadialGradient(
        width * 0.62,
        height * 0.34,
        0,
        width * 0.62,
        height * 0.34,
        Math.max(width, height) * 0.62
      );
      glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.075)`);
      glow.addColorStop(0.45, `rgba(255, 46, 147, 0.025)`);
      glow.addColorStop(1, "rgba(10, 10, 15, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 128) continue;

          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(${r}, ${g}, ${b}, ${
            (1 - distance / 128) * 0.18
          })`;
          context.lineWidth = 0.6;
          context.stroke();
        }
      }

      for (const node of nodes) {
        const pulse = 0.55 + Math.sin(now * 0.0012 + node.phase) * 0.35;
        context.beginPath();
        context.arc(node.x, node.y, node.radius * (1 + pulse * 0.3), 0, Math.PI * 2);
        context.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.25 + pulse * 0.4})`;
        context.fill();

        if (pulse > 0.8) {
          context.beginPath();
          context.arc(node.x, node.y, node.radius + 4, 0, Math.PI * 2);
          context.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.08)`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }
    };

    const animate = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      for (const node of nodes) {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const distance = Math.hypot(dx, dy);

        if (distance < 150 && distance > 0.1) {
          node.x += (dx / distance) * 22 * dt;
          node.y += (dy / distance) * 22 * dt;
        }

        node.x += node.vx * dt;
        node.y += node.vy * dt;

        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      }

      render(now);
      frame = requestAnimationFrame(animate);
    };

    const onPointerMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    setup();
    drawRef.current = () => render(performance.now());

    if (!reducedMotion) {
      frame = requestAnimationFrame(animate);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    window.addEventListener("resize", setup);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", setup);
    };
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_30%,rgba(0,240,255,0.055),transparent_38%),radial-gradient(circle_at_18%_76%,rgba(255,46,147,0.045),transparent_42%),linear-gradient(180deg,#08080d_0%,#0a0a0f_55%,#07070b_100%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
