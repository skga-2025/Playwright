import {test, expect} from '@playwright/test'

test('TC01 - Validating Page Elements', async({page})=>{

    //Launching the URL
    await page.goto('https://www.saucedemo.com')
    //Checking login button is visible
    const loginButton = page.locator("id=login-button")
    await expect(loginButton).toBeVisible();
    await page.waitForTimeout(3000)
    await page.close();
})

test('TC02 - Login with empty Username and Password', async({page})=>{
    await page.goto('https://www.saucedemo.com');
    const loginButton = page.locator("id=login-button");
    await expect(loginButton).toBeVisible();
    await page.click("id=login-button");
    const errorContent = await page.locator("//h3[@data-test='error']").textContent()
    console.log(errorContent);
    await expect(errorContent).toContain('Username is required');
    await page.waitForTimeout(3000);
    await page.close();

})

//Test when login with valid credentials

test('TC03 - Login with valid credentials', async({page})=>{

    //Launching the URL
    await page.goto('https://www.saucedemo.com');
    await expect(page.locator("id=login-button")).toBeVisible();
    //Entering the username and password
    await page.fill('id=user-name','standard_user');
    await page.fill('id=password', 'secret_sauce');
    //Clicking login button
    await page.click('id=login-button');
    await page.waitForTimeout(3000);
    //Asserting the successfull login
    const appLogo = await page.locator("//div[@class='app_logo']");
    await expect(appLogo).toBeVisible();
    await page.close();
})

//Test when username is correct and password is invalid

test('TC04 - Login with valid Userame and invalid', async({page})=>{
    
    await page.goto('https://www.saucedemo.com');
    await expect(page.locator("//input[@type ='submit']")).toBeVisible();
    //Enter valid username and invalid password
    await page.fill('id=user-name', 'standard_user');
    await page.fill('id=password', 'xyz');
    //Clicking login button
    await page.click("//input[@type ='submit']");
    await page.waitForTimeout(3000);
    //Asserting the error message shown
    /*const error = await page.locator("//h3[@data-test='error']").textContent()
    console.log(error)
    await expect(error).toContain('Epic sadface');*/
    const error = await page.locator("//h3[@data-test='error']");
    const errorMessage = await page.locator("//h3[@data-test='error']").textContent();
    console.log(errorMessage);
    await expect(error).toBeVisible;
    await page.close();
})
//Test when invalid username and valid password
test ('TC05 - Login with Invalid Username and Valid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');
    await expect(page.locator("//input[@type ='submit']")).toBeVisible();
    //Entering username and password
    await page.fill("//input[@data-test='username']", 'xyz');
    await page.type('id=password', 'secret_sauce');
    await page.click("//input[@type ='submit']");
    await page.waitForTimeout(3000);
    await expect(page.locator("//h3[@data-test='error']")).toBeVisible();
    await page.close();
})

test ('TC06 - Login with Invalid Username and Invalid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');
    await expect(page.locator("//input[@type ='submit']")).toBeVisible();
    //Entering username and password
    await page.fill("//input[@data-test='username']", 'xyz');
    await page.type('id=password', 'xdf');
    await page.click("//input[@type ='submit']");
    await page.waitForTimeout(3000);
    await expect(page.locator("//h3[@data-test='error']")).toBeVisible();
    await page.close();
})