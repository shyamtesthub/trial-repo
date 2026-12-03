import {expect,test} from "@playwright/test"
// in this we are going to see advance level locator with combinations of {{   class, attributes and id    }}

test.beforeEach(async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com")
    const logo = page.locator("[alt='Tricentis Demo Web Shop']")
    await expect(logo).toBeVisible()
})

test.afterEach(async ({page})=>{
    await page.waitForTimeout(5000)
    page.close()
})

/*test(" checking search box working", async ({page})=>{

    const searchBox = await page.locator("#small-searchterms")
    await searchBox.fill('14.1-inch Laptop')
    await page.locator('[value="Search"]').click()
    await expect(page.locator('.product-title')).toHaveText("14.1-inch Laptop")

})*/

//div.information li

/*test("verify about us is working ", async ({page})=>{

    const clickAboutUs = await page.locator('[href*="/about-us"]').click()
    await expect(page.locator('.page-title h1')).toHaveText('            About Us')
   

})*/

/*test("verify about us is working with loop", async ({page})=>{

    const clickAboutUs = await page.locator('div.information li a ') // listitem chay andar 'a' ayhe
    for(let i=0;i<await clickAboutUs.count();i++){
        if(await clickAboutUs.nth(i).innerText()=='About us')
        {
            await clickAboutUs.nth(i).click()

            await page.waitForTimeout(5000)
            await expect(page.locator('.page-title h1')).toHaveText('            About Us')
            break
        }
    }
})*/

/*test ("community poll working", async({page})=>{

    const communityPoll = await page.locator('[for="pollanswers-1"]')
    for(let i=0;i<await communityPoll.count();i++){
        if(await communityPoll.nth(i).innerText()=='Excellent'){

            await communityPoll.nth(i).click()

            await page.waitForTimeout(5000)
            const sunmitButton = await page.locator('[class*=vote-poll]').click()

        }
    }
})*/



test ("add to cart process", async({page})=>{

    const clickAddToCart = await page.locator("//img[@src='https://demowebshop.tricentis.com/content/images/thumbs/0000224_141-inch-laptop_125.png']")
    await clickAddToCart.click()
    //await page.waitForTimeout(5000)
    
    const addToCartButton = await page.locator("//input[@value='Add to cart'][@id='add-to-cart-button-31']")
    await addToCartButton.click()
    await page.waitForTimeout(5000)

    const goToShoppingCart = await page.locator("//li[@id='topcartlink']")
    await goToShoppingCart.click()
    //await page.waitForTimeout(5000)

    const selectCheckOutItem = await page.locator("//input[@name='removefromcart']")
    await selectCheckOutItem.click()
    await page.waitForTimeout(2000)

    const selectCountry = await page.locator("//select[@id='CountryId']")
    await selectCountry.selectOption('41')

    await page.locator("//input[@id='termsofservice']").click()  // terms and conditions check

    await page.locator("//button[@value='checkout']").click() // checkout button

    


    

})


