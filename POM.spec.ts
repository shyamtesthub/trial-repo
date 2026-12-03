import {test,expect} from '@playwright/test'
import {signUpPage} from './pages/signup'
import { homePage } from './pages/homePage'
import { loginPage } from './pages/login'
import { cartPage } from './pages/cart'
import { placeOrder } from './pages/placeOrder'


test.describe.serial("Demo Blaze testing", ()=>{
    test.beforeEach(async ({page})=>{
        await page.goto("https://www.demoblaze.com/")
    })
    test.afterEach(async ({page})=>{
        await page.close()
    })

    test("for signUp testing", async({page})=>{
        await page.goto("https://www.demoblaze.com/")
        const signUpPg = new signUpPage(page)
        //const alertMessage = signUpPg.wholeSignUp("shyam@123","shyam@123")
        await signUpPg.wholeSignUp("shyam@6","shyam@6")
        await page.waitForTimeout(5000)
        
    })

    test("for login testing", async ({page})=>{
        const loginP = new loginPage(page)
        await loginP.wholeLogin("shyam@6","shyam@6")
        await page.waitForTimeout(5000)
    })

    test("for homePage testing", async({page})=>{
        const lp = new loginPage(page)
        await lp.wholeLogin("shyam@8","shyam@8")
        const hPage = new homePage(page)
        const alertMsg = await hPage.addProductToCart("Sony xperia z5")     // took alertMsg bcoz the popup is insite addProducttocart function 
        //await expect(alertMsg).toContain("Product added.")
        await hPage.navigateToCartLink()
        const cartwait = new cartPage(page)
        await cartwait.waitforcartToLoad()
        await cartwait.isProductInCart("Sony xperia z5")
        if(await cartwait.isProductInCart("Sony xperia z5")){
            console.log("product in cart")
        }
        else{
            console.log("product is not in cart")
        }
        await page.waitForTimeout(5000)
    })

    test("cart page", async({page})=>{
        const lp = new loginPage(page)
        await lp.wholeLogin("shyam@8","shyam@8")
        const hPage = new homePage(page)
        const alertMsg = await hPage.addProductToCart("Sony xperia z5")     // took alertMsg bcoz the popup is insite addProducttocart function 
        //await expect(alertMsg).toContain("Product added.")
        await hPage.navigateToCartLink()
        const cartwait = new cartPage(page)
        await cartwait.waitforcartToLoad()

        if(await cartwait.isProductInCart("Sony xperia z5")){
            console.log("product in cart")
        }
        else{
            console.log("product is not in cart")
        }

        await cartwait.deleteCartItem("Sony xperia z5")

        if(await cartwait.isProductInCart("Sony xperia z5")){
            console.log("product in cart")
        }
        else{
            console.log("product is not in cart")
        }
        await cartwait.waitforcartToLoad()

    })

    test("for executing full purchase", async ({page})=>{
        const ll = new loginPage(page)
        await ll.wholeLogin("shyam@9","shyam@9")

        const hh = new homePage(page)
        await hh.addProductToCart("Sony xperia z5")

        await hh.navigateToCartLink()

        const cc = new cartPage(page)
        await cc.waitforcartToLoad()

        if(await cc.isProductInCart("Sony xperia z5")){
            console.log("product in cart")
        }
        else{
            console.log("product is not in cart")
        }

        const po = new placeOrder(page)
        await po.wholePurchase("shyam","india","amravati","1234567890","nov","2026")
        
        await expect(page.locator("div.sweet-alert h2")).toBeVisible()

        await page.waitForTimeout(5000)
    })
})