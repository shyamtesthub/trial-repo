import {test,expect} from '@playwright/test'

test ("static table expercise ", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    await page.waitForTimeout(5000)

    const table = await page.locator('table').first()
    const header = await table.locator('thead th')
    const rows = await table.locator('tbody tr')

    // console.log("column", await header.count())
    // console.log("rows", await rows.count())

    // // print all data of row 3
    // const thirdRowData = await rows.nth(2).locator('td')
    // console.log(await thirdRowData.allInnerTexts())
    // console.log("--------------------------------------------------")

    // // print all data except header 
    // for(let i=0;i<await rows.count();i++){
    //     const cellvalue = await rows.nth(i).locator('td').allInnerTexts()
    //     console.log(cellvalue)
    // }

    // // print all data except first column

    // let allData:string[][]=[]                    // here we store all the data of rows with the help of loop
    // for(let i=0;i<await rows.count();i++){
    //     const allRowsValue = await rows.nth(i).locator('td').allInnerTexts()
    //     allData.push(allRowsValue) 
    // }

    // for(let i=0;i<await rows.count();i++){               //and here we formed 2 loops of rows and column and started column from 1 skipping 0 index column
    //     for(let j=1;j<await header.count();j++){
    //         console.log(allData[i][j])
    //     }
    // }

    // print items in stock

    let tableRow:any []=[]
    const newRows = await page.locator('tbody tr td')
    tableRow.push(newRows)
    console.log(tableRow)
    

    




    




})