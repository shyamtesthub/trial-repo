 import {test,expect} from '@playwright/test'

 test("demo testing", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    await page.waitForTimeout(3000)
 })
 