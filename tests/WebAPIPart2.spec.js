// Login UI  .json file


// test browser -- > .json, cart-order, orderdetails, orderhistory


const{ test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("ajay191026patil4321@gmail.com");
    await page.locator("#userPassword").fill("Ajay@#1245");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path : 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});

})
const { timeLog } = require('node:console');
const { title } = require('node:process');

test('Client App Login', async ()=>
{
   const productName = "ZARA COAT 3";
   const page = await webContext.newPage();
   await page.goto("https://rahulshettyacademy.com/client");
   const products = page.locator(".card-body");
   const email = "ajay191026patil4321@gmail.com";
   
   await page.locator(".card-body b").nth(1).waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);

   const count = await products.count();
   for(let i = 0; i < count; ++i){

      if(await products.nth(i).locator("b").textContent() === productName)
      {
         await products.nth(i).locator("text= Add To Cart").click();
         await page.waitForLoadState('networkidle');
         break;  
      }

   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator(".cartSection h3").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
   await page.locator("input[value='4542 9931 9292 2293']").fill("6789 9876 1234 8765");
   await page.locator("select.input.ddl").first().selectOption("04");
   await page.locator("select.input.ddl").nth(1).selectOption("27");
   await page.locator("div[class='field small'] input").first().fill("456");
   await page.locator("div[class='field'] input").nth(1).fill("Ajay Devgale");
   await page.locator("[name='coupon']").fill("rahulshettyacademy");
   await page.locator("[type='submit']").click();
   await expect(page.locator("div[class='field small'] p")).toBeVisible();
   await page.locator("[placeholder='Select Country']").pressSequentially("ind", {delay:100});
   const options = await page.locator(".ta-results");
   await options.waitFor();
   const option1 = await options.locator("button").count();
   for(let i=0;i < option1; ++i){
   const text = await options.locator("button").nth(i).textContent();
   if(text === " India")
   {
      await options.locator("button").nth(i).click();
      break;
   }
   }

   await expect(page.locator(".user__name label").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   // await page.waitForURL("https://rahulshettyacademy.com/client/#/dashboard/thanks?prop=%5B%226adb8d15a90a419aa824cca1%22%5D");
   await page.pause();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderID);

   await page.locator("[routerlink*='myorders']").first().click();
   await page.locator("tbody").waitFor();
   const rows = page.locator("tbody tr");

   for(let i=0; i < await rows.count(); ++i)
   {
      const rowOrderId = await rows.nth(i).locator("th").textContent();

      if(orderID.includes(rowOrderId))
      {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderID.includes(orderIdDetails)).toBeTruthy();
});

test('Test case 2', async ()=>
{
    const email = "";
    const productName = "ZARA COAT 3";
   const page = await webContext.newPage();
   await page.goto("https://rahulshettyacademy.com/client");
   const products = page.locator(".card-body");
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
})