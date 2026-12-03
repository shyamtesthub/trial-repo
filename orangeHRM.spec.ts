import {test,expect} from '@playwright/test'


test ("OrangeHRM", async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const pageTitle = await page.title()   // title check
    expect(pageTitle).toEqual('OrangeHRM')

    const logo = await page.getByAltText('company-branding') // logo check
    expect(logo).toBeVisible()

    const loginHeading = await page.getByRole("heading", {name:'Login'})
    expect(loginHeading).toBeVisible()

    const usernameGetByLabel = await page.getByLabel('Username')
    

    const insideUsername = await page.getByPlaceholder('Username')
    await insideUsername.fill('shyam_powalekar')

    const loginButtonGetByRole = page.getByRole('button', {name:' Login '})
    //expect(loginButtonGetByRole).toBeVisible()
    await loginButtonGetByRole.click()

    const forgotPw = page.getByText('Forgot your password? ')
    await expect(forgotPw).toBeVisible()


    await page.waitForTimeout(4000) 
    await page.close()

    


})
