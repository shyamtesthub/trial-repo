import {Page,Locator} from '@playwright/test'

export class loginPage{
    private readonly page:Page
    private readonly  loginLink : Locator
    private readonly  usernameLogin : Locator
    private readonly  passwordLogin : Locator
    private readonly  loginButton : Locator

    constructor(page:Page){
        this.page= page
        this.loginLink = this.page.locator("#login2")
        this.usernameLogin = this.page.locator("#loginusername")
        this.passwordLogin = this.page.locator("#loginpassword")
        this.loginButton = this.page.locator("div.modal-footer button",{hasText:'Log in'})
    }

    async navigateToLoginLink(){
        await this.loginLink.click()
    }

    async fillUserName(username:string){
        await this.usernameLogin.clear()
        await this.usernameLogin.fill("shyam@1")
    }
    async fillPassword(password:string){
        await this.passwordLogin.clear()
        await this.passwordLogin.fill("shyam@1")
    }

    async clickingLoginInBtn(){
        await this.loginButton.click()
    }
    async wholeLogin(username:string,password:string){
        await this.navigateToLoginLink()
        await this.fillUserName(username)
        await this.fillPassword(password)

       // const dialog = this.page.waitForEvent('dialog')
        await this.clickingLoginInBtn()

        // const d = await dialog
        // d.accept()
    }
}

