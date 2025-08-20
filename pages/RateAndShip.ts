import { Page, Locator } from "@playwright/test";

export class RateAndShipPage {
    readonly page: Page;
    // Selectors
    readonly fromInput: Locator;
    readonly toInput: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.fromInput = page.locator('input[data-e2e-id="fromGoogleAddress"]');
        this.toInput = page.locator('input[data-e2e-id="toGoogleAddress"]');
        this.errorMessage = page.getByText('We are having technical difficulties');
    }
        
    async getErrorMessage(): Promise<Locator> {
        return this.errorMessage;
    }

    async enterFromAddress(from: string): Promise<void> {
        await this.fromInput.fill(from);
    }

    async selectFromInputGoogleAddressSuggestion(suggestionNumber: number): Promise<void> {
        const suggestion = this.page.locator(`ul[id="e2eGoogleAddressSuggestionList"] li:nth-child(${suggestionNumber})`);
        await suggestion.click();
    }

    async enterToAddress(to: string): Promise<void> {
        await this.toInput.fill(to);
    }

    async selectToInputGoogleAddressSuggestion(suggestionNumber: number): Promise<void> {
        const suggestion = this.page.locator(`ul[id="e2eGoogleAddressSuggestionList"] li:nth-child(${suggestionNumber})`);
        await suggestion.click();
    }
}