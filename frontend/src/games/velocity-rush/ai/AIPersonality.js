/**
 * AI Personalities & Original Friendly AI Racer Roster.
 * Pure JS module (safe for Node tests).
 */

export const AI_PERSONALITIES = {
  balanced: {
    id: "balanced",
    label: "Balanced Racer",
    speedFactor: 1.0,
    cornerBrakeBias: 1.0,
    overtakeAggression: 0.7,
    lineNoise: 0.4
  },
  speed_specialist: {
    id: "speed_specialist",
    label: "Speed Specialist",
    speedFactor: 1.04,
    cornerBrakeBias: 0.9,
    overtakeAggression: 0.8,
    lineNoise: 0.5
  },
  careful: {
    id: "careful",
    label: "Careful Driver",
    speedFactor: 0.94,
    cornerBrakeBias: 1.18,
    overtakeAggression: 0.45,
    lineNoise: 0.25
  },
  overtaker: {
    id: "overtaker",
    label: "Aggressive Overtaker",
    speedFactor: 1.01,
    cornerBrakeBias: 0.96,
    overtakeAggression: 1.0,
    lineNoise: 0.55
  },
  corner_expert: {
    id: "corner_expert",
    label: "Smooth Cornering Expert",
    speedFactor: 0.99,
    cornerBrakeBias: 1.06,
    overtakeAggression: 0.72,
    lineNoise: 0.15
  }
};

export const AI_ROSTER = [
  { name: "Turbo Tiger", carId: "thunder-x", color: "#f97316", personality: "speed_specialist" },
  { name: "Speedy Fox", carId: "velocity-r", color: "#06b6d4", personality: "corner_expert" },
  { name: "Rocket Racer", carId: "phantom-v12", color: "#8b5cf6", personality: "overtaker" },
  { name: "Blue Falcon", carId: "falcon-gt", color: "#3b82f6", personality: "balanced" },
  { name: "Lightning Leo", carId: "lightning-zx", color: "#eab308", personality: "speed_specialist" },
  { name: "Nitro Nova", carId: "neon-bolt", color: "#22c55e", personality: "overtaker" },
  { name: "Captain Drift", carId: "eclipse-gt", color: "#ec4899", personality: "corner_expert" },
  { name: "Flash Rider", carId: "aero-sprint", color: "#14b8a6", personality: "balanced" },
  { name: "Storm Dash", carId: "storm-racer", color: "#ef4444", personality: "careful" }
];
