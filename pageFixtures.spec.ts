/* 1. browser = launches browser, can have multiple contexts
   2. context = isolated browser sessions, seprate user sessions, can have multiple pages.
   3. page = indivisual tab, interact with browser page (eg- amazon, website page)
*/

import{test,expect,chromium} from '@playwright/test'


test("page fixtures", async ({page})=>{
   
    const browser = await chromium.launch()
    const context1 = await browser.newContext()
    const context2 = await browser.newContext()
    const page1 = await context1.newPage()
    const page2 = await context2.newPage()

    await page1.goto("https://www.saucedemo.com/")
    const username1 = await page1.locator("#user-name")
    const password1 = await page1.locator("#password")
    const loginBtn1 = await page1.locator("#login-button")
    await username1.fill("standard_user")
    await password1.fill("secret_sauce")
    await loginBtn1.click()

    await page1.waitForTimeout(3000)

    await page2.goto("https://www.saucedemo.com/")
    const username2 = await page2.locator("#user-name")
    const password2 = await page2.locator("#password")
    const loginBtn2 = await page2.locator("#login-button")
    await username2.fill("standard_user")
    await password2.fill("secret_sauce")
    await loginBtn2.click()
    await page2.waitForTimeout(3000)
})


