type Point = { x: number; y: number }
export type ParcelPose = Point & { angle: number }
export type Corner = readonly [number, number]
export type ParcelSurface = { from: Point; to: Point; ledge?: boolean; beltSpeed?: number }

export const parcelGravity = 600
const step = 1 / 120
const radians = Math.PI / 180

/** Sample once per delivery lane, then play the same contacts at any frame rate. */
export function traceParcel(options: {
  corners: readonly Corner[]
  start: ParcelPose
  velocity: Point
  spin: number
  surfaces: readonly ParcelSurface[]
  friction: number
  floor: number
  floorFriction: number
  floorDamping?: number
  duration: number
  collected?: (pose: ParcelPose) => boolean
}) {
  const { corners } = options
  const surfaces = options.surfaces.map(({from: start, to: end, ledge, beltSpeed = 0}) => {
    const dx = end.x - start.x, dy = end.y - start.y
    const length = Math.hypot(dx, dy)
    return { x: start.x, y: start.y, nx: Math.sign(dx) * dy / length, ny: -Math.abs(dx) / length,
      minX: Math.min(start.x, end.x), maxX: Math.max(start.x, end.x), ledge, beltSpeed, friction: options.friction, damping: 0 }
  })
  surfaces.push({ x: 0, y: options.floor, nx: 0, ny: -1, minX: -Infinity, maxX: Infinity,
    ledge: false, beltSpeed: 0, friction: options.floorFriction, damping: options.floorDamping ?? 0 })
  const width = Math.max(...corners.map(([x]) => x)) - Math.min(...corners.map(([x]) => x))
  const height = Math.max(...corners.map(([, y]) => y)) - Math.min(...corners.map(([, y]) => y))
  const inertia = (width * width + height * height) / 12
  const frames = [options.start]
  let { x, y } = options.start
  let angle = options.start.angle * radians, spin = options.spin * radians
  let vx = options.velocity.x, vy = options.velocity.y
  let impact: (Point & { time: number }) | undefined

  for (let i = 1; i <= Math.ceil(options.duration / step); i++) {
    x += vx * step
    y += vy * step + .5 * parcelGravity * step * step
    vy += parcelGravity * step
    angle += spin * step
    const cos = Math.cos(angle), sin = Math.sin(angle)
    const vertices = corners.map(([cx, cy]) => ({ x: cx * cos - cy * sin, y: cx * sin + cy * cos }))
    let atRest = false
    for (const { x: sx, y: sy, nx, ny, minX, maxX, friction, ledge, beltSpeed, damping } of surfaces) {
      let penetration = 0, rx = 0, ry = 0
      function contact(px: number, py: number) {
        const depth = -((x + px - sx) * nx + (y + py - sy) * ny)
        if (depth > penetration) {
          penetration = depth
          rx = px
          ry = py
        }
      }
      for (let j = 0; j < vertices.length; j++) {
        const a = vertices[j]
        if (x + a.x >= minX && x + a.x <= maxX) contact(a.x, a.y)
        if (!ledge) continue
        // An overhanging box can pivot on a ledge between two of its corners.
        const b = vertices[(j + 1) % vertices.length]
        for (const edge of [minX, maxX]) {
          const u = (edge - x - a.x) / (b.x - a.x)
          if (u > 0 && u < 1) contact(edge - x, a.y + (b.y - a.y) * u)
        }
      }
      if (!penetration) continue
      x += penetration * nx
      y += penetration * ny
      const contactVx = vx - spin * ry, contactVy = vy + spin * rx
      const normalSpeed = contactVx * nx + contactVy * ny
      if (normalSpeed >= 0) continue
      if (!beltSpeed) impact ??= { time: i * step, x: x + rx, y: y + ry }

      // A corner hit can tip the box. Friction opposes slip along the face.
      const normalArm = rx * ny - ry * nx
      const restitution = normalSpeed < -45 && !damping ? .17 : 0
      const impulse = -(1 + restitution) * normalSpeed / (1 + normalArm ** 2 / inertia)
      vx += impulse * nx
      vy += impulse * ny
      spin += impulse * normalArm / inertia
      const tangentArm = rx * nx + ry * ny
      const slip = -vx * ny + vy * nx + spin * tangentArm - beltSpeed
      const limit = friction * impulse
      const drag = Math.max(-limit, Math.min(limit, -slip / (1 + tangentArm ** 2 / inertia)))
      vx -= drag * ny
      vy += drag * nx
      spin += drag * tangentArm / inertia
      if (damping) {
        const retained = Math.exp(-damping * step)
        vx *= retained
        spin *= retained
        if (Math.hypot(vx, vy) < 12 && Math.abs(spin) < .12) {
          // A face can settle once both corners support the centre of mass.
          for (let j = 0; j < vertices.length; j++) {
            const a = vertices[j], b = vertices[(j + 1) % vertices.length]
            if (a.x * b.x > 0 || Math.abs(y + a.y - sy) > .6 || Math.abs(y + b.y - sy) > .6) continue
            angle -= Math.atan((b.y - a.y) / (b.x - a.x))
            const [cx, cy] = corners[j]
            y = sy - cx * Math.sin(angle) - cy * Math.cos(angle)
            atRest = true
            break
          }
        }
      }
    }
    const pose = { x, y, angle: angle / radians }
    frames.push(pose)
    if (atRest || options.collected?.(pose)) break
  }

  function at(time: number): ParcelPose {
    const index = Math.max(0, time / step)
    const i = Math.floor(index)
    if (i >= frames.length - 1) return frames[frames.length - 1]
    const a = frames[i], b = frames[i + 1], u = index - i
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, angle: a.angle + (b.angle - a.angle) * u }
  }

  return { at, impact }
}
