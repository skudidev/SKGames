/**
 * Ordered Checkpoints & Finish Line Geometry Metadata for a Closed-Loop Track.
 * Pure JS module (safe for Node tests).
 */

export function generateTrackCheckpoints(trackSpec, spline) {
  const count = trackSpec.checkpointsCount || 8;
  const checkpoints = [];
  for (let i = 0; i < count; i++) {
    // Checkpoint 0..count-1 spaced evenly between t=0.1 and t=0.9
    const t = (i + 1) / (count + 1);
    const frame = spline.getFrameAtT(t);
    checkpoints.push({
      index: i,
      t,
      position: frame.position,
      tangent: frame.tangent,
      right: frame.right,
      radius: trackSpec.trackWidth * 0.95
    });
  }

  const finishFrame = spline.getFrameAtT(0);
  const finishLine = {
    t: 0,
    position: finishFrame.position,
    tangent: finishFrame.tangent,
    right: finishFrame.right,
    width: trackSpec.trackWidth
  };

  return { checkpoints, finishLine };
}
