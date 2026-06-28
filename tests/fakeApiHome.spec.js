const {test, expect} = require('@playwright/test');

test ('Validating the Home Page Title', async ({page, context})=>{

    await page.goto('https://fakestoreapi.com/');
    const pageTitle = await page.title();
    console.log("Page Title is", pageTitle);
    await expect(page).toHaveTitle('Fake Store API');
    await expect(page).toHaveURL('https://fakestoreapi.com/');
    await page.close();
})

test ('Validating the Page URL', async({page,context})=>{
    await page.goto('https://fakestoreapi.com/');
    const pageURL = page.url();
    console.log('The URL is', pageURL);
    await expect(page).toHaveURL('https://fakestoreapi.com/');
    await page.close();
})



