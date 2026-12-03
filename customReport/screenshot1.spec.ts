import {test,expect, chromium} from '@playwright/test'



test.describe("screenshots", ()=>{

    test("@1 normal view port", async ({page})=>{
        await page.goto("https://www.google.com/")
        await page.screenshot({path:"C:\\playwright\\tests\\recordings\\viewport.png"})
    })

    test("@2 full page", async ({page})=>{
        await page.goto("https://sdetqa.vercel.app/autoplay")
        await page.screenshot({path:"C:\\playwright\\tests\\recordings\\fullPage.png",fullPage:true})
    })

    test("@3 custom ss", async ({page})=>{
        await page.goto("https://sdetqa.vercel.app/autoplay")
        await page.screenshot({path:"C:\\playwright\\tests\\recordings\\custom.jpeg",fullPage:true,quality:100})
    })

    test("@4 specific area", async ({page})=>{
        await page.goto("https://sdetqa.vercel.app/autoplay")
        await page.screenshot({path:"C:\\playwright\\tests\\recordings\\custom.png",clip:{
            x:100,
            y:100,
            width:500,
            height:500
        }})
    })

    test("@5 specific element", async ({page})=>{
        await page.goto("https://www.google.com/")
        const logo = await page.locator(".ESTs")
        await expect(logo).toBeVisible()
        await logo.screenshot({path:"C:\\playwright\\tests\\recordings\\spElement.png"})
        
    })

    test("@6 masking", async ({page})=>{
        await page.goto("https://sdetqa.vercel.app/autoplay")
        const fullName = await page.getByPlaceholder("John Doe")
        await fullName.fill("shyam")
        await page.screenshot({path:"C:\\playwright\\tests\\recordings\\mask.jpeg",fullPage:true,quality:100,mask:[fullName]})
    })

    test.skip("@7 timeStamp", async ({page})=>{
        await page.goto("https://sdetqa.vercel.app/autoplay")
        const fullName = await page.getByPlaceholder("John Doe")
        const stamp = new Date()
        const date = String(stamp.getFullYear())+String(stamp.getMonth())+String(stamp.getDay())
        const time = String(stamp.getHours())+String(stamp.getMinutes())+String(stamp.getSeconds())
        await fullName.fill("shyam")
        await page.screenshot({path:`C:\\playwright\\tests\\recordings\\${date}_${time}.png`})
    })

    test.skip("@8 video recording", async({})=>{
        const browser = await chromium.launch()
        const context = await browser.newContext({recordVideo:{
                dir:"C:\\playwright\\tests\\recordings",
                size:{width:1280,height:720}
            }
    
        })
        const page = await context.newPage()
        await page.goto("https://sdetqa.vercel.app/autoplay")
        const fullName = await page.getByPlaceholder("John Doe")
        await fullName.fill("shyam")
        await page.waitForTimeout(5000)
    })
    
})