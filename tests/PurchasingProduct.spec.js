const {test, expect} = require('@playwright/test')

test("E2E Case for Purchasing a Product", async({page})=>{

await page.goto('https://www.saucedemo.com')
await expect(page.locator("id=login-button")).toBeVisible()
await page.getByPlaceholder('Username').type('standard_user')  //Using placeholder method to fill the value.
await page.waitForTimeout(3000)
await page.getByPlaceholder('Password').type('secret_sauce')   //Using placeholder method to fill the value.
await page.waitForTimeout(3000)
await page.locator("id=login-button").click()
await page.waitForTimeout(3000)
const homeText = await page.locator("//div[@class='app_logo']").textContent()
console.log(homeText);
await expect(page.getByText(homeText)).toHaveText('Swag Labs')
await page.waitForTimeout(3000)
await page.waitForTimeout(3000)

const productPrice = await page.locator(".inventory_item_price").first().textContent()
await page.waitForTimeout(3000)
await page.locator('id=add-to-cart-sauce-labs-backpack').click();
//Validating the button name change
const removeText = await page.locator('id=remove-sauce-labs-backpack').textContent()
console.log(removeText);
await page.waitForTimeout(3000)
await expect(removeText).toEqual('Remove')
//Validating the product added in cart
await page.locator("//a[@class='shopping_cart_link']").click()
//Validating the product count added
const productCount = await page.locator("//span[@class='shopping_cart_badge']").textContent()
console.log(productCount)
await page.waitForTimeout(3000)
await expect(productCount).toEqual('1')
const cartAmount = await  page.locator("//div[@class='inventory_item_price']").textContent()
console.log(cartAmount)
await  expect(productPrice).toEqual(cartAmount)
await page.waitForTimeout(3000)
await page.locator('[data-test="checkout"]').click()
await expect(await page.getByText('Checkout: Your Information')).toBeVisible()
const checkoutText=await page.locator("//span[@class='title']").textContent()
console.log(checkoutText)
await page.locator('id=continue').click()
await expect(page.locator("//button[@class='error-button']")).toBeVisible();
await page.locator('[data-test="error-button"]').click()
await page.getByPlaceholder('First Name').fill('Karthikeyan');
await page.getByPlaceholder('Last Name').fill('Kathirvel')
await page.getByPlaceholder('Zip/Postal Code').fill('630001')
await page.locator('id=continue').click()
await page.locator('[data-test="finish"]').click()
await expect(page.locator('[data-test="complete-header"]')).toBeVisible()
})
