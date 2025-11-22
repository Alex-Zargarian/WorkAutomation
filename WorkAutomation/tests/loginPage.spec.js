import { test, expect } from '@playwright/test';
import LoginPage from '../pages/login';

test.describe("LoginPage test", () => {

  test("Successful login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('alex-qa','123456789');
    await expect(page).toHaveURL(/\/admin\/dashboard$/);
  });

  test("Incorrect Username for login", async ({ page }) => {
    const loginPage = new LoginPage(page); 
    await loginPage.navigate();
    await loginPage.login('alex-qaa', '123456789');
    await expect(loginPage.errorMessage).toBeVisible(); 
  });

  test('Incorrect Password for Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('alex-qa','123456788976');
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('Both password and username incorrect', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('alex-qaaa', 'alexqaaaa');
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
