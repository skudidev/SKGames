/**
 * Pure JS Catmull-Rom Closed-Loop Track Spline Engine.
 * Works identically in browser Three.js scenes and Node unit tests.
 */

export class TrackSpline {
  constructor(controlPoints, sampleCount = 480) {
    if (!Array.isArray(controlPoints) || controlPoints.length < 4) {
      throw new Error("TrackSpline requires at least 4 control points");
    }
    this.controlPoints = controlPoints.map((p) => ({ x: p[0], y: p[1], z: p[2] }));
    this.sampleCount = sampleCount;
    this.samples = [];
    this.totalLength = 0;
    this._buildSamples();
  }

  _catmull(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      0.5 *
      (2 * p1 +
        (-p0 + p2) * t +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
    );
  }

  getPointAt(u) {
    const n = this.controlPoints.length;
    const wrapped = ((u % 1) + 1) % 1;
    const scaled = wrapped * n;
    const idx = Math.floor(scaled);
    const localT = scaled - idx;

    const p0 = this.controlPoints[(idx - 1 + n) % n];
    const p1 = this.controlPoints[idx % n];
    const p2 = this.controlPoints[(idx + 1) % n];
    const p3 = this.controlPoints[(idx + 2) % n];

    return {
      x: this._catmull(p0.x, p1.x, p2.x, p3.x, localT),
      y: this._catmull(p0.y, p1.y, p2.y, p3.y, localT),
      z: this._catmull(p0.z, p1.z, p2.z, p3.z, localT)
    };
  }

  getTangentAt(u) {
    const eps = 0.0012;
    const a = this.getPointAt(u - eps);
    const b = this.getPointAt(u + eps);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dy, dz) || 1;
    return { x: dx / len, y: dy / len, z: dz / len };
  }

  _buildSamples() {
    const rawPts = [];
    for (let i = 0; i < this.sampleCount; i++) {
      rawPts.push(this.getPointAt(i / this.sampleCount));
    }

    let accum = 0;
    const lengths = [0];
    for (let i = 1; i < this.sampleCount; i++) {
      const prev = rawPts[i - 1];
      const curr = rawPts[i];
      accum += Math.hypot(curr.x - prev.x, curr.y - prev.y, curr.z - prev.z);
      lengths.push(accum);
    }
    const last = rawPts[this.sampleCount - 1];
    const first = rawPts[0];
    this.totalLength = accum + Math.hypot(first.x - last.x, first.y - last.y, first.z - last.z);

    this.samples = rawPts.map((pt, i) => {
      const u = i / this.sampleCount;
      const tan = this.getTangentAt(u);
      // Right vector in XZ plane: tangent x UP (0,1,0) => (-tan.z, 0, tan.x) normalized
      const rx = -tan.z;
      const rz = tan.x;
      const rLen = Math.hypot(rx, rz) || 1;
      return {
        index: i,
        t: lengths[i] / this.totalLength,
        u,
        distance: lengths[i],
        position: pt,
        tangent: tan,
        right: { x: rx / rLen, y: 0, z: rz / rLen }
      };
    });
  }

  getFrameAtT(t) {
    const wrapped = ((t % 1) + 1) % 1;
    const fIdx = wrapped * this.sampleCount;
    const i0 = Math.floor(fIdx) % this.sampleCount;
    const i1 = (i0 + 1) % this.sampleCount;
    const alpha = fIdx - Math.floor(fIdx);

    const s0 = this.samples[i0];
    const s1 = this.samples[i1];
    const pos = {
      x: s0.position.x + (s1.position.x - s0.position.x) * alpha,
      y: s0.position.y + (s1.position.y - s0.position.y) * alpha,
      z: s0.position.z + (s1.position.z - s0.position.z) * alpha
    };
    const tx = s0.tangent.x + (s1.tangent.x - s0.tangent.x) * alpha;
    const ty = s0.tangent.y + (s1.tangent.y - s0.tangent.y) * alpha;
    const tz = s0.tangent.z + (s1.tangent.z - s0.tangent.z) * alpha;
    const tLen = Math.hypot(tx, ty, tz) || 1;
    const tangent = { x: tx / tLen, y: ty / tLen, z: tz / tLen };
    const rLen = Math.hypot(-tangent.z, tangent.x) || 1;
    const right = { x: -tangent.z / rLen, y: 0, z: tangent.x / rLen };
    return { t: wrapped, position: pos, tangent, right };
  }
}
