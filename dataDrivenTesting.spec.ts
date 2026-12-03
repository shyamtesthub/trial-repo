/*import {test,expect} from'@playwright/test'
import fs from 'fs'
import * as XLSX from 'xlsx'

const excelPath = "C:\\playwright\\tests\\excelFile\\Book1.xlsx"   // path of the file
const workBook = XLSX.readFile(excelPath)                          // get the file from the path
const sheetName = workBook.SheetNames[0]                           // selects which sheet you want from the excel file
const workSheet = workBook.Sheets[sheetName]                       // now fetch the actual data of selected sheet
const loginData:any=XLSX.utils.sheet_to_json(workSheet)
console.log(loginData)


test.describe("login functionality test",()=>{
    for(const {username,password,validity} of loginData){
        
        test(`login test for ${username}`, async ({page})=>{
            await page.goto("https://www.saucedemo.com/")
            const login = await page.locator("#user-name").fill(username)
            const pass = await page.locator("#password").fill(password)
            const lofinBtn = await page.locator("#login-button").click()
            await page.waitForTimeout(5000)

            if(validity==='valid'){
                await expect(page.getByText("Swag Labs")).toBeVisible()
            }
            else{
                await expect(page.getByText("Epic sadface: Username and password do not match any user in this service")).toBeVisible()
            }
    
        })
    }
})*/