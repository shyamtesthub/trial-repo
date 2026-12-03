// Here we are seeing different types of scrolls

import {test,expect} from '@playwright/test'
//1. scroll to sp.element
/*test("scroll to sp elemernt",async ({page})=>{

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")

    const indiaFlag = await page.getByAltText('Flag of India')
    await indiaFlag.scrollIntoViewIfNeeded()
    expect(indiaFlag).toBeVisible()
    await page.waitForTimeout(3000)
})*/ 

//2. scroll by pixel
// test("scroll to pixel", async ({page})=>{
//     await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")

//     await page.evaluate(()=>window.scrollTo(0,3000)) // (0,3000) = (x-axis, y-axis)
//     await page.waitForTimeout(3000)
// })

//3. scroll to top and bottom
/*test("scroll to top and bottom", async ({page})=>{
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")
    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
    await page.waitForTimeout(3000)
    await page.evaluate(()=>window.scrollTo(0,0))
    await page.waitForTimeout(3000)

 })*/


