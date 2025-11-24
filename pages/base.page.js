const { By, until } = require('selenium-webdriver');

class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.timeout = 10000;
  }

  async visit(url) {
    await this.driver.get(url);
  }

  async find(locator) {
    // locator = {type: By.css(...) } etc. We standardize to selenium By objects
    return this.driver.findElement(locator);
  }

  async findAll(locator) {
    return this.driver.findElements(locator);
  }

  async click(locator) {
    const el = await this.find(locator);
    await el.click();
  }

  async getText(locator) {
    const el = await this.find(locator);
    return el.getText();
  }

  async waitVisible(locator, timeout = this.timeout) {
    await this.driver.wait(until.elementLocated(locator), timeout);
    const el = await this.find(locator);
    await this.driver.wait(until.elementIsVisible(el), timeout);
    return el;
  }
}

module.exports = BasePage;
