//playwright itself is module and for use anything from a module we need to import
//test and expect are two built-in fnc from playwright
//when we write a test and write command to execute the palywriht uses websokcet which run the test on browser at one time and give result pass or failed 
//1️⃣ Test (Writing the test cases)
/*
Test likhna matlab tum apna scenario code me define kar rahe ho — jaise ki browser open karna, page load karna, button click karna, text verify karna.

Is stage me tum bas instructions likh rahe ho ki browser me kya hone chahiye.

Example (TypeScript me):


import { test, expect } from '@playwright/test';

test('Login functionality', async ({ page }) => {
  await page.goto('https://example.com');
  await page.fill('#username', 'Sidhnath');
  await page.fill('#password', '12345');
  await page.click('#login');
  await expect(page.locator('#welcome')).toHaveText('Welcome Sidhnath');
});
Yahaan tum test likh rahe ho, lekin abhi ye run nahi hua.

2️⃣ Execute (Running the test cases)
Execute ka matlab hai tumhare likhe huye test ko actually chalana, jaha Playwright ka engine Node.js ke through browser ko control karta hai.

Jab tum command chalate ho:


npx playwright test
Playwright ka test runner start hota hai.

Wo tumhare likhe test code ko padhta hai.

Node.js process ke through browser automation commands bhejta hai (CDP protocol / WebSocket ke zariye).

Browser tumhare instructions execute karta hai (click, fill, verify etc.).

Phir test result report karta hai (pass/fail).
*/

import {test,expect} from "@playwright/test"
import { title } from "process"

// test("title",()=>{

//     //step1//every steps return a promise
//and the promise is relsoved then it goes to next step and in case of reject it wait for 30 sec and throw error and skill all thr remainng steps

//     //step2
//     //step3


// })
//playwright provide a fixture variable like page -<page where we want to test which page of browser
//and to acces any fixture we have to use in {}
//wrokers means browser
 test("verify Page title",async({page})=>{

   await page.goto("https://www.google.com/")
    //now to verify we use expect for assertion->kya hona chahiye
    let title:string=await page.title()
   console.log(title);//console is synchronous in nature
   
   await expect(page).toHaveTitle("Google")//keep one assertion beacuse if one assestion is fail it skip all other 





})
//npx playwright test->run in the backend
//npx playwright test --headed->show the browser how its tested
//npm playwright show-report->shows test report
// npx playwright test mytest2.spec.ts->to run a specific file
//npx playwright test mytest2.spec.ts --project=chromium->to run on a specfic  test
// npx playwright test mytest2.spec.ts mytest.spec.ts->to run multiple test
//npx playwright test -g "verify"->jo title me name diye h usme verify h to uske liye chalega all files(tests) in the test folder
//npx playwright test --ui->to run the test manulayy
//npx playwright test mytest2.spec.ts --debug->to debug means we can se and on which line our test stops


/*




1️⃣ TypeScript / JavaScript (direct flow)
Tumne TS/JS me test likha → ye test Playwright backend ke JS APIs ko call karta hai (direct Node.js process ke andar).

Playwright backend WebSocket ka connection banata hai Playwright browser server (ya installed browser) ke saath.

WebSocket ke through browser ko instructions bhejta hai (e.g., "navigate to this URL", "click this element").

Browser execute karke result return karta hai WebSocket pe.

Backend directly ye results tumhare test runner (Mocha/Jest/Playwright Test) ko de deta hai → pass/fail decide hota hai.

Agar report enable hai to JSON/HTML report generate hoti hai.

Yahaan koi "extra conversion" ka step nahi hota, kyunki TS/JS already Node.js me chal raha hai jo backend ka native environment hai.

2️⃣ Java / Python (indirect flow)
Tumne Java/Python me test likha → ye code Playwright driver ko request bhejta hai.

Driver ka kaam hota hai tumhara Java/Python ka method call ko JSON-RPC format me convert karke Playwright backend (Node.js) ko dena.

Playwright backend (Node.js) fir WebSocket se browser ko commands bhejta hai.

Browser execute karke result deta hai → Backend ye result JSON me return karta hai → Driver JSON ko Java/Python objects me convert karke tumhare test ko return karta hai.

Report fir Java/Python side pe ya backend side pe ban sakti hai, config pe depend karta hai.


*/
