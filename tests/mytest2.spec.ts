import {test,expect} from "@playwright/test"


test("verify Page title",async({page})=>{

   await page.goto("https://www.google.com/")
    //now to verify we use expect for assertion->kya hona chahiye
    let url:string=await page.url()
   console.log(url);//console is synchronous in nature
   
   await expect(page).toHaveURL(/google.com/)//keep one assertion beacuse if one assestion is fail it skip all other 
//      /part of url hona chahiye/




})