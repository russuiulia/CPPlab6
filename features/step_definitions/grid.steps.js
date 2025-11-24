const { When, Then } = require('@cucumber/cucumber');
const { By } = require('selenium-webdriver');
const assert = require('assert');

let cardSizes = [];

When('I get sizes for first {int} product cards', async function (count) {
  const cards = await this.driver.findElements(By.css('.men-pro-item'));
  cardSizes = [];

  // Only take the first `count` cards
  for (let i = 0; i < count && i < cards.length; i++) {
    const size = await cards[i].getRect(); // returns {x, y, width, height}
    cardSizes.push(size);
  }
});
