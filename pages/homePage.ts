import {Page,Locator,expect} from '@playwright/test'

export class homePage{
    private readonly page:Page
    private readonly productLink :Locator
    private readonly addToCart:Locator
    private readonly cartLink:Locator

    constructor(page:Page){
        this.page=page
        this.productLink = this.page.locator("div#tbodyid div.card h4.card-title a")
        this.addToCart = this.page.locator("a",{hasText:'Add to cart'})
        this.cartLink = this.page.locator("#cartur")
    }

    async navigateToCartLink(){
        await this.cartLink.click()
    }

    async selectProductByName(productName:string){         //product name means the name we will pass to search the product
    
        const allProducts = await this.productLink.all()   //took all the productName links locator in one variable
        for(const e of allProducts){                       //then all the links will loop in 'e' variable 
            const text = await e.textContent()             //after looping all the text from all the links will get store in 'text' variable
            if(text?.trim()===productName){                        //then we will match it wid the product name
                await e.click()                            // then we will click it by 'e' bcoz all locators are loopinf in 'e'
                return                           
            }
        }
        //throw new Error('product not found');
    }
    
    async addProductToCart(productName:string)/*:Promise<string>*/{
        await this.selectProductByName(productName)

       // const dialog = this.page.waitForEvent('dialog')
        await this.addToCart.click()
        await this.page.waitForTimeout(5000)

        // const d = await dialog
        // const msg = d.message()
        // await d.accept()

        // return msg
    }




}