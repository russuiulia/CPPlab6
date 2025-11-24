const { Given, When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');

Given('I am on the Womens page', async function () {
  await this.driver.get('https://adoring-pasteur-3ae17d.netlify.app/womens'); 
});

When('I add product at index {int} to cart', async function (index) {
  // Adjust selector if needed; assuming products have a class "product-item"
  const products = await this.driver.findElements(By.css('.product-item'));
  if (products.length < index) {
    throw new Error(`Cannot find product at index ${index}`);
  }

  const product = products[index - 1]; // index in feature file is 1-based
  const addButton = await product.findElement(By.css('button[name="submit"]'));
  await addButton.click();

  // Optional: wait for any cart animation
  await this.driver.sleep(500);
});

When('I open the cart overlay', async function () {
  const cartButton = await this.driver.findElement(By.css('button.w3view-cart'));
  await cartButton.click();

  // Wait until cart modal is visible
  const cartModal = await this.driver.findElement(By.id('PPMiniCart'));
  await this.driver.wait(until.elementIsVisible(cartModal), 5000);

  this.cartModal = cartModal; // save for later steps
});

Then('the cart overlay should have z-index higher than the product image', async function () {
  const newBadge = await this.driver.findElement(By.css('span.product-new-top'));

  const cartZ = await this.cartModal.getCssValue('z-index');
  const badgeZ = await newBadge.getCssValue('z-index');

  if (parseInt(cartZ) <= parseInt(badgeZ)) {
    throw new Error(`Cart z-index (${cartZ}) is not higher than badge z-index (${badgeZ})`);
  }
});

Then('the cart overlay should be visible on top', async function () {
  const displayed = await this.cartModal.isDisplayed();
  if (!displayed) {
    throw new Error('Cart overlay is not visible');
  }

  // Optional: check position on screen
  const location = await this.cartModal.getRect();
  if (location.y < 0 || location.height === 0) {
    throw new Error('Cart overlay is not fully visible on screen');
  }
});
