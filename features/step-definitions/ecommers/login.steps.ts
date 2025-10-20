import { Given, Then, When } from "@wdio/cucumber-framework";
import loginPage from "../../pageobjects/ecommers/login.page";


Given('I am on soucedemo login page', async()=> {
    await loginPage.reloadSession()
    await loginPage.open()
})

Given('I login with valid credential', async() => {
    await loginPage.login('standard_user', 'secret_sauce')
})

When('I input credential with {string} and {string}', async(username: string, password: string) => {
    await loginPage.login(username, password)
})

Then('Verify I successfully redirect to inventory page', async() => {
    await loginPage.validateLoginSuccess()
})

Then('Verify I failed login with error {string}', async(message: string) => {
    await loginPage.validateLoginFailed(message)
})