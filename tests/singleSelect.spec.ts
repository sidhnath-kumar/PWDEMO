import {test,expect,Locator} from "@playwright/test"
//option me text=label

test("single select Drop down",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //i>select option from the drop down
   // 1>await page.locator('#country').selectOption('India')//here India is text of option tag
   //2> page.locator("#country").selectOption({value:'usa'})//select an option using selectOption and value is value of option tag
   //3> page.locator("#country").selectOption({label:'India'})//here India is label jo text aata h dropdown m
    //4> page.locator("#country").selectOption({index:3})//like index starts from 0 to each option to last
  //  await page.locator('#country').selectOption('India')//here India is text of option tag

   //await page.locator("#country").selectOption({index:3})
   // await page.waitForTimeout(5000)

    //count means how many no of option in dropdown(>)
   const dropOptions:Locator= await page.locator("#country>option")

      await expect(dropOptions).toHaveCount(10)

      //check an option present in dropdown like india is present or not in dropdown 
      const optionText:string[]= (await dropOptions.allTextContents()).map(text=>text.trim())

     console.log(optionText);//see some saces with comma
      //to capture only with , means to trim

      expect(optionText).toContain('Japan')//toContain not return any promise


        


      
















})