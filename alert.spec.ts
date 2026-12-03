import {test,expect} from '@playwright/test'


//1 simple alert

/*test("simple alert", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    
    page.on("dialog", async(dialog)=>{              // this whole {bracket is for alert dialoge box}
        console.log(dialog.type())
        console.log(dialog.message())
        await expect(dialog.type()).toBe('alert')
        await expect(dialog.message()).toContain('Simple alert!')
    await page.waitForTimeout(3000)

        dialog.accept()
    })


    await page.getByRole('button',{name:'            Simple      '}).click()
    await page.waitForTimeout(5000)

})*/


/*test('conform alert', async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")

    page.on('dialog', async(dialog)=>{
        if(dialog.type()==='confirm'){
            expect(dialog.type()).toBe('confirm')
            expect(dialog.message()).toContain('Confirm?')
            await page.waitForTimeout(3000)
            dialog.accept()
        }
        else{
            expect(dialog.type()).toBe('alert')
            expect(dialog.message()).toContain('Confirmed')
            await page.waitForTimeout(3000)
            dialog.accept()
        }
    })
    await page.getByRole('button',{name:'            Confirm          '}).click()
    await page.waitForTimeout(5000)
})*/

/*test("prompt alert", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
        page.on("dialog", async(dialog)=>{
            console.log(dialog.type())
            console.log(dialog.message())
            await page.waitForTimeout(3000)

            let text = "shyam"
            if(dialog.type()==='prompt'){
                expect(dialog.type()).toBe("prompt")
                expect(dialog.message()).toContain('Enter name:')
                await page.waitForTimeout(3000)
                dialog.accept(text)
            }
            else{
                expect(dialog.type()).toBe('alert')
                dialog.accept()
            }



        })

    await page.getByRole('button',{name:'Prompt'}).click()
    await page.waitForTimeout(5000)
})*/


/*test("alert practise", async ({page})=>{
    await page.goto("https://practice-automation.com/popups/")

    page.on('dialog', async (dialog)=>{
        console.log(dialog.type())
        console.log(dialog.message())
        await page.waitForTimeout(3000)
        dialog.accept()
    })
    await page.getByRole('button',{name:'Confirm Popup'}).click()
    await expect(page.getByText('OK it is!')).toBeVisible()
})*/


/*test('prompt alert ', async ({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html#google_vignette")
    
    await page.getByText('Alert with Textbox ').click()
    await page.on('dialog', async (dialog)=>{
        
        console.log(dialog.type())
        console.log(dialog.message())
       //await page.waitForTimeout(3000)

        await dialog.accept("shyam")
        await page.waitForTimeout(3000)

    })
   // await page.getByText('Alert with Textbox ').click()
    const bytton = await page.locator("//button[@class='btn btn-info']").click()
    await page.waitForTimeout(3000)

    await expect(page.locator('#demo1')).toContainText('shyam')
})*/




