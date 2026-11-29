import {test,expect} from '@playwright/test'

test("iframe handling using name",async({page})=>{
    await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form")
    const w3framename=page.frame('iframeResult')
    await w3framename.locator("#fname").fill("test")
})

test("iframe handling using Url",async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    const w3frameurl=page.frame({url:"https://www.w3schools.com/html/default.asp"})
    await w3frameurl.getByRole('button', { name: 'Button to open search field' }).click()
    await w3frameurl.getByPlaceholder("Search...").fill("frame")
})

test("iframe handling using framelocator methos",async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    const w3frameloacator= page.frameLocator('title="title="W3Schools HTML Tutorial"')
    await w3frameloacator.getByRole('button', { name: 'Button to open search field' }).click()
    await w3frameloacator.getByPlaceholder("Search...").fill("frame")
})