export const pad = (value, length = 2) =>
  String(Math.max(0, Math.floor(value))).padStart(length, "0");

export const formatTimecode = (seconds = 0, fps = 24) => {
  const safe = Math.max(0, seconds);
  const whole = Math.floor(safe);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const secs = whole % 60;
  const frames = Math.floor((safe - whole) * fps);

  return `${pad(hours)}:${pad(minutes)}:${pad(secs)}:${pad(frames)}`;
};

export const formatShortTime = (seconds = 0) => {
  const whole = Math.round(Math.max(0, seconds));
  return `${Math.floor(whole / 60)}:${pad(whole % 60)}`;
};

export const withAlpha = (hex, alpha = 1) => {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
      : clean;

  const value = Number.parseInt(full, 16);
  if (Number.isNaN(value)) return `rgba(0, 240, 255, ${alpha})`;

  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
