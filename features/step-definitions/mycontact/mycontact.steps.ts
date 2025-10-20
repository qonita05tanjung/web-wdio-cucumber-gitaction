import { Given, Then, When } from "@wdio/cucumber-framework";
import { faker } from "@faker-js/faker"
import userApi from "../../../helper/api/users.api"
import contactApi from "../../../helper/api/contact.api"
import homePage from "../../pageobjects/mycontact/home.page";
import contactListPage from "../../pageobjects/mycontact/contact_list.page";
import contactDetailPage from "../../pageobjects/mycontact/contact_detail.page";
import editContactPage from "../../pageobjects/mycontact/edit.contact.page";

const firstName = faker.person.firstName()
const lastName = faker.person.lastName()
const email = faker.internet.email({ firstName: firstName, lastName: lastName })
const password = faker.string.numeric(8)
const firstNameContact = faker.person.firstName()
const lastNameContact = faker.person.lastName()
const birthdate = "1970-01-01"
const emailContact = faker.internet.email({ firstName: firstNameContact, lastName: lastNameContact })
const phone = "08" + faker.string.numeric(10)
const street1 = faker.location.street()
const street2 = faker.location.street()
const city = faker.location.city()
const stateProvince = faker.location.state()
const postalCode = faker.location.zipCode()
const country = faker.location.country()
const firstNameUpdate = faker.person.firstName()
const emailUpdate = faker.internet.email()
let token: string

Given('System add user via API', async () => {
    const getToken = await userApi.postAddContact(firstName, lastName, email, password)
    token = getToken.token
})

Given('System add contact via API', async () => {
    await contactApi.postAddContact(
        token,
        firstNameContact,
        lastNameContact,
        birthdate,
        emailContact,
        phone,
        street1,
        street2,
        city,
        stateProvince,
        postalCode,
        country
    )
})

Given('I am on the mycontact login page', async () => {
    await homePage.open()
})

Given('I do login with valid credential', async () => {
    await homePage.login(email, password)
})

Given('I click detail contact button', async () => {
    await contactListPage.clickDetailContact()
})

When('I click edit contact button', async () => {
    await contactDetailPage.clickEditButton()
})

When('I update firstname as random', async () => {
    await editContactPage.updateFirstName(firstNameUpdate)
})

When('I update email as random', async () => {
    await editContactPage.updateEmail(emailUpdate)
})

When('I click submit button', async () => {
    await editContactPage.clickSubmitButton()
})

Then('verify data on contact detail', async () => {
    await contactDetailPage.validateContactDetail(
        firstNameUpdate,
        lastNameContact,
        birthdate,
        emailUpdate,
        phone,
        street1,
        street2,
        city,
        stateProvince,
        postalCode,
        country
    )
})

Then('Verify I am at my contact page', async () => {
    await homePage.validateLoginSuccess()
})

Then('I click return button', async () => {
    await contactDetailPage.clickReturnButton()
})

Then('verify data on contact list', async () => {
    await contactListPage.validateContactList(
        firstNameUpdate,
        lastNameContact,
        birthdate,
        emailUpdate,
        phone,
        street1,
        street2,
        city,
        stateProvince,
        postalCode,
        country
    )
})