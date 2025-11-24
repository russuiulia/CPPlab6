const { By } = require('selenium-webdriver');
const BasePage = require('./base.page');

class WomensPage extends BasePage {
  constructor(driver) {
    super(driver);
    // relative locators (no absolute paths). If the site has data-test attributes, use them.
    this.productCards = By.css('.product-card'); // fallback selector
    this.cartButton = By.css('.cart-button');
    this.cartOverlay = By.css('.cart-overlay');
    this.signupButton = By.css('.signup-button');
    this.signinButton = By.css('.signin-button');
    // discount badge inside a card
    this.discountBadge = By.css('.discount-badge');
  }

  async open() {
    await this.driver.get('https://adoring-pasteur-3ae17d.netlify.app/women');
  }

  async clickProductByIndex(index) {
    const cards = await this.findAll(this.productCards);
    const c = cards[index - 1]; // 1-based index in tests
    await c.findElement(By.css('a')).click(); // click link inside card
  }

  async addProductToCartByIndex(index) {
    const cards = await this.findAll(this.productCards);
    const c = cards[index - 1];
    const addBtn = await c.findElement(By.css('.add-to-cart'));
    await addBtn.click();
  }
}

module.exports = WomensPage;
