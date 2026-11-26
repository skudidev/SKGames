/**
 * Device & Input Capability Helpers for Device-Agnostic Gameplay
 * (Laptops, Desktops, Mobiles, Tablets, iPads).
 */

export function hasTouchScreen() {
  if (typeof window === "undefined") return false;
  return (
    "ontouchstart" in window ||
    (navigator && navigator.maxTouchPoints > 0) ||
    Boolean(window.matchMedia?.("(pointer: coarse)")?.matches)
  );
}

export function prefersTouchControls() {
  if (typeof window === "undefined") return false;
  const coarse = Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
  const smallViewport = window.innerWidth <= 1024;
  return coarse || (hasTouchScreen() && smallViewport);
}
