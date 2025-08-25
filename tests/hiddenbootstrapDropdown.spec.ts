import{test,expect,Locator} from "@playwright/test"
import { log } from "console"

//div>i =>div k andar k immediate i
//div i=>div k andar ka i


test("Bootstrap hidden dropdown",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    //login
    await page.locator("input[name='username']").fill("Admin")
    await page.locator("input[name='password']").fill("admin123")
    await page.locator("button[type='submit']").click()

    //click om pim
   await page.getByText("PIM").click()

   await page.locator("form i").nth(2).click();
   await page.waitForTimeout(5000)

   //capture all the options
  const options= page.locator("div[role='listbox'] span")//return span elements

       const seeOptions:string[]=await options.allTextContents()

       for(let op of seeOptions){
        console.log(op);
        

       }





})
