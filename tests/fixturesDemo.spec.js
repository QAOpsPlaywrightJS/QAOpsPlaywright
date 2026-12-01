const {expect} = require('@playwright/test');
const {customtest} = require('./utils/fixtures');

customtest("fixturesdemo", async ({authenticatedPage, createorder, testDataForOrder}) => 
{
    // login to application & verify if the order is created from history page
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect (authenticatedPage.getBytext(createorder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);
})