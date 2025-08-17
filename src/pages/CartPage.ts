import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly removeButtons: Locator;
  private readonly cartQuantity: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('[data-test*="remove-"]');
    this.cartQuantity = page.locator('.cart_quantity');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getCartItemNames(): Promise<string[]> {
    return await this.cartItems.locator('.inventory_item_name').allTextContents();
  }

  async removeItem(itemName: string): Promise<void> {
    const removeButton = this.page.locator(`[data-test="remove-${itemName.toLowerCase().replace(/\s/g, '-')}"]`);
    await this.click(removeButton);
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.checkoutButton);
  }

  async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
  }

  async getTotalPrice(): Promise<string> {
    const priceElements = this.cartItems.locator('.inventory_item_price');
    const prices = await priceElements.allTextContents();
    let total = 0;
    prices.forEach(price => {
      total += parseFloat(price.replace('$', ''));
    });
    return `$${total.toFixed(2)}`;
  }
}