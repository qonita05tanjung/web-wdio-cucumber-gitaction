import { Given, When, Then } from '@wdio/cucumber-framework';
import DemoqaPage from '../pageobjects/demoqa.page';

Given('I am on the demoqa page', async () => {
    await DemoqaPage.open();
});

When('I input {string} and {string}', async (firstname: string, lastname: string) => {
    await DemoqaPage.inputName(firstname, lastname);
});

When('I input email as {string}', async (email: string) => {
    await DemoqaPage.inputEmail(email);
});

When('I input gender as {string}', async (gender: string) => {
    await DemoqaPage.genderRadioButton(gender);
});

When('I input phone number {string}', async (phone: string) => {
    await DemoqaPage.inputPhone(phone);
});

When('I input dob {string}', async (dob: string) => {
    const getDob = dob.split(' ')
    const date = getDob[0]
    const month = getDob[1]
    const year = getDob[2]
    await DemoqaPage.dateOfBirthInput(month, year, date);
});

When('I input subject {string}', async (subject: string) => {
    const getSubject = subject.split(",").map(item => item.trim())
    await DemoqaPage.subjectsInput(getSubject);
});

When('I input hobbies {string}', async (hobbies: string) => {
    const getHobbies = hobbies.split(",").map(item => item.trim())
    await DemoqaPage.hobbiesCheckbox(getHobbies);
});

When('I input picture', async () => {
    await DemoqaPage.uploadPicture();
});

When('I input current address {string}', async (address: string) => {
    await DemoqaPage.inputAddress(address);
});

When('I input state {string}', async (state: string) => {
    await DemoqaPage.stateSelect(state);
});

When('I input city {string}', async (city: string) => {
    await DemoqaPage.citySelect(city);
});

When('I click button submit', async () => {
    await DemoqaPage.clickSubmit();
});

Then('Validate the data {string} {string} {string} {string} {string} {string} {string} {string} {string} {string} {string}', async (
    firstname: string,
    lastname: string,
    email: string,
    gender: string,
    phoneNumber: string,
    dob: string,
    subject: string,
    hobbies: string,
    currentAddress: string,
    state: string,
    city: string ) => {
    await DemoqaPage.validateData([
        firstname,
        lastname,
        email,
        gender,
        phoneNumber,
        dob,
        subject,
        hobbies,
        currentAddress,
        state,
        city
    ]);
});
