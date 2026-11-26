/**
 * Authoritative Client-Side Registry of 12 Original Fictional Vehicles for Velocity Rush 3D.
 * Pure JS module (zero Three.js/DOM dependencies; safe for Node tests).
 */

export const VEHICLE_CLASSES = {
  sports: {
    id: "sports",
    label: "Sports",
    description: "Agile, responsive coupes built for balanced speed and crisp cornering."
  },
  supercar: {
    id: "supercar",
    label: "Supercar",
    description: "Low-slung aerodynamic speed machines engineered for thrilling top velocity."
  },
  offroad: {
    id: "offroad",
    label: "Off-Road",
    description: "High-clearance rally beasts with deep suspension and all-terrain grip."
  },
  electric: {
    id: "electric",
    label: "Electric",
    description: "Instant-torque futuristic racers with rapid launch and smooth handling."
  }
};

export const VEHICLES = [
  {
    id: "falcon-gt",
    name: "Falcon GT",
    vehicleClass: "sports",
    tagline: "Balanced twin-turbo coupe built for crisp corners.",
    description: "Agile, dependable, and sharp through chicane turns with balanced grip and speed.",
    defaultColor: "#ef4444",
    recommendedEnvironments: ["neon-city", "alpine-mountain", "crystal-lake"],
    stats: { maxSpeed: 7, acceleration: 7, steering: 8, braking: 8, grip: 8, drift: 7, weight: 6 },
    blueprint: {
      length: 4.35,
      width: 1.92,
      height: 1.24,
      clearance: 0.2,
      wheelRadius: 0.36,
      wheelWidth: 0.25,
      noseSlope: 0.38,
      cabinStart: -0.1,
      cabinEnd: 1.05,
      roofHeight: 1.22,
      hoodLength: 1.35,
      rearDeck: 0.72,
      spoilerDefault: "sport",
      exhaustType: "dual",
      headlightStyle: "twin-blade",
      roofFeature: "none",
      archFlare: 0.06
    }
  },
  {
    id: "thunder-x",
    name: "Thunder X",
    vehicleClass: "sports",
    tagline: "Muscular street racer with roaring straight-line punch.",
    description: "Wide-shouldered sports coupe tuned for long city straights and dramatic drifts.",
    defaultColor: "#f97316",
    recommendedEnvironments: ["neon-city"],
    stats: { maxSpeed: 8, acceleration: 7, steering: 7, braking: 7, grip: 7, drift: 8, weight: 7 },
    blueprint: {
      length: 4.5,
      width: 2.02,
      height: 1.28,
      clearance: 0.21,
      wheelRadius: 0.38,
      wheelWidth: 0.28,
      noseSlope: 0.24,
      cabinStart: 0.05,
      cabinEnd: 1.12,
      roofHeight: 1.27,
      hoodLength: 1.5,
      rearDeck: 0.85,
      spoilerDefault: "ducktail",
      exhaustType: "quad",
      headlightStyle: "quad-halo",
      roofFeature: "hood-scoop",
      archFlare: 0.1
    }
  },
  {
    id: "velocity-r",
    name: "Velocity R",
    vehicleClass: "sports",
    tagline: "Featherweight coastal roadster with playful handling.",
    description: "Nimble open-air sports machine that dances effortlessly through island sweepers.",
    defaultColor: "#06b6d4",
    recommendedEnvironments: ["tropical-island", "crystal-lake"],
    stats: { maxSpeed: 7, acceleration: 8, steering: 9, braking: 8, grip: 8, drift: 8, weight: 4 },
    blueprint: {
      length: 4.12,
      width: 1.88,
      height: 1.12,
      clearance: 0.19,
      wheelRadius: 0.35,
      wheelWidth: 0.24,
      noseSlope: 0.42,
      cabinStart: -0.05,
      cabinEnd: 0.88,
      roofHeight: 1.08,
      hoodLength: 1.28,
      rearDeck: 0.78,
      spoilerDefault: "stock",
      exhaustType: "center-twin",
      headlightStyle: "swept-oval",
      roofFeature: "roadster-bars",
      archFlare: 0.05
    }
  },
  {
    id: "aero-sprint",
    name: "Aero Sprint",
    vehicleClass: "sports",
    tagline: "Streamlined wind-tunnel flyer with high cornering poise.",
    description: "Sleek sculpted bodywork gives smooth stability across bridges and waterfront bends.",
    defaultColor: "#3b82f6",
    recommendedEnvironments: ["crystal-lake", "tropical-island"],
    stats: { maxSpeed: 8, acceleration: 7, steering: 8, braking: 8, grip: 9, drift: 6, weight: 5 },
    blueprint: {
      length: 4.4,
      width: 1.94,
      height: 1.19,
      clearance: 0.18,
      wheelRadius: 0.36,
      wheelWidth: 0.25,
      noseSlope: 0.48,
      cabinStart: -0.22,
      cabinEnd: 0.96,
      roofHeight: 1.18,
      hoodLength: 1.38,
      rearDeck: 0.8,
      spoilerDefault: "sport",
      exhaustType: "dual",
      headlightStyle: "prism",
      roofFeature: "fin",
      archFlare: 0.07
    }
  },
  {
    id: "phantom-v12",
    name: "Phantom V12",
    vehicleClass: "supercar",
    tagline: "Mid-engine flagship built to shatter speed records.",
    description: "Low-slung wedge silhouette with massive rear wing and thrilling top-end velocity.",
    defaultColor: "#8b5cf6",
    recommendedEnvironments: ["golden-desert", "neon-city"],
    stats: { maxSpeed: 10, acceleration: 9, steering: 7, braking: 8, grip: 7, drift: 7, weight: 6 },
    blueprint: {
      length: 4.58,
      width: 2.08,
      height: 1.09,
      clearance: 0.15,
      wheelRadius: 0.37,
      wheelWidth: 0.3,
      noseSlope: 0.62,
      cabinStart: -0.42,
      cabinEnd: 0.65,
      roofHeight: 1.08,
      hoodLength: 1.25,
      rearDeck: 1.28,
      spoilerDefault: "gt-wing",
      exhaustType: "quad-high",
      headlightStyle: "razor",
      roofFeature: "intake-scoop",
      archFlare: 0.11
    }
  },
  {
    id: "storm-racer",
    name: "Storm Racer",
    vehicleClass: "supercar",
    tagline: "All-weather hyper-coupe with tenacious road bite.",
    description: "Active aero fins and balanced all-wheel traction keep you planted on mountain & snow tracks.",
    defaultColor: "#14b8a6",
    recommendedEnvironments: ["alpine-mountain", "crystal-lake", "snow-valley"],
    stats: { maxSpeed: 9, acceleration: 8, steering: 8, braking: 9, grip: 9, drift: 7, weight: 6 },
    blueprint: {
      length: 4.46,
      width: 2.04,
      height: 1.15,
      clearance: 0.18,
      wheelRadius: 0.37,
      wheelWidth: 0.28,
      noseSlope: 0.52,
      cabinStart: -0.3,
      cabinEnd: 0.8,
      roofHeight: 1.14,
      hoodLength: 1.28,
      rearDeck: 1.05,
      spoilerDefault: "gt-wing",
      exhaustType: "dual",
      headlightStyle: "twin-blade",
      roofFeature: "fin",
      archFlare: 0.09
    }
  },
  {
    id: "lightning-zx",
    name: "Lightning ZX",
    vehicleClass: "supercar",
    tagline: "Razor-sharp track weapon with blistering launch.",
    description: "Twin-fin splitter and ultra-responsive steering make fast overtakes effortless.",
    defaultColor: "#eab308",
    recommendedEnvironments: ["neon-city", "tropical-island"],
    stats: { maxSpeed: 9, acceleration: 10, steering: 8, braking: 8, grip: 8, drift: 8, weight: 5 },
    blueprint: {
      length: 4.42,
      width: 2.02,
      height: 1.11,
      clearance: 0.15,
      wheelRadius: 0.36,
      wheelWidth: 0.29,
      noseSlope: 0.58,
      cabinStart: -0.35,
      cabinEnd: 0.7,
      roofHeight: 1.1,
      hoodLength: 1.32,
      rearDeck: 1.12,
      spoilerDefault: "gt-wing",
      exhaustType: "center-hex",
      headlightStyle: "chevron",
      roofFeature: "intake-scoop",
      archFlare: 0.1
    }
  },
  {
    id: "eclipse-gt",
    name: "Eclipse GT",
    vehicleClass: "supercar",
    tagline: "Sculpted endurance racer with smooth high-speed drift.",
    description: "Long-tail aero silhouette engineered for sweeping bends and steady high-speed control.",
    defaultColor: "#ec4899",
    recommendedEnvironments: ["neon-city", "golden-desert"],
    stats: { maxSpeed: 9, acceleration: 8, steering: 8, braking: 9, grip: 8, drift: 9, weight: 6 },
    blueprint: {
      length: 4.66,
      width: 2.04,
      height: 1.13,
      clearance: 0.16,
      wheelRadius: 0.37,
      wheelWidth: 0.29,
      noseSlope: 0.54,
      cabinStart: -0.32,
      cabinEnd: 0.72,
      roofHeight: 1.12,
      hoodLength: 1.36,
      rearDeck: 1.24,
      spoilerDefault: "sport",
      exhaustType: "quad",
      headlightStyle: "swept-oval",
      roofFeature: "fin",
      archFlare: 0.08
    }
  },
  {
    id: "mountain-beast",
    name: "Mountain Beast",
    vehicleClass: "offroad",
    tagline: "Rugged all-terrain climber that laughs at snow and gravel.",
    description: "Tall suspension, reinforced arches, and knobby tires deliver unmatched off-road grip.",
    defaultColor: "#16a34a",
    recommendedEnvironments: ["alpine-mountain", "golden-desert", "snow-valley"],
    stats: { maxSpeed: 7, acceleration: 7, steering: 7, braking: 8, grip: 10, drift: 6, weight: 9 },
    blueprint: {
      length: 4.52,
      width: 2.12,
      height: 1.62,
      clearance: 0.38,
      wheelRadius: 0.46,
      wheelWidth: 0.34,
      noseSlope: 0.16,
      cabinStart: -0.15,
      cabinEnd: 1.32,
      roofHeight: 1.6,
      hoodLength: 1.15,
      rearDeck: 0.72,
      spoilerDefault: "stock",
      exhaustType: "dual",
      headlightStyle: "round-rally",
      roofFeature: "light-bar",
      archFlare: 0.15
    }
  },
  {
    id: "desert-runner",
    name: "Desert Runner",
    vehicleClass: "offroad",
    tagline: "Dune-storming rally buggy with playful slide control.",
    description: "Built with a wide stance and roof light bar to power smoothly across sand and snow.",
    defaultColor: "#f59e0b",
    recommendedEnvironments: ["golden-desert", "snow-valley"],
    stats: { maxSpeed: 8, acceleration: 8, steering: 8, braking: 7, grip: 9, drift: 9, weight: 8 },
    blueprint: {
      length: 4.32,
      width: 2.1,
      height: 1.5,
      clearance: 0.35,
      wheelRadius: 0.44,
      wheelWidth: 0.33,
      noseSlope: 0.32,
      cabinStart: -0.1,
      cabinEnd: 1.05,
      roofHeight: 1.48,
      hoodLength: 1.2,
      rearDeck: 0.85,
      spoilerDefault: "sport",
      exhaustType: "dual-high",
      headlightStyle: "round-rally",
      roofFeature: "spare-rack",
      archFlare: 0.14
    }
  },
  {
    id: "electro-pulse",
    name: "Electro Pulse",
    vehicleClass: "electric",
    tagline: "Instant-torque future racer with whisper-smooth glide.",
    description: "Dual-motor instant launch and low battery center of gravity hug every corner.",
    defaultColor: "#0ea5e9",
    recommendedEnvironments: ["neon-city", "crystal-lake", "tropical-island"],
    stats: { maxSpeed: 8, acceleration: 10, steering: 9, braking: 9, grip: 9, drift: 7, weight: 6 },
    blueprint: {
      length: 4.36,
      width: 1.96,
      height: 1.18,
      clearance: 0.18,
      wheelRadius: 0.36,
      wheelWidth: 0.25,
      noseSlope: 0.5,
      cabinStart: -0.3,
      cabinEnd: 0.95,
      roofHeight: 1.18,
      hoodLength: 1.15,
      rearDeck: 0.88,
      spoilerDefault: "ducktail",
      exhaustType: "ev-diffuser",
      headlightStyle: "light-strip",
      roofFeature: "glass-canopy",
      archFlare: 0.06
    }
  },
  {
    id: "neon-bolt",
    name: "Neon Bolt",
    vehicleClass: "electric",
    tagline: "Futuristic hyper-EV with glowing aero trim and rapid boost.",
    description: "Sleek canopy design combining instant electric surge with effortless drift recovery.",
    defaultColor: "#22c55e",
    recommendedEnvironments: ["neon-city", "crystal-lake"],
    stats: { maxSpeed: 9, acceleration: 10, steering: 8, braking: 9, grip: 8, drift: 8, weight: 5 },
    blueprint: {
      length: 4.48,
      width: 2.0,
      height: 1.13,
      clearance: 0.16,
      wheelRadius: 0.37,
      wheelWidth: 0.27,
      noseSlope: 0.56,
      cabinStart: -0.38,
      cabinEnd: 0.82,
      roofHeight: 1.12,
      hoodLength: 1.24,
      rearDeck: 1.02,
      spoilerDefault: "sport",
      exhaustType: "ev-diffuser",
      headlightStyle: "chevron",
      roofFeature: "glass-canopy",
      archFlare: 0.08
    }
  }
];

const BY_ID = new Map(VEHICLES.map((v) => [v.id, v]));

export function getVehicleSpec(id) {
  return BY_ID.get(id) || VEHICLES[0];
}

export function getVehiclesByClass(cls) {
  if (!cls || cls === "all") return [...VEHICLES];
  return VEHICLES.filter((v) => v.vehicleClass === cls);
}
