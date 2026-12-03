import {Locator, LocatorScreenshotOptions, Page} from '@playwright/test'

export class Home{
    page:Page
    homeToggle :Locator
    desktopDD : Locator
    laptopDD : Locator
    componentsDD : Locator
    tabletsDD : Locator
    desktopLists : Locator
    


    constructor(page:Page){
        this.page=page
        //this.homeToggle = page.locator("//a[@href='https://naveenautomationlabs.com/opencart/index.php?route=common/home']").last()
        this.homeToggle = page.locator(".img-responsive")
        this.desktopDD = page.locator("li.dropdown").nth(1)
        this.laptopDD = page.locator("li.dropdown").nth(2)
        this.componentsDD = page.locator("li.dropdown").nth(3)
        this.tabletsDD = page.locator("li a ").getByText("Tablets",{exact:true})
        this.desktopLists =page.locator("div.dropdown-inner").nth(0)

    }

    async homeBtn(){
        await this.homeToggle.click()
    }
    async desktopBtn(){
        await this.desktopDD.click()
    }
    async laptopBtn(){
        await this.laptopDD.click()
    }
    async componentsBtn(){
        await this.componentsDD.click()
    }
    async tabletsBtn(){
        await this.tabletsDD.click()
    }

    async desptopHover(){
        this.desktopBtn
    }

    async desktopListDD(productname:string){
        const listContent = await this.desktopLists.locator("li a").all()
        for(const e of listContent){
            if((await e.innerText()).trim()===productname){
                await e.click()

            }
        }
        }
        
}


