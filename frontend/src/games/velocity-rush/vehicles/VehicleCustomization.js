/**
 * Vehicle Customization options, presets, and cosmetic unlock gating.
 * Pure JS module (safe for Node tests).
 */

import { getVehicleSpec } from "./VehicleRegistry.js";

export const PAINT_SWATCHES = [
  { id: "red", name: "Velocity Red", hex: "#ef4444", rewardId: null },
  { id: "sky", name: "Sky Surge", hex: "#0ea5e9", rewardId: null },
  { id: "amber", name: "Solar Amber", hex: "#f59e0b", rewardId: null },
  { id: "green", name: "Emerald Volt", hex: "#22c55e", rewardId: null },
  { id: "violet", name: "Royal Violet", hex: "#8b5cf6", rewardId: null },
  { id: "coral", name: "Sunset Coral", hex: "#f97316", rewardId: null },
  { id: "pearl", name: "Arctic Pearl", hex: "#f8fafc", rewardId: null },
  { id: "slate", name: "Midnight Slate", hex: "#1e293b", rewardId: null },
  { id: "magenta", name: "Magenta Flash", hex: "#ec4899", rewardId: null },
  { id: "gold", name: "Solar Gold", hex: "#eab308", rewardId: "paint-gold" },
  { id: "aurora", name: "Aurora Teal", hex: "#14b8a6", rewardId: "paint-aurora" }
];

export const PAINT_FINISHES = [
  { id: "metallic", label: "Metallic" },
  { id: "gloss", label: "Gloss" },
  { id: "pearl", label: "Pearl" },
  { id: "matte", label: "Matte" }
];

export const STRIPE_STYLES = [
  { id: "none", label: "None" },
  { id: "twin", label: "Twin Racing" },
  { id: "center", label: "Center Bold" },
  { id: "side-flash", label: "Side Flash" },
  { id: "chevron", label: "Aero Chevron" }
];

export const RIM_STYLES = [
  { id: "5-spoke", label: "5-Spoke Alloy", rewardId: null },
  { id: "turbine", label: "Turbine Blades", rewardId: null },
  { id: "mesh", label: "Sport Mesh", rewardId: null },
  { id: "rally", label: "Rally Star", rewardId: null },
  { id: "aero-disc", label: "Aero Disc", rewardId: "rim-aero" }
];

export const RIM_COLORS = [
  { id: "silver", name: "Silver", hex: "#cbd5e1" },
  { id: "graphite", name: "Graphite", hex: "#334155" },
  { id: "gold", name: "Champagne Gold", hex: "#eab308" },
  { id: "white", name: "Rally White", hex: "#f8fafc" },
  { id: "cyan", name: "Electric Cyan", hex: "#38bdf8" }
];

export const DECAL_STYLES = [
  { id: "none", label: "Clean Hood", rewardId: null },
  { id: "bolt", label: "Lightning Bolt", rewardId: null },
  { id: "wave", label: "Turbo Wave", rewardId: null },
  { id: "peak", label: "Alpine Peak", rewardId: null },
  { id: "star", label: "Champion Star", rewardId: "decal-star" },
  { id: "crest", label: "Velocity Crest", rewardId: "decal-crest" }
];

export const SPOILER_STYLES = [
  { id: "stock", label: "Factory Trim", rewardId: null },
  { id: "sport", label: "Sport Wing", rewardId: null },
  { id: "ducktail", label: "Ducktail Lip", rewardId: null },
  { id: "gt-wing", label: "Aero GT Wing", rewardId: "spoiler-gt" }
];

export function createDefaultCustomization(carId) {
  const spec = getVehicleSpec(carId);
  return {
    paint_color: spec.defaultColor,
    finish: "metallic",
    stripe_style: "twin",
    stripe_color: "#ffffff",
    rim_style: spec.vehicleClass === "offroad" ? "rally" : "5-spoke",
    rim_color: "#cbd5e1",
    decal: "none",
    spoiler: spec.blueprint.spoilerDefault || "sport"
  };
}

export function mergeCustomization(carId, saved) {
  return {
    ...createDefaultCustomization(carId),
    ...(saved || {})
  };
}

export function isCosmeticUnlocked(rewardId, unlockedCosmetics = []) {
  if (!rewardId) return true;
  return unlockedCosmetics.includes(rewardId);
}
