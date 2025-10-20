import { browser } from '@wdio/globals'

export default class Page {

    public open (path: string) {
        return browser.url(path)
    }

    async reloadSession() {
        return browser.reloadSession()
    }

    async click(selector:ChainablePromiseElement) {
        await selector.waitForClickable()
        await selector.click()
    }

    async clearvalue(selector:ChainablePromiseElement) {
        await selector.waitForDisplayed()
        await selector.clearValue()
    }

    async setValue(selector: ChainablePromiseElement, value: string) {
        await selector.waitForDisplayed()
        await selector.setValue(value)
    }

    async getText(selector:ChainablePromiseElement) {
        await selector.waitForDisplayed()
        const text = await selector.getText()
        return text
    }

    async selectByVisibleText(selector: ChainablePromiseElement, text: string) {
        await selector.waitForDisplayed()
        await selector.selectByVisibleText(text)
    }

    async clickAcceptAlert() {
        await browser.acceptAlert()
    }

    async expectToHaveUrlContaining(url: string) {
        await expect(browser).toHaveUrl(expect.stringContaining(url))
    }

    async expectToEqual(expected: string, actual: string) {
        await expect(actual).toEqual(expected)
    }

    async expectTohaveText(selector: ChainablePromiseElement, text: string) {
        await selector.waitForDisplayed()
        await expect(selector).toHaveText(text);
    }

    async expectTohaveContainText(selector: ChainablePromiseElement, text: string) {
        await selector.waitForDisplayed()
        await expect(selector).toHaveText(expect.stringContaining(text));
    }

    async expectToBeNotDisplayed(selector: ChainablePromiseElement) {
        await expect(selector).not.toBeDisplayed()
    }

}
