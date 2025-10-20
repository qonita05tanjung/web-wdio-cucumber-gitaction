import Page from "../page";

class CheckoutStepOnePage extends Page {

    private get firstNameInput() {
        return $('#first-name')
    }

    private get lastNameInput() {
        return $('#last-name')
    }

    private get postalCodeInput() {
        return $('#postal-code')
    }

    private get continueButton() {
        return $('#continue')
    }

    private get errorMessageText() {
        return $('[data-test="error"]')
    }

    async fillCheckoutData(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {
        await this.setValue(this.firstNameInput, firstName)
        await this.setValue(this.lastNameInput, lastName)
        await this.setValue(this.postalCodeInput, postalCode)
        await this.click(this.continueButton)
    }

    async validateErrorMessage(text: string) {
        await this.errorMessageText.waitForDisplayed()
        await this.expectTohaveContainText(this.errorMessageText, text)
    }

    async validateChecoutStepOnePage() {
        await this.expectToHaveUrlContaining('checkout-step-one')
    }
}

export default new CheckoutStepOnePage()