import { expect, test, type Page } from '@playwright/test'

async function mountSizes(page: Page) {
  await page.goto('/')
  await page.evaluate(async () => {
    const source = '/src/index.ts'
    const vueSource = '/node_modules/.vite/deps/vue.js'
    const ui = await import(/* @vite-ignore */ source)
    const { createApp, h, ref } = await import(/* @vite-ignore */ vueSource)
    document.querySelector<HTMLElement>('#app')!.style.display = 'none'
    const host = document.createElement('div')
    host.id = 'size-fixture'
    document.body.append(host)
    const sizes = ref(['xs', 's', 'm', 'l', 'xl'])
    const rowHeight = ref<number>()
    const items = [{ label: '选项一', value: 'one' }, { label: '选项二', value: 'two' }]
    const rows = Array.from({ length: 500 }, (_, id) => ({ id, name: `记录 ${id}` }))
    ;(window as any).demoSizes = sizes
    ;(window as any).demoRowHeight = rowHeight
    createApp({ render: () => h(ui.AppleProvider, { motion: 'none' }, { default: () => h('main', {
      style: 'display:flex;align-items:flex-start;gap:24px;padding:24px;flex-wrap:wrap',
    }, sizes.value.map((size: string, index: number) => h('section', {
      'data-size-column': index, style: 'display:grid;gap:14px;width:240px;min-width:0',
    }, [
      h('h2', size),
      h(ui.AppleButton, { size }, () => '保存'),
      h(ui.AppleButton, { size, iconOnly: true, label: '添加' }, () => '+'),
      h(ui.AppleInput, { size, modelValue: 'Apptify', clearable: true, 'aria-label': '姓名' }),
      h(ui.AppleInput, { size, modelValue: '8', 'aria-label': '数量' }, { suffix: () => h(ui.AppleButton, { size }, () => '确定') }),
      h(ui.AppleSearch, { size }),
      h(ui.AppleSelect, { size, items }),
      h(ui.AppleDatePicker, { size, modelValue: '2026-12-01' }),
      h(ui.AppleStepper, { size, modelValue: 2 }),
      h(ui.AppleSegmentedControl, { size, items, modelValue: 'one' }),
      h(ui.AppleSwitch, { size, label: '通知', modelValue: true, loading: true }),
      h(ui.AppleCheckbox, { size, label: '记住选择' }),
      h(ui.AppleOtpInput, { size }),
      h(ui.AppleRate, { size, modelValue: 3 }),
      h(ui.AppleTag, { size, closable: true }, () => '标签'),
      h(ui.AppleAvatarGroup, { size, max: 1, items: [{ name: '林初' }, { name: 'Alex' }] }),
      h(ui.AppleTabs, { size, items }),
      h(ui.AppleTree, { size, items: [{ ...items[0], children: [items[1]] }], expanded: ['one'] }),
      h(ui.AppleList, { size, items }),
      h(ui.AppleTable, { size, rowHeight: rowHeight.value, columns: [{ key: 'name', label: '名称', sortable: true }], rows, virtual: true, height: 160 }),
      h(ui.AppleMenu, { size, items }),
    ]))) }) }).mount(host)
  })
}

for (const width of [1440, 390]) {
  test(`five sizes retain distinct control geometry at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await mountSizes(page)
    const expected = [24, 28, 36, 44, 52]
    for (let index = 0; index < expected.length; index++) {
      const column = page.locator(`[data-size-column="${index}"]`)
      for (const selector of [':scope > .apple-button', '.apple-input-wrap:not(.apple-date-input)', '.apple-search', '.apple-select', '.apple-date-input', '.apple-stepper', '.apple-segmented', '.apple-otp__digit', '.apple-tabs__tab', '.apple-tree__row']) {
        const heights = await column.locator(selector).evaluateAll(elements => elements.map(el => el.getBoundingClientRect().height))
        expect(heights.length, selector).toBeGreaterThan(0)
        for (const height of heights) expect.soft(height, `${index}: ${selector}`).toBeCloseTo(expected[index], 0)
      }
      const icon = column.getByRole('button', { name: '添加', exact: true })
      const box = await icon.boundingBox()
      expect(box!.width).toBeCloseTo(box!.height, 0)
      const row = column.locator('.apple-table tbody tr[aria-rowindex]').first()
      await expect(row).toBeVisible()
      expect((await row.boundingBox())!.height).toBeCloseTo([28, 34, 40, 48, 56][index], 0)
      const avatar = column.locator('.apple-avatar')
      const avatarWidths = await avatar.evaluateAll(elements => elements.map(el => el.getBoundingClientRect().width))
      expect(avatarWidths).toEqual(Array(2).fill([24, 32, 40, 48, 64][index]))
    }
    await page.evaluate(() => { (window as any).demoSizes.value = ['extra-small', 'small', 'medium', 'large', 'extra-large'] })
    for (let index = 0; index < expected.length; index++) {
      const button = page.locator(`[data-size-column="${index}"] > .apple-button`).first()
      await expect(button).toHaveAttribute('data-apple-size', ['xs', 's', 'm', 'l', 'xl'][index])
      expect((await button.boundingBox())!.height).toBeCloseTo(expected[index], 0)
    }
    await page.screenshot({ path: `/tmp/apptify-sizes-${width}.png`, fullPage: true })
  })
}

test('popup options and virtual measurements follow reactive sizes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await mountSizes(page)
  const first = page.locator('[data-size-column="0"]')
  await first.locator('.apple-select').click()
  expect((await first.getByRole('option').first().boundingBox())!.height).toBeCloseTo(26, 0)
  await first.locator('.apple-select').press('Escape')
  await page.evaluate(() => { (window as any).demoSizes.value[0] = 'xl' })
  await expect(first.locator('.apple-table')).toHaveAttribute('data-apple-size', 'xl')
  const scroll = first.locator('.apple-table__scroll')
  await scroll.evaluate(el => { el.scrollTop = el.scrollHeight })
  await expect(first.locator('.apple-table tbody tr[aria-rowindex]').last()).toContainText('记录 499')
  await page.evaluate(() => { (window as any).demoRowHeight.value = 28 })
  await expect.poll(async () => (await first.locator('.apple-table tbody tr[aria-rowindex]').first().boundingBox())!.height).toBe(28)
  await first.getByRole('button', { name: '操作', exact: true }).click()
  const menu = page.locator('#size-fixture .apple-menu')
  await expect(menu).toBeVisible()
  await expect(menu).toHaveAttribute('data-apple-size', 'xl')
  const items = menu.getByRole('menuitem')
  await expect(items.first()).toHaveCSS('padding-top', '18px')
  await expect(items.first()).toHaveCSS('padding-bottom', '12px')
  await expect(items.last()).toHaveCSS('padding-top', '12px')
  await expect(items.last()).toHaveCSS('padding-bottom', '18px')
})

test('filtering a menu to one option gives it both edge paddings', async ({ page }) => {
  await page.goto('/tests/e2e/fixtures/autocomplete-glass.html')
  const input = page.getByRole('combobox')
  const options = page.getByRole('option')
  await input.focus()
  await expect(options.first()).toHaveCSS('padding-block', '12px 8px')
  await expect(options.nth(1)).toHaveCSS('padding-block', '8px')
  await expect(options.last()).toHaveCSS('padding-block', '8px 12px')
  await input.fill('iPad')
  await expect(options).toHaveCount(1)
  await expect(options).toHaveCSS('padding-block', '12px')
  await input.fill('')
  await expect(options.nth(1)).toHaveCSS('padding-block', '8px')
})
