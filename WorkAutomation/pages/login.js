import { expect, Page } from '@playwright/test';

 class LoginPage {
  /**
   * @param {Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder("Your user name");
    this.passwordInput = page.getByPlaceholder("Your password");
    this.loginButton = page.getByRole("button", { name: 'Login' });
    this.errorMessage = page.getByText('Wrong Username or password');
  }

  async navigate() {
    await this.page.goto('https://admin.testenvtest.xyz/auth/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}


export default LoginPage;
