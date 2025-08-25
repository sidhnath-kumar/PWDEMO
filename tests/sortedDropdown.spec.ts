import {test,expect,Locator} from "@playwright/test"
import { log } from "console"
//option me text=label

test("verify Drop down is sorted",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
   
//const dropDownOptions:Locator=page.locator("#animals>option")
//const dropDownOptions:Locator=page.locator("#animals>option")
 const dropDownOptions:Locator=page.locator("#colors>option")

// console.log(await dropDownOptions.allTextContents());//alltextContent is an array


const optionTexts:string[] = (await dropDownOptions.allTextContents()).map(text=>text.trim())

const orgList:string[]=[...optionTexts]

  const sortedList:string[]=[...optionTexts.sort()]//after spread oper there will no chnage in originla array

console.log(orgList);
console.log(sortedList);

expect(orgList).toEqual(sortedList)//fail as are diff



 

})