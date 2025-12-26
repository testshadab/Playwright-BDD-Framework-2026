import config from '../configs/config.js';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.accountSetting = page.locator('[class="oxd-userdropdown"] span');
    this.logoutButton= page.locator('a[href*="logout"]')
  }

  async navigate() {
    await this.page.goto(config.baseUrl);
  }

  async clickOnLogin()
  {
    await this.loginLink.click();
  }
  async enterUsername(username) {
    await this.usernameInput.waitFor({ state: 'visible', timeout: 20000 });
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.waitFor({ state: 'visible', timeout: 20000 });
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.loginButton.click();
    await this.page.waitForTimeout(5000);
  }

   async getDashboardElement() {
    await this.accountSetting.waitFor({ state: 'visible', timeout: 20000 });
    await this.accountSetting.isVisible();
    await this.accountSetting.click()
  }

  async logoutFromApplication()
  {
    await this.logoutButton.waitFor({ state: 'visible', timeout: 20000 });
    await this.logoutButton.click()
  }

  async getLoginPage()
  {
    await this.loginButton.waitFor({ timeout: 20000 });
    await this.loginButton.isVisible()
  }
}