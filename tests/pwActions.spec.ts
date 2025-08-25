import {test,expect,Locator} from "@playwright/test"
import { log } from "console";
// test("text input actions",async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com/")
//     const textBox:Locator=page.locator("#name")

//     //1 visible or not
//     await expect(textBox).toBeVisible();
//     await expect(textBox).toBeEnabled();

//     //2 get attribute

//    const maxLength:string | null=await textBox.getAttribute('maxlength')//return the value of maxlength attribute
//    expect(maxLength).toBe('15')//expect with values not return a promise

//      //3 fill
//   await textBox.fill("jhon candy")

//   console.log( await textBox.textContent());//return empty
//   console.log( await textBox.inputValue())//returns the input value of the input



//   const enteredValue:string=await textBox.inputValue()
//       expect(enteredValue).toBe("jhon candy")


//       await page.waitForTimeout(3000)





//       //now for radio buttons
      
  


// })

// test("check buttons actions",async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com/")
//      const maleRadio:Locator= page.locator('#male')
//        await expect(maleRadio).toBeVisible()
//        await expect(maleRadio).toBeEnabled()

      
//     //   expect(checkMaleradio).toBe(false);
//       await maleRadio.check();
//        const checkMaleradio:boolean=await maleRadio.isChecked()//return true or flase


//       expect(maleRadio).toBeChecked();
      


//       //now for radio buttons
      
  


// })

test("check box actions",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
      
   const sundayChecbox:Locator= page.getByLabel('Sunday')
   await sundayChecbox.check();

   await expect(sundayChecbox).toBeChecked()

   //selct all the checkboxes 
   const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
   const checkBoxes:Locator[]=days.map(index=>page.getByLabel(index))

  expect(checkBoxes.length).toBe(7)

//    //select all the checkboxes
//    for(const checkbox of checkBoxes){
//        await checkbox.check()
//        await expect(checkbox).toBeChecked();
//    }

// //select last 3 check boxes to be check slice(3),slice(-3),slice(0,3)

// for(const checkbox of checkBoxes.slice(-3)){
//        await checkbox.uncheck()
//        await expect(checkbox).not.toBeChecked();//for not expectation

//        await page.waitForTimeout(5000)


  
//    }
//    //select the checkboxex that are not chrcked and unslect the checkboxes thta re checked


//     for(const checkbox of checkBoxes){
//         if(!(await checkbox.isChecked())){
//         await checkbox.check();
//         await expect(checkbox).toBeChecked()
//         }


//        else{

//         await checkbox.uncheck()
//         await expect(checkbox).not.toBeChecked()
//         }

//     }

    //select random checkboxes using index like 1,3,6
    const indexes:number[]=[1,3,6]
    for(const i of indexes){

       await checkBoxes[i].check()
       await expect(checkBoxes[i]).toBeChecked()




    }

    //slect the checkbox based on label 
    const weekname:string="Friday"

    for(const label of days){
        if(label===weekname){
            const checkbox:Locator=page.getByLabel(label)
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }

    }











      
  


})
