Feature: Product Links
  As a user
  I want to click on each product
  So that I am navigated to the single product page correctly

  Background:
    Given I open the womens products page

  Scenario: Each product link navigates to the single product page
    Then each product link should navigate to the single product page
