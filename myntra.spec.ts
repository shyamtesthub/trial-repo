import {test,expect} from '@playwright/test'


test("trial of myntra", async ({page})=>{

    await page.goto("https://www.amazon.in/")
    const searchBox = page.locator("#twotabsearchtextbox").first()
    await expect(searchBox).toBeVisible()
    await page.waitForTimeout(3000)

    await searchBox.fill("iphone")
    await page.waitForTimeout(3000)

    // const searchedOpts = await page.locator(".s-suggestion-container")
    // console.log(await searchedOpts.allInnerTexts())
    //  for(let i=0;i<await searchedOpts.count();i++){
    //     const text = searchedOpts.nth(i)
    //     if((await (await text.innerText()).includes("iphone 18"))){
    //         await searchedOpts.nth(i).click()
    //         await page.waitForTimeout(3000)

    const searchedOpts = await page.locator(".s-suggestion-container")      //exact match code
    console.log(await searchedOpts.allInnerTexts())
     for(let i=0;i<await searchedOpts.count();i++){
        const text = searchedOpts.nth(i)
        if(await text.getByText("iphone 18",{exact:true}).isVisible()){
            await searchedOpts.nth(i).click()
            await page.waitForTimeout(3000)
        }
     }
    
})

