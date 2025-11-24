Feature: Discount visibility on product page

  Scenario: Discount text is readable on product card
    Given I open the home page
    When I find a product with discount text
    Then discount text should be visible and have sufficient contrast
