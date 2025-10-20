import Page from "../page";

class ContactDetailPage extends Page {

    get editButton() {
        return $('#edit-contact')
    }

    get deleteButton() {
        return $('#delete')
    }

    get returnButton() {
        return $('#return')
    }

    get firstNameText() {
        return $('#firstName')
    }

    get lastNameText() {
        return $('#lastName')
    }

    get birthDateText() {
        return $('#birthdate')
    }

    get emailText() {
        return $('#email')
    }

    get phoneNumberText() {
        return $('#phone')
    }

    get street1Text() {
        return $('#street1')
    }

    get street2Text() {
        return $('#street2')
    }

    get cityText() {
        return $('#city')
    }

    get stateProvinceText() {
        return $('#stateProvince')
    }

    get postalCodeText() {
        return $('#postalCode')
    }

    get countryText() {
        return $('#country')
    }

    async clickEditButton() {
        await this.click(this.editButton)
        await this.expectToHaveUrlContaining('editContact')
    }

    async clickReturnButton() {
        await this.click(this.returnButton)
        await this.expectToHaveUrlContaining('contactList')
    }

    async validateContactDetail(
        firstNameContact: string,
        lastNameContact: string,
        birthdate: string,
        emailContact: string,
        phone: string,
        street1: string,
        street2: string,
        city: string,
        stateProvince: string,
        postalCode: string,
        country: string,
    ) {
        await this.expectTohaveText(this.firstNameText, firstNameContact)
        await this.expectTohaveText(this.lastNameText, lastNameContact)
        await this.expectTohaveText(this.birthDateText, birthdate)
        await this.expectTohaveText(this.emailText, emailContact.toLowerCase())
        await this.expectTohaveText(this.phoneNumberText, phone)
        await this.expectTohaveText(this.street1Text, street1)
        await this.expectTohaveText(this.street2Text, street2)
        await this.expectTohaveText(this.cityText, city)
        await this.expectTohaveText(this.stateProvinceText, stateProvince)
        await this.expectTohaveText(this.postalCodeText, postalCode)
        await this.expectTohaveText(this.countryText, country)
    }

}

export default new ContactDetailPage()