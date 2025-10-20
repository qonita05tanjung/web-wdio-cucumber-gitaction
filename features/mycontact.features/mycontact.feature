Feature: Mycontact API UI Integration


    Scenario: As a User, I can login with valid credential
        Given System add user via API
        And System add contact via API
        And I am on the mycontact login page
        And I do login with valid credential
        Then Verify I am at my contact page

    Scenario: As a User, I can update contact data successfully
        And I click detail contact button
        When I click edit contact button
        And I update firstname as random
        And I update email as random
        And I click submit button
        Then verify data on contact detail
        And I click return button
        And verify data on contact list


