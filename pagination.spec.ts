import {test,expect} from '@playwright/test'

// test("pagination", async ({page})=>{

//     //1. validate title
//     await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')
//     const logo = await page.getByRole('link',{name:'DataTables logo'})
//     await expect(logo).toBeVisible()

//     const tableRowsLocator = await page.locator('#example tbody tr')
//     const nextButtonLocator = await page.locator('.next')
//     const searchBar = await page.locator('#dt-search-0')
//     await expect(nextButtonLocator).toBeVisible()

//     while(true){
//         await tableRowsLocator.first().waitFor({state:'visible'})
//           const allRows = await tableRowsLocator.all()
//         for(const r of allRows){
//             const cells = await r.locator('td').allInnerTexts()
//             //console.log(cells)
//         }
//         if(await nextButtonLocator.isVisible() && await nextButtonLocator.isEnabled()){
//             await nextButtonLocator.click()
//             await page.waitForTimeout(3000)
//         }
//         else{
//             break
//         }
//     }

//     //2. search name and should be visible
//     await searchBar.fill("bradley")
//     const searchedName = await page.locator('.sorting_1')
//     expect(searchedName).toHaveText('Bradley Greer')
//     await page.waitForTimeout(3000)

// })


/*test("search name validation", async ({page})=>{

    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')
    const searchBar = await page.locator('#dt-search-0')
    const nextButtonLocator = await page.locator('.next')
    //const tableRowsLocator = await page.locator('#example tbody tr').all()

    
    await searchBar.fill("london")
    const tableRowsLocator = await page.locator('#example tbody tr').all()
    console.log(tableRowsLocator)
    for(let r of tableRowsLocator){
        if((await r.innerText()).includes("London")){
            console.log(await r.locator('td').allInnerTexts())
            await nextButtonLocator.click()
            console.log(await r.locator('td').allInnerTexts())

        }
    

    }
})*/



test("validate entries per page", async ({page})=>{

    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')

    const dropdown = await page.locator('#dt-length-0').selectOption('25')
    const rows = await page.locator('#example tbody tr').count()
    console.log(rows)
    await page.waitForTimeout(3000)
    expect(rows).toBeLessThanOrEqual(25)
    




})