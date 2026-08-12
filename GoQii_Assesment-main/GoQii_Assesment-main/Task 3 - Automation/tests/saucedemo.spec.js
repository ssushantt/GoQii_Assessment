const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage'); // Imported the new Cart Page

test('Complete E2E Flow: Login, Cart Verification, and Logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  // 1. Navigate and Login
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');
  
  // Verify successful login by checking the URL
  await expect(page).toHaveURL(/.*inventory.html/);

  // 2. Add product to the cart
  await inventoryPage.addBackpackToCart();
  
  // 3. Navigate to Cart
  await inventoryPage.goToCart();
  
  // 4. Verify the Cart contents (Assertion)
  const itemName = await cartPage.getCartItemName();
  expect(itemName).toBe('Sauce Labs Backpack');

  // 5. Logout
  await inventoryPage.logout();
  
  // Verify successful logout by checking we are back on the root URL
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});