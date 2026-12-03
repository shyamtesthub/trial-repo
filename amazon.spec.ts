import {test,expect} from '@playwright/test'

test("amazon title check", async ({page})=>{

    await page.goto("https://www.amazon.in/")
    /*let title : string=await  page.title()
    expect(title).toEqual('')
    console.log(title)*/

    const searchBox = await page.getByPlaceholder('search Amazon.in')
    await searchBox.fill('laptop')

    const searchMaghifier = await page.getByRole('button', {name:'Go'}) 
    
})