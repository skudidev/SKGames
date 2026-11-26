/**
 * Programmatic Closed-Loop Track Validator.
 * Verifies loop closure, length, checkpoint ordering, and valid road width.
 */

import { TrackSpline } from "./TrackSpline.js";
import { generateTrackCheckpoints } from "./TrackCheckpoints.js";

export function validateTrackSpec(trackSpec) {
  const errors = [];
  if (!trackSpec || !trackSpec.id) {
    return { valid: false, errors: ["Missing track specification"] };
  }
  if (!Array.isArray(trackSpec.controlPoints) || trackSpec.controlPoints.length < 6) {
    errors.push("Track needs at least 6 spline control points");
    return { valid: false, errors };
  }

  const spline = new TrackSpline(trackSpec.controlPoints, 360);
  const start = spline.getPointAt(0);
  const endWrap = spline.getPointAt(1);
  const gap = Math.hypot(start.x - endWrap.x, start.y - endWrap.y, start.z - endWrap.z);

  if (gap > 0.1) {
    errors.push(`Track loop is not closed (gap=${gap.toFixed(2)}m)`);
  }
  if (spline.totalLength < 400) {
    errors.push(`Track length too short (${spline.totalLength.toFixed(1)}m)`);
  }
  if (trackSpec.trackWidth < 10) {
    errors.push("Track width too narrow for racing");
  }

  const { checkpoints, finishLine } = generateTrackCheckpoints(trackSpec, spline);
  if (checkpoints.length < 4) {
    errors.push("Track must have at least 4 checkpoints");
  }
  for (let i = 1; i < checkpoints.length; i++) {
    if (checkpoints[i].t <= checkpoints[i - 1].t) {
      errors.push("Checkpoints are not strictly ordered");
    }
  }
  if (!finishLine || !finishLine.tangent) {
    errors.push("Missing finish line frame");
  }

  return {
    valid: errors.length === 0,
    errors,
    totalLength: spline.totalLength,
    checkpointsCount: checkpoints.length
  };
}
