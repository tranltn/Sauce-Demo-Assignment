import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { CheckoutInfo } from '../types/test-data';

export class CheckoutPage extends BasePage {
    private readonly pageTitle: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly postalCodeInput: Locator;
    private readonly continueButton: Locator;
    private readonly finishButton: Locator;
    private readonly cancelButton: Locator;
    private readonly errorMessage: Locator;
    private readonly summaryTotal: Locator;
    private readonly summarySubtotal: Locator;
    private readonly summaryTax: Locator;
    private readonly completeHeader: Locator;
    private readonly completeText: Locator;
    private readonly backHomeButton: Locator;

    constructor(page: Page) {
        super(page);
        this.pageTitle = page.locator('.title');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.summaryTotal = page.locator('.summary_total_label');
        this.summarySubtotal = page.locator('.summary_subtotal_label');
        this.summaryTax = page.locator('.summary_tax_label');
        this.completeHeader = page.locator('.complete-header');
        this.completeText = page.locator('.complete-text');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
    }

    async fillCheckoutInformation(info: CheckoutInfo): Promise<void> {
        await this.fill(this.firstNameInput, info.firstName);
        await this.fill(this.lastNameInput, info.lastName);
        await this.fill(this.postalCodeInput, info.postalCode);
    }

    async continueToOverview(): Promise<void> {
        await this.click(this.continueButton);
    }

    async finishOrder(): Promise<void> {
        await this.click(this.finishButton);
    }

    async cancelCheckout(): Promise<void> {
        await this.click(this.cancelButton);
    }

    async getErrorMessage(): Promise<string> {
        return await this.getText(this.errorMessage);
    }

    async getTotalAmount(): Promise<string> {
        return await this.getText(this.summaryTotal);
    }

    async getSubtotalAmount(): Promise<string> {
        return await this.getText(this.summarySubtotal);
    }

    async getTaxAmount(): Promise<string> {
        return await this.getText(this.summaryTax);
    }

    async getCompleteHeader(): Promise<string> {
        return await this.getText(this.completeHeader);
    }

    async getCompleteText(): Promise<string> {
        return await this.getText(this.completeText);
    }

    async goBackHome(): Promise<void> {
        await this.click(this.backHomeButton);
    }

    async isOrderComplete(): Promise<boolean> {
        return await this.isVisible(this.completeHeader);
    }
}