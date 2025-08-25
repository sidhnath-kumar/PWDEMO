import {test,expect,Locator} from "@playwright/test"


test("verify page",async({page})=>{
   //await page.goto("https://demo.nopcommerce.com/")

//   const alttext:Locator= page.getByAltText("nopCommerce demo store")

//   await  expect(alttext).toBeVisible()

//   //for getByText
//   const text:Locator=page.getByText("Welcome to our store")
//   await expect(text).toBeVisible()

  //for getByRole
    // const fill:Locator=  page.getByRole("textbox",{name:"Search"})
    // await fill.fill("Apple Macbook Pro")

    // await expect(page.getByText("Apple MacBook Pro")).toBeVisible()

    //for label
    //perform any actionn ->await like click,visisble,title,toHaveTitle(expect)


//    await page.getByRole("link",{name:"Register"}).click()//and name me text

//   await page.getByLabel("FirstName").fill("Paraso")
//     await page.getByLabel("LastName").fill("kddddttr")
//     await page.getByLabel("Email").fill("aman@gmail.com")

// await page.getByLabel("First name:").fill("sicsdcsdcdrr")
// await page.getByLabel("Last name:").fill("ksddsrrr")
// await page.getByLabel('Email:').fill("sid@gmsdcsdcarrril.com")

//for placeholder
// await page.getByPlaceholder('Search store').fill("apple macbook")


//for title ad testid
await page.goto("http://127.0.0.1:5500/tests/app.html")
await expect(page.getByTitle("Home Page Link")).toHaveText("Home")

const tid:Locator=page.getByTestId("submit-button")//submit button is test-id attribute value
await expect(tid).toHaveText("Submit")
page.getByText("Submit")


    


    



  
})