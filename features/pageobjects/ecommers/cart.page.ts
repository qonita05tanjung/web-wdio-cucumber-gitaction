import Page from "../page";

class CartPage extends Page {
    
    private get inventoryItemName() {
        return $('//div[@data-test="inventory-item-name"]')
    }

    private get inventoryItemPrice() {
        return $('//div[@data-test="inventory-item-price"]')
    }

    private get checkoutButton() {
        return $('#checkout')
    }

    private get continueShoppingButton() {
        return $('#continue-shopping')
    }

    private get removeButton() {
        return $('#remove-sauce-labs-bike-light')
    }

    async validateCartItem(name: string, price: string) { 
        const productName = String(await this.getText(this.inventoryItemName))
        const productPrice = String(await this.getText(this.inventoryItemPrice))

        this.expectToEqual(name, productName)
        this.expectToEqual(price, productPrice.split('$')[1])
    }

    async validateCartIsEmpty() {
        await this.expectToBeNotDisplayed(this.inventoryItemName)
        await this.expectToBeNotDisplayed(this.inventoryItemPrice)
    }

    async clickCheckoutButton() {
        await this.checkoutButton.waitForDisplayed()
        await this.click(this.checkoutButton)
    }

    async clickContinueShoppingButton() {
        await this.continueShoppingButton.waitForClickable()
        await this.click(this.continueShoppingButton)
    }

    async clickRemoveButton() {
        await this.removeButton.waitForClickable()
        await this.click(this.removeButton)
    }
}

export default new CartPage()