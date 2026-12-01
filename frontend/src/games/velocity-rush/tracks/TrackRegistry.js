/**
 * Authoritative Registry of All 6 Original Closed-Loop Circuits for Velocity Rush 3D.
 * Pure JS module (zero Three.js/DOM dependencies; safe for Node tests).
 */

export const TRACKS = [
  {
    id: "neon-city",
    name: "Neon City Circuit",
    environment: "City",
    description: "Neon-lit megacity loop weaving past glass towers, elevated bridges, and glowing boulevard nights.",
    surface: "asphalt",
    difficulty: "Easy",
    trackWidth: 16,
    checkpointsCount: 8,
    recommendedCars: ["falcon-gt", "thunder-x", "electro-pulse"],
    allowedWeather: ["clear", "cloudy", "rain"],
    defaultTime: "sunset",
    controlPoints: [
      [0, 0.2, 0],
      [0, 0.2, -135],
      [42, 0.2, -210],
      [140, 2.5, -220],
      [215, 7.5, -165],
      [230, 8.0, -55],
      [195, 2.0, 50],
      [225, 0.2, 155],
      [165, 0.2, 235],
      [55, 0.2, 225],
      [0, 0.2, 145],
      [0, 0.2, 70]
    ]
  },
  {
    id: "crystal-lake",
    name: "Crystal Lake Circuit",
    environment: "Lakeside",
    description: "Mirror-calm lakeside circuit across wooden piers and stone bridges beside sparkling alpine water.",
    surface: "asphalt",
    difficulty: "Easy",
    trackWidth: 16,
    checkpointsCount: 8,
    recommendedCars: ["electro-pulse", "storm-racer", "aero-sprint"],
    allowedWeather: ["clear", "cloudy", "rain"],
    defaultTime: "morning",
    controlPoints: [
      [0, 1.2, 0],
      [0, 1.2, -125],
      [80, 2.2, -210],
      [210, 4.5, -180],
      [255, 5.2, -65],
      [215, 2.5, 35],
      [135, 1.4, 70],
      [175, 1.8, 175],
      [95, 2.2, 245],
      [-20, 1.8, 190],
      [-5, 1.2, 105],
      [0, 1.2, 55]
    ]
  },
  {
    id: "alpine-mountain",
    name: "Alpine Mountain Run",
    environment: "Mountains",
    description: "Winding mountain pass with elevation climbs, pine forests, tunnel arches, and thrilling hairpins.",
    surface: "asphalt",
    difficulty: "Medium",
    trackWidth: 15.5,
    checkpointsCount: 9,
    recommendedCars: ["mountain-beast", "storm-racer", "falcon-gt"],
    allowedWeather: ["clear", "cloudy", "rain"],
    defaultTime: "afternoon",
    controlPoints: [
      [0, 1.0, 0],
      [0, 2.5, -135],
      [75, 8.0, -215],
      [185, 15.0, -205],
      [245, 18.5, -110],
      [140, 14.0, -45],
      [255, 10.5, 45],
      [240, 6.0, 165],
      [130, 3.0, 235],
      [25, 2.0, 195],
      [-10, 1.4, 115],
      [0, 1.0, 55]
    ]
  },
  {
    id: "golden-desert",
    name: "Golden Desert Rally",
    environment: "Desert",
    description: "Wide sweeping desert canyon highway framed by towering sandstone mesas and golden dunes.",
    surface: "sand",
    difficulty: "Medium",
    trackWidth: 18,
    checkpointsCount: 8,
    recommendedCars: ["desert-runner", "mountain-beast", "phantom-v12"],
    allowedWeather: ["clear", "cloudy"],
    defaultTime: "sunset",
    controlPoints: [
      [0, 0.5, 0],
      [0, 0.5, -145],
      [70, 2.0, -245],
      [205, 4.5, -225],
      [275, 6.0, -110],
      [245, 3.5, 20],
      [145, 1.5, 115],
      [215, 2.5, 210],
      [120, 1.5, 265],
      [10, 0.8, 220],
      [-20, 0.5, 125],
      [0, 0.5, 65]
    ]
  },
  {
    id: "tropical-island",
    name: "Tropical Island Speedway",
    environment: "Tropical Island",
    description: "Oceanfront speedway lined with swaying palm trees, sandy coves, and turquoise lagoon bridges.",
    surface: "asphalt",
    difficulty: "Medium",
    trackWidth: 16.5,
    checkpointsCount: 8,
    recommendedCars: ["aero-sprint", "velocity-r", "electro-pulse"],
    allowedWeather: ["clear", "cloudy", "rain"],
    defaultTime: "sunset",
    controlPoints: [
      [0, 1.2, 0],
      [0, 1.2, -135],
      [95, 1.8, -225],
      [215, 4.8, -195],
      [260, 4.2, -75],
      [175, 1.4, -10],
      [165, 1.2, 95],
      [225, 2.5, 190],
      [125, 1.8, 250],
      [15, 1.2, 210],
      [-15, 1.2, 120],
      [0, 1.2, 55]
    ]
  },
  {
    id: "snow-valley",
    name: "Snow Valley Challenge",
    environment: "Snow",
    description: "Crisp winter circuit winding past snow-blanketed peaks, a frozen lake, and cozy lodges.",
    surface: "snow",
    difficulty: "Challenging",
    trackWidth: 16,
    checkpointsCount: 9,
    recommendedCars: ["mountain-beast", "storm-racer", "desert-runner"],
    allowedWeather: ["clear", "cloudy", "snow"],
    defaultTime: "morning",
    controlPoints: [
      [0, 1.0, 0],
      [0, 2.0, -135],
      [65, 5.5, -225],
      [185, 9.5, -210],
      [255, 8.0, -110],
      [165, 3.0, -25],
      [245, 1.5, 85],
      [195, 2.5, 190],
      [95, 4.5, 240],
      [-25, 2.0, 185],
      [-15, 1.2, 110],
      [0, 1.0, 55]
    ]
  }
];

const BY_ID = new Map(TRACKS.map((t) => [t.id, t]));

export function getTrackSpec(id) {
  return BY_ID.get(id) || TRACKS[0];
}
