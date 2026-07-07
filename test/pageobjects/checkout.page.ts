import { $ } from '@wdio/globals';
import Page from './page.js';

class CheckoutPage extends Page {
  public get inputFirstName() {
    return $('#first-name');
  }

  public get inputLastName() {
    return $('#last-name');
  }

  public get inputPostalCode() {
    return $('#postal-code');
  }

  public get btnContinue() {
    return $('#continue');
  }

  public get btnFinish() {
    return $('#finish');
  }

  public get completeHeader() {
    return $('.complete-header');
  }

  public async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.inputFirstName.setValue(firstName);
    await this.inputLastName.setValue(lastName);
    await this.inputPostalCode.setValue(postalCode);
    await this.btnContinue.click();
  }

  public finish(): Promise<void> {
    return this.btnFinish.click();
  }
}

export default new CheckoutPage();
