import { Then, When } from "@wdio/cucumber-framework";
import checkoutStepOnePage from "../../pageobjects/ecommers/checkout_step_one.page";
import checkoutStepTwoPage from "../../pageobjects/ecommers/checkout_step_two.page";

When('I fill checkout data with {string} {string} {string}', async(
    firstname: string,
    lastname: string,
    postalCode: string
)=> {
    await checkoutStepOnePage.fillCheckoutData(firstname, lastname, postalCode)
})

Then('Verify user is at page checkout step one', async() => {
    await checkoutStepOnePage.validateChecoutStepOnePage()
})

Then('Verify checkout form can be processed', async() => {
    await checkoutStepTwoPage.validateCheckoutStepTwo()
})

Then('Verify checkout form is error with {string}', async(message: string) => {
    await checkoutStepOnePage.validateErrorMessage(message)
})

