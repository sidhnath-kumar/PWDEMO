import {test,expect,Locator} from "@playwright/test"
import { log } from "console"
import { text } from "stream/consumers"
//option me text=label

test("verify duplicate Drop down is sorted",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

  
//const dropDownOption:Locator=page.locator("#colors>option")//this have duplicates
const dropDownOption:Locator=page.locator("animals>options")//not duplictaes

const optionsText:string[]=(await dropDownOption.allTextContents()).map(text=>text.trim())
//array and tupple have duplicate elements
//set have no duplicate elements

   const myset=new Set<string>();//duplicates no here
   const duplicates:string[]=[]//duplicates here

   for(const text of optionsText){
    if(myset.has(text)){
   duplicates.push(text)
    }
    else{
        myset.add(text)


    }
   }

  if(duplicates.length>0){
    console.log("duplicates found");
    
  }
  else{
    console.log("no duplicates");
    
  }
  expect(duplicates.length).toBe(0)
   



})