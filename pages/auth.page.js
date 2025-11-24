const { By } = require('selenium-webdriver');
const BasePage = require('./base.page');

class AuthPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.signupForm = By.css('form#signup');
    this.signinForm = By.css('form#signin');
    this.nameInput = By.css('input[name="name"]');
    this.emailInput = By.css('input[name="email"]');
    this.passwordInput = By.css('input[name="password"]');
    this.submitBtn = By.css('button[type="submit"]');
  }

  async openSignup() {
    await this.click(By.css('.open-signup'));
    await this.waitVisible(this.signupForm);
  }

  async fillSignup(data) {
    await this.find(this.nameInput).sendKeys(data.name);
    await this.find(this.emailInput).sendKeys(data.email);
    await this.find(this.passwordInput).sendKeys(data.password);
  }

  async submitSignup() {
    await this.click(this.submitBtn);
  }
}

module.exports = AuthPage;
