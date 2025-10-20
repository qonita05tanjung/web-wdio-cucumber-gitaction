import Page from "../page";

class EditContactPage extends Page {

    get firstNameInput() {
        return $('#firstName')
    }

    get emailInput() {
        return $('#email')
    }

    get submitButton() {
        return $('#submit')
    }

    async updateFirstName(value: string) {
        //await this.firstNameInput.waitForExist()
        await browser.pause(1500)
        await this.setValue(this.firstNameInput, value)
    }

    async updateEmail(value: string) {
        //await this.emailInput.waitForExist()
        await browser.pause(1500)
        await this.setValue(this.emailInput, value)
    }

    async clickSubmitButton() {
        await browser.pause(2000)
        await this.click(this.submitButton)
    }
}
export default new EditContactPage()