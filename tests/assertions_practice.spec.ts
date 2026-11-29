import {test,expect} from '@playwright/test';
test("autorety",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('//*[@id="user-name"]').fill('standard_user')
    await page.locator('//*[@id="password"]').fill('secret_sauce')
   // await page.locator('[data-test="login-button"]').click()
    await expect(page.locator('[data-test="login-button"]')).toHaveCount(1)
    await expect(page.locator('[data-test="login-button"]')).toBeEnabled()
    await expect(page.locator('[data-test="login-button"]')).toBeDisabled()
    await expect(page.locator('[data-test="login-button"]')).toBeVisible()
    await expect(page.locator('[data-test="login-button"]')).toBeHidden()
    await expect(page.locator('[data-test="login-button"]')).toHaveText('Login')
    await expect(page.locator('[data-test="login-button"]')).toHaveValue('Login')
    await expect(page.locator('[data-test="login-button"]')).toHaveClass('submit-button btn_action')
    await expect(page.locator('[data-test="login-button"]')).toHaveId('login-button')
    await expect(page.locator('[data-test="login-button"]')).toHaveAttribute('name','login-button')
    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page).toHaveTitle("Swag Labs")
    //non autretry
    expect(5).toBe(5)

    await expect(page).not.toHaveTitle("bk")
    //custome error
    await expect(page,"custo m error").toHaveTitle("Swag Labs")
    await expect.soft(page,"custom error").toHaveTitle("bk")
})