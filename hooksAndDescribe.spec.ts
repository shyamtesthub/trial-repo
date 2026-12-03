import {test,expect, chromium} from "@playwright/test";


/*test.describe("saucedemo",async()=>{
    const url = "https://www.saucedemo.com";

    test.beforeAll("Open the webpag",async({})=>{
        console.log("BeforeAll Only One Time");
    })

    test.beforeEach("Verify Login",async({page})=>{
        await page.goto(url);
        const userName=page.locator("#user-name");
        await userName.fill("standard_user");
        const password=page.locator("#password");
        await password.fill("secret_sauce");
        const loginButton = page.locator("#login-button");
        await loginButton.click();
        await page.waitForTimeout(3000);
    })
    
    //TestCase1
    test("Verify Product Label",async({page})=>{
        const productLabel = page.locator(".title");
        await expect(productLabel).toBeVisible()
    })

    //Test Case2
    test("Verify Product Inventory",async({page})=>{
        const items = page.locator(".inventory_item_name");
        await expect(items).toHaveCount(6);
    })

    //Test Case3
    test("Verify Kart Icon",async({page})=>{
        const shoppingCart = page.locator(".shopping_cart_link");
        await expect(shoppingCart).toBeVisible();
    })

    test.afterEach("Verify Logout",async({page})=>{
        const burgerMenu = page.locator("#react-burger-menu-btn");
        await burgerMenu.click();

        const logOut = page.locator("#logout_sidebar_link");
        await logOut.click();
        page.close();
    })

    test.afterAll("Close the page",async({})=>{
        console.log("AfterAll Only One Time");
    })

})*/


import fs from 'fs'

test.describe.serial("swag labs", async ()=>{

    test.beforeAll("open URL", async ({})=>{
        // const browser = await chromium.launch()
        // const context = await browser.newContext()
        // const page = await context.newPage()
        // await page.goto("https://www.saucedemo.com/")
    })

    test.beforeEach("login", async ({page})=>{
        await page.goto("https://www.saucedemo.com/")
        const username = await page.locator("#user-name").fill("standard_user")
        const password = await page.locator("#password").fill("secret_sauce")
        const loginBtn = await page.locator("#login-button").click()
    })

    //test 1
    test("verify title", async ({page})=>{
        const title = await page.getByText("Swag Labs")
        await expect(title).toBeVisible()
    })

    //test 2
    test("verify number of products on dashboard", async ({page})=>{
        const Inventory = page.locator(".inventory_item_name ")
        //console.log(await Inventory.count())
        await expect(Inventory).toHaveCount(6)

        // const items = page.locator(".inventory_item_name")
        // console.log(await items.count())
        // await expect(items).toHaveCount(6);
    })

    //test 3 
    test("verify cart button", async ({page})=>{
        const cart = await page.locator("#shopping_cart_container")
        await expect(cart).toBeVisible()
    })
    
    //test 4
    test("product buy Out", async ({page})=>{
        const bagPack = await page.getByAltText("Sauce Labs Backpack").click()
        await page.locator("#add-to-cart").click()
        await page.locator(".shopping_cart_badge").click()
        await page.locator("#checkout").click()
        const firstName = await page.getByPlaceholder("First Name").fill("shyam")
        const lastName = await page.getByPlaceholder("Last Name").fill("powalekar")
        const postalCode = await page.getByPlaceholder("Zip/Postal Code").fill("444606")

        await page.locator("//input[@name='continue']").click()
        await page.getByRole('button',{name:'Finish'}).click()

        await expect(await page.getByText("Thank you for your order!")).toBeVisible()

        const[download]= await Promise.all([
            page.waitForEvent('download'),
            page.locator("#generate-pdf-order").click()
        ])

        const downloadLocation = "C:\\Users\\USER\\Downloads\\swag-labs-order-2026-10-29_06-34-30.pdf"

        if(fs.existsSync(downloadLocation)){
            console.log("file exists")
            await fs.unlinkSync(downloadLocation)
        }

        await download.saveAs(downloadLocation)
        await page.waitForTimeout(3000)
    })

    test.afterEach("logout", async ({page})=>{
        const menu = await page.locator("#react-burger-menu-btn").click()
        const logoutBtn = await page.locator("#logout_sidebar_link").click()
    })



    test.afterAll("close the web page", async ({})=>{
        console.log("after all works only once")
        
    })



})
