const { customtest } = require('../utils/test-base');
const { timeLog } = require('node:console');
const { title } = require('node:process');
const { POManager } = require('../pageobjects/POManager');
// convert JSON >> String >> JS object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));

test('Browser Context - Register Page', async function ({ browser }) {
   const context = await browser.newContext();
   const page = await context.newPage();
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

test('Browser Context - Validating Error Login', async ({ page }) => {
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator('#userEmail').fill("ajay191026patil4321@gmail.com");
   await page.locator('#userPassword').type("Ajay@#1245");
   await page.locator('#login').click();
   await page.waitForLoadState('networkidle');

   const titles = await page.locator(".card-body b").allTextContents();

   console.log(titles);
});

for (const data of dataset) {
   test.only(`@Web Client App Login For '$(data.productName)`, async ({ page }) => {
      const PoManager = new POManager(page)
      // js file - Login js , dashboard page
      const products = page.locator(".card-body");
      const loginPage = PoManager.getLoginPage();
      await loginPage.landOnloginpage();
      await loginPage.validLogin(data.username, data.password);
      const dashboardPage = PoManager.getDashboardPage();
      await dashboardPage.searchProductAddCart(data.productName);
      await dashboardPage.navigateToCart();

      const cartPage = PoManager.getCartPage();
      await cartPage.VerifyProductIsDisplayed(data.productName);
      await cartPage.checkOut();

      const ordersReviewPage = PoManager.getOrderReviewPage();
      await ordersReviewPage.searchCountryAndSelect("ind", "India");
      const orderId = await ordersReviewPage.SubmitAndGetOrderId();
      console.log(orderId);
      await dashboardPage.navigateToOrders();

      const ordersHistoryPage = PoManager.getOrdersHistoryPage();
      await ordersHistoryPage.searchOrderAndSelect(orderId);
      expect(orderId.includes(ordersHistoryPage.getOrderId())).toBeTruthy();

      // check out page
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
      await page.locator("[placeholder='Select Country']").pressSequentially("ind", { delay: 100 });
      const options = await page.locator(".ta-results");
      await options.waitFor();
      const option1 = await options.locator("button").count();
      for (let i = 0; i < option1; ++i) {
         const text = await options.locator("button").nth(i).textContent();
         if (text === " India") {
            await options.locator("button").nth(i).click();
            break;
         }
      }

      await expect(page.locator(".user__name label").first()).toHaveText(username);
      await page.locator(".action__submit").click();
      // await page.waitForURL("https://rahulshettyacademy.com/client/#/dashboard/thanks?prop=%5B%226adb8d15a90a419aa824cca1%22%5D");
      await page.pause();
      await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
      const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
      console.log(orderID);

      await page.locator("[routerlink*='myorders']").first().click();
      await page.locator("tbody").waitFor();
      const rows = page.locator("tbody tr");

      for (let i = 0; i < await rows.count(); ++i) {
         const rowOrderId = await rows.nth(i).locator("th").textContent();

         if (orderID.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
         }
      }
      const orderIdDetails = await page.locator(".col-text").textContent();
      expect(orderID.includes(orderIdDetails)).toBeTruthy();
   });


   test(`@Web Client App Login For`, async ({ page, testDataForOrder }) => {
      const PoManager = new POManager(page)
      // js file - Login js , dashboard page
      const products = page.locator(".card-body");
      const loginPage = PoManager.getLoginPage();
      await loginPage.landOnloginpage();
      await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
      const dashboardPage = PoManager.getDashboardPage();
      await dashboardPage.searchProductAddCart(testDataForOrder.productName);
      await dashboardPage.navigateToCart();

      const cartPage = PoManager.getCartPage();
      await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
      await cartPage.checkOut();
});