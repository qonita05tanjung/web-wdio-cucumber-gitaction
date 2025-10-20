import { DataTable, Then, When } from "@wdio/cucumber-framework";
import inventoryPage from "../../pageobjects/ecommers/inventory.page";

When('I add products into cart', async (product: DataTable) => {
    const rows = product.hashes()
    for (const row of rows) {
        const name = row.productName.trim()
        await inventoryPage.addRemoveProductInCart(name)
    }
})

When('I sort by {string}', async (name: string) => {
    await inventoryPage.sortBy(name)
})

When('I click about menu button', async () => {
    await inventoryPage.clickAboutMenu()
})

When('I remove one product from cart', async (product: DataTable) => {
    const row = product.hashes()[0]
    const name = row.productName.trim()
    await inventoryPage.addRemoveProductInCart(name)
})

When('I click shopping cart', async () => {
    await inventoryPage.clickShoppingCart()
})

Then('Verify product is sort by {string}', async (text: string) => {
    if (text.includes('Price')) {
        await inventoryPage.validateProductIsSortByPrice(text)
    }
    else if (text.includes('Name')) {
        await inventoryPage.validateProductIsSortByName(text)
    }
})

Then('verify page redirect to about', async () => {
    await inventoryPage.validateAboutMenu()
})

Then('verify number shown on chart is {string}', async (number: string) => {
    await inventoryPage.validateNumberOnCart(number)
})

Then('Verify I am at inventory page', async () => {
    await inventoryPage.validateInventoryPage()
})