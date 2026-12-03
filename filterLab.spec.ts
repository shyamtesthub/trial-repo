import {test, expect} from "@playwright/test"


/*test ("Verify Add to cart for Product 2", async ({page})=>{
   
    await page.goto("https://sdetqa.vercel.app/filters_practice")
    const heading = page.getByRole('heading',{name: '🧪 Playwright · filter lab'})
    await expect(heading).toBeVisible()

    const liProduct2 = page.getByRole("listitem").filter({hasText:'Product 2'})

    const addToCartProduct2 = liProduct2.getByRole('button',{name:'Add to cart'})
    await expect(addToCartProduct2).toBeVisible()

})
*/


/*test ("Count items not having Out of stock", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const instock = page.locator(".card").nth(1).getByRole("listitem").filter({hasNotText: 'Out of stock'})

    await expect(instock).toHaveCount(3)

})*/



/*test ("Find items with Out of stock", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const instock = page.locator(".card").nth(1).getByRole("listitem").filter({hasText: 'Out of stock'})
    await console.log(instock.count())
    await expect(instock).toHaveCount(2)

})
*/


/*test ("verify element using data testid", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const appletext = await page.getByTestId("apple")
    await expect(appletext).toBeVisible()
})*/

/*test ("Count all elements with test ids", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const countElements = await page.locator('[data-testid]')
    
})*/


/*test ("Count all elements with test ids", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const countElements = await page.locator('[data-testid]')
    console.log(await countElements.count())  
    console.log(await countElements.nth(3).innerText()) // gives specific items when we declare the index with innertext command
    
    for(let i=0;i<await countElements.count();i++){
        console.log(await countElements.nth(i).innerText())
    }
})*/


/*test ("find Say goodbye button for John", async({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const findJohn = await page.locator(".card").nth(3).getByRole('listitem').filter({hasText : '👤 John Say goodbye'}).getByRole('button')
  
})*/

/*test ("Count Say hello buttons for John", async({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const findJohn = await page.locator(".card").nth(3).getByRole('listitem').filter({hasText : '👤 John Say goodbye'}).getByRole('button').count()
    console.log(await findJohn)
  
})*/




/*test ("find Say hello button for mery", async({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const findJohn = await page.locator(".card").nth(3).getByRole('listitem').filter({hasText : '👤 Mary Say hello'}).getByRole('button')
  
})*/

/*test ("find unscbscrie button", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    await page.getByRole('button').getByTitle('Unsubscribe')

})*/

/*test ("find details button for done tast", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const detailsButton = await page.locator('.card').nth(5).getByRole('listitem').filter({hasText:'done'}).getByRole('button',{name:'details'}).count()
    console.log(detailsButton)
})
*/

/*test ("find details button for pending tast", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const detailsButton = await page.locator('.card').nth(5).getByRole('listitem').filter({hasText:'pending'}).getByRole('button',{name:'details'}).count()
    console.log(detailsButton)
})*/


/*test ('find task not marked done', async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/filters_practice")

    const notMarked = await page.locator('.card').nth(5).getByRole('listitem').filter({hasNotText: 'done'}).count()
    console.log(notMarked)
})*/


/*test("stock check", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/filters_practice")
    const inStock = await page.locator('.card').nth(1).getByRole('listitem').filter({hasText : 'In stock'}).count()
    console.log(inStock)
    const outOfStock = await page.locator('.card').nth(1).getByRole('listitem').filter({hasText : 'Out of stock'}).count()
    console.log(outOfStock)
})*/




