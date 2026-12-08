import { expect, test } from '@playwright/test'

test('settings columns follow the component directory layout at each breakpoint', async ({ page }) => {
  const bounds = (selector: string) => page.locator(selector).evaluate(element => {
    const { x, width } = element.getBoundingClientRect()
    return { x, width }
  })
  const treeSelector = '.directory-tree .apple-tree'

  for (const width of [1440, 1024, 900, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/components')
    const content = await bounds('.components-content')
    const tree = width > 900 ? await bounds(treeSelector) : null

    await page.goto('/settings')
    expect(await bounds('.settings-content'), `content at ${width}px`).toEqual(content)
    if (tree) {
      expect(await bounds(treeSelector), `tree at ${width}px`).toEqual(tree)
    } else {
      await expect(page.locator(treeSelector)).toBeHidden()
      await expect(page.getByRole('button', { name: '展开目录', exact: true })).toBeVisible()
    }
  }
})

test('mobile settings directory animates a branch without resizing the dialog', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/settings')
  await page.getByRole('button', { name: '展开目录', exact: true }).click()
  const dialog = page.getByRole('dialog')
  const root = dialog.getByRole('treeitem', { name: '设置', exact: true })
  await expect(root).toHaveAttribute('aria-expanded', 'true')
  const collapsed = await root.evaluate(async element => {
    const branch = element.querySelector<HTMLElement>(':scope > .apple-tree__branch')!
    const before = branch.offsetHeight
    const dialog = element.closest('[role="dialog"]') as HTMLElement
    const dialogBefore = dialog.offsetHeight
    element.querySelector<HTMLElement>(':scope > .apple-tree__row')!.click()
    await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    return { before, during: branch.offsetHeight, dialogBefore, dialogDuring: dialog.offsetHeight }
  })
  expect(collapsed.during).toBeGreaterThan(0)
  expect(collapsed.during).toBeLessThan(collapsed.before)
  expect(collapsed.dialogDuring).toBe(collapsed.dialogBefore)
  await expect(root.locator(':scope > .apple-tree__branch')).toBeHidden()
})

test('appearance has four navigable settings with responsive columns and live demonstrations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/settings')
  const tree = page.getByRole('tree', { name: '设置目录' })
  const appearance = tree.getByRole('treeitem', { name: '外观设置', exact: true })
  await expect(appearance).toHaveAttribute('aria-level', '2')
  await expect(appearance).toHaveAttribute('aria-expanded', 'true')
  for (const label of ['主题', '动效', '点击波纹', '玻璃效果']) {
    await expect(tree.getByRole('treeitem', { name: label, exact: true })).toHaveAttribute('aria-level', '3')
  }
  await tree.getByRole('treeitem', { name: '玻璃效果', exact: true }).click()
  await expect(page.locator('#setting-glass')).toBeFocused()
  await expect(tree.getByRole('treeitem', { name: '玻璃效果', exact: true })).toHaveAttribute('aria-selected', 'true')
  await tree.getByRole('treeitem', { name: '设置', exact: true }).locator('.apple-tree__row').first().click()
  await expect(appearance).toHaveCount(0)
  await tree.getByRole('treeitem', { name: '设置', exact: true }).locator('.apple-tree__row').first().click()
  await expect(appearance).toBeVisible()
  const panel = await page.locator('.settings-content').boundingBox()
  const sidebar = await page.locator('.settings-sidebar').boundingBox()
  expect(panel!.width).toBeGreaterThan(840)
  expect(await page.locator('.settings-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(2)
  expect(sidebar!.x + sidebar!.width).toBeLessThan(panel!.x)
  await expect(page.locator('.settings-grid > .apple-card')).toHaveCount(4)
  await expect(page.locator('.settings-grid .specimen-caption')).toHaveCount(0)
  const motion = page.getByRole('radiogroup', { name: '全局动效', exact: true })
  await motion.getByText('完整', { exact: true }).click()
  const accordion = page.locator('.motion-sample').getByRole('button', { name: '预览效果', exact: true })
  const rippleButton = page.getByRole('button', { name: '点击测试波纹', exact: true })
  await expect(accordion).toHaveAttribute('aria-expanded', 'true', { timeout: 6000 })
  await expect(accordion).toHaveAttribute('aria-expanded', 'false', { timeout: 6000 })
  await rippleButton.hover()
  await page.mouse.down()
  await expect(rippleButton.locator('.v-ripple__container')).toHaveCount(1)
  await page.mouse.up()
  await expect(rippleButton.locator('.v-ripple__container')).toHaveCount(0)
  await expect(page.locator('.glass-sample-colors')).toHaveCSS('animation-name', /sample-glass/)
  await page.getByRole('switch', { name: '点击波纹', exact: true }).uncheck()
  await rippleButton.click()
  await expect(rippleButton.locator('.v-ripple__container')).toHaveCount(0)
  await motion.getByText('减弱', { exact: true }).click()
  await expect(page.locator('.motion-sample .apple-accordion__region')).toHaveCSS('transition-duration', '0.08s')
  await motion.getByText('关闭', { exact: true }).click()
  const expanded = await accordion.getAttribute('aria-expanded')
  await page.waitForTimeout(2800)
  await expect(accordion).toHaveAttribute('aria-expanded', expanded!)
  await expect(page.locator('.motion-sample .apple-accordion__region')).toHaveCSS('transition-duration', '0s')
  await accordion.click()
  await expect(accordion).toHaveAttribute('aria-expanded', expanded === 'true' ? 'false' : 'true')
  await expect(page.locator('.glass-sample-colors')).toHaveCSS('animation-name', 'none')
})


test('glass resets independently to fifty percent opacity and twelve pixel blur', async ({ page }) => {
  await page.goto('/settings')
  await page.getByRole('button', { name: '深色', exact: true }).click()
  await page.getByRole('radiogroup', { name: '全局动效', exact: true }).getByText('关闭', { exact: true }).click()
  const opacity = page.getByRole('slider', { name: '玻璃不透明度', exact: true })
  const blur = page.getByRole('slider', { name: '玻璃模糊', exact: true })
  await expect(opacity).toHaveValue('50')
  await opacity.focus()
  await opacity.press('End')
  await blur.focus()
  await blur.press('End')
  await page.getByRole('button', { name: '恢复默认玻璃效果', exact: true }).click()
  await expect(opacity).toHaveValue('50')
  await expect(blur).toHaveValue('12')
  await expect(page.getByRole('button', { name: '深色', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.settings-page')).toHaveAttribute('data-preview-motion', 'none')
  await page.reload()
  await expect(opacity).toHaveValue('50')
  await expect(blur).toHaveValue('12')
})

test('glass reset buttons are centered on their slider tracks', async ({ page }) => {
  await page.goto('/settings')

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })

    for (const name of ['玻璃不透明度', '玻璃模糊']) {
      const slider = page.getByRole('slider', { name, exact: true })
      const centerOffset = await slider.evaluate(element => {
        const button = element.closest('.setting-control-row')!.querySelector('button')!
        const track = element.getBoundingClientRect()
        const reset = button.getBoundingClientRect()
        return (reset.top + reset.bottom - track.top - track.bottom) / 2
      })
      expect(centerOffset, `${name} at ${width}px`).toBeCloseTo(0, 0)
    }
  }
})

test('individual resets preserve other settings and follow the resolved system theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    if (!localStorage.getItem('apptify:preferences')) localStorage.setItem('apptify:preferences', JSON.stringify({
      theme: 'system', motion: 'full', ripple: false, glass: { opacity: 80, blur: 20 },
      themeTokens: { light: { bg: '#112233', accent: '#223344' }, dark: { bg: '#334455', accent: '#445566' } },
    }))
  })
  await page.goto('/settings')
  const preferences = () => page.evaluate(() => JSON.parse(localStorage.getItem('apptify:preferences')!))
  await page.getByRole('button', { name: '恢复默认页面背景', exact: true }).click()
  let stored = await preferences()
  expect(stored.theme).toBe('system')
  expect(stored.themeTokens.dark).toEqual({ accent: '#445566' })
  expect(stored.themeTokens.light).toEqual({ bg: '#112233', accent: '#223344' })
  await page.emulateMedia({ colorScheme: 'light' })
  await page.getByRole('button', { name: '恢复默认强调色', exact: true }).click()
  stored = await preferences()
  expect(stored.themeTokens.light).toEqual({ bg: '#112233' })
  expect(stored.themeTokens.dark).toEqual({ accent: '#445566' })
  await page.getByRole('button', { name: '恢复默认玻璃不透明度', exact: true }).click()
  expect((await preferences()).glass).toEqual({ opacity: 50, blur: 20 })
  await page.getByRole('button', { name: '恢复默认玻璃模糊', exact: true }).click()
  expect((await preferences()).glass).toEqual({ opacity: 50, blur: 12 })
  await page.getByRole('button', { name: '恢复默认点击波纹', exact: true }).click()
  expect((await preferences()).ripple).toBe(true)
  expect((await preferences()).motion).toBe('full')
  await page.getByRole('button', { name: '恢复默认动效', exact: true }).click()
  expect((await preferences()).motion).toBe('auto')
  await page.getByRole('button', { name: '恢复默认主题', exact: true }).click()
  expect((await preferences()).theme).toBe('light')
  await page.reload()
  stored = await preferences()
  expect(stored.themeTokens.light).toEqual({ bg: '#112233' })
  expect(stored.themeTokens.dark).toEqual({ accent: '#445566' })
  await expect(page.getByRole('slider', { name: '玻璃不透明度', exact: true })).toHaveValue('50')
  await expect(page.getByRole('switch', { name: '点击波纹', exact: true })).toBeChecked()
  await page.setViewportSize({ width: 390, height: 844 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
