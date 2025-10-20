Feature: Ecommers Cart

    Background:
        Given I am on soucedemo login page
        And I login with valid credential

    Scenario: As a User, I can validate empty state
        When I click shopping cart
        Then Verify cart is empty
    
    Scenario: As a User, I can go back to inventory page by clicking continue shopping button
        And I click shopping cart
        When I click continue shopping button
        Then verify user redirect to inventory page

    @smoke
    Scenario: As a User, I can validate product name, description, quantity and price is diplayed
        When I add products into cart
        | productName           | quantity  |
        | Sauce Labs Bike Light | 1         |
        And I click shopping cart
        Then verify cart item with
        | productName           | price     |
        | Sauce Labs Bike Light | 9.99      |

    Scenario: As a User, I can remove one product by clicking remove button
        When I add products into cart
        | productName           | quantity  |
        | Sauce Labs Bike Light | 1         |
        And I click shopping cart
        And I click remove button
        Then Verify cart is empty

    Scenario: As a User, I can go to checkout form page by clicking checkout button
        When I add products into cart
        | productName           | quantity  |
        | Sauce Labs Bike Light | 1         |
        And I click shopping cart
        And I click checkout button
        Then Verify user is at page checkout step one
