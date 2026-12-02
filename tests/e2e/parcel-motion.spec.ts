import { expect, test, type Page } from '@playwright/test'

async function followDeliveries(page: Page, code: 429 | 503, duration: number) {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.clock.install()
  await page.goto('/' + code)
  const scene = page.locator(code === 429 ? '[data-hamster-scene]' : '.unavailable-scene')
  await expect(scene).toHaveAttribute('data-time', /\d/)
  if (code === 429) await expect(scene).toHaveAttribute('data-phase', 'close-up')
  const nodes = await scene.locator('*').count()
  const sampler = await scene.evaluateHandle(root => {
    const parcels = [...root.querySelectorAll<SVGGElement>('[data-part="sky-parcels"] > g, [data-parcel="0"]')]
    const dust = [...root.querySelectorAll<SVGGElement>('[data-part="impact-dust"] > g')]
    const shadows = root.querySelectorAll<SVGUseElement>('[data-part="drop-ground-shadows"] > use')
    const camera = root.querySelector<SVGGElement>('[data-part="camera"]')!
    const opening = camera.getScreenCTM()!
    const openingRight = (camera.ownerSVGElement!.getBoundingClientRect().right - opening.e) / opening.a
    const tracks = parcels.map(() => [] as { x: number; y: number; angle: number; time: number; hit: boolean; rightClearance?: number }[])
    const timer = setInterval(() => {
      const view = shadows.length ? camera.getScreenCTM() : null
      parcels.forEach((parcel, i) => {
        const transform = parcel.transform.baseVal.getItem(0).matrix
        const angle = parcel.transform.baseVal.getItem(1).angle
        let rightClearance: number | undefined
        if (view && transform.e > 700 && transform.f > 500) {
          const trailingEdge = Math.min(parcel.getBoundingClientRect().left, shadows[i].getBoundingClientRect().left)
          rightClearance = (trailingEdge - view.e) / view.a - openingRight
        }
        tracks[i].push({ x: transform.e, y: transform.f, angle, rightClearance, time: Number(root.getAttribute('data-time')),
          hit: !!dust[i] && dust[i].getAttribute('transform') !== 'scale(0)' })
      })
    }, 32)
    return () => { clearInterval(timer); return tracks }
  })
  await page.clock.runFor(duration)
  const tracks = await sampler.evaluate(finish => finish())
  expect(await scene.locator('*').count()).toBe(nodes)
  return tracks
}

test('429 parcels travel downhill and clear the opening close-up before recycling', async ({ page }) => {
  const tracks = await followDeliveries(page, 429, 18000)
  const sides = new Set<number>()
  expect(tracks).toHaveLength(10)
  for (const track of tracks) {
    const hit = track.findIndex(p => p.hit)
    expect(hit).toBeGreaterThanOrEqual(0)
    const side = Math.sign(track[hit].x - 700)
    sides.add(side)
    const wrap = track.findIndex((p, i) => i > hit && p.y < 0 && track[i - 1].y > 500)
    expect(wrap).toBeGreaterThan(hit)
    const exit = track[wrap - 1]
    if (side < 0) expect(exit.x).toBeLessThan(-40)
    else expect(exit.rightClearance).toBeGreaterThan(0)
    const downhill = track.slice(hit, wrap)
    expect(downhill.every((p, i) => !i || side * (p.x - downhill[i - 1].x) >= -.01)).toBe(true)
  }
  expect([...sides].sort()).toEqual([-1, 1])
})

test('429 grounds the foreground cartons and both pushers at their drawn corners and soles', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/429')
  const scene = page.locator('[data-hamster-scene]')
  await expect(scene).toHaveAttribute('data-phase', 'wide')
  const geometry = await scene.evaluate(root => {
    const svg = root.querySelector('svg')!
    const resolve = (use: SVGUseElement) => svg.getElementById(use.href.baseVal.slice(1))!
    const boxes = [...svg.querySelectorAll<SVGUseElement>('[data-part="pile-front"] use, [data-part="hero-box"] use, [data-part="left-box"] use')]
    const corners = [[-29,-5], [15,-12], [32,2], [-12,9]]
    const attached = boxes.every(box => {
      const parts = resolve(box).querySelectorAll('use')
      if (parts.length !== 2) return false
      const contact = resolve(parts[0]).querySelector<SVGPathElement>('path:last-child')!
      return corners.every(([x,y]) => contact.isPointInFill(new DOMPoint(x,y)))
    })
    const scales = [...svg.querySelectorAll<SVGUseElement>('[data-part="pile-front"] use')].map(
      box => box.transform.baseVal.getItem(2).matrix.a)
    const feetAttached = [...svg.querySelectorAll('[data-actor]')].every(actor => {
      const contacts = actor.querySelectorAll<SVGEllipseElement>('.foot-contact')
      return contacts.length === 2 && ['back', 'front'].every((foot, i) => {
        const stride = actor.querySelector<SVGGElement>('.ham-foot-' + foot)!.transform.baseVal
        const offset = stride.numberOfItems ? stride.getItem(0).matrix.e : 0
        return Math.abs(contacts[i].cx.baseVal.value - ([-32, 29][i] + offset)) < .02 && contacts[i].cy.baseVal.value === 7
      })
    })
    const drops = [...svg.querySelectorAll<SVGGElement>('[data-part="sky-parcels"] > g')]
    const stamps = svg.querySelectorAll<SVGUseElement>('.ham-shadow, [data-part="drop-ground-shadows"] use')
    return { attached, scales, feetAttached, painted: [...stamps].every(use => resolve(use).localName === 'path'),
      workers: svg.querySelectorAll('.ham-shadow').length,
      dyedDrops: drops.filter(box => getComputedStyle(box).getPropertyValue('--parcel-top')).length }
  })
  expect(geometry.attached).toBe(true)
  expect(geometry.scales).toHaveLength(6)
  expect(Math.max(...geometry.scales)).toBeLessThan(1.36)
  expect(geometry.workers).toBe(9)
  expect(geometry.feetAttached).toBe(true)
  expect(geometry.painted).toBe(true)
  expect(geometry.dyedDrops).toBe(0)
  await expect(scene.locator('filter, mask, [filter], [mask]')).toHaveCount(0)
})

test('503 belt wraps continuously around the roller and carries its ribs over the turn', async ({ page }) => {
  await page.clock.install()
  await page.goto('/503')
  const scene = page.locator('.unavailable-scene')
  await expect(scene).toHaveAttribute('data-time', /\d/)
  await expect(scene.locator('filter, mask, [filter], [mask]')).toHaveCount(0)
  const stamps = scene.locator('[data-part="ground-shadows"] use, [data-part="belt-shadows"] use, [data-tread-shade]')
  await expect(stamps).toHaveCount(15)
  expect(await stamps.evaluateAll(uses => {
    const refs = new Set(uses.map(use => use.getAttribute('href')!))
    return refs.size === 1 && document.getElementById(uses[0].getAttribute('href')!.slice(1))?.localName === 'path'
  })).toBe(true)
  const wrap = scene.locator('[data-part="belt-wrap"]')
  expect(await wrap.evaluate(el => [[12,-5], [25,0], [30,12], [25,24]].every(
    ([x,y]) => (el as SVGPathElement).isPointInFill(new DOMPoint(x,y))))).toBe(true)
  for (const tick of [16, 48, 160]) {
    await page.clock.runFor(tick)
    const aligned = await scene.evaluate(root => {
      const phase = root.querySelector<SVGPathElement>('[data-part="belt-ribs"]')!.transform.baseVal.getItem(0).matrix.e
      return [...root.querySelectorAll<SVGPathElement>('[data-turn-rib]')].every((rib, i) => {
        const arc = phase + 24 * i
        if (arc >= 20 * (Math.PI - Math.atan2(16, 20))) return rib.style.display === 'none'
        const p = rib.transform.baseVal.getItem(0).matrix
        return Math.hypot(p.e - 20 * Math.sin(arc / 20), p.f - 20 * (1 - Math.cos(arc / 20))) < .01
      })
    })
    expect(aligned).toBe(true)
  }
})

test('503 parcels tumble down the carton ledges and brake within a box length at the frame edge', async ({ page }) => {
  const [track] = await followDeliveries(page, 503, 28000)
  const wraps = track.flatMap((p, i) => i && p.x < 0 && track[i - 1].x > 1100 ? [i] : [])
  expect(wraps.length).toBeGreaterThanOrEqual(2)
  const delivery = track.slice(wraps[0], wraps[1])
  const onBelt = delivery.filter(p => p.x > 40 && p.x < 590)
  expect(onBelt.length).toBeGreaterThan(20)
  expect(onBelt.every(p => p.y === 200 && p.angle === 0)).toBe(true)
  const touchdown = delivery.find(p => {
    const a = p.angle * Math.PI / 180
    return p.x > 1050 && p.y + 35*Math.abs(Math.sin(a)) + 30*Math.abs(Math.cos(a)) >= 659
  })!
  expect(touchdown.x).toBeLessThan(1184)
  expect(touchdown.angle).toBeGreaterThan(360)
  const last = delivery.at(-1)!
  expect(last.x - touchdown.x).toBeLessThan(90)
  const braked = delivery.find(p => p.time >= touchdown.time + .52)!
  expect(Math.abs(last.x - braked.x)).toBeLessThan(4)
  expect(last.x - Math.hypot(35,30)).toBeGreaterThan(1184)
  expect(delivery.slice(-30).every(p => p.x === last.x && p.y === last.y && p.angle === last.angle)).toBe(true)
  await expect(page.locator('[data-part="hopper-front"], [data-part="outfeed-ribs"]')).toHaveCount(0)
})
