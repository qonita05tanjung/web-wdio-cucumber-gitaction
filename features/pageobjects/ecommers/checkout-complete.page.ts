import Page from "../page";

class CheckoutCompletePage extends Page {


    private get thankyouText() {
        return $('[data-test="complete-header"]')
    }

    private get backHomeButton() {
        return $('#back-to-products')
    }

    async validatePuchaseComplete() {
        await this.expectTohaveText(this.thankyouText, 'Thank you for your order!')
    }

    async clickBackHomeButton() {
        await this.click(this.backHomeButton)
        await this.expectToHaveUrlContaining('inventory')
    }
}

export default new CheckoutCompletePage()