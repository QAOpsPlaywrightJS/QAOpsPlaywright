const{ test, expect} = require('@playwright/test');
const { timeLog } = require('node:console');
const { title } = require('node:process');

test('Browser Context - Register Page', async function({browser})
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator(".text-reset").click();
   await page.locator("#firstName").fill("ajaytest1234");
   await page.locator("#lastName").fill("patiltest1234");
   await page.locator("#userEmail").fill("ajay191026patil4321@gmail.com");
   await page.locator("#userMobile").fill("6345218321");
   await page.locator(".custom-select.ng-untouched.ng-pristine.ng-valid")
          .selectOption("Student");
   await page.locator('input[value="Male"]').click();
   await page.locator('#userPassword').fill("Ajay@#1245");
   await page.locator('#confirmPassword').fill("Ajay@#1245");
   await page.locator("input[type='checkbox']").click();
   await page.getByRole('button', { name: 'Register' }).click();
   console.log(await page.locator("h1.headcolor").textContent());
   await expect(page.locator("h1.headcolor")).toContainText("Created");

});

test('Browser Context - Validating Error Login', async ({page})=> 
{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator('#userEmail').fill("ajay191026patil4321@gmail.com");
await page.locator('#userPassword').type("Ajay@#1245");
await page.locator('#login').click();
await page.waitForLoadState('networkidle');

const titles = await page.locator(".card-body b").allTextContents();

console.log(titles);
});

test('Client App Login', async ({page})=>
{
   const productName = "ZARA COAT 3";
   const products = page.locator(".card-body");
   const email = "ajay191026patil4321@gmail.com";
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Ajay@#1245");
   await page.getByRole('button',{name:"login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").nth(1).waitFor();
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button", {name:' Add To Cart'}).click();

   await page.getByRole("listitem").getByRole("button", {name:'Cart'}).click();
   // const titles = await page.locator(".card-body b").allTextContents();
   // console.log(titles);

   // const count = await products.count();
   // for(let i = 0; i < count; ++i){

   //    if(await products.nth(i).locator("b").textContent() === productName)
   //    {
   //       await products.nth(i).locator("text= Add To Cart").click();
   //       await page.waitForLoadState('networkidle');
   //       break;  
   //    }

   // });
   // await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator(".cartSection h3").isVisible();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
   await page.getByRole("button", {name: 'Checkout'}).click();
   await page.locator("input[value='4542 9931 9292 2293']").fill("6789 9876 1234 8765");
   await page.locator("select.input.ddl").first().selectOption("04");
   await page.locator("select.input.ddl").nth(1).selectOption("27");
   await page.locator("div[class='field small'] input").first().fill("456");
   await page.locator("div[class='field'] input").nth(1).fill("Ajay Devgale");
   await page.locator("[name='coupon']").fill("rahulshettyacademy");
   await page.locator("[type='submit']").click();
   await expect(page.locator("div[class='field small'] p")).toBeVisible();
   await page.getByPlaceholder("Select Country").pressSequentially("ind", {delay:100});

   await page.getByRole("button", {name: 'India'}).nth(1).click();
   // const options = await page.locator(".ta-results");
   // await options.waitFor();
   // const option1 = await options.locator("button").count();
   // for(let i=0;i < option1; ++i){
   // const text = await options.locator("button").nth(i).textContent();
   // if(text === " India")
   // {
   //    await options.locator("button").nth(i).click();
   //    break;
   // }
   // }
   await page.getByText("PLACE ORDER").click();
   await page.pause();
   // await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   await page.getByText("Thankyou for the order.").toBeVisible();
   // const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   // console.log(orderID);

   // await page.locator("[routerlink*='myorders']").first().click();
   // await page.locator("tbody").waitFor();
   // const rows = page.locator("tbody tr");

   // for(let i=0; i < await rows.count(); ++i)
   // {
   //    const rowOrderId = await rows.nth(i).locator("th").textContent();

   //    if(orderID.includes(rowOrderId))
   //    {
   //       await rows.nth(i).locator("button").first().click();
   //       break;
   //    }
   // }
   // const orderIdDetails = await page.locator(".col-text").textContent();
   // expect(orderID.includes(orderIdDetails)).toBeTruthy();
});