import {test,expect} from'@playwright/test'


test('popup for playground website', async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")

    const popupButton =  await page.getByRole('button',{name:'        Popup      '})
    await popupButton.click()
    await expect(page.getByRole('heading',{name:'Be always in touch'})).toBeVisible()
    await page.waitForTimeout(3000)
    const yesButton = await page.getByRole('button',{name:'Yes'})
    await yesButton.click()

})