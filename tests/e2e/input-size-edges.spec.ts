import { expect, test } from '@playwright/test'

const sizes = ['xs', 's', 'm', 'l', 'xl']
const heights = [24, 28, 36, 44, 52]
const fonts = [12, 13, 14, 15, 16]

for (const width of [1280, 320]) {
  test(`input actions inherit size through slots and wrappers at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/tests/e2e/fixtures/input-size-edges.html')
    await expect(page.locator('#outside')).toBeVisible()
    for (let index = 0; index < sizes.length; index++) {
      await page.evaluate(size => { (window as any).inputEdges.size.value = size }, sizes[index])
      await expect(page.locator('#prefix-button > .apple-field')).toHaveAttribute('data-apple-size', sizes[index])
      for (const side of ['prefix', 'suffix']) for (const variant of ['button', 'icon', 'loading', 'wrapped', 'multiple', 'href', 'link', 'native', 'text', 'tooltip']) {
        const field = page.locator(`#${side}-${variant} > .apple-field > .apple-input-wrap`)
        const metrics = await field.evaluate(element => {
          const box = element.getBoundingClientRect()
          const action = element.querySelector<HTMLElement>('.apple-input__affix :is(button, a)')
          return { height: box.height, action: action ? { height: action.getBoundingClientRect().height, width: action.getBoundingClientRect().width, font: parseFloat(getComputedStyle(action).fontSize), top: action.getBoundingClientRect().top - box.top } : null }
        })
        expect.soft(metrics.height, `${sizes[index]} ${side}-${variant}`).toBeCloseTo(heights[index], 0)
        if (metrics.action) {
          expect.soft(metrics.action.height, `${sizes[index]} ${side}-${variant} action`).toBeCloseTo(heights[index] - 2, 0)
          expect.soft(metrics.action.font, `${sizes[index]} ${side}-${variant} font`).toBe(fonts[index])
          expect.soft(metrics.action.top, `${sizes[index]} ${side}-${variant} top`).toBeCloseTo(1, 0)
          if (variant === 'icon') expect.soft(metrics.action.width).toBeCloseTo(metrics.action.height, 0)
        }
      }
    }
    await expect(page.locator('#outside')).toHaveCSS('min-height', '36px')
  })
}

test('explicit child sizes remain independent and react when inheritance is restored', async ({ page }) => {
  await page.goto('/tests/e2e/fixtures/input-size-edges.html')
  await expect(page.locator('#outside')).toBeVisible()
  for (let parent = 0; parent < sizes.length; parent++) for (let child = 0; child < sizes.length; child++) {
    await page.evaluate(([size, childSize]) => { (window as any).inputEdges.size.value = size; (window as any).inputEdges.childSize.value = childSize }, [sizes[parent], sizes[child]])
    const action = page.locator('#suffix-button .apple-button')
    await expect(action).toHaveAttribute('data-apple-size', sizes[child])
    expect.soft(parseFloat(await action.evaluate(el => getComputedStyle(el).fontSize)), `${sizes[parent]} / ${sizes[child]} font`).toBe(fonts[child])
    expect.soft((await page.locator('#suffix-button .apple-input-wrap').boundingBox())!.height, `${sizes[parent]} / ${sizes[child]} height`).toBeCloseTo(Math.max(heights[parent], heights[child]), 0)
  }
  await page.evaluate(() => { (window as any).inputEdges.size.value = 'xs'; (window as any).inputEdges.childSize.value = undefined })
  await expect(page.locator('#suffix-button .apple-button')).toHaveAttribute('data-apple-size', 'xs')
  await page.evaluate(() => { (window as any).inputEdges.childSize.value = 'm' })
  await expect(page.locator('#suffix-button .apple-button')).toHaveAttribute('data-apple-size', 'm')
  await page.evaluate(() => { (window as any).inputEdges.childSize.value = undefined })
  await expect(page.locator('#suffix-button .apple-button')).toHaveAttribute('data-apple-size', 'xs')
})

test('narrow affixes contain long content and preserve nested controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/tests/e2e/fixtures/input-size-edges.html')
  await expect(page.locator('#outside')).toBeVisible()
  for (const size of sizes) {
    await page.evaluate(size => { (window as any).inputEdges.size.value = size }, size)
    for (const id of ['prefix-long', 'suffix-long', 'prefix-longAction', 'suffix-longAction', 'suffix-select', 'suffix-nested', 'combined']) {
      const bounds = await page.locator(`#${id}`).evaluate(element => {
        const field = element.querySelector('.apple-input-wrap')!, parent = field.getBoundingClientRect()
        const input = field.querySelector('input')!.getBoundingClientRect()
        return { width: element.clientWidth, scroll: element.scrollWidth, input: input.width, overflow: Array.from(field.querySelectorAll('*')).filter(el => !(el as HTMLElement).hidden).some(el => { const rect = el.getBoundingClientRect(); return rect.width > 0 && (rect.right > parent.right + 1 || rect.left < parent.left - 1) }) }
      })
      expect.soft(bounds.scroll, `${size} ${id} scroll`).toBeLessThanOrEqual(bounds.width)
      expect.soft(bounds.input, `${size} ${id} input`).toBeGreaterThanOrEqual(24)
      expect.soft(bounds.overflow, `${size} ${id} overflow`).toBe(false)
    }
    expect.soft((await page.locator('#suffix-nested .apple-input__affix > .apple-field > .apple-input-wrap').boundingBox())!.height).toBe(28)
  }
})

test('compact compound inputs keep keyboard order, clear focus and loading states', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab'
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/tests/e2e/fixtures/input-size-edges.html')
  const group = page.locator('#combined')
  const input = group.getByRole('textbox', { name: '组合输入' })
  for (let index = 0; index < sizes.length; index++) {
    await page.evaluate(size => { (window as any).inputEdges.size.value = size; (window as any).inputEdges.value.value = 'secret' }, sizes[index])
    // Password inputs have no implicit textbox role until revealed.
    const native = group.locator('input')
    await native.focus()
    await page.keyboard.press(tab)
    await expect(group.getByRole('button', { name: '清空', exact: true })).toBeFocused()
    await page.keyboard.press(tab)
    await expect(group.getByRole('button', { name: '显示密码', exact: true })).toBeFocused()
    await page.keyboard.press('Space')
    await expect(input).toHaveAttribute('type', 'text')
    await page.keyboard.press(tab)
    await expect(group.getByRole('button', { name: '检测', exact: true })).toBeFocused()
    const before = await page.evaluate(() => (window as any).inputEdges.clicks.value)
    await page.keyboard.press('Enter')
    await page.keyboard.press(tab)
    await expect(group.getByRole('button', { name: '发送', exact: true })).toBeFocused()
    await page.keyboard.press('Space')
    expect(await page.evaluate(() => (window as any).inputEdges.clicks.value)).toBe(before + 2)
    await group.getByRole('button', { name: '清空', exact: true }).click()
    await expect(native).toBeFocused()
    await expect(native).toHaveValue('')
    await group.getByRole('button', { name: '隐藏密码', exact: true }).click()
    await page.evaluate(() => { (window as any).inputEdges.loading.value = true })
    await expect(native).toBeDisabled()
    await expect(group.getByRole('button', { name: /清空|密码/ })).toHaveCount(0)
    expect((await group.locator('.apple-input-wrap').boundingBox())!.height).toBeGreaterThanOrEqual(heights[index])
    await page.evaluate(() => { (window as any).inputEdges.loading.value = false; (window as any).inputEdges.disabled.value = true })
    await expect(native).toBeDisabled()
    for (const action of await group.locator('.apple-input__affix button').all()) await expect(action).toBeDisabled()
    await page.evaluate(() => { (window as any).inputEdges.disabled.value = false })
  }
})

test('nested select popups and nested input clear buttons keep their own behavior', async ({ page }) => {
  await page.goto('/tests/e2e/fixtures/input-size-edges.html')
  const input = page.locator('#suffix-nested').getByRole('textbox', { name: '内部输入', exact: true })
  await page.locator('#suffix-nested .apple-input__affix').getByRole('button', { name: '清空', exact: true }).click()
  await expect(input).toHaveValue('')
  await expect(input).toBeFocused()
  await expect(page.locator('#suffix-nested > .apple-field > .apple-input-wrap > input')).toHaveValue('Apptify')
  for (let index = 0; index < sizes.length; index++) {
    await page.evaluate(size => { (window as any).inputEdges.size.value = size; (window as any).inputEdges.selected.value = 1 }, sizes[index])
    const select = page.locator('#suffix-select').getByRole('combobox')
    await select.click()
    const option = page.locator('#suffix-select').getByRole('option', { name: '第二项' })
    await expect(option).toBeVisible()
    expect((await option.boundingBox())!.height).toBeCloseTo(heights[index], 0)
    await select.press('ArrowDown')
    await select.press('Enter')
    await expect(select).toHaveText('第二项')
    await expect(option).toHaveCount(0)
  }
})
