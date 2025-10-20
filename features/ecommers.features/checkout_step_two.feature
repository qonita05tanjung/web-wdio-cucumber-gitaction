Feature: Ecommers Checkout Step Two

    Background: 
        Given I am on soucedemo login page
        And I login with valid credential
        And I add products into cart
        | productName           | quantity  |
        | Sauce Labs Backpack   | 1         |
        And I click shopping cart
        And I click checkout button
        When I fill checkout data with "lala" "nurmala" "90495"

    @smoke
    Scenario: As a User, I can validate product name, description, price and quantity
        Then Verify product item 
        | productName           | productDescription                                                                                                                       | price | quantity  |
        | Sauce Labs Backpack   | carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.   | 29.99 | 1         |

    @smoke
    Scenario: As a user, I can validate shipping information
        Then Verify shipping information 
        | paymentInformation    | shippingInformation          |
        | SauceCard #31337      | Free Pony Express Delivery!   |

    @smoke  
    Scenario: As a user, I can validate price total 
        Then verify price total
        | productPrice | tax  |
        | 29.99        | 2.40 |

    Scenario: As a user, I can go to thank you page by clicking finish button
        And I click finish button
        Then Verify I am at thank you page

    Scenario: As a user, I can go to inventory page by clicking cancel button
        And I click cancel button
        Then Verify I am at inventory page