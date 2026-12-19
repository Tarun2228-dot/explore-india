import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should load homepage with hero section', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Explore India')
    await expect(page.locator('text=Discover Every Corner of India')).toBeVisible()
  })

  test('should have search functionality', async ({ page }) => {
    const searchInput = page.locator('input[type="search"]')
    await expect(searchInput).toBeVisible()
    
    await searchInput.fill('Ramappa')
    await searchInput.press('Enter')
    
    // Should navigate to search results
    await expect(page).toHaveURL(/.*search.*/)
  })

  test('should display state cards', async ({ page }) => {
    // Wait for state grid to load
    await page.waitForSelector('[role="list"]', { timeout: 10000 })
    
    // Check for Telangana card (first launched state)
    await expect(page.locator('text=Telangana')).toBeVisible()
  })

  test('should navigate to destination detail', async ({ page }) => {
    // Click on a destination card (if visible)
    const destinationCard = page.locator('a[href*="/destinations/"]').first()
    
    if (await destinationCard.isVisible()) {
      await destinationCard.click()
      await expect(page).toHaveURL(/.*destinations.*/)
    }
  })

  test('should have accessible navigation', async ({ page }) => {
    // Check main navigation exists
    const nav = page.locator('nav[aria-label="Main navigation"]')
    await expect(nav).toBeVisible()
    
    // Check key navigation items
    await expect(page.locator('a[href="/explore"]')).toBeVisible()
    await expect(page.locator('a[href="/states"]')).toBeVisible()
  })
})

test.describe('Destination Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/destinations/ramappa-temple')
  })

  test('should display destination details', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Ramappa Temple')
    await expect(page.locator('text=UNESCO World Heritage Site')).toBeVisible()
  })

  test('should have interactive map', async ({ page }) => {
    const map = page.locator('.leaflet-container')
    await expect(map).toBeVisible()
  })

  test('should have tabbed content', async ({ page }) => {
    await expect(page.locator('button[role="tab"]:has-text("Overview")')).toBeVisible()
    await expect(page.locator('button[role="tab"]:has-text("Plan Visit")')).toBeVisible()
    await expect(page.locator('button[role="tab"]:has-text("Map")')).toBeVisible()
    await expect(page.locator('button[role="tab"]:has-text("Nearby")')).toBeVisible()
    await expect(page.locator('button[role="tab"]:has-text("Photos")')).toBeVisible()
  })

  test('should display practical information', async ({ page }) => {
    // Click Plan Visit tab
    await page.click('button[role="tab"]:has-text("Plan Visit")')
    
    await expect(page.locator('text=Best Time to Visit')).toBeVisible()
    await expect(page.locator('text=Entry Fee')).toBeVisible()
    await expect(page.locator('text=How to Reach')).toBeVisible()
  })
})

test.describe('Search Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/search')
  })

  test('should have search input with autocomplete', async ({ page }) => {
    const searchInput = page.locator('input[type="search"]')
    await expect(searchInput).toBeVisible()
    
    await searchInput.fill('Ram')
    await page.waitForTimeout(300) // Wait for debounce
    
    // Check suggestions appear
    await expect(page.locator('text=Ramappa Temple')).toBeVisible()
  })

  test('should filter results', async ({ page }) => {
    await page.goto('/search?q=temple')
    
    await expect(page.locator('text=Ramappa Temple')).toBeVisible()
    await expect(page.locator('text=Yadadri Temple')).toBeVisible()
    await expect(page.locator('text=Thousand Pillar Temple')).toBeVisible()
  })
})

test.describe('Explore Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/explore')
  })

  test('should have map and list views', async ({ page }) => {
    await expect(page.locator('button:has-text("Map")')).toBeVisible()
    await expect(page.locator('button:has-text("List")')).toBeVisible()
  })

  test('should have filter sidebar', async ({ page }) => {
    await expect(page.locator('text=Filters')).toBeVisible()
    await expect(page.locator('text=Category')).toBeVisible()
    await expect(page.locator('text=State')).toBeVisible()
  })
})

test.describe('Accessibility', () => {
  test('homepage should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/')
    
    const h1 = page.locator('h1')
    await expect(h1).toHaveCount(1)
    
    const h2 = page.locator('h2')
    await expect(h2.first()).toBeVisible()
  })

  test('destination page should have proper landmarks', async ({ page }) => {
    await page.goto('/destinations/ramappa-temple')
    
    await expect(page.locator('main')).toBeVisible()
    await expect(page.locator('nav[aria-label="Breadcrumb"]')).toBeVisible()
    await expect(page.locator('[role="tablist"]')).toBeVisible()
  })

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/')
    
    // Tab through navigation
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    
    const focused = page.locator(':focus')
    await expect(focused).toBeVisible()
  })
})