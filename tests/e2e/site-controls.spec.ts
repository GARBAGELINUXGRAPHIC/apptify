import { expect, test, type Locator } from '@playwright/test'

test.use({ permissions: ['clipboard-read', 'clipboard-write'] })

async function expectMenuHover(popup: Locator) {
  const color = await popup.evaluate(element => getComputedStyle(element).color)
  const rows = popup.locator('.user-menu-list > .apple-link')
  await expect(rows).toHaveCount(4)
  for (const row of await rows.all()) {
    await row.hover()
    await row.evaluate(element => Promise.all(element.getAnimations().map(animation => animation.finished)))
    await expect(row.locator('.apple-link__content > span')).toHaveCSS('color', color)
    await expect(row).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  }
}

test('account menu retains dark theme colors at full glass opacity', async ({ page }) => {
  await page.goto('/settings')
  await page.getByRole('button', { name: '深色', exact: true }).click()
  const opacity = page.getByRole('slider', { name: '玻璃不透明度', exact: true })
  await opacity.focus()
  await opacity.press('End')
  await expect(opacity).toHaveValue('100')
  await page.getByRole('button', { name: '打开用户菜单', exact: true }).click()
  const popup = page.getByRole('dialog', { name: '用户菜单', exact: true })
  await expect(popup).toHaveCSS('background-color', 'rgb(34, 34, 36)')
  await expect(popup).toHaveCSS('color', 'rgb(238, 238, 239)')
  await expect(popup).toHaveCSS('backdrop-filter', 'none')
  await expect(popup.locator('.user-summary small')).toHaveCSS('background-color', 'rgb(43, 43, 46)')
  await expect(popup.getByText('lin.chu@example.com', { exact: true })).toHaveCSS('color', 'rgb(170, 170, 176)')
  await expect(popup.getByRole('link', { name: '偏好设置', exact: true })).toHaveAttribute('aria-current', 'page')
  await expectMenuHover(popup)
})

test('component documentation link opens the API and its copyable example by keyboard', async ({ page }) => {
  await page.goto('/components#apple-textarea')
  const link = page.locator('#apple-textarea').getByRole('link', { name: '代码与 API', exact: true })
  await expect(link).toHaveAttribute('href', '/component-docs/apple-textarea')
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/component-docs/apple-textarea')
  const documentation = page.getByTestId('component-document')
  await expect(documentation.getByRole('heading', { name: 'rows', exact: true })).toBeVisible()
  const playground = page.getByTestId('component-playground')
  await playground.getByRole('button', { name: '复制当前文件', exact: true }).click()
  await expect(playground.getByText('已复制当前文件', { exact: true })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('<AppleTextarea')
})

for (const width of [320, 1440]) {
  test(`library site controls retain actions and layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/components')
    if (width === 320) {
      const directory = page.getByRole('button', { name: '展开目录', exact: true })
      await expect(directory).toHaveClass(/apple-button/)
      await directory.click()
      await expect(page.getByRole('dialog', { name: '组件目录树', exact: true })).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(directory).toBeFocused()
    }
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await page.goto('/missing-audit-page')
    const home = page.getByRole('link', { name: '返回首页', exact: true })
    await expect(home).toHaveClass(/apple-button/)
    await expect(home).toHaveAttribute('href', '/')
    await home.click()
    await expect(page).toHaveURL('/')
    const trigger = page.getByRole('button', { name: '打开用户菜单', exact: true })
    await expect(trigger).toHaveClass(/apple-link/)
    await trigger.click()
    const popup = page.getByRole('dialog', { name: '用户菜单', exact: true })
    await expect(popup).toHaveCSS('border-radius', '24px')
    await expect(popup).toHaveCSS('backdrop-filter', 'none')
    await expect(popup.locator('.user-menu-list button.apple-link')).toHaveCount(3)
    await expect(popup.locator('.user-menu-list').first().locator('.tabler-icon-arrow-up-right')).toHaveCount(2)
    await expect(popup).not.toHaveClass(/apple-popover-presence-enter-active/)
    const labelPositions = await popup.locator('.user-menu-list .apple-link__content > span').evaluateAll(elements => elements.map(element => element.getBoundingClientRect().left))
    expect(labelPositions).toEqual(Array(4).fill(labelPositions[0]))
    await expectMenuHover(popup)
    const panel = (await popup.boundingBox())!
    for (const group of await popup.locator('.user-menu-list').all()) {
      await expect(group).toHaveCSS('border-top-width', '1px')
      const divider = (await group.boundingBox())!
      expect(divider.x).toBeCloseTo(panel.x + 1, 0)
      expect(divider.width).toBeCloseTo(panel.width - 2, 0)
      let top = divider.y + 1
      for (const row of await group.locator('a, button').all()) {
        await expect(row).toHaveCSS('margin', '0px')
        const box = (await row.boundingBox())!
        expect(box.x).toBeCloseTo(divider.x, 0)
        expect(box.width).toBeCloseTo(divider.width, 0)
        expect(box.y).toBeCloseTo(top, 0)
        top += box.height
      }
    }
    await popup.getByRole('button', { name: '个人资料', exact: true }).click()
    await expect(page.getByRole('dialog', { name: '个人资料', exact: true })).toBeVisible()
  })
}
