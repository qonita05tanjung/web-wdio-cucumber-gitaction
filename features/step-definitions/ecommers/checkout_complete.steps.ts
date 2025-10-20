import { Then, When } from "@wdio/cucumber-framework";
import checkoutCompletePage from "../../pageobjects/ecommers/checkout-complete.page";

When('I click back home button', async() => {
    await checkoutCompletePage.clickBackHomeButton()
})

Then('Verify I am at thank you page', async() => {
    await checkoutCompletePage.validatePuchaseComplete()
})

