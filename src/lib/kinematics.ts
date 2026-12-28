// UI prototype only: planar, zero-thickness 2R arm. Angles in degrees; lengths in m.
export function forward2R(q1: number, q2: number, l1 = 0.32, l2 = 0.26, baseX = 0) {
  const a = (q1 * Math.PI) / 180,
    b = ((q1 + q2) * Math.PI) / 180
  const elbow = { x: baseX + l1 * Math.cos(a), y: l1 * Math.sin(a) }
  return {
    elbow,
    tip: { x: elbow.x + l2 * Math.cos(b), y: elbow.y + l2 * Math.sin(b) },
    determinant: l1 * l2 * Math.sin((q2 * Math.PI) / 180),
  }
}
