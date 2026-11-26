"""Authoritative catalog definitions for Velocity Rush 3D."""

from __future__ import annotations

from backend.models.velocity_rush import (
    AchievementItem,
    CarCustomization,
    CarPerformanceStats,
    CarSpec,
    TrackSpec,
)

CAR_SPECS: list[CarSpec] = [
    CarSpec(
        id="falcon-gt",
        name="Falcon GT",
        vehicle_class="sports",
        tagline="Balanced twin-turbo coupe built for crisp corners.",
        description="Agile, dependable, and sharp through chicane turns with balanced grip and speed.",
        default_color="#ef4444",
        recommended_environments=["neon-city", "alpine-mountain", "crystal-lake"],
        stats=CarPerformanceStats(
            max_speed=7, acceleration=7, steering=8, braking=8, grip=8, drift=7, weight=6
        ),
    ),
    CarSpec(
        id="thunder-x",
        name="Thunder X",
        vehicle_class="sports",
        tagline="Muscular street racer with roaring straight-line punch.",
        description="Wide-shouldered sports coupe tuned for long city straights and dramatic drifts.",
        default_color="#f97316",
        recommended_environments=["neon-city"],
        stats=CarPerformanceStats(
            max_speed=8, acceleration=7, steering=7, braking=7, grip=7, drift=8, weight=7
        ),
    ),
    CarSpec(
        id="velocity-r",
        name="Velocity R",
        vehicle_class="sports",
        tagline="Featherweight coastal roadster with playful handling.",
        description="Nimble open-air sports machine that dances effortlessly through island sweepers.",
        default_color="#06b6d4",
        recommended_environments=["tropical-island", "crystal-lake"],
        stats=CarPerformanceStats(
            max_speed=7, acceleration=8, steering=9, braking=8, grip=8, drift=8, weight=4
        ),
    ),
    CarSpec(
        id="aero-sprint",
        name="Aero Sprint",
        vehicle_class="sports",
        tagline="Streamlined wind-tunnel flyer with high cornering poise.",
        description="Sleek sculpted bodywork gives smooth stability across bridges and waterfront bends.",
        default_color="#3b82f6",
        recommended_environments=["crystal-lake", "tropical-island"],
        stats=CarPerformanceStats(
            max_speed=8, acceleration=7, steering=8, braking=8, grip=9, drift=6, weight=5
        ),
    ),
    CarSpec(
        id="phantom-v12",
        name="Phantom V12",
        vehicle_class="supercar",
        tagline="Mid-engine flagship built to shatter speed records.",
        description="Low-slung wedge silhouette with massive rear wing and thrilling top-end velocity.",
        default_color="#8b5cf6",
        recommended_environments=["golden-desert", "neon-city"],
        stats=CarPerformanceStats(
            max_speed=10, acceleration=9, steering=7, braking=8, grip=7, drift=7, weight=6
        ),
    ),
    CarSpec(
        id="storm-racer",
        name="Storm Racer",
        vehicle_class="supercar",
        tagline="All-weather hyper-coupe with tenacious road bite.",
        description="Active aero fins and balanced all-wheel traction keep you planted on mountain & snow tracks.",
        default_color="#14b8a6",
        recommended_environments=["alpine-mountain", "crystal-lake", "snow-valley"],
        stats=CarPerformanceStats(
            max_speed=9, acceleration=8, steering=8, braking=9, grip=9, drift=7, weight=6
        ),
    ),
    CarSpec(
        id="lightning-zx",
        name="Lightning ZX",
        vehicle_class="supercar",
        tagline="Razor-sharp track weapon with blistering launch.",
        description="Twin-fin splitter and ultra-responsive steering make fast overtakes effortless.",
        default_color="#eab308",
        recommended_environments=["neon-city", "tropical-island"],
        stats=CarPerformanceStats(
            max_speed=9, acceleration=10, steering=8, braking=8, grip=8, drift=8, weight=5
        ),
    ),
    CarSpec(
        id="eclipse-gt",
        name="Eclipse GT",
        vehicle_class="supercar",
        tagline="Sculpted endurance racer with smooth high-speed drift.",
        description="Long-tail aero silhouette engineered for sweeping bends and steady high-speed control.",
        default_color="#ec4899",
        recommended_environments=["neon-city", "golden-desert"],
        stats=CarPerformanceStats(
            max_speed=9, acceleration=8, steering=8, braking=9, grip=8, drift=9, weight=6
        ),
    ),
    CarSpec(
        id="mountain-beast",
        name="Mountain Beast",
        vehicle_class="offroad",
        tagline="Rugged all-terrain climber that laughs at snow and gravel.",
        description="Tall suspension, reinforced arches, and knobby tires deliver unmatched off-road grip.",
        default_color="#16a34a",
        recommended_environments=["alpine-mountain", "golden-desert", "snow-valley"],
        stats=CarPerformanceStats(
            max_speed=7, acceleration=7, steering=7, braking=8, grip=10, drift=6, weight=9
        ),
    ),
    CarSpec(
        id="desert-runner",
        name="Desert Runner",
        vehicle_class="offroad",
        tagline="Dune-storming rally buggy with playful slide control.",
        description="Built with a wide stance and roof light bar to power smoothly across sand and snow.",
        default_color="#f59e0b",
        recommended_environments=["golden-desert", "snow-valley"],
        stats=CarPerformanceStats(
            max_speed=8, acceleration=8, steering=8, braking=7, grip=9, drift=9, weight=8
        ),
    ),
    CarSpec(
        id="electro-pulse",
        name="Electro Pulse",
        vehicle_class="electric",
        tagline="Instant-torque future racer with whisper-smooth glide.",
        description="Dual-motor instant launch and low battery center of gravity hug every corner.",
        default_color="#0ea5e9",
        recommended_environments=["neon-city", "crystal-lake", "tropical-island"],
        stats=CarPerformanceStats(
            max_speed=8, acceleration=10, steering=9, braking=9, grip=9, drift=7, weight=6
        ),
    ),
    CarSpec(
        id="neon-bolt",
        name="Neon Bolt",
        vehicle_class="electric",
        tagline="Futuristic hyper-EV with glowing aero trim and rapid boost.",
        description="Sleek canopy design combining instant electric surge with effortless drift recovery.",
        default_color="#22c55e",
        recommended_environments=["neon-city", "crystal-lake"],
        stats=CarPerformanceStats(
            max_speed=9, acceleration=10, steering=8, braking=9, grip=8, drift=8, weight=5
        ),
    ),
]

TRACK_SPECS: list[TrackSpec] = [
    TrackSpec(
        id="neon-city",
        name="Neon City Circuit",
        environment="City",
        description="High-speed urban loop past glowing glass skyscrapers, bridges, and boulevard lights.",
        surface="asphalt",
        difficulty="Easy",
        length_meters=1420,
        checkpoints_count=8,
        recommended_cars=["falcon-gt", "thunder-x", "electro-pulse"],
        allowed_weather=["clear", "cloudy", "rain"],
        default_time="sunset",
    ),
    TrackSpec(
        id="crystal-lake",
        name="Crystal Lake Circuit",
        environment="Lakeside",
        description="Scenic waterfront loop crossing wooden & stone bridges beside sparkling blue water and villages.",
        surface="asphalt",
        difficulty="Easy",
        length_meters=1480,
        checkpoints_count=8,
        recommended_cars=["electro-pulse", "storm-racer", "aero-sprint"],
        allowed_weather=["clear", "cloudy", "rain"],
        default_time="morning",
    ),
    TrackSpec(
        id="alpine-mountain",
        name="Alpine Mountain Run",
        environment="Mountains",
        description="Winding mountain pass with elevation climbs, pine forests, tunnel arches, and thrilling hairpins.",
        surface="asphalt",
        difficulty="Medium",
        length_meters=1640,
        checkpoints_count=9,
        recommended_cars=["mountain-beast", "storm-racer", "falcon-gt"],
        allowed_weather=["clear", "cloudy", "rain"],
        default_time="afternoon",
    ),
    TrackSpec(
        id="golden-desert",
        name="Golden Desert Rally",
        environment="Desert",
        description="Wide sweeping desert canyon highway framed by towering sandstone mesas and golden dunes.",
        surface="sand",
        difficulty="Medium",
        length_meters=1580,
        checkpoints_count=8,
        recommended_cars=["desert-runner", "mountain-beast", "phantom-v12"],
        allowed_weather=["clear", "cloudy"],
        default_time="sunset",
    ),
    TrackSpec(
        id="tropical-island",
        name="Tropical Island Speedway",
        environment="Tropical Island",
        description="Oceanfront speedway lined with swaying palm trees, sandy coves, and turquoise lagoon bridges.",
        surface="asphalt",
        difficulty="Medium",
        length_meters=1520,
        checkpoints_count=8,
        recommended_cars=["aero-sprint", "velocity-r", "electro-pulse"],
        allowed_weather=["clear", "cloudy", "rain"],
        default_time="sunset",
    ),
    TrackSpec(
        id="snow-valley",
        name="Snow Valley Challenge",
        environment="Snow",
        description="Crisp winter circuit winding past snow-blanketed peaks, a frozen lake, and cozy lodges.",
        surface="snow",
        difficulty="Challenging",
        length_meters=1560,
        checkpoints_count=9,
        recommended_cars=["mountain-beast", "storm-racer", "desert-runner"],
        allowed_weather=["clear", "cloudy", "snow"],
        default_time="morning",
    ),
]

COSMETIC_REWARDS: dict[str, dict[str, object]] = {
    "paint-gold": {
        "id": "paint-gold",
        "name": "Solar Gold Finish",
        "category": "paint",
        "cost": 100,
        "description": "Unlocks shimmering Solar Gold paint in the Garage.",
    },
    "paint-aurora": {
        "id": "paint-aurora",
        "name": "Aurora Teal Paint",
        "category": "paint",
        "cost": 150,
        "description": "Unlocks crisp Aurora Teal metallic finish.",
    },
    "decal-star": {
        "id": "decal-star",
        "name": "Champion Star Decal",
        "category": "decal",
        "cost": 120,
        "description": "Unlocks the Champion Star hood decal.",
    },
    "decal-crest": {
        "id": "decal-crest",
        "name": "Velocity Crest Decal",
        "category": "decal",
        "cost": 180,
        "description": "Unlocks the Velocity Crest racing emblem.",
    },
    "spoiler-gt": {
        "id": "spoiler-gt",
        "name": "Aero GT Wing",
        "category": "spoiler",
        "cost": 200,
        "description": "Unlocks the high-downforce Aero GT rear wing.",
    },
    "rim-aero": {
        "id": "rim-aero",
        "name": "Turbo Aero Disc Rims",
        "category": "rim",
        "cost": 160,
        "description": "Unlocks sleek Aero Disc racing wheels.",
    },
}

ACHIEVEMENT_DEFS: list[AchievementItem] = [
    AchievementItem(
        id="first_race",
        title="First Race",
        description="Finish your very first race in Velocity Rush 3D.",
        points_bonus=50,
    ),
    AchievementItem(
        id="first_victory",
        title="First Victory",
        description="Win 1st place in any race!",
        points_bonus=100,
    ),
    AchievementItem(
        id="mountain_explorer",
        title="Mountain Explorer",
        description="Complete a race at Alpine Mountain Run.",
        points_bonus=60,
    ),
    AchievementItem(
        id="desert_explorer",
        title="Desert Explorer",
        description="Complete a race at Golden Desert Rally.",
        points_bonus=60,
    ),
    AchievementItem(
        id="lake_racer",
        title="Lake Racer",
        description="Complete a race at Crystal Lake Circuit.",
        points_bonus=60,
    ),
    AchievementItem(
        id="island_champion",
        title="Island Champion",
        description="Finish in the top 3 at Tropical Island Speedway.",
        points_bonus=80,
    ),
    AchievementItem(
        id="snow_explorer",
        title="Snow Explorer",
        description="Complete a race at Snow Valley Challenge.",
        points_bonus=70,
    ),
    AchievementItem(
        id="three_wins",
        title="Three Wins",
        description="Earn 3 race victories overall.",
        points_bonus=150,
    ),
    AchievementItem(
        id="five_tracks_completed",
        title="Five Tracks Completed",
        description="Finish a race on at least 5 different tracks.",
        points_bonus=150,
    ),
    AchievementItem(
        id="best_lap_achieved",
        title="Best Lap Achieved",
        description="Beat your own personal best lap time on any track!",
        points_bonus=80,
    ),
]

CHAMPIONSHIP_CUPS: dict[str, dict[str, object]] = {
    "velocity-cup": {
        "id": "velocity-cup",
        "name": "Velocity Cup Championship",
        "description": "A 5-race grand tour across City, Lake, Mountain, Desert, and Tropical Island!",
        "tracks": [
            "neon-city",
            "crystal-lake",
            "alpine-mountain",
            "golden-desert",
            "tropical-island",
        ],
    }
}

CHAMPIONSHIP_POINTS_TABLE: dict[int, int] = {
    1: 25,
    2: 18,
    3: 15,
    4: 12,
    5: 10,
    6: 8,
    7: 6,
    8: 4,
    9: 2,
    10: 1,
}

PAINT_SWATCHES: list[dict[str, str]] = [
    {"name": "Velocity Red", "hex": "#ef4444"},
    {"name": "Sky Surge", "hex": "#0ea5e9"},
    {"name": "Solar Amber", "hex": "#f59e0b"},
    {"name": "Emerald Volt", "hex": "#22c55e"},
    {"name": "Royal Violet", "hex": "#8b5cf6"},
    {"name": "Sunset Coral", "hex": "#f97316"},
    {"name": "Arctic Pearl", "hex": "#f8fafc"},
    {"name": "Midnight Slate", "hex": "#1e293b"},
    {"name": "Magenta Flash", "hex": "#ec4899"},
    {"name": "Lagoon Teal", "hex": "#14b8a6"},
]


def default_garage_customizations() -> dict[str, CarCustomization]:
    return {
        car.id: CarCustomization(paint_color=car.default_color)
        for car in CAR_SPECS
    }
