Feature: Ecommers Inventory

    Background:
        Given I am on soucedemo login page
        And I login with valid credential

    @smoke
    Scenario Outline: As a user, I can sort inventory diplay "<sort>"
        When I sort by "<sort>"
        Then Verify product is sort by "<sort>"
    
    Examples:
        | sort                |
        | Name (A to Z)       |
        | Name (Z to A)       |
        | Price (low to high) |
        | Price (high to low) |

    @smoke
    Scenario: As a user, I can add more than one product to cart
        When I add products into cart
        | productName           | quantity  |
        | Sauce Labs Backpack   | 1         |
        | Sauce Labs Bike Light | 1         |
        Then verify number shown on chart is "2"

    Scenario: As a user, I can remove one product from cart
        When I add products into cart
        | productName           | quantity  |
        | Sauce Labs Backpack   | 1         |
        | Sauce Labs Bike Light | 1         |
        And I remove one product from cart
        | productName           | quantity  |
        | Sauce Labs Backpack   | 1         |
        Then verify number shown on chart is "1"

    Scenario: As a user, I can go to about page
        When I click about menu button
        Then verify page redirect to about
