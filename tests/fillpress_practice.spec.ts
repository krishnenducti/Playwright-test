import {test,expect} from '@playwright/test';

// test("fillpress practice",async({page})=>{
//     await page.goto("https://ultimateqa.com/filling-out-forms/")
//     await page.locator('#et_pb_contact_name_0').fill('krishnendu')
//     await page.locator('#et_pb_contact_message_0').fill('Hello, this is a test message.')
//     await page.goto("https://www.google.com")
//     await page.locator('#ti6dpd').pressSequentially("playwright",{delay:1000})
//     await page.locator('#ti6dpd').press("Enter")
await page.locator('#6754').press("Tab")


// })

// test("click&doubleclick practice",async({page})=>{
//     await page.goto("https://the-internet.herokuapp.com/add_remove_elements/")
//     //double click
//     await page.getByText("Add Element").dblclick()
//     //right click
//     await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
//     await page.getByText("right click me",{exact:true}).click({button:"right"})
//     //programatic click
//     await page.getByText("right click me",{exact:true}).dispatchEvent("click")


// })

// test("radio button practice",async({page})=>{
//     await page.goto("https://artoftesting.com/samplesiteforselenium")
//     const maleRadioButton = page.locator('#male');
//     maleRadioButton.check();
    maleRadioButton.setChecked(true)
//     await expect(maleRadioButton).toBeChecked();
//     await page.locator('#female').check()
//     await expect(maleRadioButton).not.toBeChecked()
// })

// test("checkbox",async({page})=>{
// await page.goto("https://artoftesting.com/samplesiteforselenium")
// await page.locator(".Automation").check()
// await expect(page.locator(".Automation")).toBeChecked()
// await page.locator(".Performance").check()
// await page.locator(".Performance").uncheck()
// await expect(page.locator(".Performance")).not.toBeChecked
// })

test("dropdown",async({page})=>{
    //await page.goto("https://artoftesting.com/samplesiteforselenium")
    //await page.locator('#testingDropdown').selectOption("Manual Testing")
    // await page.locator('#testingDropdown').selectOption({value:'Performance'})
    // await page.locator('#testingDropdown').selectOption({label:'Performance'})
    //await page.locator('#testingDropdown').selectOption({index:3})
    //multi select
    await page.goto("https://demoqa.com/select-menu")
    await page.locator('select[name="cars"]').selectOption(['Volvo','Saab'])

})