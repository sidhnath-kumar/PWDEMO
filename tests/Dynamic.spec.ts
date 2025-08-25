import {test,expect,Locator} from "@playwright/test"

test("handle dynamic",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    // for(let i=0;i<5;i++){
    //     let button:Locator=page.locator("//button[text()='STOP' or text()='START']");

    //     await button.click()

    //     await page.waitForTimeout(3000)




    //for css
//      for(let i=0;i<5;i++){
//         let button:Locator=page.locator(button[name="start"],button[name="stop"]);

//         await button.click()

//         await page.waitForTimeout(3000)
//     }



// })
//using playwright

 for(let i=0;i<5;i++){
        let button:Locator=page.getByRole('button',{name:'/Start|Stop'})

        await button.click()

        await page.waitForTimeout(3000)
    }

})