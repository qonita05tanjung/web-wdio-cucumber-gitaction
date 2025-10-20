import Page from "../page";

class CheckoutStepTwoPage extends Page {
    
    private get productNameText() {
        return $('[data-test="inventory-item-name"]')
    }

    private get productDescText() {
        return $('[data-test="inventory-item-desc"]')
    }

    private get productPriceText(){
        return $('[data-test="inventory-item-price"]')
    }

    private get productQuantityText() {
        return $('[data-test="item-quantity"]')
    }

    private get paymentInfoText() {
        return $('[data-test="payment-info-value"]')
    }

    private get shippingInfoText() {
        return $('[data-test="shipping-info-value"]')
    }
    
    private get subtotalText() {
        return $('[data-test="subtotal-label"]')
    }

    private get taxText() {
        return $('[data-test="tax-label"]')
    }

    private get totalText() {
        return $('[data-test="total-label"]')
    }

    private get finishButton() {
        return $('#finish')
    }

    private get cancelButton() {
        return $('#cancel')
    }

    async validateProductItem(
        productName:string, 
        description:string, 
        price:string,
        quantity: string)
        {
            await this.expectTohaveText(this.productNameText, productName)
            await this.expectTohaveText(this.productDescText, description)
            await this.expectTohaveContainText(this.productPriceText, price)
            await this.expectTohaveText(this.productQuantityText, quantity)
        }

    async validateShippingInformation(
        paymentInfo: string,
        shippingInfo: string
    )
    {
        await this.expectTohaveText(this.paymentInfoText, paymentInfo)
        await this.expectTohaveText(this.shippingInfoText, shippingInfo)
    }

    async validateTotalPrice(productPrice: number, tax: number) {
        const actualSubtotal = await this.getText(this.subtotalText)
        const subTotal = actualSubtotal.split('$')[1]
        const actualTax = await this.getText(this.taxText)
        const getTax = actualTax.split('$')[1]
        const actualTotal = await this.getText(this.totalText)
        const getTotal = actualTotal.split('$')[1]

        await this.expectToEqual(subTotal, String(productPrice))
        await this.expectToEqual(getTax, String(tax.toFixed(2)))
        const total = productPrice + tax
        await this.expectToEqual(getTotal, String(total))

    }

    async clickFinishButton() {
        await this.click(this.finishButton)
        await this.expectToHaveUrlContaining('checkout-complete')
    }

    async clickCancelButton() {
        await this.click(this.cancelButton)
        await this.expectToHaveUrlContaining('inventory')
    }

    async validateCheckoutStepTwo(){
        await this.expectToHaveUrlContaining('checkout-step-two')
    }
}

export default new CheckoutStepTwoPage()