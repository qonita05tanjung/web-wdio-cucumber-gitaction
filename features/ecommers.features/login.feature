Feature: Ecommers Login

    Background:
      Given I am on soucedemo login page

    @smoke
    Scenario Outline: As a user, I can login with valid username and password
        When I input credential with "<username>" and "<password>"
        Then Verify I successfully redirect to inventory page

    Examples:
      | username                | password     |
      | standard_user           | secret_sauce |
      | problem_user            | secret_sauce |
      | performance_glitch_user | secret_sauce |
      | error_user              | secret_sauce |
      | visual_user             | secret_sauce | 


    Scenario Outline: As a user, I cannot login with invalid username and password
        When I input credential with "<username>" and "<password>"
        Then Verify I failed login with error "<message>"

    Examples:
      | username          | password     | message                                                     |
      | locked_out_user   | secret_sauce | Sorry, this user has been locked out                        |
      | unregistered_user | secret_sauce | Username and password do not match any user in this service |
      |                   | secret_sauce | Username is required                                        |
      | standard_user     |              | Password is required                                        |