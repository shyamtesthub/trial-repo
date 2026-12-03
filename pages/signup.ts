import {Page,Locator} from '@playwright/test'

export class signUpPage{
//defining properties
    private readonly page:Page
    private readonly signUpLink : Locator
    private readonly usernameInput : Locator
    private readonly passwordInput : Locator
    private readonly signupButton : Locator


//initialization
constructor(page:Page){
    this.page = page,
    this.signUpLink = this.page.locator("#signin2")
    this.usernameInput = this.page.locator("#sign-username")
    this.passwordInput = this.page.locator("#sign-password")
    this.signupButton = this.page.locator("div.modal-footer button",{hasText:'Sign up'})
}
//reusable actions with the help of functions
async clickingSignUpLink(){
    //console.log("is this closed?", this.page.isClosed())
    await this.signUpLink.click()
}
async fillingUsername(username:string){
    await this.usernameInput.fill(username)
}
async fillingPassword(password:string){
    await this.passwordInput.fill(password)
}
async clickingSubmitBtn(){
    await this.signupButton.click()
}
async wholeSignUp(username:string,password:string)/*:Promise<string>*/{
    await this.clickingSignUpLink()
    await this.fillingUsername(username)
    await this.fillingPassword(password)
    //const dialog = this.page.waitForEvent('dialog')
    await this.clickingSubmitBtn()

    // const d = await dialog
    // const msg = d.message()
    // await d.accept()

    // return msg
}
}
