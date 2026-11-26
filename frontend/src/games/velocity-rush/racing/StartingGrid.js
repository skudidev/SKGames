/**
 * Starting Grid Generator (2-by-2 staggered grid just behind finish line).
 * Pure JS module (safe for Node tests).
 */

export function generateStartingGrid({ spline, totalCompetitors, playerStartMode = "back" }) {
  const slots = [];
  const totalLen = spline.totalLength;

  // Build grid slots behind t = 0
  for (let i = 0; i < totalCompetitors; i++) {
    const row = Math.floor(i / 2);
    const col = i % 2 === 0 ? -1 : 1;
    const distBehind = 8 + row * 7.5;
    const t = (((-distBehind / totalLen) % 1) + 1) % 1;
    const frame = spline.getFrameAtT(t);
    const lat = col * 3.0;
    const sampleIndex = Math.floor(t * spline.sampleCount) % spline.sampleCount;

    slots.push({
      gridIndex: i,
      t,
      sampleIndex,
      x: frame.position.x + frame.right.x * lat,
      y: frame.position.y + 0.08,
      z: frame.position.z + frame.right.z * lat,
      yaw: Math.atan2(-frame.tangent.x, -frame.tangent.z)
    });
  }

  let playerSlotIdx = totalCompetitors - 1;
  if (playerStartMode === "front") {
    playerSlotIdx = 0;
  } else if (playerStartMode === "middle") {
    playerSlotIdx = Math.floor((totalCompetitors - 1) / 2);
  } else if (playerStartMode === "random") {
    playerSlotIdx = Math.floor(Math.random() * totalCompetitors);
  }

  const playerSlot = slots[playerSlotIdx];
  const aiSlots = slots.filter((_, idx) => idx !== playerSlotIdx);

  return { playerSlot, aiSlots, allSlots: slots };
}
