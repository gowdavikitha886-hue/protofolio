import { useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function Magnetic({
  children,
  className = "",
  strength = 14,
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (event) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 2;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      {...props}
    >
      {children}
    </span>
  );
}
