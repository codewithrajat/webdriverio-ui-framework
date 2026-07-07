import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import { Users, PASSWORD } from '../data/users.js';

describe('Swag Labs — Inventory', () => {
  beforeEach(async () => {
    await LoginPage.open();
    await LoginPage.login(Users.standard, PASSWORD);
  });

  it('displays all six products', async () => {
    await expect(InventoryPage.items).toBeElementsArrayOfSize(6);
  });

  it('increments the cart badge when an item is added', async () => {
    await InventoryPage.addItemToCart('Sauce Labs Backpack');
    await expect(InventoryPage.cartBadge).toHaveText('1');

    await InventoryPage.addItemToCart('Sauce Labs Bike Light');
    await expect(InventoryPage.cartBadge).toHaveText('2');
  });

  it('sorts products by price low to high', async () => {
    await InventoryPage.sortBy('lohi');
    const prices = await InventoryPage.getPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});
