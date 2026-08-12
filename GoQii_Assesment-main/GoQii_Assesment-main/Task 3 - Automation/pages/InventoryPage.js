class InventoryPage {
  constructor(page) {
    this.page = page;
    this.backpackAddToCartBtn = page.locator('#add-to-cart-sauce-labs-backpack');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.burgerMenuBtn = page.locator('#react-burger-menu-btn');
    this.logoutBtn = page.locator('#logout_sidebar_link');
  }

  async addBackpackToCart() {
    await this.backpackAddToCartBtn.click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async logout() {
    await this.burgerMenuBtn.click();
    await this.logoutBtn.click();
  }
}

module.exports = { InventoryPage };