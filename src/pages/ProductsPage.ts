import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly menuButton: Locator;
  private readonly sortDropdown: Locator;
  private readonly productItems: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.productItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async addProductToCart(productName: string): Promise<void> {
    const addToCartButton = this.page.locator(`[data-test*="add-to-cart-${productName.toLowerCase().replace(/\s/g, '-')}"]`);
    await this.click(addToCartButton);
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const removeButton = this.page.locator(`[data-test*="remove-${productName.toLowerCase().replace(/\s/g, '-')}"]`);
    await this.click(removeButton);
  }

  async getCartItemCount(): Promise<string> {
    if (await this.isVisible(this.cartBadge)) {
      return await this.getText(this.cartBadge);
    }
    return '0';
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.click(this.sortDropdown);
    await this.page.selectOption(this.sortDropdown, sortOption);
  }

  async getProductNames(): Promise<string[]> {
    const names = await this.productItems.locator('.inventory_item_name').allTextContents();
    return names;
  }

  async getProductPrices(): Promise<string[]> {
    const prices = await this.productItems.locator('.inventory_item_price').allTextContents();
    return prices;
  }

  async goToCart(): Promise<void> {
    await this.click(this.shoppingCartLink);
  }

  async openMenu(): Promise<void> {
    await this.click(this.menuButton);
  }

  async logout(): Promise<void> {
    await this.openMenu();
    const logoutLink = this.page.locator('#logout_sidebar_link');
    await this.click(logoutLink);
  }
}