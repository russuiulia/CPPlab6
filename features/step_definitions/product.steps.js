const { Given, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');

Given('I open the womens products page', async function () {
  await this.driver.get('https://adoring-pasteur-3ae17d.netlify.app/womens');
});

Then('each product link should navigate to the single product page', async function () {
  const products = await this.driver.findElements(By.css('.item-info-product h4 a'));

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const name = await product.getText();
    await product.click();
    await this.driver.wait(until.urlContains('/single'), 5000);
    const currentUrl = await this.driver.getCurrentUrl();
    if (!currentUrl.includes('/single')) {
      throw new Error(`Product ${name} did not navigate correctly, URL: ${currentUrl}`);
    }
    await this.driver.navigate().back();

    await this.driver.sleep(500);
    
    products = await this.driver.findElements(By.css('.item-info-product h4 a'));
  }
});
