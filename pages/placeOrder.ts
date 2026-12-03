import {Page,Locator,expect} from '@playwright/test'

export class placeOrder{
    private readonly page:Page
    private readonly placeOrderBtn : Locator
    private readonly entreName : Locator
    private readonly entreCountry : Locator
    private readonly entreCity : Locator
    private readonly entreCredit : Locator
    private readonly entreMonth : Locator
    private readonly entreYear : Locator
    private readonly purchaseBtn : Locator

    constructor(page:Page){
        this.page=page
        this.placeOrderBtn = this.page.getByRole('button',{name:'Place Order'})
        this.entreName = this.page.locator("#name")
        this.entreCountry = this.page.locator("#country")
        this.entreCity = page.locator("#city")
        this.entreCredit = page.locator("#card")
        this.entreMonth = page.locator("#month")
        this.entreYear = page.locator("#year")
        this.purchaseBtn = page.getByRole('button',{name:'Purchase'})
    }

    async navigateToPlaceorder(){
        await this.placeOrderBtn.click()
    }

    async fillingDetails(name:string,country:string,city:string,card:any,month:any,year:any){
        
        await this.entreName.fill(name)
        await this.entreCountry.fill(country)
        await this.entreCity.fill(city)
        await this.entreCredit.fill(card)
        await this.entreMonth.fill(month)
        await this.entreYear.fill(year)

    }

    async navigateToPurchaseBtn(){
        await this.purchaseBtn.click()
    }

    async wholePurchase(name:string,country:string,city:string,card:any,month:any,year:any){
        await this.navigateToPlaceorder()
        await this.fillingDetails(name,country,city,card,month,year)
        await this.navigateToPurchaseBtn()

        
    }

}