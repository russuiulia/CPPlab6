const { When, Then } = require('@cucumber/cucumber');
const { By, until } = require('selenium-webdriver');

// ------------------- SIGN IN -------------------
When('I open the signin form', async function () {
  const signinLink = await this.driver.findElement(By.css('a[data-target="#myModal"]'));
  await signinLink.click();

  const modal = await this.driver.findElement(By.css('#myModal .modal-content'));
  await this.driver.wait(until.elementIsVisible(modal), 5000);
});

When('I fill signin form with valid credentials', async function () {
  const modal = await this.driver.findElement(By.css('#myModal .modal-content'));

  const nameInput = await modal.findElement(By.css('input[name="Name"]'));
  const emailInput = await modal.findElement(By.css('input[name="Email"]'));

  await nameInput.sendKeys('Test User');
  await emailInput.sendKeys('testuser@example.com');
});

When('I submit the signin form', async function () {
  const modal = await this.driver.findElement(By.css('#myModal .modal-content'));
  const submitBtn = await modal.findElement(By.css('input[type="submit"]'));
  await submitBtn.click();

  // wait for potential redirect or modal disappearance
  await this.driver.sleep(1000);
});

Then('the current url should not end with "/#"', async function () {
  const url = await this.driver.getCurrentUrl();
  if (url.endsWith('/#')) {
    throw new Error(`URL ends with "/#": ${url}`);
  }
});

// ------------------- SIGN UP -------------------
When('I open the signup form', async function () {
  const signupLink = await this.driver.findElement(By.css('a[data-target="#myModal2"]'));
  await signupLink.click();

  const modal = await this.driver.findElement(By.css('#myModal2 .modal-content'));
  await this.driver.wait(until.elementIsVisible(modal), 5000);
});

When('I fill signup form with valid data', async function () {
  const modal = await this.driver.findElement(By.css('#myModal2 .modal-content'));

  const nameInput = await modal.findElement(By.css('input[name="Name"]'));
  const emailInput = await modal.findElement(By.css('input[name="Email"]'));
  const passwordInput = await modal.findElement(By.css('input[name="password"]'));
  const confirmInput = await modal.findElement(By.css('input[name="Confirm Password"]'));

  await nameInput.sendKeys('Test User');
  await emailInput.sendKeys('testuser@example.com');
  await passwordInput.sendKeys('Pass123!');
  await confirmInput.sendKeys('Pass123!');
});

When('I submit the signup form', async function () {
  const modal = await this.driver.findElement(By.css('#myModal2 .modal-content'));
  const submitBtn = await modal.findElement(By.css('input[type="submit"]'));
  await submitBtn.click();

  // wait for potential redirect or modal disappearance
  await this.driver.sleep(1000);
});

