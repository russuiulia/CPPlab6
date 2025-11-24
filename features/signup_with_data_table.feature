Feature: Signup with multiple users (Data Table example)

  Scenario: Register multiple users
    Given I open the home page
    When I open the signup form
    And I submit the following users:
      | name     | email                 | password   |
      | Test One | testone@example.com   | Pass123!   |
      | Test Two | testtwo@example.com   | Pass123!   |
    Then each signup should not redirect to "/#"
