import {expect, test} from '@playwright/test'

test("keyboard event", async ({page})=>{

    await page.goto("https://gotranscript.com/text-compare")
    await page.waitForTimeout(5000)
    const textInput = page.locator("textarea[name='text1']")
    //await expect(textInput).toBeVisible
    await textInput.focus()         
    await page.keyboard.insertText('shyam powalekar')
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(3000)





})