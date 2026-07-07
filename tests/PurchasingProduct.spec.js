const { test, expect } = require('@playwright/test')

test("E2E Case for Purchasing a Product", async ({ page }) => {

  await page.goto('https://www.saucedemo.com')
  await expect(page.locator('#login-button')).toBeVisible()

  await page.getByPlaceholder('Username').fill('standard_user')
  await page.getByPlaceholder('Password').fill('secret_sauce')
  await page.locator('#login-button').click()

  await expect(page.locator('.app_logo')).toHaveText('Swag Labs')

  const productPrice = await page.locator('.inventory_item_price').first().textContent()

  await page.locator('#add-to-cart-sauce-labs-backpack').click()
  await expect(page.locator('#remove-sauce-labs-backpack')).toHaveText('Remove')

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
  await page.locator('.shopping_cart_link').click()

  await expect(page.locator('.inventory_item_price')).toHaveText(productPrice)

  await page.locator('[data-test="checkout"]').click()
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

  await page.locator('#continue').click()
  await expect(page.locator('.error-button')).toBeVisible()
  await page.locator('[data-test="error-button"]').click()

  await page.getByPlaceholder('First Name').fill('Karthikeyan')
  await page.getByPlaceholder('Last Name').fill('Kathirvel')
  await page.getByPlaceholder('Zip/Postal Code').fill('630001')
  await page.locator('#continue').click()

  await page.locator('[data-test="finish"]').click()
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible()
})
