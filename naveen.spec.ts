import {test,expect} from '@playwright/test'
import { fixtures } from './Naveen_Pages/fixtures'
import { Home } from './Naveen_Pages/homePage'


test.describe.serial("naveen automation", ()=>{
    
    test.beforeEach(async ({page})=>{
        await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=common/home")
    })

    test("@1 login functionality", async ({page})=>{
        //await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=common/home")
        const account = new fixtures(page)
        await account.account1()
        await page.waitForTimeout(3000)
        await account.inputData("adminuser@gmail.com","Admin@123")
        await page.waitForTimeout(3000)
        //
        const home1 = new Home(page)
        await home1.homeBtn()
        await page.waitForTimeout(3000)
    })


    test("@2 home page", async ({page})=>{
        const account = new fixtures(page)
        await account.account1()
        await page.waitForTimeout(3000)
        await account.inputData("adminuser@gmail.com","Admin@123")
        await page.waitForTimeout(3000)
        //
        const home1 = new Home(page)
        await home1.homeBtn()
        
    
        const desk = await home1.desktopDD.click()
        await home1.desktopListDD("Mac")
        await page.waitForTimeout(3000)
        
    })
})