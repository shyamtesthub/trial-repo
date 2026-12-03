import {test, expect} from '@playwright/test'

/*test("shadow DOM ", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const heading = await page.locator('h3', {hasText:' Shadow DOM'})
    await heading.scrollIntoViewIfNeeded()

    const mainShadow = await page.locator("#shadow_host")
    const mobile = await mainShadow.locator("#shadow_content").innerText()
    console.log(mobile)

    const laptop = await page.locator("#nested_shadow_content").innerText()
    console.log(await laptop)

    const fillBox = await mainShadow.locator("input[type='text']")
    await fillBox.fill("shyam")

    const checkbox = await mainShadow.locator("input[type='checkbox']")
    await checkbox.check()


    const youtube = await page.locator(".card").nth(14)
    await youtube.locator("a[href='https://www.youtube.com/@sdetpavan/videos']").click()
    
    await page.waitForTimeout(5000)

})*/


/*test("shadow dom pratise", async ({page})=>{
    await page.goto("https://selectorshub.com/xpath-practice-page/")
    const heading = await page.locator('h6',{hasText:'Shadow DOM'})
    
    await expect(heading).toBeVisible()

    const shadow1 = await page.locator('#userName').first()
    const enterName = await shadow1.locator('#kils')
    await enterName.fill("shyam")

    const pizzaName = await shadow1.locator("#pizza")
    await pizzaName.fill("cheese pizza")

    const devTools = await shadow1.locator("#training")
    //const devTools1 = await devTools.locator("#training")
    await devTools.fill("playwright")

    await page.waitForTimeout(3000)

})*/ 


// ////////////////////////////////////////////////////iFrame in shadow DOM////////////////////////////////////////////////////////////

test("iframe in shadow DOM", async ({page})=>{
    await page.goto("https://selectorshub.com/iframe-in-shadow-dom/")
// shadow1 consist of userName to concept test
    const shadow1 = await page.locator("#userName") 
    const username = await shadow1.getByTitle("user name field")
    await username.fill("shyam")

    const currentCrush = await shadow1.frameLocator("iframe[src='https://selectorshub.com/input-box/']")
    await currentCrush.locator("#jex").fill("sssssssssss")

    // destiny is another iframe inside currentCrush
    const destiny = await currentCrush.frameLocator("iframe[src='https://selectorshub.com/input-box-copy/']")
    await destiny.locator("#glaf").fill("amravati")

    const password = await page.locator("#userPass")
    const passwordFill = await password.locator("#pwd")
    await passwordFill.fill("password")                    // cant fill shadow root is closed
    await page.waitForTimeout(3000)

})