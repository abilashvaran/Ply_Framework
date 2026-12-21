export class LoginPage
{
    constructor(page)
    {
        this.page=page;
        //console.log("Object");     //runs after creating object/instance for the class
        this.userInput = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginBtn = page.locator("//input[@class='submit-button btn_action']");
    }


async login(username,password)
{
    await this.userInput.type(username);
    await this.password.type(password);
    await this.loginBtn.click();
}
}