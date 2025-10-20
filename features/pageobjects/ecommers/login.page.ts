import Page from "../page"

class LoginPage extends Page {

    get usernameInput() {
        return $('#user-name')
    }

    get passwordInput() {
        return $('#password')
    }

    get loginButton() {
        return $('[name="login-button"]')
    }

    get errorMessage() {
        return $('[data-test="error"]')
    }

    async login(username: string, password: string) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click()
    }

    async validateLoginSuccess() {
        await expect(browser).toHaveUrl('https://www.saucedemo.com/inventory.html')
    }

    async validateLoginFailed(message:string) {
        await this.expectTohaveContainText(this.errorMessage, message)
    }

    async open() {
        await super.open(`${process.env.ECOMMERCE_WEB_BASE_URL}`)
    }
}

export default new LoginPage()