import {test,expect} from'@playwright/test'

//here we are going to see the verification and access of new tab and window


// test("new tab", async ({browser})=>{
//     const context = await browser.newContext()
//     const page = await context.newPage()

//     await page.goto("https://sdetqa.vercel.app/autoplay")
    
//     const[newtab] = await Promise.all([
//         context.waitForEvent('page'),  // (,) is important in this newtab 
//         page.locator('button',{hasText:'New Tab'}).click()
//     ])
//     await page.waitForTimeout(3000)
// })


test("new window", async ({browser})=>{

    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://sdetqa.vercel.app/autoplay")

    const [newWindow]= await Promise.all([
        context.waitForEvent('page'),
        page.locator('button',{hasText:'New Window'}).click()
    ])
    await page.waitForTimeout(3000)
})