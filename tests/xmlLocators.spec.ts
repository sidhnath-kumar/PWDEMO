//xpath->xml path work on dom where each tag is taken as node and when the dom is live on browser after rendering then xml will work
//2 types of xml ->absolute and relative
////*[@name="search"]
import { expect, Locator, test } from "@playwright/test"
import { log } from "console"



test("verify the page",async({page})=>{
  await  page.goto("https://demowebshop.tricentis.com/")

//await expect(page.locator("//img[@alt='Tricentis Demo Web Shop]")).toBeVisible()
// const abslogo:Locator=page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]")
// expect(abslogo).toBeVisible()

// //relative xpath

// const RelPath:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']")
// await expect(RelPath).toBeVisible()

//conatns in attribute value
// const containsPath:Locator=page.locator("//h2/a[contains(@href,'computer')]")
// //expect(containsPath).toBeVisible()
// const proCounts:number=await containsPath.count()//4
// expect(proCounts).toBeGreaterThan(0)//no await here whwn comparing the no
//textContent()=>works on single element
// console.log(await containsPath.first().textContent());//and here start from index 0
// console.log(await containsPath.last().textContent());
// console.log(await containsPath.nth(3).textContent());


// let productsTitle:string[]=await containsPath.allTextContents()//captures all the text of 4 elements

// for(let pr of productsTitle){
//     console.log(pr);
    
// }
   //starts with
//   const buildPro:Locator= page.locator("//h2/a[starts-with(@href,'/build')]")
//    const count:number=await buildPro.count()
//    expect(count).toBeGreaterThan(0)


//text for a element
// const regLink:Locator=page.locator("//a[text()='Register']")//or //a[.='Register'] or //a[normalize-space()='Register']. //normalize-space ignore the spaces
// await expect(regLink).toBeVisible()

//last and position 

// const Postac:Locator=page.locator("//div[@class='column follow-us']//li[position()=1]")
// const lastPost:Locator=page.locator("//div[@class='column follow-us']//li[last()]")

// console.log(await Postac.textContent());
// console.log(await lastPost.textContent());




})