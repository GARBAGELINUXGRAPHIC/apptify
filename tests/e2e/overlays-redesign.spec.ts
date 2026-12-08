import { activeCard, openComponent } from './component-navigation'
import { expect, test, type Page } from '@playwright/test'



test('image wheel zoom responds to tiny deltas and preserves its focal point across event batches', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openComponent(page, 'apple-image')
  await activeCard(page).locator('.apple-image__trigger').first().click()
  const viewer = page.getByRole('dialog', { name: '图片预览', exact: true })
  const image = viewer.locator('.apple-viewer-image')
  await expect(image).toBeVisible()
  await expect(viewer).toHaveAttribute('data-phase', 'open')
  const scale = async () => Number(await viewer.getAttribute('data-scale'))
  const original = (await image.boundingBox())!
  const point = { x: original.x + original.width * 0.5, y: original.y + original.height * 0.4 }
  await viewer.dispatchEvent('wheel', { deltaY: -0.5, clientX: point.x, clientY: point.y })
  await expect.poll(scale).toBeCloseTo(Math.exp(0.001), 5)
  await viewer.evaluate((element, point) => {
    for (let i = 0; i < 24; i++) element.dispatchEvent(new WheelEvent('wheel', { deltaY: -10, clientX: point.x, clientY: point.y, bubbles: true, cancelable: true }))
  }, point)
  await expect.poll(scale).toBeCloseTo(Math.exp(0.481), 5)
  const zoomed = (await image.boundingBox())!
  expect(zoomed.x + zoomed.width * 0.5).toBeCloseTo(point.x, 1)
  expect(zoomed.y + zoomed.height * 0.4).toBeCloseTo(point.y, 1)
  await page.waitForTimeout(150)
  await expect.poll(scale).toBeCloseTo(Math.exp(0.481), 5)
  await viewer.dispatchEvent('wheel', { deltaY: 240.5, clientX: point.x, clientY: point.y })
  await expect.poll(scale).toBeCloseTo(1, 5)
  await page.mouse.move(point.x, point.y)
  await page.mouse.down()
  await page.mouse.move(point.x + 40, point.y + 30, { steps: 5 })
  await page.mouse.up()
  await expect.poll(async () => (await image.boundingBox())!.x).toBeCloseTo(original.x, 1)
  await viewer.getByRole('button', { name: '向左旋转90度', exact: true }).click()
  await expect(image).toHaveCSS('transform', 'matrix(0, -1, 1, 0, 0, 0)')
  await page.screenshot({ path: '/tmp/apptify-checks/image-continuous-zoom.png' })
  await viewer.getByRole('button', { name: '下一张', exact: true }).click()
  await expect(viewer.locator('.apple-viewer-slide.is-current')).toHaveCount(1)
  await expect(image).toHaveAttribute('src', /airpods/)
  await expect(image).toBeVisible()
  await expect.poll(scale).toBeCloseTo(1, 5)
  await expect(image).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)')
})

for (const width of [390, 1440]) {
  test(`compact image hover zooms its surface while keeping layout stationary at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await openComponent(page, 'apple-image')
    const figure = activeCard(page).locator('.component-demo .apple-image').first()
    const surface = figure.locator('.apple-image__surface')
    await expect(figure).toHaveClass(/apple-image--loaded/)
    await figure.scrollIntoViewIfNeeded()
    const bounds = await figure.boundingBox()
    const footer = await activeCard(page).locator('.documentation-entry').boundingBox()
    // Move the pointer without Playwright scrolling the layout during the measurement.
    const surfaceBounds = (await surface.boundingBox())!
    await page.mouse.move(surfaceBounds.x + surfaceBounds.width / 2, surfaceBounds.y + surfaceBounds.height / 2)
    await expect(surface).toHaveCSS('transform', 'matrix(1.04, 0, 0, 1.04, 0, 0)')
    expect(await figure.boundingBox()).toEqual(bounds)
    expect(await activeCard(page).locator('.documentation-entry').boundingBox()).toEqual(footer)
    expect(await figure.evaluate(element => getComputedStyle(element).transform)).toBe('none')
    await page.screenshot({ path: `/tmp/apptify-checks/image-hover-${width}.png` })
    await figure.locator('.apple-image__trigger').first().click()
    const viewer = page.getByRole('dialog', { name: '图片预览', exact: true })
    await expect(viewer).toBeVisible()
    const viewerBounds = await viewer.boundingBox()
    expect(viewerBounds?.width).toBe(width)
    expect(viewerBounds?.height).toBe(900)
    await page.keyboard.press('Escape')
    await expect(viewer).toHaveCount(0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await surface.hover()
    await expect.poll(() => surface.evaluate(element => getComputedStyle(element).transform)).toBe('none')
  })
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /让界面自然，\s*让细节动人。/ })).toBeVisible()
})

for (const width of [1440, 390]) {
  for (const example of [
    { tag: 'apple-dialog', trigger: '打开对话框', title: '保存更改？', axis: 'y' },
    { tag: 'apple-drawer', trigger: '打开抽屉', title: '偏好设置', axis: 'x' },
    { tag: 'apple-sheet', trigger: '打开底部面板', title: '分享这份灵感', axis: 'y' },
    { tag: 'apple-action-sheet', trigger: '选择操作', title: '山间的一刻', axis: 'y' },
  ]) {
    test(`${example.tag} keeps its DOM and scroll lock during a moving exit at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await openComponent(page, example.tag)
      const trigger = page.getByRole('button', { name: example.trigger, exact: true })
      await trigger.click()
      const dialog = page.getByRole('dialog', { name: example.title, exact: true })
      await expect(dialog).toBeVisible()
      await expect(page.locator('.apple-modal-presence-enter-active')).toHaveCount(0)
      if (example.tag === 'apple-action-sheet') {
        await expect(dialog).toHaveCSS('border-radius', '10px 10px 0px 0px')
        const group = dialog.locator('.apple-action-sheet-items')
        const bounds = (await group.boundingBox())!
        let top = bounds.y
        for (const row of await group.getByRole('button').all()) {
          await expect(row).toHaveCSS('margin', '0px')
          const box = (await row.boundingBox())!
          expect(box.x).toBeCloseTo(bounds.x, 0)
          expect(box.width).toBeCloseTo(bounds.width, 0)
          expect(box.y).toBeCloseTo(top, 0)
          top += box.height
        }
      }
      const moving = await dialog.evaluate(async (element, axis) => {
        element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
        await Promise.resolve()
        await Promise.resolve()
        const surface = element.closest('.apple-overlay-backdrop')!
        const animation = surface.getAnimations()[0]!
        animation.pause()
        animation.currentTime = Number(animation.effect!.getTiming().duration) * .4
        await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
        const style = getComputedStyle(element)
        const matrix = new DOMMatrixReadOnly(style.transform)
        const result = { offset: axis === 'x' ? matrix.m41 : matrix.m42, opacity: style.opacity, retained: element.isConnected, locked: document.body.style.overflow, leaving: surface.classList.contains('apple-modal-presence-leave-active') }
        animation.play()
        return result
      }, example.axis)
      expect(moving.retained).toBe(true)
      expect(moving.locked).toBe('hidden')
      expect(moving.leaving).toBe(true)
      expect(moving.offset).toBeGreaterThan(0)
      if (example.tag === 'apple-dialog') {
        expect(Number(moving.opacity)).toBeGreaterThan(0)
        expect(Number(moving.opacity)).toBeLessThan(1)
      } else expect(moving.opacity).toBe('1')
      await expect(dialog).toHaveCount(0)
      expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
      await expect(trigger).toBeFocused()
    })
  }

  test(`image preview uses wheel zoom and returns to its thumbnail while retaining its lock at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await openComponent(page, 'apple-image')
    const trigger = activeCard(page).locator('.apple-image__trigger').first()
    await trigger.click()
    const viewer = page.getByRole('dialog', { name: '图片预览', exact: true })
    await expect(viewer).toBeVisible()
    await expect(viewer.locator('.apple-viewer-image')).toBeVisible()
    await expect.poll(() => viewer.locator('.apple-viewer-image').evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    await expect(viewer).toHaveAttribute('data-phase', 'open')
    const before = Number(await viewer.getAttribute('data-scale'))
    await viewer.hover()
    await page.mouse.wheel(0, -120)
    await expect.poll(async () => Number(await viewer.getAttribute('data-scale'))).toBeGreaterThan(before)
    if (width === 390) await viewer.press('ArrowRight')
    else await viewer.getByRole('button', { name: '下一张', exact: true }).click()
    await expect(viewer.locator('.apple-viewer-slide.is-current')).toHaveCount(1)
    await expect(viewer).toHaveAttribute('data-phase', 'open')
    await expect(viewer.locator('.apple-viewer-image')).toHaveAttribute('src', /airpods-max-orange/)
    await expect(viewer.locator('.apple-viewer-image')).toBeVisible()
    const displayed = await viewer.locator('.apple-viewer-image').evaluate(element => {
      const image = element as HTMLImageElement
      const rect = image.getBoundingClientRect()
      return { width: rect.width, height: rect.height, naturalWidth: image.naturalWidth, opacity: Number(getComputedStyle(image.parentElement!).opacity) }
    })
    expect(displayed.width).toBeGreaterThan(250)
    expect(displayed.height).toBeGreaterThan(250)
    expect(displayed.naturalWidth).toBeGreaterThan(0)
    expect(displayed.opacity).toBe(1)
    await page.screenshot({ path: `/tmp/apptify-checks/lightbox-redesign-${width}.png` })
    const returning = await viewer.evaluate(async panel => {
      const photo = panel.querySelector('.apple-viewer-image')!
      const before = photo.getBoundingClientRect().toJSON()
      panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await new Promise(resolve => setTimeout(resolve, 80))
      return { phase: panel.getAttribute('data-phase'), locked: document.body.style.overflow, before, during: photo.getBoundingClientRect().toJSON(), opacity: getComputedStyle(panel).opacity }
    })
    expect(returning.phase).toBe('closing')
    expect(returning.locked).toBe('hidden')
    expect(returning.opacity).toBe('1')
    expect(returning.during.width).toBeLessThan(returning.before.width)
    expect(returning.during.width).toBeGreaterThan(0)
    await expect(viewer).toHaveCount(0)
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
    await expect(trigger).toBeFocused()
  })
}

test('service toasts take 520ms to slide horizontally in and out without fading', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await openComponent(page, 'apple-snackbar')
  await page.getByRole('button', { name: '成功提示', exact: true }).click()
  const toast = page.locator('.apple-snackbar').filter({ hasText: '你的更改已保存' })
  await expect(toast).toHaveCount(1)
  const sample = (element: Element) => {
    const style = getComputedStyle(element)
    const matrix = new DOMMatrixReadOnly(style.transform)
    return { x: matrix.m41, y: matrix.m42, opacity: style.opacity, duration: style.transitionDuration }
  }
  const entering = await toast.evaluate(sample)
  expect(entering.x).toBeGreaterThan(0)
  expect(entering.y).toBe(0)
  expect(entering.opacity).toBe('1')
  expect(entering.duration).toBe('0.52s')
  await expect(page.locator('.apple-toast-enter-active')).toHaveCount(0)
  await expect.poll(() => toast.evaluate(element => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41)).toBe(0)
  await toast.getByRole('button', { name: '关闭通知' }).click()
  await expect(page.locator('.apple-toast-leave-active')).toHaveCount(1)
  await expect.poll(async () => (await toast.evaluate(sample)).x).toBeGreaterThan(0)
  const leaving = await toast.evaluate(sample)
  expect(leaving.y).toBe(0)
  expect(leaving.opacity).toBe('1')
  expect(leaving.duration).toBe('0.52s')
  await expect(toast).toHaveCount(0)
})

test('the remaining notification moves the full gap upward over 520ms after a dismissal', async ({ page }) => {
  await openComponent(page, 'apple-snackbar')
  await page.getByRole('button', { name: '堆叠提示', exact: true }).click()
  const first = page.locator('.apple-snackbar').filter({ hasText: '第一条消息' })
  const remaining = page.locator('.apple-snackbar-position').filter({ hasText: '第二条消息' })
  await expect(remaining).toBeVisible()
  await expect(page.locator('.apple-toast-enter-active')).toHaveCount(0)
  const landing = (await first.boundingBox())!.y
  const start = (await remaining.boundingBox())!.y

  await first.getByRole('button', { name: '关闭通知' }).click()
  await expect(first).toHaveClass(/apple-toast-leave-active/)
  expect((await remaining.boundingBox())!.y).toBe(start)
  await expect(remaining).toHaveClass(/apple-toast-stack-move/, { timeout: 1800 })
  const movement = await remaining.evaluate(element => {
    const transition = element.getAnimations().find(animation => animation instanceof CSSTransition && animation.transitionProperty === 'transform')!
    const duration = Number(transition.effect!.getTiming().duration)
    transition.pause()
    transition.currentTime = 0
    const from = element.getBoundingClientRect().top
    transition.currentTime = duration / 2
    const halfway = element.getBoundingClientRect().top
    transition.play()
    return { duration, from, halfway }
  })
  expect(movement.duration).toBe(520)
  expect(movement.from).toBeCloseTo(start)
  expect(movement.halfway).toBeGreaterThan(landing)
  expect(movement.halfway).toBeLessThan(start)
  await expect.poll(async () => (await remaining.boundingBox())!.y).toBeCloseTo(landing)
})

for (const width of [390, 1440]) {
  test(`service notifications stack below the visible Navibar at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const mobile = width === 390
    if (mobile) await page.evaluate(() => localStorage.setItem('apptify:preferences', JSON.stringify({ theme: 'dark' })))
    await openComponent(page, 'apple-snackbar')
    await page.getByRole('button', { name: '堆叠提示', exact: true }).click()

    const nav = page.locator('.site-nav > .apple-navibar__bar')
    const stack = page.locator('.apple-snackbar-stack')
    const first = stack.locator('.apple-snackbar').filter({ hasText: '第一条消息' })
    const second = stack.locator('.apple-snackbar').filter({ hasText: '第二条消息' })
    await expect(first.locator('strong')).toHaveText('成功')
    await expect(first).toHaveCSS('backdrop-filter', 'blur(12px) saturate(2)')
    await expect(first).toHaveCSS('background-color', mobile ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.5)')
    await expect(page.locator('.apple-toast-enter-active')).toHaveCount(0)

    const firstBounds = (await first.boundingBox())!
    const secondBounds = (await second.boundingBox())!
    const navBounds = (await nav.boundingBox())!
    const edge = mobile ? 12 : 16
    expect(firstBounds.y).toBe(navBounds.y + navBounds.height + edge)
    expect(firstBounds.x + firstBounds.width).toBe(width - edge)
    expect(secondBounds.x).toBe(firstBounds.x)
    expect(secondBounds.y).toBe(firstBounds.y + firstBounds.height + 10)
    expect((await first.locator('.apple-snackbar-symbol').boundingBox())!.x).toBeLessThan((await first.locator('strong').boundingBox())!.x)

    await nav.evaluate(element => { (element as HTMLElement).style.height = '86px' })
    await expect(stack).toHaveCSS('top', `${86 + edge}px`)
    await nav.evaluate(element => { (element as HTMLElement).hidden = true })
    await expect(stack).toHaveCSS('top', `${edge}px`)
    await nav.evaluate(element => { (element as HTMLElement).hidden = false })
    await expect(stack).toHaveCSS('top', `${86 + edge}px`)
  })
}

test('popover uses translucent backdrop filtering and retains its panel through leave', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await openComponent(page, 'apple-popover')
  const trigger = page.getByRole('button', { name: '更多选项', exact: true })
  await trigger.click()
  const popover = page.locator('.apple-popover')
  await expect(popover).toBeVisible()
  const glass = await popover.evaluate(element => {
    const style = getComputedStyle(element)
    return { filter: style.backdropFilter, background: style.backgroundColor }
  })
  expect(glass.filter).toBe('blur(12px) saturate(2)')
  expect(glass.background).toBe('rgba(255, 255, 255, 0.5)')
  await expect.poll(() => popover.evaluate(el => el.getAnimations().length)).toBe(0)
  await page.keyboard.press('Escape')
  await expect(page.locator('.apple-popover-presence-leave-active')).toHaveCount(1)
  await expect(popover).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

test('closing a nested dialog does not expose the lower layer to a second Escape until leave finishes', async ({ page }) => {
  await openComponent(page, 'apple-dialog')
  await page.getByRole('button', { name: '多层对话框', exact: true }).click()
  await page.getByRole('button', { name: '打开第二层', exact: true }).click()
  const top = page.getByRole('dialog', { name: '第二层对话框', exact: true })
  const lower = page.getByRole('dialog', { name: '第一层对话框', exact: true })
  await expect(top).toBeVisible()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await expect(top).toHaveCount(0)
  await expect(lower).toBeVisible()
  await expect(lower).toHaveAttribute('aria-modal', 'true')
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden')
  await page.keyboard.press('Escape')
  await expect(lower).toHaveCount(0)
})

test('account example replaces its popup and Escape returns to the page', async ({ page }) => {
  const trigger = page.getByRole('button', { name: '打开用户菜单', exact: true })
  await trigger.click()
  const popup = page.getByRole('dialog', { name: '用户菜单', exact: true })
  await popup.getByRole('button', { name: /Login/ }).click()
  const dialog = page.getByRole('dialog', { name: '登录示例', exact: true })
  await expect(dialog).toBeVisible()
  await expect(popup).toHaveCount(0)
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
})
