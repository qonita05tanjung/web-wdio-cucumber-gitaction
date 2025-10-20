import Page from "../page";

class HomePage extends Page {

   get emailInput() {
        return $('#email')
    }

    get passwordInput() {
        return $('#password')
    }

    get submitButton() {
        return $('#submit')
    }

    async login(email: string, password: string){
        await this.setValue(this.emailInput, email)
        await this.setValue(this.passwordInput, password)
        await this.click(this.submitButton)
    }

    async validateLoginSuccess() {
        await this.expectToHaveUrlContaining('contactList')
    }

    open() {
        return super.open(`${process.env.MYCONTACT_WEB_BASE_URL}`)
    }

}

export default new HomePage()