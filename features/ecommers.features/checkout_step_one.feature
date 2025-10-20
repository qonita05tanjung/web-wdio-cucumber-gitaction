Feature: Ecommers Checkout Step One

    Background:
        Given I am on soucedemo login page
        And I login with valid credential
        And I add products into cart
        | productName           | quantity  |
        | Sauce Labs Backpack   | 1         |
        And I click shopping cart
        And I click checkout button

    @smoke
    Scenario Outline: As a User, I can process checkout form with valid infomation
        When I fill checkout data with "<firstname>" "<lastname>" "<postalCode>"
        Then Verify checkout form can be processed
    
    Examples:
        | firstname     | lastname      | postalCode       |
        | lala          | nurmala       | 273498           |


    Scenario Outline: As a User, I cannot process checkout form with invalid information
        When I fill checkout data with "<firstname>" "<lastname>" "<postalCode>"
        Then Verify checkout form is error with "<message>"

    Examples:
        | firstname | lastname | postalCode  | message                   |
        |           | nurmala  | 78343       | First Name is required    |
        | lala      |          | 349785      | Last Name is required     |
        | lala      | nurmala  |             | Postal Code is required   |