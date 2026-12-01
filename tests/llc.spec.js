import { expect, test, } from '@playwright/test';

test('Playwright Special Locators', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");         
    await page.getByRole("button", {name: 'submit'}).click();
    await page.getByText(" The Form has been submitted successfully!.   ").isVisible();
    await expect(page.getByText(" The Form has been submitted successfully!.   ")).toBeVisible({ timeout: 10_000});

    await page.getByRole("Link", {name: "Shop"}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
    

    //locator(CSS)
});
// 30 seconds -- test timeout error
test('Playwright Test Level Timeout', async ({page})=>
{
const customExpect = expect.configure({timeout: 9000});
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("abc123");
await page.getByRole("button", {name: 'submit'}).click();
await page.getByText(" The Form has been submitted successfully!.   ").isVisible();

// 5 seconds default timeout for expect assertions --({timeout: 9000}) -- test level
await customExpect(page.getByText(" The Form has been submitted successfully!.   ")).toBeVisible();

await page.getByRole("Link", {name: "Shop"}).click();
await customExpect(page.locator(".my-4")).first().toHaveText("Shop");
await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();



})
