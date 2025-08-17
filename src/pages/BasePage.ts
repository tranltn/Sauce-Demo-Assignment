import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async waitForElement(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }

    async getText(locator: Locator): Promise<string> {
        await this.waitForElement(locator);
        return await locator.textContent() || '';
    }

    async click(locator: Locator): Promise<void> {
        await this.waitForElement(locator);
        await locator.click();
    }

    async fill(locator: Locator, text: string): Promise<void> {
        await this.waitForElement(locator);
        await locator.fill(text);
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }
}