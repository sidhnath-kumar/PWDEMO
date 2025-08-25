import {test,expect,Locator} from "@playwright/test"
import { log } from "console"
 
test("comparing methods",async({page})=>{
    await page.goto("http://demowebshop.tricentis.com/")
   const products:Locator= page.locator(".product-item")
   
   //innertext vs textcontents

//   console.log(await products.nth(1).innerText());//return exact text
//    console.log(await products.nth(1).textContent());//textcontent return some time spaces and hidden element also
     const count:number=await products.count()

// for(let i=0;i<count;i++){
//     const productName:string=await products.nth(i).innerText();
//     console.log(productName);

    
    
// }

//

//diff b/w allInnerText() vs allTextContent()
       
const productNames:string[]= await products.allInnerTexts()

//console.log("all product name captuted by allInnerText",productNames);//return hre spaces with /n also
 const productNameTrim:string[] = productNames.map(text=>text.trim())

 console.log("trimmed by allInnerText",productNameTrim);
 






   

})