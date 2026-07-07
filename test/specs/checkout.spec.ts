import { browser, expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import CartPage from '../pageobjects/cart.page.js';
import CheckoutPage from '../pageobjects/checkout.page.js';
import { Users, PASSWORD } from '../data/users.js';

describe('Swag Labs — Checkout (end-to-end)', () => {
  it('completes a purchase from login to order confirmation', async () => {
    // Login
    await LoginPage.open();
    await LoginPage.login(Users.standard, PASSWORD);

    // Add two items and open the cart
    await InventoryPage.addItemToCart('Sauce Labs Backpack');
    await InventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');
    await expect(InventoryPage.cartBadge).toHaveText('2');
    await InventoryPage.goToCart();

    // Verify the cart, then check out
    await expect(CartPage.cartItems).toBeElementsArrayOfSize(2);
    await CartPage.checkout();

    // Fill customer information and finish
    await CheckoutPage.fillInformation('Rajat', 'Kumar', '201301');
    await CheckoutPage.finish();

    // Order confirmed
    await expect(CheckoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-complete.html'));
  });
});
