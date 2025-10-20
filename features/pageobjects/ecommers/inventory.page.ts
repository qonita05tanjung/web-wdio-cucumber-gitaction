import Page from "../page";

class InventoryPage extends Page {

    private get shoppingCart() {
        return $('#shopping_cart_container')
    }

    private get sortButton() {
        return $('[data-test="product-sort-container"')
    }

    private get productNameText() {
        return $$('[data-test="inventory-item-name"]')
    }

   private get burgerMenuButton() {
        return $('#react-burger-menu-btn')
    }

    private get aboutMenu() {
        return $('#about_sidebar_link')
    }

   private  get numberCartText() {
        return $('[data-test="shopping-cart-badge"]')
    }

    async addRemoveProductInCart(productName: string) {
        const el = $(`//div[text()='${productName}']/parent::a/parent::div/following-sibling::div/button`)
        await el.waitForDisplayed()
        await el.click()
    }

    async validateNumberOnCart(number: string) {
        await this.expectTohaveText(this.numberCartText, number)
    }

    async clickShoppingCart() {
        await this.click(this.shoppingCart)
        await this.expectToHaveUrlContaining('cart')
    }

    async clickAboutMenu() {
        await this.click(this.burgerMenuButton)
        await this.aboutMenu.waitForClickable()
        await this.click(this.aboutMenu)
    }

    async validateAboutMenu() {
        await this.expectToHaveUrlContaining('saucelabs.com')
    }

    async sortBy(text: string) {
        this.selectByVisibleText(this.sortButton, text)
    }

    async validateProductIsSortByPrice(text: string) {
        let prices = []
        for(const i in this.productNameText){
            const data = await this.getText(this.productNameText[i])
            const price = data.split('$')[1]
            prices.push(price)
        }
        if(text == 'Price (low to high)') {
            const expected = prices.sort((a,b) => Number(a) - Number(b))
            await expect(prices).toEqual(expected)
        } 
        else if(text == 'Price (high to low)') {
            const expected = prices.sort((a,b) => Number(b) - Number(a))
            await expect(prices).toEqual(expected)
        }
    }

    async validateProductIsSortByName(text: string) {
        let name = []
        for(const i in this.productNameText){
            name.push(this.getText(this.productNameText[i]))
        }
        if(text == 'Name (A to Z)') {
            const expected = name.sort((a,b) => String(a).localeCompare(String(b)))
            await expect(name).toEqual(expected)
        }
        else if(text == 'Name (Z to A)') {
            const expected = name.sort((a,b) => String(b).localeCompare(String(a)))
            await expect(name).toEqual(expected)
        }
    }

    async validateInventoryPage() {
        await this.expectToHaveUrlContaining('inventory')
    }

}

export default new InventoryPage()