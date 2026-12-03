import {test,expect, Page} from "@playwright/test"


// async function DatePicker(page:Page, targetYear:string, targetMonth : string, targetDay:string, isFuture?:boolean){
   
//    while (true){
//       const currentYear = await page.locator(".ui-datepicker-year").innerText()
//       const currentMonth = await page.locator(".ui-datepicker-month").innerText()

//       if(currentMonth===targetMonth && currentYear===currentYear){
//          break
//       }
//       if(isFuture){
//          await page.locator(".ui-datepicker-next").click()
//       }
//       else{
//          await page.locator(".ui-datepicker-prev").click()
//       }
//    }
//    await page.locator(".ui-datepicker-calendar td").getByText(targetDay, {exact:true}).click()
// }


// test("selection of date", async ({page})=>{
//    await page.goto("https://sdetqa.vercel.app/autoplay")

//    const dateselector = await page.locator("#datepicker1").click()
//    const targetYear='2026'
//    const targetMonth='July'
//    const TargetDay='15'

//    await DatePicker(page,targetYear,targetMonth,TargetDay)
//    //await page.waitForTimeout(5000)

// })


// test("frames prectise", async ({page})=>{
//    await page.goto("https://ui.vision/demo/webtest/frames/")

//    const greyFrame = await page.frameLocator("frame[src='frame_5.html']")
//    const input = greyFrame.locator("input[name='mytext5']").fill("shyam")
//    await page.waitForTimeout(3000)
// })


test("new TAB", async ({browser})=>{
   const context = await browser.newContext()
   const page = await context.newPage()

   await page.goto("https://sdetqa.vercel.app/autoplay")

   const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('button',{name:''}).click()
      
      ])
   await page.waitForTimeout(2000)
})