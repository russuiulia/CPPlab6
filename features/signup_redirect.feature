Feature: Signup redirect

  Scenario: After successful signup user should not be redirected to /#
    Given I open the home page
    When I open the signup form
    And I fill signup form with valid data
    And I submit the signup form
    Then the current url should not end with "/#"
    And the current url should be a valid user page
