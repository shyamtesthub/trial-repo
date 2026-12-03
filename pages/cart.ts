import {Page,Locator,expect} from '@playwright/test'

export class cartPage{
    private readonly page:Page
    private readonly productRows : Locator
    private readonly productNameCell : Locator
    private readonly deleteBtn : Locator

    constructor(page:Page){
        this.page = page
        this.productRows = this.page.locator("#tbodyid tr")
        this.productNameCell = this.page.locator("#tbodyid tr td:nth-child(2)")
        this.deleteBtn = this.page.locator("#tbodyid tr td:last-child a")

    }

    async waitforcartToLoad(){
        await this.page.waitForSelector("#tbodyid tr",{state:'visible'})
    }

    async isProductInCart(productName:string){
       const productNames = await this.productNameCell.all()
       for(const pp of productNames){
        const name = (await pp.textContent())?.trim()
        if(name==="productNames"){
            return true
        }
       
    }
    }

    async deleteCartItem(productName:string){
        const count = await this.productRows.count()
        for(let i=0;i<count;i++){
            const loopingRow = this.productRows.nth(i)
            const rowText = await loopingRow.textContent()
            if(rowText?.includes(productName)){
                await loopingRow.getByRole('link',{name:'Delete'}).click()
                await loopingRow.waitFor({state:'detached'})
                break
            }
        }
    }
}

