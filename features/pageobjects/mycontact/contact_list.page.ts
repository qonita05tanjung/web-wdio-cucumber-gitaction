import Page from "../page";

class ContactListPage extends Page {

    get contactListName() {
        return $('//td[2]')
    }

    get contactListBirthDate() {
        return $('//td[3]')
    }

    get contactListEmail() {
        return $('//td[4]')
    }

    get contactListPhone() {
        return $('//td[5]')
    }

    get contactListAddress() {
        return $('//td[6]')
    }

    get contactListCityProvicePostalCode() {
        return $('//td[7]')
    }

    get contactListCountry() {
        return $('//td[8]')
    }

    async clickDetailContact() {
        await this.click(this.contactListName)
        await this.expectToHaveUrlContaining('contactDetails')
    }

    async validateContactList(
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
        await this.expectTohaveText(this.contactListName, `${firstNameContact} ${lastNameContact}`)
        await this.expectTohaveText(this.contactListBirthDate, birthdate)
        await this.expectTohaveText(this.contactListEmail, emailContact.toLocaleLowerCase())
        await this.expectTohaveText(this.contactListPhone, phone)
        await this.expectTohaveText(this.contactListAddress, `${street1} ${street2}`)
        await this.expectTohaveText(this.contactListCityProvicePostalCode, `${city} ${stateProvince} ${postalCode}`)
        await this.expectTohaveText(this.contactListCountry, country)
    }

}

export default new ContactListPage()