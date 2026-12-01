const { test, expect } = require('@playwright/test');
const { request } = require('node:http');


test.only('@Web Browser Context Playwright Test', async function ({ browser }) {

    // playwright code 
    // step1  -- open browser
    // step 2 -- enter username  -- 2 secs
    // await
    // setp 3 -- click


    const context = await browser.newContext();
    const page = await context.newPage();
    // page.route('**/*.css', route=> route.abort());
    // page.route('**/*.{jpg,png,jpeg}', route => route.abort());
    const userName = page.locator("input#username");
    const signInBtn = page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a");
    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url(), response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    // CSS , Xpath , type, fill
    await userName.fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signInBtn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    // type , fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signInBtn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

    await expect(cardTitles).toHaveText('iphone X');
    //    await expect(cardTitles).toContainText('Samsung Note 8');
    //    await expect(cardTitles).toContainText('Nokia Edge');
    //    await expect(cardTitles).toContainText('Blackberry');

});

test('UI Controls', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const documentLink = page.locator("[href*='documents-request']");
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption("consult");
    // await page.pause();
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
});

test('Child Windows Handling', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    const [newPage] = await Promise.all(
        [context.waitForEvent('page'),  // listen for any new page opening 
        documentLink.click(),
        ]) // new page is opened 

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain = arrayText[1].split(" ")[0]
    console.log(domain);
    await page.locator('#username').fill(domain);
    await page.pause();
    // console.log(await page.locator('#username').textContent());
    console.log(await page.locator('#username').inputValue());

})


