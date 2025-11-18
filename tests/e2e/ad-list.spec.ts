import { test, expect } from '@playwright/test'

test.describe('Ad List Page', () => {
  test('should display ads and allow filtering', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('h1')).toContainText('Объявления')

    const adCards = page.locator('[class*="card"]')
    await expect(adCards.first()).toBeVisible()

    const searchInput = page.locator('input[placeholder*="Поиск"]')
    await searchInput.fill('Sophia')

    await expect(page.locator('text=Sophia Williams')).toBeVisible()
  })

  test('should open ad details modal', async ({ page }) => {
    await page.goto('/')

    const firstAdCard = page.locator('[class*="card"]').first()
    await firstAdCard.click()

    await expect(page.locator('text=Детали объявления')).toBeVisible()
    await expect(page.locator('text=Drive me home')).toBeVisible()
  })

  test('should add comment to ad', async ({ page }) => {
    await page.goto('/')

    const firstAdCard = page.locator('[class*="card"]').first()
    await firstAdCard.click()

    const commentInput = page.locator('input[placeholder*="комментарий"]')
    await commentInput.fill('Тестовый комментарий')

    const submitButton = page.locator('button:has-text("Отправить")')
    await submitButton.click()

    await expect(page.locator('text=Тестовый комментарий')).toBeVisible()
    await expect(page.locator('text=Вы')).toBeVisible()
  })
})

