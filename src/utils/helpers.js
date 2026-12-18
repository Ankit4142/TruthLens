export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

export function getRatingColor(score) {
  if (score <= 3) return "#00ff88";
  if (score <= 6) return "#ffcc00";
  return "#ff4444";
}

export function getRatingLabel(score) {
  if (score <= 2) return "Likely Real";
  if (score <= 4) return "Probably Real";
  if (score <= 6) return "Uncertain";
  if (score <= 8) return "Likely AI";
  return "Almost Certainly AI";
}
