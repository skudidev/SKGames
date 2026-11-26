/**
 * Track & Environment Loader:
 * Instantiates ONLY the selected closed-loop circuit + environment and disposes cleanly.
 */

import { getTrackSpec } from "./TrackRegistry.js";
import { TrackSpline } from "./TrackSpline.js";
import { generateTrackCheckpoints } from "./TrackCheckpoints.js";
import { validateTrackSpec } from "./TrackValidator.js";
import { TrackCollision } from "./TrackCollision.js";
import { buildTrackGeometryGroup } from "./TrackBuilder.js";
import { buildCityEnvironment } from "../environments/CityEnvironment.js";
import { buildMountainEnvironment } from "../environments/MountainEnvironment.js";
import { buildLakeEnvironment } from "../environments/LakeEnvironment.js";
import { buildDesertEnvironment } from "../environments/DesertEnvironment.js";
import { buildIslandEnvironment } from "../environments/IslandEnvironment.js";
import { buildSnowEnvironment } from "../environments/SnowEnvironment.js";

const ENV_BUILDERS = {
  "neon-city": buildCityEnvironment,
  "alpine-mountain": buildMountainEnvironment,
  "crystal-lake": buildLakeEnvironment,
  "golden-desert": buildDesertEnvironment,
  "tropical-island": buildIslandEnvironment,
  "snow-valley": buildSnowEnvironment
};

export function loadTrackAndEnvironment({ trackId, scene, graphicsQuality = "medium" }) {
  const trackSpec = getTrackSpec(trackId);
  const validation = validateTrackSpec(trackSpec);
  if (!validation.valid) {
    throw new Error(`Track validation failed: ${validation.errors.join(", ")}`);
  }

  const spline = new TrackSpline(trackSpec.controlPoints, 480);
  const { checkpoints, finishLine } = generateTrackCheckpoints(trackSpec, spline);
  const collision = new TrackCollision(trackSpec, spline);

  const trackBuilt = buildTrackGeometryGroup(trackSpec, spline, checkpoints, finishLine);
  scene.add(trackBuilt.group);

  const buildEnv = ENV_BUILDERS[trackSpec.id] || buildCityEnvironment;
  const envBuilt = buildEnv({ spline, trackSpec, graphicsQuality });
  scene.add(envBuilt.group);

  return {
    trackSpec,
    spline,
    checkpoints,
    finishLine,
    collision,
    update(time) {
      envBuilt.update(time);
    },
    dispose() {
      scene.remove(trackBuilt.group);
      scene.remove(envBuilt.group);
      trackBuilt.dispose();
      envBuilt.dispose();
    }
  };
}
