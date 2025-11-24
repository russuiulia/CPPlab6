const { Given, When, Then } = require('@cucumber/cucumber');
const WomensPage = require('../../pages/womens.page');

Given('I open the Womens page', async function () {
  const page = await this.buildPage(WomensPage);
  await page.open();
});

Given('I open the home page', async function () {
  await this.driver.get('https://adoring-pasteur-3ae17d.netlify.app/');
});
