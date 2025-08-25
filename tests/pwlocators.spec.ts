//locators to loacte the web element and evevry elelment have some attribute and locators work on dom
//dom is the api interface provided by broweser and it shows in Elements tab in broweser after click on inspect
//and yhi dom me playwright element to dhundhta h agar mila to success nii to error throw krta h
//and locator return a loactor obj and locator is also a fixture and so we have to import it
//await is not affect in Loactor because Loactor retrun a locator obj not a promise because loactor only find
//locators return the element and we capp appy on it like click(),visible()
import {test,expect,Locator} from "@playwright/test"

test("Verify onPlaywright Locators",async({page})=>{

   // await page.goto("https://demo.nopcommerce.com/")
    /*
   //page.getByAltText()->idendify images (similar elelemnt) based on alt properties
   //user this loactor when your element supports alt text such as images and area element

 const logo:Locator= page.getByAltText("nopCommerce demo store")
   // logo.click();
await expect(logo).toBeVisible();//here we have to put await beacuse we do some action to visible 
//checking vissibility is an action as its checking


//ii>page.getByText()->find the elemnent by its text contains and work on any tag and that elemnt be does nothing like clcik on this and that happens like clicking
//const text:Locator=page.getByText("Welcome to our store")
     // await expect(page.getByText("Welcome to our store")).toBeVisible()//we can provied a part of text of that element like welcome
     await expect(page.getByText(/Welcome\s+To\s+Our\s+store/i)).toBeVisible()   //   /\s+for space and i for igone case upper ho ya lower
     */
    //iii>page.getByRole()//role loactors includes and defind on role type like button have role,checkboxes,headings,links,lists,tables and depends on ehats the role of that elemnrt
    //implicitily defined role->the role and name be same like button
    //explicilty defined role->h2 may be have heading
//    await page.getByRole("link",{name:'Register'}).click()
  
//   await expect (page.getByRole("heading",{name:'Register'})).toBeVisible()//Regiter h2 k text

// //iv>page.getByLabel()->using form where label element exist

//await page.getByLabel("First name:").fill("sidrr")
// await page.getByLabel("Last name:").fill("krrr")
// await page.getByLabel('Email:').fill("sid@gmarrril.com")


//v>page.getByPlaceholder()->return the element have placeholder attribute
// await page.getByPlaceholder('Search store').fill("apple macbook")


//vi>page.getBYTitle()->return the elenent with title attribute
await page.goto("file:///C:/Users/pavan/OneDrive/Desktop/playwrightlocators.html")
const link:Locator= page.getByTitle("Home page link")
await expect(link).toHaveText("Home")
await expect(page.getByText("Hyper Text Markup Language")).toHaveText("HTML")


//vii>page.getByTestId()->work on test-id attribute(data-testId)

await expect(page.getByTestId("profile-email")).toHaveText("jhon.doe@example.com")//if aaggr test-d change ho jya means attribute name chnage ho jy to go to configuration and testIdAttribute:"changed attribute name" and write this under the trace







})