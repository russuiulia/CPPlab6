const { By } = require('selenium-webdriver');
const BasePage = require('./base.page');

class CartPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.overlay = By.css('.cart-overlay');
    this.overlayVisible = By.css('.cart-overlay.visible');
    this.productImageInGrid = By.css('.product-card img');
  }

  async openOverlay() {
    // click cart button or ensure overlay exists
    await this.click(By.css('.cart-button'));
    await this.waitVisible(this.overlay);
  }

  async getOverlayZIndex() {
    const el = await this.find(this.overlay);
    const z = await el.getCssValue('z-index');
    return parseInt(z === 'auto' ? '0' : z, 10);
  }

  async getProductImageZIndex() {
    const img = await this.find(this.productImageInGrid);
    const z = await img.getCssValue('z-index');
    return parseInt(z === 'auto' ? '0' : z, 10);
  }
}

module.exports = CartPage;
