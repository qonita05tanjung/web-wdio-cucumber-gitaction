Feature: Ecommers Checkout Complete

    Background:
        Given I am on soucedemo login page
        And I login with valid credential
        And I add products into cart
        | productName           | quantity  |
        | Sauce Labs Backpack   | 1         |
        And I click shopping cart
        And I click checkout button
        And I fill checkout data with "lala" "nurmala" "90495"

    @smoke
    Scenario: As a User, I can see displayed thank you text
        When I click finish button
        Then Verify I am at thank you page

    Scenario: As a User, I can go to inventory page by clicking back home button
        When I click finish button
        And I click back home button
        Then Verify I am at inventory page
