import {test,expect,Locator} from "@playwright/test"
import { log } from "console"
test("Xpath Axes demo",async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")
    //selx axis 
//     const germanySelf:Locator=page.locator("//td[text()='Germany']/self::td")
      
//    // console.log(await germanySelf.textContent());
//    await expect(germanySelf).toHaveText('Germany')



   //2 parent

//     const germanyParent:Locator=page.locator("//td[text()='Germany']/parent::tr")
//    await expect(germanyParent).toContainText('Maria Anders')

    //3 child

    //  const secondRowCell:Locator=page.locator("//table[@id='customers']//tr[2]/child::td")
    //   await  expect(secondRowCell).toHaveCount(3)

    
})