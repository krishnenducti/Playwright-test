import {test,expect} from '@playwright/test'

test("page handling",async({context})=>{
    const page= await context.newPage()
    await page.goto("https://demoqa.com/browser-windows")
    const newpage=context.waitForEvent("page")
    await page.locator("").click()
    const newpromise=await newpage
    await newpromise.waitForLoadState()
    console.log(await newpromise.title())

     
})