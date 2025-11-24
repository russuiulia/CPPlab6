const { setWorldConstructor, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const webdriver = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

setDefaultTimeout(60 * 1000);

class CustomWorld {
  constructor() {
    const options = new chrome.Options();
    options.addArguments('--window-size=1600,1200');

    this.driver = new webdriver.Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();

    this.pages = {};
  }

  async buildPage(PageClass) {
    if (!this.pages[PageClass.name]) {
      this.pages[PageClass.name] = new PageClass(this.driver);
    }
    return this.pages[PageClass.name];
  }
}

setWorldConstructor(CustomWorld);

Before(async function () {
  // driver already created in constructor
});

After(async function () {
  if (this.driver) {
    await this.driver.quit();
  }
});
