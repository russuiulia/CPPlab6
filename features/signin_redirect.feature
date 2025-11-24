Feature: After successful signin user should be redirected correctly

  Scenario: After successful signin user should be redirected to a valid page (not /#)
    Given I open the home page
    When I open the signin form
    And I fill signin form with valid credentials
    And I submit the signin form
    Then the current url should not end with "/#"
