/**
 * Spline Look-Ahead Navigation & Corner Curvature Speed Estimator.
 * Pure JS module (safe for Node tests).
 */

export function computeAINavigationTarget({
  physics,
  spline,
  laneOffset = 0,
  lookAheadSamples = 12
}) {
  const n = spline.samples.length;
  const baseIdx = physics.sampleIndex ?? 0;

  // Dynamic look-ahead distance increases smoothly with speed
  const speedAhead = Math.round(Math.max(7, Math.min(24, lookAheadSamples + Math.abs(physics.speed) * 0.2)));
  const targetIdx = (baseIdx + speedAhead) % n;
  const farIdx = (baseIdx + speedAhead + 12) % n;

  const currentSample = spline.samples[baseIdx];
  const targetSample = spline.samples[targetIdx];
  const farSample = spline.samples[farIdx];

  // Target world coordinates shifted by desired racing/overtaking lateral lane
  const tx = targetSample.position.x + targetSample.right.x * laneOffset;
  const tz = targetSample.position.z + targetSample.right.z * laneOffset;

  const dx = tx - physics.x;
  const dz = tz - physics.z;
  const targetYaw = Math.atan2(-dx, -dz);

  let angleError = ((targetYaw - physics.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (angleError < -Math.PI) angleError += Math.PI * 2;

  // Measure upcoming curvature between current tangent and far tangent
  const dot =
    currentSample.tangent.x * farSample.tangent.x +
    currentSample.tangent.z * farSample.tangent.z;
  const curvature = Math.max(0, 1 - Math.max(-1, Math.min(1, dot))); // 0 straight .. 2 hairpin

  return {
    targetPos: { x: tx, z: tz },
    angleError,
    curvature
  };
}
