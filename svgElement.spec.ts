import {test,expect} from'@playwright/test'

test("SVG elements", async ({page})=>{
    //upper svg (basic shapes)
    await page.goto("https://sdetqa.vercel.app/autoplay")

    // const basicShapes = await page.locator(".svg-section").first()
    // const circle = await page.locator("svg circle")
    // await expect(circle).toBeVisible()

    // bar chart
    const barChart = await page.locator(".svg-section").nth(1)
    const bars = await barChart.locator('rect')
    for(let i=0;i<await bars.count();i++){
        const height = await bars.nth(i).getAttribute('height')
        
        if(height < 60){
            console.log('less than 60 heights are' + height)
        }
        
        //console.log(height)
    }
    
    
})

