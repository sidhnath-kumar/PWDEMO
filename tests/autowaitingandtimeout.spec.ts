import {test,expect,Locator} from "@playwright/test"
//autowaiting means koi bhi action ya assertion krne s pehle kuchh chek kr lena

test("Autowaiting and forcing",async({page})=>{
    await page.goto("http://demowebshop.tricentis.com/")

    //assertions means expect autowaittime id 5 sec
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/")
    await expect(page.locator("text=welcome to our store")).toBeVisible()

    //actions like fill ,check and for whole one test autowait time is 30 sec
    await page.locator("#small-searchterms").fill("Laptop",{force:true})
    await page.locator(".button-1.search-box-button").click({force:true})





})