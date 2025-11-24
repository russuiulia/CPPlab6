const { When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');

When('I find a product with discount text', async function () {
  // Locate the discount text element
  this.discountElement = await this.driver.findElement(By.css('.sale-w3ls h6'));
  // Wait until it is visible on the page
  await this.driver.wait(until.elementIsVisible(this.discountElement), 5000);
});

Then('discount text should be visible and have sufficient contrast', async function () {
  if (!this.discountElement) {
    throw new Error('Discount element was not found');
  }

  // Check visibility
  const displayed = await this.discountElement.isDisplayed();
  if (!displayed) {
    throw new Error('Discount text is not visible');
  }

  // Optional: check contrast (rough approximation using color)
  const color = await this.discountElement.getCssValue('color');
  const background = await this.discountElement.getCssValue('background-color');
  if (color === background) {
    throw new Error(`Discount text color (${color}) is same as background (${background})`);
  }
});
