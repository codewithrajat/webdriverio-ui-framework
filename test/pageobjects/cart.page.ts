import { $, $$ } from '@wdio/globals';
import Page from './page.js';

class CartPage extends Page {
  public get cartItems() {
    return $$('.cart_item');
  }

  public get btnCheckout() {
    return $('#checkout');
  }

  public checkout(): Promise<void> {
    return this.btnCheckout.click();
  }
}

export default new CartPage();
