import { $ } from '@wdio/globals';
import Page from './page.js';

class LoginPage extends Page {
  public get inputUsername() {
    return $('#user-name');
  }

  public get inputPassword() {
    return $('#password');
  }

  public get btnLogin() {
    return $('#login-button');
  }

  public get errorMessage() {
    return $('[data-test="error"]');
  }

  public async login(username: string, password: string): Promise<void> {
    await this.inputUsername.setValue(username);
    await this.inputPassword.setValue(password);
    await this.btnLogin.click();
  }

  public open(): Promise<string> {
    return super.open('/');
  }
}

export default new LoginPage();
