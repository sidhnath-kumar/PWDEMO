import { test, expect } from '@playwright/test';
//npx playwright codegen -o tests/codegen.spec.ts --device "iphone 15"//to see it can run this this device or not and if device not found it shows suggestion
//npx playwright codegen -o tests/codegen.spec.ts --browser firefox //to do task in firebox
//npx playwright codegen -o tests/codegen.spec.ts --viewport-size "1280,720"//to open browser in height of 1280 and width of 720
//eye wala->for tobeVisible
//abc wala fot toHaveText
//snapshot for the the loaction of the element(locator)
//by default click()
//npx playwright test autowaitingandtimeout.spec.ts --headed --debug//for run line by line 


test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('sid');
  await page.getByRole('textbox', { name: 'Last name:' }).click();
  await page.getByRole('textbox', { name: 'Last name:' }).fill('kr');
});