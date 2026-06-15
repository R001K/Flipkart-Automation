import { Page } from "@playwright/test";
import { SignupLocators } from "../locators/SignupLocators";

export class SignupPage{

    constructor(private page: Page){}

    async enterName(name:string){

        await this.page.fill(SignupLocators.name,name);

    }

    async enterEmail(email:string){

        await this.page.fill(SignupLocators.email,email);
        // await this.page.waitForTimeout(2000); 
    }

    async clickSignup(){
    await this.page.click(SignupLocators.signupBtn);

    }
     async enterSignupDetails(password: string, firstName: string, lastName: string, address: string,state: string,city: string,zipCode: string, mobileNumber: string ){
    await this.page.fill(SignupLocators.password,password);
    await this.page.fill(SignupLocators.firstName,firstName);
    await this.page.fill(SignupLocators.lastName,lastName);
    await this.page.fill(SignupLocators.address,address);
    await this.page.fill(SignupLocators.state,state);
    await this.page.fill(SignupLocators.city,city);
    await this.page.fill(SignupLocators.zipCode,zipCode);
    await this.page.fill(SignupLocators.mobileNumber,mobileNumber)
    }

    async clickCreateAccountAndContinuebutton(){
    await this.page.click(SignupLocators.createAccountbutton);
    }

    async clickContinuebutton(){
    await this.page.click(SignupLocators.clickContinuebutton);
    }

}
