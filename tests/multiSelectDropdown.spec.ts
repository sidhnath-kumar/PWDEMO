import {test,expect,Locator} from "@playwright/test"
//option me text=label

test("multi select Drop down",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

//     //i>select option from the drop down
//   //   await page.locator("#colors").selectOption(['Red','Blue','Green'])//same as singleoption but here we have to select multiple option so we have to put test of option in array
//     //2using value attribute
//     await page.locator("#colors").selectOption(['red','blue','green'])//using value attribute
// //3 using label
// await page.locator("#colors").selectOption([{label:'Red'},{label:'Blue'}])//using label not same as text as in single option
// //using index
//   await page.locator("#colors").selectOption([{index:1},{index:2}])
//     await page.waitForTimeout(5000)


const dropOptions:Locator= page.locator("#colors>option")
 const optionText:string[]= (await dropOptions.allTextContents()).map(text=>text.trim())

  expect(optionText).toContain('Green')



   
        


      
















})