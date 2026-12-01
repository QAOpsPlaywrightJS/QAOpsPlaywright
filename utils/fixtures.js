const base = require('@playwright/test');
const { APiUtils } = require('./APiUtils.js');
const { request } = require('@playwright/test');

const loginPayLoad = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayLoad = {
    orders: [
        {
            country: "India",
            productOrderId: "6ae0d83da90a419aa82eb688"
        }
    ]
};

exports.customtest = base.test.extend({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill("ajay191026patil4321@gmail.com");
        await page.locator("#userPassword").fill("Ajay@#1245");
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');

        await use(page);
        // tear Down
        await context.close();
    },

    createorder: async ({ }) => {

        const apiContext = await request.newContext();
        const apiUtils = new APiUtils(apiContext, loginPayLoad);
        const response = await apiUtils.createOrder(orderPayLoad);
        await use(response);
        await apiContext.dispose();
    },

    createOrder : async ({}, use)=>{
    },

    testDataForOrder: {
        productName : 'ADIDAS ORIGINAL'
    }
});