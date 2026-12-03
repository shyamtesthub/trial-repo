// this file contains toggle btn, right click btn, hoover, double click, drag btn.
import {test,expect} from '@playwright/test'


/*test("toggle button", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const togglebutton = page.locator("#toggleBtn")
    const originalTogglebuttonText =await togglebutton.innerText()
    console.log(originalTogglebuttonText)

    await togglebutton.click()
    await page.waitForTimeout(3000)
    await togglebutton.click()
    await page.waitForTimeout(3000)

    const afterToggledButtonText = await togglebutton.textContent()
    console.log(afterToggledButtonText)

    expect(originalTogglebuttonText).not.toBe(afterToggledButtonText)

})*/


/*test("right click btn", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const rightClickBtn = await page.locator("#rightClickBtn")
    await rightClickBtn.click({button:'right'})
    await page.waitForTimeout(3000)

    const options = await page.locator("#customContextMenu button").allInnerTexts()
    console.log(options)

    const optionSlect = await page.getByRole('button',{name : 'Copy', exact:true})   // we are selecting copy option
    page.on('dialog',async (dialog)=>{
        expect(dialog.message()).toContain('Copy')
        await page.waitForTimeout(3000)
        dialog.accept()
    })
    await optionSlect.click()

})*/

/*test("hoover button", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const hooverBtn = await page.locator('span',{hasText:'Hover me'})
    await expect(hooverBtn).toBeVisible()
    await hooverBtn.hover()
    await page.waitForTimeout(3000)

    const hooverText = await hooverBtn.getAttribute('title')
    await expect(hooverText).toBe('This is a tooltip')
    await page.waitForTimeout(3000)

})*/

/*test("double click", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const doubleClickBtn = await page.getByRole('button',{name:'Double click',exact:true})

    page.on('dialog', async (dialog)=>{
        expect(dialog.message()).toContain('Double clicked!')
        await page.waitForTimeout(3000)
        await dialog.accept()
    })
    await doubleClickBtn.dblclick()

})*/


/*test("drag btn", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const source = await page.getByText('Drag me',{exact:true})
    const desination = await page.getByText('Drop zone',{exact:true})

    page.on('dialog', async (dialog)=>{
        await expect(dialog.message()).toContain('Dropped!')
        await page.waitForTimeout(3000)
        await dialog.accept()
    })

    await source.dragTo(desination)

})*/

/*test("range slider",async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")

    const slider = await page.locator("#priceSlider")
    await slider.focus()
    await page.keyboard.press('Home')
    await page.waitForTimeout(5000)

    for(let i=0;i<10;i++){
        await page.keyboard.press('ArrowRight') 
    }
    await page.waitForTimeout(5000)

})*/ 





test("slider price range", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const slider = await page.locator("#slider-range").first()
    await expect(slider).toBeVisible()

    const stockAmount = await page.locator("#amount").first().allInnerTexts()
    console.log(stockAmount)
    //await expect(stockAmount).toContainText('$75 - $300')

    const leftSlider = await page.locator(".ui-slider-handle").nth(0)
    const rightSlider = await page.locator(".ui-slider-handle").nth(1)
    expect(leftSlider && rightSlider).toBeVisible()

    await slider.focus()
    await leftSlider.press('Home')

    for(let i=0;i<70;i++){
        await leftSlider.press('ArrowRight')
        
    }
await page.waitForTimeout(3000)
    for(let j=0;j<100;j++){
        if(j<300){
            await rightSlider.press('ArrowDown')
        }
        else{
            await rightSlider.press('ArrowRight')

        }
        
    }
    
await page.waitForTimeout(5000)
})



