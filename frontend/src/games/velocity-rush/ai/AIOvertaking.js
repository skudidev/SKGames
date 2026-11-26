/**
 * AI Overtaking & Safe Passing Lane Planner.
 * Pure JS module (safe for Node tests).
 */

export function computeOvertakeLaneOffset({
  selfRacer,
  allRacers,
  trackWidth,
  preferredLane = 0,
  aggression = 0.7
}) {
  const maxLane = trackWidth * 0.34;
  let desiredLane = preferredLane;

  const fx = -Math.sin(selfRacer.physics.yaw);
  const fz = -Math.cos(selfRacer.physics.yaw);
  const rx = Math.cos(selfRacer.physics.yaw);
  const rz = -Math.sin(selfRacer.physics.yaw);

  let closestBlocker = null;
  let closestForwardDist = 18;

  for (const other of allRacers) {
    if (other === selfRacer) continue;
    const dx = other.physics.x - selfRacer.physics.x;
    const dz = other.physics.z - selfRacer.physics.z;
    const forwardDist = dx * fx + dz * fz;
    const lateralDist = dx * rx + dz * rz;

    if (forwardDist > 1.5 && forwardDist < closestForwardDist && Math.abs(lateralDist) < 2.8) {
      closestForwardDist = forwardDist;
      closestBlocker = { lateralDist, forwardDist };
    }
  }

  if (closestBlocker && aggression > 0.25) {
    // Pick passing side opposite the blocker's relative offset, staying inside road width
    const passDir = closestBlocker.lateralDist >= 0 ? -1 : 1;
    desiredLane = Math.max(-maxLane, Math.min(maxLane, preferredLane + passDir * 3.8 * aggression));
  }

  return desiredLane;
}
