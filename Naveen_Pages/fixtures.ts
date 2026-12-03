import {Locator, Page} from '@playwright/test'

export class fixtures {
    private readonly page:Page
    private readonly myAccount :Locator
    private readonly register :Locator
    private readonly login :Locator
    private readonly wishList : Locator
    private readonly cart : Locator
    private readonly checkOut : Locator
    private readonly inputEmail : Locator
    private readonly inputpw : Locator
    private readonly loginBtn : Locator


    constructor(page:Page){
        this.page = page
        this.myAccount = page.locator(".dropdown").first()
        this.register = page.getByText("Register",{exact:true})
        this.login = page.getByText("Login",{exact:true})
        this.wishList = page.locator("#wishlist-total")
        this.cart = page.getByTitle("Shopping Cart").first()
        this.checkOut = page.getByTitle("Checkout").first()
        this.inputEmail = page.locator("#input-email")
        this.inputpw = page.locator("#input-password")
        this.loginBtn = page.locator("//input[@value='Login']")

}

async navigateTOaccount(){
    await this.myAccount.click()
}

async loginClick(){
    await this.login.click()
}

async account1(){
    await this.navigateTOaccount()
    await this.loginClick()
    
    }

async navigateToWishList(){
    await this.wishList.click()
}

async navigateToCart(){
    await this.cart.click()
}

async navigateToCheckout(){
    await this.checkOut.click()
}

async fillUsername(username:string){
    await this.inputEmail.fill(username)
}

async fillPassword(password:string){
    await this.inputpw.fill(password)
}

async inputData(username:string,password:string){
    await this.fillUsername(username)
    await this.fillPassword(password)
    await this.loginBtn.click()
}







}
