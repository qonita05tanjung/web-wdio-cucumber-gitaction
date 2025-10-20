Feature: Demoqa Web

    Scenario: As a user, I can fill the form and validate the submitted data

        Given I am on the demoqa page
        When I input "lala" and "marsela"
        And I input email as "lala_marsela@mail.com"
        And I input gender as "Female"
        And I input phone number "081233456678"
        And I input dob "17 October 2000"
        And I input subject "English, Maths"
        And I input hobbies "Music, Sports"
        And I input picture
        And I input current address "Jl. testing satu"
        And I input state "NCR"
        And I input city "Delhi"
        And I click button submit
        Then Validate the data "lala" "marsela" "lala_marsela@mail.com" "Female" "081233456678" "17 October 2000" "English, Maths" "Music, Sports" "Jl. testing satu" "NCR" "Delhi"