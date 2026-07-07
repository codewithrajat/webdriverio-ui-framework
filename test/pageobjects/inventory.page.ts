import { $, $$ } from '@wdio/globals';
import Page from './page.js';

class InventoryPage extends Page {
  public get items() {
    return $$('.inventory_item');
  }

  public get sortDropdown() {
    return $('[data-test="product-sort-container"]');
  }

  public get cartBadge() {
    return $('.shopping_cart_badge');
  }

  public get cartLink() {
    return $('.shopping_cart_link');
  }

  /** Adds a product to the cart by its visible name. */
  public async addItemToCart(productName: string): Promise<void> {
    const id = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    await $(`[data-test="add-to-cart-${id}"]`).click();
  }

  public async getCartCount(): Promise<number> {
    if (!(await this.cartBadge.isExisting())) {
      return 0;
    }
    return Number(await this.cartBadge.getText());
  }

  /** Returns product prices in the order they appear on the page. */
  public async getPrices(): Promise<number[]> {
    const priceEls = await $$('.inventory_item_price');
    const texts = await priceEls.map((el) => el.getText());
    return texts.map((t) => Number(t.replace('$', '')));
  }

  public async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectByAttribute('value', value);
  }

  public goToCart(): Promise<void> {
    return this.cartLink.click();
  }
}

export default new InventoryPage();
