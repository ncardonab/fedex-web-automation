import { Page, Locator } from 'playwright';

export class LocationsPage {
    readonly page: Page;
    readonly locationSearchInput: Locator;
    readonly searchButton: Locator;
    readonly resultsList: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locationSearchInput = page.locator('[id="DirectorySearchInput"]');
        this.searchButton = page.locator('button[class^="search-button"]');
        this.resultsList = page.locator('[class^="ResultList-item"]');
    }

    async enterLocation(location: string) {
        await this.locationSearchInput.click();
        await this.page.keyboard.type(location, { delay: 100 });
    }

    async clickSearch() {
        await this.searchButton.click();
    }

    async getFirstResult() {
        return this.resultsList.first();
    }
}