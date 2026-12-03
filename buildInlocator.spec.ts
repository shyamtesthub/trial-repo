
import {test,expect} from "@playwright/test"

/*test("verify locators page",async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title : string = await page.title()
    console.log(title)
    expect(title).toEqual("Playwright Locators Demo") // title= name in the tab of chrome
    await page.waitForTimeout(5000)
    await page.close()
})*/


/*test ("verify getByRole page", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    await page.title()
    const locator = page.getByRole("heading", { name: "Playwright Locators" })// getbyrole to get heading
    await expect(locator).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close()
})*/


/*test ("verify getByRole page", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    await page.title()
    const locator = page.getByRole("heading", {name: "playwright locators"})              // getbyrole to get heading
    await expect(locator).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close()
})*/


/*test("verify getByText", async ({page})=>{

    page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    const locator1 = page.getByText("This paragraph contains some important text that you might want to locate.")
    await expect(locator1).toBeVisible()
    await expect(locator1).toContainText("some important text")
    await expect(locator1).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close()

})*/



// 2. getByRole--

/*test("verify playwright locator page", async ({page})=>{
     await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title :string = await page.title()
    await expect(title).toEqual("Playwright Locators Demo")
    const playwrightHeading = await page.getByRole('heading',{name:'Playwright Locators'})
    await expect(playwrightHeading).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close

})*/

// primary action button
/*test("verify playwright locator page", async ({page})=>{
     await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title :string = await page.title()
    await expect(title).toEqual("Playwright Locators Demo")
    const playwrightHeading = await page.getByRole('heading',{name:'Playwright Locators'})
    await expect(playwrightHeading).toBeVisible()
    const primaryActionButton = await page.getByRole('button',{name:'Primary Action'})
    await expect(primaryActionButton).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close

})*/



/*test("working of home u/a navigation", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")

    const listItem = page.getByRole('listitem')
    const homeButton = listItem.getByRole('link',{name:'Home'}).nth(1)
    await expect(homeButton).toBeVisible()

    const usernameTextBox = page.getByRole('textbox',{name:'Username'})
    await usernameTextBox.fill("shyam123")

    const checkBox = page.getByRole('checkbox')
    await checkBox.click
    await page.waitForTimeout(5000)
    await page.close()
})  */

//3. getByLabel()--

/*test ("getBylabel working", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    const emailAddress = await page.getByLabel('Email Address:')
    await emailAddress.fill('shyam@123')
    const standardLabel = await page.getByLabel('Standard')
    standardLabel.click()
    await page.waitForTimeout(5000)
    await page.close()

})*/


//4. getByPlaceholder()--

/*test("check get by placeholder", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title:string = await page.title()
    expect(title).toEqual('Playwright Locators Demo')
    const placeholder = await page.getByPlaceholder('Enter your full name')
    placeholder.fill('shyam_powalekar')
    await expect(placeholder).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close()
})
*/

//5. getAltText()-- check the logo,images

/*test("check get by placeholder", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title:string = await page.title()
    expect(title).toEqual('Playwright Locators Demo')
    const logo = page.getByAltText('logo image')
    await expect(logo).toBeVisible()
    await page.waitForTimeout(5000)
    await page.close()
})*/


//6.getByTitle()--

/*test("check get by placeholder", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title:string = await page.title()
    expect(title).toEqual('Playwright Locators Demo')
    const htmlLink = page.getByTitle('Home page link')
    expect(htmlLink).toBeVisible()
    await htmlLink.click()
    await page.waitForTimeout(5000)
    await page.close()
})*/


//7.getByTestId()--

test("check get by placeholder", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app")
    let title:string = await page.title()
    expect(title).toEqual('Playwright Locators Demo')
    const emailtextId = await page.getByTestId('profile-email') //got from inspect
    expect(emailtextId).toContainText('john.doe')
    await page.waitForTimeout(5000)
    await page.close()
})



