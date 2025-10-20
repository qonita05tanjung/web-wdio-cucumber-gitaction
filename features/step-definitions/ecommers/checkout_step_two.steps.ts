import { DataTable, Then, When } from "@wdio/cucumber-framework";
import checkoutStepTwoPage from "../../pageobjects/ecommers/checkout_step_two.page"

When('I click finish button', async () => {
    await checkoutStepTwoPage.clickFinishButton()
})

When('I click cancel button', async () => {
    await checkoutStepTwoPage.clickCancelButton()
})

Then('Verify product item', async (product: DataTable) => {
    const row = product.hashes()[0]
    const name = row.productName.trim()
    const desc = row.productDescription.trim()
    const price = row.price.trim()
    const quantity = row.quantity.trim()
    await checkoutStepTwoPage.validateProductItem(name, desc, price, quantity)

})

Then('Verify shipping information', async (shipping: DataTable) => {
    const row = shipping.hashes()[0]
    const paymentInfo = row.paymentInformation.trim()
    const shippingInfo = row.shippingInformation.trim()
    await checkoutStepTwoPage.validateShippingInformation(paymentInfo, shippingInfo)
})

Then('verify price total', async (priceData: DataTable) => {
    const row = priceData.hashes()[0]
    const price = row.productPrice.trim()
    const tax = row.tax.trim()
    await checkoutStepTwoPage.validateTotalPrice(Number(price), Number(tax))
})

