import{test,expect,Locator} from "@playwright/test"
import { log } from "console"



test("AutoSuggest dropdown",async({page})=>{
    await page.goto("https://www.flipkart.com/")

    await page.locator("input[name='q']").fill("smart")//seach text
    //now get all the suggsted options->cmd+shift+p in dom elements
   
    await page.waitForTimeout(5000)
    
    
   const options:Locator= page.locator("ul>li")
  const count= await options.count()
  console.log("no of sugeested options",count);//8
  


//    console.log("5th option",await options.nth(5).innerText());
   //here we cant. use contentText as it use on element but by nth we get element
    
  for(let i=0;i<count;i++){
     // console.log(`${i} th option`,await options.nth(i).textContent());
     // console.log(`${i} th option`,await options.nth(i).innerText());
     const text=await options.nth(i).innerText()
     if(text=='smartphone'){
        await options.nth(i).click()
        break;
     }
   
  }

  //slect or click on the options


  //to print all the suggested options


  await page.waitForTimeout(3000)

})


//select->option =static use selectOption
//direct option ot li->dynamic use this autosuggestion normally
//bootstap hidden option