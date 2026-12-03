import {test,expect} from '@playwright/test'

const pageURL = "https://sdetqa.vercel.app/autoplay"


test.describe("data entry form",()=>{

    test.beforeEach(async({page})=>{
        await page.goto(pageURL)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test.afterEach(async({page})=>{
        await page.close()
    })

    // test("1. validating the link", async ({page})=>{
    //     await expect(page.url()).toContain("autoplay")
    // })

    // test("2. full name validation",async ({page})=>{
    //     const fullName = await page.getByLabel('Full name')
    //     await expect(fullName).toBeVisible()
    //     await expect(fullName).toBeEnabled()
    //     await expect(fullName).toHaveAttribute('maxlength','15')
    //     await fullName.fill("shyam powalekar")
    //     await page.waitForTimeout(5000)
    // })

    // test("3. phone validation",async ({page})=>{
    //     const phNo = await page.getByLabel('Phone')
    //     await expect(phNo).toBeVisible()
    //     await expect(phNo).toBeEnabled()
    //     await phNo.fill("7057684475")
    //     await page.waitForTimeout(5000)
    // })    

    // test("4. validate address", async({page})=>{
    //     const address = await page.getByLabel('Address')
    //     await expect(address).toBeVisible()
    //     await expect(address).toBeEnabled()
    //     await address.fill("dastur\nnagar")
    //     await page.waitForTimeout(2000)
    // })

    // test("5. radio buttons of male and female", async ({page})=>{
    //     const maleradio = await page.locator("//input[@id='male']")
    //     const femaleradio = page.locator("//input[@id='female']")
    //     await expect(maleradio).toBeVisible()
    //     await expect(maleradio).toBeEnabled()
    //     await expect(femaleradio).toBeVisible()
    //     await expect(femaleradio).toBeEnabled()
    //     await maleradio.check()
    //     await expect(maleradio).toBeChecked()
    //     await expect(femaleradio).not.toBeChecked()
    // })

    // test("6. days checkboxes", async ({page})=>{
    //     const alldays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

    //     for (const day of alldays){
    //         await page.getByLabel(day).check()
    //         await page.waitForTimeout(2000)  
    //     }
    // })


    // test("6. days checkboxes", async ({page})=>{
    //     const alldays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
    //     const index = [1,3,5]
    //     for (const i of index){
    //         await page.getByLabel(alldays[i]).check()
    //         await page.waitForTimeout(2000)  
    //     }

    //     for (const day of alldays){
    //     await page.getByLabel(day).click();
    //     await page.waitForTimeout(500);
    //     }
    // })


    // test("single dropdown selection of country", async ({page})=>{

    //     const dropDown = await page.locator("#country")
    //     await expect(dropDown).toBeVisible()
        
    //     await expect(dropDown).toHaveValue("india")  // verify default selection
       
    //     await dropDown.selectOption({label : 'USA'})  // select what u want with {lable selector}
    //     //await page.waitForTimeout(3000)
        
    //     await dropDown.selectOption({value : 'uk'})  // select what u want with {value selector}
    //     await expect(dropDown).toHaveValue("uk")
    //     //await page.waitForTimeout(3000)
        
    //     await dropDown.selectOption({index : 4})  // select what u want with {index selector}
    //     await expect(dropDown).toHaveValue("france")
    //     //await page.waitForTimeout(3000)

    //     await dropDown.selectOption({index:3,label:'Germany'})  // select what u want with {index + lable selector}
    //     await expect(dropDown).toHaveValue("germany")
    //     //await page.waitForTimeout(3000)

    //     const countryCount = dropDown.locator("option")       //extended the dropdown locator to options of country
    //     console.log(await countryCount.count())     
    //     console.log(await countryCount.allTextContents())    // to get all the inner text

    //     const allCountryWithLoop = await countryCount.allTextContents()  // to get all countries with loop
    //     for(let ele of allCountryWithLoop){
    //         console.log(ele)
    //     }
    // })


    // test("multi select dropdown colors", async({page})=>{
    //     const colors = await page.locator('#colors')
    //     await expect(colors).toBeVisible()
    //     await colors.selectOption([{index:0},{index:1}])            //in [] bracket bcoz we are selecting with two indexes instead of (one index / one index one lable)
    //     await page.waitForTimeout(5000)

    //     await colors.selectOption([{value:'green'},{value:'yellow'}])            //in [] bracket bcoz we are selecting with two values instead of (one value / one index one value)
    //     await page.waitForTimeout(5000)

    //     // you can also select with label in place of value

    //     await expect(colors).toHaveValues(['green','yellow'])   // expect only two colours bcoz in previous line latest color which was selected is green and yellow only
    // })


    // test("dropdown colors sort in same array", async({page})=>{

    //     const allColors = await page.locator('#colors option')
    //     const colorValues = await allColors.allTextContents()
    //     console.log(colorValues)
    //     await colorValues.sort()           // this type of sort save the values in same array
    //     console.log(colorValues)
        
    // })

    // test("dropdown colors sort in diff array", async({page})=>{

    //     const allColors = await page.locator('#colors option')
    //     const colorValues = await allColors.allTextContents()
    //     console.log(colorValues)
    //     const sortedArray = colorValues.sort()
    //     console.log(colorValues)

    //     const sortedArray2 = [...colorValues].sort()
    //     console.log(colorValues)
    // })



    test("date picker", async ({page})=>{

        const date = await page.getByText('Date Picker (with navigation)      ')
        await expect(date).toBeVisible()
        const dateInsert = page.locator("//input[@class='hasDatepicker']").nth(0)
        await dateInsert.fill('01/12/2026')
        await page.waitForTimeout(5000)
    })































})



