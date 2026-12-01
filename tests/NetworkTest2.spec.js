
const { test, expect } = require('@playwright/test')

test('Security test request intercept', async ({ page }) => {

    // login & reach to order page 
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill("ajay191026patil4321@gmail.com");
    await page.locator('#userPassword').type("Ajay@#1245");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();

    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async (route) => {
            await route.continue({
                url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id="
            });
        });
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
});