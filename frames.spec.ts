import {test, expect} from'@playwright/test'

/*test("frames", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    const YellowFrame = page.frameLocator("frame[src='frame_1.html']")
    await page.waitForTimeout(3000)

    const textBox = YellowFrame.locator("input[name='mytext1']")
    await textBox.fill("shyam")
    await page.waitForTimeout(3000)

})*/ 

/*test("cian frame", async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")
    await page.waitForTimeout(3000)
    const cianFramne = page.frameLocator("frame[src='frame_3.html']")
    const frame3 = await cianFramne.locator("input[name='mytext3']")
    await frame3.fill("shyam")

    // iframe is another frame inside FRAME which we have to access first in order to accesss the checkboxes
    const iframe = cianFramne.frameLocator('iframe[src="https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true"]')
    const checkbox1 = iframe.locator("div[class='AB7Lab Id5V1']").first()
    await checkbox1.click()
    await page.waitForTimeout(2000)
    
})*/ 

// **********************************************Web Automation Playground Sound****************************************************

test("frame", async ({page})=>{

    await page.goto("https://playwright-playground.com/frames/nested")
    await page.waitForTimeout(3000)

    const outerframe = page.frameLocator("iframe[src='/embeds/store/']")
    const innerFrame = outerframe.locator("iframe[src='/embeds/reviews/']")

    const text = innerFrame.getByText("Great grip, long battery life.")
    await expect(text).toBeVisible()
    // const textbox = innerFrame.locator("textarea[id='review']")
    // await expect(textbox).toBeVisible()
    // await textbox.fill("shyam")
    await page.waitForTimeout(3000)

    
    
    


})