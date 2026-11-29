import {test} from '@playwright/test';

test("login test",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    //xpath
    await page.locator("//*[@id="user-name"]").fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator("//*[@name='login-button']").click()
})