import {test,expect} from '@playwright/test'

test.describe("web table with CRUD operations",()=>{
    
    test("actual test starts", async({page})=>{

        //1. validate the title of the table
        await page.goto("https://sdetqa.vercel.app/autoplay")
        const title= await page.locator('h3',{hasText:'Web Table with CRUD'})
        await expect(title).toBeVisible()

        //2. validate alice and bob in the table

        const aliceRecord = await page.locator('tbody tr td',{hasText:'Alice'})
        const bobRecord = await page.locator('tbody tr td',{hasText:'Bob'})
        await expect(aliceRecord && bobRecord).toBeVisible()

        //3. validate add new name and role
        const namebox = await page.locator('#newName')
        const roleBox = await page.locator('#newRole')
        const addButton = await page.locator('button', {hasText:'Add'})
        expect(namebox).toBeEnabled()
        expect(namebox).toBeVisible()
        expect(roleBox).toBeEnabled()
        expect(roleBox).toBeVisible()
        expect(addButton).toBeEnabled()
        expect(addButton).toBeVisible()
        await namebox.fill("shyam")
        await roleBox.fill("testing")
        await addButton.click()
        await page.waitForTimeout(5000)

        // //4. delete the name

        // const addedName = await page.locator('#newName',{hasText:'shyam'})
        // const addedRole = await page.locator('#newRole',{hasText:'testing'})
        // const deleteButton = await page.locator('deleterow(this)').nth(3)

        // await deleteButton.click()
        // await page.waitForTimeout(3000)


        //5. search name

        const searchedNameBox = await page.getByPlaceholder('Search table...')
        await expect(searchedNameBox).toBeVisible()
        await searchedNameBox.fill("shyam")
        const searchedResult = await page.locator('tr td',{hasText:'shyam'})
        expect(searchedResult).toBeVisible()
        await page.waitForTimeout(3000)


    })

})


