import { DataTable, Then, When } from "@wdio/cucumber-framework";
import cartPage from "../../pageobjects/ecommers/cart.page";
import inventoryPage from "../../pageobjects/ecommers/inventory.page";

Then('Verify cart is empty', async() => {
    await cartPage.validateCartIsEmpty()
})

When('I click continue shopping button', async() => {
    await cartPage.clickContinueShoppingButton()
})

When('I click remove button', async() => {
    await cartPage.clickRemoveButton()
})

When('I click checkout button', async() => {
    await cartPage.clickCheckoutButton()
})

Then('verify user redirect to inventory page', async() => {
    await inventoryPage.validateInventoryPage()
})

Then('verify cart item with', async(cartItem: DataTable) => {
    const row = cartItem.hashes()[0]
    const name = row.productName.trim()
    const price = row.price.trim()
    await cartPage.validateCartItem(name, price)
})
