import { test, expect } from '@playwright/test';

test.describe('SauceDemo - Checkout Happy Path', () => {
    test('Login → Add to cart → Checkout complete', async ({ page }) => {
        // 1) Open login page
        await page.goto('https://www.saucedemo.com/');

        // 2) Fill username
        await page.locator('[data-test="username"]').fill('standard_user');

        // 3) Fill password
        await page.locator('[data-test="password"]').fill('secret_sauce');

        // 4) Click Login
        await page.locator('[data-test="login-button"]').click();

        // 5) Assert Inventory page
        await expect(page).toHaveURL(/.*inventory/);
        await expect(page.locator('.title')).toHaveText('Products');

        // 6) Add first product to cart
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        // 7) Open Cart
        await page.locator('.shopping_cart_link').click();

        // 8) Assert cart has item(s)
        await expect(page.locator('.cart_item')).toHaveCount(1);

        // 9) Click Checkout
        await page.locator('[data-test="checkout"]').click();

        // 10) Fill checkout step one (First/Last/Zip)
        await page.locator('[data-test="firstName"]').fill('Tran');
        await page.locator('[data-test="lastName"]').fill('Le');
        await page.locator('[data-test="postalCode"]').fill('16060');
        await page.locator('[data-test="continue"]').click();

        // 11) Review order & Finish
        await expect(page.locator('.title')).toHaveText('Checkout: Overview');
        await page.locator('[data-test="finish"]').click();

        // 12) Assert complete page (thank you)
        await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
        await expect(page).toHaveURL(/.*checkout-complete/);
    });
});