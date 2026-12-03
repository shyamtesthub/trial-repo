import {Page,Locator} from '@playwright/test'


export class SignUp{
    private readonly page : Page
    private readonly signUpLink : Locator
    private readonly usernameInput : Locator
    private readonly passwordInput : Locator
    private readonly signupBtn :Locator

    constructor(page:Page){
        this.page=page
        this.signUpLink = this.page.locator("")
        this.usernameInput = this.page.locator("")
        this.passwordInput = this.page.locator("")
        this.signupBtn = this.page.locator("")
    }
    async clickingSignuplink(){
        await this.signUpLink.click()
    }
    async fillingUsername(username:string){
        await this.usernameInput.fill(username)
    }
    async fillingPassword(password:string){
        await this.passwordInput.fill(password)
    }
    async clickingSignUpBtn(){
        await this.signupBtn.click()
    }

    async wholeSync(username:string,password:string){
        await this.clickingSignuplink()
        await this.fillingUsername(username)
        await this.fillingPassword(password)
        const dialog = this.page.waitForEvent('dialog')
        await this.clickingSignUpBtn

        const d = await dialog
        await d.accept()
    }




}