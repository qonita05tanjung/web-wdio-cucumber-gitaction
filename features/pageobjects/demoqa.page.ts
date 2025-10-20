import Page from "./page";
import * as path from "path"

class DemoqaPage extends Page {

    open() {
        return super.open('https://demoqa.com/automation-practice-form');
    }

    get firstNameInput() {
        return $('#firstName');
    }

    get lastNameInput() {
        return $('#lastName');
    }

    get emailInput() {
        return $('#userEmail');
    }

    get mobileInput() {
        return $('#userNumber');
    }

    get dateOfBirthFiel() {
        return $('#dateOfBirthInput');
    }

    get monthSelect() {
        return $('.react-datepicker__month-select');
    }

    get yearSelect() {
        return $('.react-datepicker__year-select');
    }

    get subjectsField() {
        return $('#subjectsInput');
    }

    get uploadPictureButton() {
        return $('#uploadPicture');
    }

    get currentAddressInput() {
        return $('#currentAddress');
    }

    get stateDropdown() {
        return $('#state');
    }

    get cityDropdown() {
        return $('#city');
    }
    
    get submitButton() {
        return $('#submit');
    }

    async inputName(firstname: string, lastname: string) {
        await this.firstNameInput.setValue(firstname)
        await this.lastNameInput.setValue(lastname)
    }

    async inputEmail(email: string) {
        await this.emailInput.setValue(email)
    }

    async genderRadioButton(value: string) {
        return $(`//label[text()='${value}']`).click()
    }

    async inputPhone(phone: string) {
        return this.mobileInput.setValue(phone)
    }

    async dateOfBirthInput(month: string, year: string, day: string) {
        await this.dateOfBirthFiel.click();
        await this.monthSelect.selectByVisibleText(month);
        await this.yearSelect.selectByVisibleText(year);
        await $(`//div[text()='${day}']`).click();
    }

    async subjectsInput(value:string[]) {
        for (const text of value) {
            await this.subjectsField.setValue(text);
            await browser.pause(1000); // wait for dropdown to appear
            await $(`(//*[text()='${text}'])[2]`).click();
        } 
    }

    async hobbiesCheckbox(value: string[]) {
        for (const text of value) {
            await $(`//label[text()='${text}']`).click();
        }
    }

    async uploadPicture() {
        await browser.pause(2000);
        const filePath = path.resolve(process.cwd(), 'assets/sample.png');
        const remoteFilePath = await browser.uploadFile(filePath);
        await this.uploadPictureButton.setValue(remoteFilePath);
    }

    async inputAddress(address: string) {
        await this.currentAddressInput.setValue(address)
    }

    async stateSelect(value: string) {
        await this.stateDropdown.click();
        await $(`//div[text()='${value}']`).click();
    }

    async citySelect(value: string) {
        await this.cityDropdown.click();
        await $(`//div[text()='${value}']`).click();
    }

    async clickSubmit() {
        await this.submitButton.click()
    }

    async validateData(value: string[]) {
        const getData = $$('//td[2]');
        for (const i in getData) {
            await getData[i].getText()
            await expect(getData[i]).toHaveText(value[i])
        }
    }

}

export default new DemoqaPage();