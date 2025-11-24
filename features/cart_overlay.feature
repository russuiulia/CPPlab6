Feature: Cart overlay trebuie să fie deasupra elementelor

  Background:
    Given I open the Womens page

  Scenario: Cart overlay should be above page content when opened
    Given I am on the Womens page
    And I open the cart overlay
    Then the cart overlay should have z-index higher than the product image
    And the cart overlay should be visible on top
