import {test,expect} from '@playwright/test'

test.describe("flipcart website", ()=>{
    test.beforeEach(async({page})=>{
        const pageURL = await page.goto('https://www.flipkart.com/')
        await expect(page.locator("//img[@alt='Image']").first()).toBeVisible()
    })
    test.afterEach(async({page})=>{
        await page.close()
    })
    test("close the popUp and search item",async({page})=>{
        const popUpClose = await page.locator("//span[@role='button']").click()

        const searchBox = await page.locator("//input[@type='text']").first()
        await searchBox.fill("smart")
        await page.waitForTimeout(3000)

        const searchOptions = await page.locator("ul > li")

        for(let i=0;i<await searchOptions.count();i++){
            const text = await searchOptions.nth(i)

            if((await text.innerText()).includes('in Smart Watches')){
                await searchOptions.nth(i).click()
                await page.waitForTimeout(5000)
            }
            
            
        }
       
    })
})

