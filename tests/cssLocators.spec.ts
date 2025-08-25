/*html elements,js, css use for make attractive
we use any attribute of an elements and we apply css on it

\\2 types of css locators
1>absolute css locators
2>relative css locators
we go only top to bottom head>div




we use attribute value of class or id or any other attribute value allWhere in all locator



tag p
tag with id tag#id ot use directly id #id
tag with class tag.class .class
tag with any attribute tag[attribute=value] [attribute=value]
tag with class and attribute tag.class[attribute=value] .class[attribute=value]

to use=>page.locator(css or Xpath)

p[class^=Ma] start with Ma,$ means ends with ,* contains


*/

//p[id=1][class=main]//retrun both is match
//p[id=1]:not([class=main]) //first is true and 2nd is false
//p:not([id=1])[class=main]
//p:not([id=para1]):not[class='main']//return the elemts other than not

import {test,expect,Locator} from "@playwright/test"

test("verify css locators",async({page})=>{
   await page.goto("https://testpages.eviltester.com/styled/basic-web-page-test.html")
//    //tag#id
//   //const searchBox:Locator=page.locator("input#small-searchterms")
//    await expect(page.locator("#small-searchterms")).toBeVisible()
//   await (page.locator("#small-searchterms")).fill("T-Shirts")
  
//   await page.waitForTimeout(5000)//for -headed mode ,so we can we what happens

//tag.class

//   await expect(page.locator("input.search-box-text")).toBeVisible()
//   await page.locator(".search-box-text").fill("t-shrits")

//tag[attribute=value]

// await page.locator("[name=q]").fill("Shirts")

//tag with class and attribute

// await page.locator(".search-box-text[value='Search store']").fill("shirts")

//absolute-css-locator->usee from root=>html>body>div>div:nth-child(2)
//html>body>div>div>p[id=para2]->div ke andar div ke andar p jiska id para2 or html>body>div>div>p#para2
//html>body>div>div>p#para2[class=main]

//await expect(page.locator("body>div>div:last-child>p")).toBeVisible()//body ke andar div ke andar last div ka p
// await expect(page.locator("[id=para2][class='main']")).toBeVisible()
// await expect(page.locator(":not([id=para2])[class='main']")).toBeVisible()//jiska id para2 nii h and class main h and not use() bracket

await expect(page.locator(".main[id=para1]")).toBeVisible()



})
