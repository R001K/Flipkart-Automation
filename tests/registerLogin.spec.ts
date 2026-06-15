import { test, expect } from "@playwright/test";

import { HomePage } from "../pages/HomePage";
import { SignupPage } from "../pages/SignupPage";
import { userData } from "../testData/userData";

test("Register User", async ({ page }) => {

    const home = new HomePage(page);
    const signup = new SignupPage(page);

    // Open Website
    await home.openWebsite();

    // Signup New User Flow
    await home.clickSignupLogin();
    await expect(page).toHaveURL(/login/);

    await signup.enterName(userData.name);
    await signup.enterEmail(userData.email);
    await signup.clickSignup();

    // Verify Signup Details Page
    await expect(page).toHaveURL(/signup/);

    // Fill Account Details
    await signup.enterSignupDetails(
        userData.password,
        userData.firstName,
        userData.lastName,
        userData.address,
        userData.state,
        userData.city,
        userData.zipcode,
        userData.mobileNumber
    );

    // Create Account
    await signup.clickCreateAccountAndContinuebutton();

    // Verify Account Created
    await expect(page).toHaveURL(/account_created/);

    // Continue to Home Page
    await signup.clickContinuebutton();

    // Keep Browser Open
    await page.pause();

});