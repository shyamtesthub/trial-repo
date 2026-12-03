// uploading and downloading of file

import {test,expect} from '@playwright/test'


//1. single file upload

// test("single file upload", async ({page})=>{
//     await page.goto("https://sdetqa.vercel.app/autoplay")

//     const chooseFile = await page.locator("#singleFileInput")
//     const uploadBtn = await page.getByRole('button',{name:'Upload Single File'})
//     const fileStatus = await page.locator("#singleFileStatus")

//     await chooseFile.setInputFiles("C:\\Users\\USER\\Desktop\\docs\\Shyam resume1.docx")
//     await uploadBtn.click()
//     await expect(fileStatus).toBeVisible()
//     await page.waitForTimeout(3000)
// })


//2. multiple file upload

// test("multiple file upload", async ({page})=>{
//     await page.goto("https://sdetqa.vercel.app/autoplay")

//     const chooseFile = await page.locator("#multipleFilesInput")
//     const uploadBtn = await page.getByRole('button',{name:'Upload Multiple Files'})
//     const fileStatus = await page.locator("#multipleFilesStatus")

//     await chooseFile.setInputFiles(["C:\\Users\\USER\\Desktop\\docs\\Shyam resume1.docx","C:\\Users\\USER\\Desktop\\docs\\Shyam----resume.docx"])
//     await uploadBtn.click()
//     await expect(fileStatus).toBeVisible()
//     await page.waitForTimeout(3000)
// })

// ////////////////////////////////////////////////////   File Download     ///////////////////////////////////////////////////////

// npm install fs = run in terminal 

// test(" file download", async ({page})=>{
//     await page.goto("https://sdetqa.vercel.app/autoplay")

//     const [download] = await Promise.all([
//         page.waitForEvent('download'),
//         page.getByRole('button',{name:'Download File'}).click()
//     ])

//     expect(download.suggestedFilename()).toContain('sample.txt')
//     const downloadFileLocation = "C:\\Users\\USER\\Desktop\\sample.txt"    // also mention the downloaded file name in download path

//     await download.saveAs(downloadFileLocation)

// })


// test("file download", async ({page})=>{
//     await page.goto("https://sdetqa.vercel.app/autoplay")

//     const [download] = await Promise.all([
//         page.waitForEvent('download'),
//         page.getByRole('button',{name:'Download File'}).click()
//     ])

//     expect(download.suggestedFilename()).toContain('sample.txt')
//     const downloadFileLocation = "C:\\Users\\USER\\Desktop\\sample.txt"    // also mention the downloaded file name in download path

//     await download.saveAs(downloadFileLocation)

// })


//                                   if file already exits then don't download

//import * as fs from 'node:fs'
import fs from 'fs'


//console.log(fs.existsSync('package.json'))


test("downloaded file already exists", async ({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay")

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button',{name:'Download File'}).click()
    ])

    expect(download.suggestedFilename()).toContain('sample.txt')
    const downloadFileLocation = "C:\\Users\\USER\\Desktop\\sample.txt"    // also mention the downloaded file name in download path
    
    if(fs.existsSync(downloadFileLocation))
    {
        console.log("fileExists")
        fs.unlinkSync(downloadFileLocation)
    }

    await download.saveAs(downloadFileLocation)
    await page.waitForTimeout(3000)
    
    

})