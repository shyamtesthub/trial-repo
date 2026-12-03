import {test, expect} from "@playwright/test"

test("first test", async ({page})=>{
    await page.goto("https://www.google.com/")
    await page.waitForTimeout(5000)
    await page.close()
})