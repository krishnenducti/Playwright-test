import {test,expect} from '@playwright/test'
// test("alert",async({page})=>{
//     await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
//     page.on("dialog",dialog=>{
//         expect(dialog.type()).toEqual('alert')
//         expect(dialog.message()).toEqual("I am a JS Alert")
//         dialog.accept()
        
//     })

//     await page.getByText("Click for JS Alert",{exact:true}).click()
//     await expect(page.locator("#result")).toHaveText("You successfully clicked an alert")
// })

// test("confirm",async({page})=>{

//     page.on("dialog",dialog=>{
//         expect(dialog.type()).toEqual('confirm')
//         expect(dialog.message()).toEqual("I am a JS Confirm")
//         dialog.accept()
//         //dialog.dismiss()
//     })
//     await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
//     await page.getByText("Click for JS Confirm",{exact:true}).click()
//     await expect(page.locator("#result")).toHaveText("You clicked: Ok")

// })

test("prompt",async({page})=>{
    page.on("dialog",dialog=>{
        expect(dialog.type()).toEqual("prompt")
        expect(dialog.message()).toEqual("I am a JS prompt")
        dialog.accept("test automation")
    })

   await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
   await page.getByRole("button",{name:'Click for JS Prompt'}).click()
   await expect(page.locator("#result")).toHaveText("You entered: test automation")

})