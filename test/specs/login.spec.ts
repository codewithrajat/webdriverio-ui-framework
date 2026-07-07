import { browser, expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import { Users, PASSWORD } from '../data/users.js';

describe('Swag Labs — Login', () => {
  beforeEach(async () => {
    await LoginPage.open();
  });

  it('logs in a standard user and lands on the inventory page', async () => {
    await LoginPage.login(Users.standard, PASSWORD);
    await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
  });

  it('blocks a locked-out user with an error message', async () => {
    await LoginPage.login(Users.lockedOut, PASSWORD);
    await expect(LoginPage.errorMessage).toBeDisplayed();
    await expect(LoginPage.errorMessage).toHaveText(expect.stringContaining('locked out'));
  });

  it('rejects invalid credentials', async () => {
    await LoginPage.login(Users.standard, 'wrong_password');
    await expect(LoginPage.errorMessage).toBeDisplayed();
    await expect(LoginPage.errorMessage).toHaveText(
      expect.stringContaining('Username and password do not match'),
    );
  });
});
