import {test} from '@playwright/test';

test("login test",async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    //xpath
    await page.locator('//*[@id="user-name"]').fill('standard_user')
    await page.locator('//*[@id="password"]').fill('secret_sauce')
    await page.locator("//*[@name='login-button']").click()
    //text
    //await page.locator('text="Sauce Labs Backpack"').click()
     await page.locator('text=Sauce Labs Backpack').click()

     //css
     await page.locator('#add-to-cart').click();
     await page.locator('#remove').click();
     await page.locator('.btn btn_secondary back btn_large inventory_details_back_button').click();
})

test("locator option",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('.input_error form_input',{has:page.locator('//*[@id="user-name"]')}).click()
    await page.locator('.input_error form_input',{has:page.locator('//*[@id="user-name"]')}).pressSequentially('standard_user')

    await page.locator('.input_error form_input',{hasNot:page.locator('//*[@id="user-name"]')}).click()
    await page.locator('.input_error form_input',{hasNot:page.locator('//*[@id="user-name"]')}).pressSequentially('secret_sauce')
    await page.locator("//*[@name='login-button']").click()

    await page.locator('//a',{hasText:'Sauce Labs Backpack'}).click()
   
    await page.locator('.inventory_item_name',{hasNotText:'/sauce.*/'}).click()
    
})

test("getbymethod",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login")
    await page.getByLabel('Email').fill('testcodeautomate@gmail.com')
    await page.getByLabel('Email',{exact:true}).fill('testcodeautomate@gmail.com')
    await page.getByPlaceholder("Search store").fill('laptop')
    await page.getByText('new customer').click()
    await page.getByAltText('nopCommerce demo store').click()
    await page.getByTitle('nopCommerce demo store').click()
    await page.getByRole('button',{name:'Log in'}).click()
    await page.getByTestId('Email').fill('')
})
