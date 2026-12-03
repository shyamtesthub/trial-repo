import {test,expect} from '@playwright/test'

// test("dynamic system process",async ({page})=>{

//     await page.goto("https://sdetqa.vercel.app/autoplay")

//     //1. valiate the title

//     const title = await page.locator('h3',{hasText:' Dynamic System Processes Table'})
//     await expect(title).toBeVisible()

//     const rows = await page.locator('#taskTable tbody tr').all()
    
//     console.log(rows)

//     for(const r of rows){      // first loop roes are store in r
//         for(let i=0;i<=rows.length;i++){                // second loop this loop roams in the rows and the statement below that get into the td 
//         const data = await r.locator("td").nth(i).allInnerTexts()
//         console.log(data)
       
//     }
//     }

// })






/*test("dynamic system process",async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")

    //1. valiate the title

    const title = await page.locator('h3',{hasText:' Dynamic System Processes Table'})
    await expect(title).toBeVisible()

    const rows = await page.locator('#taskTable tbody tr').all()
    
    console.log(rows)

    for(const r of rows){      // first loop roes are store in r
        const nameColumn =await  r.locator('td').nth(0).innerText()

        if(nameColumn==='Chrome'){
            const Cpuload = await r.locator('td',{hasText:'%'}).innerText()
            const network = await r.locator('td',{hasText:'Mbps'}).innerText()
            console.log("table cpu", Cpuload)
            console.log("table network", network)
            await page.waitForTimeout(5000)
        }
    }

})*/



/*test("dynamic load table and below load check for firefox", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const title = await page.locator('h3',{hasText:' Dynamic System Processes Table'})
    await expect(title).toBeVisible()

    const rowData = await page.locator('#rows tr').all()
    const headers = await page.locator('#headers th').allInnerTexts()
    console.log(headers)
    
    const diskIndex = headers.findIndex(h => h.trim()==='Disk (MB/s)')
    const memoryIndex = headers.findIndex(h => h.trim()==='Memory (MB)')
    await page.waitForTimeout(10000)

    for(let r of rowData){
        const systemName = await r.locator('td').nth(0).innerText()
        if(systemName=='Firefox'){

            const tableDiskLoad = await r.locator('td').nth(diskIndex).innerText()
            const tableMemoryLoad = await r.locator('td').nth(memoryIndex).innerText()
            console.log(tableDiskLoad)
            console.log(tableMemoryLoad)
            
            const expectedMemoryLoad = await page.locator('strong.firefox-memory').innerText()
            const expectedDiskLoad = await page.locator('strong.firefox-disk').innerText()
            console.log("page memory", expectedMemoryLoad )
            console.log("page disk", expectedDiskLoad )

            expect(tableDiskLoad).toBe(expectedDiskLoad)
            expect(tableMemoryLoad).toBe(expectedMemoryLoad)


            break



        }
    }

})*/


test("dynamic load table and below load check for chrome", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const title = await page.locator('h3',{hasText:' Dynamic System Processes Table'})
    await expect(title).toBeVisible()

    const rowData = await page.locator('#rows tr').all()
    const headers = await page.locator('#headers th').allInnerTexts()

    const cpuINdex = headers.findIndex(head => head.trim()==='CPU (%)')
    const networkIndex = headers.findIndex(head => head.trim()==='Network (Mbps)')

    for(let r of rowData){
        const processName = await r.locator('td').nth(0).innerText()
        if(processName=='Chrome'){
            const tableCPUload = await r.locator('td').nth(cpuINdex).innerText()
            const tableNetworkload = await r.locator('td').nth(networkIndex).innerText()
            console.log(tableCPUload)
            console.log(tableNetworkload)

            const pageCPUload = await page.locator('strong.chrome-cpu').innerText()
            const pageNetworkLoad = await page.locator('strong.chrome-network').innerText()
            console.log(pageCPUload)
            console.log(pageNetworkLoad)

            expect(tableCPUload).toBe(pageCPUload)
            expect(tableNetworkload).toBe(pageNetworkLoad)
            
            break
        }
    }

})



