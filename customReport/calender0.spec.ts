import {test,expect,Page} from '@playwright/test'

// with the help of function

async function datePicker(page:Page, targetYear:string, targetMonth:string, TargetDay:string, isFuture?:boolean ) {
    
    while(true){
        const currentMonth = await page.locator(".ui-datepicker-month").innerText()
        const currentYear = await page.locator(".ui-datepicker-year").innerText()

        if(currentMonth===targetMonth && currentYear===targetYear){
            break
        }
        if(isFuture){
            await page.locator(".ui-datepicker-next").click()
            //await page.waitForTimeout(3000)
        }
        else{
            await page.locator(".ui-datepicker-prev").click()
            //await page.waitForTimeout(3000)
        }
    }
        await page.locator(".ui-datepicker-calendar td").getByText(TargetDay, {exact:true}).click()
}


test("selection of date", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const dateInput = await page.locator("#datepicker22")
    await expect(dateInput).toBeVisible()
    await expect(dateInput).toBeEnabled()

    await dateInput.click()
    const targetYear='2026'
    const targetMonth='July'
    const TargetDay='15'

    datePicker(page,targetYear,targetMonth,TargetDay)
    await page.waitForTimeout(3000)


})

test("date range selector", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const firstDate = await page.locator("#start-date")
    const secondDate = await page.locator("#end-date")
    const submit = await page.locator("//button[@class='btn btn-primary']").nth(1)

    await page.waitForTimeout(3000)
   
    await firstDate.fill("2025-10-13")
    await page.waitForTimeout(3000)


    await secondDate.fill("2025-10-15")
    await page.waitForTimeout(3000)


    await submit.click()
    await page.waitForTimeout(3000)

    const textBelow = await page.locator(".result")
    await expect(textBelow).toBeVisible()
    

})



