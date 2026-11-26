/**
 * Fast Track Surface, Barrier & Recovery Query System.
 * Pure JS module (safe for Node tests).
 */

export class TrackCollision {
  constructor(trackSpec, spline) {
    this.trackSpec = trackSpec;
    this.spline = spline;
    this.halfRoad = trackSpec.trackWidth / 2;
    this.shoulderWidth = 3.2;
    this.barrierLimit = this.halfRoad + this.shoulderWidth;
  }

  queryPoint(x, z, hintSampleIdx = null) {
    const samples = this.spline.samples;
    const n = samples.length;
    let bestIdx = 0;
    let bestDistSq = Infinity;

    if (hintSampleIdx !== null && hintSampleIdx >= 0 && hintSampleIdx < n) {
      const windowRadius = 28;
      for (let off = -windowRadius; off <= windowRadius; off++) {
        const idx = (hintSampleIdx + off + n) % n;
        const s = samples[idx].position;
        const dx = x - s.x;
        const dz = z - s.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestDistSq) {
          bestDistSq = d2;
          bestIdx = idx;
        }
      }
      // If vehicle teleported or jumped far away, fall back to full scan
      if (bestDistSq > 1600) {
        hintSampleIdx = null;
      }
    }

    if (hintSampleIdx === null) {
      for (let i = 0; i < n; i++) {
        const s = samples[i].position;
        const dx = x - s.x;
        const dz = z - s.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestDistSq) {
          bestDistSq = d2;
          bestIdx = i;
        }
      }
    }

    const sample = samples[bestIdx];
    const dx = x - sample.position.x;
    const dz = z - sample.position.z;
    const lateralOffset = dx * sample.right.x + dz * sample.right.z;
    const absLat = Math.abs(lateralOffset);

    const onRoad = absLat <= this.halfRoad;
    const onShoulder = !onRoad && absLat <= this.barrierLimit;
    const hitBarrier = absLat > this.barrierLimit;

    return {
      sampleIndex: bestIdx,
      t: sample.t,
      surfaceY: sample.position.y,
      centerPos: sample.position,
      tangent: sample.tangent,
      right: sample.right,
      lateralOffset,
      absLateral: absLat,
      onRoad,
      onShoulder,
      hitBarrier,
      surfaceType: onRoad ? this.trackSpec.surface : "offroad"
    };
  }
}
